import Tailwindcss from '@tailwindcss/vite'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import Checker from 'vite-plugin-checker'

export default defineConfig({
  plugins: [
    Vue(),
    VueJsx(),
    Tailwindcss(),
    Checker({ vueTsc: { tsconfigPath: 'tsconfig.app.json' } }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api/*': {
        rewrite: (path) => path.replace('/api', ''),
        target: 'https://dummyjson.com/',
      },
    },
  },
})
