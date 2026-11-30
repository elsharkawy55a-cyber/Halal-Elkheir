import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {viteSingleFile} from 'vite-plugin-singlefile'
// viteSingleFile: ينتج ملف HTML واحد جاهز للعرض. احذفه عند النشر على سيرفر عادي.
export default defineConfig({plugins:[react(),tailwindcss(),viteSingleFile()],build:{assetsInlineLimit:100000000}})
