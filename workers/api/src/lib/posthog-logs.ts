// PostHog Logs: só as linhas emitidas por aqui são exportadas (OTLP/HTTP em JSON, sem dependências).
// Nunca inclua nome, contato, texto de mensagem, IP ou outros dados de quem visitou.
import type { Bindings } from '../env';

const SEVERITY = { info: 9, warn: 13, error: 17 } as const;

type Attributes = Record<string, string | number | boolean>;
type Defer = (promise: Promise<unknown>) => void;

const attribute = ([key, value]: [string, string | number | boolean]) => ({
  key,
  value:
    typeof value === 'boolean' ? { boolValue: value }
    : typeof value === 'number' ? { doubleValue: value }
    : { stringValue: value },
});

let warned = false;

/** Envia sem bloquear a resposta: `defer` recebe a promise (em geral, `ctx.waitUntil`). */
export function createPostHogLogger(env: Bindings, defer: Defer, { isLocal = false } = {}) {
  const token = env.POSTHOG_PROJECT_TOKEN?.trim();
  const host = env.POSTHOG_HOST?.trim().replace(/\/$/, '');

  function emit(level: keyof typeof SEVERITY, body: string, attributes: Attributes = {}) {
    if (!token || !host) {
      if (isLocal && !warned) {
        warned = true;
        for (const [name, value] of [['POSTHOG_PROJECT_TOKEN', token], ['POSTHOG_HOST', host]]) {
          if (!value) console.warn(`${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`);
        }
      }
      return;
    }

    const payload = {
      resourceLogs: [{
        resource: { attributes: [attribute(['service.name', 'ganobrega-site-api'])] },
        scopeLogs: [{
          scope: { name: 'posthog-logs' },
          logRecords: [{
            timeUnixNano: `${Date.now()}000000`,
            severityNumber: SEVERITY[level],
            severityText: level.toUpperCase(),
            body: { stringValue: body },
            attributes: Object.entries(attributes).map(attribute),
          }],
        }],
      }],
    };

    // Falha no envio é ignorada: log nunca pode derrubar ou atrasar a API.
    const send = async () => {
      await fetch(`${host}/i/v1/logs`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3000),
      });
    };
    defer(send().catch(() => {}));
  }

  return {
    info: (body: string, attributes?: Attributes) => emit('info', body, attributes),
    warn: (body: string, attributes?: Attributes) => emit('warn', body, attributes),
    error: (body: string, attributes?: Attributes) => emit('error', body, attributes),
  };
}
