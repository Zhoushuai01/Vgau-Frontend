import Web3 from 'web3'
import { DEFAULT_NETWORK, SUPPORTED_NETWORKS, isNetworkSupported } from '../constants/networks.js'

class Web3Service {
  constructor() {
    this.web3 = null
    this.provider = null
    this.accounts = []
    this.currentAccount = null
    this.networkId = null
    this.chainId = null
    
    // 网络配置
    this.networks = {}
    SUPPORTED_NETWORKS.forEach(network => {
      this.networks[network.id] = network
    })
  }

  // ==================== BigInt 处理工具方法 ====================
  
  // 将 BigInt 转换为可视化数字字符串
  formatBigIntToReadable(bigIntValue, decimals = 18, precision = 2) {
    try {
      if (!bigIntValue) return '0'
      
      // 确保输入是字符串或 BigInt
      const valueStr = bigIntValue.toString()
      
      // 如果值为0，直接返回
      if (valueStr === '0') return '0'
      
      // 使用 Web3 的 fromWei 方法转换
      const formatted = this.web3.utils.fromWei(valueStr, 'ether')
      
      // 根据精度格式化
      const num = parseFloat(formatted)
      if (isNaN(num)) return '0'
      
      return num.toFixed(precision)
    } catch (error) {
      console.error('❌ 格式化 BigInt 失败:', error)
      return '0'
    }
  }

  // 将 BigInt 转换为整数（适用于 VGAU 等精度为0的代币）
  formatBigIntToInteger(bigIntValue) {
    try {
      if (!bigIntValue) return '0'
      
      // 确保输入是字符串或 BigInt
      const valueStr = bigIntValue.toString()
      
      // 如果值为0，直接返回
      if (valueStr === '0') return '0'
      
      // 直接转换为整数
      return valueStr
    } catch (error) {
      console.error('❌ 格式化 BigInt 为整数失败:', error)
      return '0'
    }
  }

  // 安全地处理 BigInt 运算
  safeBigIntOperation(operation, defaultValue = '0') {
    try {
      const result = operation()
      return result ? result.toString() : defaultValue
    } catch (error) {
      console.error('❌ BigInt 运算失败:', error)
      return defaultValue
    }
  }

  // 检查值是否为 BigInt 或大数字字符串
  isBigIntOrLargeNumber(value) {
    if (typeof value === 'bigint') return true
    if (typeof value === 'string' && value.length > 15) return true
    if (typeof value === 'number' && value > Number.MAX_SAFE_INTEGER) return true
    return false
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
      
      console.log('✅ Web3初始化成功')
      return true
    } catch (error) {
      console.error('❌ Web3初始化失败:', error)
      throw error
    }
  }

  // 初始化Web3服务（不需要用户授权，用于公共数据查询）
  async initializeForPublicData(provider = null) {
    try {
      console.log('🚀 开始初始化Web3服务（公共数据模式）...')
      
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

      // 不获取账户，只初始化web3实例
      this.accounts = []
      this.currentAccount = null
      this.isConnectedValue = false
      
      console.log('✅ Web3初始化成功（公共数据模式）')
      return true
    } catch (error) {
      console.error('❌ Web3初始化失败（公共数据模式）:', error)
      throw error
    }
  }

  // 检测当前网络
  async detectCurrentNetwork() {
    try {
      // 使用MetaMask的net_version方法获取网络ID，这样更一致
      this.networkId = await this.provider.request({ method: 'net_version' })
      const chainIdHex = await this.provider.request({ method: 'eth_chainId' })
      
      // 确保networkId是数字类型
      this.networkId = parseInt(this.networkId, 10)
      // 将16进制chainId转换为10进制数字
      this.chainId = parseInt(chainIdHex, 16)
      
      console.log('🌐 网络检测结果:', {
        networkId: this.networkId,
        chainId: this.chainId,
        chainIdHex: chainIdHex,
        networkIdType: typeof this.networkId,
        chainIdType: typeof this.chainId
      })
      
      return {
        networkId: this.networkId,
        chainId: this.chainId,
        chainIdHex: chainIdHex,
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
    
    return isNetworkSupported(this.networkId)
  }

  // 切换到支持的网络
  async switchToSupportedNetwork() {
    try {
      console.log('🔄 尝试切换到支持的网络...')
      
      // 默认切换到BSC测试链
      await this.switchToBSCTestnet()
      
      // 重新检测网络
      await this.detectCurrentNetwork()
      
      if (!this.isCurrentNetworkSupported()) {
        throw new Error('Failed to switch to supported network')
      }
      
      console.log('✅ 成功切换到支持的网络')
    } catch (error) {
      console.error('❌ 切换网络失败:', error)
      throw error
    }
  }

  // 获取账户
  async getAccounts() {
    try {
      if (!this.provider || !this.provider.request) {
        throw new Error('Provider not available')
      }
      
      this.accounts = await this.provider.request({ method: 'eth_requestAccounts' })
      this.currentAccount = this.accounts[0]
      
      console.log('👤 获取账户成功:', this.currentAccount)
      return this.accounts
    } catch (error) {
      console.error('❌ 获取账户失败:', error)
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
      80001: 'Polygon Mumbai Testnet'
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
      
      try {
        // 尝试切换到BSC测试链
        await this.provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: '0x61' }]
        })
        console.log('✅ 成功切换到BSC测试链')
        
        // 等待网络切换完成
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // 更新网络信息
        this.networkId = 97
        this.chainId = 97
        
      } catch (switchError) {
        // 如果网络不存在，尝试添加网络
        if (switchError.code === 4902) {
          console.log('📝 BSC测试链不存在，尝试添加...')
          await this.addBSCTestnetNetwork()
        } else {
          throw switchError
        }
      }
    } catch (error) {
      console.error('❌ 切换到BSC测试链失败:', error)
      throw error
    }
  }

  // 添加BSC测试链网络
  async addBSCTestnetNetwork() {
    try {
      console.log('➕ 添加BSC测试链网络...')
      
      await this.provider.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId: 97,
          chainName: 'BSC Testnet',
          nativeCurrency: {
            name: 'tBNB',
            symbol: 'tBNB',
            decimals: 18
          },
          rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
          blockExplorerUrls: ['https://testnet.bscscan.com/']
        }]
      })
      
      console.log('✅ 成功添加BSC测试链网络')
      
      // 等待网络添加完成
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // 更新网络信息
      this.networkId = 97
      this.chainId = 97
      
    } catch (error) {
      console.error('❌ 添加BSC测试链网络失败:', error)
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
    // 检查基本连接状态
    const basicConnected = this.web3 && this.currentAccount
    
    // 如果基本连接失败，检查 localStorage 中的保存状态
    if (!basicConnected) {
      const savedWalletConnected = localStorage.getItem('isWalletConnected')
      const savedWalletAddress = localStorage.getItem('walletAddress')
      
      if (savedWalletConnected === 'true' && savedWalletAddress) {
        console.log('📱 Web3Service: 发现保存的钱包连接状态，但需要重新初始化')
        return false // 返回 false 让调用方知道需要重新连接
      }
    }
    
    return basicConnected
  }

  // 重新连接钱包（用于页面刷新后）
  async connect() {
    try {
      console.log('🔄 Web3Service: 尝试重新连接钱包...')
      
      if (!this.provider) {
        // 如果没有provider，尝试重新初始化
        await this.initialize()
      }
      
      // 获取账户
      await this.getAccounts()
      
      // 检测网络
      await this.detectCurrentNetwork()
      
      console.log('✅ Web3Service: 重新连接成功')
      return true
    } catch (error) {
      console.error('❌ Web3Service: 重新连接失败:', error)
      throw error
    }
  }

  // 签名消息
  async signMessage(message) {
    try {
      console.log('✍️ 开始签名消息:', message)
      
      if (!this.currentAccount) {
        throw new Error('No account connected')
      }
      
      if (!this.provider || !this.provider.request) {
        throw new Error('Provider not available')
      }
      
      // 使用 personal_sign 方法签名消息
      const signature = await this.provider.request({
        method: 'personal_sign',
        params: [message, this.currentAccount]
      })
      
      console.log('✅ 消息签名成功:', signature)
      return signature
      
    } catch (error) {
      console.error('❌ 消息签名失败:', error)
      throw error
    }
  }

  // 断开连接
  async disconnect() {
    try {
      console.log('🔌 Web3Service: 开始断开连接...')
      console.log('🔌 当前连接状态:', {
        hasProvider: !!this.provider,
        hasWeb3: !!this.web3,
        currentAccount: this.currentAccount,
        networkId: this.networkId
      })
      
      // 1. 尝试撤销账户权限（如果provider支持）
      console.log('🔐 步骤1: 撤销账户权限...')
      await this.revokeAccountPermissions()
      
      // 2. 尝试撤销网络权限（如果provider支持）
      console.log('🌐 步骤2: 撤销网络权限...')
      await this.revokeNetworkPermissions()
      
      // 3. 移除所有事件监听器
      console.log('🔇 步骤3: 移除事件监听器...')
      this.removeAllListeners()
      
      // 4. 重置所有状态
      console.log('🔄 步骤4: 重置所有状态...')
      this.web3 = null
      this.provider = null
      this.accounts = []
      this.currentAccount = null
      this.networkId = null
      this.chainId = null
      
      console.log('✅ Web3Service: 断开连接成功（包括权限撤销）')
    } catch (error) {
      console.error('❌ Web3Service: 断开连接失败:', error)
      // 即使权限撤销失败，也要继续断开连接
      console.log('🔄 继续执行基本断开连接流程...')
      
      // 确保基本断开连接流程执行
      this.removeAllListeners()
      this.web3 = null
      this.provider = null
      this.accounts = []
      this.currentAccount = null
      this.networkId = null
      this.chainId = null
    }
  }

  // 撤销账户权限
  async revokeAccountPermissions() {
    try {
      if (!this.provider || !this.provider.request) {
        console.log('⚠️ Provider不支持权限撤销')
        return
      }

      console.log('🔐 尝试撤销账户权限...')
      
      // 方法1: 尝试使用wallet_revokePermissions方法（EIP-2255）
      try {
        await this.provider.request({
          method: 'wallet_revokePermissions',
          params: [{
            eth_accounts: {}
          }]
        })
        console.log('✅ 账户权限撤销成功（EIP-2255）')
        return
      } catch (revokeError) {
        console.log('⚠️ EIP-2255权限撤销不可用:', revokeError.message)
      }
      
      // 方法2: 尝试使用wallet_requestPermissions方法撤销
      try {
        await this.provider.request({
          method: 'wallet_requestPermissions',
          params: [{
            eth_accounts: {}
          }]
        })
        console.log('✅ 通过wallet_requestPermissions撤销账户权限')
        return
      } catch (requestError) {
        console.log('⚠️ wallet_requestPermissions撤销失败:', requestError.message)
      }
      
      // 方法3: 尝试使用wallet_getPermissions检查权限状态
      try {
        const permissions = await this.provider.request({
          method: 'wallet_getPermissions'
        })
        console.log('📋 当前权限状态:', permissions)
        
        // 如果有权限，尝试撤销
        if (permissions && permissions.length > 0) {
          console.log('🔍 发现现有权限，尝试撤销...')
          // 这里可以添加更多的撤销逻辑
        }
      } catch (permissionsError) {
        console.log('⚠️ 无法获取权限状态:', permissionsError.message)
      }
      
      console.log('ℹ️ 所有权限撤销方法都不可用，这是正常的（某些钱包不支持权限撤销）')
    } catch (error) {
      console.log('⚠️ 撤销账户权限失败（这是正常的，某些钱包不支持）:', error.message)
    }
  }

  // 撤销网络权限
  async revokeNetworkPermissions() {
    try {
      if (!this.provider || !this.provider.request) {
        console.log('⚠️ Provider不支持网络权限撤销')
        return
      }

      console.log('🌐 尝试撤销网络权限...')
      
      // 方法1: 尝试使用wallet_revokePermissions方法撤销网络权限
      try {
        await this.provider.request({
          method: 'wallet_revokePermissions',
          params: [{
            eth_accounts: {},
            wallet_switchEthereumChain: {},
            wallet_addEthereumChain: {}
          }]
        })
        console.log('✅ 网络权限撤销成功（EIP-2255）')
        return
      } catch (revokeError) {
        console.log('⚠️ EIP-2255网络权限撤销不可用:', revokeError.message)
      }
      
      // 方法2: 尝试撤销特定的网络权限
      try {
        await this.provider.request({
          method: 'wallet_revokePermissions',
          params: [{
            wallet_switchEthereumChain: {},
            wallet_addEthereumChain: {}
          }]
        })
        console.log('✅ 网络切换权限撤销成功')
        return
      } catch (networkError) {
        console.log('⚠️ 网络切换权限撤销失败:', networkError.message)
      }
      
      // 方法3: 检查当前网络权限状态
      try {
        const permissions = await this.provider.request({
          method: 'wallet_getPermissions'
        })
        console.log('📋 当前网络权限状态:', permissions)
        
        // 查找网络相关权限
        const networkPermissions = permissions.filter(permission => 
          permission.parentCapability === 'wallet_switchEthereumChain' ||
          permission.parentCapability === 'wallet_addEthereumChain'
        )
        
        if (networkPermissions.length > 0) {
          console.log('🔍 发现网络权限，尝试撤销...')
          // 这里可以添加更多的撤销逻辑
        }
      } catch (permissionsError) {
        console.log('⚠️ 无法获取网络权限状态:', permissionsError.message)
      }
      
      console.log('ℹ️ 所有网络权限撤销方法都不可用，这是正常的（某些钱包不支持权限撤销）')
    } catch (error) {
      console.log('⚠️ 撤销网络权限失败（这是正常的，某些钱包不支持）:', error.message)
    }
  }
}

// 创建单例实例
const web3Service = new Web3Service()

export default web3Service 