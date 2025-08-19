import Web3 from 'web3'
import VGAUTokenABI from '../contracts/abi/VGAUToken.sol/VGAUToken.json'
import VGAUExchangeABI from '../contracts/abi/VGAUExchange.sol/VGAUExchange.json'
import deployedAddresses from '../contracts/deployed_addresses.json'
import { SUPPORTED_NETWORKS, isNetworkSupported } from '../constants/networks.js'

class Web3Service {
  constructor() {
    this.web3 = null
    this.provider = null
    this.accounts = []
    this.currentAccount = null
    this.contracts = {}
    this.networkId = null
    this.chainId = null
    
    // 合约地址
    this.contractAddresses = {
      VGAUToken: deployedAddresses['VGAUContracts#VGAUToken'],
      VGAUExchange: deployedAddresses['VGAUContracts#VGAUExchange'],
      USDT: deployedAddresses['MockBEP20USDTModule#BEP20USDT']
    }
    
    // 网络配置
    this.networks = {}
    SUPPORTED_NETWORKS.forEach(network => {
      this.networks[network.id] = network
    })
  }

  // 初始化Web3
  async initialize(provider = null) {
    try {
      console.log('🚀 开始初始化Web3服务...')
      
      if (provider) {
        this.provider = provider
        this.web3 = new Web3(provider)
      } else if (window.ethereum) {
        this.provider = window.ethereum
        this.web3 = new Web3(window.ethereum)
      } else {
        throw new Error('No Web3 provider detected')
      }

      // 获取当前网络信息
      await this.detectCurrentNetwork()
      
      // 检查网络是否支持
      if (!this.isCurrentNetworkSupported()) {
        console.log('⚠️ 当前网络不支持，尝试切换到BSC测试链...')
        await this.switchToSupportedNetwork()
      }

      // 获取账户
      await this.getAccounts()
      
      // 初始化合约
      await this.initializeContracts()
      
      console.log('✅ Web3初始化成功')
      return true
    } catch (error) {
      console.error('❌ Web3初始化失败:', error)
      throw error
    }
  }

  // 检测当前网络
  async detectCurrentNetwork() {
    try {
      // 使用MetaMask的net_version方法获取网络ID，这样更一致
      this.networkId = await this.provider.request({ method: 'net_version' })
      this.chainId = await this.provider.request({ method: 'eth_chainId' })
      
      // 确保networkId是数字类型
      this.networkId = parseInt(this.networkId, 10)
      
      console.log('🌐 网络检测结果:', {
        networkId: this.networkId,
        chainId: this.chainId,
        networkIdType: typeof this.networkId,
        chainIdType: typeof this.chainId
      })
      
      return {
        networkId: this.networkId,
        chainId: this.chainId,
        isSupported: this.isCurrentNetworkSupported()
      }
    } catch (error) {
      console.error('❌ 网络检测失败:', error)
      throw error
    }
  }

  // 检查当前网络是否支持
  isCurrentNetworkSupported() {
    if (!this.networkId) return false
    
    const isSupported = SUPPORTED_NETWORKS.some(network => network.id === this.networkId)
    console.log(`🔍 网络支持检查: ${this.networkId} -> ${isSupported ? '支持' : '不支持'}`)
    console.log(`   支持的网络IDs: ${SUPPORTED_NETWORKS.map(n => n.id)}`)
    
    return isSupported
  }

  // 切换到支持的网络
  async switchToSupportedNetwork() {
    try {
      console.log('🔄 开始切换到支持的网络...')
      
      // 尝试切换到BSC测试链
      await this.switchToBSCTestnet()
      
      // 重新检测网络
      await this.detectCurrentNetwork()
      
      if (!this.isCurrentNetworkSupported()) {
        throw new Error('Failed to switch to supported network')
      }
      
      console.log('✅ 成功切换到支持的网络')
    } catch (error) {
      console.error('❌ 网络切换失败:', error)
      throw error
    }
  }

  // 获取账户
  async getAccounts() {
    try {
      console.log('👤 获取账户信息...')
      
      // 请求账户连接
      const accounts = await this.provider.request({
        method: 'eth_requestAccounts'
      })
      
      this.accounts = accounts
      this.currentAccount = accounts[0]
      
      console.log('✅ 账户获取成功:', this.currentAccount)
      return this.accounts
    } catch (error) {
      console.error('❌ 账户获取失败:', error)
      throw error
    }
  }

  // 初始化合约
  async initializeContracts() {
    try {
      console.log('📋 初始化智能合约...')
      
      // 初始化VGAU Token合约
      this.contracts.VGAUToken = new this.web3.eth.Contract(
        VGAUTokenABI.abi,
        this.contractAddresses.VGAUToken
      )

      // 初始化VGAU Exchange合约
      this.contracts.VGAUExchange = new this.web3.eth.Contract(
        VGAUExchangeABI.abi,
        this.contractAddresses.VGAUExchange
      )

      console.log('✅ 合约初始化成功')
    } catch (error) {
      console.error('❌ 合约初始化失败:', error)
      throw error
    }
  }

  // 获取当前网络详细信息
  async getCurrentNetworkInfo() {
    try {
      if (!this.networkId) {
        await this.detectCurrentNetwork()
      }
      
      const networkName = this.getNetworkDisplayName(this.networkId)
      const isSupported = this.isCurrentNetworkSupported()
      
      const networkInfo = {
        id: this.networkId,
        chainId: this.chainId,
        name: networkName,
        isSupported: isSupported
      }
      
      console.log('📊 网络信息:', networkInfo)
      return networkInfo
    } catch (error) {
      console.error('❌ 获取网络信息失败:', error)
      return {
        id: null,
        chainId: null,
        name: 'Unknown',
        isSupported: false
      }
    }
  }

  // 获取网络显示名称
  getNetworkDisplayName(networkId) {
    // 首先检查支持的网络
    const supportedNetwork = SUPPORTED_NETWORKS.find(network => network.id === networkId)
    if (supportedNetwork) {
      return supportedNetwork.name
    }
    
    // 常见网络名称映射
    const commonNetworks = {
      1: 'Ethereum Mainnet',
      3: 'Ropsten Testnet',
      4: 'Rinkeby Testnet',
      5: 'Goerli Testnet',
      42: 'Kovan Testnet',
      56: 'BSC Mainnet',
      97: 'BSC Testnet',
      137: 'Polygon Mainnet',
      80001: 'Polygon Mumbai Testnet',
      42161: 'Arbitrum One',
      421614: 'Arbitrum Sepolia'
    }
    
    return commonNetworks[networkId] || `Network ${networkId}`
  }

  // 切换到BSC测试链
  async switchToBSCTestnet() {
    try {
      console.log('🔄 切换到BSC测试链...')
      
      if (!this.provider || !this.provider.request) {
        throw new Error('Provider not available for network switching')
      }
      
      const bscTestnetChainId = '0x61' // 97 in hex
      
      try {
        // 尝试切换到BSC测试链
        await this.provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: bscTestnetChainId }]
        })
        console.log('✅ 成功切换到BSC测试链')
        
        // 等待网络切换完成
        await new Promise(resolve => setTimeout(resolve, 2000))
        
      } catch (switchError) {
        console.log('⚠️ 切换失败，错误代码:', switchError.code)
        
        // 如果网络不存在，尝试添加网络
        if (switchError.code === 4902) {
          console.log('➕ 添加BSC测试链网络...')
          await this.addBSCTestnetNetwork()
          
          // 添加网络后，再次尝试切换
          await this.provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: bscTestnetChainId }]
          })
          console.log('✅ 添加并切换到BSC测试链成功')
          
          // 等待网络切换完成
          await new Promise(resolve => setTimeout(resolve, 2000))
        } else {
          throw switchError
        }
      }
    } catch (error) {
      console.error('❌ 切换到BSC测试链失败:', error)
      throw error
    }
  }

  // 切换到Arbitrum One网络
  async switchToArbitrumOne() {
    try {
      console.log('🔄 切换到Arbitrum One...')
      
      if (!this.provider || !this.provider.request) {
        throw new Error('Provider not available for network switching')
      }
      
      const arbitrumOneChainId = '0xa4b1' // 42161 in hex
      
      try {
        // 尝试切换到Arbitrum One
        await this.provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: arbitrumOneChainId }]
        })
        console.log('✅ 成功切换到Arbitrum One')
        
        // 等待网络切换完成
        await new Promise(resolve => setTimeout(resolve, 2000))
        
      } catch (switchError) {
        console.log('⚠️ 切换失败，错误代码:', switchError.code)
        
        // 如果网络不存在，尝试添加网络
        if (switchError.code === 4902) {
          console.log('➕ 添加Arbitrum One网络...')
          await this.addArbitrumOneNetwork()
          
          // 添加网络后，再次尝试切换
          await this.provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: arbitrumOneChainId }]
          })
          console.log('✅ 添加并切换到Arbitrum One成功')
          
          // 等待网络切换完成
          await new Promise(resolve => setTimeout(resolve, 2000))
        } else {
          throw switchError
        }
      }
    } catch (error) {
      console.error('❌ 切换到Arbitrum One失败:', error)
      throw error
    }
  }

  // 添加BSC测试链网络
  async addBSCTestnetNetwork() {
    try {
      const bscTestnetConfig = {
        chainId: '0x61', // 97 in hex
        chainName: 'BNB Smart Chain Testnet',
        nativeCurrency: {
          name: 'BNB',
          symbol: 'tBNB',
          decimals: 18
        },
        rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545'],
        blockExplorerUrls: ['https://testnet.bscscan.com']
      }
      
      console.log('📝 添加BSC测试链网络配置:', bscTestnetConfig)
      
      await this.provider.request({
        method: 'wallet_addEthereumChain',
        params: [bscTestnetConfig]
      })
      
      console.log('✅ BSC测试链网络添加成功')
      
      // 等待网络添加完成
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('❌ 添加BSC测试链网络失败:', error)
      throw error
    }
  }

  // 添加Arbitrum One网络
  async addArbitrumOneNetwork() {
    try {
      const arbitrumOneConfig = {
        chainId: '0xa4b1', // 42161 in hex
        chainName: 'Arbitrum One',
        nativeCurrency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18
        },
        rpcUrls: ['https://arb1.arbitrum.io/rpc'],
        blockExplorerUrls: ['https://arbiscan.io']
      }
      
      console.log('📝 添加网络配置:', arbitrumOneConfig)
      
      await this.provider.request({
        method: 'wallet_addEthereumChain',
        params: [arbitrumOneConfig]
      })
      
      console.log('✅ Arbitrum One网络添加成功')
      
      // 等待网络添加完成
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('❌ 添加Arbitrum One网络失败:', error)
      throw error
    }
  }

  // ==================== VGAU Token 合约方法 ====================

  // 获取VGAU余额
  async getVGAUBalance(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const balance = await this.contracts.VGAUToken.methods.balanceOf(targetAddress).call()
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ 获取VGAU余额失败:', error)
      throw error
    }
  }

  // 获取VGAU总供应量
  async getVGAUTotalSupply() {
    try {
      const totalSupply = await this.contracts.VGAUToken.methods.totalSupply().call()
      return this.web3.utils.fromWei(totalSupply, 'ether')
    } catch (error) {
      console.error('❌ 获取VGAU总供应量失败:', error)
      throw error
    }
  }

  // 获取VGAU代币信息
  async getVGAUTokenInfo() {
    try {
      const [name, symbol, decimals] = await Promise.all([
        this.contracts.VGAUToken.methods.name().call(),
        this.contracts.VGAUToken.methods.symbol().call(),
        this.contracts.VGAUToken.methods.decimals().call()
      ])
      
      return { name, symbol, decimals: parseInt(decimals) }
    } catch (error) {
      console.error('❌ 获取VGAU代币信息失败:', error)
      throw error
    }
  }

  // 授权VGAU代币
  async approveVGAU(spender, amount) {
    try {
      const weiAmount = this.web3.utils.toWei(amount.toString(), 'ether')
      const gasEstimate = await this.contracts.VGAUToken.methods
        .approve(spender, weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.contracts.VGAUToken.methods
        .approve(spender, weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2) // 增加20% gas
        })
      
      return result
    } catch (error) {
      console.error('❌ 授权VGAU失败:', error)
      throw error
    }
  }

  // 获取授权额度
  async getVGAUAllowance(owner, spender) {
    try {
      const allowance = await this.contracts.VGAUToken.methods
        .allowance(owner, spender)
        .call()
      return this.web3.utils.fromWei(allowance, 'ether')
    } catch (error) {
      console.error('❌ 获取VGAU授权额度失败:', error)
      throw error
    }
  }

  // ==================== VGAU Exchange 合约方法 ====================

  // 获取当前金价
  async getCurrentGoldPrice() {
    try {
      const price = await this.contracts.VGAUExchange.methods.getCurrentGoldPrice().call()
      return this.web3.utils.fromWei(price, 'ether')
    } catch (error) {
      console.error('❌ 获取当前金价失败:', error)
      throw error
    }
  }

  // 获取金库数量
  async getGoldVaultQuantity() {
    try {
      const quantity = await this.contracts.VGAUExchange.methods.getGoldVaultQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('❌ 获取金库数量失败:', error)
      throw error
    }
  }

  // 获取剩余数量
  async getRemainingQuantity() {
    try {
      const quantity = await this.contracts.VGAUExchange.methods.getRemainingQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('❌ 获取剩余数量失败:', error)
      throw error
    }
  }

  // 兑换USDT到VGAU
  async exchangeUSDTForVGAU(usdtAmount) {
    try {
      const weiAmount = this.web3.utils.toWei(usdtAmount.toString(), 'ether')
      const gasEstimate = await this.contracts.VGAUExchange.methods
        .exchangeUSDTForVGAU(weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.contracts.VGAUExchange.methods
        .exchangeUSDTForVGAU(weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ USDT兑换VGAU失败:', error)
      throw error
    }
  }

  // 兑换VGAU到USDT
  async exchangeVGAUForUSDT(vgauAmount) {
    try {
      const weiAmount = this.web3.utils.toWei(vgauAmount.toString(), 'ether')
      const gasEstimate = await this.contracts.VGAUExchange.methods
        .exchangeVGAUForUSDT(weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.contracts.VGAUExchange.methods
        .exchangeVGAUForUSDT(weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ VGAU兑换USDT失败:', error)
      throw error
    }
  }

  // 申请提取黄金
  async applyForGoldWithdrawal(vgauAmount, transactionCertificate) {
    try {
      const weiAmount = this.web3.utils.toWei(vgauAmount.toString(), 'ether')
      const gasEstimate = await this.contracts.VGAUExchange.methods
        .applyForGoldWithdrawal(weiAmount, transactionCertificate)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.contracts.VGAUExchange.methods
        .applyForGoldWithdrawal(weiAmount, transactionCertificate)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ 申请提取黄金失败:', error)
      throw error
    }
  }

  // 获取KYC状态
  async getKYCStatus(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const status = await this.contracts.VGAUExchange.methods
        .getKYCStatus(targetAddress)
        .call()
      return status
    } catch (error) {
      console.error('❌ 获取KYC状态失败:', error)
      throw error
    }
  }

  // 获取KYC阈值
  async getKYCThreshold() {
    try {
      const threshold = await this.contracts.VGAUExchange.methods
        .getKYCThreshold()
        .call()
      return this.web3.utils.fromWei(threshold, 'ether')
    } catch (error) {
      console.error('❌ 获取KYC阈值失败:', error)
      throw error
    }
  }

  // ==================== 通用方法 ====================

  // 获取ETH余额
  async getETHBalance(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const balance = await this.web3.eth.getBalance(targetAddress)
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ 获取ETH余额失败:', error)
      throw error
    }
  }

  // 获取Gas价格
  async getGasPrice() {
    try {
      const gasPrice = await this.web3.eth.getGasPrice()
      return this.web3.utils.fromWei(gasPrice, 'gwei')
    } catch (error) {
      console.error('❌ 获取Gas价格失败:', error)
      throw error
    }
  }

  // 监听账户变化
  onAccountsChanged(callback) {
    if (this.provider && this.provider.on) {
      this.provider.on('accountsChanged', callback)
    }
  }

  // 监听网络变化
  onChainChanged(callback) {
    if (this.provider && this.provider.on) {
      this.provider.on('chainChanged', callback)
    }
  }

  // 移除事件监听器
  removeAllListeners() {
    if (this.provider && this.provider.removeAllListeners) {
      this.provider.removeAllListeners()
    }
  }

  // 检查连接状态
  isConnected() {
    return this.web3 && this.currentAccount
  }

  // 断开连接
  disconnect() {
    this.web3 = null
    this.provider = null
    this.accounts = []
    this.currentAccount = null
    this.contracts = {}
    this.networkId = null
    this.chainId = null
  }
}

// 创建单例实例
const web3Service = new Web3Service()

export default web3Service 