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
    <h1 class="text-5xl">Nice to meet you!</h1>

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

    <AboutCard title="About Me" icon="i-iconoir-user">
      <p>I am a frontend developer based in Hong Kong and a true believer of VueJS. Apart from daily work, I also roam around the web and find Open Source projects that I may contribute to.</p>
    </AboutCard>

    <AboutCard title="Open Source Project" icon="i-iconoir-git-pull-request">
      <p>I always think that Open Source Projects are so amazing. A group of people driven by passion work on something for free and many of these projects are actually affecting major of the website we browse today. This is so awesome and make me feel excited to join the community! On the other hand, I also believe that contributing makes people code better.</p>
      <p>Recently, I am still surfing around and try to contribute more or even become a team member of any OSS project, but that would be a long story I believe.</p>
    </AboutCard>

    <AboutCard title="Recent Thought" icon="i-hugeicons-thought-bubble">
      <p>In this AI era, everything are changing so quickly and no one knows how would the things go. Currently being confused but still working hard to catch up and hope I can successfully survive in this era.</p>
    </AboutCard>

    <AboutCard title="Interest" icon="i-ph-puzzle-piece">
      <p>Outside of programming, I enjoy brewing coffee and currently having a bit interest in making cocktails. Recently I am thinking of taking relevant courses to learn more about it. I shared some of my recipe <NuxtLinkLocale to="/collections/recipes" class="italic underline underline-offset-4">here</NuxtLinkLocale>.</p>
      <p>I am also collecting vinyl records and cassette tapes. See my collection <NuxtLinkLocale to="/collections" class="italic underline underline-offset-4">here</NuxtLinkLocale></p>
    </AboutCard>
  </div>
</template>

<style scoped>

</style>
