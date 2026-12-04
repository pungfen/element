/// <reference types="vitest/config" />

import Tailwindcss from '@tailwindcss/vite'
import VueJsx from '@vitejs/plugin-vue'
import Vue from '@vitejs/plugin-vue-jsx'
import { fileURLToPath, URL } from 'node:url'
import AutoImport from 'unplugin-auto-import/vite'
import Dts from 'unplugin-dts/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import {
  ElementPlusResolver,
  VueUseComponentsResolver,
} from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  build: {
    lib: {
      cssFileName: 'style',
      entry: [
        'src/index.ts',
        'src/advance.ts',
        'src/basic.ts',
        'src/locales.ts',
        'src/resolver.ts',
      ],
      formats: ['es', 'cjs'],
    },
    minify: mode !== 'staging',
    rolldownOptions: {
      external: ['element-plus', 'vue'],
      output: { exports: 'named' },
    },
    sourcemap: mode === 'staging',
  },
  plugins: [
    Vue(),
    VueJsx(),
    Tailwindcss(),
    AutoImport({
      dirs: ['./src/composables', './src/constants'],
      imports: [
        '@vueuse/core',
        'vue',
        {
          '@vueuse/integrations/useSortable': [
            'moveArrayElement',
            'useSortable',
          ],
          'element-plus': ['useLocale'],
        },
      ],
      resolvers: [
        ElementPlusResolver({ importStyle: false }),
        IconsResolver(),
        VueUseComponentsResolver(),
      ],
    }),
    Components({
      dirs: ['./src/components/advance', './src/components/basic'],
      resolvers: [
        ElementPlusResolver({ importStyle: false }),
        IconsResolver(),
        VueUseComponentsResolver(),
      ],
    }),
    Icons(),
    Dts({ entryRoot: 'src', tsconfigPath: './tsconfig.src.json' }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: { environment: 'happy-dom' },
}))
