import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true, // 强制使用指定端口
    open: true,
    cors: true, // 启用CORS
    proxy: {
      // API代理配置
      '/api': {
        target: 'http://192.168.1.100:8080',
        changeOrigin: true,
        secure: false,
        ws: true, // 支持WebSocket
        configure: (proxy, options) => {
          // 代理事件处理
          proxy.on('error', (err, req, res) => {
            console.log('代理错误:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('代理请求:', req.method, req.url);
          });
          proxy.on('proxyRes', (proxyRes, req, res) => {
            console.log('代理响应:', proxyRes.statusCode, req.url);
          });
        }
      }
    }
  }
})