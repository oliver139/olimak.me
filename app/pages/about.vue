<script setup lang="ts">
interface AboutCardProps {
  section: keyof typeof icons
}

defineSlots<{
  icon?: (props: AboutCardProps) => unknown
}>()

const icons = {
  profile: 'i-iconoir-user',
  openSource: 'i-iconoir-git-pull-request',
  thoughts: 'i-hugeicons-thought-bubble',
  interests: 'i-ph-puzzle-piece',
}

const [DefineAboutCard, AboutCard] = createReusableTemplate<AboutCardProps>({ inheritAttrs: false })
const { t } = useI18n()
const title = computed(() => t('site.menu.about'))

useHead({ title })

// const menu =
</script>

<template>
  <div id="self-intro" class="space-y-8 text-start">
    <h1 class="text-5xl">{{ $t('about.greeting') }}</h1>

    <DefineAboutCard v-slot="{ section, $slots }">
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
          {{ $t(`about.${section}.title`) }}
          <slot name="icon" :section="section">
            <UIcon :name="icons[section]" class="text-2xl lg:text-3xl" />
          </slot>
        </h2>
        <component :is="$slots.default" />
      </section>
    </DefineAboutCard>

    <AboutCard section="profile">
      <p>{{ $t('about.profile.intro') }}</p>
    </AboutCard>

    <AboutCard section="openSource">
      <p>{{ $t('about.openSource.community') }}</p>
      <p>{{ $t('about.openSource.contributing') }}</p>
    </AboutCard>

    <AboutCard section="thoughts">
      <p>{{ $t('about.thoughts.ai') }}</p>
    </AboutCard>

    <AboutCard section="interests">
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
