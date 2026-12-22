<script setup lang="ts">
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="256"
    height="256"
    viewBox="0 0 256 256"
    fill="none"
    class="pointer-events-none text-muted"
    focusable="false"
    aria-hidden="true"
  >
    <g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 84v88M128 24v88M232 84v88M128 144v88" stroke-dasharray="2 6" opacity="0.25" />
      <g class="layer layer-bottom" transform="translate(0 88)" opacity="0.35">
        <path d="m128 24 104 60-104 60-104-60Z" />
      </g>
      <g class="layer layer-middle" transform="translate(0 44)" opacity="0.6">
        <path d="m128 24 104 60-104 60-104-60Z" />
      </g>
      <g opacity="0.9">
        <path d="m128 24 104 60-104 60-104-60Z" />
        <!-- <path d="m76 54 104 60M76 114l104-60" opacity="0.3333333333333333" /> -->
      </g>
    </g>
  </svg>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .layer {
    --flow-duration: 5s;
    animation: layer-flow var(--flow-duration) linear infinite;
  }

  .layer-middle {
    animation-delay: calc(var(--flow-duration) / -3);
  }

  .layer-bottom {
    animation-delay: calc(var(--flow-duration) * -5 / 6);
  }
}

@keyframes layer-flow {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  16.666667% {
    opacity: 0.9;
  }
  50% {
    opacity: 0.6;
  }
  83.333333% {
    opacity: 0.35;
  }
  100% {
    transform: translateY(110px);
    opacity: 0;
  }
}
</style>
