import { getApiBaseUrl } from './config/env.js'

// 优先使用构建期注入的 __API_BASE_URL__，然后使用环境变量
const injectedApiBaseUrl = (typeof __API_BASE_URL__ !== 'undefined' && __API_BASE_URL__) || undefined

export default {
    ApiBaseUrl: injectedApiBaseUrl ?? getApiBaseUrl() ?? '',
    ChainId: 97
};
