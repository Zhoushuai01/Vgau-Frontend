import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command, mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), '')
  
  // 判断是否为生产环境
  const isProduction = mode === 'production'
  
  // 从环境变量获取配置
  const apiTarget = env.VITE_API_TARGET || 'http://192.168.1.100:8080'
  const appDomain = env.VITE_APP_DOMAIN || 'localhost:3000'
  const isDebug = env.VITE_APP_DEBUG === 'true'
  
  return {
    plugins: [vue()],
    
    // 应用基础路径配置
    base: '/',
    
    // 开发服务器配置
    server: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: true, // 强制使用指定端口
      open: true,
      cors: true, // 启用CORS
      proxy: {
        // API代理配置 - 仅开发环境使用
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          secure: false,
          ws: true, // 支持WebSocket
          rewrite: (path) => {
            if (isDebug) {
              console.log('🔄 代理重写路径:', path);
            }
            return path;
          },
          configure: (proxy, options) => {
            // 代理事件处理
            proxy.on('error', (err, req, res) => {
              console.error('❌ 代理错误:', err);
            });
            proxy.on('proxyReq', (proxyReq, req, res) => {
              if (isDebug) {
                console.log('📤 代理请求:', req.method, req.url, '->', proxyReq.path);
              }
            });
            proxy.on('proxyRes', (proxyRes, req, res) => {
              if (isDebug) {
                console.log('📥 代理响应:', proxyRes.statusCode, req.url);
              }
            });
          }
        }
      }
    },
    
    // 构建配置
    build: {
      // 生产环境构建配置
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: !isProduction, // 生产环境不生成sourcemap
      minify: isProduction ? 'terser' : false,
      rollupOptions: {
        output: {
          // 代码分割配置
          manualChunks: {
            vendor: ['vue', 'vue-router'],
            web3: ['web3'],
            axios: ['axios']
          }
        }
      }
    },
    
    // 环境变量定义
    define: {
      __APP_ENV__: JSON.stringify(mode),
      // API地址配置，支持环境变量覆盖
      __API_BASE_URL__: JSON.stringify(env.VITE_API_BASE_URL || (isProduction ? 'https://api.verigold.ai' : '/')),
      __APP_DOMAIN__: JSON.stringify(appDomain),
      __DEBUG_MODE__: JSON.stringify(isDebug)
    }
  }
})