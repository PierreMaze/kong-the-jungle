/// <reference types="vitest" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import { resolve } from 'path'
import { defineConfig } from 'vite'

const isPrerender = process.env.PRERENDER === 'true'
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_PAGES === 'true' && repositoryName ? `/${repositoryName}/` : '/'
const prerenderRoutes = ['/', '/restauration', '/club', '/mentions-legales', '/confidentialite']

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    isPrerender &&
      prerender({
        routes: prerenderRoutes,
        postProcess(renderedRoute) {
          if (base === '/') return
          for (const route of prerenderRoutes) {
            const routeSuffix = route === '/' ? '' : route.slice(1)
            renderedRoute.html = renderedRoute.html.replaceAll(`href="${route}"`, `href="${base}${routeSuffix}"`)
          }
        },
        urlModifier(url) {
          const basePrefix = base.slice(1)
          return basePrefix && url.startsWith(basePrefix) ? url.slice(basePrefix.length) : url
        },
        renderer: '@prerenderer/renderer-puppeteer',
        rendererOptions: {
          renderAfterDocumentEvent: 'prerender-ready',
        },
      }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  esbuild: {
    drop: process.env.NODE_ENV === 'production' ? ['debugger'] : [],
    pure: process.env.NODE_ENV === 'production' ? ['console.debug', 'console.log'] : [],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
})
