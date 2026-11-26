<script setup lang="ts">
defineProps<{
  animation: 'manual' | 'gattai' | 'gattaiSpin'
}>()
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 700" class="fill-(--ui-text,#231f20)" :class="animation === 'manual' ? '' : animation">
    <g id="letter-o">
      <path id="o-top" d="M0 69.891L49.913 0h363.328l-49.913 69.891H69.867v410.867L0 578.539z" />
      <path id="o-full" d="M0 69.891L49.913 0H500v630.109L450.087 700H0zm69.867 0v560.218h360.321V69.891z" />
    </g>

    <path id="letter-l" d="M430.188 97.737L500 0v120.805l-69.812 97.611-294.446 411.693h0 294.446H500L450.087 700H0l69.867-97.813z" />

    <g id="letter-i">
      <path id="i-short" d="M430.188 338.734L500 240.953v319.32h-69.812z" />
      <path id="i-long" d="M430.188 97.737L500 0v700h-69.812V97.737z" />
    </g>
  </svg>
</template>

<style lang="postcss" scoped>
@property --distance {
  syntax: "<length-percentage>";
  inherits: true;
  initial-value: 1280px;
}
@property --visible {
  syntax: "<number> | <percentage>";
  inherits: true;
  initial-value: 1;
}
@property --rotate {
  syntax: "<angle>";
  inherits: true;
  initial-value: 0deg;
}
svg {
  overflow: visible;
  rotate: var(--rotate);
  animation-duration: 2s;
  animation-timing-function: ease-in-out;
  animation-delay: .5s;
  animation-iteration-count: infinite;
  animation-direction: alternate;
  &.gattai {
    animation-name: gattai;
  }
  &.gattaiSpin {
    animation-name: gattaiSpin;
  }
}
#o-full, #i-long {
  opacity: var(--visible);
}
#letter-o {
  transform: translateX(calc(var(--distance) * -1));
}
#letter-i {
  transform: translateX(var(--distance));
}

@keyframes gattai {
  0%, 15% {
    --distance: 80rem;
    --visible: 1;
    --rotate: 0deg;
  }
  90%, 100% {
    --distance: 0;
    --visible: 0;
    --rotate: 0deg;
  }
}
@keyframes gattaiSpin {
  0%, 15% {
    --distance: 80rem;
    --visible: 1;
    --rotate: 0deg;
  }
  60%, 70% {
    --distance: 0;
    --visible: 0;
    --rotate: 0deg;
  }
  90%, 100% {
    --distance: 0;
    --visible: 0;
    --rotate: 360deg;
  }
}
</style>
