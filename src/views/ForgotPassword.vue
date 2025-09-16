<template>
  <div class="forgot-password-container">
    <!-- 背景模糊圆形 -->
    <div class="background-blur"></div>
    
    <!-- 背景多边形装饰 -->
    <div class="polygon-decoration">
      <svg width="736" height="546" viewBox="0 0 736 546" fill="none">
        <polygon points="368,0 736,200 600,546 136,546 0,200" fill="#FFD700" />
      </svg>
    </div>
    
    <!-- 背景模糊层 -->
    <div class="backdrop-blur"></div>
    
    <!-- 主忘记密码卡片 -->
    <div class="forgot-card">
      <!-- 卡片背景遮罩 -->
      <div class="card-mask">
        <div class="card-background"></div>
        <!-- 装饰性背景元素 -->
        <div class="decoration-group">
          <div class="polygon-yellow"></div>
          <div class="polygon-light"></div>
          <div class="ellipse-1"></div>
          <div class="ellipse-2"></div>
        </div>
      </div>
      
      <!-- 顶部logo区域 -->
      <div class="logo-section">
        <div class="logo-container">
          <div class="logo-bg"></div>
          <img src="/src/assets/images/logo1.png" alt="VeriGold Logo" class="logo-image" @click="goToHome" />
        </div>
      </div>
      
      <!-- 忘记密码表单 -->
      <div class="forgot-form">
        <!-- Email输入框 -->
        <div class="form-group">
          <label class="form-label">{{ $t('auth.email') }}</label>
          <div class="input-container" :class="{ 'input-invalid': emailValid === false || emailNotRegistered }">
            <div class="input-background"></div>
            <input 
              type="email" 
              class="form-input" 
              :placeholder="$t('auth.enterEmail')"
              v-model="email"
              autocomplete="off"
              @focus="handleFocus('email')"
              @blur="handleBlur('email')"
            />
          </div>
          <div 
            v-show="emailFocused" 
            class="form-hint show" 
            :class="{ 'hint-invalid': emailValid === false || emailNotRegistered }"
          >
            {{ emailHintText }}
          </div>
        </div>
        
        <!-- Email Verification Code输入框 -->
        <div class="form-group">
          <label class="form-label">{{ $t('auth.emailVerificationCode') }}</label>
          <div class="input-container verification-container" :class="{ 'input-invalid': verificationCodeValid === false }">
            <div class="input-background"></div>
            <input 
              type="text" 
              class="form-input" 
              :placeholder="$t('auth.enterVerificationCode')"
              v-model="verificationCode"
              autocomplete="off"
              @focus="handleFocus('verificationCode')"
              @blur="handleBlur('verificationCode')"
            />
            <button class="verification-button" @click="getVerification" :disabled="!canSendCode || isLoading">
              <div class="verification-bg"></div>
              <span class="verification-text">{{ canSendCode ? $t('auth.getEmailVerification') : `${$t('auth.sent')} (${formatCountdown(countdown)})` }}</span>
            </button>
          </div>
          <div 
            v-show="verificationCodeFocused" 
            class="form-hint show" 
            :class="{ 'hint-invalid': verificationCodeValid === false }"
          >
            {{ verificationCodeHintText }}
          </div>
        </div>
        
        <!-- 错误和成功消息 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="success-message">
          {{ successMessage }}
        </div>
        
        <!-- 验证码支持链接 -->
        <div class="verification-support">
          <span class="link" @click="goToSupport">{{ $t('auth.cantVerify') }}</span>
        </div>
        
        <!-- Reset password输入框 -->
        <div class="form-group">
          <label class="form-label">{{ $t('auth.resetPassword') }}</label>
          <div class="input-container password-wrapper" :class="{ 'input-invalid': passwordValid === false }">
            <div class="input-background"></div>
            <input 
              :type="showPassword ? 'text' : 'password'"
              class="form-input" 
              :placeholder="$t('auth.enterPassword')"
              v-model="newPassword"
              autocomplete="new-password"
              @focus="handleFocus('password')"
              @blur="handleBlur('password')"
            />
            <button class="toggle-password" @click="togglePassword">
              <img :src="showPassword ? showIcon : hideIcon" alt="Toggle password" />
            </button>
          </div>
          <div 
            v-show="passwordFocused" 
            class="form-hint show" 
            :class="{ 'hint-invalid': passwordValid === false }"
          >
            {{ passwordHintText }}
          </div>
          <div 
            v-show="passwordFocused" 
            class="form-hint show" 
            :class="{ 'hint-invalid': passwordValid === false }"
            style="display: block !important; opacity: 1 !important; transform: none !important; max-height: none !important;"
          >
            ! @ # $ % ^ & * ( ) - _ = + [ ] { } ; : , . ? / < > ~ `
          </div>
        </div>
        
        <!-- Re-enter password输入框 -->
        <div class="form-group">
          <label class="form-label">{{ $t('auth.reEnterPassword') }}</label>
          <div class="input-container password-wrapper" :class="{ 'input-invalid': confirmPasswordValid === false }">
            <div class="input-background"></div>
            <input 
              :type="showConfirmPassword ? 'text' : 'password'"
              class="form-input" 
              :placeholder="$t('auth.reEnterPassword')"
              v-model="confirmPassword"
              autocomplete="new-password"
              @focus="handleFocus('confirmPassword')"
              @blur="handleBlur('confirmPassword')"
            />
            <button class="toggle-password" @click="toggleConfirmPassword">
              <img :src="showConfirmPassword ? showIcon : hideIcon" alt="Toggle password" />
            </button>
          </div>
          <div 
            v-show="confirmPasswordFocused" 
            class="form-hint show" 
            :class="{ 'hint-invalid': confirmPasswordValid === false }"
          >
            {{ confirmPasswordHintText }}
          </div>
        </div>
      </div>
      
      <!-- Done按钮 -->
      <div class="action-section">
        <button class="done-button" @click="handleDone" :disabled="isLoading">
          <div class="button-background"></div>
          <span class="button-text">{{ isLoading ? $t('auth.resetting') : $t('auth.done') }}</span>
        </button>
      </div>
      
      <!-- 辅助链接 -->
      <div class="helper-links">
        <span class="link" @click="goToLogin">{{ $t('auth.gotAccount') }}</span>
      </div>
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      {{ $t('auth.copyright') }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import hideIcon from '../assets/hide-icon.svg'
import showIcon from '../assets/show-icon.svg'
import { ApiClient } from '../utils/ApiClient.js'

const router = useRouter()
const { locale, t } = useI18n()

// 响应式数据
const email = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const verificationCode = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const countdown = ref(0)
const canSendCode = ref(true)

// 聚焦状态管理
const emailFocused = ref(false)
const verificationCodeFocused = ref(false)
const passwordFocused = ref(false)
const confirmPasswordFocused = ref(false)

// 邮箱注册状态
const emailNotRegistered = ref(false)

// 验证规则
const emailPattern = /.+@.+\..+/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+[\]{};:,.<>?/~`]).{8,}$/  // 至少8位，包含大小写字母、数字和特殊符号
const codePattern = /^\d{6}$/

// 实时验证状态
const emailValid = computed(() => {
  if (!email.value) return null
  return emailPattern.test(email.value)
})

const verificationCodeValid = computed(() => {
  if (!verificationCode.value) return null
  return codePattern.test(verificationCode.value)
})

const passwordValid = computed(() => {
  if (!newPassword.value) return null
  return passwordPattern.test(newPassword.value)
})

const confirmPasswordValid = computed(() => {
  if (!confirmPassword.value) return null
  return newPassword.value === confirmPassword.value
})

// 提示信息
const emailHintText = computed(() => {
  if (!emailFocused.value) return ''
  if (emailNotRegistered.value) {
    return t('auth.emailNotRegistered')
  }
  if (emailValid.value === false) {
    return t('auth.emailFormatError')
  }
  return t('auth.emailHint')
})

const verificationCodeHintText = computed(() => {
  if (!verificationCodeFocused.value) return ''
  if (verificationCodeValid.value === false) {
    return t('auth.verificationCodeFormatError')
  }
  return t('auth.verificationCodeHint')
})

const passwordHintText = computed(() => {
  if (!passwordFocused.value) return ''
  if (passwordValid.value === false) {
    return t('auth.passwordLengthError')
  }
  return t('auth.passwordLengthError')
})

const confirmPasswordHintText = computed(() => {
  if (!confirmPasswordFocused.value) return ''
  if (confirmPasswordValid.value === false) {
    return t('auth.passwordsNotConsistent')
  }
  return t('auth.confirmPasswordHint')
})

// 检查邮箱是否已注册
const checkEmailRegistration = async () => {
  if (!email.value || !emailPattern.test(email.value)) {
    emailNotRegistered.value = false
    return
  }
  
  try {
    const response = await ApiClient.get('/api/auth/check-availability', {
      params: { email: email.value }
    })
    // 如果 email: true 表示邮箱未被注册（可用），如果 email: false 表示邮箱已注册（不可用）
    emailNotRegistered.value = response.data.data.email
  } catch (error) {
    console.error('检查邮箱注册状态失败:', error)
    emailNotRegistered.value = false
  }
}

// 聚焦处理函数
const handleFocus = (field) => {
  switch (field) {
    case 'email':
      emailFocused.value = true
      break
    case 'verificationCode':
      verificationCodeFocused.value = true
      break
    case 'password':
      passwordFocused.value = true
      break
    case 'confirmPassword':
      confirmPasswordFocused.value = true
      break
  }
}

const handleBlur = (field) => {
  switch (field) {
    case 'email':
      emailFocused.value = false
      checkEmailRegistration()
      break
    case 'verificationCode':
      verificationCodeFocused.value = false
      break
    case 'password':
      passwordFocused.value = false
      break
    case 'confirmPassword':
      confirmPasswordFocused.value = false
      break
  }
}

// 倒计时功能
const startCountdown = () => {
  countdown.value = 300
  canSendCode.value = false
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
      canSendCode.value = true
    }
  }, 1000)
}

// 格式化倒计时显示
const formatCountdown = (seconds) => {
  return `${seconds}s`
}

// 发送重置密码验证码
const getVerification = async () => {
  if (!email.value) {
    errorMessage.value = t('auth.enterEmail')
    return
  }
  
  // 验证邮箱格式
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
    errorMessage.value = t('auth.invalidEmail')
    return
  }
  
  // 检查邮箱是否已注册
  if (emailNotRegistered.value) {
    errorMessage.value = t('auth.emailNotRegistered')
    return
  }
  
  try {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    
    // 调用发送重置密码验证码接口
    const response = await ApiClient.post('/api/auth/send-reset-password-email-verify-code', null, {
      params: {
        email: email.value
      }
    })
    
    // 直接处理axios响应数据
    if (response.data && response.data.success) {
      successMessage.value = t('auth.resetCodeSent')
      startCountdown()
    } else {
      errorMessage.value = response.data?.message || t('auth.loginFailed')
    }
  } catch (error) {
    console.error('Send verification code error:', error)
    errorMessage.value = error.response?.data?.message || t('auth.loginFailed')
  } finally {
    isLoading.value = false
  }
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const toggleConfirmPassword = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

// 确认重置密码
const handleDone = async () => {
  // 验证输入
  if (!email.value || !newPassword.value || !confirmPassword.value || !verificationCode.value) {
    errorMessage.value = t('auth.fillEmailPassword')
    return
  }
  
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = t('auth.passwordsNotMatch')
    return
  }
  
  if (!passwordPattern.test(newPassword.value)) {
    errorMessage.value = t('auth.passwordLengthError')
    return
  }
  
  try {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    
    // 调用确认重置密码接口
    const response = await ApiClient.post('/api/auth/confirm-reset-password', {
      password: newPassword.value,
      verifyCode: verificationCode.value
    })
    
    // 使用统一的响应处理方式
    if (response.data && response.data.success) {
      successMessage.value = t('auth.passwordResetSuccess')
      
      // 清理可能的缓存和会话状态
      localStorage.removeItem('authToken')
      localStorage.removeItem('userInfo')
      localStorage.removeItem('userEmail')
      sessionStorage.clear()
      
      // 设置重置密码后的登录标记
      sessionStorage.setItem('afterPasswordReset', 'true')
      sessionStorage.setItem('resetEmail', email.value)
      
      // 清空表单
      email.value = ''
      newPassword.value = ''
      confirmPassword.value = ''
      verificationCode.value = ''
      
      // 3秒后跳转到登录页
      setTimeout(() => {
        router.push('/login')
      }, 3000)
    } else {
      errorMessage.value = response.data?.message || t('auth.loginFailed')
    }
  } catch (error) {
    console.error('Reset password error:', error)
    errorMessage.value = error.response?.data?.message || t('auth.loginFailed')
  } finally {
    isLoading.value = false
  }
}

const goToLogin = () => {
  router.push('/login')
}

const goToSupport = () => {
  // 暂时禁用客服链接功能
  console.log('Customer service feature temporarily unavailable')
}

const goToHome = () => {
  router.push('/home')
}

// 页面加载时设置初始语言方向
onMounted(() => {
  const savedLocale = localStorage.getItem('locale') || 'en'
  if (savedLocale === 'ar') {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  } else {
    document.documentElement.dir = 'ltr'
    document.documentElement.lang = savedLocale
  }
})
</script>

<style scoped>
.forgot-password-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  background: #0A0A0A;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.background-blur {
  position: absolute;
  left: 28px;
  top: 376px;
  width: 490px;
  height: 490px;
  background: linear-gradient(135deg, #00BFFF 0%, #FFD700 100%);
  border-radius: 50%;
  filter: blur(200px);
  opacity: 0.4;
}

.polygon-decoration {
  position: absolute;
  right: -200px;
  top: -273.02px;
  width: 735.46px;
  height: 545.7px;
  z-index: 1;
}

.backdrop-blur {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(300px);
  z-index: 2;
}

.forgot-card {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 586px;
  min-height: 800px;
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: transparent;
  overflow: hidden;
  z-index: 10;
}

.card-mask {
  position: absolute;
  left: 0;
  top: 0;
  width: 586px;
  height: 800px;
  border-radius: 40px;
  overflow: hidden;
}

.card-background {
  position: absolute;
  left: 0;
  top: 0;
  width: 586px;
  height: 800px;
  background: transparent;
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.decoration-group {
  position: absolute;
  left: -242px;
  top: -237px;
  width: 698px;
  height: 1005px;
  opacity: 0.32;
}

.polygon-yellow {
  position: absolute;
  left: 402px;
  top: 155px;
  width: 296px;
  height: 337.5px;
  background: #FFED8A;
  filter: blur(100.62px);
}

.polygon-light {
  position: absolute;
  left: 452.84px;
  top: 158.55px;
  width: 237.68px;
  height: 262.02px;
  background: #FFFDF0;
  filter: blur(100.62px);
}

.ellipse-1 {
  position: absolute;
  left: 290px;
  top: 0;
  width: 344px;
  height: 343px;
  background: #FFFFFF;
  border-radius: 50%;
  filter: blur(165.4px);
}

.ellipse-2 {
  position: absolute;
  left: 0;
  top: 662px;
  width: 344px;
  height: 343px;
  background: #00BFFF;
  border-radius: 50%;
  filter: blur(165.4px);
}

.logo-section {
  position: absolute;
  left: 50%;
  top: 22px;
  transform: translateX(-50%);
  width: 175px;
  height: 200px;
}

.logo-container {
  position: absolute;
  left: 0;
  top: 0;
  width: 175px;
  height: 24px;
  background: #121212;
  border-radius: 21px;
  border: 1px solid #FFFFFF;
}

.logo-image {
  position: absolute;
  left: 50%;
  top: 40px;
  transform: translateX(-50%);
  max-width: 120px;
  max-height: 40px;
  width: auto;
  height: auto;
  object-fit: contain;
  z-index: 10;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo-image:hover {
  transform: translateX(-50%) scale(1.05);
}

.title-section {
  position: absolute;
  left: 50%;
  top: 130px;
  width: 200px;
  height: 30px;
  transform: translateX(-50%);
  text-align: center;
}



.forgot-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
  margin: 0;
}

.forgot-form {
  position: absolute;
  left: 64px;
  top: 120px;
  width: 458px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5.98px;
}

.form-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14.95px;
  line-height: 1.21;
  color: #FFFFFF;
  margin: 0;
}

.form-hint {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
  line-height: 1.4;
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(-5px);
  max-height: 0;
  overflow: hidden;
}

.form-hint.show {
  opacity: 1;
  transform: translateY(0);
  max-height: 50px;
  white-space: pre-line;
}

.hint-invalid {
  color: #F44336 !important;
}

.input-container {
  position: relative;
  width: 458px;
  height: 34px;
}

.verification-container {
  display: flex;
  align-items: center;
}

.input-background {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 34px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5.23px;
}

.form-input {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  width: calc(100% - 22px);
  height: 18px;
  background: transparent;
  border: none;
  outline: none;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14.95px;
  line-height: 1.21;
  color: #FFFFFF;
  z-index: 5;
}

/* 密码输入框特殊样式 */
.password-wrapper .form-input {
  width: calc(100% - 50px);
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
}

/* 验证状态样式 - 在输入框外面显示红色边框 */
.input-container.input-invalid {
  border: 1px solid #F44336 !important;
  border-radius: 5.23px;
}

/* 聚焦状态下的验证样式 */
.input-container.input-invalid:focus-within {
  border: 1px solid #F44336 !important;
}

/* 验证码支持链接样式 */
.verification-support {
  margin-top: -15px;
  margin-bottom: 10px;
}

.verification-support .link {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 12px;
  color: #00BFFF;
  cursor: pointer;
  transition: color 0.3s ease;
}

.verification-support .link:hover {
  color: #0099CC;
}

/* 错误和成功消息样式 */
.error-message {
  background: rgba(244, 67, 54, 0.1);
  border: 1px solid rgba(244, 67, 54, 0.3);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #f44336;
}

.success-message {
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #4caf50;
}

.verification-button {
  position: absolute;
  right: 0;
  top: 0;
  width: 164px;
  height: 34px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 10;
}

.verification-bg {
  position: absolute;
  left: 0;
  top: 0;
  width: 164px;
  height: 34px;
  background: #FFFFFF;
  border-radius: 7.48px;
}

.verification-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: auto;
  height: 18px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14.95px;
  line-height: 1.21;
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  text-align: center;
  min-width: 120px;
}

.verification-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.verification-button:disabled .verification-bg {
  background: #CCCCCC;
}

/* 阿拉伯语环境下的验证按钮样式调整 */
[lang="ar"] .verification-button {
  width: 200px;
}

[lang="ar"] .verification-bg {
  width: 200px;
}

[lang="ar"] .verification-text {
  min-width: 160px;
  font-size: 13px;
}

/* 法语环境下的验证按钮样式调整 */
[lang="fr"] .verification-button {
  width: 200px;
}

[lang="fr"] .verification-bg {
  width: 200px;
}

[lang="fr"] .verification-text {
  min-width: 160px;
  font-size: 13px;
}

/* 葡萄牙语环境下的验证按钮样式调整 */
[lang="pt"] .verification-button {
  width: 200px;
}

[lang="pt"] .verification-bg {
  width: 200px;
}

[lang="pt"] .verification-text {
  min-width: 160px;
  font-size: 13px;
}

/* 法语环境下的验证码输入框样式调整 */
[lang="fr"] .verification-container .form-input {
  font-size: 13px;
  width: calc(100% - 210px);
}

/* 葡萄牙语环境下的验证码输入框样式调整 */
[lang="pt"] .verification-container .form-input {
  font-size: 13px;
  width: calc(100% - 210px);
}

/* RTL布局下的验证容器调整 */
[dir="rtl"] .verification-container {
  direction: rtl;
}

[dir="rtl"] .verification-button {
  right: auto;
  left: 0;
}

/* 响应式设计 - 阿拉伯语环境 */
@media (max-width: 768px) {
  [lang="ar"] .verification-button {
    width: 180px;
  }
  
  [lang="ar"] .verification-bg {
    width: 180px;
  }
  
  [lang="ar"] .verification-text {
    min-width: 140px;
    font-size: 12px;
  }
}

/* 响应式设计 - 法语环境 */
@media (max-width: 768px) {
  [lang="fr"] .verification-button {
    width: 180px;
  }
  
  [lang="fr"] .verification-bg {
    width: 180px;
  }
  
  [lang="fr"] .verification-text {
    min-width: 140px;
    font-size: 12px;
  }
}

/* 响应式设计 - 葡萄牙语环境 */
@media (max-width: 768px) {
  [lang="pt"] .verification-button {
    width: 180px;
  }
  
  [lang="pt"] .verification-bg {
    width: 180px;
  }
  
  [lang="pt"] .verification-text {
    min-width: 140px;
    font-size: 12px;
  }
  
  /* 移动端法语验证码输入框样式调整 */
  [lang="fr"] .verification-container .form-input {
    font-size: 12px;
    width: calc(100% - 190px);
  }
  
  /* 移动端葡萄牙语验证码输入框样式调整 */
  [lang="pt"] .verification-container .form-input {
    font-size: 12px;
    width: calc(100% - 190px);
  }
}

/* 密码输入框 */
.password-wrapper {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 15;
  pointer-events: auto;
}

.toggle-password img {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.action-section {
  position: absolute;
  left: 50%;
  top: 700px;
  transform: translateX(-50%);
  width: 458px;
  height: 44px;
  display: flex;
  justify-content: center;
}

.done-button {
  position: relative;
  width: 458px;
  height: 44px;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.done-button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.done-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.done-button:disabled:hover {
  transform: none;
}

.button-background {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 44px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border-radius: 7.48px;
  box-shadow: 0px 0px 11.21px 0px rgba(255, 215, 0, 0.5);
  z-index: 1;
}

.button-text {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1.21;
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  position: relative;
  z-index: 10;
}

.helper-links {
  position: absolute;
  left: 50%;
  top: 760px;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  width: 458px;
}

.helper-links .link {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 12px;
  color: #00BFFF;
  cursor: pointer;
  transition: color 0.3s ease;
  text-align: center;
}

.helper-links .link:hover {
  color: #0099CC;
}

.copyright {
  position: fixed;
  left: 50%;
  bottom: 20px;
  width: 377px;
  height: 17px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.21;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  transform: translateX(-50%);
  z-index: 100;
}


/* 响应式设计 */
@media (max-width: 768px) {
  .forgot-card {
    width: 90vw;
    max-width: 586px;
    height: auto;
    min-height: 800px;
  }
  
  .forgot-form {
    left: 20px;
    width: calc(100% - 40px);
    top: 120px;
  }
  
  .action-section {
    left: 20px;
    width: calc(100% - 40px);
    top: 660px;
  }
  
  .helper-links {
    left: 20px;
    flex-direction: column;
    gap: 12px;
    top: 720px;
  }
  
  .background-blur {
    left: -300px;
    width: 400px;
    height: 400px;
  }
  
  .polygon-decoration {
    right: -300px;
    width: 500px;
    height: 400px;
  }
}
</style> 