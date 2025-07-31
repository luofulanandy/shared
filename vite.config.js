import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePluginHead } from '@vueuse/head'
import path from 'path'

export default defineConfig({
  plugins: [
    vue(),
    VitePluginHead()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})