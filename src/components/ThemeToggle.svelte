<script lang="ts">
  export let label: string;

  function toggle() {
    const next = document.documentElement.dataset.theme === 'tinta' ? 'papel' : 'tinta';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  }
</script>

<button class="btn btn-circle btn-ghost btn-sm" type="button" aria-label={label} title={label} on:click={toggle}>
  <span class="sun icon-[lucide--sun] size-[1.1rem]" aria-hidden="true"></span>
  <span class="moon icon-[lucide--moon] size-[1.1rem]" aria-hidden="true"></span>
</button>

<style>
  .moon { display: none; }
  :global(html[data-theme='tinta']) .sun { display: none; }
  :global(html[data-theme='tinta']) .moon { display: block; }
</style>
