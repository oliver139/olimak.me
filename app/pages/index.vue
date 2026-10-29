<script setup lang="ts">
</script>

<template>
  <div>
    <!-- <Button label="Verify" severity="success" class="pt-5" /> -->
    <ThemeToggler />
    <UButton color="primary">
      Special Action
    </UButton>
    <p class="bg-yellow-500">{{ $colorMode }}</p>
    <div>{{ $colorMode.value }}</div>
  </div>
</template>

<style scoped>

</style>
