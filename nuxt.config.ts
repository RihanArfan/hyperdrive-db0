// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  nitro: {
    preset: 'cloudflare_module',
    experimental: {
      database: true
    },
    database: {
      default: {
        connector: 'postgresql',
        options: {
          url: process.env.DATABASE_URL
        }
      }
    },
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
      wrangler: {
        // hyperdrive: [
        //   { binding: 'HYPERDRIVE' }
        // ]
      }
    },
  },
})
