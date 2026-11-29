import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/POWER/', // compatible GitHub Pages (sous-dossier du dépôt)
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false, // on utilise public/manifest.json
      includeAssets: ['icons/*.png', 'manifest.json'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json,woff2}'],
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/world\.openfoodfacts\.org\/.*/i,
            handler: 'NetworkFirst',
            options: { cacheName: 'off-api', expiration: { maxEntries: 100, maxAgeSeconds: 604800 } }
          }
        ]
      }
    })
  ]
});
