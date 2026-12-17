import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type ProxyOptions } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'BACKEND_URL')
  const target = env.BACKEND_URL || 'https://sonasathi-backend.vercel.app'
  const proxy: Record<string, ProxyOptions> = {}
  // The public catalogue needs no credentials from the storefront session.
  proxy['^/api/v1/(?:locations|shops|products|categories|catalogue)/?(?:[?]|$)'] = {
    target,
    changeOrigin: true,
    configure(server) {
      server.on('proxyReq', request => {
        request.removeHeader('authorization')
        request.removeHeader('cookie')
      })
    },
  }
  proxy['/api/v1'] = { target, changeOrigin: true }
  return { resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }, plugins: [react(), tailwindcss()], server: { proxy } }
})
