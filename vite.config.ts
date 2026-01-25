import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 13005, // Frontend on 13005 to clearly separate from backends (13001, 13002)
    host: '0.0.0.0',
    strictPort: true
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, './src'),
    },
  },
})
