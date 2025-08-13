# API客户端使用说明

## 📋 概述

本项目提供了一个基于 `constants.js` 中 `baseURL` 配置的完整API客户端封装，支持所有ABT Platform Backend API接口调用。

## 🚀 快速开始

### 1. 导入API客户端

```javascript
// 导入基础API客户端
import api, { ApiErrorHandler } from './utils/ApiClient';

// 导入预封装的API模块
import { authAPI, walletAPI, pointsAPI } from './utils/apiExamples';
```

### 2. 基础使用

```javascript
// 直接使用api对象
const response = await api.get('/api/auth/me');
const userData = response.getData();

// 使用预封装的API模块
const userInfo = await authAPI.getCurrentUser();
```

## 🔧 配置说明

### constants.js 配置

```javascript
export default {
    ApiBaseUrl: "http://localhost:3000"  // 后端API基础URL
};
```

### 环境配置

- **开发环境**: `http://localhost:3000`
- **测试环境**: `http://test-api.example.com`
- **生产环境**: `https://api.example.com`

## 📚 API模块说明

### 🔐 认证模块 (authAPI)

```javascript
import { authAPI } from './utils/apiExamples';

// 发送注册验证码
await authAPI.sendRegisterCode('user@example.com');

// 用户注册
const userData = {
    username: 'testuser',
    email: 'user@example.com',
    password: 'password123',
    emailVerifyCode: '123456'
};
await authAPI.register(userData);

// 用户登录
const credentials = {
    email: 'user@example.com',
    password: 'password123'
};
const loginResult = await authAPI.login(credentials);

// 获取当前用户信息
const userInfo = await authAPI.getCurrentUser();
```

### 💰 钱包管理模块 (walletAPI)

```javascript
import { walletAPI } from './utils/apiExamples';

// 获取钱包绑定挑战
const challenge = await walletAPI.getBindingChallenge(
    '0x1234567890abcdef1234567890abcdef12345678',
    1,
    '绑定钱包到用户账户'
);

// 确认钱包绑定
const result = await walletAPI.confirmBinding(
    challenge.challengeId,
    signature,
    challenge.walletAddress,
    '我的以太坊钱包'
);

// 获取钱包列表
const wallets = await walletAPI.getWalletList();

// 检查钱包是否已绑定
const isBound = await walletAPI.checkWalletBound(
    '0x1234567890abcdef1234567890abcdef12345678',
    1
);
```

### 🏆 积分管理模块 (pointsAPI)

```javascript
import { pointsAPI } from './utils/apiExamples';

// 获取我的积分信息
const pointsInfo = await pointsAPI.getMyPoints();

// 获取积分统计
const statistics = await pointsAPI.getPointsStatistics();

// 获取积分记录
const records = await pointsAPI.getPointsRecords(1, 20);

// 检查积分是否充足
const isSufficient = await pointsAPI.checkSufficientPoints(100);
```

### 📋 KYC认证模块 (kycAPI)

```javascript
import { kycAPI, kycFileAPI } from './utils/apiExamples';

// 提交KYC申请
const applicationData = {
    realName: '张三',
    nationality: 'CN',
    documentType: 'ID_CARD',
    documentNumber: '123456789012345678',
    // ... 其他字段
};
await kycAPI.submitApplication(applicationData);

// 获取KYC状态
const kycStatus = await kycAPI.getKycStatus();

// 上传KYC文件
const file = new File([''], 'id_card.jpg', { type: 'image/jpeg' });
const uploadResult = await kycFileAPI.directUpload(
    file,
    'DOCUMENT_PHOTO',
    '身份证正面照片',
    'kyc_document'
);
```

### 🤝 邀请管理模块 (inviteAPI)

```javascript
import { inviteAPI } from './utils/apiExamples';

// 绑定邀请人
await inviteAPI.bindInviter('INVITE123');

// 获取我的邀请人
const inviter = await inviteAPI.getMyInviter();

// 获取我的直推用户
const downline = await inviteAPI.getMyDownline(1, 20);

// 获取我的邀请码
const inviteCode = await inviteAPI.getMyInviteCode();
```

## 🔧 高级功能

### 1. 错误处理

```javascript
import { ApiErrorHandler } from './utils/ApiClient';

try {
    const result = await api.get('/api/some-endpoint');
    console.log('成功:', result.getData());
} catch (error) {
    // 自动处理错误
    ApiErrorHandler.handle(error);
    
    // 获取错误消息
    const errorMessage = ApiErrorHandler.getErrorMessage(error);
    console.error('错误:', errorMessage);
    
    // 自定义错误处理
    if (error.code === 'UNAUTHORIZED') {
        // 跳转到登录页面
        router.push('/login');
    }
}
```

### 2. 文件上传

```javascript
// 上传文件
const formData = new FormData();
formData.append('file', file);

const uploadResult = await api.upload('/api/upload', formData, {
    onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`上传进度: ${percentCompleted}%`);
    }
});
```

### 3. 文件下载

```javascript
// 下载文件
const blob = await api.download('/api/download/file', {
    onDownloadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`下载进度: ${percentCompleted}%`);
    }
});

// 创建下载链接
const url = window.URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'filename.pdf';
a.click();
window.URL.revokeObjectURL(url);
```

### 4. 认证管理

```javascript
// 设置认证token
api.setAuthToken('your-jwt-token');

// 清除认证信息
api.clearAuth();

// 获取当前baseURL
const baseURL = api.getBaseURL();

// 设置新的baseURL
api.setBaseURL('https://new-api.example.com');
```

## 📊 响应格式

所有API响应都经过统一处理，返回 `ApiResponse` 对象：

```javascript
class ApiResponse {
    constructor(response) {
        this.success = response.data?.success || true;
        this.data = response.data?.data || response.data;
        this.message = response.data?.message || '请求成功';
        this.code = response.data?.code || 0;
        this.status = response.status;
        this.headers = response.headers;
    }
    
    isSuccess() { return this.success && this.status >= 200 && this.status < 300; }
    getData() { return this.data; }
    getMessage() { return this.message; }
    getCode() { return this.code; }
}
```

## 🔍 调试功能

### 请求日志

所有API请求都会在控制台输出详细日志：

```
🚀 API请求: GET /api/auth/me
✅ API响应: GET /api/auth/me (150ms)
❌ API错误: POST /api/auth/login (200ms)
```

### 请求追踪

每个请求都有唯一的请求ID，便于调试：

```javascript
// 请求头中包含 X-Request-ID
headers: {
    'X-Request-ID': 'req_1703123456789_abc123def'
}
```

## 🛠️ 自定义配置

### 修改超时时间

```javascript
// 在 ApiClient.js 中修改
const ApiClient = axios.create({
    baseURL: Constants.ApiBaseUrl,
    timeout: 60000, // 60秒超时
    // ...
});
```

### 添加自定义请求头

```javascript
// 在请求拦截器中添加
ApiClient.interceptors.request.use((config) => {
    config.headers['X-Custom-Header'] = 'custom-value';
    return config;
});
```

### 自定义错误处理

```javascript
// 在响应拦截器中添加自定义逻辑
ApiClient.interceptors.response.use(
    (response) => {
        // 自定义成功处理逻辑
        return response;
    },
    (error) => {
        // 自定义错误处理逻辑
        return Promise.reject(error);
    }
);
```

## 📝 最佳实践

### 1. 错误处理

```javascript
// ✅ 推荐：使用 try-catch 和 ApiErrorHandler
try {
    const result = await api.get('/api/endpoint');
    return result.getData();
} catch (error) {
    ApiErrorHandler.handle(error);
    throw error;
}

// ❌ 不推荐：忽略错误处理
const result = await api.get('/api/endpoint');
return result.getData();
```

### 2. 参数验证

```javascript
// ✅ 推荐：验证参数
const getUserInfo = async (userId) => {
    if (!userId) {
        throw new Error('用户ID不能为空');
    }
    return await api.get(`/api/users/${userId}`);
};

// ❌ 不推荐：不验证参数
const getUserInfo = async (userId) => {
    return await api.get(`/api/users/${userId}`);
};
```

### 3. 类型安全

```javascript
// ✅ 推荐：使用TypeScript或JSDoc
/**
 * 获取用户信息
 * @param {string} userId - 用户ID
 * @returns {Promise<Object>} 用户信息
 */
const getUserInfo = async (userId) => {
    const response = await api.get(`/api/users/${userId}`);
    return response.getData();
};
```

## 🔗 相关文件

- `src/constants.js` - API基础URL配置
- `src/utils/ApiClient.js` - 核心API客户端
- `src/utils/apiExamples.js` - 预封装的API模块
- `backend-api-docs.json` - 后端API文档

## 📞 技术支持

如有问题，请查看：
1. 控制台错误日志
2. 网络请求状态
3. 后端API文档
4. 项目README文档 