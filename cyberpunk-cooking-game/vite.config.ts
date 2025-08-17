import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 8001, // 前端固定使用8001端口
    host: true,
    strictPort: true // 如果端口被占用，不自动尝试其他端口，而是报错
  }
})