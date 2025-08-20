<template>
  <div class="dashboard-container">
    <!-- 背景模糊圆形 -->
    <div class="background-blur-1"></div>
    <div class="background-blur-2"></div>
    <div class="background-blur-3"></div>
    
    <!-- 顶部导航栏 -->
    <TopNavbar 
      @account-settings="handleAccountSettings"
      @transaction="handleTransaction"
      @user-name="handleUserName"
      @logout="handleLogout"
    />
    
    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 上半部分内容 -->
      <div class="upper-content">
        <!-- 左侧：标题和账户资产卡片 -->
        <div class="left-section">
          <!-- 标题区域 -->
          <div class="title-section">
            <h1 class="main-title">The world's first <span class="highlight">DAO</span> for blockchain-anchored physical gold</h1>
          </div>
          
          <!-- 账户资产卡片 -->
          <div class="account-assets-card">
            <div class="card-background"></div>
            <div class="card-content">
              <h2 class="card-title">Account Assets</h2>
              
              <div class="asset-divider"></div>
              
              <div class="assets-section">
                <div class="asset-row">
                  <div class="asset-info">
                    <span class="asset-label">USDT</span>
                    <span class="asset-value gold">{{ accountData.usdtBalance }}</span>
                  </div>
                </div>

                <div class="asset-row">
                  <div class="asset-info">
                    <span class="asset-label">VGAU</span>
                    <span class="asset-value gold">{{ accountData.vgauBalance }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 连接线条 -->
        <div class="connection-lines">
          <div class="line line-top-left"></div>
          <div class="line line-top-right"></div>
        </div>
        
        <!-- 右侧：兑换卡片 -->
        <div class="right-section">
          <div class="exchange-card">
            <div class="card-background"></div>
            <div class="card-content">
              <div class="exchange-section">
                <div class="from-section">
                  <label class="section-label">From</label>
                  <div class="token-input">
                    <div class="token-icon">
                      <img src="../assets/dashboard/usdt-logo.png" alt="USDT" class="token-logo" />
                    </div>
                    <div class="token-info">
                      <span class="token-name">USDT</span>
                      <span class="token-amount">0.00</span>
                    </div>
                  </div>
                  
                  <div class="network-info">
                    <span class="network-label">Current Network:</span>
                    <div class="network-badge">
                      <span class="network-name">BSC Testnet</span>
                    </div>
                  </div>
                </div>
                
                <div class="arrow-icon">
                  <img src="../assets/dashboard/jiantou.png" alt="Arrow" class="arrow-image" />
                </div>
                
                <div class="to-section">
                  <label class="section-label">To</label>
                  <div class="token-input">
                    <div class="token-icon">
                      <div class="vga-icon"></div>
                    </div>
                    <div class="token-info">
                      <span class="token-name">VGAU</span>
                      <span class="token-amount">0.00</span>
                    </div>

                  </div>
                </div>
              </div>
              
              <button class="redeem-button" @click="showExchangeModal = true">
                <span class="button-text">Exchange Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 中间标题 -->
      <div class="middle-title">
        <h2 class="platform-title">Secure and Transparent Digital Gold Asset Management Platform</h2>
      </div>
      
      <!-- 市场信息卡片 -->
      <div class="market-cards">
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">Platform Market Price</span>
            </div>
            <div class="card-value">
              <span class="value-number">{{ accountData.currentGoldPrice }}</span>
              <span class="value-unit">USDT/g</span>
            </div>
          </div>
        </div>
        
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">Current Gold Rate</span>
            </div>
            <div class="card-value">
              <span class="value-number">{{ accountData.currentGoldPrice }}</span>
              <span class="value-unit">USDT/g</span>
            </div>
          </div>
        </div>
        
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">Contract VGAU Balance</span>
            </div>
            <div class="card-value">
              <span class="value-number">{{ accountData.contractVgauBalance }}</span>
              <span class="value-unit">VGAU</span>
            </div>
          </div>
        </div>
        
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">Remaining Quantity</span>
            </div>
            <div class="card-value">
              <span class="value-number">11</span>
              <span class="value-unit">g</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 下半部分内容 -->
      <div class="lower-content">
        <!-- 左侧：提现申请 -->
        <div class="withdraw-section">
          <div class="withdraw-card">
            <div class="card-background"></div>
            <div class="card-content">
              <h3 class="withdraw-title">Apply to Withdraw Gold</h3>
              
              <div class="withdraw-form">
                <div class="form-header">
                  <span class="form-label">Enter VGT transaction amount</span>
                </div>
                
                <div class="form-input-group">
                  <div class="input-container">
                    <input type="text" class="form-input" placeholder="Enter VGT amount to withdraw" />
                    <div class="input-suffix">
                      <span class="suffix-text">VGAU</span>
                    </div>
                  </div>
                </div>
                
                <div class="upload-section">
                  <div class="upload-icon">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                      <path d="M8 1L8 11M8 11L3 6M8 11L13 6" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M1 13H15" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <span class="upload-text">Upload Transaction Certificate</span>
                </div>
                
                <div class="form-note">
                  <span class="note-text">Note: Please ensure sufficient transaction amount. All transactions will be processed according to VGAU...</span>
                </div>
                
                <button class="apply-button">
                  <span class="button-text">Apply</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 右侧：兑换功能 -->
        <div class="exchange-section">
          <div class="exchange-card-right">
            <div class="card-background"></div>
            <div class="card-content">
              <div class="exchange-inputs">
                <div class="input-group">
                  <div class="input-container">
                    <input type="text" class="form-input" placeholder="0" />
                    <div class="input-suffix">
                      <span class="suffix-text">VGAU</span>
                    </div>
                  </div>
                </div>
                
                <div class="network-info">
                  <span class="network-label">Current Network：</span>
                  <div class="network-badge">
                    <span class="network-name">Arbitrum One</span>
                  </div>
                </div>
                
                <div class="arrow-icon">
                  <img src="../assets/dashboard/jiantou.png" alt="Arrow" class="arrow-image" />
                </div>
                
                <div class="input-group">
                  <div class="input-container">
                    <input type="text" class="form-input" placeholder="0" />
                    <div class="input-suffix">
                      <span class="suffix-text">USDT</span>
                    </div>
                  </div>
                </div>
                
                <div class="fee-info">
                  <div class="fee-item">
                    <span class="fee-label">Fee</span>
                  </div>
                  <div class="fee-item">
                    <span class="fee-value">Estimated Period</span>
                  </div>
                </div>
                
                <div class="fee-values">
                  <div class="fee-value-item">
                    <span class="fee-amount">0 USDT</span>
                  </div>
                  <div class="fee-value-item">
                    <span class="fee-period">N+7 days</span>
                  </div>
                </div>
                
                <button class="exchange-button">
                  <span class="button-text">Exchange Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 底部导航 -->
    <BottomNavbar />
    
    <!-- 兑换模态框 -->
    <ExchangeModal
      :isVisible="showExchangeModal"
      :accountData="accountData"
      @close="showExchangeModal = false"
      @exchange-success="handleExchangeSuccess"
    />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted, onUnmounted, ref, reactive } from 'vue'
import TopNavbar from './TopNavbar.vue'
import BottomNavbar from './BottomNavbar.vue'
import ExchangeModal from './ExchangeModal.vue'
import { useScrollMemory } from '../utils/scrollMemory.js'
import contractService from '../services/contractService.js'
import web3Service from '../services/web3Service.js'
import refreshHandler from '../utils/refreshHandler.js'

const router = useRouter()

// 使用滚动位置记忆功能
const { scrollToTop, scrollToBottom, scrollToPosition, getCurrentScrollPosition, clearScrollPosition, saveScrollPosition } = useScrollMemory('dashboard')

// 响应式数据
const accountData = reactive({
  vgauBalance: '0',
  usdtBalance: '0.00',
  vgauTotalSupply: '0',
  currentGoldPrice: '0.00',
  contractUsdtBalance: '0.00',
  contractVgauBalance: '0',
  kycThreshold: '0.00',
  userTotalExchangeUsdtAmount: '0.00'
})

const isLoading = ref(false)
const isWalletConnected = ref(false)
const showExchangeModal = ref(false)

// 处理导航事件
const handleAccountSettings = () => {
  router.push('/account-settings')
}

const handleTransaction = () => {
  // 已经在Transaction页面，无需操作
}

const handleUserName = () => {
  // 处理用户名点击事件
}

const handleLogout = () => {
  // 清空滚动位置数据
  sessionStorage.removeItem('dashboard-scroll-position')
  sessionStorage.removeItem('account-settings-scroll-position')
  
  // 滚动到页面顶部
  window.scrollTo(0, 0)
  
  // 跳转到登录页面
  router.push('/login')
}

// 组件挂载时检查是否从登录页面跳转过来
onMounted(async () => {
  // 初始化刷新处理器
  refreshHandler.init()
  
  // 注册Dashboard的刷新处理器
  refreshHandler.registerHandler('dashboard', {
    beforeRefresh: () => {
      console.log('📝 Dashboard: 页面刷新前保存状态...')
      // 保存当前滚动位置
      saveScrollPosition()
    },
    afterRefresh: async () => {
      console.log('🔄 Dashboard: 页面刷新后恢复状态...')
      // 检查钱包连接状态
      await checkWalletConnectionOnRefresh()
    }
  })
  
  // 检查是否从登录页面跳转过来
  const fromLogin = sessionStorage.getItem('fromLogin')
  if (fromLogin === 'true') {
    // 如果是从登录页面跳转过来的，清空滚动位置并滚动到顶部
    clearScrollPosition()
    window.scrollTo(0, 0)
    // 清除标志
    sessionStorage.removeItem('fromLogin')
  }
  
  // 先移除可能存在的旧监听器，避免重复注册
  window.removeEventListener('connectWallet', handleConnectWallet)
  window.removeEventListener('walletConnected', handleWalletConnected)
  window.removeEventListener('walletDisconnected', handleWalletDisconnected)
  
  // 监听连接钱包事件（用于测试）
  window.addEventListener('connectWallet', handleConnectWallet)
  
  // 监听钱包连接成功事件
  window.addEventListener('walletConnected', handleWalletConnected)
  
  // 监听钱包断开连接事件
  window.addEventListener('walletDisconnected', handleWalletDisconnected)
  
  // 检查页面刷新后的钱包连接状态
  await checkWalletConnectionOnRefresh()
  
  // 启动数据定期刷新
  startDataRefresh()
})

// 组件卸载时清理事件监听器
onUnmounted(() => {
  // 清理事件监听器
  window.removeEventListener('connectWallet', handleConnectWallet)
  window.removeEventListener('walletConnected', handleWalletConnected)
  window.removeEventListener('walletDisconnected', handleWalletDisconnected)
  
  // 移除Dashboard的刷新处理器
  refreshHandler.removeHandler('dashboard')
})

// 处理连接钱包事件（测试功能）
const handleConnectWallet = () => {
  // 模拟钱包连接过程
  console.log('开始连接钱包...')
  
  // 立即生成一个模拟的钱包地址，无延迟
  const mockAddress = '0x' + Math.random().toString(16).substring(2, 42)
  
  // 立即触发钱包连接成功事件
  window.dispatchEvent(new CustomEvent('walletConnected', {
    detail: { address: mockAddress }
  }))
  
  console.log('钱包连接成功，地址:', mockAddress)
}

// 处理断开钱包连接事件（测试功能）
const handleDisconnectWallet = () => {
  console.log('断开钱包连接...')
  
  // 立即触发钱包断开连接事件，避免延迟
  window.dispatchEvent(new CustomEvent('walletDisconnected'))
  
  console.log('钱包断开连接成功')
}

// 加载合约数据
const loadContractData = async () => {
  try {
    if (!web3Service.isConnected()) {
      console.log('Wallet not connected, skipping contract data load')
      return
    }

    isLoading.value = true
    console.log('🔄 Loading contract data...')

    // 初始化合约服务
    await contractService.initialize()

    // 获取所有账户数据
    const data = await contractService.getAllAccountData()
    
    // 更新响应式数据
    Object.assign(accountData, data)
    
    // 预加载汇率信息
    await preloadExchangeRates(data.currentGoldPrice)
    
    console.log('✅ Contract data loaded successfully:', data)
  } catch (error) {
    console.error('❌ Failed to load contract data:', error)
  } finally {
    isLoading.value = false
  }
}

// 检查页面刷新后的钱包连接状态
const checkWalletConnectionOnRefresh = async () => {
  try {
    console.log('🔄 检查页面刷新后的钱包连接状态...')
    
    // 检查 localStorage 中是否有保存的钱包连接状态
    const savedWalletConnected = localStorage.getItem('isWalletConnected')
    const savedWalletAddress = localStorage.getItem('walletAddress')
    
    if (savedWalletConnected === 'true' && savedWalletAddress) {
      console.log('📱 发现保存的钱包连接状态:', savedWalletAddress)
      
      // 尝试重新连接钱包
      try {
        // 检查 MetaMask 是否可用
        if (window.ethereum) {
          // 请求账户访问
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
          
          if (accounts && accounts.length > 0) {
            const currentAddress = accounts[0]
            
            // 检查地址是否匹配
            if (currentAddress.toLowerCase() === savedWalletAddress.toLowerCase()) {
              console.log('✅ 钱包重新连接成功:', currentAddress)
              
              // 更新 web3Service 状态
              await web3Service.initialize()
              
              // 更新 Dashboard 状态
              isWalletConnected.value = true
              
              // 加载合约数据
              await loadContractData()
              
              // 触发钱包连接成功事件
              window.dispatchEvent(new CustomEvent('walletConnected', {
                detail: { address: currentAddress }
              }))
              
              return
            } else {
              console.log('⚠️ 保存的钱包地址与当前地址不匹配')
              // 清除不匹配的保存状态
              localStorage.removeItem('isWalletConnected')
              localStorage.removeItem('walletAddress')
            }
          }
        }
      } catch (error) {
        console.error('❌ 重新连接钱包失败:', error)
        // 清除无效的保存状态
        localStorage.removeItem('isWalletConnected')
        localStorage.removeItem('walletAddress')
      }
    }
    
    // 如果没有保存的状态或重新连接失败，检查 web3Service 当前状态
    if (web3Service.isConnected()) {
      console.log('✅ Web3Service 已连接，加载数据...')
      isWalletConnected.value = true
      await loadContractData()
    } else {
      console.log('ℹ️ 钱包未连接，等待用户手动连接')
    }
  } catch (error) {
    console.error('❌ 检查钱包连接状态失败:', error)
  }
}

// 预加载汇率信息
const preloadExchangeRates = async (goldPrice) => {
  try {
    console.log('🔄 Preloading exchange rates...')
    console.log('🔍 输入金价:', goldPrice)
    
    // 检查金价是否有效
    const goldPriceNum = parseFloat(goldPrice)
    if (!goldPriceNum || goldPriceNum <= 0) {
      console.log('⚠️ 金价无效，使用默认金价')
      accountData.vgauToUsdtRate = '3339.35'
      accountData.usdtToVgauRate = '0.0003'
      return
    }
    
    // 预加载 VGAU 到 USDT 的汇率
    const vgauToUsdtRate = await contractService.getRequiredUSDTByVGAU(1, goldPriceNum)
    console.log('✅ Preloaded VGAU to USDT rate:', vgauToUsdtRate)
    
    // 预加载 USDT 到 VGAU 的汇率
    // 通过getRequiredUSDTByVGAU反推：1 USDT = (1 / usdtRequired) VGAU
    const usdtRequired = await contractService.getRequiredUSDTByVGAU(1, goldPriceNum)
    const usdtToVgauRate = (1 / parseFloat(usdtRequired)).toFixed(6)
    console.log('✅ Preloaded USDT to VGAU rate:', usdtToVgauRate)
    
    // 将汇率信息存储到 accountData 中，供 ExchangeModal 使用
    accountData.vgauToUsdtRate = vgauToUsdtRate
    accountData.usdtToVgauRate = usdtToVgauRate
    
    console.log('✅ Exchange rates preloaded successfully')
  } catch (error) {
    console.error('❌ Failed to preload exchange rates:', error)
    // 如果合约调用失败，使用默认计算
    const goldPriceNum = parseFloat(goldPrice)
    if (goldPriceNum > 0) {
      accountData.vgauToUsdtRate = goldPriceNum.toFixed(2)
      accountData.usdtToVgauRate = (1 / goldPriceNum).toFixed(4)
      console.log('⚠️ 使用默认汇率计算:', {
        vgauToUsdt: accountData.vgauToUsdtRate,
        usdtToVgau: accountData.usdtToVgauRate
      })
    } else {
      // 使用默认金价
      accountData.vgauToUsdtRate = '3339.35'
      accountData.usdtToVgauRate = '0.0003'
      console.log('⚠️ 使用默认金价汇率:', {
        vgauToUsdt: accountData.vgauToUsdtRate,
        usdtToVgau: accountData.usdtToVgauRate
      })
    }
  }
}

// 处理钱包连接成功事件
const handleWalletConnected = async (event) => {
  try {
    console.log('🎉 Wallet connected, loading contract data...')
    isWalletConnected.value = true
    
    // 等待一下确保web3Service已经初始化
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 加载合约数据
    await loadContractData()
  } catch (error) {
    console.error('❌ Failed to handle wallet connection:', error)
  }
}

// 处理钱包断开连接事件
const handleWalletDisconnected = () => {
  console.log('🔌 Wallet disconnected, clearing data...')
  isWalletConnected.value = false
  
  // 清空数据
  Object.assign(accountData, {
    vgauBalance: '0',
    usdtBalance: '0.00',
    vgauTotalSupply: '0',
    currentGoldPrice: '0.00',
    contractUsdtBalance: '0.00',
    contractVgauBalance: '0',
    kycThreshold: '0.00',
    userTotalExchangeUsdtAmount: '0.00'
  })
}

// 定期刷新数据
const startDataRefresh = () => {
  setInterval(async () => {
    if (isWalletConnected.value && web3Service.isConnected()) {
      await loadContractData()
    }
  }, 30000) // 每30秒刷新一次
}

// 处理兑换成功
const handleExchangeSuccess = async (data) => {
  console.log('Exchange successful:', data)
  
  // 刷新合约数据
  await loadContractData()
  
  // 显示成功消息
  alert(`Exchange successful! You received ${data.output} ${data.direction === 'usdt-to-vgau' ? 'VGAU' : 'USDT'}`)
}
</script>

<style scoped>
.dashboard-container {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: #0A0A0A;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

/* 背景模糊圆形 */
.background-blur-1 {
  position: absolute;
  left: 48px;
  top: 1185px;
  width: 490px;
  height: 490px;
  background: linear-gradient(135deg, #00BFFF 0%, #FFD700 100%);
  border-radius: 9999px;
  opacity: 0.1;
  filter: blur(200px);
}

.background-blur-2 {
  position: absolute;
  left: 963px;
  top: 280px;
  width: 540px;
  height: 540px;
  background: linear-gradient(135deg, #00BFFF 0%, #FFD700 100%);
  border-radius: 9999px;
  opacity: 0.3;
  filter: blur(200px);
}

.background-blur-3 {
  position: absolute;
  left: -201px;
  top: -23px;
  width: 754px;
  height: 754px;
  background: linear-gradient(135deg, #00BFFF 0%, #FFD700 100%);
  border-radius: 9999px;
  opacity: 0.3;
  filter: blur(200px);
}

/* 主要内容区域 */
.main-content {
  padding-top: 200px;
  padding-left: 200px;
  padding-right: 200px;
  max-width: 1440px;
  margin: 0 auto;
}

/* 标题区域 */
.title-section {
  margin-bottom: 0;
}

.main-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 40px;
  line-height: 1.21;
  color: #FFFFFF;
  max-width: 543px;
  margin: 0;
}

.highlight {
  color: #FFD700;
}

/* 上半部分内容 */
.upper-content {
  display: flex;
  gap: 40px;
  margin-bottom: 60px;
  align-items: flex-start;
}

.left-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.right-section {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

/* 账户资产卡片 */
.account-assets-card {
  position: relative;
  width: 600px;
  height: 200px;
  border-radius: 20px;
  overflow: hidden;
}

.card-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid;
  border-image: linear-gradient(180deg, #FFD700 0%, #00BFFF 100%) 1;
  border-radius: 20px;
  backdrop-filter: blur(100px);
}

.card-content {
  position: relative;
  z-index: 1;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.4;
  color: #FFFFFF;
  margin-bottom: 15px;
}

.assets-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 15px;
}

.asset-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.asset-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-right: 20px;
}

.asset-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.asset-value {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  text-align: right;
}

.asset-value.gold {
  color: #FFD700;
}

.asset-divider {
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
}

/* 兑换卡片 */
.exchange-card {
  position: relative;
  width: 350px;
  height: 437px;
  border-radius: 20px;
  overflow: hidden;
}

.exchange-card .card-background {
  border-image: linear-gradient(180deg, #FFD700 0%, #00BFFF 100%) 1;
}

.exchange-card .card-content {
  padding: 16px;
}

.exchange-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 24px;
}

.section-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 8px;
  display: block;
}

.token-input {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.token-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.token-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.vga-icon {
  width: 24px;
  height: 24px;
  background: #FFD700;
  border-radius: 50%;
}

.token-info {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 1;
}

.token-name {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.token-amount {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  text-align: right;
}

.network-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.network-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #E0E0E0;
}

.network-badge {
  padding: 4px 8px;
  border-radius: 4px;
}

.network-name {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #FFD700;
}

.network-icon {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arrow-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 8px 0;
}

.arrow-image {
  width: 13.21px;
  height: 13.78px;
  object-fit: contain;
}

.redeem-button {
  width: 100%;
  height: 52px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 11.21px 0px rgba(255, 215, 0, 0.5);
  transition: all 0.3s ease;
}

.redeem-button:hover {
  transform: translateY(-2px);
  box-shadow: 0px 4px 15px 0px rgba(255, 215, 0, 0.7);
}

.button-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.2;
  color: #000000;
}

/* 中间标题 */
.middle-title {
  text-align: center;
  margin-bottom: 40px;
}

.platform-title {
  font-family: 'Geist', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1;
  color: #E0E0E0;
}

/* 市场信息卡片 */
.market-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 60px;
}

.market-card {
  position: relative;
  width: 240px;
  height: 128px;
  border-radius: 8px;
  overflow: hidden;
}

.market-card .card-background {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  border: none;
}

.market-card .card-content {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-header {
  margin-bottom: 8px;
}

.card-title {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #E0E0E0;
}

.card-value {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.value-number {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 1.33;
  color: #FFD700;
}

.value-unit {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #E0E0E0;
}

/* 下半部分内容 */
.lower-content {
  display: flex;
  gap: 24px;
  margin-bottom: 40px;
}

.withdraw-section {
  flex: 1;
}

.exchange-section {
  flex: 1;
}

/* 提现申请卡片 */
.withdraw-card {
  position: relative;
  width: 500px;
  height: 420px;
  border-radius: 8px;
  overflow: hidden;
}

.withdraw-card .card-background {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  border: none;
}

.withdraw-card .card-content {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.withdraw-title {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.4;
  color: #FFFFFF;
  margin-bottom: 24px;
}

.withdraw-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.form-header {
  margin-bottom: 8px;
}

.form-label {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #E0E0E0;
}

.form-input-group {
  margin-bottom: 16px;
}

.input-container {
  position: relative;
  width: 100%;
}

.form-input {
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 8px;
  padding: 12px 16px;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #9CA3AF;
  outline: none;
}

.form-input::placeholder {
  color: #9CA3AF;
}

.input-suffix {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #E0E0E0;
}

.upload-section {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.upload-icon {
  width: 16px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #FFD700;
}

.form-note {
  margin-bottom: 24px;
  flex: 1;
}

.note-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #E0E0E0;
}

.apply-button {
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 7.48px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 11.21px 0px rgba(255, 215, 0, 0.5);
  transition: all 0.3s ease;
  margin-top: auto;
}

.apply-button:hover {
  transform: translateY(-2px);
  box-shadow: 0px 4px 15px 0px rgba(255, 215, 0, 0.7);
}

/* 右侧兑换卡片 */
.exchange-card-right {
  position: relative;
  width: 500px;
  height: 420px;
  border-radius: 8px;
  overflow: hidden;
}

.exchange-card-right .card-background {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  border: none;
}

.exchange-card-right .card-content {
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.exchange-inputs {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  justify-content: space-between;
}

.input-group {
  margin-bottom: 12px;
}

.fee-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.fee-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #E0E0E0;
}

.fee-value {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #E0E0E0;
}

.fee-values {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.fee-value-item {
  display: flex;
  align-items: center;
}

.fee-amount {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #FFFFFF;
}

.fee-period {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #FFFFFF;
}

.exchange-button {
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 7.48px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 11.21px 0px rgba(255, 215, 0, 0.5);
  transition: all 0.3s ease;
  margin-top: auto;
}

.exchange-button:hover {
  transform: translateY(-2px);
  box-shadow: 0px 4px 15px 0px rgba(255, 215, 0, 0.7);
}

/* 连接线条 */
.connection-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.line {
  position: absolute;
  background: linear-gradient(90deg, #FFD700 0%, #00BFFF 100%);
  opacity: 0.8;
  border-radius: 2px;
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.3), 0 0 20px rgba(0, 191, 255, 0.2);
}

.line-top-left {
  top: 20px;
  left: 600px;
  width: 120px;
  height: 2px;
}

.line-top-right {
  top: 20px;
  right: 350px;
  width: 120px;
  height: 2px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .main-content {
    padding-left: 100px;
    padding-right: 100px;
  }
  
  .upper-content {
    flex-direction: column;
    gap: 24px;
  }
  
  .account-assets-card {
    width: 100%;
  }
  
  .exchange-card {
    width: 100%;
  }
  
  .market-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .lower-content {
    flex-direction: column;
    gap: 24px;
  }
  
  .withdraw-card,
  .exchange-card-right {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .main-content {
    padding-left: 20px;
    padding-right: 20px;
  }
  
  .main-title {
    font-size: 28px;
  }
  
  .market-cards {
    grid-template-columns: 1fr;
  }
}
</style>

