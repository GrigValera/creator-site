import { defineConfig, loadEnv } from 'vite'
import { createInquiryHandler } from './server/inquiries.mjs'
import { resolve } from 'node:path'

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), 'CREATOR_')
  const configure = server => {
    server.middlewares.use('/api/inquiries', createInquiryHandler({
      webhook: env.CREATOR_INQUIRY_WEBHOOK, demo: true,
    }))
  }

  return {
    base: './',
    publicDir: false,
    build: { manifest: !isSsrBuild, ...(!isSsrBuild ? { rollupOptions: { input: { main: resolve('index.html'), styleguide: resolve('styleguide.html') } } } : {}) },
    esbuild: { jsx: 'automatic' },
    plugins: [{ name: 'creator-inquiries', configureServer: configure, configurePreviewServer: configure }],
  }
})
