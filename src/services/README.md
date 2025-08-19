# Web3 服务集成说明

## 概述

本项目已集成 Web3.js 4.4.0 版本，用于与 VGAU 智能合约进行交互。主要包含以下功能：

- 钱包连接和断开
- 智能合约交互
- 网络切换
- 余额查询
- 代币兑换
- KYC 状态查询

## 文件结构

```
src/
├── services/
│   ├── web3Service.js          # Web3 核心服务
│   └── README.md              # 本文档
├── composables/
│   └── useWeb3.js             # Vue 组合式函数
├── constants/
│   └── networks.js            # 网络配置常量
└── contracts/
    ├── abi/                   # 智能合约 ABI
    └── deployed_addresses.json # 部署地址
```

## 使用方法

### 1. 在组件中使用 Web3

```vue
<template>
  <div>
    <div v-if="isConnected">
      <p>钱包地址: {{ shortAddress }}</p>
      <p>网络: {{ networkName }}</p>
      <p>VGAU 余额: {{ vgauBalance }}</p>
      <p>ETH 余额: {{ ethBalance }}</p>
      <p>当前金价: {{ goldPrice }}</p>
    </div>
    <button v-else @click="connectWallet">连接钱包</button>
  </div>
</template>

<script setup>
import { useWeb3 } from '../composables/useWeb3.js'

const {
  isConnected,
  currentAccount,
  shortAddress,
  networkName,
  vgauBalance,
  ethBalance,
  goldPrice,
  connectWallet,
  disconnectWallet
} = useWeb3()
</script>
```

### 2. 直接使用 Web3 服务

```javascript
import web3Service from '../services/web3Service.js'

// 初始化 Web3
await web3Service.initialize()

// 获取 VGAU 余额
const balance = await web3Service.getVGAUBalance()

// 兑换 USDT 到 VGAU
const result = await web3Service.exchangeUSDTForVGAU('100')

// 申请提取黄金
const withdrawal = await web3Service.applyForGoldWithdrawal('50', 'certificate_hash')
```

## 主要功能

### 钱包连接

```javascript
// 连接钱包
await connectWallet(provider)

// 断开钱包
disconnectWallet()

// 检查连接状态
const connected = isConnected.value
```

### 余额查询

```javascript
// VGAU 余额
const vgauBalance = await web3Service.getVGAUBalance()

// ETH 余额
const ethBalance = await web3Service.getETHBalance()

// 总供应量
const totalSupply = await web3Service.getVGAUTotalSupply()
```

### 代币兑换

```javascript
// USDT 兑换 VGAU
const result = await web3Service.exchangeUSDTForVGAU('100')

// VGAU 兑换 USDT
const result = await web3Service.exchangeVGAUForUSDT('50')
```

### 黄金提取

```javascript
// 申请提取黄金
const result = await web3Service.applyForGoldWithdrawal(
  '100', // VGAU 数量
  '0x123...' // 交易凭证哈希
)
```

### 授权管理

```javascript
// 授权 VGAU 代币
await web3Service.approveVGAU(spenderAddress, '1000')

// 查询授权额度
const allowance = await web3Service.getVGAUAllowance(owner, spender)
```

### 网络管理

```javascript
// 切换网络
await web3Service.switchNetwork(42161) // Arbitrum One

// 添加网络
await web3Service.addNetwork(networkConfig)

// 获取当前网络
const network = web3Service.getCurrentNetwork()
```

### KYC 相关

```javascript
// 获取 KYC 状态
const kycStatus = await web3Service.getKYCStatus()

// 获取 KYC 阈值
const threshold = await web3Service.getKYCThreshold()
```

## 事件监听

```javascript
// 监听账户变化
web3Service.onAccountsChanged((accounts) => {
  console.log('账户变化:', accounts)
})

// 监听网络变化
web3Service.onChainChanged((chainId) => {
  console.log('网络变化:', chainId)
})

// 移除所有监听器
web3Service.removeAllListeners()
```

## 错误处理

```javascript
try {
  await web3Service.exchangeUSDTForVGAU('100')
} catch (error) {
  if (error.code === 4001) {
    console.log('用户拒绝交易')
  } else if (error.message.includes('insufficient funds')) {
    console.log('余额不足')
  } else {
    console.error('交易失败:', error.message)
  }
}
```

## 支持的网络

- **Arbitrum One** (ID: 42161)
- **Arbitrum Sepolia** (ID: 421614)

## 智能合约地址

- **VGAU Token**: `0x8F93Ece3Cb0DB2b63a66C984c69df774DC1bB5Ab`
- **VGAU Exchange**: `0x5A9FCdc2c6Dfd6172c0a82a7693e641Cbc326AeC`

## 注意事项

1. **网络要求**: 确保用户连接到支持的网络（Arbitrum One 或 Arbitrum Sepolia）
2. **Gas 费用**: 所有交易都需要支付 Gas 费用
3. **授权**: 在进行兑换前需要先授权代币
4. **KYC**: 某些操作可能需要 KYC 验证
5. **错误处理**: 始终使用 try-catch 处理异步操作

## 开发建议

1. 在开发环境中使用 Arbitrum Sepolia 测试网
2. 在生产环境中使用 Arbitrum One 主网
3. 实现适当的加载状态和错误提示
4. 定期刷新余额和价格数据
5. 监听钱包状态变化并更新 UI 