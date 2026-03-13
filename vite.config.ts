import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.VITE_PORT) || 5373

  return {
    plugins: [react()],
    server: {
      port,
      strictPort: true, // 端口被占用时退出而不是尝试其他端口
    },
  }
})
