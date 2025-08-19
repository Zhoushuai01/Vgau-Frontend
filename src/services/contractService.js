import Web3 from 'web3'
import VGAUTokenABI from '../contracts/abi/VGAUToken.sol/VGAUToken.json'
import VGAUExchangeABI from '../contracts/abi/VGAUExchange.sol/VGAUExchange.json'
import deployedAddresses from '../contracts/deployed_addresses.json'
import web3Service from './web3Service.js'

class ContractService {
  constructor() {
    this.web3 = null
    this.vgauTokenContract = null
    this.vgauExchangeContract = null
    this.usdtContract = null
    this.currentAccount = null
    this.isInitialized = false
  }

  // 初始化合约服务
  async initialize() {
    try {
      console.log('🔧 Initializing contract service...')
      
      // 检查web3Service是否已连接
      if (!web3Service.isConnected()) {
        throw new Error('Web3Service is not connected. Please connect wallet first.')
      }
      
      this.web3 = web3Service.web3
      this.currentAccount = web3Service.currentAccount
      
      // 初始化合约实例
      this.vgauTokenContract = new this.web3.eth.Contract(
        VGAUTokenABI.abi,
        deployedAddresses['VGAUContracts#VGAUToken']
      )
      
      this.vgauExchangeContract = new this.web3.eth.Contract(
        VGAUExchangeABI.abi,
        deployedAddresses['VGAUContracts#VGAUExchange']
      )
      
      this.usdtContract = new this.web3.eth.Contract(
        VGAUTokenABI.abi, // 假设USDT使用相同的ERC20 ABI
        deployedAddresses['MockBEP20USDTModule#BEP20USDT']
      )
      
      this.isInitialized = true
      console.log('✅ Contract service initialized successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to initialize contract service:', error)
      this.isInitialized = false
      throw error
    }
  }

  // 检查是否已初始化
  checkInitialized() {
    if (!this.isInitialized) {
      throw new Error('Contract service not initialized. Call initialize() first.')
    }
  }

  // 获取VGAU代币余额 - VGAU代币精度为0，不需要fromWei转换
  async getVGAUBalance(address = null) {
    try {
      this.checkInitialized()
      const targetAddress = address || this.currentAccount
      const balance = await this.vgauTokenContract.methods.balanceOf(targetAddress).call()
      return balance.toString()
    } catch (error) {
      console.error('❌ Failed to get VGAU balance:', error)
      return '0'
    }
  }

  // 获取USDT余额
  async getUSDTBalance(address = null) {
    try {
      this.checkInitialized()
      const targetAddress = address || this.currentAccount
      const balance = await this.usdtContract.methods.balanceOf(targetAddress).call()
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get USDT balance:', error)
      return '0'
    }
  }

  // 获取VGAU总供应量 - VGAU代币精度为0，不需要fromWei转换
  async getVGAUTotalSupply() {
    try {
      this.checkInitialized()
      const totalSupply = await this.vgauTokenContract.methods.totalSupply().call()
      return totalSupply.toString()
    } catch (error) {
      console.error('❌ Failed to get VGAU total supply:', error)
      return '0'
    }
  }

  // 获取当前金价 - 返回价格对象
  async getCurrentGoldPrice() {
    try {
      this.checkInitialized()
      const result = await this.vgauExchangeContract.methods.getCurrentGoldPrice().call()
      return {
        price: result.price,
        roundId: result.roundId,
        updatedAt: result.updatedAt
      }
    } catch (error) {
      console.error('❌ Failed to get current gold price:', error)
      return { price: '0', roundId: '0', updatedAt: '0' }
    }
  }

  // 获取合约USDT余额
  async getContractUSDTBalance() {
    try {
      this.checkInitialized()
      const balance = await this.vgauExchangeContract.methods.getContractUSDTBalance().call()
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get contract USDT balance:', error)
      return '0'
    }
  }

  // 获取合约VGAU余额 - VGAU代币精度为0，不需要fromWei转换
  async getContractVGAUBalance() {
    try {
      this.checkInitialized()
      const balance = await this.vgauExchangeContract.methods.getContractVGAUBalance().call()
      return balance.toString()
    } catch (error) {
      console.error('❌ Failed to get contract VGAU balance:', error)
      return '0'
    }
  }

  // 获取KYC阈值
  async getKYCThreshold() {
    try {
      this.checkInitialized()
      const threshold = await this.vgauExchangeContract.methods.kycThreshold().call()
      return this.web3.utils.fromWei(threshold, 'ether')
    } catch (error) {
      console.error('❌ Failed to get KYC threshold:', error)
      return '0'
    }
  }

  // 获取用户总兑换USDT数量
  async getUserTotalExchangeUsdtAmount(address = null) {
    try {
      this.checkInitialized()
      const targetAddress = address || this.currentAccount
      const amount = await this.vgauExchangeContract.methods.userTotalExchangeUsdtAmount(targetAddress).call()
      return this.web3.utils.fromWei(amount, 'ether')
    } catch (error) {
      console.error('❌ Failed to get user total exchange USDT amount:', error)
      return '0'
    }
  }

  // 获取VGAU授权额度 - VGAU代币精度为0，不需要fromWei转换
  async getVGAUAllowance(owner, spender) {
    try {
      this.checkInitialized()
      const allowance = await this.vgauTokenContract.methods.allowance(owner, spender).call()
      return allowance.toString()
    } catch (error) {
      console.error('❌ Failed to get VGAU allowance:', error)
      return '0'
    }
  }

  // 获取USDT授权额度
  async getUSDTAllowance(owner, spender) {
    try {
      this.checkInitialized()
      const allowance = await this.usdtContract.methods.allowance(owner, spender).call()
      return this.web3.utils.fromWei(allowance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get USDT allowance:', error)
      return '0'
    }
  }

  // 授权VGAU代币 - VGAU代币精度为0，不需要toWei转换
  async approveVGAU(spender, amount) {
    try {
      this.checkInitialized()
      const gasEstimate = await this.vgauTokenContract.methods
        .approve(spender, amount.toString())
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauTokenContract.methods
        .approve(spender, amount.toString())
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to approve VGAU:', error)
      throw error
    }
  }

  // 授权USDT代币
  async approveUSDT(spender, amount) {
    try {
      this.checkInitialized()
      const weiAmount = this.web3.utils.toWei(amount.toString(), 'ether')
      const gasEstimate = await this.usdtContract.methods
        .approve(spender, weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.usdtContract.methods
        .approve(spender, weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to approve USDT:', error)
      throw error
    }
  }

  // 兑换USDT到指定数量的VGAU - 修正函数名
  async exchangeUsdtToExactVgau(vgauAmount) {
    try {
      this.checkInitialized()
      // VGAU代币精度为0，不需要toWei转换
      const gasEstimate = await this.vgauExchangeContract.methods
        .exchangeUsdtToExactVgau(vgauAmount.toString())
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauExchangeContract.methods
        .exchangeUsdtToExactVgau(vgauAmount.toString())
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to exchange USDT to exact VGAU:', error)
      throw error
    }
  }

  // 兑换VGAU到USDT - 修正函数名
  async exchangeVgauToUsdt(vgauAmount) {
    try {
      this.checkInitialized()
      // VGAU代币精度为0，不需要toWei转换
      const gasEstimate = await this.vgauExchangeContract.methods
        .exchangeVgauToUsdt(vgauAmount.toString())
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauExchangeContract.methods
        .exchangeVgauToUsdt(vgauAmount.toString())
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to exchange VGAU to USDT:', error)
      throw error
    }
  }

  // 计算USDT能兑换多少VGAU
  async getVGAUByExactUSDT(usdtAmount, pricePerOunce) {
    try {
      this.checkInitialized()
      const weiAmount = this.web3.utils.toWei(usdtAmount.toString(), 'ether')
      const result = await this.vgauExchangeContract.methods
        .getVGAUByExactUSDT(weiAmount, pricePerOunce.toString())
        .call()
      return result.toString()
    } catch (error) {
      console.error('❌ Failed to calculate VGAU by exact USDT:', error)
      return '0'
    }
  }

  // 计算兑换VGAU需要的USDT数量
  async getRequiredUSDTByVGAU(vgauAmount, pricePerOunce) {
    try {
      this.checkInitialized()
      const result = await this.vgauExchangeContract.methods
        .getRequiredUSDTByVGAU(vgauAmount.toString(), pricePerOunce.toString())
        .call()
      return this.web3.utils.fromWei(result, 'ether')
    } catch (error) {
      console.error('❌ Failed to calculate required USDT by VGAU:', error)
      return '0'
    }
  }

  // 获取所有账户数据
  async getAllAccountData() {
    try {
      this.checkInitialized()
      
      const [
        vgauBalance,
        usdtBalance,
        vgauTotalSupply,
        currentGoldPrice,
        contractUsdtBalance,
        contractVgauBalance,
        kycThreshold,
        userTotalExchangeUsdtAmount
      ] = await Promise.all([
        this.getVGAUBalance(),
        this.getUSDTBalance(),
        this.getVGAUTotalSupply(),
        this.getCurrentGoldPrice(),
        this.getContractUSDTBalance(),
        this.getContractVGAUBalance(),
        this.getKYCThreshold(),
        this.getUserTotalExchangeUsdtAmount()
      ])

      return {
        vgauBalance: parseFloat(vgauBalance).toFixed(0),
        usdtBalance: parseFloat(usdtBalance).toFixed(2),
        vgauTotalSupply: parseFloat(vgauTotalSupply).toFixed(0),
        currentGoldPrice: parseFloat(currentGoldPrice.price || 0).toFixed(2),
        contractUsdtBalance: parseFloat(contractUsdtBalance).toFixed(2),
        contractVgauBalance: parseFloat(contractVgauBalance).toFixed(0),
        kycThreshold: parseFloat(kycThreshold).toFixed(2),
        userTotalExchangeUsdtAmount: parseFloat(userTotalExchangeUsdtAmount).toFixed(2)
      }
    } catch (error) {
      console.error('❌ Failed to get all account data:', error)
      return {
        vgauBalance: '0',
        usdtBalance: '0.00',
        vgauTotalSupply: '0',
        currentGoldPrice: '0.00',
        contractUsdtBalance: '0.00',
        contractVgauBalance: '0',
        kycThreshold: '0.00',
        userTotalExchangeUsdtAmount: '0.00'
      }
    }
  }

  // 重置服务状态
  reset() {
    this.web3 = null
    this.vgauTokenContract = null
    this.vgauExchangeContract = null
    this.usdtContract = null
    this.currentAccount = null
    this.isInitialized = false
  }
}

// 创建单例实例
const contractService = new ContractService()

export default contractService 