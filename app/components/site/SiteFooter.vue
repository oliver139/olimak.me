<script setup lang="ts">
import { contactList } from '@/data/personal'
</script>

<template>
  <UFooter class="border-t">
    <template #left>
      <small class="space-x-1.5">
        <span>{{ $t('site.footer') }}</span>
        <span aria-hidden="true">•</span>
        <UModal :title="$t('site.credits')" :ui="{ overlay: 'motion-reduce:animate-none!', content: 'max-w-md rounded-none motion-reduce:animate-none!', header: 'min-h-16', title: 'm-0 font-sans text-2xl font-normal' }">
          <button type="button" class="cursor-pointer p-0 hocus:underline">
            {{ $t('site.credits') }}
          </button>

          <template #body>
            <SiteCredits variant="dialog" />
          </template>
        </UModal>
      </small>
    </template>
    <template #right>
      <ul class="flex gap-3">
        <li>
          <SiteRetroLink placement="footer" />
        </li>
        <li v-for="contact in contactList" :key="contact.href">
          <UButton
            color="primary"
            class="flex p-0"
            variant="ghost"
            :icon="contact.icon"
            :to="contact.href"
            target="_blank"
            :ui="{ leadingIcon: 'size-6' }"
            :aria-label="$t(contact.labelKey)"
          />
        </li>
      </ul>
    </template>
  </UFooter>
</template>

<style scoped>
</style>
