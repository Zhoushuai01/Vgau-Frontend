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
    
    // 合约地址
    this.contractAddresses = {
      VGAUToken: deployedAddresses['VGAUContracts#VGAUToken'],
      VGAUExchange: deployedAddresses['VGAUContracts#VGAUExchange']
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
      if (provider) {
        this.provider = provider
        this.web3 = new Web3(provider)
      } else if (window.ethereum) {
        this.provider = window.ethereum
        this.web3 = new Web3(window.ethereum)
      } else {
        throw new Error('No Web3 provider detected')
      }

      // 获取网络ID
      this.networkId = await this.web3.eth.net.getId()
      
      // 检查网络是否支持
      if (!isNetworkSupported(this.networkId)) {
        throw new Error(`Unsupported network: ${this.networkId}. Please switch to Arbitrum One or Arbitrum Sepolia.`)
      }

      // 获取账户
      await this.getAccounts()
      
      // 初始化合约
      await this.initializeContracts()
      
      console.log('Web3 initialized successfully')
      return true
    } catch (error) {
      console.error('Failed to initialize Web3:', error)
      throw error
    }
  }

  // 获取账户
  async getAccounts() {
    try {
      this.accounts = await this.web3.eth.getAccounts()
      this.currentAccount = this.accounts[0]
      return this.accounts
    } catch (error) {
      console.error('Failed to get accounts:', error)
      throw error
    }
  }

  // 请求账户连接
  async requestAccounts() {
    try {
      if (this.provider && this.provider.request) {
        const accounts = await this.provider.request({
          method: 'eth_requestAccounts'
        })
        this.accounts = accounts
        this.currentAccount = accounts[0]
        return accounts
      }
    } catch (error) {
      console.error('Failed to request accounts:', error)
      throw error
    }
  }

  // 初始化合约
  async initializeContracts() {
    try {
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

      console.log('Contracts initialized successfully')
    } catch (error) {
      console.error('Failed to initialize contracts:', error)
      throw error
    }
  }

  // 获取当前网络信息
  getCurrentNetwork() {
    return this.networks[this.networkId] || null
  }

  // 切换网络
  async switchNetwork(chainId) {
    try {
      if (this.provider && this.provider.request) {
        await this.provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: `0x${chainId.toString(16)}` }]
        })
        
        // 重新初始化
        await this.initialize(this.provider)
      }
    } catch (error) {
      console.error('Failed to switch network:', error)
      throw error
    }
  }

  // 添加网络
  async addNetwork(networkConfig) {
    try {
      if (this.provider && this.provider.request) {
        await this.provider.request({
          method: 'wallet_addEthereumChain',
          params: [networkConfig]
        })
      }
    } catch (error) {
      console.error('Failed to add network:', error)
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
      console.error('Failed to get VGAU balance:', error)
      throw error
    }
  }

  // 获取VGAU总供应量
  async getVGAUTotalSupply() {
    try {
      const totalSupply = await this.contracts.VGAUToken.methods.totalSupply().call()
      return this.web3.utils.fromWei(totalSupply, 'ether')
    } catch (error) {
      console.error('Failed to get VGAU total supply:', error)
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
      console.error('Failed to get VGAU token info:', error)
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
      console.error('Failed to approve VGAU:', error)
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
      console.error('Failed to get VGAU allowance:', error)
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
      console.error('Failed to get current gold price:', error)
      throw error
    }
  }

  // 获取金库数量
  async getGoldVaultQuantity() {
    try {
      const quantity = await this.contracts.VGAUExchange.methods.getGoldVaultQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('Failed to get gold vault quantity:', error)
      throw error
    }
  }

  // 获取剩余数量
  async getRemainingQuantity() {
    try {
      const quantity = await this.contracts.VGAUExchange.methods.getRemainingQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('Failed to get remaining quantity:', error)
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
      console.error('Failed to exchange USDT for VGAU:', error)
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
      console.error('Failed to exchange VGAU for USDT:', error)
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
      console.error('Failed to apply for gold withdrawal:', error)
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
      console.error('Failed to get KYC status:', error)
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
      console.error('Failed to get KYC threshold:', error)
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
      console.error('Failed to get ETH balance:', error)
      throw error
    }
  }

  // 获取Gas价格
  async getGasPrice() {
    try {
      const gasPrice = await this.web3.eth.getGasPrice()
      return this.web3.utils.fromWei(gasPrice, 'gwei')
    } catch (error) {
      console.error('Failed to get gas price:', error)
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
  }
}

// 创建单例实例
const web3Service = new Web3Service()

export default web3Service 