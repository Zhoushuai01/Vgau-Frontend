# BigInt 处理工具

这个工具集用于安全地处理区块链中的大数值转换，解决 "Cannot mix BigInt and other types" 错误。

## 问题描述

在区块链开发中，经常会遇到以下问题：

1. **BigInt 混合类型错误**: JavaScript 不允许 BigInt 与其他数值类型直接运算
2. **科学计数法显示**: 大数值会显示为 `3.33935e+21` 这样的格式，不够直观
3. **精度丢失**: 处理大数值时容易出现精度丢失问题
4. **类型转换错误**: 在不同数值类型之间转换时出现错误

## 解决方案

我们提供了 `BigIntUtils` 工具类来处理这些问题：

### 主要功能

1. **安全转换**: 将 BigInt 转换为可读的数字字符串
2. **科学计数法处理**: 将科学计数法转换为普通数字字符串
3. **精度控制**: 支持不同精度的数值格式化
4. **错误处理**: 安全的错误处理机制
5. **类型检查**: 检查值是否为 BigInt 或大数字

## 使用方法

### 1. 导入工具类

```javascript
import BigIntUtils from '../utils/bigIntUtils.js'
```

### 2. 处理 USDT 余额（18位小数）

```javascript
// 原始 BigInt 值
const usdtBalance = '1234567890123456789000000000000000000'

// 转换为可读格式
const readable = BigIntUtils.formatBigIntToReadable(usdtBalance, 18, 2)
console.log(readable) // "1234.57"

// 添加千位分隔符
const formatted = BigIntUtils.formatLargeNumber(readable, 2)
console.log(formatted) // "1,234.57"
```

### 3. 处理 VGAU 余额（0位小数）

```javascript
// 原始 BigInt 值
const vgauBalance = '1234567890123456789'

// 转换为整数格式
const integer = BigIntUtils.formatBigIntToInteger(vgauBalance)
console.log(integer) // "1234567890123456789"

// 添加千位分隔符
const formatted = BigIntUtils.formatLargeNumber(integer, 0)
console.log(formatted) // "1,234,567,890,123,456,789"
```

### 4. 处理科学计数法

```javascript
// 科学计数法数值
const scientificValue = '3.33935e+21'

// 转换为普通数字字符串
const normal = BigIntUtils.formatScientificNotation(scientificValue)
console.log(normal) // "3339350000000000000000"

// 转换为可读格式
const readable = BigIntUtils.formatBigIntToReadable(normal, 18, 2)
console.log(readable) // "3339.35"
```

### 5. 安全运算

```javascript
// 安全的 BigInt 运算
const result = BigIntUtils.safeBigIntOperation(() => {
  return BigInt('1234567890123456789') + BigInt('9876543210987654321')
}, '0')

console.log(result) // "11111111101111111110"
```

### 6. 类型检查

```javascript
// 检查是否为 BigInt 或大数字
const values = [
  BigInt('1234567890123456789'),
  '1234567890123456789',
  123456789
]

values.forEach(value => {
  const isLarge = BigIntUtils.isBigIntOrLargeNumber(value)
  console.log(`${value}: ${isLarge ? '是大数字' : '不是大数字'}`)
})
```

## API 参考

### `formatBigIntToReadable(bigIntValue, decimals = 18, precision = 2)`

将 BigInt 转换为可读的数字字符串。

**参数:**
- `bigIntValue`: BigInt、字符串或数字值
- `decimals`: 小数位数，默认18
- `precision`: 显示精度，默认2

**返回:** 格式化后的字符串

### `formatBigIntToInteger(bigIntValue)`

将 BigInt 转换为整数（适用于 VGAU 等精度为0的代币）。

**参数:**
- `bigIntValue`: BigInt、字符串或数字值

**返回:** 整数字符串

### `formatScientificNotation(value)`

将科学计数法转换为普通数字字符串。

**参数:**
- `value`: 科学计数法数值

**返回:** 普通数字字符串

### `formatLargeNumber(value, decimals = 2)`

格式化大数字为可读格式（添加千位分隔符）。

**参数:**
- `value`: 要格式化的值
- `decimals`: 小数位数

**返回:** 格式化后的字符串

### `safeBigIntOperation(operation, defaultValue = '0')`

安全地处理 BigInt 运算。

**参数:**
- `operation`: 要执行的运算函数
- `defaultValue`: 默认值

**返回:** 运算结果字符串

### `isBigIntOrLargeNumber(value)`

检查值是否为 BigInt 或大数字字符串。

**参数:**
- `value`: 要检查的值

**返回:** 布尔值

### `toFixedString(value, precision = 2)`

将数值转换为指定精度的字符串。

**参数:**
- `value`: 要转换的值
- `precision`: 精度

**返回:** 转换后的字符串

## 在项目中的使用

### 在 ContractService 中使用

```javascript
import BigIntUtils from '../utils/bigIntUtils.js'

// 获取 USDT 余额
async getUSDTBalance(address = null) {
  try {
    const balance = await this.usdtContract.methods.balanceOf(targetAddress).call()
    return BigIntUtils.formatBigIntToReadable(balance, 18, 2)
  } catch (error) {
    return '0'
  }
}

// 获取 VGAU 余额
async getVGAUBalance(address = null) {
  try {
    const balance = await this.vgauTokenContract.methods.balanceOf(targetAddress).call()
    return BigIntUtils.formatBigIntToInteger(balance)
  } catch (error) {
    return '0'
  }
}
```

### 在组件中使用

```javascript
import BigIntUtils from '../utils/bigIntUtils.js'

// 在模板中显示格式化后的数值
const formattedBalance = computed(() => {
  return BigIntUtils.formatLargeNumber(accountData.usdtBalance, 2)
})
```

## 示例

运行示例代码：

```javascript
import { runAllExamples } from './bigIntExamples.js'

// 运行所有示例
runAllExamples()
```

## 注意事项

1. **精度设置**: 根据代币的精度设置正确的 `decimals` 参数
   - USDT: 18位小数
   - VGAU: 0位小数
   - 金价: 8位小数

2. **兑换比例**: 正确的兑换比例是 1 VGAU = 3339.35 USDT
   - USDT → VGAU: 输入 USDT 数量 ÷ 金价 = 获得 VGAU 数量
   - VGAU → USDT: 输入 VGAU 数量 × 金价 = 获得 USDT 数量

3. **错误处理**: 所有方法都包含错误处理，失败时返回默认值

4. **性能考虑**: 对于频繁调用的场景，建议缓存转换结果

5. **类型安全**: 确保传入的值类型正确，避免运行时错误

## 更新日志

- **v1.0.0**: 初始版本，支持基本的 BigInt 转换功能
- **v1.1.0**: 添加科学计数法处理和千位分隔符功能
- **v1.2.0**: 添加安全运算和类型检查功能 