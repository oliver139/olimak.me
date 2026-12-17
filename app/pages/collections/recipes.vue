<script setup lang="ts">
import type { CoffeeRecipe } from '@/data/recipes'
import { coffeeRecipes } from '@/data/recipes'

const title = computed(() => $t('collections.recipe.title'))

useHead({ title })

const coffeeIconDict = new Map<CoffeeRecipe['icon'], string>([
  ['Tricolate', 'i-coffee150-tricolate'],
  ['AeroPress', 'i-coffee150-aeropress'],
  ['Icicle', 'i-coffee150-timemore-icicle'],
  ['V60', 'i-coffee150-hario-v60'],
  ['Kalita', 'i-coffee150-kalita-155'],
])
</script>

<template>
  <div class="space-y-10">
    <div>
      <h1 class="mb-6">{{ title }}</h1>
      <p class="text-lg">{{ $t('collections.recipe.intro') }}</p>
    </div>

    <article class="space-y-3">
      <h2 class="font-serif text-3xl">{{ $t(`collections.coffee.title`) }}</h2>
      <ul class="grid grid-col-auto-fill-150 justify-center gap-4 text-lg">
        <li
          v-for="(recipe, index) in coffeeRecipes"
          :key="index"
          class="
            flex flex-col flex-nowrap items-center justify-center
            gap-4 border p-4
            sm:flex-row
          "
        >
          <div
            class="
              flex w-75 max-w-full shrink flex-row
              items-center justify-center gap-2
            "
          >
            <UIcon
              v-if="coffeeIconDict.has(recipe.icon)"
              :name="coffeeIconDict.get(recipe.icon)"
              class="block size-16 shrink-0"
            />
            <div>
              <div class="font-medium" aria-hidden="true">{{ recipe.tools }}</div>
              <div class="text-sm italic" aria-hidden="true">{{ recipe.method }}</div>
            </div>
          </div>
          <dl
            class="
              grid grow grid-cols-[5rem_5rem] items-start justify-center
              justify-items-center gap-x-4 gap-y-6 border-t
              max-sm:w-[90%] max-sm:pt-4
              sssm:grid-cols-[5rem_5rem_5rem_5rem]
              sm:border-t-0 sm:border-l sm:pl-4
              [&_dd]:text-center
              [&_dt]:font-semibold
            "
          >
            <div class="hidden!">
              <dt>Tools:</dt>
              <dd>{{ recipe.tools }}</dd>
            </div>
            <div class="hidden!">
              <dt>Method:</dt>
              <dd>{{ recipe.method }}</dd>
            </div>
            <div class="col-span-full flex items-center gap-2">
              <dt>
                <UIcon name="i-coffee150-grinder-classic" class="mx-auto block size-12" mode="svg" />
                <span class="sr-only">Grinder Setting:</span>
              </dt>
              <dd class="text-start!">
                {{ recipe.grinder }}
                <template v-if="recipe.ticks">
                  <br>
                  <span class="italic">{{ recipe.ticks }} ticks</span>
                </template>
              </dd>
            </div>
            <div>
              <dt>
                <UIcon name="i-ph-coffee-bean-light" class="mx-auto block size-10" mode="svg" />
                <span class="sr-only">Coffee Beans:</span>
              </dt>
              <dd>{{ recipe.coffeeBeans }}</dd>
            </div>
            <div>
              <dt>
                <UIcon name="i-ph-coffee-light" class="mx-auto block size-10" mode="svg" />
                <div class="sr-only">Output:</div>
              </dt>
              <dd>{{ recipe.output }}</dd>
            </div>
            <div>
              <dt>
                <UIcon name="i-ph-percent-light" class="mx-auto block size-10" mode="svg" />
                <div class="sr-only">Ratio:</div>
              </dt>
              <dd>{{ recipe.ratio }}</dd>
            </div>
            <div>
              <dt>
                <UIcon name="i-ph-hourglass-high-light" class="mx-auto block size-10" mode="svg" />
                <div class="sr-only">Expected Time:</div>
              </dt>
              <dd>{{ recipe.expectedTime }}</dd>
            </div>
          </dl>
        </li>
      </ul>
    </article>
  </div>
</template>

<style scoped>

</style>
