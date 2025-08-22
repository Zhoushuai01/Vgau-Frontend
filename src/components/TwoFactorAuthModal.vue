


<template>
  <Teleport to="body">

    
    <Transition name="modal">
      <div v-if="props.visible" class="modal-overlay" @click="handleOverlayClick">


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
              <h2 class="modal-title">{{ getTitle() }}</h2>
              
              <!-- 2FA进度信息 -->
              <div class="progress-info">
                <span class="progress-text">
                  需要验证 {{ props.requiredCount }} 种方式，还需 {{ props.remainingCount }} 种
                </span>
                <div v-if="props.verifiedMethods.length > 0" class="verified-methods">
                  已完成: {{ props.verifiedMethods.join(', ') }}
                </div>
              </div>
            </div>

            <!-- 选择验证方法页面 -->
            <div v-if="currentStep === 'select'" class="step-content">
              <div class="verification-options">
                <button v-if="allowEmail" @click="selectEmailVerification" class="option-btn">
                  <div class="option-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <polyline points="22,6 12,13 2,6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <span>2FA - Email Verification</span>
                </button>
                
                <button v-if="allowTotp" @click="selectTOTPVerification" class="option-btn">
                  <div class="option-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" stroke="white" stroke-width="2"/>
                      <path d="M12 6V12L16 14" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div class="option-content">
                    <span class="option-title">2FA - TOTP Verification</span>
                    <span v-if="totpEnabled" class="option-status enabled">✓ TOTP已启用</span>
                    <span v-else class="option-status disabled">⚠ TOTP未启用</span>
                  </div>
                </button>
                

              </div>
            </div>

            <!-- 邮箱验证页面 -->
            <div v-if="currentStep === 'email'" class="step-content">
              <div class="verification-form">
                <div class="form-group">
                  <label class="form-label">Email Verification Code</label>
                  <div class="input-group">
                    <input 
                      v-model="emailCode"
                      type="text"
                      placeholder="Please enter the email verification code"
                      class="form-input"
                      maxlength="6"
                    />
                    <button @click="sendEmailCode" class="send-code-btn" :disabled="emailCodeSent" :class="{ 'sent': emailCodeSent }">
                      <span v-if="loading && !emailCodeSent" class="loading-spinner"></span>
                      {{ emailCodeSent ? '✓ Sent' : 'Get email verification' }}
                    </button>
                  </div>
                </div>
                
                <div class="support-link">
                  <a href="#" @click.prevent="contactSupport">Can't verify? Contact Support</a>
                </div>
              </div>
            </div>

            <!-- TOTP验证页面 -->
            <div v-if="currentStep === 'totp'" class="step-content">
              <div class="verification-form">
                <div class="form-group">
                  <label class="form-label">Google Authenticator Code</label>
                  <input 
                    v-model="totpCode"
                    type="text"
                    placeholder="Please check your authenticator app"
                    class="form-input"
                    maxlength="6"
                  />
                </div>
                
                <div class="support-link">
                  <a href="#" @click.prevent="contactSupport">Can't verify? Contact Support</a>
                </div>
              </div>
            </div>



            <!-- 底部按钮 -->
            <div v-if="currentStep !== 'select'" class="modal-footer">
              <button @click="handleDone" class="done-btn" :disabled="!canSubmit">
                <span v-if="loading" class="loading-spinner"></span>
                Done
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
  }
})



const emit = defineEmits(['close', 'verify-success', 'partial-success'])

// 状态管理
const currentStep = ref('select') // select, email, totp
const emailCode = ref('')
const totpCode = ref('')
const emailCodeSent = ref(false)
const loading = ref(false)
const totpEnabled = ref(false) // TOTP是否已启用
const availableMethods = ref([]) // 实际可用的验证方法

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
      return 'Select Verification Method'
    case 'email':
      return '2FA - Email Verification'
    case 'totp':
      return '2FA - TOTP Verification'
    default:
      return '2FA Verification'
  }
}

// 是否允许的方式
const allowEmail = computed(() => availableMethods.value.includes('EMAIL_VERIFY_CODE'))
const allowTotp = computed(() => availableMethods.value.includes('TOTP_CODE'))

// 选择邮箱验证
const selectEmailVerification = () => {
  currentStep.value = 'email'
  emailCode.value = ''
  emailCodeSent.value = false
}

// 选择TOTP验证
const selectTOTPVerification = () => {
  currentStep.value = 'totp'
  totpCode.value = ''
}

// 检查TOTP状态
const checkTotpStatus = async () => {
  try {
    console.log('🔍 检查用户TOTP状态...')
    const result = await authService.checkTotpStatus()
    
    if (result.success && result.data) {
      totpEnabled.value = result.data.enabled === true
      console.log('✅ TOTP状态检查完成:', { enabled: totpEnabled.value })
    } else {
      totpEnabled.value = false
      console.log('❌ TOTP状态检查失败，默认未启用')
    }
  } catch (error) {
    console.error('❌ 检查TOTP状态失败:', error)
    totpEnabled.value = false
  }
}

// 初始化可用方法
const initializeAvailableMethods = async () => {
  console.log('🔄 开始初始化可用方法...')
  console.log('📋 props.availableMethods:', props.availableMethods)
  console.log('🔒 props.forceMethods:', props.forceMethods)
  
  if (props.forceMethods) {
    // 如果强制使用指定方法，直接使用props中的方法
    availableMethods.value = [...props.availableMethods]
    console.log('🔒 强制模式，使用props方法:', availableMethods.value)
    return
  }
  
  // 检查TOTP状态
  await checkTotpStatus()
  console.log('🔍 TOTP状态检查结果:', { totpEnabled: totpEnabled.value })
  
  // 根据TOTP状态和props中的方法确定实际可用的方法
  const methods = [...props.availableMethods]
  console.log('📋 初始方法列表:', methods)
  
  // 如果用户没有启用TOTP，从可用方法中移除TOTP_CODE
  if (!totpEnabled.value && methods.includes('TOTP_CODE')) {
    const index = methods.indexOf('TOTP_CODE')
    if (index > -1) {
      methods.splice(index, 1)
      console.log('❌ 用户未启用TOTP，已从可用方法中移除TOTP_CODE')
    }
  } else if (totpEnabled.value && methods.includes('TOTP_CODE')) {
    console.log('✅ 用户已启用TOTP，保留TOTP_CODE在可用方法中')
  }
  
  availableMethods.value = methods
  console.log('📋 最终可用方法:', availableMethods.value)
  console.log('🔍 allowEmail计算属性:', allowEmail.value)
  console.log('🔍 allowTotp计算属性:', allowTotp.value)
}

// 发送邮箱验证码
const sendEmailCode = async () => {
  if (emailCodeSent.value) return // 防止重复发送
  
  try {
    loading.value = true
    console.log('📧 开始发送邮箱验证码...')
    
    // 调用发送验证码API（会基于当前会话绑定的2FA会话发送）
    const result = await authService.sendEmailCode()
    console.log('📧 发送验证码结果:', result)
    
    emailCodeSent.value = true
    console.log('✅ 验证码已发送到邮箱')
    
    // 显示成功提示
    alert('验证码已发送到您的邮箱，请查收')
  } catch (error) {
    console.error('❌ 发送验证码失败:', error)
    
    // 显示具体的错误信息
    let errorMessage = '发送验证码失败，请重试'
    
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
    
    const result = await authService.verify2FA(method, code)
    console.log('🔐 验证结果:', result)

    // 检查验证结果
    // 2FA验证成功
    console.log('✅ 2FA验证成功:', result)
      
      // 检查是否还需要更多验证
      if (result.remainingRequiredCount > 0) {
        // 部分完成，还需要更多验证
        console.log('🔄 2FA部分完成，需要更多验证，剩余:', result.data.remainingRequiredCount)
        alert('验证成功！还需要完成其他验证方式。')
        currentStep.value = 'select'
        // 更新父组件的状态
        emit('partial-success', { method, code, result })
      } else {
        // 2FA认证完全完成
        console.log('✅ 2FA验证完全完成，准备跳转到Dashboard')
        emit('verify-success', { method, code, result })
        resetModal()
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
    currentStep.value = 'select'
    emailCode.value = ''
    totpCode.value = ''
    emailCodeSent.value = false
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
  loading.value = false
}

// 当模态框打开时，自动选择验证方式
watch(
  () => props.visible,
  async (isVisible) => {
    console.log('🔍 2FA模态框visible变化:', isVisible)
    console.log('🔍 当前可用方法:', props.availableMethods)
    
    if (isVisible) {
      console.log('🔐 模态框打开，开始初始化...')
      // 重置模态框状态
      resetModal()
      
      // 初始化可用方法
      await initializeAvailableMethods()
      
      // 自动选择验证方式
      const methods = availableMethods.value || []
      
      if (methods.length === 1) {
        // 只有一种方式时自动选择
        if (methods[0] === 'EMAIL_VERIFY_CODE') {
          selectEmailVerification()
        } else if (methods[0] === 'TOTP_CODE') {
          selectTOTPVerification()
        }
      } else if (methods.length > 1) {
        // 多种方式时默认选择邮箱验证
        if (methods.includes('EMAIL_VERIFY_CODE')) {
          selectEmailVerification()
        } else if (methods.includes('TOTP_CODE')) {
          selectTOTPVerification()
        }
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

.done-btn {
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

.done-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.done-btn:disabled {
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
  
  .done-btn {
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