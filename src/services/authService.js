 import { api } from '../utils/ApiClient';

/**
 * 认证服务 - 按照接口文档实现
 * 严格按照 backend-api-docs.json 中的接口定义实现
 */
class AuthService {
    
    /**
     * 用户登录
     * 接口：POST /api/auth/login
     * 请求体：{ email, password }
     * 响应：CommonApiResponse
     * 
     * @param {string} email - 用户邮箱地址
     * @param {string} password - 用户密码（最少6位字符）
     * @returns {Promise<Object>} 登录响应
     */
    async login(email, password) {
        try {
            console.log('🔐 开始登录请求:', { email, password: '***' });
            
            // 按照 LoginRequest 格式构造请求数据
            const loginData = {
                email: email,
                password: password
            };
            
            console.log('📤 发送登录数据:', loginData);
            
            // 调用登录API
            const response = await api.post('/api/auth/login', loginData);
            
            console.log('📥 收到登录响应:', response);
            
            // 获取响应数据
            const responseData = response.getData();
            console.log('📊 解析后的响应数据:', responseData);
            
            return response;
            
        } catch (error) {
            console.error('❌ 登录请求失败:', error);
            throw error;
        }
    }

    /**
     * 2FA验证
     * 接口：POST /api/auth/2fa/verify
     * 请求体：{ method, code }
     * 响应：CommonApiResponse
     * 
     * @param {string} method - 验证方法 (EMAIL_VERIFY_CODE, TOTP_CODE, BACKUP_CODE)
     * @param {string} code - 验证码
     * @returns {Promise<Object>} 验证响应
     */
    async verify2FA(method, code) {
        try {
            console.log('🔐 开始2FA验证:', { method, code: '***' });
            
            // 按照 TwoFactorVerifySubmitRequest 格式构造请求数据
            const verifyData = {
                method: method,
                code: code
            };
            
            console.log('📤 发送2FA验证数据:', verifyData);
            
            const response = await api.post('/api/auth/2fa/verify', verifyData);
            
            console.log('📥 收到2FA验证响应:', response);
            
            const responseData = response.getData();
            console.log('📊 解析后的2FA验证数据:', responseData);
            
            return responseData;
            
        } catch (error) {
            console.error('❌ 2FA验证失败:', error);
            throw error;
        }
    }

    /**
     * 检查TOTP状态
     * 接口：GET /api/auth/2fa/totp/status
     * 响应：CommonApiResponseObject
     * 
     * @returns {Promise<Object>} TOTP状态响应
     */
    async checkTotpStatus() {
        try {
            console.log('🔍 开始检查TOTP状态');
            
            const response = await api.get('/api/auth/2fa/totp/status');
            
            console.log('📥 收到TOTP状态响应:', response);
            
            const responseData = response.getData();
            console.log('📊 解析后的TOTP状态数据:', responseData);
            
            return responseData;
            
        } catch (error) {
            console.error('❌ 检查TOTP状态失败:', error);
            throw error;
        }
    }

    /**
     * 发送邮箱验证码
     * 接口：POST /api/auth/2fa/email/send-code
     * 请求体：无
     * 响应：CommonApiResponse
     * 
     * @returns {Promise<Object>} 发送响应
     */
    async sendEmailCode() {
        try {
            console.log('📧 开始发送邮箱验证码');
            
            const response = await api.post('/api/auth/2fa/email/send-code');
            
            console.log('📥 收到发送验证码响应:', response);
            
            const responseData = response.getData();
            console.log('📊 解析后的发送验证码数据:', responseData);
            
            return responseData;
            
        } catch (error) {
            console.error('❌ 发送邮箱验证码失败:', error);
            throw error;
        }
    }

    /**
     * 取消2FA验证
     * 接口：POST /api/auth/2fa/cancel
     * 请求体：无
     * 响应：CommonApiResponse
     * 
     * @returns {Promise<Object>} 取消响应
     */
    async cancel2FA() {
        try {
            console.log('❌ 开始取消2FA验证');
            
            const response = await api.post('/api/auth/2fa/cancel');
            
            console.log('📥 收到取消2FA响应:', response);
            
            const responseData = response.getData();
            console.log('📊 解析后的取消2FA数据:', responseData);
            
            return responseData;
            
        } catch (error) {
            console.error('❌ 取消2FA验证失败:', error);
            throw error;
        }
    }

    /**
     * 获取当前用户信息
     * 接口：GET /api/auth/me
     * 请求体：无
     * 响应：CommonApiResponse
     * 
     * @returns {Promise<Object>} 用户信息
     */
    async getCurrentUser() {
        try {
            console.log('🔍 开始获取当前用户信息');
            
            const response = await api.get('/api/auth/me');
            
            console.log('📥 收到用户信息响应:', response);
            
            const responseData = response.getData();
            console.log('📊 解析后的用户信息:', responseData);
            
            // 返回data字段中的用户信息，而不是整个responseData
            return responseData.data || responseData;
            
        } catch (error) {
            console.error('❌ 获取用户信息失败:', error);
            throw error;
        }
    }

    /**
     * 保存用户信息到本地存储（禁用本地缓存）
     */
    saveUserInfo(userInfo) {
        try {
            console.log('💾 保存用户信息到本地存储:', userInfo);
            
            if (userInfo) {
                // 保存用户信息
                localStorage.setItem('userInfo', JSON.stringify(userInfo));
                
                // 生成一个简单的认证令牌（基于用户ID和时间戳）
                const authToken = `token_${userInfo.id || Date.now()}_${Date.now()}`;
                localStorage.setItem('authToken', authToken);
                
                console.log('✅ 用户信息和认证令牌已保存');
            }
        } catch (error) {
            console.error('❌ 保存用户信息失败:', error);
        }
    }

    /**
     * 获取本地存储的用户信息
     * @returns {Object|null}
     */
    getUserInfo() {
        try {
            const userInfoStr = localStorage.getItem('userInfo');
            if (userInfoStr) {
                return JSON.parse(userInfoStr);
            }
            return null;
        } catch (error) {
            console.error('❌ 读取用户信息失败:', error);
            return null;
        }
    }

    /**
     * 清除本地存储的用户信息
     */
    clearUserInfo() {
        console.log('🗑️ 清除本地用户信息');
        localStorage.removeItem('userInfo');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('authToken');
    }

    /**
     * 检查用户是否已登录
     * @returns {boolean}
     */
    isLoggedIn() {
        try {
            const authToken = localStorage.getItem('authToken');
            const userInfo = localStorage.getItem('userInfo');
            return !!(authToken && userInfo);
        } catch (error) {
            console.error('❌ 检查登录状态失败:', error);
            return false;
        }
    }

    /**
     * 处理登录响应
     * 按照接口文档中的响应格式处理
     * 
     * @param {Object} loginResponse - 登录响应数据（ApiResponse对象）
     * @returns {Object} 处理结果
     */
    handleLoginResponse(loginResponse) {
        console.log('🔐 开始处理登录响应:', loginResponse);
        
        // 验证响应格式
        if (!loginResponse || typeof loginResponse !== 'object') {
            console.log('❌ 响应格式错误：响应为空或非对象');
            return {
                success: false,
                message: '登录响应格式错误，请检查网络连接'
            };
        }
        
        // 检查是否是网络错误（ApiResponse包装的错误）
        if (loginResponse.originalError) {
            console.log('❌ 检测到网络错误:', loginResponse.originalError);
            return {
                success: false,
                message: loginResponse.originalError.message || '网络连接失败，请检查后端服务是否启动'
            };
        }
        
        // 从ApiResponse对象中获取数据
        const success = loginResponse.success;
        const message = loginResponse.message;
        const responseData = loginResponse.getData();
        
        console.log('🔍 ApiResponse解析:', { success, message, responseData });
        
        // 获取真正的业务数据（在responseData.data中）
        const data = responseData.data;
        
        // 检查data字段 - 修复：某些情况下data可能为null
        if (!data) {
            console.log('⚠️ data字段为空，可能是登录失败的情况');
            // 如果data为空但success为true，可能是特殊情况
            if (success === true) {
                console.log('✅ 登录成功但无用户信息');
                return {
                    success: true,
                    requires2FA: false,
                    userInfo: null
                };
            } else {
                return {
                    success: false,
                    message: message || '邮箱或密码错误'
                };
            }
        }
        
        // 确保data是对象
        if (typeof data !== 'object') {
            console.log('❌ 响应格式错误：data字段不是对象');
            console.log('🔍 实际响应:', loginResponse);
            return {
                success: false,
                message: '登录响应格式错误，请检查网络连接'
            };
        }
        
        // 解构data中的字段
        const { 
            loginSuccess, 
            requires2FA, 
            userInfo, 
            availableMethods,
            requiredMethodsCount,
            remainingRequiredCount,
            verifiedMethods
        } = data;
        
        console.log('🔍 响应数据结构分析:', {
            success,
            message,
            loginSuccess,
            requires2FA,
            userInfo: userInfo ? '存在' : '不存在',
            availableMethods,
            requiredMethodsCount,
            remainingRequiredCount,
            verifiedMethods
        });
        
        // 打印完整的data对象以便调试
        console.log('🔍 完整的data对象:', JSON.stringify(data, null, 2));
        
        // 情况1：API调用失败（密码错误等）
        if (success === false) {
            console.log('❌ API调用失败（密码错误）:', message);
            return {
                success: false,
                message: message || '邮箱或密码错误'
            };
        }
        
        // 检查是否是重置密码后的登录（跳过2FA）
        const isAfterPasswordReset = sessionStorage.getItem('afterPasswordReset') === 'true';
        if (isAfterPasswordReset) {
            console.log('🔄 检测到重置密码后的登录，跳过2FA认证');
            // 清除标记
            sessionStorage.removeItem('afterPasswordReset');
            
            // 如果密码验证通过，直接返回成功
            if (success === true) {
                console.log('✅ 重置密码后登录成功，跳过2FA');
                
                // 尝试获取用户信息，如果没有则创建一个基本的
                let finalUserInfo = userInfo;
                if (!finalUserInfo) {
                    console.log('⚠️ 没有用户信息，创建基本用户信息');
                    // 从sessionStorage获取重置的邮箱
                    const resetEmail = sessionStorage.getItem('resetEmail');
                    finalUserInfo = {
                        id: Date.now(),
                        username: resetEmail ? resetEmail.split('@')[0] : 'user',
                        email: resetEmail || 'user@example.com',
                        nickname: resetEmail ? resetEmail.split('@')[0] : 'User',
                        authorities: ['ROLE_USER']
                    };
                }
                
                // 保存用户信息到本地存储
                this.saveUserInfo(finalUserInfo);
                
                return {
                    success: true,
                    requires2FA: false,
                    userInfo: finalUserInfo
                };
            }
        }
        
        // 检查是否是重置密码后的登录（只有在不需要2FA时才跳过）
        const resetEmail = sessionStorage.getItem('resetEmail');
        if (resetEmail && success === true && requires2FA !== true) {
            console.log('🔄 检测到重置密码后的登录，且不需要2FA，跳过认证');
            
            // 尝试获取用户信息，如果没有则创建一个基本的
            let finalUserInfo = userInfo;
            if (!finalUserInfo) {
                console.log('⚠️ 没有用户信息，创建基本用户信息');
                finalUserInfo = {
                    id: Date.now(),
                    username: resetEmail ? resetEmail.split('@')[0] : 'user',
                    email: resetEmail || 'user@example.com',
                    nickname: resetEmail ? resetEmail.split('@')[0] : 'User',
                    authorities: ['ROLE_USER']
                };
            }
            
            // 保存用户信息到本地存储
            this.saveUserInfo(finalUserInfo);
            
            return {
                success: true,
                requires2FA: false,
                userInfo: finalUserInfo
            };
        }
        
        // 情况2：需要2FA认证（密码正确但需要二次验证）
        // 检查requires2FA字段或message字段
        const needs2FA = requires2FA === true || message === '2FA verification required';
        
        if (success === true && needs2FA) {
            console.log('🔐 密码正确，需要2FA认证，可用方法:', availableMethods);
            console.log('🔐 详细状态:', { success, loginSuccess, requires2FA, message });
            
            // 如果后端没有返回availableMethods，提供默认的可用方法
            let finalAvailableMethods = availableMethods;
            if (!availableMethods || availableMethods.length === 0) {
                console.log('⚠️ 后端没有返回availableMethods，使用默认值');
                // 提供EMAIL和TOTP两种选择，让用户进行二选一认证
                finalAvailableMethods = ['EMAIL_VERIFY_CODE', 'TOTP_CODE'];
            }
            
            console.log('🔐 返回2FA认证数据:', {
                success: true,
                requires2FA: true,
                availableMethods: finalAvailableMethods,
                requiredMethodsCount: requiredMethodsCount || 1,
                remainingRequiredCount: remainingRequiredCount || 1,
                verifiedMethods: verifiedMethods || []
            });
            
            return {
                success: true, // 密码验证通过
                requires2FA: true,
                availableMethods: finalAvailableMethods,
                requiredMethodsCount: requiredMethodsCount || 1,
                remainingRequiredCount: remainingRequiredCount || 1,
                verifiedMethods: verifiedMethods || []
            };
        }
        
        // 情况3：完全登录成功（无需2FA）
        else if (success === true && loginSuccess === true && requires2FA === false) {
            console.log('✅ 登录完全成功，无需2FA');
            
            // 保存用户信息到本地存储
            this.saveUserInfo(userInfo);
            
            return {
                success: true,
                requires2FA: false,
                userInfo: userInfo
            };
        }
        
        // 其他意外情况
        else {
            console.log('⚠️ 意外的响应状态:', { 
                success,
                loginSuccess, 
                requires2FA,
                message
            });
            
            // 特殊处理：如果message是"2FA verification required"，说明需要2FA
            if (message === '2FA verification required') {
                console.log('🔐 通过message字段检测到需要2FA认证');
                return {
                    success: true,
                    requires2FA: true,
                    message: message,
                    availableMethods: availableMethods || [],
                    requiredMethodsCount: requiredMethodsCount || 1,
                    remainingRequiredCount: remainingRequiredCount || 1,
                    verifiedMethods: verifiedMethods || []
                };
            }
            
            return {
                success: false,
                message: message || '登录状态异常，请重试'
            };
        }
    }

    /**
     * 用户登出
     * 接口：POST /api/auth/logout
     * 请求体：无
     * 响应：CommonApiResponse
     * 
     * @returns {Promise<Object>} 登出响应
     */
    async logout() {
        try {
            console.log('🚪 开始执行登出请求...');
            
            // 调用登出API
            const response = await api.post('/api/auth/logout');
            
            console.log('📥 收到登出响应:', response);
            
            // API调用成功后清理本地缓存
            this.clearLocalStorage();
            
            return response;
            
        } catch (error) {
            console.error('❌ 登出API请求失败:', error);
            
            // 即使API调用失败，也要清理本地缓存
            this.clearLocalStorage();
            
            throw error;
        }
    }

    /**
     * 清理本地存储和会话缓存，并广播登出事件
     */
    clearLocalStorage() {
        try {
            console.log('🧹 开始清理本地缓存...');
            
            // 清理与登录/用户相关
            localStorage.removeItem('authToken');
            localStorage.removeItem('userInfo');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            // 推荐人相关
            localStorage.removeItem('userReferrer');
            // 钱包相关
            localStorage.removeItem('walletAddress');
            localStorage.removeItem('isWalletConnected');
            localStorage.removeItem('walletNetwork');
            localStorage.removeItem('walletType');
            // 2FA/TOTP 相关（兜底清理可能存在的持久化键）
            localStorage.removeItem('totpEnabled');
            localStorage.removeItem('totpSecretKey');
            localStorage.removeItem('totpQrCode');
            // 其它状态
            localStorage.removeItem('registeredAccount');
            sessionStorage.removeItem('fromLogin');
            sessionStorage.removeItem('afterPasswordReset');
            sessionStorage.removeItem('resetEmail');
            sessionStorage.removeItem('dashboard-scroll-position');
            sessionStorage.removeItem('account-settings-scroll-position');
            
            // 广播事件，供全局监听重置UI
            window.dispatchEvent(new CustomEvent('userLoggedOut'));
            console.log('✅ 本地缓存清理完成');
        } catch (e) {
            console.error('❌ 清理本地缓存时发生错误:', e);
        }
    }
}

// 创建单例实例
const authService = new AuthService();

export default authService; 