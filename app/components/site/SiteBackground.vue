<template>
  <div id="site-bg" class="pointer-events-none fixed inset-0 -left-3 -z-1" aria-hidden="true">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      class="block"
      focusable="false"
    >
      <defs>
        <pattern id="site-bg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <g stroke="var(--site-bg-line-color)" stroke-width="1.5" stroke-dasharray="0 5" stroke-linecap="round">
            <line x1="1" y1="1" x2="21" y2="1" />
            <line x1="1" y1="1" x2="1" y2="21" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#site-bg-grid)" />
    </svg>
  </div>
</template>

<style scoped>
#site-bg {
  --site-bg-line-color: light-dark(var(--color-neutral-300), var(--color-neutral-600));
  --site-bg-fade: radial-gradient(ellipse 80% 80% at 0% 100%, #000 50%, transparent 90%);
  mask-image: var(--site-bg-fade);
  -webkit-mask-image: var(--site-bg-fade);
}
</style>
