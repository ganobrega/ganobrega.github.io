<script lang="ts">
  import { onMount, tick } from 'svelte';
  import type { Knowledge } from '../lib/chat/knowledge';
  import { pickEngine } from '../lib/chat/engines';
  import { chat, chatStore, Question, type Engine } from '../lib/chat/store';

  export let knowledge: Knowledge;
  export let locale: 'pt-br' | 'en' | 'es';
  export let labels: {
    title: string; subtitle: string; placeholder: string; send: string; close: string; clear: string;
    thinking: string; suggestions: string[]; engines: Record<Engine, string>; error: string;
  };

  let input = '';
  let list: HTMLElement;
  let engine: Awaited<ReturnType<typeof pickEngine>> | null = null;

  onMount(async () => {
    engine = await pickEngine(knowledge, locale);
    chatStore.getState().setEngine(engine.engine);
  });

  async function scrollDown() {
    await tick();
    list?.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }

  async function send(text = input) {
    const parsed = Question.safeParse(text);
    if (!parsed.success || $chat.thinking) return;
    const question = parsed.data;
    input = '';
    const s = chatStore.getState();
    const history = s.messages.slice(-6);
    s.add({ role: 'user', content: question });
    s.setThinking(true);
    // Só metadados: o texto da pergunta não vai para o PostHog.
    window.posthog?.capture('chat_question_asked', {
      input_method: labels.suggestions.includes(question) ? 'suggestion' : 'typed',
      question_length: question.length,
      engine: s.engine ?? 'local',
      locale,
    });
    const id = s.add({ role: 'assistant', content: '', engine: s.engine ?? 'local' });
    await scrollDown();
    try {
      engine ??= await pickEngine(knowledge, locale);
      let answer: string;
      // Um trace por pergunta, uma sessão por conversa. A resposta já tem um id único por turno.
      const ids = { sessionId: s.conversationId, traceId: `${s.conversationId}:${id}` };
      try {
        answer = await engine.ask(question, history, (partial) => { chatStore.getState().update(id, partial); scrollDown(); }, ids);
      } catch {
        // IA do navegador ou API falhou (idioma não suportado, rede…): cai para a busca local.
        answer = await engine.fallback(question, history, () => {});
      }
      chatStore.getState().update(id, answer || labels.error);
    } catch {
      window.posthog?.capture('chat_answer_failed', { engine: s.engine ?? 'local', locale });
      chatStore.getState().update(id, labels.error);
    } finally {
      chatStore.getState().setThinking(false);
      scrollDown();
    }
  }
</script>

<div class="flex h-full max-h-[inherit] flex-col">
  <header class="flex items-start justify-between gap-3 border-b border-base-content/80 bg-base-200 px-4 py-3">
    <div>
      <p class="flex items-center gap-2 font-semibold"><span class="icon-[lucide--zap] size-4 text-primary" aria-hidden="true"></span>{labels.title}</p>
      <p class="mt-0.5 font-mono text-[0.7rem] text-base-content/55">
        {labels.subtitle}{#if $chat.engine}&nbsp;· {labels.engines[$chat.engine]}{/if}
      </p>
    </div>
    <div class="flex gap-1">
      {#if $chat.messages.length}
        <button type="button" class="btn btn-ghost btn-xs btn-circle" title={labels.clear} aria-label={labels.clear} on:click={() => chatStore.getState().reset()}>
          <span class="icon-[lucide--rotate-ccw] size-3.5" aria-hidden="true"></span>
        </button>
      {/if}
      <button type="button" class="btn btn-ghost btn-xs btn-circle" popovertarget="chat-popover" popovertargetaction="hide" aria-label={labels.close}>
        <span class="icon-[lucide--x] size-4" aria-hidden="true"></span>
      </button>
    </div>
  </header>

  <div bind:this={list} class="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
    {#if !$chat.messages.length}
      <p class="font-mono text-xs text-base-content/55"><span class="text-primary">$</span> {labels.placeholder}</p>
      <ul class="flex flex-wrap gap-2">
        {#each labels.suggestions as suggestion}
          <li>
            <button type="button" class="btn btn-outline btn-sm rounded-full font-normal" on:click={() => send(suggestion)}>{suggestion}</button>
          </li>
        {/each}
      </ul>
    {/if}
    {#each $chat.messages as m (m.id)}
      <div class="chat" class:chat-end={m.role === 'user'} class:chat-start={m.role === 'assistant'}>
        <div class="chat-bubble text-sm leading-relaxed" class:chat-bubble-primary={m.role === 'user'}>
          {#if m.content}{m.content}{:else}<span class="loading loading-dots loading-xs" aria-label={labels.thinking}></span>{/if}
        </div>
      </div>
    {/each}
  </div>

  <form class="flex gap-2 border-t border-base-content/20 p-3" on:submit|preventDefault={() => send()}>
    <input
      class="input input-sm flex-1 rounded-field"
      bind:value={input}
      placeholder={labels.placeholder}
      maxlength="500"
      aria-label={labels.placeholder}
      disabled={$chat.thinking}
    />
    <button class="btn btn-primary btn-sm btn-square" type="submit" aria-label={labels.send} disabled={$chat.thinking || input.trim().length < 2}>
      <span class="icon-[lucide--send-horizontal] size-4" aria-hidden="true"></span>
    </button>
  </form>
</div>
