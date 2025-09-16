<template>
  <div class="register-container">
    <!-- 背景模糊圆形 -->
    <div class="background-decoration"></div>
    
    <!-- 背景多边形装饰 -->
    <div class="bg-polygon"></div>
    
    <!-- 背景模糊层 -->
    <div class="backdrop-blur"></div>
    
    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 注册卡片 -->
      <div class="register-card">
        <!-- Logo区域 -->
        <div class="logo-section">
          <div class="logo-wrapper">
          </div>
          <img src="/src/assets/images/logo1.png" alt="VeriGold Logo" class="logo" @click="goToHome" />
        </div>
        
        <!-- 注册表单 -->
        <div class="register-form" v-if="!showVerification">
          <!-- Username输入框 -->
          <div class="form-group">
            <label class="form-label">{{ $t('auth.username') }} ({{ $t('auth.cannotBeChanged') }})</label>
            <div class="input-wrapper" :class="{ 'input-invalid': usernameValid === false || usernameTaken }">
              <input 
                type="text" 
                class="form-input" 
                :placeholder="$t('auth.enterUsername')"
                v-model="username"
                autocomplete="off"
                @focus="handleFocus('username')"
                @blur="handleBlur('username')"
                @input="checkUsernameAvailability"
              />
            </div>
            <div 
              v-show="usernameFocused" 
              class="form-hint show" 
              :class="{ 'hint-invalid': usernameValid === false || usernameTaken }"
            >
              {{ usernameHintText }}
            </div>
          </div>
          
          <!-- Email输入框 -->
          <div class="form-group">
            <label class="form-label">{{ $t('auth.email') }}</label>
            <div class="input-wrapper" :class="{ 'input-invalid': emailValid === false || emailTaken }">
              <input 
                type="email" 
                class="form-input" 
                :placeholder="$t('auth.enterEmail')"
                v-model="email"
                autocomplete="off"
                @focus="handleFocus('email')"
                @blur="handleBlur('email')"
                @input="checkEmailAvailability"
              />
            </div>
            <div 
              v-show="emailFocused" 
              class="form-hint show" 
              :class="{ 'hint-invalid': emailValid === false || emailTaken }"
            >
              {{ emailHintText }}
            </div>
          </div>
          
          <!-- Login Password输入框 -->
          <div class="form-group">
            <label class="form-label">{{ $t('auth.loginPassword') }}</label>
            <div class="input-wrapper password-wrapper" :class="{ 'input-invalid': passwordValid === false }">
              <input 
                :type="showPassword ? 'text' : 'password'"
                class="form-input" 
                :placeholder="$t('auth.enterPassword')"
                v-model="password"
                autocomplete="new-password"
                @focus="handleFocus('password')"
                @blur="handleBlur('password')"
              />
              <button class="password-toggle" @click="togglePassword">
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
            <div class="input-wrapper password-wrapper" :class="{ 'input-invalid': confirmPasswordValid === false }">
              <input 
                :type="showConfirmPassword ? 'text' : 'password'"
                class="form-input" 
                :placeholder="$t('auth.enterConfirmPassword')"
                v-model="confirmPassword"
                autocomplete="new-password"
                @focus="handleFocus('confirmPassword')"
                @blur="handleBlur('confirmPassword')"
              />
              <button class="password-toggle" @click="toggleConfirmPassword">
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
          
          <!-- Inviter输入框 -->
          <div class="form-group">
            <label class="form-label">{{ $t('auth.inviter') }} ({{ $t('auth.optional') }})</label>
            <div class="input-wrapper">
              <input 
                type="text" 
                class="form-input" 
                :placeholder="$t('auth.enterInvitationCode')"
                v-model="invitationCode"
                autocomplete="off"
              />
            </div>
          </div>
        </div>
        
        <!-- 验证码表单 -->
        <div class="verification-form" v-if="showVerification">
          <div class="form-group">
            <label class="form-label">{{ $t('auth.emailVerificationCode') }}</label>
            <div class="input-wrapper verification-wrapper" :class="{ 'input-invalid': verificationCodeValid === false }">
              <input 
                type="text" 
                class="form-input" 
                :placeholder="$t('auth.enterVerificationCode')"
                v-model="verificationCode"
                autocomplete="off"
                @focus="handleFocus('verificationCode')"
                @blur="handleBlur('verificationCode')"
              />
              <button class="verification-button" @click="getVerification">
                <span class="verification-text">{{ $t('auth.getEmailVerification') }}</span>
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
        </div>
        
        <!-- 操作按钮区域 -->
        <div class="action-section">
          <button v-if="!showVerification" class="register-btn" @click="handleNext" :disabled="!canSubmit">
            <span v-if="submitting" class="loading-spinner"></span>
            {{ $t('common.next') }}
          </button>
          <button v-if="showVerification" class="register-btn" @click="handleSignUp" :disabled="!verificationCode">
            <span v-if="submitting" class="loading-spinner"></span>
            {{ $t('auth.register') }}
          </button>
          <div class="login-link" v-if="!showVerification">
            <span @click="goToLogin">{{ $t('auth.alreadyHaveAccount') }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      {{ $t('auth.copyright') }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import hideIcon from '../assets/hide-icon.svg'
import showIcon from '../assets/show-icon.svg'
import { ApiClient, ApiErrorHandler } from '../utils/ApiClient'

const router = useRouter()
const route = useRoute()
const { locale, t } = useI18n()

// 响应式数据
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const invitationCode = ref('')
const verificationCode = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const submitting = ref(false)
const showVerification = ref(false)

// 聚焦状态管理
const usernameFocused = ref(false)
const emailFocused = ref(false)
const passwordFocused = ref(false)
const confirmPasswordFocused = ref(false)
const verificationCodeFocused = ref(false)

// 校验规则（与后端一致）
const usernamePattern = /^[a-zA-Z0-9_]{3,50}$/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+[\]{};:,.<>?/~`]).{8,}$/  // 至少8位，包含大小写字母、数字和特殊符号
const emailPattern = /.+@.+\..+/
const codePattern = /^\d{6}$/

// 计算属性
const canSubmit = computed(() => {
  return usernamePattern.test(username.value || '') &&
         emailPattern.test(email.value || '') &&
         passwordPattern.test(password.value || '') &&
         !!confirmPassword.value &&
         password.value === confirmPassword.value &&
         !usernameTaken.value &&
         !emailTaken.value
})

// 实时验证状态
const usernameValid = computed(() => {
  if (!username.value) return null
  return usernamePattern.test(username.value)
})

const emailValid = computed(() => {
  if (!email.value) return null
  return emailPattern.test(email.value)
})

// 用户名和邮箱占用状态
const usernameTaken = ref(false)
const emailTaken = ref(false)

// 防抖定时器
let usernameCheckTimer = null
let emailCheckTimer = null

const passwordValid = computed(() => {
  if (!password.value) return null
  return passwordPattern.test(password.value)
})

const confirmPasswordValid = computed(() => {
  if (!confirmPassword.value) return null
  return password.value === confirmPassword.value
})

const verificationCodeValid = computed(() => {
  if (!verificationCode.value) return null
  return codePattern.test(verificationCode.value)
})

// 提示信息
const usernameHintText = computed(() => {
  if (!usernameFocused.value) return ''
  if (usernameTaken.value) {
    return t('auth.usernameAlreadyTaken')
  }
  if (usernameValid.value === false) {
    return t('auth.usernameFormatError')
  }
  return t('auth.usernameHint')
})

const emailHintText = computed(() => {
  if (!emailFocused.value) return ''
  if (emailTaken.value) {
    return t('auth.emailAlreadyTaken')
  }
  if (emailValid.value === false) {
    return t('auth.emailFormatError')
  }
  return t('auth.emailHint')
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

const verificationCodeHintText = computed(() => {
  if (!verificationCodeFocused.value) return ''
  if (verificationCodeValid.value === false) {
    return t('auth.verificationCodeFormatError')
  }
  return t('auth.verificationCodeHint')
})

// 切换密码显示
const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const toggleConfirmPassword = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

// 检查用户名是否被占用（带防抖）
const checkUsernameAvailability = async () => {
  if (usernameCheckTimer) {
    clearTimeout(usernameCheckTimer)
  }
  
  usernameCheckTimer = setTimeout(async () => {
    if (!username.value || !usernamePattern.test(username.value)) {
      usernameTaken.value = false
      return
    }
    
    try {
      const response = await ApiClient.get('/api/auth/check-availability', {
        params: { username: username.value }
      })
      usernameTaken.value = !response.data.data.username
    } catch (error) {
      console.error('检查用户名失败:', error)
      usernameTaken.value = false
    }
  }, 500) // 500ms 防抖
}

// 检查邮箱是否被占用（带防抖）
const checkEmailAvailability = async () => {
  if (emailCheckTimer) {
    clearTimeout(emailCheckTimer)
  }
  
  emailCheckTimer = setTimeout(async () => {
    if (!email.value || !emailPattern.test(email.value)) {
      emailTaken.value = false
      return
    }
    
    try {
      const response = await ApiClient.get('/api/auth/check-availability', {
        params: { email: email.value }
      })
      emailTaken.value = !response.data.data.email
    } catch (error) {
      console.error('检查邮箱失败:', error)
      emailTaken.value = false
    }
  }, 500) // 500ms 防抖
}

// 聚焦处理函数
const handleFocus = (field) => {
  switch (field) {
    case 'username':
      usernameFocused.value = true
      break
    case 'email':
      emailFocused.value = true
      break
    case 'password':
      passwordFocused.value = true
      break
    case 'confirmPassword':
      confirmPasswordFocused.value = true
      break
    case 'verificationCode':
      verificationCodeFocused.value = true
      break
  }
}

const handleBlur = (field) => {
  switch (field) {
    case 'username':
      usernameFocused.value = false
      checkUsernameAvailability()
      break
    case 'email':
      emailFocused.value = false
      checkEmailAvailability()
      break
    case 'password':
      passwordFocused.value = false
      break
    case 'confirmPassword':
      confirmPasswordFocused.value = false
      break
    case 'verificationCode':
      verificationCodeFocused.value = false
      break
  }
}

// 处理下一步
const handleNext = async () => {
  if (!canSubmit.value) return
  
  if (password.value !== confirmPassword.value) {
    alert($t('auth.passwordsNotConsistent'))
    return
  }
  try {
    submitting.value = true
    // 可选：检查用户名/邮箱可用性
    if (!usernamePattern.test(username.value)) {
      alert($t('auth.usernameFormatError'))
      return
    }
    if (!emailPattern.test(email.value)) {
      alert($t('auth.emailFormatError'))
      return
    }
    if (!passwordPattern.test(password.value)) {
      alert($t('auth.passwordLengthError'))
      return
    }
    const resp = await ApiClient.get('/api/auth/check-availability', {
      params: { username: username.value, email: email.value }
    })
    const available = resp?.data?.data
    if (available && (available.username === false || available.email === false)) {
      if (available.username === false) alert($t('auth.usernameAlreadyTaken'))
      if (available.email === false) alert($t('auth.emailAlreadyTaken'))
      return
    }
    // 进入验证码步骤
    showVerification.value = true
  } catch (error) {
    alert(ApiErrorHandler.getErrorMessage(error))
  } finally {
    submitting.value = false
  }
}

// 获取验证码
const getVerification = async () => {
  if (!email.value) {
    alert($t('auth.pleaseEnterEmail'))
    return
  }
  if (!emailPattern.test(email.value)) {
    alert($t('auth.emailFormatError'))
    return
  }
  try {
    submitting.value = true
    await ApiClient.post('/api/auth/send-registry-email-verify-code', null, {
      params: { email: email.value }
    })
    alert($t('auth.verificationCodeSent'))
  } catch (error) {
    console.error('发送注册验证码失败:', error?.response?.data || error)
    alert(ApiErrorHandler.getErrorMessage(error))
  } finally {
    submitting.value = false
  }
}

// 处理注册
const handleSignUp = async () => {
  if (!verificationCode.value) {
    alert($t('auth.pleaseEnterVerificationCode'))
    return
  }
  if (!codePattern.test(verificationCode.value)) {
    alert($t('auth.verificationCodeFormatError'))
    return
  }
  try {
    submitting.value = true
    const response = await ApiClient.post('/api/auth/register', {
      username: username.value,
      password: password.value,
      email: email.value,
      verificationCode: verificationCode.value
    })
    
    console.log('✅ 注册成功:', response?.data)
    
    // 不在本地缓存注册信息与用户信息，改为依赖后端
    
    console.log('✅ 注册成功，账户信息已保存:', {
      email: email.value,
      username: username.value,
      password: '***'
    })
    
    // 直接跳转到首页Dashboard，无提示无延迟
    router.push('/dashboard')
  } catch (error) {
    console.error('注册失败:', error?.response?.data || error)
    alert(ApiErrorHandler.getErrorMessage(error))
  } finally {
    submitting.value = false
  }
}

// 处理URL参数，自动填入邀请码
const handleUrlParams = () => {
  const inviter = route.query.inviter
  if (inviter && typeof inviter === 'string') {
    invitationCode.value = inviter.trim()
    console.log('✅ 从URL参数自动填入邀请码:', inviter)
  }
}

// 组件挂载时处理URL参数
onMounted(() => {
  handleUrlParams()
  
  // 设置初始语言方向
  const savedLocale = localStorage.getItem('locale') || 'en'
  if (savedLocale === 'ar') {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  } else {
    document.documentElement.dir = 'ltr'
    document.documentElement.lang = savedLocale
  }
})

// 跳转到登录页面
const goToLogin = () => {
  router.push('/login')
}

// 跳转到首页
const goToHome = () => {
  router.push('/home')
}
</script>

<style scoped>
.register-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  background: #0A0A0A;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* 背景模糊圆形 */
.background-decoration {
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

/* 背景多边形装饰 */
.bg-polygon {
  position: absolute;
  right: -200px;
  top: -273.02px;
  width: 735.46px;
  height: 545.7px;
  z-index: 1;
}

.bg-polygon::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background: #FFD700;
  clip-path: polygon(50% 0%, 100% 36%, 82% 100%, 18% 100%, 0% 36%);
}

/* 背景模糊层 */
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

/* 主内容区域 */
.main-content {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 600px;
  padding: 20px;
  z-index: 10;
  flex: 1;
}

/* 注册卡片 */
.register-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 40px;
  padding: 48px 40px;
  backdrop-filter: blur(20px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;
}

/* Logo区域 */
.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 48px;
  width: 100%;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 175px;
  height: 24px;
  background: #121212;
  border: 1px solid #FFFFFF;
  border-radius: 21px;
  margin-bottom: 24px;
}

.logo {
  max-width: 120px;
  max-height: 40px;
  object-fit: contain;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
}

.page-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  color: #FFFFFF;
  margin: 0;
  text-align: center;
}

/* 注册表单 */
.register-form {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-bottom: 48px;
}

/* 验证码表单 */
.verification-form {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-bottom: 48px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #FFFFFF;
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

.input-wrapper {
  position: relative;
  width: 100%;
}

.form-input {
  width: 100%;
  height: 44px;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 8px;
  padding: 0 16px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  color: #FFFFFF;
  outline: none;
  transition: all 0.2s ease;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.form-input:focus {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* 验证状态样式 - 在输入框外面显示红色边框 */
.input-wrapper.input-invalid {
  border: 1px solid #F44336 !important;
  border-radius: 8px;
}

/* 聚焦状态下的验证样式 */
.input-wrapper.input-invalid:focus-within {
  border: 1px solid #F44336 !important;
}

/* 密码输入框 */
.password-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-toggle img {
  width: 20px;
  height: 20px;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.password-toggle:hover img {
  opacity: 1;
}

/* 验证码输入框 */
.verification-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.verification-wrapper .form-input {
  padding-right: 180px;
  font-size: 16px;
}

.verification-wrapper .form-input::placeholder {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.3);
}

.verification-button {
  position: absolute;
  right: 0;
  top: 0;
  width: 164px;
  height: 44px;
  background: #FFFFFF;
  border: none;
  border-radius: 7.48px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.verification-button:hover {
  background: #F5F5F5;
}

.verification-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14.95px;
  color: #000000;
  white-space: nowrap;
}

/* 操作区域 */
.action-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.register-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 8px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 18px;
  color: #000000;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.register-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.register-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.login-link {
  text-align: center;
}

.login-link span {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #00BFFF;
  cursor: pointer;
  transition: color 0.3s ease;
}

.login-link span:hover {
  color: #0099CC;
}

/* 版权信息 */
.copyright {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 60px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.21;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  z-index: 100;
}

/* 加载动画 */
.loading-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 8px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}


/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    padding: 16px;
  }
  
  .register-card {
    padding: 40px 32px;
    border-radius: 32px;
    max-width: 100%;
  }
  
  .register-form {
    gap: 24px;
  }
  
  .form-input {
    height: 40px;
    font-size: 15px;
  }
  
  .background-decoration {
    left: -300px;
    width: 400px;
    height: 400px;
  }
  
  .bg-polygon {
    right: -300px;
    width: 500px;
    height: 400px;
  }
}

@media (max-width: 480px) {
  .register-card {
    padding: 32px 24px;
  }
  
  .page-title {
    font-size: 16px;
  }
  
  .form-label {
    font-size: 15px;
  }
  
  .form-input {
    font-size: 14px;
    height: 38px;
  }
  
  .register-btn {
    font-size: 16px;
    height: 44px;
  }
  
  .login-link span {
    font-size: 13px;
  }
}
</style>