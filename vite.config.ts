import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Base path for GitHub Pages project sites is "/<repo-name>/".
// Override at build time with `VITE_BASE=/my-repo/ npm run build` if the repo name differs.
const base = process.env.VITE_BASE || '/smokelog/'

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          recharts: ['recharts']
        }
      }
    }
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png', 'icon-512.png', 'favicon.svg'],
      manifest: {
        name: 'SmokeLog',
        short_name: 'SmokeLog',
        description: 'Track and quit smoking cigarettes and joints — local-only, no accounts.',
        theme_color: '#0b1512',
        background_color: '#0b1512',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        // Never let the network fallback strand the user without the app shell.
        navigateFallback: `${base}index.html`
      }
    })
  ]
})
