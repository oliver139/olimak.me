export async function closeAndSwitchEdition(event: MouseEvent) {
  const link = event.currentTarget
  if (!import.meta.client || !(link instanceof HTMLAnchorElement) || event.defaultPrevented) {
    return
  }
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return
  }
  if ((link.target && link.target !== '_self') || link.hasAttribute('download')) {
    return
  }

  if (document.querySelector('.edition-shutdown')) {
    event.preventDefault()
    return
  }

  const overlay = document.createElement('div')
  overlay.className = 'edition-shutdown'
  overlay.setAttribute('aria-hidden', 'true')
  document.body.append(overlay)

  // With reduced motion or no animation support, leave the native click alone.
  const animation = overlay.getAnimations?.()[0]
  if (!animation) {
    overlay.remove()
    return
  }

  event.preventDefault()
  // Keep the original href and referrer policy without running the click handler again.
  const destination = link.cloneNode(false) as HTMLAnchorElement
  let resetTimer: number | undefined
  const reset = () => {
    window.clearTimeout(resetTimer)
    overlay.remove()
    window.removeEventListener('pagehide', reset)
    window.removeEventListener('popstate', reset)
  }
  // Back can either restore a whole document or change routes within Nuxt.
  window.addEventListener('pagehide', reset)
  window.addEventListener('popstate', reset)

  try {
    await animation.finished
  } catch {
    // Changing motion preferences mid-animation cancels it. Still follow the link.
  }
  if (!overlay.isConnected) {
    return
  }

  // Restore the page if the browser cancels the navigation.
  resetTimer = window.setTimeout(reset, 3000)
  destination.click()
}
