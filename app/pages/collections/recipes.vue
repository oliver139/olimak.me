<script setup lang="ts">
import type { CoffeeRecipe } from '@/data/recipes'
import { coffeeRecipes } from '@/data/recipes'

defineSlots<{
  brewer?: (props: Pick<CoffeeRecipe, 'icon'>) => unknown
  grinder?: () => unknown
  measurement?: (props: { metric: 'coffeeBeans' | 'output' | 'ratio' | 'expectedTime' }) => unknown
}>()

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
      <h2 class="font-serif text-3xl">{{ $t('collections.coffee.title') }}</h2>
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
            <slot name="brewer" :icon="recipe.icon">
              <UIcon
                v-if="coffeeIconDict.has(recipe.icon)"
                :name="coffeeIconDict.get(recipe.icon)"
                class="block size-16 shrink-0"
              />
            </slot>
            <div>
              <div class="font-medium" aria-hidden="true">{{ $t(recipe.toolsKey) }}</div>
              <div class="text-sm italic" aria-hidden="true">{{ $t(recipe.methodKey) }}</div>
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
            <div class="sr-only">
              <dt>{{ $t('collections.recipe.tools') }}</dt>
              <dd>{{ $t(recipe.toolsKey) }}</dd>
            </div>
            <div class="sr-only">
              <dt>{{ $t('collections.recipe.method') }}</dt>
              <dd>{{ $t(recipe.methodKey) }}</dd>
            </div>
            <div class="col-span-full flex items-center gap-2">
              <dt>
                <slot name="grinder">
                  <UIcon name="i-coffee150-grinder-classic" class="mx-auto block size-12" :title="$t('collections.coffee.grinderTitle')" aria-hidden="true" />
                </slot>
                <span class="sr-only">{{ $t('collections.recipe.grinderSetting') }}</span>
              </dt>
              <dd class="text-start!">
                {{ $t(recipe.grinderKey) }}
                <template v-if="recipe.ticks">
                  <br>
                  <span class="italic">{{ $t('collections.coffee.ticks', { count: recipe.ticks }) }}</span>
                </template>
              </dd>
            </div>
            <div>
              <dt>
                <slot name="measurement" metric="coffeeBeans">
                  <UIcon name="i-ph-coffee-bean-light" class="mx-auto block size-10" mode="svg" />
                </slot>
                <span class="sr-only">{{ $t('collections.recipe.coffeeBeans') }}</span>
              </dt>
              <dd>{{ recipe.coffeeBeans }}</dd>
            </div>
            <div>
              <dt>
                <slot name="measurement" metric="output">
                  <UIcon name="i-ph-coffee-light" class="mx-auto block size-10" mode="svg" />
                </slot>
                <div class="sr-only">{{ $t('collections.recipe.output') }}</div>
              </dt>
              <dd>{{ recipe.output }}</dd>
            </div>
            <div>
              <dt>
                <slot name="measurement" metric="ratio">
                  <UIcon name="i-ph-percent-light" class="mx-auto block size-10" mode="svg" />
                </slot>
                <div class="sr-only">{{ $t('collections.recipe.ratio') }}</div>
              </dt>
              <dd>{{ recipe.ratio }}</dd>
            </div>
            <div>
              <dt>
                <slot name="measurement" metric="expectedTime">
                  <UIcon name="i-ph-hourglass-high-light" class="mx-auto block size-10" mode="svg" />
                </slot>
                <div class="sr-only">{{ $t('collections.recipe.expectedTime') }}</div>
              </dt>
              <dd>{{ recipe.timeUnitKey ? $t(recipe.timeUnitKey, { count: recipe.expectedTime }) : recipe.expectedTime }}</dd>
            </div>
          </dl>
        </li>
      </ul>
    </article>
  </div>
</template>

<style scoped>

</style>
