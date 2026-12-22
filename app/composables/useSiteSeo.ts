import type { ComputedRef } from 'vue'

export function useSiteSeo(pageName: ComputedRef<string>) {
  const { baseUrl, locale, t } = useI18n()
  const i18nHead = useLocaleHead()
  const siteUrl = new URL(baseUrl.value, useRequestURL())
  const socialImage = computed(() => new URL(`/images/og-${locale.value}.jpg`, siteUrl).href)
  const titleTemplate = computed(() => `%s | ${t('site.title')}`)
  const description = computed(() => {
    const fallback = t('about.description')
    return pageName.value
      ? t(`pageDescriptions.${pageName.value}`, fallback)
      : fallback
  })

  useSeoMeta({
    description,
    ogTitle: () => pageName.value === 'index'
      ? t('home.ogTitle')
      : titleTemplate.value,
    ogDescription: description,
    ogImage: socialImage,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterImage: socialImage,
    twitterTitle: titleTemplate,
    twitterDescription: description,
  })

  useHead(() => ({
    htmlAttrs: i18nHead.value.htmlAttrs,
    title: t('nav.home'),
    titleTemplate: titleTemplate.value,
    link: i18nHead.value.link || [],
    meta: i18nHead.value.meta || [],
  }))
}
