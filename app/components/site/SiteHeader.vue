<script setup lang="ts">
const localePath = useLocalePath()
const [DefineMenu, ReuseMenu] = createReusableTemplate<{ sidebar?: boolean }>()

const menuItems = [
  { label: 'site.menu.home', to: '/', prefetchOn: 'visibility' },
  { label: 'site.menu.about', to: '/about', prefetchOn: 'visibility' },
  { label: 'site.menu.sideQuests', to: '/side-quests', prefetchOn: 'interaction' },
  { label: 'site.menu.use', to: '/use', prefetchOn: 'interaction' },
  { label: 'site.menu.collections', to: '/collections', prefetchOn: 'visibility' },
  { label: 'site.menu.japan', to: '/unlock-japan', prefetchOn: 'interaction' },
  // { label: 'site.menu.blog', to: '/blog' },
] as const
</script>

<template>
  <DefineMenu v-slot="{ sidebar }">
    <ul class="flex" :class="sidebar ? 'grow flex-col pxb-5' : 'flex-row gap-5'">
      <li v-for="item in menuItems" :key="item.label" :class="sidebar && 'mb-5'">
        <NuxtLinkLocale
          :to="item.to"
          :prefetch-on="sidebar ? undefined : item.prefetchOn"
          class="
            flex flex-row items-center gap-1.5 text-lg
            whitespace-nowrap transition-all
          "
          :class="sidebar ? `
            group border-b border-current p-2 pt-3
            hover:pl-4
            [&.active]:border-dashed
          ` : 'underline-offset-8 [&.active]:underline'"
          active-class="active"
        >
          <span>{{ $t(item.label) }}</span>
          <UIcon v-if="sidebar" name="i-iconoir-fast-arrow-left" class="hidden text-xl group-[.active]:block" />
        </NuxtLinkLocale>
      </li>
    </ul>
  </DefineMenu>

  <UHeader
    :title="$t('site.logoText')"
    :to="localePath('/')"
    mode="slideover"
    :toggle="{ class: 'size-10 p-0', variant: 'ghost', size: 'xl' }"
    :ui="{ title: 'rounded-none outline-offset-8!', container: 'transition-all', right: 'max-[22rem]:gap-0' }"
  >
    <template #title>
      <SiteAnimatedLogo class="h-[50px]" effect-type="hover" />
    </template>
    <template #right>
      <ReuseMenu class="mr-2 hidden lg:flex" />
      <UButton
        color="primary"
        class="size-10 p-0"
        variant="ghost"
        icon="i-iconoir-github"
        to="https://github.com/oliver139"
        size="xl"
        target="_blank"
        :aria-label="$t('site.githubProfile')"
      />
      <SiteBgmToggle />
      <SiteLanguageSwitcher />
      <SiteRetroLink placement="header" />
      <ThemeToggler toggle-style="square" />
    </template>
    <template #content="{ close }">
      <div class="flex justify-end pxt-5">
        <UButton
          color="primary"
          class="size-10 p-0"
          variant="ghost"
          icon="i-iconoir-xmark"
          size="xl"
          :aria-label="$t('site.closeMenu')"
          @click="close"
        />
      </div>
      <ReuseMenu :sidebar="true" />
      <SidebarMenuBackground class="absolute inset-0 -z-1" />
    </template>
  </UHeader>
</template>

<style scoped>
</style>
