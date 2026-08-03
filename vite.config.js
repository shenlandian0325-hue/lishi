import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 相对路径，适配 GitHub Pages / Vercel / 任意子路径静态托管
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  },
  build: {
    chunkSizeWarningLimit: 1500
  }
})
