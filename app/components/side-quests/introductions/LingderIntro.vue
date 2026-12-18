<script setup lang="ts">
const { locale } = useI18n()
const [DefineEnglish, EnglishIntro] = createReusableTemplate()
</script>

<template>
  <div class="space-y-4">
    <DefineEnglish>
      <p lang="en">
        Lingder is a flashcard application for learning both Zhuyin and Japanese kana (hiragana and katakana).
        Each card includes a pronunciation guide and an audio recording.
      </p>
      <p lang="en">
        I created Lingder because I wanted to learn Zhuyin, a phonetic system used in Taiwan to teach Mandarin.
        The project also gave me an opportunity to experiment with vibe coding.
        I built the entire website using natural language prompts to guide the AI, from the overall layout to how each card responds to a swipe.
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
