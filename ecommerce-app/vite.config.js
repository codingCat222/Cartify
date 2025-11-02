import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  // Add this for production
  build: {
    outDir: 'dist',
    sourcemap: false
  },
  // Important for client-side routing
  base: './'
})
