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
        <pattern id="site-bg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <g stroke="var(--site-bg-line-color)" stroke-width="1.5" stroke-dasharray="4 4" stroke-linecap="butt">
            <line x1="1" y1="1" x2="39" y2="1" />
            <line x1="1" y1="1" x2="1" y2="39" />
          </g>
        </pattern>
        <mask
          id="site-bg-grid-mask"
          x="0"
          y="0"
          width="100%"
          height="100%"
          maskUnits="userSpaceOnUse"
          mask-type="alpha"
        >
          <rect width="100%" height="100%" fill="url(#site-bg-grid)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#site-bg-grid)" />
      <g mask="url(#site-bg-grid-mask)">
        <circle
          class="site-bg-wave"
          cx="0"
          cy="100%"
          r="0"
          fill="none"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
#site-bg {
  --site-bg-line-color: light-dark(var(--color-neutral-300), var(--color-neutral-700));
  --site-bg-fade: radial-gradient(ellipse 80% 80% at 0% 100%, #000 50%, transparent 90%);
  --site-bg-wave-color: light-dark(var(--color-neutral-500), var(--color-neutral-400));
  --site-bg-wave-width: 80px;
  --site-bg-wave-duration: 8s;
  mask-image: var(--site-bg-fade);
  -webkit-mask-image: var(--site-bg-fade);
}

.site-bg-wave {
  stroke: var(--site-bg-wave-color);
  stroke-width: var(--site-bg-wave-width);
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .site-bg-wave {
    animation: grid-arc-wave var(--site-bg-wave-duration) linear infinite;
  }
}

@keyframes grid-arc-wave {
  0% {
    r: 0px;
    opacity: 0;
  }
  12% {
    opacity: 0.8;
  }
  80% {
    opacity: 0.5;
  }
  100% {
    r: 150vmax;
    opacity: 0;
  }
}
</style>
