<script setup lang="ts">
const audio = useTemplateRef<HTMLAudioElement>('audio')
const { isPlaying, canMute, toggle } = useBgmPlayback(audio, {
  src: '/audio/tamashi_no_kaeru_basho.mp3',
  fadeInSeconds: 0.8,
  fadeOutSeconds: 0.5,
})
</script>

<template>
  <span class="inline-flex">
    <audio ref="audio" loop preload="none" />
    <UButton
      color="primary"
      class="size-10 p-0"
      variant="ghost"
      :icon="isPlaying ? 'i-iconoir-sound-high' : 'i-iconoir-sound-off'"
      size="xl"
      :aria-label="canMute ? $t('site.bgm.mute') : $t('site.bgm.play')"
      @click.stop="toggle"
      @keydown.enter.stop
      @keydown.space.stop
    />
  </span>
</template>

<style scoped>
</style>
