# 钱包连接检测功能实现

## 功能概述

在AccountSettings页面的"Bind Wallet"功能中，现在会在绑定钱包之前先检测是否已连接钱包。如果没有连接钱包，系统会自动显示钱包连接模态框，引导用户先连接钱包。

**新增功能**: 根据用户的TOTP绑定状态，系统会智能调整验证要求：
- 如果用户已绑定TOTP，需要完成两种验证方式（邮箱验证 + TOTP验证）
- 如果用户未绑定TOTP，只需要完成邮箱验证即可

## 实现细节

### 1. 修改的文件

- `src/views/AccountSettings.vue` - 主要功能实现
- `src/components/TopNavbar.vue` - 钱包连接模态框事件处理
- `src/components/WalletConnectModal.vue` - 钱包连接模态框

### 2. 功能流程

1. **点击"Bind Wallet"按钮**
2. **检测钱包连接状态**
   - 使用`web3Service.isConnected()`检查是否已连接钱包
   - 如果未连接，显示钱包连接模态框
3. **等待钱包连接**
   - 监听`wallet-connected`事件
   - 监听`wallet-connect-cancelled`事件
   - 设置60秒超时
4. **检测TOTP绑定状态**
   - 检查用户是否已绑定TOTP (`isTotpEnabled.value`)
   - 根据TOTP状态决定验证要求
5. **启动2FA认证**
   - 如果已绑定TOTP：需要完成2种验证方式
   - 如果未绑定TOTP：只需要完成1种验证方式（邮箱验证）
6. **钱包连接成功后继续绑定流程**
   - 2FA认证（根据TOTP状态调整要求）
   - 获取签名挑战
   - 钱包签名
   - 确认绑定

### 3. 关键代码实现

#### AccountSettings.vue 中的钱包连接检测

```javascript
// 步骤0: 检测钱包连接状态
console.log('🔍 检测钱包连接状态...')

// 导入Web3服务
const { default: web3Service } = await import('../services/web3Service.js')

// 检查是否已连接钱包
if (!web3Service.isConnected()) {
  console.log('❌ 钱包未连接，需要先连接钱包')
  
  // 显示钱包连接模态框
  window.dispatchEvent(new CustomEvent('show-wallet-connect-modal'))
  
  // 等待钱包连接完成
  const walletConnected = await new Promise((resolve, reject) => {
    const handleWalletConnected = (event) => {
      window.removeEventListener('wallet-connected', handleWalletConnected)
      window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
      resolve(event.detail)
    }
    
    const handleWalletCancelled = (event) => {
      window.removeEventListener('wallet-connected', handleWalletConnected)
      window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
      reject(new Error('Wallet connection cancelled'))
    }
    
    window.addEventListener('wallet-connected', handleWalletConnected)
    window.addEventListener('wallet-connect-cancelled', handleWalletCancelled)
    
    // 设置超时
    setTimeout(() => {
      window.removeEventListener('wallet-connected', handleWalletConnected)
      window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
      reject(new Error('Wallet connection timeout'))
    }, 60000) // 1分钟超时
  })
  
  console.log('✅ 钱包连接成功:', walletConnected)
} else {
  console.log('✅ 钱包已连接')
}
```

#### AccountSettings.vue 中的TOTP状态检测和验证要求调整

```javascript
// 步骤1: 启动2FA认证会话
console.log('📱 启动钱包绑定2FA认证会话...')

// 设置钱包绑定流程标志
window.walletBindFlow = true

const start2faResponse = await ApiClient.post('/api/wallet/bind/start-2fa')

if (!start2faResponse.data?.success) {
  throw new Error(start2faResponse.data?.message || 'Failed to start 2FA session')
}

const availableMethods = start2faResponse.data.data?.availableMethods || []

// 根据用户的TOTP绑定状态决定验证要求
let requiredCount = 1 // 默认只需要1种验证方式
let remainingCount = 1

// 检查用户是否绑定了TOTP
if (isTotpEnabled.value) {
  // 如果用户绑定了TOTP，需要完成两种验证方式
  requiredCount = 2
  remainingCount = 2
  console.log('🔐 用户已绑定TOTP，需要完成两种验证方式')
} else {
  // 如果用户没有绑定TOTP，只需要邮箱验证
  requiredCount = 1
  remainingCount = 1
  console.log('📧 用户未绑定TOTP，只需要邮箱验证')
}

console.log('✅ 钱包绑定2FA会话启动成功:', { 
  availableMethods, 
  requiredCount, 
  remainingCount,
  isTotpEnabled: isTotpEnabled.value 
})
```

#### TopNavbar.vue 中的事件处理

```javascript
// 处理钱包连接模态框显示事件
const handleShowWalletConnectModal = () => {
  console.log('🔗 显示钱包连接模态框')
  showWalletConnectModal.value = true
}

// 处理钱包连接成功
const handleWalletConnectSuccess = (data) => {
  const { address, network } = data
  if (address) {
    // 更新钱包状态
    walletAddress.value = address
    isWalletConnected.value = true
    
    // 触发钱包连接成功事件（用于AccountSettings组件）
    window.dispatchEvent(new CustomEvent('wallet-connected', {
      detail: { address, network }
    }))
    
    console.log('钱包连接成功:', address, network)
  }
}
```

#### WalletConnectModal.vue 中的取消处理

```javascript
// 关闭模态框
const closeModal = () => {
  emit('close')
  resetState()
  
  // 触发钱包连接取消事件
  window.dispatchEvent(new CustomEvent('wallet-connect-cancelled'))
}
```

### 4. 智能验证要求

#### TOTP已绑定的用户
- **验证要求**: 需要完成2种验证方式
- **验证流程**: 邮箱验证 + TOTP验证
- **安全级别**: 高（双重验证）

#### TOTP未绑定的用户
- **验证要求**: 只需要完成1种验证方式
- **验证流程**: 邮箱验证
- **安全级别**: 标准（单重验证）
- **用户体验**: 更简单，无需额外设置

### 5. 错误处理

系统会处理以下错误情况：

- **钱包连接取消**: 用户主动取消钱包连接
- **钱包连接超时**: 60秒内未完成连接
- **MetaMask未安装**: 提示用户安装MetaMask扩展
- **网络不支持**: 提示用户切换到支持的网络
- **TOTP验证失败**: 如果用户选择了TOTP但验证失败
- **邮箱验证失败**: 邮箱验证码错误或过期

### 6. 用户体验

1. **无缝体验**: 用户点击"Bind Wallet"后，如果未连接钱包，系统会自动引导用户连接
2. **智能验证**: 根据用户的TOTP绑定状态自动调整验证要求
3. **清晰反馈**: 每个步骤都有相应的状态提示和错误信息
4. **超时保护**: 防止用户长时间等待，设置合理的超时时间
5. **取消支持**: 用户可以随时取消连接过程
6. **灵活验证**: 未绑定TOTP的用户可以只通过邮箱验证完成钱包绑定

## 测试方法

### 测试场景1: 未绑定TOTP的用户
1. 打开AccountSettings页面
2. 切换到"Bind Wallet"标签
3. 确保钱包未连接状态
4. 确保TOTP未绑定状态
5. 点击"Bind Wallet"按钮
6. 验证钱包连接模态框是否自动显示
7. 完成钱包连接后，验证是否只需要邮箱验证
8. 完成邮箱验证后，验证是否直接进入钱包绑定流程

### 测试场景2: 已绑定TOTP的用户
1. 打开AccountSettings页面
2. 切换到"Bind Wallet"标签
3. 确保钱包未连接状态
4. 确保TOTP已绑定状态
5. 点击"Bind Wallet"按钮
6. 验证钱包连接模态框是否自动显示
7. 完成钱包连接后，验证是否需要两种验证方式
8. 完成邮箱验证和TOTP验证后，验证是否进入钱包绑定流程

## 注意事项

- 钱包连接检测依赖于`web3Service.isConnected()`方法
- TOTP状态检测依赖于`isTotpEnabled.value`变量
- 事件监听器会在组件卸载时自动清理
- 钱包连接状态会保存到localStorage中
- 支持MetaMask钱包连接
- 验证要求会根据用户的TOTP绑定状态动态调整
- 后端API支持灵活的验证要求配置 