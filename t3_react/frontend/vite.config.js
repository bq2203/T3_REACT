import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // dev (npm run dev) -> '/'   |   build y preview -> '/T3_React/'
  const base = mode === 'development' ? '/' : '/T3_React/'

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        workbox: {
          globPatterns: ['**/*.{js,jsx,css,html,ico,png,svg,jpg,webp}']
        },
        includeAssets: ['Logo-Sena-192.png', 'Logo-Sena-512.png'],
        manifest: {
          name: 'Mi primera PWA',
          short_name: 'MyAppPWA',
          description: 'La PWA mas fantastica del mundo',
          scope: base,
          start_url: base,
          display: 'standalone',
          theme_color: '#000000',
          screenshots: [
            {
              src: 'material-ui1200 material-iu1200.jpg',
              sizes: '1200x581',
              type: 'image/jpg',
              form_factor: 'narrow'
            },
            {
              src: 'material-ui1200 material-iu1200.jpg',
              sizes: '1200x600',
              type: 'image/jpg',
              form_factor: 'wide'
            }
          ],
          icons: [
            {
              src: 'material-ui192.jpg',
              sizes: '192x192',
              type: 'image/jpg'
            },
            {
              src: 'material-ui512.jpg',
              sizes: '512x512',
              type: 'image/jpg'
            }
          ]
        }
      })
    ]
  }
})