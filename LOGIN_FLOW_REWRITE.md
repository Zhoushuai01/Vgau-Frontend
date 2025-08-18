# 🔐 登录流程接口实现文档

## 📋 概述

本文档详细说明了VeriGold平台登录认证流程的实现，严格按照接口文档 `backend-api-docs.json` 中的接口定义实现。

## 🚀 登录流程实现

### 1. 用户输入凭据
- 邮箱地址
- 密码

### 2. 发送登录请求
```javascript
POST /api/auth/login
{
  "email": "用户邮箱",
  "password": "用户密码"
}
```

### 3. 后端响应处理

#### 情况1：密码错误
- HTTP状态码：401
- 响应格式：CommonApiResponse
- **前端处理**：显示错误提示，要求用户重新输入

#### 情况2：登录成功但进入2FA认证
- HTTP状态码：200
- 响应格式：CommonApiResponse (包含2FA验证要求)
- **前端处理**：
  1. 显示2FA认证模态框
  2. 根据`availableMethods`显示可用的验证方式
  3. 用户选择验证方式并输入验证码

#### 情况3：直接登录到首页
- HTTP状态码：200
- 响应格式：CommonApiResponse (包含用户信息)
- **前端处理**：
  1. 保存用户信息到localStorage
  2. 直接跳转到Dashboard页面

## 🔒 2FA认证流程

### 1. 邮箱验证码流程
```javascript
// 发送验证码
POST /api/auth/2fa/email/send-code
// 请求体：无
// 响应：CommonApiResponse

// 验证验证码
POST /api/auth/2fa/verify
{
  "method": "EMAIL_VERIFY_CODE",
  "code": "验证码"
}
// 响应：CommonApiResponse
```

### 2. TOTP验证码流程
```javascript
// 直接验证（无需发送）
POST /api/auth/2fa/verify
{
  "method": "TOTP_CODE",
  "code": "验证码"
}
// 响应：CommonApiResponse
```

### 3. 取消2FA验证
```javascript
// 取消验证
POST /api/auth/2fa/cancel
// 请求体：无
// 响应：CommonApiResponse
```

## 📁 文件结构

### 核心文件
- `src/services/authService.js` - 认证服务（按照接口文档实现）
- `src/views/Login.vue` - 登录页面组件
- `src/components/TwoFactorAuthModal.vue` - 2FA认证模态框组件

### 关键方法

#### authService.js
- `login(email, password)` - 用户登录（POST /api/auth/login）
- `handleLoginResponse(loginResponse)` - 登录响应处理
- `verify2FA(method, code)` - 2FA验证（POST /api/auth/2fa/verify）
- `sendEmailCode()` - 发送邮箱验证码（POST /api/auth/2fa/email/send-code）
- `cancel2FA()` - 取消2FA验证（POST /api/auth/2fa/cancel）
- `getCurrentUser()` - 获取用户信息（GET /api/auth/me）

## 🎯 状态管理

### Login.vue 状态
```javascript
const twoFAVisible = ref(false)           // 2FA模态框显示状态
const twoFAAvailableMethods = ref([])     // 可用验证方法
const twoFARequiredCount = ref(1)         // 需要验证数量
const twoFARemainingCount = ref(1)        // 剩余验证数量
const twoFAVerifiedMethods = ref([])      // 已验证方法
```

### TwoFactorAuthModal.vue 状态
```javascript
const currentStep = ref('select')         // 当前步骤
const emailCode = ref('')                 // 邮箱验证码
const totpCode = ref('')                  // TOTP验证码
const emailCodeSent = ref(false)          // 邮箱验证码发送状态
const loading = ref(false)                // 加载状态
```

## 🔧 错误处理

### 网络错误
- 连接超时：显示"网络连接超时，请检查后端服务是否启动"
- 连接失败：显示"网络连接失败，请检查网络设置"

### 认证错误
- 密码错误：显示"邮箱或密码错误"
- 2FA验证失败：显示具体错误信息
- 格式错误：显示"登录响应格式错误，请检查网络连接"

## 🚀 调试信息

所有关键步骤都有详细的console.log输出：
- 🔐 登录相关
- 📧 邮箱验证相关
- ✅ 成功状态
- ❌ 错误状态
- 🔄 部分成功状态

## 📝 实现特点

1. **严格按照接口文档**：完全按照 `backend-api-docs.json` 中的接口定义实现
2. **完整的接口覆盖**：实现了所有相关的认证接口
3. **标准的请求格式**：按照接口文档中的请求体格式构造数据
4. **统一的响应处理**：按照 CommonApiResponse 格式处理所有响应
5. **详细的日志记录**：每个接口调用都有完整的日志记录

## 🔍 关键特性

1. **接口完整性**：实现了登录、2FA验证、发送验证码、取消验证等所有接口
2. **格式标准化**：严格按照接口文档中的请求和响应格式
3. **错误处理完善**：详细的错误信息和调试日志
4. **日志输出优化**：使用emoji标识不同状态，便于调试
5. **代码可维护性**：清晰的方法注释和统一的代码风格

## 🎯 预期效果

- ✅ 完全按照接口文档 `backend-api-docs.json` 实现
- ✅ 支持所有认证场景：登录、2FA验证、取消验证
- ✅ 标准的请求和响应格式
- ✅ 详细的调试日志便于问题排查
- ✅ 清晰的错误提示提升用户体验 