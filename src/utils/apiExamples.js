import api, { ApiErrorHandler } from './ApiClient';

/**
 * API使用示例
 * 展示如何使用封装的API客户端调用后端接口
 */

// ==================== 认证相关API ====================

/**
 * 用户注册
 */
export const authAPI = {
    // 发送注册验证码
    sendRegisterCode: async (email) => {
        try {
            const response = await api.get('/api/auth/send-registry-email-verify-code', {
                params: { email }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 用户注册
    register: async (userData) => {
        try {
            const response = await api.post('/api/auth/register', userData);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 用户登录
    login: async (credentials) => {
        try {
            const response = await api.post('/api/auth/login', credentials);
            const data = response.getData();
            
            // 如果登录成功，保存token
            if (data.token) {
                api.setAuthToken(data.token);
            }
            
            return data;
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取当前用户信息
    getCurrentUser: async () => {
        try {
            const response = await api.get('/api/auth/me');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 检查用户名/邮箱可用性
    checkAvailability: async (username, email) => {
        try {
            const params = {};
            if (username) params.username = username;
            if (email) params.email = email;
            
            const response = await api.get('/api/auth/check-availability', { params });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 2FA相关API ====================

/**
 * 2FA认证
 */
export const twoFactorAPI = {
    // 验证2FA代码
    verifyCode: async (method, code) => {
        try {
            const response = await api.post('/api/auth/2fa/verify', { method, code });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取2FA会话状态
    getStatus: async () => {
        try {
            const response = await api.get('/api/auth/2fa/status');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 发送邮件验证码
    sendEmailCode: async () => {
        try {
            const response = await api.post('/api/auth/2fa/email/send-code');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 取消2FA验证
    cancel: async () => {
        try {
            const response = await api.post('/api/auth/2fa/cancel');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== TOTP相关API ====================

/**
 * TOTP认证管理
 */
export const totpAPI = {
    // 开始TOTP绑定
    setup: async () => {
        try {
            const response = await api.post('/api/auth/2fa/totp/setup');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 验证并启用TOTP
    verifyAndEnable: async (code) => {
        try {
            const response = await api.post('/api/auth/2fa/totp/verify', { code });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取TOTP状态
    getStatus: async () => {
        try {
            const response = await api.get('/api/auth/2fa/totp/status');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 解绑TOTP
    unbind: async () => {
        try {
            const response = await api.delete('/api/auth/2fa/totp/unbind');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 用户管理API ====================

/**
 * 用户管理
 */
export const userAPI = {
    // 修改密码
    changePassword: async (oldPassword, newPassword) => {
        try {
            const response = await api.post('/api/user/change-password', {
                oldPassword,
                newPassword
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 启用TOTP
    enableTOTP: async () => {
        try {
            const response = await api.post('/api/user/totp/enable');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 禁用TOTP
    disableTOTP: async () => {
        try {
            const response = await api.post('/api/user/totp/disable');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 确认TOTP绑定
    confirmTOTP: async (code) => {
        try {
            const response = await api.post('/api/user/totp/confirm', { code });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 重新生成备用码
    regenerateBackupCodes: async () => {
        try {
            const response = await api.post('/api/user/backup-codes/regenerate');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取2FA选项
    get2FAOptions: async () => {
        try {
            const response = await api.get('/api/user/2fa/options');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 钱包管理API ====================

/**
 * 钱包管理
 */
export const walletAPI = {
    // 获取钱包绑定挑战
    getBindingChallenge: async (walletAddress, chainId, purpose) => {
        try {
            const response = await api.post('/api/wallet/bind/challenge', {
                walletAddress,
                chainId,
                purpose
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 确认钱包绑定
    confirmBinding: async (challengeId, signature, signerAddress, remark) => {
        try {
            const response = await api.post('/api/wallet/bind/confirm', {
                challengeId,
                signature,
                signerAddress,
                remark
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取钱包列表
    getWalletList: async () => {
        try {
            const response = await api.get('/api/wallet/list');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 按链获取钱包
    getWalletsByChain: async (chainId) => {
        try {
            const response = await api.get(`/api/wallet/list/chain/${chainId}`);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 统计钱包数量
    getWalletCount: async () => {
        try {
            const response = await api.get('/api/wallet/count');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 检查钱包是否已绑定
    checkWalletBound: async (walletAddress, chainId) => {
        try {
            const response = await api.get('/api/wallet/check', {
                params: { walletAddress, chainId }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取支持的链类型
    getSupportedChains: async () => {
        try {
            const response = await api.get('/api/wallet/chains');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 启用/禁用钱包
    setWalletEnabled: async (walletId, enabled) => {
        try {
            const response = await api.put(`/api/wallet/${walletId}/status`, null, {
                params: { enabled }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 更新钱包备注
    updateWalletRemark: async (walletId, remark) => {
        try {
            const response = await api.put(`/api/wallet/${walletId}/remark`, null, {
                params: { remark }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 解绑钱包
    unbindWallet: async (walletId) => {
        try {
            const response = await api.delete(`/api/wallet/${walletId}`);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 积分管理API ====================

/**
 * 积分管理
 */
export const pointsAPI = {
    // 获取我的积分信息
    getMyPoints: async () => {
        try {
            const response = await api.get('/api/points/my');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取积分统计
    getPointsStatistics: async () => {
        try {
            const response = await api.get('/api/points/my/statistics');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取积分记录
    getPointsRecords: async (page = 1, size = 20) => {
        try {
            const response = await api.get('/api/points/my/records', {
                params: { page, size }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取最近积分记录
    getRecentRecords: async (limit = 10) => {
        try {
            const response = await api.get('/api/points/my/records/recent', {
                params: { limit }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 按类型获取积分记录
    getRecordsByType: async (operationType) => {
        try {
            const response = await api.get('/api/points/my/records/by-type', {
                params: { operationType }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 按时间范围获取积分记录
    getRecordsByTime: async (startTime, endTime) => {
        try {
            const response = await api.get('/api/points/my/records/by-time', {
                params: { startTime, endTime }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 检查积分是否充足
    checkSufficientPoints: async (amount) => {
        try {
            const response = await api.get('/api/points/my/check-sufficient', {
                params: { amount }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== KYC认证API ====================

/**
 * KYC认证
 */
export const kycAPI = {
    // 提交KYC申请
    submitApplication: async (applicationData) => {
        try {
            const response = await api.post('/api/kyc/application', applicationData);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取KYC状态
    getKycStatus: async () => {
        try {
            const response = await api.get('/api/kyc/status');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取KYC认证状态
    getKycAuthStatus: async () => {
        try {
            const response = await api.get('/api/kyc/auth-status');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== KYC文件管理API ====================

/**
 * KYC文件管理
 */
export const kycFileAPI = {
    // 获取文件上传凭证
    getUploadCredential: async (fileType, fileName, fileSize, contentType, description) => {
        try {
            const response = await api.post('/api/kyc/files/upload-credential', {
                fileType,
                fileName,
                fileSize,
                contentType,
                description
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取预签名上传URL
    getPresignedUploadUrl: async (uploadRequest) => {
        try {
            const response = await api.post('/api/kyc/files/presigned-upload', uploadRequest);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 直接上传文件
    directUpload: async (file, fileType, description, tag) => {
        try {
            const formData = new FormData();
            formData.append('file', file);
            
            const response = await api.upload('/api/kyc/files/direct-upload', formData, {
                params: { fileType, description, tag }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取上传配置
    getUploadConfig: async () => {
        try {
            const response = await api.get('/api/kyc/files/upload-config');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 预览临时文件
    previewSessionTempFile: async (tempFileId) => {
        try {
            const response = await api.get(`/api/kyc/files/session/${tempFileId}/preview`);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 删除临时文件
    deleteSessionTempFile: async (tempFileId) => {
        try {
            const response = await api.delete(`/api/kyc/files/session/${tempFileId}`);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 邀请管理API ====================

/**
 * 邀请管理
 */
export const inviteAPI = {
    // 绑定邀请人
    bindInviter: async (inviteCode) => {
        try {
            const response = await api.post('/api/invite/bind', { inviteCode });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取我的邀请人
    getMyInviter: async () => {
        try {
            const response = await api.get('/api/invite/my-inviter');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取我的直推用户
    getMyDownline: async (page = 1, size = 20) => {
        try {
            const response = await api.get('/api/invite/my-downline', {
                params: { page, size }
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取我的邀请码
    getMyInviteCode: async () => {
        try {
            const response = await api.get('/api/invite/my-code');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 国籍管理API ====================

/**
 * 国籍管理
 */
export const nationalityAPI = {
    // 标准化国籍
    normalize: async (nationality, targetLanguage, includeDetails) => {
        try {
            const response = await api.post('/api/nationality/normalize', {
                nationality,
                targetLanguage,
                includeDetails
            });
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取常用国家代码
    getCommonCountryCodes: async () => {
        try {
            const response = await api.get('/api/nationality/common-codes');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },

    // 获取所有国家代码
    getAllCountryCodes: async () => {
        try {
            const response = await api.get('/api/nationality/codes');
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 文件存储API ====================

/**
 * 文件存储
 */
export const fileStorageAPI = {
    // 确认上传完成
    confirmUpload: async (confirmationData) => {
        try {
            const response = await api.post('/api/file-storage/upload/confirm', confirmationData);
            return response.getData();
        } catch (error) {
            ApiErrorHandler.handle(error);
            throw error;
        }
    },
};

// ==================== 使用示例 ====================

/**
 * 使用示例
 */
export const usageExamples = {
    // 用户注册示例
    async registerExample() {
        try {
            // 1. 发送验证码
            await authAPI.sendRegisterCode('user@example.com');
            
            // 2. 用户注册
            const userData = {
                username: 'testuser',
                email: 'user@example.com',
                password: 'password123',
                emailVerifyCode: '123456'
            };
            
            const result = await authAPI.register(userData);
            console.log('注册成功:', result);
            
        } catch (error) {
            console.error('注册失败:', ApiErrorHandler.getErrorMessage(error));
        }
    },

    // 用户登录示例
    async loginExample() {
        try {
            const credentials = {
                email: 'user@example.com',
                password: 'password123'
            };
            
            const result = await authAPI.login(credentials);
            console.log('登录成功:', result);
            
        } catch (error) {
            console.error('登录失败:', ApiErrorHandler.getErrorMessage(error));
        }
    },

    // 钱包绑定示例
    async walletBindingExample() {
        try {
            // 1. 获取绑定挑战
            const challenge = await walletAPI.getBindingChallenge(
                '0x1234567890abcdef1234567890abcdef12345678',
                1,
                '绑定钱包到用户账户'
            );
            
            // 2. 用户签名（这里需要用户使用钱包进行签名）
            // const signature = await userWallet.sign(challenge.challengeMessage);
            
            // 3. 确认绑定
            // const result = await walletAPI.confirmBinding(
            //     challenge.challengeId,
            //     signature,
            //     challenge.walletAddress,
            //     '我的以太坊钱包'
            // );
            
            console.log('钱包绑定挑战:', challenge);
            
        } catch (error) {
            console.error('钱包绑定失败:', ApiErrorHandler.getErrorMessage(error));
        }
    },

    // KYC文件上传示例
    async kycFileUploadExample() {
        try {
            // 1. 获取上传配置
            const config = await kycFileAPI.getUploadConfig();
            console.log('上传配置:', config);
            
            // 2. 直接上传文件
            const file = new File([''], 'test.jpg', { type: 'image/jpeg' });
            const result = await kycFileAPI.directUpload(
                file,
                'DOCUMENT_PHOTO',
                '身份证正面照片',
                'kyc_document'
            );
            
            console.log('文件上传成功:', result);
            
        } catch (error) {
            console.error('文件上传失败:', ApiErrorHandler.getErrorMessage(error));
        }
    },
};

// 导出所有API模块
export default {
    auth: authAPI,
    twoFactor: twoFactorAPI,
    totp: totpAPI,
    user: userAPI,
    wallet: walletAPI,
    points: pointsAPI,
    kyc: kycAPI,
    kycFile: kycFileAPI,
    invite: inviteAPI,
    nationality: nationalityAPI,
    fileStorage: fileStorageAPI,
    examples: usageExamples,
}; 