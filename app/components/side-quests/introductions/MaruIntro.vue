<script setup lang="ts">
const { locale } = useI18n()
const [DefineEnglish, EnglishIntro] = createReusableTemplate()
</script>

<template>
  <div class="space-y-4">
    <DefineEnglish>
      <p lang="en">
        Maru.re is an open-source project that helps you learn Japanese by singing along to YouTube videos.
        The lyrics follow the music, and you can turn on furigana to see how to read unfamiliar kanji.
      </p>
      <p lang="en">
        The project began as a free alternative to jpmarumaru.com, which went offline in August 2024.
        I joined Anthony Fu and other contributors after seeing his post on Threads inviting people to help build Maru.re.
      </p>
    </DefineEnglish>

    <template v-if="locale === 'zh'">
      <EnglishIntro />
    </template>
    <template v-else-if="locale === 'ja'">
      <EnglishIntro />
    </template>
    <EnglishIntro v-else />
  </div>
</template>

<style scoped>

</style>
