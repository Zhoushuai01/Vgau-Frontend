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
        <img src="/src/assets/images/logo1.png" alt="VeriGold Logo" class="logo-image" />
      </div>
    </div>
    
    <!-- 登录表单 -->
    <div class="login-form">
      <!-- Email输入框 -->
      <div class="form-group">
        <label class="form-label">Email</label>
        <div class="input-wrapper">
          <input 
            type="email" 
            class="form-input" 
            placeholder="Please enter your email"
            v-model="email"
          />
        </div>
      </div>
      
      <!-- Password输入框 -->
      <div class="form-group">
        <label class="form-label">Password</label>
        <div class="input-wrapper">
          <input 
            :type="showPassword ? 'text' : 'password'"
            class="form-input" 
            placeholder="Please enter your password"
            v-model="password"
          />
          <button class="toggle-password" @click="togglePassword">
            <img :src="showPassword ? showIcon : hideIcon" alt="Toggle password" />
          </button>
        </div>
        <a href="#" @click.prevent="goToForgotPassword" class="forgot-password">Password forgotten?</a>
      </div>
    </div>
    
    <!-- 登录按钮和注册链接 -->
    <div class="action-section">
      <button class="signin-button" @click="handleSignIn">
        <div class="button-background"></div>
        <span class="button-text">Sign in</span>
      </button>
      <span class="signup-link" @click="goToRegister">Don't have an account? Sign up now</span>
    </div>
    
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      版权隐私协议    © 2024 GOLD Pegged. All rights reserved
    </div>
    
    <!-- 演示链接 -->
    <div class="demo-link">
      <a href="/twofa-demo" class="demo-btn">查看2FA验证模态框演示</a>
    </div>
                 
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import hideIcon from '../assets/hide-icon.svg'
import showIcon from '../assets/show-icon.svg'
import { ApiClient, ApiErrorHandler } from '../utils/ApiClient'
import TwoFactorAuthModal from '../components/TwoFactorAuthModal.vue'

const router = useRouter()

// 响应式数据
const email = ref('')
const password = ref('')
const showPassword = ref(false) // 默认密码隐藏

// 2FA 模态框
const twoFAVisible = ref(false)
const twoFAAvailableMethods = ref(['EMAIL_VERIFY_CODE','TOTP_CODE'])

// 方法
const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const handleSignIn = async () => {
  // 基本验证
  if (!email.value || !password.value) {
    alert('请填写邮箱和密码')
    return
  }
  
  try {
    // 使用 axios 实例直接调用后端登录接口
    const res = await ApiClient.post('/api/auth/login', {
      email: email.value,
      password: password.value
    })

    const data = res?.data?.data
    // 依据接口文档 LoginResponse:
    // - loginSuccess: boolean
    // - requires2FA: boolean
    // - availableMethods: string[] (例如: ['EMAIL_VERIFY_CODE','TOTP_CODE','BACKUP_CODE'])

    if (data?.loginSuccess && !data?.requires2FA) {
      // 无需2FA，直接登录成功
      localStorage.setItem('userEmail', email.value)
      sessionStorage.setItem('fromLogin', 'true')
      router.push('/dashboard')
      return
    }

    if (data?.requires2FA) {
      // 需要2FA，展示2FA模态框
      const methods = (data?.availableMethods || [])
        .map((m) => {
          // 兼容后端示例小写命名
          const s = String(m).toUpperCase()
          if (s.includes('EMAIL')) return 'EMAIL_VERIFY_CODE'
          if (s.includes('TOTP')) return 'TOTP_CODE'
          if (s.includes('BACKUP')) return 'BACKUP_CODE'
          return s
        })
        .filter(Boolean)

      // 仅支持Email/TOTP两类在UI上选择；备用码可通过手动扩展
      twoFAAvailableMethods.value = methods.filter((m) => ['EMAIL_VERIFY_CODE','TOTP_CODE'].includes(m))
      twoFAVisible.value = true
      return
    }

    // 兜底：当loginSuccess=false且未标记requires2FA
    alert(data?.message || '登录失败')
  } catch (error) {
    alert(ApiErrorHandler.getErrorMessage(error))
  }
}

const goToForgotPassword = () => {
  router.push('/forgot-password')
}

const goToRegister = () => {
  router.push('/register')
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

.input-wrapper {
  position: relative;
  width: 324px;
  height: 34px;
}

.form-input {
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 5.23px;
  padding: 0 40px 0 11px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14.95px;
  line-height: 1.21;
  color: #FFFFFF;
  outline: none;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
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

.demo-link {
  position: absolute;
  left: 50%;
  bottom: 50px;
  transform: translateX(-50%);
  z-index: 5;
}

.demo-btn {
  display: inline-block;
  padding: 8px 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.demo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  color: white;
  text-decoration: none;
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