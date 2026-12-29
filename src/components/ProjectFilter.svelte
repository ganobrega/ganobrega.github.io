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
  function select(category: string) {
    if (category === active) return;
    active = category;
    window.posthog?.capture('project_category_filtered', { category });
  }
  const monogram = (title: string) => title.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase();
</script>

<div>
  {#if filter}
    <div class="mb-8 flex flex-wrap gap-2" aria-label="Project categories">
      <button class="btn btn-sm rounded-full font-mono" class:btn-neutral={active === 'all'} class:btn-ghost={active !== 'all'} aria-pressed={active === 'all'} on:click={() => select('all')}>{allLabel} <span class="opacity-50">{projects.length}</span></button>
      {#each categories as category}
        <button class="btn btn-sm rounded-full font-mono" class:btn-neutral={active === category} class:btn-ghost={active !== category} aria-pressed={active === category} on:click={() => select(category)}>{category} <span class="opacity-50">{projects.filter((p) => p.category === category).length}</span></button>
      {/each}
    </div>
  {/if}
  <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
    {#each visible as project, index (project.title)}
      <article class="slab slab-hover group relative flex flex-col overflow-hidden" class:is-new={project.isNew}>
        {#if project.isNew}
          <span class="new-ribbon pointer-events-none absolute top-4 -right-9 z-10 rotate-45 bg-accent px-10 py-1 font-mono text-[0.65rem] font-bold tracking-[0.2em] text-accent-content uppercase shadow-sm">{newLabel}</span>
        {/if}
        <div class="monogram relative grid min-h-36 place-items-center overflow-hidden border-b border-base-content/80 bg-base-200" aria-hidden="true">
          <span class="absolute top-3 left-4 font-mono text-xs text-base-content/50">{String(index + 1).padStart(2, '0')}</span>
          <span class="absolute top-3 right-4 font-mono text-xs text-base-content/50">{project.year}</span>
          <span class="text-6xl font-extrabold tracking-[-0.08em] text-base-content/90 transition duration-300 group-hover:scale-110 group-hover:text-primary">{monogram(project.title)}</span>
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
