import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.TMDB_API_KEY || env.VITE_TMDB_API_KEY

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/tmdb': {
          target: 'https://api.themoviedb.org/3',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/tmdb/, ''),
          configure(proxy) {
            proxy.on('proxyReq', (proxyReq) => {
              if (!apiKey) return

              const separator = proxyReq.path.includes('?') ? '&' : '?'
              proxyReq.path = `${proxyReq.path}${separator}api_key=${encodeURIComponent(apiKey)}`
            })
          },
        },
      },
    },
  }
})
