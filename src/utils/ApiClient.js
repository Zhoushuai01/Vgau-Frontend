import axios from 'axios';
import Constants from '../constants';

/**
 * API客户端配置
 */
const ApiClient = axios.create({
    baseURL: Constants.ApiBaseUrl,
    timeout: 30000, // 30秒超时
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true, // 支持跨域携带cookie
});

/**
 * 请求拦截器
 */
ApiClient.interceptors.request.use(
    (config) => {
        // 添加请求时间戳
        config.metadata = { startTime: new Date() };
        
        // 添加认证token（如果有的话）
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // 添加请求ID用于追踪
        config.headers['X-Request-ID'] = generateRequestId();
        
        console.log(`🚀 API请求: ${config.method?.toUpperCase()} ${config.url}`, config);
        
        return config;
    },
    (error) => {
        console.error('❌ 请求拦截器错误:', error);
        return Promise.reject(error);
    }
);

/**
 * 响应拦截器
 */
ApiClient.interceptors.response.use(
    (response) => {
        // 计算请求耗时
        const endTime = new Date();
        const startTime = response.config.metadata?.startTime;
        const duration = startTime ? endTime - startTime : 0;
        
        console.log(`✅ API响应: ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`, response.data);
        
        // 统一处理响应数据
        if (response.data && typeof response.data === 'object') {
            // 对于登录接口，即使success为false也可能是正常的（如需要2FA）
            const isLoginEndpoint = response.config.url?.includes('/api/auth/login');
            
            // 如果响应包含success字段，进行统一处理
            if ('success' in response.data) {
                // 登录接口的特殊处理：即使success为false，也不抛出错误，让业务逻辑处理
                if (!response.data.success && !isLoginEndpoint) {
                    // 业务逻辑错误（非登录接口）
                    const error = new Error(response.data.message || '请求失败');
                    error.code = response.data.code;
                    error.data = response.data.data;
                    return Promise.reject(error);
                }
                
                // 登录接口的特殊处理：如果success为false，说明登录失败
                if (!response.data.success && isLoginEndpoint) {
                    // 登录失败，但不抛出错误，让业务逻辑处理
                    console.log('登录失败，但继续处理响应:', response.data);
                    // 不抛出错误，让业务逻辑处理登录失败的情况
                }
            }
        }
        
        return response;
    },
    (error) => {
        // 计算请求耗时
        const endTime = new Date();
        const startTime = error.config?.metadata?.startTime;
        const duration = startTime ? endTime - startTime : 0;
        
        console.error(`❌ API错误: ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, error);
        
        // 统一错误处理
        let errorMessage = '网络请求失败';
        let errorCode = 'NETWORK_ERROR';
        
        if (error.response) {
            // 服务器响应了错误状态码
            const { status, data } = error.response;
            
            switch (status) {
                case 400:
                    errorMessage = data?.message || '请求参数错误';
                    errorCode = 'BAD_REQUEST';
                    break;
                case 401:
                    errorMessage = data?.message || '未授权，请重新登录';
                    errorCode = 'UNAUTHORIZED';
                    // 清除本地认证信息
                    localStorage.removeItem('authToken');
                    // 可以在这里触发重新登录
                    break;
                case 403:
                    errorMessage = data?.message || '权限不足';
                    errorCode = 'FORBIDDEN';
                    break;
                case 404:
                    errorMessage = data?.message || '请求的资源不存在';
                    errorCode = 'NOT_FOUND';
                    break;
                case 500:
                    errorMessage = data?.message || '服务器内部错误';
                    errorCode = 'SERVER_ERROR';
                    break;
                default:
                    errorMessage = data?.message || `请求失败 (${status})`;
                    errorCode = `HTTP_${status}`;
            }
        } else if (error.request) {
            // 请求已发出但没有收到响应
            errorMessage = '网络连接失败，请检查网络设置';
            errorCode = 'NETWORK_TIMEOUT';
        } else {
            // 请求配置错误
            errorMessage = error.message || '请求配置错误';
            errorCode = 'REQUEST_ERROR';
        }
        
        // 创建统一的错误对象
        const apiError = new Error(errorMessage);
        apiError.code = errorCode;
        apiError.originalError = error;
        apiError.response = error.response;
        
        return Promise.reject(apiError);
    }
);

/**
 * 生成请求ID
 */
function generateRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 通用API响应处理
 */
class ApiResponse {
    constructor(response) {
        // 修复：当没有明确的success字段时，应该默认为false而不是true
        this.success = response.data?.success !== undefined ? response.data.success : false;
        this.data = response.data?.data !== undefined ? response.data.data : response.data;
        this.message = response.data?.message || '请求成功';
        this.code = response.data?.code || 0;
        this.status = response.status;
        this.headers = response.headers;
    }
    
    isSuccess() {
        return this.success && this.status >= 200 && this.status < 300;
    }
    
    getData() {
        // 返回完整的响应数据，包括success、data、message等字段
        return {
            success: this.success,
            data: this.data,
            message: this.message,
            code: this.code
        };
    }
    
    getMessage() {
        return this.message;
    }
    
    getCode() {
        return this.code;
    }
}

/**
 * 封装的API方法
 */
export const api = {
    /**
     * GET请求
     * @param {string} url - 请求URL
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    get: async (url, config = {}) => {
        try {
            const response = await ApiClient.get(url, config);
            return new ApiResponse(response);
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * POST请求
     * @param {string} url - 请求URL
     * @param {object} data - 请求数据
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    post: async (url, data = {}, config = {}) => {
        try {
            const response = await ApiClient.post(url, data, config);
            return new ApiResponse(response);
        } catch (error) {
            // 确保网络错误能够正确传播，不被ApiResponse包装
            console.error('❌ POST请求失败:', error);
            throw error;
        }
    },
    
    /**
     * PUT请求
     * @param {string} url - 请求URL
     * @param {object} data - 请求数据
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    put: async (url, data = {}, config = {}) => {
        try {
            const response = await ApiClient.put(url, data, config);
            return new ApiResponse(response);
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * DELETE请求
     * @param {string} url - 请求URL
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    delete: async (url, config = {}) => {
        try {
            const response = await ApiClient.delete(url, config);
            return new ApiResponse(response);
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * PATCH请求
     * @param {string} url - 请求URL
     * @param {object} data - 请求数据
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    patch: async (url, data = {}, config = {}) => {
        try {
            const response = await ApiClient.patch(url, data, config);
            return new ApiResponse(response);
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * 文件上传
     * @param {string} url - 上传URL
     * @param {FormData} formData - 表单数据
     * @param {object} config - 请求配置
     * @returns {Promise<ApiResponse>}
     */
    upload: async (url, formData, config = {}) => {
        try {
            const uploadConfig = {
                ...config,
                headers: {
                    'Content-Type': 'multipart/form-data',
                    ...config.headers,
                },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    console.log(`📤 上传进度: ${percentCompleted}%`);
                    if (config.onUploadProgress) {
                        config.onUploadProgress(progressEvent);
                    }
                },
            };
            
            const response = await ApiClient.post(url, formData, uploadConfig);
            return new ApiResponse(response);
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * 下载文件
     * @param {string} url - 下载URL
     * @param {object} config - 请求配置
     * @returns {Promise<Blob>}
     */
    download: async (url, config = {}) => {
        try {
            const downloadConfig = {
                ...config,
                responseType: 'blob',
                onDownloadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    console.log(`📥 下载进度: ${percentCompleted}%`);
                    if (config.onDownloadProgress) {
                        config.onDownloadProgress(progressEvent);
                    }
                },
            };
            
            const response = await ApiClient.get(url, downloadConfig);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    
    /**
     * 设置认证token
     * @param {string} token - 认证token
     */
    setAuthToken: (token) => {
        if (token) {
            localStorage.setItem('authToken', token);
            ApiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            localStorage.removeItem('authToken');
            delete ApiClient.defaults.headers.common['Authorization'];
        }
    },
    
    /**
     * 清除认证信息
     */
    clearAuth: () => {
        localStorage.removeItem('authToken');
        delete ApiClient.defaults.headers.common['Authorization'];
    },
    
    /**
     * 获取当前baseURL
     * @returns {string}
     */
    getBaseURL: () => {
        return Constants.ApiBaseUrl;
    },
    
    /**
     * 设置baseURL
     * @param {string} baseURL - 新的baseURL
     */
    setBaseURL: (baseURL) => {
        ApiClient.defaults.baseURL = baseURL;
    },
};

/**
 * 错误处理工具
 */
export const ApiErrorHandler = {
    /**
     * 处理API错误
     * @param {Error} error - 错误对象
     * @param {Function} onError - 错误回调
     */
    handle: (error, onError = null) => {
        console.error('🔴 API错误处理:', error);
        
        // 显示错误消息
        const message = error.message || '请求失败';
        
        // 可以根据错误类型显示不同的提示
        switch (error.code) {
            case 'UNAUTHORIZED':
                // 可以在这里触发重新登录
                console.warn('需要重新登录');
                break;
            case 'FORBIDDEN':
                console.warn('权限不足');
                break;
            case 'NETWORK_TIMEOUT':
                console.warn('网络超时');
                break;
            default:
                console.warn(message);
        }
        
        // 调用自定义错误处理函数
        if (onError && typeof onError === 'function') {
            onError(error);
        }
    },
    
    /**
     * 创建错误提示
     * @param {Error} error - 错误对象
     * @returns {string} 错误提示信息
     */
    getErrorMessage: (error) => {
        if (error.code === 'UNAUTHORIZED') {
            return '登录已过期，请重新登录';
        } else if (error.code === 'FORBIDDEN') {
            return '权限不足，无法执行此操作';
        } else if (error.code === 'NETWORK_TIMEOUT') {
            return '网络连接超时，请检查网络设置';
        } else {
            return error.message || '请求失败，请稍后重试';
        }
    },
};

// 导出原始axios实例（用于特殊需求）
export { ApiClient };

// 默认导出封装的api对象
export default ApiClient;

