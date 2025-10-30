import tailwindcss from '@tailwindcss/vite'
// https://nuxt.com/docs/4.x/api/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true,
      autoSubfolderIndex: false,
    },
  },

  modules: [
    '@nuxt/ui',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    '@vite-pwa/nuxt',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate',
    '@tresjs/nuxt',
  ],
  css: ['~/assets/css/main.css'],
  icon: {
    provider: 'iconify',
  },
  components: [
    {
      path: '~/components/layouts',
      pathPrefix: false,
    },
    {
      path: '~/components',
      pathPrefix: true,
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  eslint: {
    config: {
      standalone: false,
    },
  },
  pwa: {
    /* PWA options */
  },
  i18n: {
    locales: [
      {
        code: 'en',
        language: 'en-US',
      },
      {
        code: 'ko',
        language: 'ko-KR',
      },
    ],
    defaultLocale: 'ko',
  },
  tres: {
    devtools: true,
    glsl: true,
  },
})
