import { api } from '../utils/ApiClient';

/**
 * 认证服务
 * 处理用户登录、2FA验证等认证相关操作
 */
class AuthService {
    /**
     * 用户登录
     * @param {string} email - 用户邮箱
     * @param {string} password - 用户密码
     * @returns {Promise<Object>} 登录响应
     */
    async login(email, password) {
        try {
            console.log('🔐 开始登录请求:', { email, password: '***' });
            
            const loginData = {
                email: email,
                password: password
            };
            
            console.log('📤 登录数据:', loginData);
            
            const response = await api.post('/api/auth/login', loginData);
            
            console.log('📥 登录响应:', response);
            
            const data = response.getData();
            console.log('📊 登录数据:', data);
            
            return data;
        } catch (error) {
            console.error('❌ 登录失败:', error);
            console.error('错误详情:', {
                message: error.message,
                code: error.code,
                response: error.response?.data
            });
            throw error;
        }
    }

    /**
     * 2FA验证
     * @param {string} method - 验证方法 (EMAIL_VERIFY_CODE, TOTP_CODE, BACKUP_CODE)
     * @param {string} code - 验证码
     * @returns {Promise<Object>} 验证响应
     */
    async verify2FA(method, code) {
        try {
            const response = await api.post('/api/auth/2fa/verify', {
                method: method,
                code: code
            });
            
            return response.getData();
        } catch (error) {
            console.error('2FA验证失败:', error);
            throw error;
        }
    }

    /**
     * 发送邮箱验证码
     * @returns {Promise<Object>} 发送响应
     */
    async sendEmailCode() {
        try {
            const response = await api.post('/api/auth/2fa/email/send-code');
            return response.getData();
        } catch (error) {
            console.error('发送邮箱验证码失败:', error);
            throw error;
        }
    }

    /**
     * 取消2FA验证
     * @returns {Promise<Object>} 取消响应
     */
    async cancel2FA() {
        try {
            const response = await api.post('/api/auth/2fa/cancel');
            return response.getData();
        } catch (error) {
            console.error('取消2FA验证失败:', error);
            throw error;
        }
    }

    /**
     * 获取当前用户信息
     * @returns {Promise<Object>} 用户信息
     */
    async getCurrentUser() {
        try {
            const response = await api.get('/api/auth/me');
            return response.getData();
        } catch (error) {
            console.error('获取用户信息失败:', error);
            throw error;
        }
    }

    /**
     * 获取会话信息
     * @returns {Promise<Object>} 会话信息
     */
    async getSession() {
        try {
            const response = await api.get('/api/auth/session');
            return response.getData();
        } catch (error) {
            console.error('获取会话信息失败:', error);
            throw error;
        }
    }

    /**
     * 检查用户名/邮箱可用性
     * @param {string} username - 用户名
     * @param {string} email - 邮箱
     * @returns {Promise<Object>} 检查结果
     */
    async checkAvailability(username = null, email = null) {
        try {
            const params = {};
            if (username) params.username = username;
            if (email) params.email = email;
            
            const response = await api.get('/api/auth/check-availability', { params });
            return response.getData();
        } catch (error) {
            console.error('检查可用性失败:', error);
            throw error;
        }
    }

    /**
     * 用户注册
     * @param {Object} userData - 用户注册数据
     * @returns {Promise<Object>} 注册响应
     */
    async register(userData) {
        try {
            const response = await api.post('/api/auth/register', userData);
            return response.getData();
        } catch (error) {
            console.error('注册失败:', error);
            throw error;
        }
    }

    /**
     * 保存用户信息到本地存储
     * @param {Object} userInfo - 用户信息
     */
    saveUserInfo(userInfo) {
        if (userInfo) {
            localStorage.setItem('userInfo', JSON.stringify(userInfo));
            localStorage.setItem('userEmail', userInfo.email);
        }
    }

    /**
     * 获取本地存储的用户信息
     * @returns {Object|null} 用户信息
     */
    getUserInfo() {
        const userInfo = localStorage.getItem('userInfo');
        return userInfo ? JSON.parse(userInfo) : null;
    }

    /**
     * 清除本地存储的用户信息
     */
    clearUserInfo() {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('userEmail');
        api.clearAuth();
    }

    /**
     * 检查用户是否已登录
     * @returns {boolean} 是否已登录
     */
    isLoggedIn() {
        const userInfo = this.getUserInfo();
        return !!userInfo;
    }

    /**
     * 处理登录响应
     * @param {Object} loginResponse - 登录响应数据
     * @returns {Object} 处理结果
     */
    handleLoginResponse(loginResponse) {
        console.log('处理登录响应:', loginResponse);
        
        // 检查整体响应是否成功
        if (loginResponse.success === false) {
            // 整体响应失败，直接返回失败信息
            return {
                success: false,
                message: loginResponse.message || '登录失败'
            };
        }
        
        // 根据接口文档，登录响应数据在 data 字段中
        const loginData = loginResponse.data || loginResponse;
        console.log('登录数据:', loginData);
        
        // 检查登录数据是否存在
        if (!loginData) {
            return {
                success: false,
                message: '登录响应数据格式错误'
            };
        }
        
        const { loginSuccess, requires2FA, userInfo, availableMethods } = loginData;
        
        console.log('🔐 登录响应解析:', {
            loginSuccess,
            requires2FA,
            userInfo: userInfo ? '存在' : '不存在',
            availableMethods
        });
        
        if (loginSuccess && !requires2FA) {
            // 登录成功，无需2FA
            console.log('🔐 登录成功，无需2FA');
            this.saveUserInfo(userInfo);
            return {
                success: true,
                requires2FA: false,
                userInfo: userInfo
            };
        } else if (loginSuccess && requires2FA) {
            // 登录成功，需要2FA
            console.log('🔐 登录成功，需要2FA，可用方法:', availableMethods);
            return {
                success: true,
                requires2FA: true,
                availableMethods: availableMethods || []
            };
        } else {
            // 登录失败
            console.log('🔐 登录失败');
            return {
                success: false,
                message: loginData.message || loginResponse.message || '用户名或密码错误'
            };
        }
    }
}

// 创建单例实例
const authService = new AuthService();

export default authService; 