<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <nav class="navbar">
      <div class="navbar-brand">
        <img src="../assets/logo.png" alt="VeriGold" class="logo">
      </div>
      
      <div class="navbar-buttons">
        <button class="btn btn-dapp" @click="goToDapp">Dapp</button>
        <!-- 未登录状态：显示登录和注册按钮 -->
        <template v-if="!isLoggedIn">
          <button class="btn btn-login" @click="goToLogin">{{ $t('home.login') }}</button>
          <button class="btn btn-register" @click="goToRegister">{{ $t('home.register') }}</button>
        </template>
        <!-- 已登录状态：显示登出按钮 -->
        <template v-else>
          <button class="btn btn-logout" @click="handleLogout">{{ $t('home.logout') }}</button>
        </template>
        <div class="language-container" @mouseenter="handleLanguageContainerEnter" @mouseleave="handleLanguageContainerLeave">
          <button class="btn btn-language">{{ $t('common.language') }}</button>
          <!-- 语言选择下拉框 -->
          <div v-if="showLanguageDropdown" class="language-dropdown" @mouseenter="handleLanguageDropdownEnter" @mouseleave="handleLanguageDropdownLeave">
            <div class="language-option" @click="selectLanguage('English')">English</div>
            <div class="language-option" @click="selectLanguage('Arabic')">اللغة العربية</div>
            <div class="language-option" @click="selectLanguage('French')">Français</div>
            <div class="language-option" @click="selectLanguage('Traditional Chinese')">繁體中文</div>
            <div class="language-option" @click="selectLanguage('Portuguese')">português</div>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <div class="content-wrapper">
        <!-- 左侧文字内容 -->
        <div class="text-section">
          <h1 class="main-title" v-html="$t('home.mainTitle')">
          </h1>
          
          <p class="subtitle">
            {{ $t('home.subtitle') }}
          </p>
          
          <p class="description" v-html="$t('home.description')">
          </p>
          
          <div class="action-buttons">
            <button class="btn-primary" @click="goToDashboard">{{ $t('home.buyVGAU') }}</button>
            <button class="btn-secondary">{{ $t('home.whitepaper') }}</button>
          </div>
        </div>
        
        <!-- 右侧动画区域 -->
        <div class="animation-section">
          <img src="../assets/home/顶部动画.gif" alt="Gold Animation" class="main-animation">
        </div>
      </div>
      <section class="stats-section">
      <div class="stats-container">
        <div class="stat-card">
          <div class="stat-number">561,103</div>
          <div class="stat-label">{{ $t('home.totalTVL') }}</div>
        </div>
         <!-- 统计卡片区域 -->
        <div class="stat-card">
          <div class="stat-number">561,103</div>
          <div class="stat-label">{{ $t('home.totalGoldStaked') }}</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-number">561,103</div>
          <div class="stat-label">{{ $t('home.totalGoldTrading') }}</div>
        </div>
      </div>
    </section>
    
    <!-- Instant Gold Redemption 区域 -->
    <section class="redemption-section">
      <div class="redemption-container">
        <!-- 左侧内容 -->
        <div class="redemption-content">
          <h2 class="redemption-title">{{ $t('home.instantRedemption') }}</h2>
          <p class="redemption-subtitle">{{ $t('home.redemptionSubtitle') }}</p>
          <div class="redemption-button">
            <button class="redemption-btn" @click="goToDashboard">
              <span class="btn-text">{{ $t('home.applyNow') }}</span>
              <span class="btn-arrow">→</span>
            </button>
          </div>
        </div>
        
        <!-- 右侧动画区域 -->
        <div class="redemption-animation">
          <img src="../assets/home/动画.gif" alt="3D Gold Animation" class="redemption-gif">
        </div>
      </div>
    </section>
    
    <!-- Four Key Advantages of DAO 区域 -->
    <section class="advantages-section">
      <div class="advantages-container">
        <div class="advantages-content">
          <h2 class="advantages-title">{{ $t('home.fourAdvantages') }}</h2>
          <p class="advantages-subtitle">{{ $t('home.advantagesSubtitle') }}</p>
          <p class="advantages-description">{{ $t('home.advantagesDescription') }}</p>
          <div class="advantages-button">
            <button class="advantages-btn" @click="goToDashboard">
              <span class="btn-text">{{ $t('home.buyVGAU') }}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Four Cards 区域 -->
    <section class="cards-section">
      <div class="cards-container">
        <div class="card">
          <div class="card-animation">
            <img src="../assets/home/金砖拟物化设计 1.png" alt="Gold Bar 1" class="card-gif">
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ $t('home.natureOfGold') }}</h3>
            <p class="card-description">{{ $t('home.natureDescription') }}</p>
          </div>
        </div>
        
        <div class="card">
          <div class="card-animation">
            <img src="../assets/home/金砖拟物化设计2.png" alt="Gold Bar 2" class="card-gif">
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ $t('home.borderlessTransfer') }}</h3>
            <p class="card-description">{{ $t('home.borderlessDescription') }}</p>
          </div>
        </div>
        
        <div class="card">
          <div class="card-animation">
            <img src="../assets/home/金砖拟物化设计3.png" alt="Gold Bar 3" class="card-gif">
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ $t('home.blockchainTech') }}</h3>
            <p class="card-description">{{ $t('home.blockchainDescription') }}</p>
          </div>
        </div>
        
        <div class="card">
          <div class="card-animation">
            <img src="../assets/home/金砖拟物化设计4.png" alt="Gold Bar 4" class="card-gif">
          </div>
          <div class="card-content">
            <h3 class="card-title">{{ $t('home.tripleSafeguard') }}</h3>
            <p class="card-description">{{ $t('home.safeguardDescription') }}</p>
          </div>
        </div>
      </div>
         </section>
     
     <!-- Footer 区域 -->
     <footer class="footer">
       <div class="footer-container">
         <!-- 左侧内容 -->
         <div class="footer-left">
           <div class="footer-slogan">
             {{ $t('home.footerSlogan') }}
           </div>
           <div class="footer-logo">
             <img src="../assets/home/底部logo.png" alt="VeriGold" class="footer-logo-img">
           </div>
         </div>
         
         <!-- 右侧导航链接 -->
         <div class="footer-nav">
           <div class="nav-column">
             <h4 class="nav-title">{{ $t('home.aboutUs') }}</h4>
             <ul class="nav-links">
               <li><a href="#" class="nav-link">{{ $t('home.transparency') }}</a></li>
               <li><a href="#" class="nav-link">{{ $t('home.reviewCustody') }}</a></li>
             </ul>
           </div>
           
                       <div class="nav-column">
              <h4 class="nav-title">{{ $t('home.legalTerms') }}</h4>
              <ul class="nav-links">
                <li><a href="#" class="nav-link">{{ $t('home.reportReserve') }}</a></li>
              </ul>
            </div>
           
           <div class="nav-column">
             <h4 class="nav-title">{{ $t('home.whitepaper') }}</h4>
             <ul class="nav-links">
               <li><a href="#" class="nav-link">{{ $t('home.relatedDocs') }}</a></li>
             </ul>
           </div>
           
           <div class="nav-column">
             <h4 class="nav-title">{{ $t('home.contactUs') }}</h4>
             <ul class="nav-links">
               <li><a href="#" class="nav-link">{{ $t('home.mediaAssets') }}</a></li>
             </ul>
           </div>
         </div>
       </div>
       
       <!-- 底部版权和图标 -->
       <div class="footer-bottom">
         <div class="footer-bottom-container">
           <div class="copyright">
             {{ $t('home.copyright') }}
           </div>
           <div class="social-icons">
             <a href="#" class="social-icon">
               <img src="../assets/home/Vector.png" alt="X" class="social-icon-img x-icon">
             </a>
             <a href="#" class="social-icon">
               <img src="../assets/home/email.png" alt="Email" class="social-icon-img" style="filter: none; opacity: 1; width: 24px; height: 24px;">
             </a>
           </div>
         </div>
       </div>
     </footer>
     </main>
     
   </div>
 </template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import authService from '../services/authService'

// 语言选择下拉框状态
const showLanguageDropdown = ref(false)
let hideTimeout = null

// 登录状态
const isLoggedIn = ref(false)

// 获取路由实例和i18n实例
const router = useRouter()
const { locale } = useI18n()

// 导航到登录页面的方法
const goToLogin = () => {
  router.push('/login')
}

// 导航到注册页面的方法
const goToRegister = () => {
  router.push('/register')
}

// 导航到Dashboard页面的方法
const goToDashboard = () => {
  router.push('/dashboard')
}

// 导航到Dapp页面的方法
const goToDapp = () => {
  window.open('https://dapp.verigold.ai/', '_blank')
}

// 登出功能
const handleLogout = async () => {
  try {
    console.log('🚪 开始执行登出...')
    
    // 调用authService的logout方法
    await authService.logout()
    
    // 更新登录状态
    isLoggedIn.value = false
    
    console.log('✅ 登出成功')
    
    // 可以显示成功消息或重定向到首页
    // 这里可以选择刷新页面或显示提示
    window.location.reload()
    
  } catch (error) {
    console.error('❌ 登出失败:', error)
    
    // 即使API调用失败，也要清理本地状态
    isLoggedIn.value = false
    window.location.reload()
  }
}

// 处理语言容器进入事件
const handleLanguageContainerEnter = () => {
  if (hideTimeout) {
    clearTimeout(hideTimeout)
    hideTimeout = null
  }
  showLanguageDropdown.value = true
}

// 处理语言容器离开事件
const handleLanguageContainerLeave = () => {
  hideTimeout = setTimeout(() => {
    showLanguageDropdown.value = false
  }, 150)
}

// 处理语言下拉框进入事件
const handleLanguageDropdownEnter = () => {
  if (hideTimeout) {
    clearTimeout(hideTimeout)
    hideTimeout = null
  }
  showLanguageDropdown.value = true
}

// 处理语言下拉框离开事件
const handleLanguageDropdownLeave = () => {
  hideTimeout = setTimeout(() => {
    showLanguageDropdown.value = false
  }, 150)
}

// 选择语言
const selectLanguage = (language) => {
  console.log('Selected language:', language)
  
  // 语言映射
  const languageMap = {
    'English': 'en',
    'Arabic': 'ar', 
    'French': 'fr',
    'Traditional Chinese': 'zh-TW',
    'Portuguese': 'pt'
  }
  
  // 获取对应的locale代码
  const newLocale = languageMap[language]
  if (newLocale) {
    // 切换语言
    locale.value = newLocale
    // 保存到localStorage
    localStorage.setItem('locale', newLocale)
    
    // 处理RTL语言（阿拉伯语）
    if (newLocale === 'ar') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'ar'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = newLocale
    }
    
    console.log('Language switched to:', newLocale)
  }
  
  showLanguageDropdown.value = false
  if (hideTimeout) {
    clearTimeout(hideTimeout)
    hideTimeout = null
  }
}

// 页面加载时设置初始语言方向和检查登录状态
onMounted(() => {
  // 设置语言方向
  const savedLocale = localStorage.getItem('locale') || 'en'
  if (savedLocale === 'ar') {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  } else {
    document.documentElement.dir = 'ltr'
    document.documentElement.lang = savedLocale
  }
  
  // 检查登录状态
  checkLoginStatus()
})

// 检查登录状态
const checkLoginStatus = () => {
  isLoggedIn.value = authService.isLoggedIn()
  console.log('🔍 检查登录状态:', isLoggedIn.value)
}
</script>

<style scoped>
.home-container {
  width: 100%;
  background: #000000;
  color: #FFFFFF;
  font-family: 'Inter', sans-serif;
  /* 移除 overflow-x: hidden 和 flex 布局，允许正常滚动 */
}

/* 导航栏样式 */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: #1A1A1A;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  z-index: 1000;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  height: 40px;
  width: auto;
}

.navbar-buttons {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
}

.btn-dapp {
  background: #2A2A2A;
  color: #FFFFFF;
}

.btn-dapp:hover {
  background: #3A3A3A;
  transform: translateY(-2px);
}

.btn-login, .btn-register, .btn-language, .btn-logout {
  background: #FFFFFF;
  color: #000000;
}

.btn-login:hover, .btn-register:hover, .btn-language:hover, .btn-logout:hover {
  background: #000000;
  color: #FFFFFF;
  transform: translateY(-2px);
}

/* 登出按钮样式 - 与其他按钮保持一致 */
.btn-logout {
  background: #FFFFFF;
  color: #000000;
}

.btn-logout:hover {
  background: #000000;
  color: #FFFFFF;
  transform: translateY(-2px);
}

/* 语言选择下拉框样式 */
.language-container {
  position: relative;
  display: inline-block;
}

.language-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: rgba(26, 26, 26, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  min-width: 220px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  z-index: 1001;
  overflow: hidden;
  padding: 8px 0;
  animation: fadeInDown 0.2s ease-out;
}

/* 阿拉伯语时下拉框向右移动 */
[dir="rtl"] .language-dropdown {
  right: auto;
  left: 0;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.language-option {
  padding: 14px 20px;
  color: #FFFFFF;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
  line-height: 1.4;
  position: relative;
}

.language-option:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #FFD700;
  transform: translateX(4px);
}

.language-option:first-child {
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
}

.language-option:last-child {
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .language-dropdown {
    min-width: 200px;
    right: -50px;
  }
  
  /* 阿拉伯语时在移动端也调整位置 */
  [dir="rtl"] .language-dropdown {
    right: auto;
    left: -50px;
  }
  
  .language-option {
    padding: 12px 16px;
    font-size: 13px;
  }
}

/* 主要内容区域 */
.main-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 70px;
  padding-bottom: 4rem;
  min-height: 100vh;
  /* 确保主要内容区域有足够高度 */
}

.content-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1400px;
  width: 100%;
  padding: 0 2rem;
  gap: 4rem;
}

/* 左侧文字内容 */
.text-section {
  flex: 1;
  max-width: 600px;
}

.main-title {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: #FFFFFF;
}

.highlight {
  color: #FFD700;
  font-weight: 800;
}

.subtitle {
  font-size: 1.5rem;
  font-weight: 400;
  color: #CCCCCC;
  margin-bottom: 2rem;
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  color: #AAAAAA;
  margin-bottom: 3rem;
}

.action-buttons {
  display: flex;
  gap: 1.5rem;
}

.btn-primary {
  background: #FFD700;
  color: #000000;
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #FFA500;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.3);
}

.btn-secondary {
  background: transparent;
  color: #FFFFFF;
  padding: 15px 30px;
  border: 2px solid #FFFFFF;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #FFFFFF;
  color: #000000;
  transform: translateY(-2px);
}

/* 右侧动画区域 */
.animation-section {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main-animation {
  max-width: 100%;
  height: auto;
  max-height: 600px;
  object-fit: contain;
}

/* 统计卡片区域 */
.stats-section {
  padding: 4rem 2rem;
  background: #000000;
}

.stats-container {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2.5rem 3rem;
  text-align: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  min-width: 300px;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 215, 0, 0.3);
  transform: translateY(-5px);
}

.stat-number {
  font-family: Inter;
  font-weight: 400;
  font-style: Regular;
  font-size: 20px;
  line-height: 56.04px;
  letter-spacing: 0px;
  text-align: center;
  vertical-align: middle;
  color: #FFED8A;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.1rem;
  color: #CCCCCC;
  font-weight: 400;
  line-height: 1.4;
}

/* Instant Gold Redemption 区域 */
.redemption-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.redemption-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
  backdrop-filter: blur(10px);
}

.redemption-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
}

.redemption-title {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  color: #FFFFFF;
  margin: 0;
  white-space: nowrap;
}

.redemption-subtitle {
  font-size: 1.2rem;
  font-weight: 400;
  color: #CCCCCC;
  margin: 0;
  line-height: 1.5;
  white-space: nowrap;
}

.redemption-button {
  display: flex;
  justify-content: flex-start;
  margin-top: 0.5rem;
}

.redemption-btn {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #000000;
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.redemption-btn:hover {
  background: linear-gradient(135deg, #FFA500, #FF8C00);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.redemption-animation {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.redemption-gif {
  max-width: 100%;
  height: auto;
  max-height: 400px;
  object-fit: contain;
}

/* Instant Gold Redemption 区域 */
.redemption-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.redemption-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
  backdrop-filter: blur(10px);
}

.redemption-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
}

.redemption-title {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  color: #FFFFFF;
  margin: 0;
  white-space: nowrap;
}

.redemption-subtitle {
  font-size: 1.2rem;
  font-weight: 400;
  color: #CCCCCC;
  margin: 0;
  line-height: 1.5;
  white-space: nowrap;
}

.redemption-button {
  display: flex;
  justify-content: flex-start;
  margin-top: 0.5rem;
}

.redemption-btn {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #000000;
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.redemption-btn:hover {
  background: linear-gradient(135deg, #FFA500, #FF8C00);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.redemption-animation {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.redemption-gif {
  max-width: 100%;
  height: auto;
  max-height: 400px;
  object-fit: contain;
}

/* 图文框内容区域 */
.feature-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
}

.feature-container {
  max-width: 1400px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem;
}

.feature-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.feature-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2.5rem 3rem;
  text-align: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  min-width: 300px;
}

.feature-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 215, 0, 0.3);
  transform: translateY(-5px);
}

.feature-buttons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

.apply-btn {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #000000;
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.apply-btn:hover {
  background: linear-gradient(135deg, #FFA500, #FF8C00);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

.btn-text {
  font-size: 1rem;
  font-weight: 600;
}

.btn-arrow {
  font-size: 1.2rem;
  font-weight: 700;
}

.feature-animation {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.feature-gif {
  max-width: 100%;
  height: auto;
  max-height: 600px;
  object-fit: contain;
}

/* 图文框内容区域 */
.feature-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem;
  max-width: 1400px;
  margin: 0 auto;
}

.feature-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem;
}

.feature-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2.5rem 3rem;
  text-align: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  min-width: 300px;
}

.feature-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 215, 0, 0.3);
  transform: translateY(-5px);
}

.feature-buttons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

.apply-btn {
  background: #FFD700;
  color: #000000;
  padding: 15px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.apply-btn:hover {
  background: #FFA500;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.3);
}

.btn-text {
  font-size: 1rem;
  font-weight: 600;
}

.btn-arrow {
  font-size: 1.2rem;
  font-weight: 700;
}

.feature-animation {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.feature-gif {
  max-width: 100%;
  height: auto;
  max-height: 600px;
  object-fit: contain;
}

/* Four Key Advantages of DAO 区域 */
.advantages-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.advantages-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem;
}

.advantages-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  text-align: center;
}

.advantages-title {
  font-family: Inter;
  font-weight: 700;
  font-style: Bold;
  font-size: 36px;
  line-height: 100%;
  letter-spacing: 0px;
  vertical-align: middle;
  color: #FFFFFF;
  margin: 0;
}

.advantages-subtitle {
  font-family: Inter;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  color: #CCCCCC;
  margin: 0;
  margin-bottom: 0.2rem;
}

.advantages-description {
  font-family: Inter;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  color: #AAAAAA;
  margin: 0;
  margin-top: 0;
  max-width: 800px;
  white-space: nowrap;
  display: flex;
  justify-content: center;
  align-items: center;
}

.advantages-button {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}

.advantages-btn {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #000000;
  padding: 18px 40px;
  border: none;
  border-radius: 30px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
  min-width: 200px;
  justify-content: center;
}

.advantages-btn:hover {
  background: linear-gradient(135deg, #FFA500, #FF8C00);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}

/* Four Cards 区域 */
.cards-section {
  padding: 4rem 2rem;
  background: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
}

.cards-container {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  min-height: 400px;
}

.card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 215, 0, 0.3);
  transform: translateY(-5px);
}

.card-animation {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
}

.card-gif {
  max-width: 100%;
  height: auto;
  max-height: 120px;
  object-fit: contain;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  text-align: center;
}

.card-title {
  font-family: Inter;
  font-weight: 700;
  font-style: Bold;
  font-size: 16px;
  line-height: 18px;
  letter-spacing: 0px;
  text-align: center;
  vertical-align: middle;
  color: #FFED8A;
  margin: 0;
}

.card-description {
  font-family: Inter;
  font-weight: 400;
  font-style: Regular;
  font-size: 13px;
  line-height: 16px;
  letter-spacing: 0px;
  vertical-align: middle;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  text-align: left;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .content-wrapper {
    gap: 2rem;
  }
  
  .main-title {
    font-size: 3rem;
  }
  
  .stats-container {
    gap: 1.5rem;
  }
  
  .feature-container {
    gap: 2rem;
  }
  
  .redemption-container {
    gap: 2rem;
  }
  
  .feature-container {
    gap: 2rem;
  }
  
  .advantages-container {
    padding: 2.5rem;
  }
}

@media (max-width: 968px) {
  .content-wrapper {
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
  
  .main-title {
    font-size: 2.5rem;
  }
  
  .action-buttons {
    justify-content: center;
  }
  
  .stats-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .feature-container {
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
  
  .feature-content {
    align-items: center;
  }
  
  .redemption-container {
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
  
  .redemption-content {
    align-items: center;
  }
  
  .feature-container {
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
  
  .feature-content {
    align-items: center;
  }
  
  .advantages-title {
    font-size: 2.5rem;
  }
  
  .advantages-subtitle {
    font-size: 1.3rem;
  }
  
  .advantages-description {
    font-size: 1rem;
  }
  
  .cards-section {
    padding: 3rem 2rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .cards-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  .card {
    padding: 2rem 1.5rem;
    min-height: 380px;
  }
  
  .card-title {
    font-size: 17px;
  }
  
  .card-description {
    font-size: 13px;
  }
  
  .card-gif {
    max-height: 110px;
  }
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 1rem;
  }
  
  .content-wrapper {
    padding: 0 1rem;
  }
  
  .main-title {
    font-size: 2rem;
  }
  
  .subtitle {
    font-size: 1.2rem;
  }
  
  .description {
    font-size: 1rem;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary, .btn-secondary {
    width: 200px;
  }
  
  .redemption-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .redemption-container {
    padding: 1.5rem 1rem;
  }
  
  .redemption-title {
    font-size: 2rem;
  }
  
  .redemption-subtitle {
    font-size: 1rem;
  }
  
  .redemption-btn {
    padding: 12px 24px;
    font-size: 1rem;
  }
  
  .redemption-gif {
    max-height: 350px;
  }
  
  .stats-section {
    padding: 2rem 1rem;
  }
  
  .stat-card {
    padding: 2rem 1.5rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .feature-section {
    padding: 2rem 1rem;
  }
  
  .feature-card {
    padding: 2rem 1.5rem;
    min-width: 250px;
  }
  
  .apply-btn {
    padding: 12px 24px;
    font-size: 1rem;
  }
  
  .redemption-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .redemption-container {
    padding: 1.5rem 1rem;
  }
  
  .redemption-title {
    font-size: 2rem;
  }
  
  .redemption-subtitle {
    font-size: 1rem;
  }
  
  .redemption-btn {
    padding: 12px 24px;
    font-size: 1rem;
  }
  
  .redemption-gif {
    max-height: 350px;
  }
  
  .advantages-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .advantages-container {
    padding: 1.5rem 1rem;
  }
  
  .advantages-title {
    font-size: 2rem;
  }
  
  .advantages-subtitle {
    font-size: 1.1rem;
  }
  
  .advantages-description {
    font-size: 0.9rem;
  }
  
  .advantages-btn {
    padding: 12px 24px;
    font-size: 1rem;
  }
  
  .cards-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .cards-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .card {
    padding: 1.5rem 1rem;
    min-height: 350px;
  }
  
  .card-title {
    font-size: 16px;
  }
  
  .card-description {
    font-size: 12px;
  }
  
     .card-gif {
     max-height: 100px;
   }
 }
 
 /* Footer 区域 */
 .footer {
   background: #000000;
   color: #FFFFFF;
   padding: 4rem 2rem 2rem;
   border-top: 1px solid rgba(255, 255, 255, 0.1);
 }
 
 .footer-container {
   max-width: 1400px;
   margin: 0;
   display: flex;
   justify-content: space-between;
   align-items: flex-start;
   gap: 4rem;
   margin-bottom: 3rem;
 }
 
 .footer-left {
   flex: 1;
   max-width: 400px;
 }
 
 .footer-slogan {
   font-family: Inter;
   font-weight: 400;
   font-size: 16px;
   line-height: 1.6;
   color: #FFFFFF;
   margin-bottom: 2rem;
   text-align: left;
 }
 
 .footer-logo {
   display: flex;
   align-items: center;
 }
 
 .footer-logo-img {
   height: 40px;
   width: auto;
   object-fit: contain;
 }
 
 .footer-nav {
   display: flex;
   gap: 3rem;
 }
 
 .nav-column {
   display: flex;
   flex-direction: column;
   gap: 1rem;
 }
 
 .nav-title {
   font-family: Inter;
   font-weight: 700;
   font-size: 16px;
   color: #FFFFFF;
   margin: 0;
   margin-bottom: 0.5rem;
 }
 
 .nav-links {
   list-style: none;
   padding: 0;
   margin: 0;
   display: flex;
   flex-direction: column;
   gap: 0.5rem;
 }
 
 .nav-link {
   font-family: Inter;
   font-weight: 400;
   font-size: 14px;
   color: #CCCCCC;
   text-decoration: none;
   transition: color 0.3s ease;
 }
 
 .nav-link:hover {
   color: #FFD700;
 }
 
 .footer-bottom {
   border-top: 1px solid rgba(255, 255, 255, 0.2);
   padding-top: 2rem;
 }
 
 .footer-bottom-container {
   max-width: 1400px;
   margin: 0;
   display: flex;
   justify-content: space-between;
   align-items: center;
 }
 
 .copyright {
   font-family: Inter;
   font-weight: 400;
   font-size: 14px;
   color: #AAAAAA;
 }
 
 .social-icons {
   display: flex;
   gap: 1rem;
   align-items: center;
 }
 
 .social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-icon:hover {
  transform: translateY(-2px);
}
 
 .social-icon-img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.social-icon-img.x-icon {
  filter: brightness(0) invert(1);
}
 
 /* Footer 响应式设计 */
 @media (max-width: 1200px) {
   .footer-container {
     gap: 3rem;
   }
   
   .footer-nav {
     gap: 2rem;
   }
 }
 
 @media (max-width: 968px) {
   .footer-container {
     flex-direction: column;
     gap: 3rem;
   }
   
   .footer-left {
     max-width: 100%;
   }
   
   .footer-nav {
     justify-content: space-between;
     width: 100%;
   }
   
   .nav-column {
     flex: 1;
   }
 }
 
 @media (max-width: 768px) {
   .footer {
     padding: 3rem 1rem 1.5rem;
   }
   
   .footer-container {
     gap: 2rem;
   }
   
   .footer-nav {
     flex-wrap: wrap;
     gap: 2rem;
   }
   
   .nav-column {
     min-width: 150px;
   }
   
   .footer-bottom-container {
     flex-direction: column;
     gap: 1rem;
     text-align: center;
   }
   
   .social-icons {
     justify-content: center;
   }
 }
 
 @media (max-width: 480px) {
   .footer {
     padding: 2rem 1rem 1rem;
   }
   
   .footer-slogan {
     font-size: 14px;
   }
   
   .footer-nav {
     flex-direction: column;
     gap: 1.5rem;
   }
   
   .nav-column {
     min-width: auto;
   }
   
   .nav-title {
     font-size: 15px;
   }
   
   .nav-link {
     font-size: 13px;
   }
   
   .copyright {
     font-size: 12px;
   }
   
   .social-icon {
     width: 35px;
     height: 35px;
   }
   
   .social-icon-img {
     width: 18px;
     height: 18px;
   }
 }

@media (max-width: 480px) {
  .navbar-buttons {
    gap: 0.3rem;
  }
  
  .btn {
    padding: 6px 12px;
    font-size: 0.7rem;
  }
  
  .main-title {
    font-size: 1.8rem;
  }
  
  .stat-number {
    font-size: 1.8rem;
  }
  
  .stat-label {
    font-size: 1rem;
  }
  
  .feature-card {
    padding: 1.5rem 1rem;
    min-width: 200px;
  }
  
  .apply-btn {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
  
  .btn-text {
    font-size: 0.9rem;
  }
  
    .btn-arrow {
    font-size: 1rem;
  }
  
  .redemption-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .redemption-container {
    padding: 1.5rem 1rem;
  }
  
  .redemption-title {
    font-size: 1.8rem;
  }
  
  .redemption-subtitle {
    font-size: 0.9rem;
  }
  
  .redemption-btn {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
  
  .redemption-gif {
    max-height: 300px;
  }
  
  .advantages-section {
    padding: 1.5rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .advantages-container {
    padding: 1.5rem 1rem;
  }
  
  .advantages-title {
    font-size: 1.8rem;
  }
  
  .advantages-subtitle {
    font-size: 1rem;
  }
  
  .advantages-description {
    font-size: 0.8rem;
  }
  
  .advantages-btn {
    padding: 12px 24px;
    font-size: 0.9rem;
    min-width: 180px;
  }
  
  .cards-section {
    padding: 2rem 1rem;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .cards-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .card {
    padding: 1.5rem 1rem;
    min-height: 350px;
  }
  
  .card-title {
    font-size: 16px;
  }
  
  .card-description {
    font-size: 12px;
  }
  
  .card-gif {
    max-height: 100px;
  }
}
</style>