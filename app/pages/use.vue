<script setup lang="ts">
const title = computed(() => $t('site.menu.use'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">Things I am using in daily life</p>
    </div>

    <section class="space-y-3">
      <h2 class="font-serif text-3xl">Hardware</h2>
      <ul class="list-disc space-y-3 pl-4 text-lg">
        <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
      </ul>

      <article>
        <h3 class="text-2xl">Gaming</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Music</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Coffee</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Tea</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>
    </section>

    <section class="space-y-3">
      <h2 class="font-serif text-3xl">Development</h2>

      <article>
        <h3 class="text-2xl">Coding</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Browser</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Design</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">CLI</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Starter Template</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>

      <article>
        <h3 class="text-2xl">Misc.</h3>
        <ul class="list-disc space-y-3 pl-4 text-lg">
          <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, impedit.</li>
        </ul>
      </article>
    </section>
  </div>
</template>

<style scoped>

</style>
