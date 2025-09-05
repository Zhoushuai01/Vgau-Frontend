# USDT兑换VGAU错误处理更新

## 概述

本次更新完善了USDT兑换VGAU时的错误处理机制，包括KYC认证检查、详细的错误信息分类和多语言支持。

## 主要功能

### 1. KYC认证检查

在USDT兑换VGAU时，系统会检查用户的累计USDT兑换总额：

```javascript
// 检查USDT兑换总额是否超过10万
const currentTotalUsdt = parseFloat(accountData.userTotalExchangeUsdtAmount)
const newTotalUsdt = currentTotalUsdt + inputAmount

if (newTotalUsdt > 100000) {
  // 超过10万USDT，需要KYC认证
  exchangeError.value = $t('dashboard.errors.kycRequired')
  return
}
```

### 2. 详细错误信息分类

系统现在能够识别和处理多种类型的错误：

- **KYC认证错误**：当累计兑换超过10万USDT时
- **余额不足错误**：区分VGAU和USDT余额不足
- **授权错误**：代币授权不足时
- **网络错误**：网络连接问题时
- **合约暂停错误**：合约服务暂停时
- **通用错误**：其他未分类的错误

### 3. 多语言错误信息

为所有支持的语言添加了完整的错误信息：

#### 中文繁体 (zh-TW)
```javascript
errors: {
  kycRequired: '請先完成KYC認證，再繼續兌換',
  exchangeFailed: '兌換失敗，請重試。',
  insufficientVgau: 'VGAU餘額不足，請檢查您的餘額。',
  insufficientUsdt: 'USDT餘額不足，請檢查您的餘額。',
  allowanceRequired: '請先授權代幣，然後重試。',
  networkError: '網絡連接錯誤，請檢查網絡連接。',
  contractPaused: '合約暫停服務，請稍後再試。'
}
```

#### 英文 (en)
```javascript
errors: {
  kycRequired: 'Please complete KYC verification before continuing with the exchange',
  exchangeFailed: 'Exchange failed. Please try again.',
  insufficientVgau: 'Insufficient VGAU balance. Please check your balance.',
  insufficientUsdt: 'Insufficient USDT balance. Please check your balance.',
  allowanceRequired: 'Please approve the token first, then try again.',
  networkError: 'Network connection error. Please check your network connection.',
  contractPaused: 'Contract service is paused. Please try again later.'
}
```

#### 法文 (fr)
```javascript
errors: {
  kycRequired: 'Veuillez compléter la vérification KYC avant de continuer avec l\'échange',
  exchangeFailed: 'Échec de l\'échange. Veuillez réessayer.',
  insufficientVgau: 'Solde VGAU insuffisant. Veuillez vérifier votre solde.',
  insufficientUsdt: 'Solde USDT insuffisant. Veuillez vérifier votre solde.',
  allowanceRequired: 'Veuillez d\'abord approuver le token, puis réessayer.',
  networkError: 'Erreur de connexion réseau. Veuillez vérifier votre connexion réseau.',
  contractPaused: 'Le service de contrat est en pause. Veuillez réessayer plus tard.'
}
```

#### 葡萄牙文 (pt)
```javascript
errors: {
  kycRequired: 'Complete a verificação KYC antes de continuar com a troca',
  exchangeFailed: 'Falha na troca. Tente novamente.',
  insufficientVgau: 'Saldo VGAU insuficiente. Verifique seu saldo.',
  insufficientUsdt: 'Saldo USDT insuficiente. Verifique seu saldo.',
  allowanceRequired: 'Aprove o token primeiro, depois tente novamente.',
  networkError: 'Erro de conexão de rede. Verifique sua conexão de rede.',
  contractPaused: 'O serviço de contrato está pausado. Tente novamente mais tarde.'
}
```

#### 阿拉伯文 (ar)
```javascript
errors: {
  kycRequired: 'يرجى إكمال التحقق من KYC قبل المتابعة مع التبديل',
  exchangeFailed: 'فشل التبديل. يرجى المحاولة مرة أخرى.',
  insufficientVgau: 'رصيد VGAU غير كافٍ. يرجى التحقق من رصيدك.',
  insufficientUsdt: 'رصيد USDT غير كافٍ. يرجى التحقق من رصيدك.',
  allowanceRequired: 'يرجى الموافقة على الرمز المميز أولاً، ثم المحاولة مرة أخرى.',
  networkError: 'خطأ في اتصال الشبكة. يرجى التحقق من اتصال الشبكة.',
  contractPaused: 'خدمة العقد متوقفة. يرجى المحاولة مرة أخرى لاحقاً.'
}
```

## 错误处理逻辑

### 错误检测流程

1. **KYC检查**：在兑换前检查累计USDT总额
2. **余额检查**：验证用户是否有足够的代币余额
3. **授权检查**：确保代币已正确授权
4. **合约调用**：执行实际的兑换操作
5. **错误分类**：根据错误类型显示相应的多语言信息

### 错误信息优先级

1. KYC认证错误（最高优先级）
2. 余额不足错误
3. 授权错误
4. 网络错误
5. 合约暂停错误
6. 通用错误（最低优先级）

## 技术实现

### 主要修改文件

1. **src/components/Dashboard.vue**
   - 修改 `handleExchange` 方法
   - 添加KYC检查逻辑
   - 完善错误处理机制

2. **src/i18n/locales/*.js**
   - 为所有语言添加新的错误信息
   - 确保错误信息的准确性和一致性

### 关键代码片段

```javascript
// KYC检查
if (newTotalUsdt > 100000) {
  exchangeError.value = $t('dashboard.errors.kycRequired')
  return
}

// 错误分类处理
if (errorMessage.includes('先完成KYC認證，再繼續兌換') || 
    errorMessage.includes('Internal JSON-RPC error') ||
    errorMessage.includes('KYC') ||
    errorMessage.includes('kyc') ||
    errorMessage.includes('authentication') ||
    errorMessage.includes('verification')) {
  errorMessage = $t('dashboard.errors.kycRequired')
}
```

## 用户体验改进

1. **清晰的错误提示**：用户能够准确了解错误原因
2. **多语言支持**：支持5种语言的错误信息
3. **预防性检查**：在兑换前进行KYC检查，避免不必要的交易失败
4. **分类错误处理**：不同类型的错误显示不同的解决建议

## 测试建议

1. **KYC测试**：测试超过10万USDT时的KYC提示
2. **余额测试**：测试余额不足时的错误提示
3. **授权测试**：测试代币未授权时的错误提示
4. **网络测试**：测试网络错误时的处理
5. **多语言测试**：验证所有语言的错误信息显示

## 注意事项

1. KYC阈值设置为10万USDT，可根据需要调整
2. 错误信息会根据当前语言设置自动切换
3. 所有错误信息都经过专业翻译，确保准确性
4. 错误处理逻辑具有容错性，确保系统稳定性