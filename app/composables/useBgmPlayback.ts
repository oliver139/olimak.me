import type { TemplateRef } from 'vue'
import { useStorage } from '@vueuse/core'

interface BgmPlaybackOptions {
  src: string
  fadeInSeconds: number
  fadeOutSeconds: number
}

type Playback = 'pending' | 'playing' | 'blocked' | 'paused'

export function useBgmPlayback(audio: TemplateRef<HTMLAudioElement>, options: BgmPlaybackOptions) {
  const muted = useStorage('site-bgm-muted', false, undefined, { initOnMounted: true, writeDefaults: false })
  const visibility = useDocumentVisibility()
  const shouldPause = computed(() => muted.value || visibility.value !== 'visible')
  const ready = shallowRef(false)
  const playback = shallowRef<Playback>('pending')
  const isPlaying = computed(() => playback.value === 'playing')
  const canMute = computed(() => !muted.value && (isPlaying.value || playback.value === 'pending'))

  let idleCallback: number | undefined
  let pendingPlay: Promise<void> | undefined
  let output: ReturnType<typeof createAudioOutput>

  function finishPause() {
    pendingPlay = undefined
    playback.value = 'paused'
    audio.value?.pause()
    output?.suspend()
  }

  function pause() {
    if (isPlaying.value && output?.state === 'running') {
      playback.value = 'paused'
      output.fadeOut(finishPause)
    } else {
      finishPause()
    }
  }

  function syncPlayback() {
    const player = audio.value
    if (!player || pendingPlay) {
      return
    }

    if (player.paused) {
      // A slow resume can finish after the player has already paused.
      output?.suspend()
      return
    }

    if (output && output.state !== 'running') {
      if (shouldPause.value) {
        // A suspended audio clock can't finish a fade-out.
        finishPause()
        return
      }
      if (output.state === 'suspended' && playback.value !== 'blocked') {
        output.resume()
      }
      playback.value = 'blocked'
      return
    }

    if (!shouldPause.value && !isPlaying.value) {
      playback.value = 'playing'
      output?.fadeIn()
    }
  }

  async function play() {
    const player = audio.value
    if (!player || !ready.value || shouldPause.value) {
      return
    }

    output ??= createAudioOutput(player, options, syncPlayback)
    // Request both operations within the gesture. resume() can stay pending.
    output?.resume()
    if (pendingPlay) {
      return
    }
    if (!player.paused && !player.error) {
      // Reverse an unfinished fade-out without restarting the track.
      syncPlayback()
      return
    }

    if (!player.src || player.error) {
      player.src = options.src
    }

    playback.value = 'pending'
    const request = player.play()
    pendingPlay = request
    try {
      await request
    } catch (error) {
      if (pendingPlay === request) {
        playback.value = error instanceof DOMException && error.name === 'NotAllowedError'
          ? 'blocked'
          : 'paused'
      }
    } finally {
      if (pendingPlay === request) {
        pendingPlay = undefined
        syncPlayback()
      }
    }
  }

  function toggle() {
    if (canMute.value) {
      muted.value = true
    } else if (muted.value) {
      // Unmuting skips the idle wait and starts playback within the gesture.
      ready.value = true
      muted.value = false
    } else {
      void play()
    }
  }

  watch([ready, shouldPause], ([canLoad, paused]) => {
    if (paused) {
      pause()
    } else if (canLoad) {
      void play()
    } else {
      playback.value = 'pending'
    }
  }, { flush: 'sync' })

  useEventListener(audio, 'playing', syncPlayback)
  useEventListener(audio, 'pause', () => {
    if (audio.value?.paused && isPlaying.value) {
      finishPause()
    }
  })
  useEventListener(['click', 'keydown'], (event) => {
    if (event.isTrusted && (playback.value === 'blocked' || (pendingPlay && output?.state === 'suspended'))) {
      void play()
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

    pendingPlay = undefined
    output?.close()
    const player = audio.value
    if (player?.src) {
      player.pause()
      player.removeAttribute('src')
      player.load()
    }
  })

  return { isPlaying, canMute, toggle }
}

function createAudioOutput(player: HTMLAudioElement, options: BgmPlaybackOptions, onStateChange: () => void) {
  if (typeof AudioContext === 'undefined' || typeof AudioContext.prototype.createConstantSource !== 'function') {
    return
  }

  let context: AudioContext | undefined
  let gain: AudioParam
  try {
    context = new AudioContext()
    const volume = context.createGain()
    gain = volume.gain
    gain.value = 0
    context.createMediaElementSource(player).connect(volume).connect(context.destination)
  } catch {
    // Leave the native player available if Web Audio can't be initialized.
    void context?.close()
    return
  }

  context.onstatechange = onStateChange
  let pauseTimer: ConstantSourceNode | undefined

  function cancelPause() {
    if (pauseTimer) {
      pauseTimer.onended = null
      pauseTimer = undefined
    }
  }

  function fadeTo(target: 0 | 1, now: number, end: number) {
    const current = gain.value
    gain.cancelScheduledValues(now)
    gain.setValueAtTime(current, now)
    gain.linearRampToValueAtTime(target, end)
  }

  return {
    get state() {
      return context.state
    },
    resume() {
      cancelPause()
      if (context.state !== 'running') {
        void context.resume().catch(onStateChange)
      }
    },
    fadeIn() {
      const now = context.currentTime
      fadeTo(1, now, now + options.fadeInSeconds)
    },
    fadeOut(onEnded: () => void) {
      const now = context.currentTime
      const end = now + options.fadeOutSeconds
      fadeTo(0, now, end)
      // Hidden tabs throttle JS timers. A silent source signals the end on the audio clock.
      pauseTimer = context.createConstantSource()
      pauseTimer.onended = onEnded
      pauseTimer.start(now)
      pauseTimer.stop(end)
    },
    suspend() {
      cancelPause()
      gain.cancelScheduledValues(context.currentTime)
      gain.value = 0
      if (context.state === 'running') {
        void context.suspend().catch(() => {
          // The player stays paused even if the context closes during suspension.
        })
      }
    },
    close() {
      cancelPause()
      context.onstatechange = null
      void context.close()
    },
  }
}
