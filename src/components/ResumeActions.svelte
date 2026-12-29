<script lang="ts">
  import { onMount } from 'svelte';

  export let text: string;
  export let labels: { title: string; subtitle: string; copy: string; print: string; dim: string; undim: string; copied: string; failed: string };

  let state: 'idle' | 'success' | 'error' = 'idle';
  let dimmed = false;

  function applyDim() {
    document.querySelector('.resume-sheet')?.classList.toggle('is-dimmed', dimmed);
  }

  function toggleDim() {
    dimmed = !dimmed;
    localStorage.setItem('resume-dim', dimmed ? '1' : '0');
    applyDim();
  }

  onMount(() => {
    const saved = localStorage.getItem('resume-dim');
    dimmed = saved === null ? document.documentElement.dataset.theme === 'tinta' : saved === '1';
    applyDim();
  });

  function print() {
    window.posthog?.capture('resume_print_clicked');
    window.print();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      state = 'success';
      window.posthog?.capture('resume_copied');
    } catch {
      state = 'error';
    }
  }
</script>

<section class="slab relative mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 px-5 py-4 print:hidden">
  <div class="min-w-0 max-sm:w-full sm:flex-1">
    <h2 class="font-mono text-sm font-semibold"><span class="text-primary">$</span> {labels.title}</h2>
    <p class="mt-0.5 text-sm text-base-content/60">{labels.subtitle}</p>
  </div>
  <div class="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:shrink-0">
    <button type="button" class="btn btn-sm btn-outline max-sm:px-2" aria-pressed={dimmed} on:click={toggleDim}>
      {#if dimmed}<span class="icon-[lucide--sun] size-4" aria-hidden="true"></span>{labels.undim}{:else}<span class="icon-[lucide--sun-dim] size-4" aria-hidden="true"></span>{labels.dim}{/if}
    </button>
    <button type="button" class="btn btn-sm btn-outline max-sm:px-2" on:click={copy}><span class="icon-[lucide--copy] size-4" aria-hidden="true"></span>{labels.copy}</button>
    <button type="button" class="btn btn-sm btn-primary max-sm:order-first max-sm:col-span-2" on:click={print}><span class="icon-[lucide--printer] size-4" aria-hidden="true"></span>{labels.print}</button>
  </div>
  {#if state !== 'idle'}
    <p class="w-full font-mono text-xs" class:text-success={state === 'success'} class:text-error={state === 'error'} role="status">
      {state === 'success' ? labels.copied : labels.failed}
    </p>
  {/if}
</section>
