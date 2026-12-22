<script lang="ts">
  export let text: string;
  export let labels: { title: string; subtitle: string; copy: string; print: string; copied: string; failed: string };

  let state: 'idle' | 'success' | 'error' = 'idle';

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      state = 'success';
    } catch {
      state = 'error';
    }
  }
</script>

<section class="slab relative mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 px-5 py-4 print:hidden">
  <div class="min-w-0 flex-1">
    <h2 class="font-mono text-sm font-semibold"><span class="text-primary">$</span> {labels.title}</h2>
    <p class="mt-0.5 text-sm text-base-content/60">{labels.subtitle}</p>
  </div>
  <div class="flex shrink-0 flex-wrap gap-2">
    <button type="button" class="btn btn-sm btn-outline" on:click={copy}><span class="icon-[lucide--copy] size-4" aria-hidden="true"></span>{labels.copy}</button>
    <button type="button" class="btn btn-sm btn-primary" on:click={() => window.print()}><span class="icon-[lucide--printer] size-4" aria-hidden="true"></span>{labels.print}</button>
  </div>
  {#if state !== 'idle'}
    <p class="w-full font-mono text-xs" class:text-success={state === 'success'} class:text-error={state === 'error'} role="status">
      {state === 'success' ? labels.copied : labels.failed}
    </p>
  {/if}
</section>
