import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  base: '/Halal-Elkheir/',
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile()
  ],
  build: {
    assetsInlineLimit: 100000000
  }
})
