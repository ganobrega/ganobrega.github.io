import type { Knowledge } from './knowledge';
import { ApiReply, type Engine, type Message } from './store';

type Locale = 'pt-br' | 'en' | 'es';
type TraceIds = { sessionId: string; traceId: string };
type Ask = (question: string, history: Message[], onDelta: (text: string) => void, ids?: TraceIds) => Promise<string>;

// ---------- PostHog AI Observability (captura manual) ----------

// Só metadados: a conversa fica no aparelho do visitante (ver src/data/legal.ts), então
// $ai_input e $ai_output_choices não são enviados. O erro vai sem mensagem livre, só o nome ou o status HTTP.
function observed(ask: Ask, model: Record<string, unknown>): Ask {
  return async (question, history, onDelta, ids) => {
    const start = performance.now();
    let firstToken: number | undefined;
    const capture = (result: Record<string, unknown>) =>
      window.posthog?.capture('$ai_generation', {
        $ai_session_id: ids?.sessionId,
        $ai_trace_id: ids?.traceId,
        $ai_span_name: 'chat_answer',
        $ai_latency: (performance.now() - start) / 1000,
        ...model,
        ...result,
      });
    try {
      const answer = await ask(question, history, (partial) => {
        firstToken ??= (performance.now() - start) / 1000;
        onDelta(partial);
      });
      capture({ $ai_is_error: false, $ai_time_to_first_token: firstToken });
      return answer;
    } catch (error) {
      const { name, message } = error instanceof Error ? error : new Error();
      capture({ $ai_is_error: true, $ai_error: message.startsWith('HTTP ') ? message : name });
      throw error;
    }
  };
}

// ---------- 1. IA do navegador (Chrome Prompt API / Gemini Nano, on-device) ----------

function systemPrompt(k: Knowledge, locale: Locale) {
  const lang = { 'pt-br': 'Brazilian Portuguese', en: 'English', es: 'Spanish' }[locale];
  return [
    "You are a friendly assistant on Gabriel Nobrega's personal website. Visitors ask questions about Gabriel.",
    'Answer ONLY with facts from the DOCUMENT below. If the answer is not there, say you do not know and suggest contacting Gabriel on WhatsApp.',
    `Answer in the visitor's language (default: ${lang}). Be brief: at most 3 sentences. Refer to Gabriel in the third person. Never invent facts.`,
    '',
    'DOCUMENT:',
    k.text,
  ].join('\n');
}

async function browserAi(k: Knowledge, locale: Locale): Promise<Ask | null> {
  const LM = (globalThis as any).LanguageModel;
  if (!LM?.availability || !LM?.create) return null;
  try {
    // Só usa se o modelo já estiver baixado: não força um download de vários GB no visitante.
    if ((await LM.availability()) !== 'available') return null;
    const session = await LM.create({ initialPrompts: [{ role: 'system', content: systemPrompt(k, locale) }] });
    return async (question, _history, onDelta) => {
      let text = '';
      for await (const chunk of session.promptStreaming(question)) {
        text += chunk;
        onDelta(text);
      }
      return text.trim();
    };
  } catch {
    return null;
  }
}

// ---------- 2. API (endpoint próprio, ex.: um Cloudflare Worker com a chave guardada no servidor) ----------

function api(k: Knowledge, locale: Locale): Ask | null {
  const url = import.meta.env.PUBLIC_CHAT_API_URL as string | undefined;
  if (!url) return null;
  return async (question, history) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        locale,
        system: systemPrompt(k, locale),
        messages: [...history.map(({ role, content }) => ({ role, content })), { role: 'user', content: question }],
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ApiReply.parse(await res.json()).reply;
  };
}

// ---------- 3. Busca local no documento (funciona em qualquer navegador) ----------

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const compact = (s: string) => norm(s).replace(/[^a-z0-9#+]/g, '');
const STOP = new Set('a o os as e de da do das dos em no na nos nas um uma ele ela voce sabe tem ter com para por que qual quais como onde quando the is does do he his has have with what which how where when of to in on and or el la los las y en es tiene sabe conoce su sus que cual como donde cuando'.split(' '));
const words = (s: string) => norm(s).split(/[^a-z0-9#+.]+/).filter((w) => w.length > 1 && !STOP.has(w));

const T = {
  'pt-br': {
    and: 'e',
    yes: (t: string) => `Sim! O Gabriel tem experiência com ${t}.`,
    yesMany: (t: string) => `Sim! O Gabriel tem experiência com ${t}.`,
    unknownTech: (t: string) => `Não encontrei "${t}" no que sei sobre o Gabriel. Para ter certeza, pergunte direto a ele pelo WhatsApp.`,
    unknown: 'Não sei responder isso com o que tenho sobre o Gabriel. Que tal perguntar direto a ele pelo WhatsApp?',
  },
  en: {
    and: 'and',
    yes: (t: string) => `Yes! Gabriel has experience with ${t}.`,
    yesMany: (t: string) => `Yes! Gabriel has experience with ${t}.`,
    unknownTech: (t: string) => `I couldn't find "${t}" in what I know about Gabriel. To be sure, ask him directly on WhatsApp.`,
    unknown: "I can't answer that with what I know about Gabriel. How about asking him directly on WhatsApp?",
  },
  es: {
    and: 'y',
    yes: (t: string) => `¡Sí! Gabriel tiene experiencia con ${t}.`,
    yesMany: (t: string) => `¡Sí! Gabriel tiene experiencia con ${t}.`,
    unknownTech: (t: string) => `No encontré "${t}" en lo que sé sobre Gabriel. Para estar seguro, pregúntale directamente por WhatsApp.`,
    unknown: 'No puedo responder eso con lo que sé sobre Gabriel. ¿Qué tal preguntarle directamente por WhatsApp?',
  },
};

const ASKS_SKILL = /\b(sabe|conhece|domina|trabalha com|trabalhou com|experiencia com|usa|programa em|know|knows|experience with|work with|worked with|use|uses|conoce|domina|trabaja con|experiencia con)\b\s+(?:o |a |em |in |en |el |la )?([^?!.]+)/;

function local(k: Knowledge, locale: Locale): Ask {
  const t = T[locale];
  const techs = k.techs.map((name) => ({ name, n: norm(name), c: compact(name) }));
  const faqs = k.faqs.map((f) => ({ ...f, words: new Set(words(f.question)) }));

  return async (question) => {
    const q = norm(question);
    const qc = compact(question);

    // Tecnologias citadas na pergunta ("Ele sabe SAP?", "Knows Next.js?")
    const found = techs.filter(({ n, c }) => new RegExp(`(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(q) || (c.length >= 4 && qc.includes(c)));
    const asksSkill = ASKS_SKILL.exec(q);

    // FAQ com maior sobreposição de palavras
    const qw = new Set(words(question));
    let best = { score: 0, answer: '' };
    for (const f of faqs) {
      const hits = [...qw].filter((w) => [...f.words].some((fw) => fw === w || (w.length > 4 && fw.startsWith(w.slice(0, 5))))).length;
      const score = hits / Math.max(2, Math.min(qw.size, 4));
      if (score > best.score) best = { score, answer: f.answer };
    }

    if (best.score >= 0.75 && !(found.length && best.score < 1)) return best.answer;
    if (found.length) {
      const names = [...new Set(found.map((f) => f.name))];
      return names.length === 1 ? t.yes(names[0]) : t.yesMany(`${names.slice(0, -1).join(', ')} ${t.and} ${names.at(-1)}`);
    }
    if (best.score >= 0.5) return best.answer;
    if (asksSkill) return t.unknownTech(asksSkill[2].trim().replace(/\s+/g, ' ').slice(0, 40));
    return t.unknown;
  };
}

// ---------- Escolha do motor ----------

export async function pickEngine(k: Knowledge, locale: Locale): Promise<{ engine: Engine; ask: Ask; fallback: Ask }> {
  const fallback = local(k, locale);
  const browser = await browserAi(k, locale);
  if (browser) {
    // Modelo no próprio aparelho: sem custo por token.
    const ask = observed(browser, { $ai_provider: 'google', $ai_model: 'gemini-nano', $ai_stream: true, $ai_total_cost_usd: 0 });
    return { engine: 'browser-ai', ask, fallback };
  }
  const remote = api(k, locale);
  // O endpoint só devolve o texto da resposta: modelo e provedor não são conhecidos aqui.
  if (remote) return { engine: 'api', ask: observed(remote, { $ai_provider: 'unknown', $ai_model: 'unknown', $ai_stream: false }), fallback };
  return { engine: 'local', ask: fallback, fallback };
}
