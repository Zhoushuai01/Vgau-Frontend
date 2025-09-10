


<template>
  <Teleport to="body">

    
    <Transition name="modal">
      <div v-if="props.visible || forceShow" class="modal-overlay" @click="handleOverlayClick">
        

        <div class="modal-container" @click.stop>
          <!-- 背景装饰 -->
          <div class="background-decoration"></div>
          
          <!-- 模态框内容 -->
          <div class="modal-content">
            <!-- 头部 -->
            <div class="modal-header">
              <button v-if="currentStep !== 'select'" @click="goBack" class="back-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button v-if="currentStep === 'select'" @click="handleClose" class="back-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <h2 class="modal-title">{{ computedTitle }}</h2>
              
              <!-- 2FA进度信息 -->
              <div class="progress-info">
                <span class="progress-text">
                  {{ $t('twofa.progress', { required: props.requiredCount, remaining: props.remainingCount }) }}
                </span>
                <div v-if="props.verifiedMethods.length > 0" class="verified-methods">
                  {{ $t('twofa.status.completed') }}: {{ getVerifiedMethodsText() }}
                </div>
              </div>
            </div>

            <!-- 选择验证方法页面 -->
            <div v-if="currentStep === 'select'" class="step-content">
              
              <div class="verification-options">
                <!-- 如果没有可用方法，强制显示邮箱验证选项 -->
                <button v-if="allowEmail || props.verifiedMethods.includes('EMAIL_VERIFY_CODE') || availableMethods.length === 0" 
                        @click="selectEmailVerification" 
                        class="option-btn"
                        :class="{ 'verified': props.verifiedMethods.includes('EMAIL_VERIFY_CODE') }"
                        :disabled="props.verifiedMethods.includes('EMAIL_VERIFY_CODE')">
                  <div class="option-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <polyline points="22,6 12,13 2,6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div class="option-content">
                    <span class="option-title">{{ $t('twofa.option.email') }}</span>
                    <span v-if="props.verifiedMethods.includes('EMAIL_VERIFY_CODE')" class="option-status verified">{{ $t('twofa.status.verified') }}</span>
                  </div>
                </button>
                
                <button v-if="allowTotp || props.verifiedMethods.includes('TOTP_CODE')" 
                        @click="selectTOTPVerification" 
                        class="option-btn"
                        :class="{ 'verified': props.verifiedMethods.includes('TOTP_CODE') }"
                        :disabled="props.verifiedMethods.includes('TOTP_CODE')">
                  <div class="option-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" stroke="white" stroke-width="2"/>
                      <path d="M12 6V12L16 14" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div class="option-content">
                    <span class="option-title">{{ $t('twofa.option.totp') }}</span>
                    <span v-if="props.verifiedMethods.includes('TOTP_CODE')" class="option-status verified">{{ $t('twofa.status.verified') }}</span>
                    <span v-else-if="totpEnabled" class="option-status enabled">{{ $t('twofa.status.totpEnabled') }}</span>
                    <span v-else class="option-status disabled">{{ $t('twofa.status.totpDisabled') }}</span>
                  </div>
                </button>
                
              </div>
              
              <!-- 如果没有可用方法，显示错误信息 -->
              <div v-if="availableMethods.length === 0 && !allowEmail && !allowTotp" class="error-message">
                <p>❌ 没有可用的验证方法</p>
                <p>请联系管理员或尝试重新登录</p>
                <button @click="handleClose" class="action-btn">关闭</button>
              </div>
            </div>

            <!-- 邮箱验证页面 -->
            <div v-if="currentStep === 'email'" class="step-content">
              <div class="verification-form">
                <div class="form-group">
                  <label class="form-label">{{ $t('twofa.email.label') }}</label>
                  <div class="input-group">
                    <input 
                      v-model="emailCode"
                      type="text"
                      :placeholder="$t('twofa.email.placeholder')"
                      class="form-input"
                      maxlength="6"
                    />
                    <button @click="sendEmailCode" class="send-code-btn" :disabled="emailCodeSent" :class="{ 'sent': emailCodeSent }">
                      <span v-if="loading && !emailCodeSent" class="loading-spinner"></span>
                      <template v-if="emailCodeSent">
                        {{ countdownSeconds > 0 ? $t('twofa.email.countdown', { s: countdownSeconds }) : $t('twofa.email.get') }}
                      </template>
                      <template v-else>
                        {{ $t('twofa.email.get') }}
                      </template>
                    </button>
                  </div>
                </div>
                
                <div class="support-link">
                  <a href="#" @click.prevent="contactSupport">{{ $t('twofa.support.cantVerify') }}</a>
                </div>
              </div>
            </div>

            <!-- TOTP验证页面 -->
            <div v-if="currentStep === 'totp'" class="step-content">
              <div class="verification-form">
                <div class="form-group">
                  <label class="form-label">{{ $t('twofa.totp.label') }}</label>
                  <div class="input-group">
                    <input 
                      v-model="totpCode"
                      type="text"
                      :placeholder="$t('twofa.totp.placeholder')"
                      class="form-input"
                      maxlength="6"
                    />
                  </div>
                </div>
                
                <div class="support-link">
                  <a href="#" @click.prevent="contactSupport">{{ $t('twofa.support.cantVerify') }}</a>
                </div>
              </div>
            </div>

            <!-- 底部操作按钮 -->
            <div class="modal-footer">
              
              <button v-if="currentStep === 'email' || currentStep === 'totp'" @click="handleDone" class="action-btn">
                <span v-if="loading" class="loading-spinner"></span>
                {{ $t('twofa.btn.confirm') }}
              </button>
              
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import authService from '../services/authService'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  // 允许的验证方式列表，可选值: 'EMAIL_VERIFY_CODE', 'TOTP_CODE'
  availableMethods: {
    type: Array,
    default: () => []
  },
  // 需要通过的2FA认证数量
  requiredCount: {
    type: Number,
    default: 1
  },
  // 剩余需要通过的认证数量
  remainingCount: {
    type: Number,
    default: 1
  },
  // 已验证的方法列表
  verifiedMethods: {
    type: Array,
    default: () => []
  },
  // 是否强制使用指定方法（如果为true，则忽略TOTP状态检查）
  forceMethods: {
    type: Boolean,
    default: false
  },

})
const { t: $t } = useI18n()

// 标题多语言
const computedTitle = computed(() => {
  switch (currentStep.value) {
    case 'select':
      return $t('twofa.title.select')
    case 'email':
      return $t('twofa.title.email')
    case 'totp':
      return $t('twofa.title.totp')
    default:
      return $t('twofa.title.default')
  }
})




const emit = defineEmits(['close', 'verify-success', 'partial-success'])

// 状态管理
const currentStep = ref('select') // select, email, totp
const emailCode = ref('')
const totpCode = ref('')
const emailCodeSent = ref(false)
const countdownSeconds = ref(0)
let countdownTimer = null
const loading = ref(false)
const totpEnabled = ref(false) // TOTP是否已启用
const forceShow = ref(false) // 强制显示标志

// 监听props变化，更新可用方法
const availableMethods = computed(() => {
  console.log('🔄 更新可用方法:', props.availableMethods)
  return props.availableMethods || []
})

// 检查TOTP状态
const checkTotpStatus = async () => {
  try {
    // 检查用户是否已登录
    const token = localStorage.getItem('authToken')
    if (!token) {
      console.log('⚠️ 用户未登录，在登录场景下根据可用方法判断TOTP状态')
      // 在登录场景下，根据availableMethods判断TOTP是否可用
      const hasTotpInAvailableMethods = props.availableMethods.some(method => 
        typeof method === 'string' ? method.includes('TOTP') : method.method?.includes('TOTP')
      )
      totpEnabled.value = hasTotpInAvailableMethods
      console.log('🔍 登录场景TOTP状态:', { totpEnabled: totpEnabled.value, availableMethods: props.availableMethods })
      return
    }
    
    console.log('🔍 检查TOTP状态...')
    const response = await authService.checkTotpStatus()
    if (response && response.success && response.data) {
      totpEnabled.value = response.data.enabled === true
      console.log('🔍 TOTP状态:', totpEnabled.value)
    } else {
      totpEnabled.value = false
      console.log('🔍 TOTP未启用')
    }
  } catch (error) {
    console.error('❌ 检查TOTP状态失败:', error)
    totpEnabled.value = false
  }
}

// 监听visible属性变化
watch(() => props.visible, (newVisible) => {
  console.log('👁️ 2FA模态框可见性变化:', newVisible)
  if (newVisible) {
    console.log('🔐 2FA模态框显示，重置状态')
    console.log('🔐 当前props状态:', {
      visible: props.visible,
      availableMethods: props.availableMethods,
      requiredCount: props.requiredCount,
      remainingCount: props.remainingCount,
      verifiedMethods: props.verifiedMethods
    })
    
    // 强制显示
    forceShow.value = true
    
    // 重置状态
    currentStep.value = 'select'
    emailCode.value = ''
    totpCode.value = ''
    emailCodeSent.value = false
    loading.value = false
    
    // 根据登录状态选择合适的TOTP状态检查方法
    const token = localStorage.getItem('authToken')
    if (!token) {
      // 登录场景：直接从可用方法推断TOTP状态
      getTotpStatus()
    } else {
      // 已登录场景：检查服务端TOTP状态
      checkTotpStatus()
    }
  } else {
    forceShow.value = false
  }
}, { immediate: true })

// 监听availableMethods变化
watch(() => props.availableMethods, (newMethods) => {
  console.log('🔄 availableMethods变化:', newMethods)
}, { immediate: true })



// 计算属性
const canSubmit = computed(() => {
  if (currentStep.value === 'email') {
    return emailCode.value.length === 6
  }
  if (currentStep.value === 'totp') {
    return totpCode.value.length === 6
  }
  return false
})

// 获取标题
const getTitle = () => {
  switch (currentStep.value) {
    case 'select':
      return '选择验证方式'
    case 'email':
      return '2FA - 邮箱验证'
    case 'totp':
      return '2FA - TOTP验证'
    default:
      return '2FA验证'
  }
}

// 获取已验证方法的文本描述
const getVerifiedMethodsText = () => {
  const methodNames = {
    'EMAIL_VERIFY_CODE': '邮箱验证',
    'TOTP_CODE': 'TOTP验证'
  }
  
  return props.verifiedMethods.map(method => methodNames[method] || method).join('、')
}

// 获取按钮文本
const getButtonText = () => {
  // 检查是否在钱包绑定流程中
  const isWalletBindFlow = window.walletBindFlow === true
  
  if (isWalletBindFlow) {
    // 钱包绑定场景：根据当前步骤和剩余验证数量决定按钮文本
    if (props.remainingCount > 1) {
      // 还有多个验证需要完成
      return 'Next'
    } else if (props.remainingCount === 1) {
      // 最后一个验证
      return 'Complete'
    } else {
      // 所有验证完成
      return 'Done'
    }
  } else {
    // 登录场景：只要完成一种验证方式就可以成功
    return 'Verify'
  }
}

// 是否允许的方式
const allowEmail = computed(() => {
  // 检查邮箱验证是否在可用方法中，且未被验证过（支持多种格式）
  const hasEmailMethod = availableMethods.value.some(method => {
    const methodStr = typeof method === 'string' ? method : method.method
    return methodStr && (methodStr === 'EMAIL_VERIFY_CODE' || methodStr.includes('EMAIL'))
  })
  const isEmailVerified = props.verifiedMethods.includes('EMAIL_VERIFY_CODE')
  
  console.log('📧 邮箱验证状态:', { hasEmailMethod, isEmailVerified, verifiedMethods: props.verifiedMethods, availableMethods: availableMethods.value })
  
  return hasEmailMethod && !isEmailVerified
})

const allowTotp = computed(() => {
  // 检查TOTP验证是否在可用方法中，且未被验证过（支持多种格式）
  const hasTotpMethod = availableMethods.value.some(method => {
    const methodStr = typeof method === 'string' ? method : method.method
    return methodStr && (methodStr === 'TOTP_CODE' || methodStr.includes('TOTP'))
  })
  const isTotpVerified = props.verifiedMethods.includes('TOTP_CODE')
  
  console.log('🔐 TOTP验证状态:', { hasTotpMethod, isTotpVerified, verifiedMethods: props.verifiedMethods, availableMethods: availableMethods.value })
  
  return hasTotpMethod && !isTotpVerified
})

// 选择邮箱验证
const selectEmailVerification = () => {
  // 如果已经验证过，不允许重复选择
  if (props.verifiedMethods.includes('EMAIL_VERIFY_CODE')) {
    console.log('📧 邮箱验证已完成，不允许重复选择')
    return
  }
  
  // 清空所有验证码输入框
  emailCode.value = ''
  totpCode.value = ''
  emailCodeSent.value = false
  
  currentStep.value = 'email'
}

// 选择TOTP验证
const selectTOTPVerification = () => {
  // 如果已经验证过，不允许重复选择
  if (props.verifiedMethods.includes('TOTP_CODE')) {
    console.log('🔐 TOTP验证已完成，不允许重复选择')
    return
  }
  
  // 清空所有验证码输入框
  emailCode.value = ''
  totpCode.value = ''
  emailCodeSent.value = false
  
  currentStep.value = 'totp'
}

// 从可用方法推断TOTP状态
const getTotpStatus = () => {
  try {
    console.log('🔍 从可用方法推断TOTP状态...')
    
    // 根据可用方法列表判断TOTP是否可用（支持多种格式）
    const hasTotpMethod = props.availableMethods.some(method => {
      const methodStr = typeof method === 'string' ? method : method.method
      return methodStr && (methodStr === 'TOTP_CODE' || methodStr.includes('TOTP'))
    })
    totpEnabled.value = hasTotpMethod
    
    console.log('✅ TOTP状态推断完成:', { 
      enabled: totpEnabled.value, 
      availableMethods: props.availableMethods,
      hasTotpMethod
    })
  } catch (error) {
    console.error('❌ 推断TOTP状态失败:', error)
    totpEnabled.value = false
  }
}

// 初始化可用方法
const initializeAvailableMethods = () => {
  // 无论是否强制使用指定方法，都使用props中的方法
  availableMethods.value = [...props.availableMethods]
  
  // 判断TOTP状态：如果用户未登录（登录场景），使用可用方法推断；否则检查服务端状态
  const token = localStorage.getItem('authToken')
  if (!token) {
    // 登录场景：直接从可用方法推断TOTP状态
    getTotpStatus()
  } else {
    // 已登录场景：检查服务端TOTP状态
    checkTotpStatus()
  }
  
  console.log('📋 实际可用方法:', availableMethods.value)
  console.log('📋 当前步骤:', currentStep.value)
  console.log('📋 allowEmail:', allowEmail.value)
  console.log('📋 allowTotp:', allowTotp.value)
}

// 发送邮箱验证码
const sendEmailCode = async () => {
  if (emailCodeSent.value) return // 防止重复发送
  
  try {
    loading.value = true
    console.log('📧 开始发送邮箱验证码...')
    
    // 检查当前状态
    const isWalletBindFlow = window.walletBindFlow === true
    console.log('🔍 当前流程状态:', { isWalletBindFlow })
    
    let result
    
    if (isWalletBindFlow) {
      // 钱包绑定流程：直接使用ApiClient确保会话一致性
      console.log('📧 钱包绑定流程，使用ApiClient发送验证码')
      const { default: ApiClient } = await import('../utils/ApiClient')
      const response = await ApiClient.post('/api/auth/2fa/email/send-code')
      result = response.data
    } else {
      // 登录流程：使用authService
      console.log('📧 登录流程，使用authService发送验证码')
      result = await authService.sendEmailCode()
    }
    
    console.log('📧 发送验证码结果:', result)
    
    emailCodeSent.value = true
    console.log('✅ 验证码已发送到邮箱')
    
    // 启动300秒倒计时
    countdownSeconds.value = 300
    if (countdownTimer) clearInterval(countdownTimer)
    countdownTimer = setInterval(() => {
      if (countdownSeconds.value > 0) {
        countdownSeconds.value -= 1
      } else {
        clearInterval(countdownTimer)
        countdownTimer = null
        emailCodeSent.value = false
      }
    }, 1000)
  } catch (error) {
    console.error('❌ 发送验证码失败:', error)
    
    // 显示具体的错误信息
    let errorMessage = '发送验证码失败，请重试'
    
    if (error.message) {
      errorMessage = error.message
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    }
    
    // 如果是会话过期错误，提供更具体的提示
    if (error.message && error.message.includes('会话未绑定2FA会话或已过期')) {
      errorMessage = '2FA会话已过期，请重新开始钱包绑定流程'
    }
    
    alert(errorMessage)
  } finally {
    loading.value = false
  }
}

// 处理完成
const handleDone = async () => {
  if (!canSubmit.value) return
  
  try {
    loading.value = true
    console.log('🔐 开始2FA验证...')
    
    // 根据当前步骤确定验证方法和代码
    let method, code
    switch (currentStep.value) {
      case 'email':
        method = 'EMAIL_VERIFY_CODE'
        code = emailCode.value
        break
      case 'totp':
        method = 'TOTP_CODE'
        code = totpCode.value
        break
      default:
        throw new Error('未知的验证方式')
    }
    
    console.log('🔐 验证参数:', { method, code: '***' })
    
    // 检查是否在钱包绑定流程中
    const isWalletBindFlow = window.walletBindFlow === true
    
    let result
    
    // 使用通用的2FA验证接口
    console.log('🔐 使用通用2FA接口')
    result = await authService.verify2FA(method, code)
    
    console.log('🔐 验证结果:', result)

    // 检查验证结果
    // 由于API响应格式可能不包含remainingRequiredCount，我们需要手动计算
    const currentVerifiedMethods = [...props.verifiedMethods]
    if (!currentVerifiedMethods.includes(method)) {
      currentVerifiedMethods.push(method)
    }
    
    // 计算剩余需要验证的数量
    // 钱包绑定场景：使用props.requiredCount确保需要完成两种验证方式
    // 登录场景：使用availableMethods.length
    const totalRequiredMethods = isWalletBindFlow ? props.requiredCount : props.availableMethods.length
    const remainingRequiredCount = totalRequiredMethods - currentVerifiedMethods.length
    
    console.log('🔍 验证状态计算:', {
      currentVerifiedMethods,
      totalRequiredMethods,
      remainingRequiredCount,
      method
    })
    
    // 检查是否还需要更多验证
    if (remainingRequiredCount > 0) {
      // 部分完成，还需要更多验证
      console.log('🔄 2FA部分完成，需要更多验证，剩余:', remainingRequiredCount)
      console.log('🔄 已验证的方法:', currentVerifiedMethods)
      console.log('🔄 当前步骤:', currentStep.value)
      
      if (isWalletBindFlow) {
        // 钱包绑定场景：发送部分成功事件，让watch处理步骤切换
        console.log('🔄 钱包绑定场景：发送部分成功事件')
        
        // 更新父组件的状态
        emit('partial-success', { 
          method, 
          code, 
          result,
          verifiedMethods: currentVerifiedMethods,
          remainingRequiredCount: remainingRequiredCount
        })
        
        console.log('🔄 已发送partial-success事件，watch将自动处理步骤切换')
      } else {
        // 登录场景：只要完成一种验证方式就可以成功
        console.log('✅ 登录场景：完成一种验证方式，直接成功')
        
        // 直接触发成功事件，不需要完成所有验证
        emit('verify-success', { method, code, result })
        resetModal()
      }
    } else {
      // 2FA认证完全完成
      console.log('✅ 2FA验证完全完成')
      console.log('✅ remainingRequiredCount:', remainingRequiredCount)
      console.log('✅ verifiedMethods:', currentVerifiedMethods)
      
      if (isWalletBindFlow) {
        // 钱包绑定场景：2FA验证完成，触发成功事件让AccountSettings处理钱包绑定
        console.log('✅ 钱包绑定2FA验证完成，准备进行钱包绑定')
        emit('verify-success', { method, code, result })
        // 不调用resetModal()，让TopNavbar处理模态框关闭
      } else {
        // 登录场景：2FA验证完全完成
        console.log('✅ 2FA验证完全完成，准备跳转到Dashboard')
        emit('verify-success', { method, code, result })
        resetModal()
      }
    }
  } catch (error) {
    console.error('❌ 2FA验证失败:', error)
    
    // 显示具体的错误信息
    let errorMessage = '验证失败，请重试'
    
    if (error.message) {
      errorMessage = error.message
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    }
    
    alert(errorMessage)
  } finally {
    loading.value = false
  }
}

// 返回上一步
const goBack = () => {
  if (currentStep.value === 'email' || currentStep.value === 'totp') {
    // 清空所有验证码输入框
    emailCode.value = ''
    totpCode.value = ''
    emailCodeSent.value = false
    
    // 返回到选择验证方式页面
    currentStep.value = 'select'
  }
}

// 联系客服
const contactSupport = () => {
  // 这里可以打开客服聊天或跳转到客服页面
  console.log('联系客服')
}

// 处理遮罩点击
const handleOverlayClick = () => {
  emit('close')
}

// 处理关闭模态框
const handleClose = () => {
  emit('close')
}

// 重置模态框
const resetModal = () => {
  currentStep.value = 'select'
  emailCode.value = ''
  totpCode.value = ''
  emailCodeSent.value = false
  countdownSeconds.value = 0
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
  loading.value = false
}

// 当模态框打开时，始终显示选择界面
watch(
  () => props.visible,
  (isVisible) => {
    console.log('🔍 2FA模态框visible变化:', isVisible)
    console.log('🔍 当前可用方法:', props.availableMethods)
    
    if (isVisible) {
      console.log('🔐 模态框打开，开始初始化...')
      // 重置模态框状态
      resetModal()
      
      // 初始化可用方法
      initializeAvailableMethods()
      
      // 始终显示选择界面，让用户手动选择验证方式
      console.log('🔐 显示验证方式选择界面')
    } else {
      // 模态关闭时清理倒计时
      if (countdownTimer) {
        clearInterval(countdownTimer)
        countdownTimer = null
      }
      countdownSeconds.value = 0
      emailCodeSent.value = false
    }
  },
  { immediate: false }
)

// 监听可用方法的变化
watch(
  () => props.availableMethods,
  (newMethods) => {
    console.log('🔍 可用方法变化:', newMethods)
    if (props.visible) {
      initializeAvailableMethods()
    }
  },
  { immediate: false }
)

// 监听已验证方法的变化，自动进入下一个验证步骤
watch(
  () => props.verifiedMethods,
  (newVerifiedMethods, oldVerifiedMethods) => {
    console.log('🔍 已验证方法变化:', { newVerifiedMethods, oldVerifiedMethods })
    
    // 检查是否在钱包绑定流程中
    const isWalletBindFlow = window.walletBindFlow === true
    
    if (isWalletBindFlow && props.visible) {
      // 检查是否有新的验证方法被添加
      if (newVerifiedMethods.length > (oldVerifiedMethods?.length || 0)) {
        console.log('🔄 检测到新的验证方法完成，自动进入下一个验证步骤')
        
        // 根据已验证的方法决定下一步
        if (newVerifiedMethods.includes('EMAIL_VERIFY_CODE') && !newVerifiedMethods.includes('TOTP_CODE')) {
          // 邮箱验证完成，进入TOTP验证
          console.log('🔄 邮箱验证完成，自动进入TOTP验证')
          currentStep.value = 'totp'
        } else if (newVerifiedMethods.includes('TOTP_CODE') && !newVerifiedMethods.includes('EMAIL_VERIFY_CODE')) {
          // TOTP验证完成，进入邮箱验证
          console.log('🔄 TOTP验证完成，自动进入邮箱验证')
          currentStep.value = 'email'
        }
        
        // 清空验证码输入框
        emailCode.value = ''
        totpCode.value = ''
        emailCodeSent.value = false
        
        console.log('🔄 当前步骤已更新为:', currentStep.value)
      }
    }
  },
  { immediate: false }
)
</script>

<style scoped>
.modal-overlay {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  background: rgba(0, 0, 0, 0.8) !important;
  backdrop-filter: blur(10px) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  z-index: 99999 !important;
  padding: 20px !important;
}

.modal-container {
  position: relative;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  border-radius: 20px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.background-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  pointer-events: none;
}

.modal-content {
  position: relative;
  z-index: 1;
  padding: 32px;
  color: white;
}

.modal-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 32px;
  position: relative;
}

.progress-info {
  margin-top: 16px;
  text-align: center;
}

.progress-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
}

.verified-methods {
  font-size: 12px;
  color: rgba(0, 255, 0, 0.8);
}

.back-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.modal-title {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: white;
  text-align: center;
  flex: 1;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.step-content {
  min-height: 200px;
}

/* 选择验证方法样式 */
.verification-options {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.error-message {
  text-align: center;
  padding: 20px;
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  margin-top: 16px;
}

.error-message p {
  margin: 8px 0;
  color: #ff6b6b;
}

.option-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
  width: 100%;
}

.option-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.option-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  flex-shrink: 0;
}

.option-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.option-title {
  font-size: 16px;
  font-weight: 500;
  color: white;
}

.option-status {
  font-size: 12px;
  font-weight: 400;
}

.option-status.enabled {
  color: #4CAF50;
}

.option-status.disabled {
  color: #FF9800;
}

.option-status.verified {
  color: #4CEFA8;
}

.option-btn.verified {
  background: rgba(76, 239, 168, 0.1);
  border-color: rgba(76, 239, 168, 0.3);
  cursor: not-allowed;
  transform: none;
}

.option-btn.verified:hover {
  background: rgba(76, 239, 168, 0.1);
  border-color: rgba(76, 239, 168, 0.3);
  transform: none;
}

.option-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 验证表单样式 */
.verification-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 16px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
}

.input-group {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.form-input {
  flex: 1;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 16px;
  outline: none;
  transition: all 0.2s ease;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.form-input:focus {
  border-color: rgba(102, 126, 234, 0.5);
  background: rgba(255, 255, 255, 0.08);
}

.send-code-btn {
  padding: 16px 20px;
  background: white;
  border: none;
  border-radius: 12px;
  color: #333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.send-code-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-1px);
}

.send-code-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send-code-btn.sent {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
}

.send-code-btn.sent:hover {
  background: linear-gradient(135deg, #45a049 0%, #3d8b40 100%);
  transform: none;
}

.support-link {
  text-align: left;
}

.support-link a {
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s ease;
}

.support-link a:hover {
  color: #8b9eff;
}

/* 底部按钮样式 */
.modal-footer {
  margin-top: 32px;
  display: flex;
  justify-content: center;
}

.action-btn {
  padding: 16px 48px;
  background: linear-gradient(135deg, #FFD700 0%, #FFED8A 100%);
  border: none;
  border-radius: 12px;
  color: #000;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(-20px);
}

.modal-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(-20px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .modal-overlay {
    padding: 16px;
  }
  
  .modal-container {
    max-width: 100%;
    border-radius: 16px;
  }
  
  .modal-content {
    padding: 24px;
  }
  
  .modal-title {
    font-size: 20px;
  }
  
  .input-group {
    flex-direction: column;
    align-items: stretch;
  }
  
  .send-code-btn {
    width: 100%;
  }
  
  .action-btn {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .modal-content {
    padding: 20px;
  }
  
  .modal-title {
    font-size: 18px;
  }
  
  .option-btn {
    padding: 16px 20px;
    font-size: 14px;
  }
  
  .form-input {
    padding: 14px;
    font-size: 14px;
  }
}
</style> 

