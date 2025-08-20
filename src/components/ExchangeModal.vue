<template>
  <div v-if="isVisible" class="exchange-modal-overlay" @click="handleOverlayClick">
    <div class="exchange-modal" @click.stop>
      <div class="modal-header">
        <h3 class="modal-title">Exchange Tokens</h3>
        <button class="close-button" @click="$emit('close')">
          <span>&times;</span>
        </button>
      </div>
      
      <div class="modal-content">
        <!-- 兑换方向选择 -->
        <div class="exchange-direction">
          <button 
            class="direction-button" 
            :class="{ active: exchangeDirection === 'usdt-to-vgau' }"
            @click="exchangeDirection = 'usdt-to-vgau'"
          >
            USDT → VGAU
          </button>
          <button 
            class="direction-button" 
            :class="{ active: exchangeDirection === 'vgau-to-usdt' }"
            @click="exchangeDirection = 'vgau-to-usdt'"
          >
            VGAU → USDT
          </button>
        </div>
        
        <!-- 兑换表单 -->
        <div class="exchange-form">
          <div class="input-group">
            <label class="input-label">
              {{ exchangeDirection === 'usdt-to-vgau' ? 'USDT Amount' : 'VGAU Amount' }}
            </label>
            <div class="input-wrapper">
              <input 
                type="number" 
                v-model="amount" 
                class="amount-input"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
              <span class="token-symbol">
                {{ exchangeDirection === 'usdt-to-vgau' ? 'USDT' : 'VGAU' }}
              </span>
            </div>
            <div class="balance-info">
              Balance: {{ exchangeDirection === 'usdt-to-vgau' ? accountData.usdtBalance : accountData.vgauBalance }}
            </div>
          </div>
          
          <div class="exchange-rate">
            <div class="rate-info">
              <span>Exchange Rate:</span>
              <span class="rate-value">
                {{ exchangeDirection === 'usdt-to-vgau' ? '1 USDT' : '1 VGAU' }} = 
                {{ exchangeDirection === 'usdt-to-vgau' ? 
                  `${usdtToVgauRate || (1 / parseFloat(accountData.currentGoldPrice || 1)).toFixed(4)} VGAU` : 
                  `${vgauToUsdtRate || accountData.currentGoldPrice || '0.00'} USDT` 
                }}
              </span>
            </div>
            <div class="rate-debug" style="font-size: 12px; color: #666; margin-top: 4px;">
              Debug: Gold Price: {{ accountData.currentGoldPrice }}, VGAU Rate: {{ vgauToUsdtRate }}, USDT Rate: {{ usdtToVgauRate }}
            </div>
          </div>
          
          <div class="output-preview">
            <div class="preview-label">You will receive:</div>
            <div class="preview-amount">
              {{ calculatedOutput }} {{ exchangeDirection === 'usdt-to-vgau' ? 'VGAU' : 'USDT' }}
            </div>
          </div>
        </div>
        
        <!-- 错误信息 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        
        <!-- 操作按钮 -->
        <div class="modal-actions">
          <button class="action-button cancel-button" @click="$emit('close')">
            Cancel
          </button>
          <button 
            class="action-button confirm-button" 
            @click="handleExchange"
            :disabled="!canExchange || isLoading"
          >
            <span v-if="isLoading">Processing...</span>
            <span v-else>Exchange</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import contractService from '../services/contractService.js'
import BigIntUtils from '../utils/bigIntUtils.js'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  accountData: {
    type: Object,
    default: () => ({
      vgauBalance: '0.00',
      usdtBalance: '0.00',
      currentGoldPrice: '0.00'
    })
  }
})

const emit = defineEmits(['close', 'exchange-success'])

// 响应式数据
const exchangeDirection = ref('usdt-to-vgau')
const amount = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const vgauToUsdtRate = ref('0.00') // 1 VGAU 兑换 USDT 的汇率
const usdtToVgauRate = ref('0.00') // 1 USDT 兑换 VGAU 的汇率

// 计算属性
const calculatedOutput = computed(() => {
  if (!amount.value || parseFloat(amount.value) <= 0) return '0.00'
  
  const inputAmount = parseFloat(amount.value)
  
  if (exchangeDirection.value === 'usdt-to-vgau') {
    // 使用从合约获取的汇率（这是 1 USDT 兑换的 VGAU 数量）
    const rate = parseFloat(usdtToVgauRate.value)
    if (rate > 0) {
      return (inputAmount * rate).toFixed(4)
    } else {
      // 如果合约汇率未获取到，使用默认计算
      const goldPrice = parseFloat(props.accountData.currentGoldPrice)
      return (inputAmount / goldPrice).toFixed(4)
    }
  } else {
    // 使用从合约获取的汇率（这是 1 VGAU 兑换的 USDT 数量）
    const rate = parseFloat(vgauToUsdtRate.value)
    if (rate > 0) {
      return (inputAmount * rate).toFixed(4)
    } else {
      // 如果合约汇率未获取到，使用默认计算
      const goldPrice = parseFloat(props.accountData.currentGoldPrice)
      return (inputAmount * goldPrice).toFixed(4)
    }
  }
})

const canExchange = computed(() => {
  if (!amount.value || parseFloat(amount.value) <= 0) return false
  
  const inputAmount = parseFloat(amount.value)
  const balance = exchangeDirection.value === 'usdt-to-vgau' 
    ? parseFloat(props.accountData.usdtBalance) 
    : parseFloat(props.accountData.vgauBalance)
  
  return inputAmount <= balance
})

// 监听器
watch(amount, () => {
  errorMessage.value = ''
})

// 监听兑换方向变化
watch(exchangeDirection, async (newDirection) => {
  console.log('🔄 兑换方向变化:', newDirection)
  if (newDirection === 'vgau-to-usdt') {
    await updateVgauToUsdtRate()
  } else if (newDirection === 'usdt-to-vgau') {
    await updateUsdtToVgauRate()
  }
})

// 监听模态框显示状态
watch(() => props.isVisible, async (isVisible) => {
  if (isVisible) {
    console.log('🔄 模态框显示，初始化汇率...')
    // 初始化汇率
    if (exchangeDirection.value === 'vgau-to-usdt') {
      await updateVgauToUsdtRate()
    } else if (exchangeDirection.value === 'usdt-to-vgau') {
      await updateUsdtToVgauRate()
    }
    // 清空输入和错误信息
    amount.value = ''
    errorMessage.value = ''
  }
})

// 监听账户数据变化
watch(() => props.accountData.currentGoldPrice, async (newGoldPrice) => {
  if (newGoldPrice && newGoldPrice !== '0.00') {
    console.log('🔄 金价更新:', newGoldPrice)
    if (exchangeDirection.value === 'vgau-to-usdt') {
      await updateVgauToUsdtRate()
    }
  }
})

// 获取 1 VGAU 兑换 USDT 的准确价格
const updateVgauToUsdtRate = async () => {
  try {
    console.log('🔄 更新 VGAU 到 USDT 汇率...')
    
    // 确保合约服务已初始化
    if (!contractService.isInitialized) {
      await contractService.initialize()
    }
    
    // 直接从合约获取当前金价
    console.log('🔍 从合约获取当前金价...')
    const goldPriceData = await contractService.getLatestGoldPrice()
    const goldPrice = parseFloat(goldPriceData.price)
    
    console.log('🔍 合约返回的金价:', goldPrice)
    
    if (!goldPrice || goldPrice <= 0) {
      console.log('⚠️ 合约金价无效，使用默认金价 3339.35')
      vgauToUsdtRate.value = '3339.35'
      return
    }
    
    // 调用合约获取 1 VGAU 兑换 USDT 的价格
    console.log('🔍 调用合约获取 1 VGAU 兑换 USDT 的价格...')
    const usdtAmount = await contractService.getRequiredUSDTByVGAU(1, goldPrice)
    console.log('🔍 合约返回的 USDT 数量:', usdtAmount)
    
    // 检查合约返回的值是否有效
    const usdtAmountNum = parseFloat(usdtAmount)
    if (usdtAmountNum > 0) {
      vgauToUsdtRate.value = usdtAmount
      console.log('✅ 1 VGAU =', usdtAmount, 'USDT (来自合约调用)')
    } else {
      // 如果合约返回无效值，使用金价作为汇率
      vgauToUsdtRate.value = goldPrice.toFixed(2)
      console.log('⚠️ 合约返回无效值，使用金价作为汇率: 1 VGAU =', goldPrice, 'USDT')
    }
  } catch (error) {
    console.error('❌ 获取 VGAU 兑换 USDT 汇率失败:', error)
    // 如果合约调用失败，使用默认计算
    const goldPrice = parseFloat(props.accountData.currentGoldPrice)
    if (goldPrice > 0) {
      vgauToUsdtRate.value = goldPrice.toFixed(2)
      console.log('⚠️ 使用默认计算: 1 VGAU =', goldPrice, 'USDT')
    } else {
      vgauToUsdtRate.value = '3339.35' // 默认金价
      console.log('⚠️ 使用默认金价: 1 VGAU = 3339.35 USDT')
    }
  }
}

// 获取 1 USDT 兑换 VGAU 的准确价格
const updateUsdtToVgauRate = async () => {
  try {
    console.log('🔄 更新 USDT 到 VGAU 汇率...')
    
    // 确保合约服务已初始化
    if (!contractService.isInitialized) {
      await contractService.initialize()
    }
    
    // 直接从合约获取当前金价
    console.log('🔍 从合约获取当前金价...')
    const goldPriceData = await contractService.getLatestGoldPrice()
    const goldPrice = parseFloat(goldPriceData.price)
    
    console.log('🔍 合约返回的金价:', goldPrice)
    
    if (!goldPrice || goldPrice <= 0) {
      console.log('⚠️ 合约金价无效，使用默认金价 3339.35')
      usdtToVgauRate.value = (1 / 3339.35).toFixed(6)
      return
    }
    
    // 通过getRequiredUSDTByVGAU反推汇率
    // 先获取1 VGAU需要多少USDT，然后计算1 USDT能换多少VGAU
    console.log('🔍 调用合约获取 1 VGAU 需要的 USDT 数量...')
    const usdtRequired = await contractService.getRequiredUSDTByVGAU(1, goldPrice)
    console.log('🔍 合约返回1 VGAU需要的USDT数量:', usdtRequired)
    
    // 检查合约返回的值是否有效
    const usdtRequiredNum = parseFloat(usdtRequired)
    if (usdtRequiredNum > 0) {
      // 1 USDT = (1 / usdtRequired) VGAU
      const usdtToVgauRateNum = 1 / usdtRequiredNum
      usdtToVgauRate.value = usdtToVgauRateNum.toFixed(6)
      console.log('✅ 1 USDT =', usdtToVgauRate.value, 'VGAU (通过getRequiredUSDTByVGAU计算)')
    } else {
      // 如果合约返回无效值，使用金价计算
      usdtToVgauRate.value = (1 / goldPrice).toFixed(6)
      console.log('⚠️ 合约返回无效值，使用金价计算: 1 USDT =', (1 / goldPrice).toFixed(6), 'VGAU')
    }
  } catch (error) {
    console.error('❌ 获取 USDT 兑换 VGAU 汇率失败:', error)
    // 如果合约调用失败，使用默认计算
    const goldPrice = parseFloat(props.accountData.currentGoldPrice)
    if (goldPrice > 0) {
      usdtToVgauRate.value = (1 / goldPrice).toFixed(6)
      console.log('⚠️ 使用默认计算: 1 USDT =', (1 / goldPrice).toFixed(6), 'VGAU')
    } else {
      usdtToVgauRate.value = (1 / 3339.35).toFixed(6) // 默认汇率
      console.log('⚠️ 使用默认汇率: 1 USDT =', (1 / 3339.35).toFixed(6), 'VGAU')
    }
  }
}

// 安全处理BigInt转换（使用BigIntUtils的方法）
const safeBigIntToString = (value) => {
  // 使用BigIntUtils的安全转换方法
  return BigIntUtils.safeToString(value)
}

// 方法
const handleOverlayClick = () => {
  emit('close')
}

const handleExchange = async () => {
  try {
    if (!canExchange.value) return
    
    isLoading.value = true
    errorMessage.value = ''
    
    const inputAmount = parseFloat(amount.value)
    
    // 确保合约服务已初始化
    if (!contractService.isInitialized) {
      await contractService.initialize()
    }
    
         if (exchangeDirection.value === 'usdt-to-vgau') {
       // 检查USDT授权
       const allowance = await contractService.getUSDTAllowance(
         contractService.currentAccount,
         contractService.vgauExchangeContract._address
       )
       
       const allowanceStr = safeBigIntToString(allowance)
       if (parseFloat(allowanceStr) < inputAmount) {
         // 需要授权
         await contractService.approveUSDT(
           contractService.vgauExchangeContract._address,
           inputAmount.toString()
         )
       }
       
       // 执行兑换 - 使用正确的函数名和参数
       const result = await contractService.exchangeUsdtToExactVgau(calculatedOutput.value.toString())
       console.log('USDT to VGAU exchange successful:', result)
       
     } else {
       // 检查VGAU授权
       const allowance = await contractService.getVGAUAllowance(
         contractService.currentAccount,
         contractService.vgauExchangeContract._address
       )
       
       const allowanceStr = safeBigIntToString(allowance)
       if (parseFloat(allowanceStr) < inputAmount) {
         // 需要授权
         await contractService.approveVGAU(
           contractService.vgauExchangeContract._address,
           inputAmount.toString()
         )
       }
       
       // 执行兑换 - 使用正确的函数名
       const result = await contractService.exchangeVgauToUsdt(inputAmount.toString())
       console.log('VGAU to USDT exchange successful:', result)
     }
    
    // 触发成功事件
    emit('exchange-success', {
      direction: exchangeDirection.value,
      amount: inputAmount,
      output: calculatedOutput.value
    })
    
    // 关闭模态框
    emit('close')
    
  } catch (error) {
    console.error('Exchange failed:', error)
    errorMessage.value = error.message || 'Exchange failed. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.exchange-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.exchange-modal {
  background: #1a1a1a;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid #333;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #333;
}

.modal-title {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  color: #999;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-button:hover {
  color: #fff;
}

.modal-content {
  padding: 24px;
}

.exchange-direction {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.direction-button {
  flex: 1;
  padding: 12px 16px;
  background: #333;
  border: 1px solid #555;
  border-radius: 8px;
  color: #ccc;
  cursor: pointer;
  transition: all 0.3s ease;
}

.direction-button.active {
  background: linear-gradient(90deg, #FFD700 0%, #FFA500 100%);
  border-color: #FFD700;
  color: #000;
}

.direction-button:hover:not(.active) {
  background: #444;
  border-color: #666;
}

.exchange-form {
  margin-bottom: 24px;
}

.input-group {
  margin-bottom: 20px;
}

.input-label {
  display: block;
  color: #ccc;
  font-size: 14px;
  margin-bottom: 8px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  background: #2a2a2a;
  border: 1px solid #444;
  border-radius: 8px;
  padding: 12px 16px;
}

.amount-input {
  flex: 1;
  background: none;
  border: none;
  color: #fff;
  font-size: 16px;
  outline: none;
}

.amount-input::placeholder {
  color: #666;
}

.token-symbol {
  color: #999;
  font-size: 14px;
  margin-left: 12px;
}

.balance-info {
  color: #999;
  font-size: 12px;
  margin-top: 8px;
}

.exchange-rate {
  background: #2a2a2a;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.rate-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ccc;
  font-size: 14px;
}

.rate-value {
  color: #FFD700;
  font-weight: 600;
}

.output-preview {
  background: linear-gradient(90deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 165, 0, 0.1) 100%);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.preview-label {
  color: #ccc;
  font-size: 14px;
  margin-bottom: 8px;
}

.preview-amount {
  color: #FFD700;
  font-size: 18px;
  font-weight: 600;
}

.error-message {
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px;
  color: #ff6b6b;
  font-size: 14px;
  margin-bottom: 20px;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.action-button {
  flex: 1;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-button {
  background: #444;
  color: #ccc;
}

.cancel-button:hover {
  background: #555;
  color: #fff;
}

.confirm-button {
  background: linear-gradient(90deg, #FFD700 0%, #FFA500 100%);
  color: #000;
}

.confirm-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
}

.confirm-button:disabled {
  background: #666;
  color: #999;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
</style> 