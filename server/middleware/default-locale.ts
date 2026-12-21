export default defineEventHandler((event) => {
  if (!isMethod(event, ['GET', 'HEAD'])) {
    return
  }

  const { pathname } = getRequestURL(event)
  const [, prefix] = pathname.split('/')
  if (prefix === 'api' || pathname.startsWith('/_') || pathname.includes('.')) {
    return
  }

  const { locales } = useRuntimeConfig(event).public.i18n
  if (locales.some(locale => locale.code === prefix)) {
    return
  }

  // Nuxt i18n checks the cookie, then Accept-Language, then defaultLocale.
  event.headers.delete('accept-language')
})
