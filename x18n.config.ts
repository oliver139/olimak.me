import { defineConfig } from '@x18n/core'

// Migrated from i18n-ally by `x18n migrate i18n-ally`.
export default defineConfig({
  sourceLocale: 'en',
  resources: [
    {
      pattern: 'app/i18n/locales/{locale}.{ext}',
    },
    // {
    //   pattern: 'app/i18n/locales/{locale}/**/*.{ext}'
    // }
  ],
  keyStyle: 'nested',
})
