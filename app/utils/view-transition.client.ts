export type ThemeToggleStyle = 'fade' | 'square'

export async function toggleDark(event: MouseEvent, style: ThemeToggleStyle = 'fade') {
  const colorMode = useColorMode()
  const nextMode = colorMode.value === 'dark'
    ? 'light'
    : 'dark'

  if (typeof document.startViewTransition !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    colorMode.preference = nextMode
    return
  }

  const button = event.currentTarget
  const rect = style === 'square' && button instanceof Element
    ? button.getBoundingClientRect()
    : undefined
  const root = document.documentElement
  const transition = document.startViewTransition(async () => {
    root.classList.toggle('theme-square', Boolean(rect))
    colorMode.preference = nextMode
    await nextTick()
  })

  if (!rect) {
    return
  }

  void transition.finished.then(() => root.classList.remove('theme-square'))
  try {
    await transition.ready
  } catch {
    // The browser can skip a transition when another toggle interrupts it.
    return
  }

  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.max(x, window.innerWidth - x, y, window.innerHeight - y)
  const enteringDark = nextMode === 'dark'
  // In light mode, cut a growing square out of the old dark snapshot.
  const outline = enteringDark ? '' : '0 0, 100% 0, 100% 100%, 0 100%, 0 0, '
  const clipPath = (enteringDark
    ? [radius, 0]
    : [0, radius]).map((r) => {
    const left = x - r
    const right = x + r
    const top = y - r
    const bottom = y + r
    return `polygon(evenodd, ${outline}${left}px ${top}px, ${right}px ${top}px, ${right}px ${bottom}px, ${left}px ${bottom}px, ${left}px ${top}px)`
  })

  const mask = root.animate({
    clipPath,
  }, {
    duration: 400,
    easing: 'ease-out',
    fill: 'both',
    pseudoElement: '::view-transition-old(root)',
  })

  // Release the final clip only after the snapshots are gone.
  void transition.finished.then(() => mask.cancel())
}
