<template>
  <div class="login-container">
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
    
    <!-- 主登录卡片 -->
    <div class="login-card">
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
    
    <!-- 登录表单 -->
    <div class="login-form">
      <!-- Email输入框 -->
      <div class="form-group">
        <label class="form-label">{{ $t('auth.email') }}</label>
        <div class="input-wrapper" :class="{ 'input-invalid': emailValid === false || emailNotRegistered }">
          <input 
            type="email" 
            class="form-input" 
            :placeholder="$t('auth.enterEmail')"
            v-model="email"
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
      
      <!-- Password输入框 -->
      <div class="form-group">
        <label class="form-label">{{ $t('auth.password') }}</label>
        <div class="input-wrapper" :class="{ 'input-invalid': passwordValid === false }">
          <input 
            :type="showPassword ? 'text' : 'password'"
            class="form-input" 
            :placeholder="$t('auth.enterPassword')"
            v-model="password"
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
        <a href="#" @click.prevent="goToForgotPassword" class="forgot-password">{{ $t('auth.passwordForgotten') }}</a>
      </div>
    </div>
    
    <!-- 登录按钮和注册链接 -->
    <div class="action-section">
      <button class="signin-button" @click="handleSignIn">
        <div class="button-background"></div>
        <span class="button-text">{{ $t('auth.signIn') }}</span>
      </button>
      <span class="signup-link" @click="goToRegister">{{ $t('auth.signUpNow') }}</span>
    </div>
    
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      {{ $t('auth.copyright') }}
    </div>
    

    

    
    <!-- 2FA模态框 -->
    <TwoFactorAuthModal 
      :visible="twoFAVisible"
      :availableMethods="twoFAAvailableMethods"
      :requiredCount="twoFARequiredCount"
      :remainingCount="twoFARemainingCount"
      :verifiedMethods="twoFAVerifiedMethods"

      @close="handle2FAClose"
      @verify-success="handle2FASuccess"
      @partial-success="handle2FAPartialSuccess"
    />
                 
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import hideIcon from '../assets/hide-icon.svg'
import showIcon from '../assets/show-icon.svg'
import authService from '../services/authService'
import TwoFactorAuthModal from '../components/TwoFactorAuthModal.vue'
import { ApiClient } from '../utils/ApiClient.js'

const router = useRouter()
const { locale, t } = useI18n()

// 响应式数据
const email = ref('')
const password = ref('')
const showPassword = ref(false) // 默认密码隐藏

// 聚焦状态管理
const emailFocused = ref(false)
const passwordFocused = ref(false)

// 邮箱注册状态
const emailNotRegistered = ref(false)

// 验证规则
const emailPattern = /.+@.+\..+/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+[\]{};:,.<>?/~`]).{8,}$/  // 至少8位，包含大小写字母、数字和特殊符号

// 实时验证状态
const emailValid = computed(() => {
  if (!email.value) return null
  return emailPattern.test(email.value)
})

const passwordValid = computed(() => {
  if (!password.value) return null
  return passwordPattern.test(password.value)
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

const passwordHintText = computed(() => {
  if (!passwordFocused.value) return ''
  if (passwordValid.value === false) {
    return t('auth.passwordLengthError')
  }
  return t('auth.passwordLengthError')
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
    case 'password':
      passwordFocused.value = true
      break
  }
}

const handleBlur = (field) => {
  switch (field) {
    case 'email':
      emailFocused.value = false
      checkEmailRegistration()
      break
    case 'password':
      passwordFocused.value = false
      break
  }
}

// 检查并填充注册的账户信息
const loadRegisteredAccount = () => {
  try {
    // 首先检查是否是重置密码后的登录
    const isAfterPasswordReset = sessionStorage.getItem('afterPasswordReset') === 'true'
    const resetEmail = sessionStorage.getItem('resetEmail')
    
    if (isAfterPasswordReset && resetEmail) {
      console.log('🔄 检测到重置密码后的登录，自动填充邮箱:', resetEmail)
      email.value = resetEmail
      // 清除重置密码标记，但保留邮箱用于显示
      sessionStorage.removeItem('afterPasswordReset')
      // 不清除resetEmail，让用户可以看到邮箱
    } else {
      // 检查注册账户信息
      const registeredAccount = localStorage.getItem('registeredAccount')
      if (registeredAccount) {
        const accountData = JSON.parse(registeredAccount)
        email.value = accountData.email || ''
        password.value = accountData.password || ''
        
        // 清除存储的账户信息，避免重复使用
        localStorage.removeItem('registeredAccount')
      }
    }
  } catch (error) {
    // 静默处理错误
  }
}

// 页面加载时检查注册账户信息
onMounted(() => {
  loadRegisteredAccount()
  
  // 设置初始语言方向
  const savedLocale = localStorage.getItem('locale') || 'en'
  if (savedLocale === 'ar') {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  } else {
    document.documentElement.dir = 'ltr'
    document.documentElement.lang = savedLocale
  }
  
  // 处理自动填充样式
  const inputs = document.querySelectorAll('.form-input')
  inputs.forEach(input => {
    // 强制设置样式
    const forceStyle = () => {
      input.style.setProperty('background-color', 'rgba(255, 255, 255, 0.05)', 'important')
      input.style.setProperty('color', '#FFFFFF', 'important')
      input.style.setProperty('-webkit-text-fill-color', '#FFFFFF', 'important')
      input.style.setProperty('border', 'none', 'important')
      input.style.setProperty('outline', 'none', 'important')
    }
    
    // 监听输入事件，确保样式正确
    input.addEventListener('input', forceStyle)
    
    // 监听焦点事件
    input.addEventListener('focus', forceStyle)
    
    // 监听变化事件
    input.addEventListener('change', forceStyle)
    
    // 定期检查并强制应用样式（处理延迟的自动填充）
    setInterval(forceStyle, 100)
    
    // 初始应用样式
    forceStyle()
  })
})

// 2FA 模态框状态
const twoFAVisible = ref(false)
const twoFAAvailableMethods = ref([])
const twoFARequiredCount = ref(1)
const twoFARemainingCount = ref(1)
const twoFAVerifiedMethods = ref([])




// 方法
const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const handleSignIn = async () => {
  // 基本验证
  if (!email.value || !password.value) {
    alert($t('auth.fillEmailPassword'))
    return
  }
  
  try {
    console.log('🚀 开始登录流程...')
    console.log('📧 登录邮箱:', email.value)
    console.log('🔑 密码长度:', password.value.length)
    
    // 调用认证服务进行登录
    const loginData = await authService.login(email.value, password.value)
    console.log('📥 收到登录数据:', loginData)
    
    // 处理登录响应
    const result = authService.handleLoginResponse(loginData)
    console.log('📊 处理后的结果:', result)
    
    // 详细调试信息
    console.log('🔍 详细调试信息:', {
      loginDataSuccess: loginData.success,
      loginDataMessage: loginData.message,
      loginDataData: loginData.getData(),
      resultSuccess: result.success,
      resultRequires2FA: result.requires2FA,
      resultAvailableMethods: result.availableMethods
    })
    
    // 检查是否需要2FA认证（包括message字段检查）
    const needs2FA = result.requires2FA || result.message === '2FA verification required';
    
    if (needs2FA) {
      // 需要2FA认证（密码正确但需要二次验证）
      console.log('🔐 需要2FA验证:', {
        availableMethods: result.availableMethods,
        requiredCount: result.requiredMethodsCount,
        remainingCount: result.remainingRequiredCount,
        verifiedMethods: result.verifiedMethods,
        message: result.message
      })
      
      // 强制进入2FA认证流程
      console.log('🚀 强制进入2FA认证流程')
      
      console.log('🔐 2FA验证条件检查:', {
        resultRequires2FA: result.requires2FA,
        resultSuccess: result.success,
        availableMethodsLength: result.availableMethods ? result.availableMethods.length : 0
      })
      
      // 处理可用的2FA方法（只支持EMAIL和TOTP）
      const methods = (result.availableMethods || [])
        .map((method) => {
          // 统一转换为大写，兼容不同的命名格式
          const methodStr = String(method).toUpperCase()
          if (methodStr.includes('EMAIL')) return 'EMAIL_VERIFY_CODE'
          if (methodStr.includes('TOTP')) return 'TOTP_CODE'
          return methodStr
        })
        .filter(method => ['EMAIL_VERIFY_CODE', 'TOTP_CODE'].includes(method))

      console.log('🔐 处理后的2FA方法:', methods)

      // 设置2FA模态框数据
      twoFAAvailableMethods.value = methods
      twoFARequiredCount.value = result.requiredMethodsCount || 1
      twoFARemainingCount.value = result.remainingRequiredCount || 1
      twoFAVerifiedMethods.value = result.verifiedMethods || []

      console.log('🔐 2FA模态框数据设置完成:', {
        visible: twoFAVisible.value,
        availableMethods: twoFAAvailableMethods.value,
        requiredCount: twoFARequiredCount.value,
        remainingCount: twoFARemainingCount.value,
        verifiedMethods: twoFAVerifiedMethods.value
      })
      
      // 显示2FA模态框
      twoFAVisible.value = true
      console.log('🔐 2FA模态框已显示，visible =', twoFAVisible.value)
      
      // 强制设置所有必要的状态
      console.log('🔐 强制设置2FA模态框状态')
      twoFAVisible.value = true
      // 不要重复设置availableMethods，保持第278行设置的值
      // twoFAAvailableMethods.value = methods.length > 0 ? methods : ['EMAIL_VERIFY_CODE']
      twoFARequiredCount.value = result.requiredMethodsCount || 1
      twoFARemainingCount.value = result.remainingRequiredCount || 1
      twoFAVerifiedMethods.value = result.verifiedMethods || []
      
      // 强制确保模态框显示
      console.log('🔐 强制确保2FA模态框显示')
      setTimeout(() => {
        if (!twoFAVisible.value) {
          console.log('⚠️ 模态框未显示，重新设置')
          twoFAVisible.value = true
        }
      }, 0)
      
      // 强制触发Vue更新
      await nextTick()
      console.log('🔐 nextTick后2FA模态框状态:', {
        visible: twoFAVisible.value,
        modalElement: document.querySelector('.modal-overlay')
      })
      
      // 添加延迟检查，确保模态框正确显示
      setTimeout(() => {
        console.log('🔐 延迟检查2FA模态框状态:', {
          visible: twoFAVisible.value,
          modalElement: document.querySelector('.modal-overlay'),
          modalContent: document.querySelector('.modal-container')
        })
        
        // 如果模态框仍然没有显示，强制显示
        if (!document.querySelector('.modal-overlay')) {
          console.log('⚠️ 模态框未显示，强制显示')
          twoFAVisible.value = true
          // 保持之前设置的availableMethods，不要强制覆盖为只有EMAIL
          // twoFAAvailableMethods.value = ['EMAIL_VERIFY_CODE']
          twoFARequiredCount.value = 1
          twoFARemainingCount.value = 1
          twoFAVerifiedMethods.value = []
        }
      }, 100)
      
      return
    } else if (result.success) {
      // 登录完全成功，无需2FA
      console.log('✅ 登录成功，跳转到仪表板')
      
      // 清理重置密码相关的标记
      sessionStorage.removeItem('resetEmail')
      
      // 广播登录成功事件
      window.dispatchEvent(new CustomEvent('userLoggedIn'))
      
      sessionStorage.setItem('fromLogin', 'true')
      router.push('/dashboard')
      return
    }

    // 登录失败
    console.log('❌ 登录失败:', result.message)
    alert(result.message || $t('auth.loginFailed'))
  } catch (error) {
    console.error('❌ 登录错误:', error)
    
    // 显示详细的错误信息
    let errorMessage = '登录失败，请稍后重试'
    
    if (error.code === 'NETWORK_TIMEOUT') {
      errorMessage = '网络连接超时，请检查后端服务是否启动'
    } else if (error.code === 'NETWORK_ERROR') {
      errorMessage = '网络连接失败，请检查网络设置'
    } else if (error.code === 'UNAUTHORIZED') {
      errorMessage = '邮箱或密码错误'
    } else if (error.message) {
      errorMessage = error.message
    }
    
    // 特别处理服务端未启动的情况
    if (error.code === 'NETWORK_TIMEOUT' || error.code === 'NETWORK_ERROR') {
      errorMessage = '无法连接到服务器，请确保后端服务已启动 '
    }
    
    alert(errorMessage)
  }
}

const goToForgotPassword = () => {
  router.push('/forgot-password')
}

const goToRegister = () => {
  router.push('/register')
}

const goToHome = () => {
  router.push('/home')
}

// 2FA相关方法
const handle2FAClose = () => {
  twoFAVisible.value = false
}

const handle2FASuccess = async (result) => {
  try {
    console.log('✅ 2FA验证完全成功:', result)
    
    // 关闭2FA模态框
    twoFAVisible.value = false
    
    let userInfo = null
    
    // 首先尝试从2FA响应中获取用户信息
    if (result && result.data && result.data.userInfo) {
      console.log('📥 从2FA响应中获取用户信息:', result.data.userInfo)
      userInfo = result.data.userInfo
    } else {
      // 如果2FA响应中没有用户信息，尝试调用API获取
      try {
        userInfo = await authService.getCurrentUser()
        console.log('📥 从API获取到用户信息:', userInfo)
      } catch (apiError) {
        console.error('❌ API获取用户信息失败:', apiError)
      }
    }
    
    // 如果仍然没有用户信息，创建一个基本的用户信息
    if (!userInfo) {
      console.log('⚠️ 无法获取用户信息，创建基本用户信息')
      userInfo = {
        id: Date.now(),
        username: email.value.split('@')[0] || 'user',
        email: email.value,
        nickname: email.value.split('@')[0] || 'User',
        authorities: ['ROLE_USER']
      }
    }
    
    // 保存用户信息到本地存储
    authService.saveUserInfo(userInfo)
    console.log('💾 用户信息已保存到本地存储:', userInfo)

    // 不缓存 userName，仅通过事件通知导航栏即时更新（可选）
    try {
      if (userInfo && userInfo.username) {
        window.dispatchEvent(new CustomEvent('userNameUpdated', { detail: { userName: userInfo.username } }))
      }
    } catch (e) {
      // 忽略本地异常
    }
    
    // 广播登录成功事件
    window.dispatchEvent(new CustomEvent('userLoggedIn'))
    
    // 设置登录标记并跳转到仪表板
    sessionStorage.setItem('fromLogin', 'true')
    console.log('🚀 跳转到仪表板')
    router.push('/dashboard')
    
  } catch (error) {
    console.error('❌ 2FA成功处理失败:', error)
    alert($t('auth.twoFASuccessButProcessFailed'))
    // 即使处理失败，也要关闭模态框
    twoFAVisible.value = false
  }
}

const handle2FAPartialSuccess = (result) => {
  console.log('🔄 2FA部分成功:', result)
  
  // 更新2FA状态（从服务器响应中获取更新的状态）
  if (result.data) {
    const data = result.data
    twoFARemainingCount.value = data.remainingRequiredCount || twoFARemainingCount.value
    twoFAVerifiedMethods.value = data.verifiedMethods || twoFAVerifiedMethods.value
    
    console.log('🔄 更新2FA状态:', {
      remainingCount: twoFARemainingCount.value,
      verifiedMethods: twoFAVerifiedMethods.value
    })
  }
}






</script>

<style scoped>
.login-container {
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
  left: -200px;
  top: 200px;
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
}

.polygon-decoration svg {
  width: 100%;
  height: 100%;
}

.backdrop-blur {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(300px);
}

.login-card {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 380px;
  height: 520px;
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
  width: 380px;
  height: 520px;
  border-radius: 40px;
  overflow: hidden;
}

.card-background {
  position: absolute;
  left: 0;
  top: 0;
  width: 380px;
  height: 520px;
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
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.polygon-light {
  position: absolute;
  left: 452.84px;
  top: 158.55px;
  width: 237.68px;
  height: 262.02px;
  background: #FFFDF0;
  filter: blur(100.62px);
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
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
  left: 102px;
  top: 22px;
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

.logo-accent {
  position: absolute;
  left: 58px;
  top: -42px;
  width: 59px;
  height: 200px;
  background: linear-gradient(180deg, #000000 0%, #666666 100%);
  border: 1px solid;
  border-image: linear-gradient(180deg, #FFFFFF 0%, #000000 100%) 1;
}

.login-form {
  position: absolute;
  left: 28px;
  top: 132px;
  width: 324px;
  display: flex;
  flex-direction: column;
  gap: 24px;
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
  width: 324px;
  height: 34px;
}

.form-input {
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.05) !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
  border: none !important;
  border-radius: 5.23px;
  padding: 0 40px 0 11px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14.95px;
  line-height: 1.21;
  color: #FFFFFF !important;
  outline: none !important;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  /* 防止自动填充样式 */
  -webkit-text-fill-color: #FFFFFF !important;
  caret-color: #FFFFFF !important;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.3) !important;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.3) !important;
}

.form-input:focus {
  background: rgba(255, 255, 255, 0.05) !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
  border: none !important;
  color: #FFFFFF !important;
  outline: none !important;
  -webkit-text-fill-color: #FFFFFF !important;
}

.form-input:focus::placeholder {
  color: rgba(255, 255, 255, 0.3) !important;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.3) !important;
}

.form-input:hover {
  background: rgba(255, 255, 255, 0.08) !important;
  background-color: rgba(255, 255, 255, 0.08) !important;
}

.form-input:active {
  background: rgba(255, 255, 255, 0.05) !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
}

/* 验证状态样式 - 在输入框外面显示红色边框 */
.input-wrapper.input-invalid {
  border: 1px solid #F44336 !important;
  border-radius: 5.23px;
}

/* 聚焦状态下的验证样式 */
.input-wrapper.input-invalid:focus-within {
  border: 1px solid #F44336 !important;
}

/* 处理浏览器自动填充样式 - 强力覆盖 */
.form-input:-webkit-autofill,
.form-input:-webkit-autofill:hover,
.form-input:-webkit-autofill:focus,
.form-input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 1000px rgba(255, 255, 255, 0.05) inset !important;
  -webkit-text-fill-color: #FFFFFF !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
  background-image: none !important;
  border: none !important;
  outline: none !important;
  transition: background-color 5000s ease-in-out 0s !important;
}

/* 确保自动填充时placeholder仍然半透明 */
.form-input:-webkit-autofill::placeholder,
.form-input:-webkit-autofill:hover::placeholder,
.form-input:-webkit-autofill:focus::placeholder,
.form-input:-webkit-autofill:active::placeholder {
  color: rgba(255, 255, 255, 0.3) !important;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.3) !important;
}

/* 处理Firefox自动填充样式 */
.form-input:-moz-autofill,
.form-input:-moz-autofill:focus {
  background-color: rgba(255, 255, 255, 0.05) !important;
  color: #FFFFFF !important;
  border: none !important;
  box-shadow: none !important;
}

/* 全局自动填充样式覆盖 - 最强力的解决方案 */
.login-container input[type="email"]:-webkit-autofill,
.login-container input[type="password"]:-webkit-autofill,
.login-container input[type="text"]:-webkit-autofill,
.login-container .form-input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px rgba(255, 255, 255, 0.05) inset !important;
  -webkit-text-fill-color: #FFFFFF !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
  background-image: none !important;
  border: none !important;
  outline: none !important;
  transition: background-color 5000s ease-in-out 0s !important;
  animation: none !important;
}

.login-container input[type="email"]:-webkit-autofill:hover,
.login-container input[type="password"]:-webkit-autofill:hover,
.login-container input[type="text"]:-webkit-autofill:hover,
.login-container .form-input:-webkit-autofill:hover {
  -webkit-box-shadow: 0 0 0 1000px rgba(255, 255, 255, 0.05) inset !important;
  -webkit-text-fill-color: #FFFFFF !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
}

.login-container input[type="email"]:-webkit-autofill:focus,
.login-container input[type="password"]:-webkit-autofill:focus,
.login-container input[type="text"]:-webkit-autofill:focus,
.login-container .form-input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px rgba(255, 255, 255, 0.05) inset !important;
  -webkit-text-fill-color: #FFFFFF !important;
  background-color: rgba(255, 255, 255, 0.05) !important;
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
}

.toggle-password img {
  width: 100%;
  height: 100%;
  filter: brightness(0) invert(1);
}

.forgot-password {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 10.47px;
  line-height: 1.21;
  color: #00BFFF;
  text-decoration: none;
  margin-top: 5px;
}

.signup-link {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 10.47px;
  line-height: 1.21;
  color: #00BFFF;
  text-decoration: none;
  margin-top: 8px;
  display: block;
  text-align: center;
  cursor: pointer;
  transition: color 0.3s ease;
}

.signup-link:hover {
  color: #0099CC;
}

.action-section {
  position: absolute;
  left: 40px;
  top: 415px;
  width: 300px;
  height: 65.15px;
}

.signin-button {
  position: relative;
  width: 300px;
  height: 44px;
  border: none;
  border-radius: 7.48px;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s ease;
}

.signin-button:hover {
  transform: translateY(-2px);
}

.button-background {
  position: absolute;
  left: 0;
  top: 0;
  width: 300px;
  height: 44px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border-radius: 7.48px;
  box-shadow: 0px 0px 11.21px 0px rgba(255, 215, 0, 0.5);
}

.button-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: auto;
  height: 24px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1.21;
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.signup-text {
  position: absolute;
  left: 59px;
  top: 52.15px;
  width: 181px;
  height: 13px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 10.47px;
  line-height: 1.21;
  color: #00BFFF;
  margin: 0;
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.signup-text:hover {
  text-decoration: underline;
  color: #0099CC;
}

.copyright {
  position: absolute;
  left: 50%;
  bottom: 20px;
  width: 400px;
  height: 17px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.21;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  transform: translateX(-50%);
  z-index: 5;
}








/* 响应式设计 */
@media (max-width: 768px) {
  .login-card {
    width: 90vw;
    max-width: 380px;
    height: auto;
    min-height: 520px;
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