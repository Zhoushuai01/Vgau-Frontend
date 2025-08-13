<template>
  <div class="top-navbar">
    <div class="navbar-content">
      <div class="navbar-left">
        <div class="logo-section">
          <img src="../assets/dashboard/logo.png" alt="VeriGold" class="logo" />
        </div>
      </div>
      
      <div class="navbar-right">
        <div class="navbar-buttons">
          <button 
            class="nav-button" 
            :class="{ active: currentPage === 'transaction' }"
            @click="$emit('transaction')"
          >
            Transaction
          </button>
          
          <button 
            class="nav-button" 
            :class="{ active: currentPage === 'account-settings' }"
            @click="$emit('account-settings')"
          >
            Account settings
          </button>
          
          <div class="wallet-info">
            <div class="wallet-frame">
              <span class="wallet-text">Wallet：0sdwd...</span>
            </div>
          </div>
          
          <div class="language-wrapper" @mouseenter="handleLanguageWrapperEnter" @mouseleave="handleLanguageWrapperLeave" ref="languageButton">
            <button class="nav-button language-button" @click="toggleDropdown">Language</button>
            
            <!-- 语言选择下拉框 -->
            <div class="language-dropdown" v-if="showLanguageDropdown">
              <div class="dropdown-background"></div>
              <div class="dropdown-content">
                <div class="language-option" @click="selectLanguage('English')">
                  <span class="language-text">English</span>
                </div>
                <div class="language-option" @click="selectLanguage('Arabic')">
                  <span class="language-text">اللغة العربية</span>
                </div>
                <div class="language-option" @click="selectLanguage('French')">
                  <span class="language-text">Français</span>
                </div>
                <div class="language-option" @click="selectLanguage('Traditional Chinese')">
                  <span class="language-text">繁體中文</span>
                </div>
                <div class="language-option" @click="selectLanguage('Portuguese')">
                  <span class="language-text">português</span>
                </div>
              </div>
            </div>
          </div>
          <button class="nav-button user-name-button" @click="$emit('user-name')">{{ userName }}</button>
        </div>
        
        <div class="logout-section">
          <button class="logout-button" @click="$emit('logout')">
            <span class="logout-text">Log out</span>
            <div class="logout-arrow">
              <svg width="15" height="19.5" viewBox="0 0 15 19.5" fill="none">
                <path d="M0 0L15 9.75L0 19.5V0Z" stroke="#FFFFFF" stroke-width="2"/>
                <path d="M13 9.5H0" stroke="#FFFFFF" stroke-width="2"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

// 响应式数据
const showLanguageDropdown = ref(false)
const route = useRoute()
const languageButton = ref(null)
const userName = ref('User name') // 添加用户名状态

// 计算当前页面
const currentPage = computed(() => {
  if (route.path === '/account-settings') {
    return 'account-settings'
  } else if (route.path === '/dashboard') {
    return 'transaction'
  }
  return ''
})

// 加载用户名
const loadUserName = () => {
  const savedUserName = localStorage.getItem('userName')
  if (savedUserName && savedUserName.trim()) {
    userName.value = savedUserName
  }
}

// 监听用户名更新事件
const handleUserNameUpdate = (event) => {
  const newUserName = event.detail.userName
  if (newUserName && newUserName.trim()) {
    userName.value = newUserName
  }
}





// 处理language-wrapper的mouseenter事件
const handleLanguageWrapperEnter = () => {
  console.log('Mouse entered language wrapper')
  showLanguageDropdown.value = true
}

// 切换下拉框显示状态（用于调试）
const toggleDropdown = () => {
  console.log('Toggle dropdown clicked, current state:', showLanguageDropdown.value)
  showLanguageDropdown.value = !showLanguageDropdown.value
  console.log('New state:', showLanguageDropdown.value)
}

// 处理language-wrapper的mouseleave事件
const handleLanguageWrapperLeave = (event) => {
  // 检查鼠标是否移动到下拉框，如果是则不隐藏
  const relatedTarget = event.relatedTarget
  if (relatedTarget && relatedTarget.closest('.language-dropdown')) {
    return
  }
  
  // 延迟0.5秒隐藏，给用户足够时间移动到下拉框
  setTimeout(() => {
    if (!showLanguageDropdown.value) return
    showLanguageDropdown.value = false
  }, 500)
}

// 处理语言下拉框进入事件
const handleLanguageDropdownEnter = () => {
  // 确保下拉框保持显示
  showLanguageDropdown.value = true
}

// 选择语言
const selectLanguage = (language) => {
  console.log('Selected language:', language)
  
  // 保存选择的语言到localStorage
  localStorage.setItem('selectedLanguage', language)
  
  // 触发语言切换事件，通知其他组件
  window.dispatchEvent(new CustomEvent('languageChanged', {
    detail: { language: language }
  }))
  
  // 关闭下拉框
  showLanguageDropdown.value = false
  
  // 显示语言切换成功提示
  alert(`Language changed to: ${language}`)
}



onMounted(() => {
  // 加载用户名
  loadUserName()
  
  // 监听用户名更新事件
  window.addEventListener('userNameUpdated', handleUserNameUpdate)
})

onUnmounted(() => {
  // 清理事件监听器
  window.removeEventListener('userNameUpdated', handleUserNameUpdate)
})



// 定义事件
defineEmits(['account-settings', 'transaction', 'user-name', 'logout'])
</script>

<style scoped>
/* 顶部导航栏 */
.top-navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(200px);
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 80px;
  max-width: 1440px;
  margin: 0 auto;
}

.navbar-left {
  display: flex;
  align-items: center;
  margin-left: -20px;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo {
  width: 100px;
  height: 25px;
  object-fit: contain;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.wallet-info {
  display: flex;
  align-items: center;
}

.wallet-frame {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: 1px solid #FFFFFF;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
}

.wallet-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
}

.navbar-buttons {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: none;
  background: transparent;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 999px;
}

.nav-button:hover {
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.1);
}

.nav-button.active {
  background: transparent;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  background-image: linear-gradient(90deg, #FFD700 0%, #00BFFF 100%);
  -webkit-text-fill-color: transparent;
}

.nav-button.active:hover {
  background: transparent;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  background-image: linear-gradient(90deg, #FFD700 0%, #00BFFF 100%);
  -webkit-text-fill-color: transparent;
}

/* 用户名按钮固定宽度样式 */
.user-name-button {
  width: 140px; /* 固定宽度，足够容纳12个字符 */
  min-width: 140px; /* 确保最小宽度 */
  max-width: 140px; /* 确保最大宽度 */
  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis; /* 超出部分显示省略号 */
  white-space: nowrap; /* 不换行 */
}


.logout-section {
  display: flex;
  align-items: center;
}

.logout-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: none;
  background: transparent;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 999px;
}

.logout-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
}

.logout-arrow {
  width: 15px;
  height: 19.5px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 语言包装器 */
.language-wrapper {
  position: relative;
  display: inline-block;
  /* 确保下拉框可以正确显示 */
  z-index: 9998;
}

/* 语言选择下拉框 */
.language-dropdown {
  position: absolute;
  top: 100%; /* 相对于language-wrapper定位 */
  left: 50%;
  transform: translateX(-50%); /* 水平居中 */
  width: 174px;
  height: 259px;
  z-index: 9999; /* 确保显示在最上层 */
  /* 添加上方填充区域，确保鼠标可以从按钮无缝移动到下拉框 */
  padding-top: 5px;
  margin-top: -5px;
}

.dropdown-background {
  position: absolute;
  top: 5px; /* 与padding-top相同，让背景从填充区域下方开始 */
  left: 0;
  width: 100%;
  height: calc(100% - 5px); /* 减去顶部填充 */
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  backdrop-filter: blur(50px);
}

.dropdown-content {
  position: relative;
  z-index: 1;
  padding: 14px 12px;
  height: calc(100% - 5px); /* 减去顶部填充 */
  margin-top: 5px; /* 与padding-top相同 */
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.language-option {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  background: rgba(255, 255, 255, 0);
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.language-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.language-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar-content {
    padding: 0 20px;
  }
}
</style> 