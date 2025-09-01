// 环境配置管理
const env = import.meta.env

// 环境配置
export const config = {
  // 应用信息
  app: {
    name: env.VITE_APP_TITLE || 'VeriGold',
    version: '1.0.0',
    environment: env.VITE_APP_ENV || 'development'
  },
  
  // API配置
  api: {
    baseURL: env.VITE_API_BASE_URL || '/api',
    timeout: 10000,
    withCredentials: true
  },
  
  // 域名配置
  domain: {
    app: env.VITE_APP_DOMAIN || 'localhost:3000',
    api: env.VITE_API_BASE_URL || '/api'
  },
  
  // 功能开关
  features: {
    debug: env.VITE_APP_ENV === 'development',
    analytics: env.VITE_APP_ENV === 'production',
    web3: true
  }
}

// 判断是否为开发环境
export const isDevelopment = () => config.app.environment === 'development'

// 判断是否为生产环境
export const isProduction = () => config.app.environment === 'production'

// 获取API基础URL
export const getApiBaseUrl = () => config.api.baseURL

// 获取应用域名
export const getAppDomain = () => config.domain.app

export default config 