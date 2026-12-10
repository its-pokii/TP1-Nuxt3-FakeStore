import products from './data/products.json'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/store.css'],
  nitro: {
    prerender: {
      routes: products.map(product => '/products/' + product.id)
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s · Le Bazar',
      meta: [
        { name: 'description', content: 'Explorez le catalogue Le Bazar, une boutique de démonstration réalisée avec Nuxt 3 et Fake Store API.' }
      ]
    }
  }
})
