# 钱包绑定功能使用指南

## 概述

本指南介绍了VeriGold平台的钱包绑定功能，使用现有的TwoFactorAuthModal.vue组件实现完整的钱包绑定流程。

## API调用流程

### 1. 启动钱包绑定前的2FA认证
**接口**: `POST /api/wallet/bind/start-2fa`

### 2. 验证2FA代码
**接口**: `POST /api/auth/2fa/verify`

### 3. 发送邮件验证码
**接口**: `POST /api/auth/2fa/email/send-code`

### 4. 获取钱包绑定挑战
**接口**: `POST /api/wallet/bind/challenge`

### 5. 确认钱包绑定
**接口**: `POST /api/wallet/bind/confirm`

## 组件配置

### TwoFactorAuthModal 增强功能

**新增Props**:
- `mode`: 验证模式 ('login' | 'wallet-binding' | 'withdraw' | 'custom')
- `customTitle`: 自定义标题
- `customDescription`: 自定义描述
- `showProgress`: 是否显示进度信息
- `autoSelectMethod`: 是否自动选择验证方式
- `walletAddress`: 钱包地址（钱包绑定模式）
- `chainId`: 链ID（钱包绑定模式）

**新增Events**:
- `cancel`: 取消验证
- `wallet-binding-success`: 钱包绑定成功

## 使用示例

### 在Dashboard中使用

```vue
<template>
  <!-- 钱包绑定按钮 -->
  <div class="wallet-binding-section">
    <button @click="startWalletBinding" class="bind-wallet-btn">
      绑定钱包
    </button>
  </div>
  
  <!-- 2FA模态框 -->
  <TwoFactorAuthModal
    :visible="show2FAModal"
    :available-methods="availableMethods"
    :required-count="requiredCount"
    :remaining-count="remainingCount"
    :verified-methods="verifiedMethods"
    mode="wallet-binding"
    custom-title="钱包绑定安全验证"
    custom-description="请完成安全验证以继续绑定钱包"
    :wallet-address="walletAddress"
    :chain-id="chainId"
    @close="handle2FAClose"
    @verify-success="handle2FASuccess"
    @partial-success="handle2FAPartialSuccess"
    @cancel="handle2FACancel"
    @wallet-binding-success="handleWalletBindingSuccess"
  />
</template>

<script setup>
import TwoFactorAuthModal from './TwoFactorAuthModal.vue'
import walletService from '../services/walletService'
import web3Service from '../services/web3Service'

// 钱包绑定相关状态
const show2FAModal = ref(false)
const availableMethods = ref([])
const requiredCount = ref(1)
const remainingCount = ref(1)
const verifiedMethods = ref([])
const walletAddress = ref('')
const chainId = ref(null)

// 开始钱包绑定
const startWalletBinding = async () => {
  try {
    // 1. 连接钱包
    await web3Service.initialize(window.ethereum)
    const networkInfo = await web3Service.getCurrentNetworkInfo()
    
    walletAddress.value = web3Service.currentAccount
    chainId.value = networkInfo.chainId
    
    // 2. 启动2FA认证
    const result = await walletService.startBindingChallenge2FA()
    
    if (result.success && result.data.requires2FA) {
      // 需要2FA验证
      availableMethods.value = result.data.availableMethods || []
      requiredCount.value = result.data.requiredCount || 1
      remainingCount.value = result.data.remainingRequiredCount || 1
      verifiedMethods.value = result.data.verifiedMethods || []
      
      show2FAModal.value = true
    } else {
      // 不需要2FA验证，直接绑定
      await completeWalletBinding()
    }
  } catch (error) {
    alert(`钱包绑定失败: ${error.message}`)
  }
}

// 完成钱包绑定
const completeWalletBinding = async () => {
  try {
    // 1. 获取绑定挑战
    const challengeResult = await walletService.getBindingChallenge(
      walletAddress.value, 
      chainId.value
    )
    
    // 2. 签名挑战消息
    const signature = await web3Service.signMessage(
      challengeResult.data.challengeMessage
    )
    
    // 3. 确认绑定
    const confirmResult = await walletService.confirmWalletBinding(
      challengeResult.data.challengeId,
      signature,
      walletAddress.value,
      chainId.value
    )
    
    if (confirmResult.success) {
      alert(`钱包绑定成功！\n地址: ${confirmResult.data.walletAddress}`)
    }
  } catch (error) {
    alert(`钱包绑定失败: ${error.message}`)
  }
}

// 2FA事件处理
const handle2FAClose = () => show2FAModal.value = false
const handle2FASuccess = (result) => show2FAModal.value = false
const handle2FAPartialSuccess = (result) => {
  remainingCount.value = result.result.remainingRequiredCount || 0
  verifiedMethods.value = result.result.verifiedMethods || []
}
const handle2FACancel = () => show2FAModal.value = false
const handleWalletBindingSuccess = (result) => {
  alert(`钱包绑定成功！\n地址: ${result.wallet.walletAddress}`)
  show2FAModal.value = false
}
</script>
```

## 服务类

### WalletService
```javascript
import walletService from '../services/walletService'

// 启动2FA认证
const result = await walletService.startBindingChallenge2FA()

// 获取绑定挑战
const challenge = await walletService.getBindingChallenge(walletAddress, chainId)

// 确认钱包绑定
const binding = await walletService.confirmWalletBinding(
  challengeId, signature, walletAddress, chainId
)
```

### Web3Service增强
```javascript
import web3Service from '../services/web3Service'

// 签名消息
const signature = await web3Service.signMessage(challengeMessage)
```

## 完整流程

1. **用户点击绑定钱包按钮**
2. **连接MetaMask钱包**
3. **启动2FA认证** - 调用 `/api/wallet/bind/start-2fa` ✅
4. **显示2FA模态框** - 用户选择验证方式
5. **验证2FA代码** - 调用 `/api/auth/2fa/verify`
6. **获取绑定挑战** - 调用 `/api/wallet/bind/challenge`
7. **钱包签名** - 使用MetaMask签名挑战消息
8. **确认绑定** - 调用 `/api/wallet/bind/confirm`
9. **绑定成功** - 显示成功提示

> **注意**: 已删除不存在的 `/api/user/bind-wallet` 接口调用，现在直接使用正确的 `/api/wallet/bind/start-2fa` 接口。

## 关键特性

- ✅ **可复用组件** - 使用现有的TwoFactorAuthModal
- ✅ **完整API流程** - 严格按照后端API文档实现
- ✅ **钱包集成** - 支持MetaMask钱包连接和签名
- ✅ **错误处理** - 完整的错误处理和用户提示
- ✅ **用户体验** - 清晰的步骤指示和进度反馈

## 注意事项

1. **安全性**: 所有敏感操作都需要2FA验证
2. **网络支持**: 目前主要支持BSC测试网
3. **钱包要求**: 用户需要安装MetaMask钱包
4. **错误处理**: 所有API调用都包含完整的错误处理
5. **用户体验**: 提供清晰的步骤指示和进度反馈 