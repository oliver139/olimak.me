<script setup lang="ts">
import SideQuestsPage from '@/pages/side-quests.vue'
</script>

<template>
  <SideQuestsPage>
    <template #creations="{ items }">
      <ul class="flex flex-wrap gap-4">
        <li v-for="product in items" :key="product.id">
          <CreationPreview :product="product">
            <template #visitIcon>
              <RetroSprite icon="external" class="size-4" />
            </template>
            <template #close>
              <button
                type="button"
                class="
                  retro-button mr-4 grid size-8 cursor-pointer
                  place-items-center self-center
                "
                :aria-label="$t('retro.close')"
              >
                <RetroSprite icon="window-close" class="size-4" />
              </button>
            </template>
          </CreationPreview>
        </li>
      </ul>
    </template>

    <template #pullRequests="{ items }">
      <PullRequestList :items="items">
        <template #statusIcon="{ status }">
          <span class="shrink-0" :title="$t(`retro.pullRequest.${status}`)">
            <RetroSprite :icon="`pr-${status}`" class="size-5" />
            <span class="sr-only">{{ $t(`retro.pullRequest.${status}`) }}</span>
          </span>
        </template>
        <template #starIcon>
          <RetroSprite icon="star" class="size-4" />
        </template>
      </PullRequestList>
    </template>
  </SideQuestsPage>
</template>

<style scoped>
</style>
