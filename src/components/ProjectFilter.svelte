<script lang="ts">
  import type { Project } from '../data/projects';
  export let projects: Project[];
  export let allLabel: string;
  export let openLabel: string;
  export let demoLabel = 'demo';
  export let emptyLabel: string;
  export let filter = true;
  export let productionLabel = 'in production';
  export let experimentalLabel = 'experimental';
  /** Prefixo das páginas dedicadas, ex.: /pt-br/portfolio/ */
  export let detailsBase = '';
  export let newLabel = 'new';

  let active = 'all';
  $: categories = [...new Set(projects.map((project) => project.category))];
  $: visible = active === 'all' ? projects : projects.filter((project) => project.category === active);
  const monogram = (title: string) => title.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase();
  // Desenho de cada projeto no topo do card: um ícone principal e outro de apoio, como nos cases
  const art: Record<string, [string, string]> = {
    hypermarkup: ['icon-[lucide--file-code]', 'icon-[lucide--pencil-line]'],
    titlefx: ['icon-[lucide--type]', 'icon-[lucide--sparkles]'],
    sizof: ['icon-[lucide--hard-drive]', 'icon-[lucide--square-terminal]'],
    'parcel-optimizer-html-gtm': ['icon-[lucide--package]', 'icon-[lucide--tags]'],
    vtexp: ['icon-[lucide--puzzle]', 'icon-[lucide--monitor-smartphone]'],
    vtexy: ['icon-[lucide--layout-template]', 'icon-[lucide--zap]'],
    'nextjs-mobile-first': ['icon-[lucide--smartphone]', 'icon-[lucide--server]'],
    'vtex-store-linter': ['icon-[lucide--list-checks]', 'icon-[lucide--paintbrush]'],
    site: ['icon-[lucide--globe]', 'icon-[lucide--languages]'],
  };
</script>

<div>
  {#if filter}
    <div class="mb-8 flex flex-wrap gap-2" aria-label="Project categories">
      <button class="btn btn-sm rounded-full font-mono" class:btn-neutral={active === 'all'} class:btn-ghost={active !== 'all'} aria-pressed={active === 'all'} on:click={() => active = 'all'}>{allLabel} <span class="opacity-50">{projects.length}</span></button>
      {#each categories as category}
        <button class="btn btn-sm rounded-full font-mono" class:btn-neutral={active === category} class:btn-ghost={active !== category} aria-pressed={active === category} on:click={() => active = category}>{category} <span class="opacity-50">{projects.filter((p) => p.category === category).length}</span></button>
      {/each}
    </div>
  {/if}
  <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
    {#each visible as project, index (project.title)}
      <article class="slab slab-hover group relative flex flex-col overflow-hidden" class:is-new={project.isNew}>
        {#if project.isNew}
          <span class="new-ribbon pointer-events-none absolute top-4 -right-9 z-10 rotate-45 bg-accent px-10 py-1 font-mono text-[0.65rem] font-bold tracking-[0.2em] text-accent-content uppercase shadow-sm">{newLabel}</span>
        {/if}
        <div class="monogram relative grid min-h-40 place-items-center overflow-hidden border-b border-base-content/80 bg-base-200" aria-hidden="true">
          <span class="absolute top-3 left-4 font-mono text-xs text-base-content/50">{String(index + 1).padStart(2, '0')}</span>
          <span class="absolute top-3 right-4 font-mono text-xs text-base-content/50">{project.year}</span>
          {#if art[project.slug]}
            {#if !project.isNew}<div class="art-dots absolute inset-0 opacity-25"></div>{/if}
            <div class="relative">
              <div class="grid size-20 place-items-center rounded-field border-2 border-base-content bg-base-100 text-base-content shadow-[4px_4px_0_0_var(--color-base-content)] transition duration-300 group-hover:-translate-y-0.5"><span class="{art[project.slug][0]} size-10"></span></div>
              <div class="absolute -right-6 -bottom-4 grid size-11 place-items-center rounded-field border-2 border-base-content transition duration-300 group-hover:translate-x-0.5" class:bg-primary={!project.isNew} class:text-primary-content={!project.isNew} class:bg-base-100={project.isNew} class:text-primary={project.isNew}><span class="{art[project.slug][1]} size-5"></span></div>
            </div>
          {:else}
            <span class="text-6xl font-extrabold tracking-[-0.08em] text-base-content/90 transition duration-300 group-hover:scale-110 group-hover:text-primary">{monogram(project.title)}</span>
          {/if}
        </div>
        <div class="flex flex-1 flex-col gap-3 p-6">
          <div class="flex items-center justify-between gap-3">
            <p class="kicker"><span class="kicker-index">#</span>{project.category}</p>
            <p class="flex items-center gap-3 font-mono text-xs text-base-content/60">
              {#if project.status === 'production'}<span class="inline-flex items-center gap-1.5 text-success"><span class="size-1.5 rounded-full bg-success"></span>{productionLabel}</span>{/if}
              {#if project.status === 'experimental'}<span class="inline-flex items-center gap-1.5 text-[color-mix(in_oklch,var(--color-warning)_65%,var(--color-base-content))]"><span class="icon-[lucide--flask-conical] size-3.5" aria-hidden="true"></span>{experimentalLabel}</span>{/if}
              {#if project.stars}<span class="inline-flex items-center gap-1" title="GitHub stars"><span class="icon-[lucide--star] size-3.5" aria-hidden="true"></span>{project.stars}</span>{/if}
            </p>
          </div>
          <h3 class="text-2xl font-bold tracking-tight"><a class="after:absolute after:inset-0 group-hover:text-primary" href={`${detailsBase}${project.slug}/`}>{project.title}</a></h3>
          <p class="text-base-content/70">{project.description}</p>
          <ul class="mt-1 flex flex-wrap gap-1.5" aria-label="Technologies">
            {#each project.tags as tag}<li class="badge badge-outline badge-sm font-mono">{tag}</li>{/each}
          </ul>
          <div class="mt-auto flex items-center gap-5 pt-3 font-mono text-sm font-semibold">
            <a class="relative z-10 inline-flex items-center gap-1.5 hover:text-primary" href={project.url} rel="noopener"><span class="icon-[simple-icons--github] size-3.5" aria-hidden="true"></span>{openLabel} ↗</a>
            {#if project.demo}<a class="relative z-10 text-base-content/60 hover:text-primary" href={project.demo} rel="noopener">{project.demo.includes('npmjs.com') ? 'npm' : demoLabel} ↗</a>{/if}
          </div>
        </div>
      </article>
    {:else}
      <p>{emptyLabel}</p>
    {/each}
  </div>
</div>

<style>
  .art-dots {
    background-image: radial-gradient(var(--color-base-content) 1px, transparent 1px);
    background-size: 14px 14px;
    mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000 30%, transparent 75%);
  }
  .is-new {
    --new-border: oklch(86% 0.17 92);
    border-color: var(--new-border);
    box-shadow: 5px 5px 0 0 var(--new-border);
  }
  .is-new:hover { box-shadow: 7px 7px 0 0 var(--color-base-content); }
  .is-new .monogram {
    border-color: var(--new-border);
    background:
      radial-gradient(color-mix(in oklch, var(--color-primary-content) 28%, transparent) 1px, transparent 1px) 0 0 / 14px 14px,
      var(--color-primary);
  }
  .is-new .monogram > span { color: var(--color-primary-content); }
  .is-new .monogram > span:last-child { color: var(--color-primary-content); }
</style>
