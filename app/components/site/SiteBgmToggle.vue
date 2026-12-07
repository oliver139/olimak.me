<script setup lang="ts">
import { useStorage } from '@vueuse/core'

const audio = useTemplateRef<HTMLAudioElement>('audio')
const muted = useStorage('site-bgm-muted', false, undefined, { initOnMounted: true, writeDefaults: false })
const ready = shallowRef(false)
const playback = shallowRef<'pending' | 'playing' | 'blocked' | 'paused'>('pending')
const canMute = computed(() => !muted.value && (playback.value === 'playing' || playback.value === 'pending'))

let idleCallback: number | undefined
let pending: AbortController | undefined

async function playMusic() {
  const player = audio.value
  if (!player || !ready.value || muted.value || pending) {
    return
  }

  const request = new AbortController()
  pending = request
  playback.value = 'pending'

  try {
    if (!player.src) {
      // Keep the track out of the app shell's preload and prefetch links.
      const { default: trackUrl } = await import('@/assets/audio/tamashi_no_kaeru_basho.mp3?url')
      const response = await fetch(trackUrl, { priority: 'low', signal: request.signal })
      if (!response.ok) {
        throw new Error(`BGM request failed (${response.status})`)
      }

      const track = await response.blob()
      if (request.signal.aborted) {
        return
      }

      player.src = URL.createObjectURL(track)
    }

    await player.play()
  } catch (error) {
    if (!request.signal.aborted) {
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
  pending?.abort()
  pending = undefined
  audio.value?.pause()
  playback.value = 'paused'
}

function toggleMusic() {
  if (canMute.value) {
    muted.value = true
    return
  }

  // Let WebKit authorize this player during the gesture, before the first fetch finishes.
  if (audio.value && !audio.value.src) {
    audio.value.load()
  }

  if (muted.value) {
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
    URL.revokeObjectURL(audio.value.src)
  }
})
</script>

<template>
  <span class="inline-flex">
    <audio
      ref="audio"
      loop
      preload="none"
      @playing="playback = 'playing'"
      @pause="playback = 'paused'"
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
