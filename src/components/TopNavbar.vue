<template>
  <div class="top-navbar">
    <div class="navbar-content">
      <div class="navbar-left">
        <div class="logo-section">
          <img src="../assets/dashboard/logo.png" alt="VeriGold" class="logo" @click="goToHome" />
        </div>
      </div>
      
      <div class="navbar-right">
        <div class="navbar-buttons">
          <button 
            class="nav-button" 
            :class="{ active: currentPage === 'transaction' }"
            @click="emit('transaction')"
          >
            {{ $t('nav.transaction') }}
          </button>
          
          <button 
            class="nav-button" 
            :class="{ active: currentPage === 'account-settings' }"
            @click="emit('account-settings')"
          >
            {{ $t('nav.accountSettings') }}
          </button>
          
          <div class="wallet-info">
            <div class="wallet-frame" @click="handleWalletClick">
              <span class="wallet-text">{{ walletDisplayText }}</span>
            </div>
          </div>
          
          <div class="language-wrapper" @mouseenter="handleLanguageWrapperEnter" @mouseleave="handleLanguageWrapperLeave" ref="languageButton">
            <button class="nav-button language-button" @click="toggleDropdown">{{ $t('common.language') }}</button>
            
            <!-- 语言选择下拉框 -->
            <div class="language-dropdown" v-if="showLanguageDropdown">
              <div class="dropdown-background"></div>
              <div class="dropdown-content">
                <div class="language-option" @click="selectLanguage('en')">
                  <span class="language-text">English</span>
                </div>
                <div class="language-option" @click="selectLanguage('ar')">
                  <span class="language-text">العربية</span>
                </div>
                <div class="language-option" @click="selectLanguage('fr')">
                  <span class="language-text">Français</span>
                </div>
                <div class="language-option" @click="selectLanguage('zh-TW')">
                  <span class="language-text">繁體中文</span>
                </div>
                <div class="language-option" @click="selectLanguage('pt')">
                  <span class="language-text">Português</span>
                </div>
              </div>
            </div>
          </div>
          <button class="nav-button user-name-button" @click="emit('user-name')">{{ userName }}</button>
        </div>
        
        <!-- 登录状态：显示登出按钮 -->
        <div v-if="isLoggedIn" class="logout-section">
          <button class="logout-button" @click="handleLogout">
            <span class="logout-text">{{ $t('nav.logout') }}</span>
            <div class="logout-arrow">
              <svg width="15" height="19.5" viewBox="0 0 15 19.5" fill="none">
                <path d="M0 0L15 9.75L0 19.5V0Z" stroke="#FFFFFF" stroke-width="2"/>
                <path d="M13 9.5H0" stroke="#FFFFFF" stroke-width="2"/>
              </svg>
            </div>
          </button>
        </div>
        
        <!-- 未登录状态：显示登录按钮 -->
        <div v-else class="login-section">
          <button class="login-button" @click="handleLoginRegister">
            <span class="login-text">{{ $t('nav.login') }}</span>
          </button>
        </div>
      </div>
    </div>
    
    <!-- 断开连接确认弹窗 -->
    <div v-if="showDisconnectConfirm" class="confirm-modal-overlay" @click="cancelDisconnectWallet">
      <div class="confirm-modal" @click.stop>
        <div class="modal-content">
          <h3 class="modal-title">{{ $t('modal.disconnectWallet') }}</h3>
          <p class="modal-message">{{ $t('modal.disconnectConfirm') }}</p>
          <div class="modal-actions">
            <button class="modal-button cancel-button" @click="cancelDisconnectWallet">
              {{ $t('modal.cancel') }}
            </button>
            <button class="modal-button confirm-button" @click="confirmDisconnectWallet">
              {{ $t('modal.confirm') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 钱包连接弹窗 -->
    <WalletConnectModal 
      :isVisible="showWalletConnectModal"
      @close="handleWalletConnectModalClose"
      @wallet-connected="handleWalletConnectSuccess"
    />
    
    <!-- 2FA认证弹窗 -->
    <TwoFactorAuthModal
      :visible="show2FAModal"
      :availableMethods="twoFAMethods"
      :requiredCount="twoFARequiredCount"
      :remainingCount="twoFARemainingCount"
      :verifiedMethods="twoFAVerifiedMethods"
      :forceMethods="twoFAForceMethods"

      @close="handle2FAModalClose"
      @verify-success="handle2FASuccess"
      @partial-success="handle2FAPartialSuccess"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import WalletConnectModal from './WalletConnectModal.vue'
import TwoFactorAuthModal from './TwoFactorAuthModal.vue'
import web3Service from '../services/web3Service.js'
import contractService from '../services/contractService.js'
import authService from '../services/authService.js'

// 响应式数据
const showLanguageDropdown = ref(false)
const route = useRoute()
const router = useRouter()
const languageButton = ref(null)
const userName = ref('User name') // 添加用户名状态

// 登录状态
const isLoggedIn = ref(false)
let loginStatusInterval = null

// 钱包相关状态
const walletAddress = ref('')
const isWalletConnected = ref(false)

// 确认弹窗状态
const showDisconnectConfirm = ref(false)

// 钱包连接弹窗状态
const showWalletConnectModal = ref(false)

// 2FA认证弹窗状态
const show2FAModal = ref(false)
const twoFAMethods = ref([])
const twoFARequiredCount = ref(1)
const twoFARemainingCount = ref(1)
const twoFAVerifiedMethods = ref([])
const twoFAForceMethods = ref(false)


// 计算当前页面
const currentPage = computed(() => {
  if (route.path === '/account-settings') {
    return 'account-settings'
  } else if (route.path === '/dashboard') {
    return 'transaction'
  }
  return ''
})

// 计算钱包显示文本
const walletDisplayText = computed(() => {
  if (!isWalletConnected.value || !walletAddress.value) {
    return $t('nav.connectWallet')
  }
  
  // 显示前5位，其余用...替代
  const address = walletAddress.value
  if (address.length <= 5) {
    return `${$t('nav.wallet')}: ${address}`
  }
  return `${$t('nav.wallet')}: ${address.substring(0, 5)}...`
})

// 加载用户名 - 从API获取，不可更改
const loadUserName = async () => {
  try {
    console.log('🔍 开始加载用户名，当前登录状态:', isLoggedIn.value)
    
    // 检查是否已登录
    if (!isLoggedIn.value) {
      console.log('❌ 用户未登录，设置默认用户名')
      userName.value = 'User name'
      return
    }
    
    console.log('📡 调用API获取用户信息...')
    // 从API获取用户信息
    const userInfo = await authService.getCurrentUser()
    console.log('📥 API返回的用户信息:', userInfo)
    console.log('🔍 用户信息类型:', typeof userInfo)
    console.log('🔍 用户信息键:', userInfo ? Object.keys(userInfo) : 'null')
    
    if (userInfo && userInfo.username) {
      userName.value = userInfo.username
      console.log('✅ 从API获取用户名:', userInfo.username)
    } else {
      userName.value = 'User name'
      console.log('⚠️ API未返回用户名，使用默认值')
      console.log('🔍 用户信息详情:', JSON.stringify(userInfo, null, 2))
    }
  } catch (error) {
    console.error('❌ 获取用户名失败:', error)
    userName.value = 'User name'
  }
}

// 检查登录状态
const checkLoginStatus = () => {
  try {
    const authToken = localStorage.getItem('authToken')
    const userInfo = localStorage.getItem('userInfo')
    const wasLoggedIn = isLoggedIn.value
    isLoggedIn.value = !!(authToken && userInfo)
    console.log('🔍 检查登录状态:', {
      authToken: !!authToken,
      userInfo: !!userInfo,
      isLoggedIn: isLoggedIn.value,
      wasLoggedIn,
      changed: wasLoggedIn !== isLoggedIn.value
    })
  } catch (e) {
    console.error('❌ 检查登录状态失败:', e)
    isLoggedIn.value = false
  }
}

// 加载钱包状态
const loadWalletState = () => {
  const savedWalletAddress = localStorage.getItem('walletAddress')
  const savedWalletConnected = localStorage.getItem('isWalletConnected')
  
  if (savedWalletAddress && savedWalletConnected === 'true') {
    walletAddress.value = savedWalletAddress
    isWalletConnected.value = true
    console.log('📱 TopNavbar: 从localStorage恢复钱包状态:', savedWalletAddress)
  } else {
    console.log('📱 TopNavbar: 未找到保存的钱包状态')
  }
}

// 处理钱包点击事件
const handleWalletClick = () => {
  if (!isWalletConnected.value) {
    // 如果钱包未连接，显示钱包连接弹窗
    showWalletConnectModal.value = true
    console.log('显示钱包连接弹窗')
  } else {
    // 如果钱包已连接，显示确认弹窗
    showDisconnectConfirm.value = true
    console.log('显示断开连接确认弹窗')
  }
}

// 确认断开钱包连接
const confirmDisconnectWallet = async () => {
  try {
    console.log('🔌 开始断开钱包连接...')
    
    // 先关闭弹窗，避免阻塞UI
    showDisconnectConfirm.value = false
    
    // 调用web3Service断开连接（现在包含权限撤销）
    await web3Service.disconnect()
    
    // 重置合约服务
    contractService.reset()
    
    // 立即更新状态
    walletAddress.value = ''
    isWalletConnected.value = false
    
    // 清理本地存储
    localStorage.removeItem('walletAddress')
    localStorage.removeItem('isWalletConnected')
    localStorage.removeItem('walletNetwork')
    localStorage.removeItem('walletType')
    
    // 触发全局事件
    window.dispatchEvent(new CustomEvent('walletDisconnected'))
    
    // 强制更新DOM
    await nextTick()
    
    console.log('✅ 钱包断开连接成功（包括权限撤销）')
  } catch (error) {
    console.error('❌ 断开钱包连接失败:', error)
    // 确保弹窗关闭
    showDisconnectConfirm.value = false
  }
}

// 取消断开钱包连接
const cancelDisconnectWallet = () => {
  showDisconnectConfirm.value = false
  console.log('用户取消断开钱包连接')
}

// 处理键盘事件
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showDisconnectConfirm.value) {
    cancelDisconnectWallet()
  }
}

// 监听钱包连接事件
const handleWalletConnected = (event) => {
  const { address } = event.detail
  if (address) {
    // 立即更新状态，无延迟
    walletAddress.value = address
    isWalletConnected.value = true
    
    // 异步保存到本地存储，避免阻塞UI
    setTimeout(() => {
      localStorage.setItem('walletAddress', address)
      localStorage.setItem('isWalletConnected', 'true')
      console.log('📱 TopNavbar: 钱包连接状态已保存到localStorage')
    }, 0)
    
    console.log('钱包连接成功:', address)
  }
}

// 处理钱包连接弹窗关闭
const handleWalletConnectModalClose = () => {
  showWalletConnectModal.value = false
}

// 处理钱包连接成功
const handleWalletConnectSuccess = (data) => {
  const { address, network } = data
  if (address) {
    // 更新钱包状态
    walletAddress.value = address
    isWalletConnected.value = true
    
    // 异步保存到本地存储
    setTimeout(() => {
      localStorage.setItem('walletAddress', address)
      localStorage.setItem('isWalletConnected', 'true')
      if (network) {
        localStorage.setItem('walletNetwork', JSON.stringify(network))
      }
    }, 0)
    
    // 触发全局钱包连接成功事件
    window.dispatchEvent(new CustomEvent('walletConnected', {
      detail: { address, network }
    }))
    
    // 触发钱包连接成功事件（用于AccountSettings组件）
    window.dispatchEvent(new CustomEvent('wallet-connected', {
      detail: { address, network }
    }))
    
    console.log('钱包连接成功:', address, network)
  }
}

// 处理钱包连接模态框显示事件
const handleShowWalletConnectModal = () => {
  console.log('🔗 显示钱包连接模态框')
  showWalletConnectModal.value = true
}

// 监听钱包断开连接事件
const handleWalletDisconnected = () => {
  console.log('🔄 处理钱包断开连接事件...')
  
  // 立即更新状态，避免卡顿
  walletAddress.value = ''
  isWalletConnected.value = false
  
  // 确保弹窗关闭
  showDisconnectConfirm.value = false
  
  // 异步清理本地存储，避免阻塞UI
  setTimeout(() => {
    localStorage.removeItem('walletAddress')
    localStorage.removeItem('isWalletConnected')
    localStorage.removeItem('walletType')
    console.log('钱包断开连接处理完成')
  }, 0)
}

// 用户名不再通过事件更新，只从API获取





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

// 获取i18n实例
const { locale, t: $t } = useI18n()

// 选择语言
const selectLanguage = (language) => {
  console.log('Selected language:', language)
  
  // 保存选择的语言到localStorage
  localStorage.setItem('locale', language)
  
  // 设置i18n语言
  locale.value = language
  
  // 对于阿拉伯语，设置RTL方向
  if (language === 'ar') {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  } else {
    document.documentElement.dir = 'ltr'
    document.documentElement.lang = language
  }
  
  // 触发语言切换事件，通知其他组件
  window.dispatchEvent(new CustomEvent('languageChanged', {
    detail: { language: language }
  }))
  
  // 关闭下拉框
  showLanguageDropdown.value = false
}

// 2FA相关处理方法
const handleShow2FAModal = (event) => {
  console.log('🔐 显示2FA模态框:', event.detail)
  
  const { availableMethods, requiredCount, remainingCount, verifiedMethods, forceMethods } = event.detail
  
  console.log('🔐 接收到的数据:', {
    availableMethods,
    requiredCount,
    remainingCount,
    verifiedMethods,
    forceMethods
  })
  
  twoFAMethods.value = availableMethods
  twoFARequiredCount.value = requiredCount
  twoFARemainingCount.value = remainingCount
  twoFAVerifiedMethods.value = verifiedMethods || []
  twoFAForceMethods.value = forceMethods || false
  
  console.log('🔐 设置后的状态:', {
    twoFAMethods: twoFAMethods.value,
    twoFARequiredCount: twoFARequiredCount.value,
    twoFARemainingCount: twoFARemainingCount.value,
    twoFAVerifiedMethods: twoFAVerifiedMethods.value,
    twoFAForceMethods: twoFAForceMethods.value
  })
  
  show2FAModal.value = true
}

const handle2FAModalClose = () => {
  console.log('🔐 关闭2FA模态框')
  show2FAModal.value = false
  
  // 清除钱包绑定流程标志
  window.walletBindFlow = false
  
  // 触发2FA验证失败事件
  window.dispatchEvent(new CustomEvent('2fa-verify-failed', {
    detail: { message: '2FA verification cancelled' }
  }))
}

const handle2FASuccess = (result) => {
  console.log('✅ 2FA验证成功:', result)
  
  // 检查是否在钱包绑定流程中
  const isWalletBindFlow = window.walletBindFlow === true
  
  if (isWalletBindFlow) {
    // 钱包绑定场景：检查是否所有验证都完成
    if (result.remainingRequiredCount && result.remainingRequiredCount > 0) {
      console.log('🔄 钱包绑定场景：还有剩余验证，保持模态框打开')
      // 保持模态框打开，继续验证
      show2FAModal.value = true
      return
    } else {
      console.log('✅ 钱包绑定场景：所有验证完成，关闭模态框并开始钱包绑定')
      show2FAModal.value = false
      // 触发2FA验证成功事件
      window.dispatchEvent(new CustomEvent('2fa-verify-success', {
        detail: result
      }))
    }
  } else {
    // 登录场景：直接关闭模态框
    console.log('✅ 登录场景：2FA验证完成，关闭模态框')
    show2FAModal.value = false
    // 触发2FA验证成功事件
    window.dispatchEvent(new CustomEvent('2fa-verify-success', {
      detail: result
    }))
  }
}

const handle2FAPartialSuccess = (result) => {
  console.log('🔄 2FA部分验证成功:', result)
  
  // 更新已验证的方法和剩余数量
  twoFAVerifiedMethods.value = result.verifiedMethods || []
  twoFARemainingCount.value = result.remainingRequiredCount || 0
  
  console.log('🔄 更新后的状态:', {
    verifiedMethods: twoFAVerifiedMethods.value,
    remainingCount: twoFARemainingCount.value
  })
  
  // 确保模态框保持打开状态，让用户继续完成剩余的验证
  show2FAModal.value = true
  
  // 不触发任何事件，等待用户完成所有验证
  // 只有在所有验证完成后，handle2FASuccess才会被调用并触发2fa-verify-success事件
}

// 处理登出
const handleLogout = async () => {
  try {
    console.log('🚪 开始执行登出操作...')
    
    // 如果钱包已连接，先断开钱包连接
    if (isWalletConnected.value) {
      console.log('🔌 登出时断开钱包连接...')
      try {
        // 调用web3Service断开连接（现在包含权限撤销）
        await web3Service.disconnect()
        
        // 重置合约服务
        contractService.reset()
        
        // 立即更新状态
        walletAddress.value = ''
        isWalletConnected.value = false
        
        // 清理钱包相关的本地存储
        localStorage.removeItem('walletAddress')
        localStorage.removeItem('isWalletConnected')
        localStorage.removeItem('walletNetwork')
        localStorage.removeItem('walletType')
        
        // 触发全局钱包断开连接事件
        window.dispatchEvent(new CustomEvent('walletDisconnected'))
        
        console.log('✅ 钱包连接已断开（包括权限撤销）')
      } catch (walletError) {
        console.error('❌ 断开钱包连接失败:', walletError)
        // 即使断开钱包失败，也继续登出流程
      }
    }
    
    // 调用authService的logout方法
    await authService.logout()
    
    console.log('✅ 登出成功')
    
    // 触发父组件的logout事件
    emit('logout')
    
  } catch (error) {
    console.error('❌ 登出失败:', error)
    
    // 即使API失败，也要触发logout事件让父组件处理
    emit('logout')
  }
}

// 处理登录/注册按钮点击
const handleLoginRegister = () => {
  console.log('🔐 跳转到登录页面')
  router.push('/login')
}

// 跳转到首页
const goToHome = () => {
  console.log('🏠 跳转到首页')
  router.push('/home')
}

// 处理用户登出事件
const handleUserLoggedOut = () => {
  console.log('🚪 用户已登出，更新登录状态')
  isLoggedIn.value = false
  userName.value = 'User name'
}

// 处理用户登录事件
const handleUserLoggedIn = async () => {
  console.log('🔐 用户已登录，更新登录状态')
  checkLoginStatus()
  
  // 等待一个tick确保登录状态更新完成
  await nextTick()
  
  await loadUserName()
}

// 处理页面可见性变化
const handleVisibilityChange = () => {
  if (!document.hidden) {
    console.log('📱 页面重新可见，检查登录状态')
    checkLoginStatus()
  }
}



onMounted(async () => {
  // 检查登录状态
  checkLoginStatus()
  
  // 等待一个tick确保登录状态更新完成
  await nextTick()
  
  // 加载用户名（需要先检查登录状态）
  await loadUserName()
  
  // 加载钱包状态
  loadWalletState()
  
  // 定期检查登录状态（每5秒检查一次）
  loginStatusInterval = setInterval(() => {
    checkLoginStatus()
  }, 5000)
  
  // 先移除可能存在的旧监听器，避免重复注册
  window.removeEventListener('walletConnected', handleWalletConnected)
  window.removeEventListener('walletDisconnected', handleWalletDisconnected)
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('userLoggedOut', handleUserLoggedOut)
  window.removeEventListener('userLoggedIn', handleUserLoggedIn)
  
  // 监听钱包连接事件
  window.addEventListener('walletConnected', handleWalletConnected)
  
  // 监听钱包断开连接事件
  window.addEventListener('walletDisconnected', handleWalletDisconnected)
  
  // 监听用户登出事件
  window.addEventListener('userLoggedOut', handleUserLoggedOut)
  
  // 监听用户登录事件
  window.addEventListener('userLoggedIn', handleUserLoggedIn)
  
  // 监听键盘事件
window.addEventListener('keydown', handleKeydown)

// 监听2FA模态框显示事件
window.addEventListener('show-2fa-modal', handleShow2FAModal)

  // 监听钱包连接模态框显示事件
window.addEventListener('show-wallet-connect-modal', handleShowWalletConnectModal)

// 监听页面可见性变化，当页面重新可见时检查登录状态
document.addEventListener('visibilitychange', handleVisibilityChange)
})

onUnmounted(() => {
  // 清理定时器
  if (loginStatusInterval) {
    clearInterval(loginStatusInterval)
    loginStatusInterval = null
  }
  
  // 清理事件监听器
  window.removeEventListener('walletConnected', handleWalletConnected)
  window.removeEventListener('walletDisconnected', handleWalletDisconnected)
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('userLoggedOut', handleUserLoggedOut)
  window.removeEventListener('userLoggedIn', handleUserLoggedIn)
  window.removeEventListener('show-2fa-modal', handleShow2FAModal)
  window.removeEventListener('show-wallet-connect-modal', handleShowWalletConnectModal)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  
  // 确保弹窗关闭
  showDisconnectConfirm.value = false
  showWalletConnectModal.value = false
  show2FAModal.value = false
})



// 定义事件
const emit = defineEmits(['account-settings', 'transaction', 'user-name', 'logout'])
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
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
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
  cursor: pointer;
  transition: all 0.3s ease;
}

.wallet-frame:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: #FFD700;
  transform: translateY(-1px);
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

/* 登录按钮样式 */
.login-section {
  display: flex;
  align-items: center;
}

.login-button {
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

.login-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.login-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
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

/* 确认弹窗样式 */
.confirm-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  animation: fadeIn 0.3s ease;
}

.confirm-modal {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  backdrop-filter: blur(50px);
  padding: 32px;
  max-width: 400px;
  width: 90%;
  animation: slideIn 0.3s ease;
}

.modal-content {
  text-align: center;
}

.modal-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 24px;
  line-height: 1.2;
  color: #FFFFFF;
  margin-bottom: 16px;
}

.modal-message {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 32px;
}

.modal-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.modal-button {
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.2;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 100px;
}

.cancel-button {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.cancel-button:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.confirm-button {
  background: linear-gradient(90deg, #FFD700 0%, #FFA500 100%);
  color: #000000;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.confirm-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style> 