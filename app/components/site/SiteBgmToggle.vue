<script setup lang="ts">
import { useStorage } from '@vueuse/core'

const fadeInSeconds = 0.8
const fadeOutSeconds = 0.5

const audio = useTemplateRef<HTMLAudioElement>('audio')
const muted = useStorage('site-bgm-muted', false, undefined, { initOnMounted: true, writeDefaults: false })
const visibility = useDocumentVisibility()
const shouldPause = computed(() => muted.value || visibility.value !== 'visible')
const ready = shallowRef(false)
const playback = shallowRef<'pending' | 'playing' | 'blocked' | 'paused'>('pending')
const canMute = computed(() => !muted.value && (playback.value === 'playing' || playback.value === 'pending'))

let idleCallback: number | undefined
let pending: Promise<void> | undefined
let output: { context: AudioContext, gain: AudioParam } | undefined
let pauseTimer: ConstantSourceNode | undefined

function prepareOutput(player: HTMLAudioElement) {
  if (output || typeof AudioContext === 'undefined' || typeof AudioContext.prototype.createConstantSource !== 'function') {
    return
  }

  let context: AudioContext | undefined
  try {
    context = new AudioContext()
    const volume = context.createGain()
    volume.gain.value = 0
    context.createMediaElementSource(player).connect(volume).connect(context.destination)
    output = { context, gain: volume.gain }
    context.onstatechange = syncPlayback
  } catch {
    // Leave the native player available if Web Audio can't be initialized.
    void context?.close()
  }
}

function cancelPause() {
  if (pauseTimer) {
    pauseTimer.onended = null
    pauseTimer = undefined
  }
}

function fadeTo(target: 0 | 1, duration: number) {
  if (!output) {
    return
  }

  const { context, gain } = output
  const now = context.currentTime
  const end = now + duration

  // Reverse an interrupted fade from its current level.
  const current = gain.value
  gain.cancelScheduledValues(now)
  gain.setValueAtTime(current, now)
  gain.linearRampToValueAtTime(target, end)

  if (target === 0) {
    // Hidden tabs throttle JS timers. A silent source signals the end on the audio clock.
    pauseTimer = context.createConstantSource()
    pauseTimer.onended = pauseImmediately
    pauseTimer.start(now)
    pauseTimer.stop(end)
  }
}

function syncPlayback() {
  if (!audio.value || pending) {
    return
  }

  const context = output?.context
  if (audio.value.paused) {
    // A slow resume can finish after the player has already paused.
    if (context?.state === 'running') {
      void context.suspend().catch(() => {
        // The player stays paused even if the context closes during suspension.
      })
    }
    return
  }

  if (context && context.state !== 'running') {
    // A suspended audio clock can't finish a fade-out.
    if (shouldPause.value) {
      pauseImmediately()
    } else if (playback.value !== 'blocked') {
      playback.value = 'blocked'
      // Playback can restart from media controls or while suspend() is in flight.
      if (context.state === 'suspended') {
        void context.resume().catch(syncPlayback)
      }
    }
  } else if (!shouldPause.value && playback.value !== 'playing') {
    playback.value = 'playing'
    fadeTo(1, fadeInSeconds)
  }
}

async function playMusic() {
  const player = audio.value
  if (!player || !ready.value || shouldPause.value) {
    return
  }

  prepareOutput(player)
  if (output && output.context.state !== 'running') {
    // resume() can stay pending until a trusted gesture. Don't delay play() for it.
    void output.context.resume().catch(syncPlayback)
  }
  if (pending) {
    return
  }

  if (pauseTimer) {
    cancelPause()
    if (!player.paused && !player.error) {
      syncPlayback()
      return
    }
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
    if (pending === request) {
      pending = undefined
      syncPlayback()
    }
  } catch (error) {
    if (pending === request) {
      pending = undefined
      playback.value = error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'blocked'
        : 'paused'
      syncPlayback()
    }
  }
}

function resetPlayback() {
  cancelPause()
  if (output) {
    const { context, gain } = output
    gain.cancelScheduledValues(context.currentTime)
    gain.value = 0
  }
  pending = undefined
  playback.value = 'paused'
  syncPlayback()
}

function pauseImmediately() {
  audio.value?.pause()
  resetPlayback()
}

function pauseMusic() {
  if (playback.value === 'playing' && output?.context.state === 'running') {
    playback.value = 'paused'
    fadeTo(0, fadeOutSeconds)
  } else {
    pauseImmediately()
  }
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

watch([ready, shouldPause], ([canLoad, pause]) => {
  if (pause) {
    pauseMusic()
  } else if (canLoad) {
    void playMusic()
  } else {
    playback.value = 'pending'
  }
}, { flush: 'sync' })

useEventListener(['click', 'keydown'], (event) => {
  if (event.isTrusted && (playback.value === 'blocked' || (pending && output?.context.state === 'suspended'))) {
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

  if (output) {
    output.context.onstatechange = null
    void output.context.close()
    output = undefined
  }
  pauseImmediately()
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
      @playing="syncPlayback"
      @pause="audio?.paused && playback === 'playing' && resetPlayback()"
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
