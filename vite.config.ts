import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dev/preview: browser calls /escuela-proxy/* (same origin) → Vite forwards to api.escuelajs.co (no browser CORS).
const escuelaProxy = {
  '/escuela-proxy': {
    target: 'https://api.escuelajs.co',
    changeOrigin: true,
    secure: true,
    rewrite: (path: string) => path.replace(/^\/escuela-proxy/, ''),
  },
} as const

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
  server: { proxy: escuelaProxy },
  preview: { proxy: escuelaProxy },
})
