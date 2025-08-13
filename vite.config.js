import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      // API代理配置
      '/api': {
        target: 'http://192.168.1.100:8080',
        changeOrigin: true,
        secure: false,
        // 保持路径不变，不重写路径
        // rewrite: (path) => path.replace(/^\/api/, '') // 注释掉这行，保持路径
      }
    }
  }
})