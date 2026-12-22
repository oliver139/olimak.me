import type { AppProps } from '@nuxt/ui'

export async function useSiteUiLocale() {
  const { locale } = useI18n()
  const zhTw = shallowRef<AppProps['locale']>()
  const uiLocale = computed(() => locale.value === 'zh'
    ? zhTw.value
    : undefined)

  // Nuxt UI handles English and Japanese, but can't infer zh_tw from zh-Hant.
  async function loadLocale(code: string) {
    if (code === 'zh' && !zhTw.value) {
      zhTw.value = await import('@nuxt/ui/runtime/locale/zh_tw.js')
        .then(module => module.default)
        .catch(() => undefined)
    }
  }

  useRuntimeHook('i18n:beforeLocaleSwitch', ({ newLocale }) => loadLocale(newLocale))
  await loadLocale(locale.value)

  return uiLocale
}
