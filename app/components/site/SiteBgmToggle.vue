<script setup lang="ts">
import { useStorage } from '@vueuse/core'

const audio = useTemplateRef<HTMLAudioElement>('audio')
const muted = useStorage('site-bgm-muted', false, undefined, { initOnMounted: true, writeDefaults: false })
const ready = shallowRef(false)
const playback = shallowRef<'pending' | 'playing' | 'blocked' | 'paused'>('pending')
const canMute = computed(() => !muted.value && (playback.value === 'playing' || playback.value === 'pending'))

let idleCallback: number | undefined
let pending: Promise<void> | undefined

async function playMusic() {
  const player = audio.value
  if (!player || !ready.value || muted.value || pending) {
    return
  }

  // Assign the URL only when playback is requested so the browser can stream it.
  if (!player.src || player.error) {
    player.src = '/audio/tamashi_no_kaeru_basho.mp3'
  }

  playback.value = 'pending'
  const request = player.play()
  pending = request
  try {
    await request
  } catch (error) {
    if (pending === request) {
      playback.value = error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'blocked'
        : 'paused'
    }
  } finally {
    if (pending === request) {
      pending = undefined
    }
  }
}

function pauseMusic() {
  pending = undefined
  audio.value?.pause()
  playback.value = 'paused'
}

function toggleMusic() {
  if (canMute.value) {
    muted.value = true
    return
  }

  if (muted.value) {
    // Start within the user gesture even if the page hasn't reached idle yet.
    ready.value = true
    muted.value = false
  } else {
    void playMusic()
  }
}

watch([ready, muted], ([canLoad, isMuted]) => {
  if (isMuted) {
    pauseMusic()
  } else if (canLoad) {
    void playMusic()
  } else {
    playback.value = 'pending'
  }
}, { flush: 'sync' })

useEventListener(['click', 'keydown'], (event) => {
  if (playback.value === 'blocked' && event.isTrusted) {
    void playMusic()
  }
})

onMounted(() => {
  function scheduleMusic() {
    idleCallback = requestIdleCallback(() => {
      ready.value = true
    })
  }

  if (document.readyState === 'complete') {
    scheduleMusic()
  } else {
    useEventListener(window, 'load', scheduleMusic, { once: true })
  }
})

onBeforeUnmount(() => {
  if (idleCallback !== undefined) {
    cancelIdleCallback(idleCallback)
  }

  pauseMusic()
  if (audio.value?.src) {
    audio.value.removeAttribute('src')
    audio.value.load()
  }
})
</script>

<template>
  <span class="inline-flex">
    <audio
      ref="audio"
      loop
      preload="none"
      @playing="!audio?.paused && (playback = 'playing')"
      @pause="audio?.paused && (playback = 'paused')"
    />
    <UButton
      color="primary"
      class="size-10 p-0"
      variant="ghost"
      :icon="playback === 'playing' ? 'i-iconoir-sound-high' : 'i-iconoir-sound-off'"
      size="xl"
      :aria-label="canMute ? $t('site.bgm.mute') : $t('site.bgm.play')"
      @click.stop="toggleMusic"
      @keydown.enter.stop
      @keydown.space.stop
    />
  </span>
</template>

<style scoped>
</style>
