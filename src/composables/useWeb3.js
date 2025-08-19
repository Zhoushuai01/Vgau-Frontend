import { ref, computed, onMounted, onUnmounted } from 'vue'
import web3Service from '../services/web3Service'

export function useWeb3() {
  // 状态
  const isConnected = ref(false)
  const isConnecting = ref(false)
  const currentAccount = ref(null)
  const currentNetwork = ref(null)
  const vgauBalance = ref('0')
  const ethBalance = ref('0')
  const goldPrice = ref('0')
  const goldVaultQuantity = ref('0')
  const remainingQuantity = ref('0')
  const kycStatus = ref(false)
  const kycThreshold = ref('0')
  const error = ref(null)

  // 计算属性
  const shortAddress = computed(() => {
    if (!currentAccount.value) return ''
    return `${currentAccount.value.substring(0, 6)}...${currentAccount.value.substring(38)}`
  })

  const networkName = computed(() => {
    return currentNetwork.value?.name || 'Unknown Network'
  })

  const isArbitrum = computed(() => {
    return currentNetwork.value?.name === 'Arbitrum One'
  })

  // 连接钱包
  const connectWallet = async (provider = null) => {
    try {
      isConnecting.value = true
      error.value = null

      // 初始化Web3
      await web3Service.initialize(provider)
      
      // 获取账户
      const accounts = await web3Service.requestAccounts()
      if (accounts && accounts.length > 0) {
        currentAccount.value = accounts[0]
        isConnected.value = true
        
        // 获取网络信息
        currentNetwork.value = web3Service.getCurrentNetwork()
        
        // 加载数据
        await loadWalletData()
        
        // 设置事件监听器
        setupEventListeners()
        
        console.log('Wallet connected successfully')
      }
    } catch (err) {
      error.value = err.message
      console.error('Failed to connect wallet:', err)
      throw err
    } finally {
      isConnecting.value = false
    }
  }

  // 断开连接
  const disconnectWallet = () => {
    try {
      // 移除事件监听器
      web3Service.removeAllListeners()
      
      // 断开Web3连接
      web3Service.disconnect()
      
      // 重置状态
      isConnected.value = false
      currentAccount.value = null
      currentNetwork.value = null
      vgauBalance.value = '0'
      ethBalance.value = '0'
      goldPrice.value = '0'
      goldVaultQuantity.value = '0'
      remainingQuantity.value = '0'
      kycStatus.value = false
      kycThreshold.value = '0'
      error.value = null
      
      console.log('Wallet disconnected successfully')
    } catch (err) {
      console.error('Failed to disconnect wallet:', err)
    }
  }

  // 加载钱包数据
  const loadWalletData = async () => {
    try {
      if (!isConnected.value) return

      // 并行加载所有数据
      const [
        vgauBalanceResult,
        ethBalanceResult,
        goldPriceResult,
        goldVaultQuantityResult,
        remainingQuantityResult,
        kycStatusResult,
        kycThresholdResult
      ] = await Promise.all([
        web3Service.getVGAUBalance(),
        web3Service.getETHBalance(),
        web3Service.getCurrentGoldPrice(),
        web3Service.getGoldVaultQuantity(),
        web3Service.getRemainingQuantity(),
        web3Service.getKYCStatus(),
        web3Service.getKYCThreshold()
      ])

      // 更新状态
      vgauBalance.value = vgauBalanceResult
      ethBalance.value = ethBalanceResult
      goldPrice.value = goldPriceResult
      goldVaultQuantity.value = goldVaultQuantityResult
      remainingQuantity.value = remainingQuantityResult
      kycStatus.value = kycStatusResult
      kycThreshold.value = kycThresholdResult

    } catch (err) {
      console.error('Failed to load wallet data:', err)
      error.value = err.message
    }
  }

  // 刷新数据
  const refreshData = async () => {
    await loadWalletData()
  }

  // 设置事件监听器
  const setupEventListeners = () => {
    // 监听账户变化
    web3Service.onAccountsChanged(async (accounts) => {
      if (accounts && accounts.length > 0) {
        currentAccount.value = accounts[0]
        await loadWalletData()
      } else {
        disconnectWallet()
      }
    })

    // 监听网络变化
    web3Service.onChainChanged(async (chainId) => {
      try {
        // 重新初始化Web3
        await web3Service.initialize()
        currentNetwork.value = web3Service.getCurrentNetwork()
        await loadWalletData()
      } catch (err) {
        console.error('Failed to handle network change:', err)
        disconnectWallet()
      }
    })
  }

  // 切换网络
  const switchNetwork = async (chainId) => {
    try {
      await web3Service.switchNetwork(chainId)
      currentNetwork.value = web3Service.getCurrentNetwork()
      await loadWalletData()
    } catch (err) {
      console.error('Failed to switch network:', err)
      throw err
    }
  }

  // 添加网络
  const addNetwork = async (networkConfig) => {
    try {
      await web3Service.addNetwork(networkConfig)
    } catch (err) {
      console.error('Failed to add network:', err)
      throw err
    }
  }

  // 兑换USDT到VGAU
  const exchangeUSDTForVGAU = async (usdtAmount) => {
    try {
      const result = await web3Service.exchangeUSDTForVGAU(usdtAmount)
      await loadWalletData() // 刷新数据
      return result
    } catch (err) {
      console.error('Failed to exchange USDT for VGAU:', err)
      throw err
    }
  }

  // 兑换VGAU到USDT
  const exchangeVGAUForUSDT = async (vgauAmount) => {
    try {
      const result = await web3Service.exchangeVGAUForUSDT(vgauAmount)
      await loadWalletData() // 刷新数据
      return result
    } catch (err) {
      console.error('Failed to exchange VGAU for USDT:', err)
      throw err
    }
  }

  // 申请提取黄金
  const applyForGoldWithdrawal = async (vgauAmount, transactionCertificate) => {
    try {
      const result = await web3Service.applyForGoldWithdrawal(vgauAmount, transactionCertificate)
      await loadWalletData() // 刷新数据
      return result
    } catch (err) {
      console.error('Failed to apply for gold withdrawal:', err)
      throw err
    }
  }

  // 授权VGAU代币
  const approveVGAU = async (spender, amount) => {
    try {
      const result = await web3Service.approveVGAU(spender, amount)
      return result
    } catch (err) {
      console.error('Failed to approve VGAU:', err)
      throw err
    }
  }

  // 获取授权额度
  const getVGAUAllowance = async (owner, spender) => {
    try {
      return await web3Service.getVGAUAllowance(owner, spender)
    } catch (err) {
      console.error('Failed to get VGAU allowance:', err)
      throw err
    }
  }

  // 检查连接状态
  const checkConnection = async () => {
    try {
      if (web3Service.isConnected()) {
        isConnected.value = true
        currentAccount.value = web3Service.currentAccount
        currentNetwork.value = web3Service.getCurrentNetwork()
        await loadWalletData()
        setupEventListeners()
      }
    } catch (err) {
      console.error('Failed to check connection:', err)
    }
  }

  // 组件挂载时检查连接状态
  onMounted(() => {
    checkConnection()
  })

  // 组件卸载时清理
  onUnmounted(() => {
    web3Service.removeAllListeners()
  })

  return {
    // 状态
    isConnected,
    isConnecting,
    currentAccount,
    currentNetwork,
    vgauBalance,
    ethBalance,
    goldPrice,
    goldVaultQuantity,
    remainingQuantity,
    kycStatus,
    kycThreshold,
    error,
    
    // 计算属性
    shortAddress,
    networkName,
    isArbitrum,
    
    // 方法
    connectWallet,
    disconnectWallet,
    loadWalletData,
    refreshData,
    switchNetwork,
    addNetwork,
    exchangeUSDTForVGAU,
    exchangeVGAUForUSDT,
    applyForGoldWithdrawal,
    approveVGAU,
    getVGAUAllowance,
    checkConnection
  }
} 