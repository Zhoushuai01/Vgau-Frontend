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
            <h1 class="main-title">{{ $t('dashboard.mainTitle') }} <span class="highlight">DAO</span> {{ $t('dashboard.mainTitleSuffix') }}</h1>
          </div>
          
          <!-- 账户资产卡片 -->
          <div class="account-assets-card">
            <div class="card-background"></div>
            <div class="card-content">
              <h2 class="card-title">{{ $t('dashboard.accountAssets') }}</h2>
              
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
              <div class="exchange-form">
                <!-- 输入区域 -->
                <div class="input-section">
                  <div class="input-label">{{ exchangeDirection === 'vgau-to-usdt' ? $t('dashboard.from') : $t('dashboard.enterAmountToExchange') }}</div>
                  <div class="token-input">
                    <div class="token-icon">
                      <div class="vga-icon"></div>
                    </div>
                    <div class="token-info">
                      <span class="token-name">VGAU</span>
                      <input 
                        type="number" 
                        v-model="vgauAmount" 
                        class="token-amount-input"
                        placeholder="0"
                        step="1"
                        min="0"
                        @input="handleVgauInput"
                      />
                    </div>
                  </div>
                  
                  <div class="network-info">
                    <span class="network-label">{{ $t('dashboard.currentNetwork') }}:</span>
                    <span class="network-name">{{ currentNetworkName }}</span>
                  </div>
                </div>
                
                <!-- 方向切换按钮 -->
                <div class="direction-toggle">
                  <button class="toggle-button" @click="toggleExchangeDirection">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 3L8 13M8 13L4 9M8 13L12 9" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M8 3L8 13M8 3L4 7M8 3L12 7" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                
                <!-- 输出区域 -->
                <div class="output-section">
                  <div class="output-label">{{ exchangeDirection === 'vgau-to-usdt' ? $t('dashboard.to') : $t('dashboard.requiredAmount') }}</div>
                  <div class="token-input">
                    <div class="token-icon">
                      <div class="usdt-icon"></div>
                    </div>
                    <div class="token-info">
                      <span class="token-name">USDT</span>
                      <span class="token-amount">{{ calculatedOutput }}</span>
                    </div>
                  </div>
                </div>
                
                <!-- 错误信息 -->
                <div v-if="exchangeError" class="error-message">
                  {{ exchangeError }}
                </div>
                
                <button 
                  class="exchange-button" 
                  @click="handleExchange"
                  :disabled="!canExchange || isExchanging"
                >
                  <span v-if="isExchanging">{{ $t('dashboard.processing') }}</span>
                  <span v-else>{{ $t('dashboard.exchange') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 中间标题 -->
      <div class="middle-title">
        <h2 class="platform-title">{{ $t('dashboard.platformTitle') }}</h2>
      </div>
      
      <!-- 市场信息卡片 -->
      <div class="market-cards">
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">{{ $t('dashboard.platformMarketPrice') }}</span>
            </div>
            <div class="card-value">
              <span class="value-number">{{ accountData.currentGoldPricePerGram }}</span>
              <span class="value-unit">USDT/g</span>
            </div>
          </div>
        </div>
        
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">{{ $t('dashboard.currentGoldRate') }}</span>
            </div>
            <div class="card-value">
              <span class="value-number">{{ accountData.currentGoldPricePerGram }}</span>
              <span class="value-unit">USDT/g</span>
            </div>
          </div>
        </div>
        
        <div class="market-card">
          <div class="card-background"></div>
          <div class="card-content">
            <div class="card-header">
              <span class="card-title">{{ $t('dashboard.contractVgauBalance') }}</span>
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
              <span class="card-title">{{ $t('dashboard.goldInventory') }}</span>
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
              <h3 class="withdraw-title">{{ $t('dashboard.applyToWithdrawGold') }}</h3>
              
              <div class="withdraw-form">
                <div class="form-header">
                  <span class="form-label">{{ $t('dashboard.enterVgtTransactionAmount') }}</span>
                </div>
                
                <div class="form-input-group">
                  <div class="input-container">
                    <input 
                      type="number" 
                      v-model="vgauWithdrawAmount" 
                      class="form-input" 
                      :placeholder="$t('dashboard.enterVgtAmountToWithdraw')"
                      step="1"
                      min="0"
                    />
                    <div class="input-suffix">
                      <span class="suffix-text">VGAU</span>
                    </div>
                  </div>
                </div>
                
                <div class="upload-section">
                  <div class="upload-icon" @click="triggerFileUpload">
                    <img src="../assets/dashboard/upload.png" alt="Upload" class="upload-image">
                  </div>
                  <span class="upload-text">{{ $t('dashboard.uploadTransactionCertificate') }} ({{ transactionFiles.length }}/3)</span>
                </div>
                <!-- 显示已选择的文件 -->
                <div v-if="transactionFiles.length > 0" class="selected-files">
                  <div v-for="(fileInfo, index) in transactionFiles" :key="index" class="selected-file">
                    <span class="file-name">{{ fileInfo.name }}</span>
                    <button class="remove-file" @click="removeTransactionFile(index)">×</button>
                  </div>
                </div>
                <input 
                  type="file" 
                  ref="transactionFileInput" 
                  @change="handleTransactionFileUpload" 
                  accept="image/*,.pdf,.doc,.docx" 
                  multiple
                  style="display: none;"
                />
                
                <!-- 靠近按钮的交易金额提示 -->
                <div class="transaction-note">
                  <span class="transaction-note-text">{{ $t('dashboard.transactionNote') }}</span>
                </div>
                
                <button class="apply-button" @click="handleApplyWithdraw" :disabled="isApplying">
                  <span v-if="isApplying" class="button-text">{{ $t('dashboard.processing') }}</span>
                  <span v-else class="button-text">{{ $t('dashboard.apply') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        

      </div>
    </div>
    
    <!-- 底部导航 -->
    <BottomNavbar />
    

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted, onUnmounted, ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import TopNavbar from './TopNavbar.vue'
import BottomNavbar from './BottomNavbar.vue'

import { useScrollMemory } from '../utils/scrollMemory.js'
import contractService from '../services/contractService.js'
import web3Service from '../services/web3Service.js'
import refreshHandler from '../utils/refreshHandler.js'
import BigIntUtils from '../utils/bigIntUtils.js'
import { api } from '../utils/ApiClient.js'
import authService from '../services/authService.js'

const router = useRouter()
const { t: $t } = useI18n()

// 使用滚动位置记忆功能
const { scrollToTop, scrollToBottom, scrollToPosition, getCurrentScrollPosition, clearScrollPosition, saveScrollPosition } = useScrollMemory('dashboard')

// 响应式数据
const accountData = reactive({
  vgauBalance: '0',
  usdtBalance: '0.00',
  vgauTotalSupply: '0',
  currentGoldPrice: '0.00',
  currentGoldPricePerGram: '0.00', // 每克黄金价格
  contractUsdtBalance: '0.00',
  contractVgauBalance: '0',
  kycThreshold: '0.00',
  userTotalExchangeUsdtAmount: '0.00'
})

const isLoading = ref(false)
const isWalletConnected = ref(false)

// 文件上传相关
const transactionFileInput = ref(null)
const transactionFiles = ref([])
const isApplying = ref(false)
const vgauWithdrawAmount = ref('')

// 兑换相关数据
const vgauAmount = ref('')
const isExchanging = ref(false)
const exchangeError = ref('')
const exchangeRate = ref('0.00') // 实时兑换率，初始为0等待加载
const exchangeDirection = ref('usdt-to-vgau') // 兑换方向：vgau-to-usdt 或 usdt-to-vgau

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
  // TopNavbar已经处理了登出逻辑，这里只需要处理UI更新
  console.log('🚪 处理登出后的UI更新...')
  
  // 滚动到页面顶部并跳转到首页
  window.scrollTo(0, 0)
  router.push('/home')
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
  
  // 监听网络变化事件
  if (window.ethereum) {
    window.ethereum.on('chainChanged', handleChainChanged)
  }
  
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
  
  // 清理网络变化监听器
  if (window.ethereum) {
    window.ethereum.removeListener('chainChanged', handleChainChanged)
  }
  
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
    isLoading.value = true
    console.log('🔄 Loading contract data...')

    // 初始化合约服务
    await contractService.initialize()

    if (web3Service.isConnected()) {
      // 钱包已连接，获取所有账户数据
      console.log('🔗 Wallet connected, loading all account data...')
      const data = await contractService.getAllAccountData()
      
      // 更新响应式数据
      Object.assign(accountData, data)
      
      // 更新兑换率
      await updateExchangeRate()
      
      console.log('✅ All account data loaded successfully:', data)
    } else {
      // 钱包未连接，只获取公共数据
      console.log('🔓 Wallet not connected, loading public data only...')
      const publicData = await contractService.getPublicData()
      
      // 更新公共数据
      Object.assign(accountData, {
        currentGoldPrice: publicData.currentGoldPrice,
        contractUsdtBalance: publicData.contractUsdtBalance,
        contractVgauBalance: publicData.contractVgauBalance,
        kycThreshold: publicData.kycThreshold
      })
      
      // 更新兑换率（钱包未连接时也要更新）
      await updateExchangeRate()
      
      console.log('✅ Public data loaded successfully:', publicData)
    }
    
    // 计算每克黄金价格（无论钱包是否连接都计算）
    if (accountData.currentGoldPrice && parseFloat(accountData.currentGoldPrice) > 0) {
      accountData.currentGoldPricePerGram = contractService.calculateGoldPricePerGram(accountData.currentGoldPrice)
      console.log('✅ 计算每克金价:', accountData.currentGoldPricePerGram)
    }
    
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
      
      // 确保网络信息已获取
      if (!web3Service.networkId) {
        console.log('🔄 检测网络信息...')
        await web3Service.detectCurrentNetwork()
      }
      
      await loadContractData()
    } else {
      console.log('ℹ️ 钱包未连接，加载公共数据...')
      // 即使钱包未连接也要加载公共数据（黄金价格等）
      await loadContractData()
    }
  } catch (error) {
    console.error('❌ 检查钱包连接状态失败:', error)
  }
}



// 处理钱包连接成功事件
const handleWalletConnected = async (event) => {
  try {
    console.log('🎉 Wallet connected, loading contract data...')
    isWalletConnected.value = true
    
    // 强制重新检测网络信息
    console.log('🔄 强制检测网络信息...')
    await web3Service.detectCurrentNetwork()
    
    console.log('🔍 网络检测完成，当前网络ID:', web3Service.networkId)
    
    // 等待一下确保web3Service已经初始化
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 加载合约数据
    await loadContractData()
  } catch (error) {
    console.error('❌ Failed to handle wallet connection:', error)
  }
}

// 处理网络变化事件
const handleChainChanged = async (chainId) => {
  console.log('🔄 Network changed:', chainId)
  
  try {
    // 先更新web3Service的网络信息
    await web3Service.detectCurrentNetwork()
    
    // 网络变化时重新加载数据
    if (isWalletConnected.value) {
      await loadContractData()
    }
  } catch (error) {
    console.error('❌ 处理网络变化失败:', error)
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
    currentGoldPricePerGram: '0.00',
    contractUsdtBalance: '0.00',
    contractVgauBalance: '0',
    kycThreshold: '0.00',
    userTotalExchangeUsdtAmount: '0.00'
  })
  
  // 清空兑换相关数据
  vgauAmount.value = ''
  exchangeError.value = ''
  exchangeRate.value = '0.00'
  
  console.log('✅ 钱包断开连接处理完成，所有数据已清空')
}

// 定期刷新数据
const startDataRefresh = () => {
  setInterval(async () => {
    // 无论钱包是否连接都刷新数据
    // 钱包连接时刷新所有数据，未连接时只刷新公共数据
    await loadContractData()
  }, 30000) // 每30秒刷新一次
}

// 获取实时兑换率
const updateExchangeRate = async () => {
  try {
    if (!contractService.isInitialized) {
      await contractService.initialize()
    }
    
    const goldPrice = parseFloat(accountData.currentGoldPrice)
    if (goldPrice > 0) {
      // 调用合约获取1 VGAU兑换的USDT数量
      const usdtAmount = await contractService.getRequiredUSDTByVGAU(1, goldPrice)
      // 安全处理BigInt转换
      exchangeRate.value = safeBigIntToString(usdtAmount)
      console.log('✅ 更新实时兑换率:', exchangeRate.value)
      console.log('✅ 基于黄金价格:', goldPrice, 'USDT/oz')
      console.log('✅ 每克金价:', accountData.currentGoldPricePerGram, 'USDT/g')
    } else {
      console.log('⚠️ 黄金价格无效，无法计算兑换率')
      exchangeRate.value = '0.00'
    }
  } catch (error) {
    console.error('❌ 获取兑换率失败:', error)
    // 使用默认兑换率
    exchangeRate.value = '3323.55'
    console.log('⚠️ 使用默认兑换率:', exchangeRate.value)
  }
}

// 计算输出数量
const calculatedOutput = computed(() => {
  if (!vgauAmount.value || parseFloat(vgauAmount.value) <= 0) return '0.00'
  
  const inputAmount = parseFloat(vgauAmount.value)
  
  // 检查钱包是否连接
  if (!isWalletConnected.value) {
    // 钱包未连接时，使用每克黄金价格进行计算
    const goldPricePerGram = parseFloat(accountData.currentGoldPricePerGram)
    if (goldPricePerGram > 0) {
      if (exchangeDirection.value === 'vgau-to-usdt') {
        // VGAU 兑换 USDT：1 VGAU = 1克黄金，所以直接乘以每克价格
        return (inputAmount * goldPricePerGram).toFixed(2)
      } else {
        // USDT 兑换 VGAU：1 VGAU = 1克黄金，所以直接乘以每克价格
        return (inputAmount * goldPricePerGram).toFixed(2)
      }
    }
    return '0.00'
  } else {
    // 钱包已连接时，使用实时汇率进行计算
    const currentRate = parseFloat(exchangeRate.value)
    
    if (currentRate > 0) {
      if (exchangeDirection.value === 'vgau-to-usdt') {
        // VGAU 兑换 USDT
        return (inputAmount * currentRate).toFixed(2)
      } else {
        // USDT 兑换 VGAU（输入VGAU数量，计算需要的USDT数量）
        return (inputAmount * currentRate).toFixed(2)
      }
    }
    
    return '0.00'
  }
})

// 获取当前网络名称
const currentNetworkName = computed(() => {
  console.log('🔍 检查网络连接状态:', {
    isConnected: web3Service.isConnected(),
    networkId: web3Service.networkId,
    currentAccount: web3Service.currentAccount,
    web3: !!web3Service.web3,
    isWalletConnectedValue: isWalletConnected.value
  })
  
  if (!isWalletConnected.value || !web3Service.isConnected()) {
    console.log('🔍 钱包未连接或web3Service未连接')
    return $t('dashboard.notConnected')
  }
  
  const networkId = web3Service.networkId
  console.log('🔍 当前网络ID:', networkId, typeof networkId)
  
  if (!networkId) {
    console.log('🔍 网络ID为空，返回检测中...')
    return $t('dashboard.detectingNetwork')
  }
  
  // 使用国际化的网络名称
  const networkKey = networkId.toString()
  const networkName = $t(`dashboard.networks.${networkKey}`)
  
  console.log('🔍 网络翻译查找:', {
    networkKey,
    networkName,
    isTranslationFound: !networkName.startsWith('dashboard.networks.')
  })
  
  // 如果翻译存在且不是键名本身，则返回翻译
  if (networkName && !networkName.startsWith('dashboard.networks.')) {
    return networkName
  }
  
  // 如果翻译不存在，返回默认格式
  return `Network ${networkId}`
})

// 检查是否可以兑换
const canExchange = computed(() => {
  if (!vgauAmount.value || parseFloat(vgauAmount.value) <= 0) return false
  
  const inputAmount = parseFloat(vgauAmount.value)
  
  if (exchangeDirection.value === 'vgau-to-usdt') {
    // VGAU 兑换 USDT：检查VGAU余额
    const vgauBalance = parseFloat(accountData.vgauBalance)
    return inputAmount <= vgauBalance && inputAmount > 0
  } else {
    // USDT 兑换 VGAU：检查USDT余额（计算需要的USDT数量）
    const requiredUsdt = parseFloat(calculatedOutput.value)
    const usdtBalance = parseFloat(accountData.usdtBalance)
    return requiredUsdt <= usdtBalance && inputAmount > 0
  }
})

// 切换兑换方向
const toggleExchangeDirection = () => {
  exchangeDirection.value = exchangeDirection.value === 'vgau-to-usdt' ? 'usdt-to-vgau' : 'vgau-to-usdt'
  console.log('🔄 切换兑换方向:', exchangeDirection.value)
}

// 处理VGAU输入，确保只能输入整数
const handleVgauInput = (event) => {
  const value = event.target.value
  // 移除所有非数字字符，只保留整数
  const integerValue = value.replace(/[^0-9]/g, '')
  // 更新输入值
  vgauAmount.value = integerValue
}

// 安全处理BigInt转换（使用BigIntUtils的方法）
const safeBigIntToString = (value) => {
  // 导入BigIntUtils并使用其安全转换方法
  return BigIntUtils.safeToString(value)
}

// 触发文件上传
const triggerFileUpload = () => {
  transactionFileInput.value.click()
}

// 移除交易证书文件
const removeTransactionFile = (index) => {
  transactionFiles.value.splice(index, 1)
  console.log('🗑️ 交易证书文件已移除，剩余文件数:', transactionFiles.value.length)
}

// 处理交易证书文件上传
const handleTransactionFileUpload = async (event) => {
  try {
    const files = Array.from(event.target.files)
    if (files.length === 0) return
    
    // 检查文件数量限制
    if (transactionFiles.value.length + files.length > 3) {
      alert('最多只能上传3个文件，当前已有' + transactionFiles.value.length + '个文件')
      return
    }
    
    // 立即上传每个文件
    for (const file of files) {
      // 检查文件大小（50MB限制）
      if (file.size > 50 * 1024 * 1024) {
        alert('文件大小不能超过50MB')
        continue
      }
      
      // 检查文件类型
      const allowedTypes = [
        'image/jpeg', 
        'image/png', 
        'image/gif', 
        'image/webp', 
        'application/pdf',
        'application/msword', // .doc
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' // .docx
      ]
      if (!allowedTypes.includes(file.type)) {
        alert('Only images, PDF and Word files are supported')
        continue
      }
      
      try {
        console.log('📤 立即上传文件:', file.name)
        
        // 创建FormData并立即上传
        const fileFormData = new FormData()
        fileFormData.append('file', file)
        
        const uploadResponse = await api.upload('/api/vgau-cashout/files/upload', fileFormData, {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            )
            console.log(`📤 文件 ${file.name} 上传进度: ${percentCompleted}%`)
          }
        })
        
        if (uploadResponse.isSuccess()) {
          const responseData = uploadResponse.getData()
          console.log('📄 上传响应数据:', responseData)
          
          // 检查嵌套的data结构
          const actualData = responseData?.data || responseData
          console.log('📄 实际数据:', actualData)
          
          // 尝试多种可能的文件ID字段名
          const fileId = actualData?.tempFileId || 
                        actualData?.fileId || 
                        actualData?.id || 
                        actualData?.file_id ||
                        actualData?.temp_file_id
          
          if (fileId) {
            // 保存文件信息（包含原始文件和临时文件ID）
            transactionFiles.value.push({
              file: file,
              tempFileId: fileId,
              name: file.name,
              size: file.size
            })
            console.log(`✅ 文件 ${file.name} 上传成功，临时文件ID:`, fileId)
          } else {
            console.error('❌ 响应数据中未找到文件ID字段:', actualData)
            throw new Error(`文件 ${file.name} 上传成功但未返回文件ID。响应数据: ${JSON.stringify(actualData)}`)
          }
        } else {
          throw new Error(`文件 ${file.name} 上传失败: ${uploadResponse.getMessage()}`)
        }
      } catch (uploadError) {
        console.error(`❌ 文件 ${file.name} 上传失败:`, uploadError)
        alert(`文件 ${file.name} 上传失败: ${uploadError.message}`)
      }
    }
    
    console.log('📁 当前已上传文件总数:', transactionFiles.value.length)
    
  } catch (error) {
    console.error('❌ 文件处理失败:', error)
    alert('文件处理失败，请重试')
  } finally {
    // 清空input，允许重复选择同一文件
    event.target.value = ''
  }
}

// 处理提现申请
const handleApplyWithdraw = async () => {
  try {
    // 检查VGAU数量
    if (!vgauWithdrawAmount.value || parseFloat(vgauWithdrawAmount.value) <= 0) {
      alert('请输入有效的VGAU提现数量')
      return
    }
    
    // 检查是否已上传文件
    if (transactionFiles.value.length === 0) {
      alert('请先上传交易证书文件')
      return
    }
    
    isApplying.value = true
    
    console.log('🚀 开始VGAU提现申请流程...')
    
    // 收集已上传文件的临时文件ID
    const uploadedFileIds = transactionFiles.value.map(fileInfo => fileInfo.tempFileId)
    
    console.log('📄 使用已上传的文件ID列表:', uploadedFileIds)
    
    // 提交提现申请
    console.log('📤 提交提现申请...')
    const applicationData = {
       vgauAmount: parseInt(vgauWithdrawAmount.value),
      transactionProofTempFileIds: uploadedFileIds
    }
    
    console.log('📄 申请数据:', applicationData)
    
    const applyResponse = await api.post('/api/vgau-cashout/apply', applicationData)
    
    if (applyResponse.isSuccess()) {
      console.log('✅ 提现申请提交成功:', applyResponse.getData())
      alert('提现申请提交成功！')
      
      // 清空表单数据
      vgauWithdrawAmount.value = ''
      transactionFiles.value = []
      
      // 重置文件输入
      if (transactionFileInput.value) {
        transactionFileInput.value.value = ''
      }
    } else {
      throw new Error(applyResponse.getMessage() || '提现申请失败')
    }
    
  } catch (error) {
    console.error('❌ 提现申请失败:', error)
    alert(error.message || '提现申请失败，请重试')
  } finally {
    isApplying.value = false
  }
}

// 处理兑换
const handleExchange = async () => {
  try {
    if (!canExchange.value) return
    
    isExchanging.value = true
    exchangeError.value = ''
    
    const inputAmount = parseFloat(vgauAmount.value)
    
    // 确保合约服务已初始化
    if (!contractService.isInitialized) {
      await contractService.initialize()
    }
    
    if (exchangeDirection.value === 'vgau-to-usdt') {
      // VGAU 兑换 USDT
      
      // 检查VGAU授权
      const allowance = await contractService.getVGAUAllowance(
        contractService.currentAccount,
        contractService.vgauExchangeContract._address
      )
      
      // 安全处理BigInt转换
      const allowanceStr = safeBigIntToString(allowance)
      if (parseFloat(allowanceStr) !== inputAmount) {
        // 需要授权
        await contractService.approveVGAU(
          contractService.vgauExchangeContract._address,
          inputAmount.toString()
        )
      }
      
      // 执行兑换
      const result = await contractService.exchangeVgauToUsdt(inputAmount.toString())
      console.log('VGAU to USDT exchange successful:', result)
      
      // 兑换成功，清空错误信息
      exchangeError.value = ''
      
    } else {
      // USDT 兑换 VGAU（输入VGAU数量，计算需要的USDT数量）
      
      // 计算需要的USDT数量
      const requiredUsdtAmount = parseFloat(calculatedOutput.value)
      
      console.log('🔍 USDT兑换VGAU参数:', {
        inputVgauAmount: inputAmount,
        requiredUsdtAmount: requiredUsdtAmount,
        userUsdtBalance: accountData.usdtBalance,
        userVgauBalance: accountData.vgauBalance,
        contractVgauBalance: accountData.contractVgauBalance
      })
      
      // 检查USDT兑换总额是否超过10万
      const currentTotalUsdt = parseFloat(accountData.userTotalExchangeUsdtAmount)
      const newTotalUsdt = currentTotalUsdt + requiredUsdtAmount
      
      if (newTotalUsdt > 100000) {
        // 超过10万USDT，需要KYC认证
        exchangeError.value = $t('dashboard.errors.kycRequired')
        return
      }
      
      // 检查用户USDT余额是否足够
      if (parseFloat(accountData.usdtBalance) < requiredUsdtAmount) {
        exchangeError.value = `USDT余额不足，需要: ${requiredUsdtAmount}, 当前: ${accountData.usdtBalance}`
        return
      }
      
      // 检查USDT授权
      const allowance = await contractService.getUSDTAllowance(
        contractService.currentAccount,
        contractService.vgauExchangeContract._address
      )
      
      // 安全处理BigInt转换
      const allowanceStr = safeBigIntToString(allowance)
      console.log('🔍 USDT授权检查:', {
        allowance: allowanceStr,
        required: requiredUsdtAmount,
        needsApproval: parseFloat(allowanceStr) < requiredUsdtAmount
      })
      
      // 使用合约实时价格计算精确的USDT需求量
      let contractRequiredUsdt = requiredUsdtAmount
      try {
        // 获取合约的实时价格数据
        const contractPriceData = await contractService.vgauExchangeContract.methods.getLatestValidXAUPrice().call()
        const contractPrice = BigIntUtils.formatBigIntToReadable(contractPriceData.price, 8, 2)
        
        // 使用合约实时价格重新计算USDT需求
        contractRequiredUsdt = parseFloat(await contractService.getRequiredUSDTByVGAU(inputAmount, contractPrice))
        
        console.log('🔍 价格对比:', {
          frontendPrice: accountData.currentGoldPrice,
          contractPrice: contractPrice,
          frontendCalculated: requiredUsdtAmount,
          contractCalculated: contractRequiredUsdt
        })
      } catch (priceError) {
        console.warn('⚠️ 无法获取合约实时价格，使用前端计算值:', priceError.message)
      }
      
      // 添加1%的小缓冲，避免因微小价格波动导致授权不足
      const bufferAmount = Math.ceil(contractRequiredUsdt * 1.01) // 1%缓冲，向上取整
      
      console.log('🔍 授权判断:', {
        currentAllowance: parseFloat(allowanceStr),
        contractRequiredUsdt: contractRequiredUsdt,
        bufferAmount: bufferAmount,
        needsApproval: parseFloat(allowanceStr) < bufferAmount
      })
      
      if (parseFloat(allowanceStr) < bufferAmount) {
        // 需要授权（使用1%缓冲的USDT数量）
        console.log('🔐 开始USDT授权:', bufferAmount, '(需要:', contractRequiredUsdt, '+ 1%缓冲)')
        await contractService.approveUSDT(
          contractService.vgauExchangeContract._address,
          bufferAmount.toString()
        )
        console.log('✅ USDT授权完成')
        
        // 重新检查授权是否成功
        const newAllowance = await contractService.getUSDTAllowance(
          contractService.currentAccount,
          contractService.vgauExchangeContract._address
        )
        const newAllowanceStr = safeBigIntToString(newAllowance)
        console.log('🔍 授权后的新额度:', newAllowanceStr)
      } else {
        console.log('✅ 当前授权额度已足够，无需重新授权')
      }
      
      // 执行兑换（参数是想要获得的VGAU数量，合约会计算并扣除相应的USDT）
      console.log('🔄 开始执行USDT兑换VGAU:', inputAmount)
      const result = await contractService.exchangeUsdtToExactVgau(inputAmount.toString())
      console.log('✅ USDT to VGAU exchange successful:', result)
      
      // 兑换成功，清空错误信息
      exchangeError.value = ''
    }
    
    // 清空输入
    vgauAmount.value = ''
    
    // 刷新合约数据
    await loadContractData()
    
  } catch (error) {
    console.error('Exchange failed:', error)
    
    // 处理特定的错误信息
    let errorMessage = error.message || 'Exchange failed. Please try again.'
    
    // 检查是否是KYC相关错误（合约返回的KYC错误）
    if (errorMessage.includes('先完成KYC认证，再继续兑换') || 
        errorMessage.includes('KYC verification required') ||
        errorMessage.includes('KYC required') ||
        errorMessage.includes('kyc') ||
        errorMessage.includes('authentication') ||
        errorMessage.includes('verification') ||
        errorMessage.includes('user must be bound') ||
        errorMessage.includes('bound and KYC')) {
      errorMessage = $t('dashboard.errors.kycRequired')
    } 
    // 检查是否是余额不足错误
    else if (errorMessage.includes('insufficient') || 
             errorMessage.includes('balance') ||
             errorMessage.includes('余额不足') ||
             errorMessage.includes('Insufficient funds') ||
             errorMessage.includes('insufficient balance')) {
      if (exchangeDirection.value === 'vgau-to-usdt') {
        errorMessage = $t('dashboard.errors.insufficientVgau')
      } else {
        errorMessage = $t('dashboard.errors.insufficientUsdt')
      }
    }
    // 检查是否是授权错误
    else if (errorMessage.includes('allowance') || 
             errorMessage.includes('approve') ||
             errorMessage.includes('授权') ||
             errorMessage.includes('approval') ||
             errorMessage.includes('insufficient allowance')) {
      errorMessage = $t('dashboard.errors.allowanceRequired')
    }
    // 检查是否是网络错误
    else if (errorMessage.includes('network') || 
             errorMessage.includes('connection') ||
             errorMessage.includes('网络') ||
             errorMessage.includes('连接') ||
             errorMessage.includes('timeout') ||
             errorMessage.includes('fetch')) {
      errorMessage = $t('dashboard.errors.networkError')
    }
    // 检查是否是合约暂停错误
    else if (errorMessage.includes('paused') || 
             errorMessage.includes('暂停') ||
             errorMessage.includes('maintenance') ||
             errorMessage.includes('contract paused')) {
      errorMessage = $t('dashboard.errors.contractPaused')
    }
    // 检查是否是Internal JSON-RPC error
    else if (errorMessage.includes('Internal JSON-RPC error') || 
             errorMessage.includes('internal json-rpc error')) {
      errorMessage = '交易执行失败，可能原因：合约余额不足、网络拥堵或参数错误。请检查余额后重试。'
    }
    // 检查是否是用户拒绝交易
    else if (errorMessage.includes('user rejected') ||
             errorMessage.includes('user denied') ||
             errorMessage.includes('rejected') ||
             errorMessage.includes('denied') ||
             errorMessage.includes('cancelled') ||
             errorMessage.includes('canceled')) {
      errorMessage = $t('dashboard.errors.userRejected')
    }
    // 检查是否是Gas费用不足
    else if (errorMessage.includes('gas') ||
             errorMessage.includes('insufficient gas') ||
             errorMessage.includes('out of gas')) {
      errorMessage = $t('dashboard.errors.insufficientGas')
    }
    // 默认错误信息
    else {
      errorMessage = $t('dashboard.errors.exchangeFailed')
    }
    
    exchangeError.value = errorMessage
  } finally {
    isExchanging.value = false
  }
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
  width: 400px;
  height: auto;
  min-height: 500px;
  border-radius: 20px;
  overflow: hidden;
}

.exchange-card .card-background {
  border-image: linear-gradient(180deg, #FFD700 0%, #00BFFF 100%) 1;
}

.exchange-card .card-content {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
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
  padding: 16px;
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
  gap: 16px;
  flex: 1;
  min-width: 0;
}

.token-name {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  flex-shrink: 0;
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

/* 新的兑换界面样式 */
.exchange-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 20px;
  line-height: 1.4;
  color: #FFFFFF;
  margin-bottom: 24px;
  text-align: center;
}

.exchange-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.input-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.33;
  color: #9CA3AF;
}

.token-input {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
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

.vga-icon {
  width: 24px;
  height: 24px;
  background: #FFD700;
  border-radius: 50%;
}

.usdt-icon {
  width: 24px;
  height: 24px;
  background: #26A17B;
  border-radius: 50%;
}

.token-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex: 1;
  min-width: 0;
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

.token-amount-input {
  background: transparent;
  border: none;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  text-align: right;
  outline: none;
  width: 150px;
  padding: 0;
}

.token-amount-input::placeholder {
  color: #9CA3AF;
}

/* 移除数字输入框的加减按钮 */
.token-amount-input::-webkit-outer-spin-button,
.token-amount-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.token-amount-input[type=number] {
  -moz-appearance: textfield;
}

.network-info {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.network-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #9CA3AF;
}

.network-name {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  color: #FFD700;
}

.direction-toggle {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.toggle-button {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.toggle-button:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.output-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.output-label {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.33;
  color: #9CA3AF;
}

.error-message {
  background: rgba(244, 67, 54, 0.1);
  border: 1px solid rgba(244, 67, 54, 0.3);
  border-radius: 8px;
  padding: 12px;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #f44336;
}

.exchange-button {
  width: 100%;
  height: 52px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.2;
  color: #FFFFFF;
}

.exchange-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.exchange-button:disabled {
  background: rgba(255, 255, 255, 0.05);
  cursor: not-allowed;
  transform: none;
  color: #9CA3AF;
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



/* 提现申请卡片 */
.withdraw-card {
  position: relative;
  width: 500px;
  height: 480px;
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
  font-size: 18px;
  line-height: 1.4;
  color: #FFFFFF;
  margin-bottom: 16px;
}

.withdraw-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.form-header {
  margin-bottom: 8px;
}

.form-label {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.43;
  color: #E0E0E0;
}

.form-input-group {
  margin-bottom: 12px;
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

/* 移除数字输入框的加减按钮 */
.form-input::-webkit-outer-spin-button,
.form-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.form-input[type=number] {
  -moz-appearance: textfield;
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
  gap: 6px;
  margin-bottom: 12px;
}

.upload-icon {
  width: 16px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-image {
  width: 16px;
  height: 18px;
  object-fit: contain;
}

.upload-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.43;
  color: #FFD700;
}

.upload-icon {
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-icon:hover {
  transform: scale(1.1);
}

.selected-files {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
}

.selected-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  padding: 6px 10px;
}

.file-name {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 11px;
  line-height: 1.33;
  color: #E0E0E0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-file {
  background: none;
  border: none;
  color: #f44336;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  padding: 0;
  margin-left: 8px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.remove-file:hover {
  background: rgba(244, 67, 54, 0.1);
  transform: scale(1.1);
}

.form-note {
  margin-bottom: 16px;
  flex: 1;
}

.note-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 11px;
  line-height: 1.33;
  color: #E0E0E0;
}

/* 靠近按钮的交易金额提示样式 */
.transaction-note {
  margin-bottom: 16px;
  flex: 1;
}

.transaction-note-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 11px;
  line-height: 1.33;
  color: #E0E0E0;
}

.apply-button {
  width: 100%;
  height: 44px;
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

.apply-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 4px 15px 0px rgba(255, 215, 0, 0.7);
}

.apply-button:disabled {
  background: rgba(255, 255, 255, 0.3);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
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
  
  .withdraw-card {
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

