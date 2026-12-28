<script setup lang="ts">
defineProps<{ screen?: boolean }>()

const mark = '/images/retro/favicon.svg#mark'
</script>

<template>
  <svg
    viewBox="0 0 12 16"
    shape-rendering="crispEdges"
    class="overflow-visible"
    focusable="false"
    aria-hidden="true"
  >
    <g v-if="!screen">
      <use :href="mark" x=".5" y="1" fill="#5016a3" />
      <use :href="mark" x=".5" y=".5" fill="#1353dd" />
    </g>
    <use :href="mark" :fill="screen ? '#86fff5' : 'var(--link)'" />
    <path fill="#e8ffff" d="M1 0h8v.5H1zM0 1h.5v10H0zM1 1h1v1H1zM11 0h1v1h-1zM10 1h1v1h-1zM10 6h.5v6H10zM5 7h1v1H5zm1-1h1v1H6zM4 14h8v.5H4zM1 13h.5v1H1z" />
  </svg>
</template>
