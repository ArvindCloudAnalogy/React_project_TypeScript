import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '')
  const apiPort = fileEnv.VITE_API_PORT || '3001'
  const API_TARGET = `http://127.0.0.1:${apiPort}`

  const apiProxy = {
    '/api': {
      target: API_TARGET,
      changeOrigin: true,
    },
  } as const

  return {
    plugins: [react(), tailwindcss()],
    server: { proxy: { ...apiProxy } },
    preview: { proxy: { ...apiProxy } },
  }
})
