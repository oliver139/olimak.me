<script setup lang="ts">
interface AboutCardProps {
  title: string
  icon?: string
}

const [DefineAboutCard, AboutCard] = createReusableTemplate<AboutCardProps>({ inheritAttrs: false })
const { t } = useI18n()
const title = computed(() => t('site.menu.about'))
const description = computed(() => t('about.description'))

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
})

// const menu =
</script>

<template>
  <div id="self-intro" class="space-y-8 text-justify">
    <h1 class="text-5xl">{{ $t('about.greeting') }}</h1>

    <DefineAboutCard v-slot="{ title: sectionTitle, icon: titleIcon, $slots }">
      <section
        class="
          text-normal space-y-4 border p-6
          lg:p-8 lg:text-lg
          xl:text-xl
          [&_a:hover]:text-muted
        "
      >
        <h2
          class="
            flex items-center gap-2 font-mono text-xl
            font-medium heading-prompt
            lg:text-2xl
          "
        >
          {{ sectionTitle }}
          <UIcon v-if="titleIcon" :name="titleIcon" class="text-2xl lg:text-3xl" />
        </h2>
        <component :is="$slots.default" />
      </section>
    </DefineAboutCard>

    <AboutCard :title="$t('about.profile.title')" icon="i-iconoir-user">
      <p>{{ $t('about.profile.intro') }}</p>
    </AboutCard>

    <AboutCard :title="$t('about.openSource.title')" icon="i-iconoir-git-pull-request">
      <p>{{ $t('about.openSource.community') }}</p>
      <p>{{ $t('about.openSource.contributing') }}</p>
    </AboutCard>

    <AboutCard :title="$t('about.thoughts.title')" icon="i-hugeicons-thought-bubble">
      <p>{{ $t('about.thoughts.ai') }}</p>
    </AboutCard>

    <AboutCard :title="$t('about.interests.title')" icon="i-ph-puzzle-piece">
      <I18nT keypath="about.interests.recipes" tag="p" scope="global">
        <template #link>
          <NuxtLinkLocale to="/collections/recipes" class="italic underline underline-offset-4">{{ $t('about.interests.recipesLink') }}</NuxtLinkLocale>
        </template>
      </I18nT>
      <I18nT keypath="about.interests.collections" tag="p" scope="global">
        <template #link>
          <NuxtLinkLocale to="/collections" class="italic underline underline-offset-4">{{ $t('about.interests.collectionsLink') }}</NuxtLinkLocale>
        </template>
      </I18nT>
    </AboutCard>
  </div>
</template>

<style scoped>

</style>
