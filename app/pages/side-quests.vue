<script setup lang="ts">
const { t, locale } = useI18n()
const { data, status, error, refresh, page, pageCount, visibleItems } = usePullRequests()
const now = useNow({ interval: 60000 })
const dateLocale = computed(() => locale.value === 'zh' ? 'zh-Hant' : locale.value)
const relativeFormatter = computed(() => new Intl.RelativeTimeFormat(dateLocale.value, { numeric: 'auto' }))
const absoluteFormatter = computed(() => new Intl.DateTimeFormat(dateLocale.value, { dateStyle: 'medium' }))

function relativeDate(date: string): string {
  const seconds = Math.min(0, (Date.parse(date) - now.value.getTime()) / 1000)
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  const [unit, size] = units.find(([, size]) => Math.abs(seconds) >= size) ?? ['second', 1]
  return relativeFormatter.value.format(Math.round(seconds / size), unit)
}
const title = computed(() => t('site.menu.sideQuests'))

useHead({ title })
</script>

<template>
  <div class="w-full max-w-3xl space-y-10 pb-8 lg:px-4">
    <h1 class="font-serif text-4xl/tight text-highlighted sm:text-6xl">{{ title }}</h1>

    <section class="space-y-4" aria-labelledby="products-heading">
      <h2 id="products-heading" class="font-serif text-3xl text-highlighted">{{ $t('sideQuests.product') }}</h2>
      <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
        <li v-for="item in 3" :key="item">{{ $t('sideQuests.productPlaceholder', { number: item }) }}</li>
      </ul>
    </section>

    <section class="space-y-4" aria-labelledby="pull-requests-heading">
      <h2 id="pull-requests-heading" class="font-serif text-3xl text-highlighted">{{ $t('sideQuests.pullRequests') }}</h2>
      <p v-if="status === 'idle' || status === 'pending'" role="status">{{ $t('sideQuests.prList.loading') }}</p>
      <div v-else-if="error" role="alert">
        <p>{{ $t('sideQuests.prList.error') }}</p>
        <UButton variant="link" @click="refresh()">{{ $t('sideQuests.prList.retry') }}</UButton>
      </div>
      <template v-else-if="data">
        <p v-if="!data.items.length">{{ $t('sideQuests.prList.empty') }}</p>
        <ul class="list-disc space-y-3 pl-6 text-lg/relaxed text-toned">
          <li v-for="item in visibleItems" :key="item.id">
            <a :href="item.repository.owner.url"><img
              :src="item.repository.owner.avatarUrl"
              :alt="$t('sideQuests.prList.ownerAvatar', { owner: item.repository.owner.login })"
              width="32"
              height="32"
              loading="lazy"
            ></a>
            <a :href="item.repository.url">{{ item.repository.owner.login }} / {{ item.repository.name }}</a>
            <p>{{ $t('sideQuests.prList.stars', { count: item.repository.stars }) }} · {{ $t(`sideQuests.prList.status.${item.status}`) }}</p>
            <a :href="item.url">{{ item.title }} #{{ item.number }}</a>
            <p><time :datetime="item.createdAt" :title="absoluteFormatter.format(new Date(item.createdAt))">{{ relativeDate(item.createdAt) }}</time></p>
          </li>
        </ul>
        <nav v-if="pageCount > 1" :aria-label="$t('sideQuests.prList.pagination')">
          <UButton variant="link" :disabled="page === 1" @click="page--">{{ $t('sideQuests.prList.previous') }}</UButton>
          <span role="status">{{ $t('sideQuests.prList.page', { page, total: pageCount }) }}</span>
          <UButton variant="link" :disabled="page === pageCount" @click="page++">{{ $t('sideQuests.prList.next') }}</UButton>
        </nav>
        <p>{{ $t('sideQuests.prList.updated', { date: absoluteFormatter.format(new Date(data.updatedAt)) }) }}</p>
      </template>
    </section>
  </div>
</template>

<style scoped>

</style>
