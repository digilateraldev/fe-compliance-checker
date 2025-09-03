import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import legacy from '@vitejs/plugin-legacy'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      targets: [
        'defaults',
        'iOS >= 12',   // ✅ explicitly include iOS 12
        'Safari >= 12'
      ],
      additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
    }),
  ],

  build: {
    target: 'es2015', // ✅ transpile JS + CSS down to Safari-12 compatible level
  },

  server: {
    host: true,
    port: 5173,
    allowedHosts: [
      'shannon-push-raised-reporter.trycloudflare.com',
    ]
  },
})
