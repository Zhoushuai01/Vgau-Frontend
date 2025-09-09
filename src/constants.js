import { getApiBaseUrl } from './config/env.js'

// 优先使用构建期注入的 __API_BASE_URL__，确保生产环境为固定地址
// 退回到 import.meta.env.VITE_API_BASE_URL 或原有的 getApiBaseUrl()
const injectedApiBaseUrl = (typeof __API_BASE_URL__ !== 'undefined' && __API_BASE_URL__) || undefined
const envApiBaseUrl = (import.meta?.env?.VITE_API_BASE_URL) || undefined

export default {
    ApiBaseUrl: injectedApiBaseUrl ?? envApiBaseUrl ?? getApiBaseUrl() ?? '',
    ChainId: 97
};
