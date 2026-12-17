<script setup lang="ts">
import { coffeeRecipes } from '@/data/recipes'

const title = computed(() => $t('collections.recipe.title'))

useHead({ title })
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.recipe.intro') }}</p>
    </div>

    <article class="space-y-3">
      <h2 class="font-serif text-3xl">{{ $t(`collections.coffee.title`) }}</h2>
      <ul class="space-y-3 text-lg">
        <li v-for="(recipe, index) in coffeeRecipes" :key="index">
          <dl class="[&_dt]:font-semibold [&>div]:flex [&>div]:items-center [&>div]:gap-2">
            <div>
              <dt>Tools:</dt>
              <dd>{{ recipe.tools }}</dd>
            </div>
            <div>
              <dt>Grinder Setting:</dt>
              <dd class="text-start!">
                {{ recipe.grinder }}
                <template v-if="recipe.ticks">
                  <br>
                  <span class="italic">{{ recipe.ticks }} ticks</span>
                </template>
              </dd>
            </div>
            <div>
              <dt>Coffee Beans:</dt>
              <dd>{{ recipe.coffeeBeans }}</dd>
            </div>
            <div>
              <dt>Output:</dt>
              <dd>{{ recipe.output }}</dd>
            </div>
            <div>
              <dt>Ratio:</dt>
              <dd>{{ recipe.ratio }}</dd>
            </div>
            <div>
              <dt>Expected Time:</dt>
              <dd>{{ recipe.expectedTime }}</dd>
            </div>
            <div>
              <dt>Method:</dt>
              <dd>{{ recipe.method }}</dd>
            </div>
          </dl>
        </li>
      </ul>
    </article>
  </div>
</template>

<style scoped>

</style>
