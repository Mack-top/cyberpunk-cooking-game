import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001, // 开发者平台前端首选端口3001
    host: '0.0.0.0',
    strictPort: false // 如果3001被占用，会自动尝试3002, 3003, 3004等
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, './src'),
    },
  },
})
