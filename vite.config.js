import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // allow access through Cloudflare quick tunnels (dev + preview)
  server: { allowedHosts: ['.trycloudflare.com'] },
  preview: { allowedHosts: ['.trycloudflare.com'] },
  build: {
    sourcemap: false,
    // Split vendor chunks so React/router are cached separately from app code
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
    // Raise the warning threshold slightly (assets are now small WebPs)
    chunkSizeWarningLimit: 600,
  },
})
