export default defineNuxtConfig({
  compatibilityDate: '2025-08-26',
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui', '@nuxt/eslint', '@nuxtjs/i18n'
  ],
  i18n: {
    langDir: './locales/',
    locales: [
      { code: 'id', iso: 'id-ID', name: 'Indonesia', file: 'id.json' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'id',
    lazy: true, 
  },
  ui: {
    colorMode: false,
    theme: {
      colors: [
        'primary',
        'secondary',
        'tertiary',
        'info',
        'success',
        'warning',
        'error'
      ]
    }
  },
  css: [
    '~/assets/main.css'
  ],
  app: {
    head: {
      htmlAttrs: {
        'data-theme': 'light',
        class: 'light'
      },
      bodyAttrs: {
        class: 'bg-white text-gray-900'
      }
    }
  }
})