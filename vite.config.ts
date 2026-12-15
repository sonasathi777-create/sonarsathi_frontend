import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type ProxyOptions } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['BACKEND_URL', 'LOCATIONS_BACKEND_URL'])
  const proxy: Record<string, ProxyOptions> = {}
  if (env.LOCATIONS_BACKEND_URL) {
    // The public catalogue needs no credentials from the storefront session.
    proxy['^/api/v1/(?:locations|shops|products|categories|catalogue)/?(?:[?]|$)'] = {
      target: env.LOCATIONS_BACKEND_URL,
      changeOrigin: true,
      configure(server) {
        server.on('proxyReq', request => {
          request.removeHeader('authorization')
          request.removeHeader('cookie')
        })
      },
    }
  }
  proxy['/api/v1'] = { target: env.BACKEND_URL || 'http://127.0.0.1:4000', changeOrigin: true }
  return { plugins: [react(), tailwindcss()], server: { proxy } }
})
