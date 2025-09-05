# 钱包未连接时每克价格计算修改

## 需求描述

当钱包未连接时，在输入框内输入VGAU数量后，获取的实时价格应该基于每克黄金价格进行计算，而不是每盎司价格。

## 修改内容

### 文件：`src/components/Dashboard.vue`

### 修改前：
```javascript
// 计算输出数量
const calculatedOutput = computed(() => {
  if (!vgauAmount.value || parseFloat(vgauAmount.value) <= 0) return '0.00'
  
  const inputAmount = parseFloat(vgauAmount.value)
  const currentRate = parseFloat(exchangeRate.value)
  
  if (currentRate > 0) {
    if (exchangeDirection.value === 'vgau-to-usdt') {
      // VGAU 兑换 USDT
      return (inputAmount * currentRate).toFixed(2)
    } else {
      // USDT 兑换 VGAU（输入VGAU数量，计算需要的USDT）
      return (inputAmount * currentRate).toFixed(2)
    }
  }
  
  return '0.00'
})
```

### 修改后：
```javascript
// 计算输出数量
const calculatedOutput = computed(() => {
  if (!vgauAmount.value || parseFloat(vgauAmount.value) <= 0) return '0.00'
  
  const inputAmount = parseFloat(vgauAmount.value)
  
  // 检查钱包是否连接
  if (!isWalletConnected.value) {
    // 钱包未连接时，使用每克黄金价格进行计算
    const goldPricePerGram = parseFloat(accountData.currentGoldPricePerGram)
    if (goldPricePerGram > 0) {
      if (exchangeDirection.value === 'vgau-to-usdt') {
        // VGAU 兑换 USDT：1 VGAU = 1克黄金，所以直接乘以每克价格
        return (inputAmount * goldPricePerGram).toFixed(2)
      } else {
        // USDT 兑换 VGAU：1 VGAU = 1克黄金，所以直接乘以每克价格
        return (inputAmount * goldPricePerGram).toFixed(2)
      }
    }
    return '0.00'
  } else {
    // 钱包已连接时，使用实时汇率进行计算
    const currentRate = parseFloat(exchangeRate.value)
    
    if (currentRate > 0) {
      if (exchangeDirection.value === 'vgau-to-usdt') {
        // VGAU 兑换 USDT
        return (inputAmount * currentRate).toFixed(2)
      } else {
        // USDT 兑换 VGAU（输入VGAU数量，计算需要的USDT）
        return (inputAmount * currentRate).toFixed(2)
      }
    }
    
    return '0.00'
  }
})
```

## 功能说明

### 1. 钱包状态判断

- **钱包未连接**：使用 `accountData.currentGoldPricePerGram`（每克黄金价格）
- **钱包已连接**：使用 `exchangeRate.value`（实时汇率）

### 2. 计算逻辑

#### 钱包未连接时：
- **数据源**：`accountData.currentGoldPricePerGram`
- **计算方式**：`inputAmount * goldPricePerGram`
- **逻辑**：1 VGAU = 1克黄金，所以直接乘以每克价格

#### 钱包已连接时：
- **数据源**：`exchangeRate.value`
- **计算方式**：`inputAmount * currentRate`
- **逻辑**：使用合约计算的实时汇率

### 3. 兑换方向支持

两种状态都支持：
- **VGAU → USDT**：输入VGAU数量，计算能获得多少USDT
- **USDT → VGAU**：输入VGAU数量，计算需要多少USDT

## 技术实现

### 1. 响应式计算

使用Vue的 `computed` 属性，确保：
- 钱包连接状态变化时自动重新计算
- 输入数量变化时自动重新计算
- 黄金价格更新时自动重新计算

### 2. 数据依赖

#### 钱包未连接时依赖：
- `isWalletConnected.value`：钱包连接状态
- `accountData.currentGoldPricePerGram`：每克黄金价格
- `vgauAmount.value`：用户输入数量
- `exchangeDirection.value`：兑换方向

#### 钱包已连接时依赖：
- `isWalletConnected.value`：钱包连接状态
- `exchangeRate.value`：实时汇率
- `vgauAmount.value`：用户输入数量
- `exchangeDirection.value`：兑换方向

### 3. 错误处理

- 输入无效时返回 `'0.00'`
- 价格数据无效时返回 `'0.00'`
- 计算结果保留2位小数

## 用户体验

### 1. 即时反馈

- 用户输入VGAU数量时立即看到计算结果
- 基于当前钱包状态使用相应的价格数据
- 无需手动刷新或重新计算

### 2. 数据准确性

- 钱包未连接时使用每克黄金价格，更直观
- 钱包已连接时使用合约汇率，更精确
- 两种状态下的计算逻辑都清晰明确

### 3. 状态一致性

- 钱包连接状态变化时计算逻辑自动切换
- 保持UI显示的一致性
- 避免数据混乱或错误显示

## 示例场景

### 场景1：钱包未连接
- 每克黄金价格：107.35 USDT/g
- 用户输入：10 VGAU
- 计算结果：10 × 107.35 = 1073.50 USDT

### 场景2：钱包已连接
- 实时汇率：3323.55 USDT
- 用户输入：10 VGAU
- 计算结果：10 × 3323.55 = 33235.50 USDT

## 注意事项

1. **数据来源**：确保 `accountData.currentGoldPricePerGram` 已正确计算
2. **状态同步**：确保 `isWalletConnected.value` 状态正确
3. **精度处理**：计算结果保留2位小数
4. **性能考虑**：computed属性会自动缓存，避免重复计算

## 总结

通过这个修改，现在当钱包未连接时：

1. **使用每克黄金价格**：基于 `currentGoldPricePerGram` 进行计算
2. **逻辑清晰**：1 VGAU = 1克黄金，直接乘以每克价格
3. **状态区分**：钱包连接状态不同时使用不同的计算方式
4. **用户体验**：提供准确、即时的价格计算

这确保了用户在钱包未连接时也能看到基于每克黄金价格的准确计算结果，满足了用户的需求。