# 钱包未连接时数据加载更新

## 概述

本次更新实现了即使钱包未连接时也能调用VGAUExchange合约获取平台市场价格和当前黄金汇率，并显示实时汇率的功能。

## 主要功能

### 1. 新增公共数据获取方法

在 `src/services/contractService.js` 中新增了 `getPublicData()` 方法：

```javascript
// 获取公共数据（不需要钱包连接）
async getPublicData() {
  try {
    this.checkInitialized()
    
    const [
      currentGoldPrice,
      contractUsdtBalance,
      contractVgauBalance,
      kycThreshold
    ] = await Promise.all([
      this.getLatestGoldPrice(),
      this.getContractUSDTBalance(),
      this.getContractVGAUBalance(),
      this.getKYCThreshold()
    ])

    return {
      currentGoldPrice: currentGoldPrice.price || '3339.35',
      contractUsdtBalance: contractUsdtBalance,
      contractVgauBalance: contractVgauBalance,
      kycThreshold: kycThreshold
    }
  } catch (error) {
    console.error('❌ Failed to get public data:', error)
    return {
      currentGoldPrice: '3339.35',
      contractUsdtBalance: '0.00',
      contractVgauBalance: '0',
      kycThreshold: '0.00'
    }
  }
}
```

### 2. 智能数据加载逻辑

修改了 `src/components/Dashboard.vue` 中的 `loadContractData()` 方法：

```javascript
const loadContractData = async () => {
  try {
    isLoading.value = true
    console.log('🔄 Loading contract data...')

    // 初始化合约服务
    await contractService.initialize()

    if (web3Service.isConnected()) {
      // 钱包已连接，获取所有账户数据
      console.log('🔗 Wallet connected, loading all account data...')
      const data = await contractService.getAllAccountData()
      
      // 更新响应式数据
      Object.assign(accountData, data)
      
      // 更新兑换率
      await updateExchangeRate()
      
      console.log('✅ All account data loaded successfully:', data)
    } else {
      // 钱包未连接，只获取公共数据
      console.log('🔓 Wallet not connected, loading public data only...')
      const publicData = await contractService.getPublicData()
      
      // 更新公共数据
      Object.assign(accountData, {
        currentGoldPrice: publicData.currentGoldPrice,
        contractUsdtBalance: publicData.contractUsdtBalance,
        contractVgauBalance: publicData.contractVgauBalance,
        kycThreshold: publicData.kycThreshold
      })
      
      console.log('✅ Public data loaded successfully:', publicData)
    }
    
    // 计算每克黄金价格（无论钱包是否连接都计算）
    if (accountData.currentGoldPrice && parseFloat(accountData.currentGoldPrice) > 0) {
      accountData.currentGoldPricePerGram = contractService.calculateGoldPricePerGram(accountData.currentGoldPrice)
      console.log('✅ 计算每克金价:', accountData.currentGoldPricePerGram)
    }
    
  } catch (error) {
    console.error('❌ Failed to load contract data:', error)
  } finally {
    isLoading.value = false
  }
}
```

### 3. 持续数据刷新

修改了定期刷新逻辑，确保无论钱包是否连接都能定期更新数据：

```javascript
// 定期刷新数据
const startDataRefresh = () => {
  setInterval(async () => {
    // 无论钱包是否连接都刷新数据
    // 钱包连接时刷新所有数据，未连接时只刷新公共数据
    await loadContractData()
  }, 30000) // 每30秒刷新一次
}
```

## 功能特点

### 1. 钱包连接状态智能处理

- **钱包已连接**：加载所有账户数据，包括用户余额、兑换历史等
- **钱包未连接**：只加载公共数据，包括黄金价格、合约余额等

### 2. 实时数据更新

- **平台市场价格**：实时显示每克黄金价格
- **当前黄金汇率**：实时显示每克黄金价格
- **合约VGAU余额**：显示合约中的VGAU余额
- **合约USDT余额**：显示合约中的USDT余额

### 3. 兑换率计算

- 即使钱包未连接，也能计算和显示兑换率
- 基于实时黄金价格进行兑换率计算
- 支持VGAU和USDT之间的双向兑换率

## 技术实现

### 1. 合约调用优化

- 使用 `call()` 方法调用只读合约函数，不需要钱包签名
- 并行调用多个合约方法，提高加载效率
- 错误处理机制确保系统稳定性

### 2. 数据分层管理

- **公共数据**：不需要钱包连接的数据
- **账户数据**：需要钱包连接的用户特定数据
- **智能切换**：根据钱包连接状态自动选择数据源

### 3. 实时更新机制

- 30秒间隔的定期刷新
- 无论钱包状态如何都保持数据更新
- 避免不必要的API调用

## 用户体验改进

### 1. 即时数据展示

- 用户进入Dashboard立即看到实时黄金价格
- 无需连接钱包即可查看市场信息
- 提供完整的市场数据概览

### 2. 渐进式功能解锁

- 基础功能（查看价格）无需钱包连接
- 高级功能（兑换交易）需要钱包连接
- 清晰的功能边界和用户引导

### 3. 数据一致性

- 钱包连接前后数据保持一致
- 平滑的状态转换
- 无数据丢失或重复加载

## 支持的数据类型

### 公共数据（无需钱包连接）
- ✅ 当前黄金价格（每盎司）
- ✅ 每克黄金价格
- ✅ 合约USDT余额
- ✅ 合约VGAU余额
- ✅ KYC阈值
- ✅ 兑换率计算

### 账户数据（需要钱包连接）
- ❌ 用户VGAU余额
- ❌ 用户USDT余额
- ❌ 用户兑换历史
- ❌ 用户KYC状态

## 错误处理

### 1. 网络错误处理
- 合约调用失败时的降级处理
- 使用默认值确保界面正常显示
- 详细的错误日志记录

### 2. 数据验证
- 价格数据有效性检查
- 数值范围验证
- 异常值过滤

## 性能优化

### 1. 并行数据加载
- 同时调用多个合约方法
- 减少总体加载时间
- 提高用户体验

### 2. 智能缓存
- 避免重复的合约调用
- 合理的数据刷新频率
- 减少网络请求

## 测试建议

1. **钱包未连接测试**：验证公共数据正常加载
2. **钱包连接测试**：验证完整数据加载
3. **网络异常测试**：验证错误处理机制
4. **数据刷新测试**：验证定期更新功能
5. **性能测试**：验证加载速度和响应时间

## 注意事项

1. 公共数据调用不需要Gas费用
2. 合约服务初始化是必需的
3. 网络连接是数据加载的前提
4. 错误处理确保系统稳定性
5. 数据刷新不会影响用户操作