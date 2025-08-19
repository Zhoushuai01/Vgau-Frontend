import Web3 from 'web3'
import VGAUTokenABI from '../contracts/abi/VGAUToken.sol/VGAUToken.json'
import VGAUExchangeABI from '../contracts/abi/VGAUExchange.sol/VGAUExchange.json'
import deployedAddresses from '../contracts/deployed_addresses.json'

class ContractService {
  constructor() {
    this.web3 = null
    this.vgauTokenContract = null
    this.vgauExchangeContract = null
    this.usdtContract = null
    this.currentAccount = null
  }

  // 初始化合约服务
  async initialize(web3Instance, account) {
    try {
      console.log('🔧 Initializing contract service...')
      
      this.web3 = web3Instance
      this.currentAccount = account
      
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
      
      console.log('✅ Contract service initialized successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to initialize contract service:', error)
      throw error
    }
  }

  // 获取VGAU代币余额
  async getVGAUBalance(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const balance = await this.vgauTokenContract.methods.balanceOf(targetAddress).call()
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get VGAU balance:', error)
      return '0'
    }
  }

  // 获取USDT余额
  async getUSDTBalance(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const balance = await this.usdtContract.methods.balanceOf(targetAddress).call()
      return this.web3.utils.fromWei(balance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get USDT balance:', error)
      return '0'
    }
  }

  // 获取VGAU总供应量
  async getVGAUTotalSupply() {
    try {
      const totalSupply = await this.vgauTokenContract.methods.totalSupply().call()
      return this.web3.utils.fromWei(totalSupply, 'ether')
    } catch (error) {
      console.error('❌ Failed to get VGAU total supply:', error)
      return '0'
    }
  }

  // 获取当前金价
  async getCurrentGoldPrice() {
    try {
      const price = await this.vgauExchangeContract.methods.getCurrentGoldPrice().call()
      return this.web3.utils.fromWei(price, 'ether')
    } catch (error) {
      console.error('❌ Failed to get current gold price:', error)
      return '0'
    }
  }

  // 获取金库数量
  async getGoldVaultQuantity() {
    try {
      const quantity = await this.vgauExchangeContract.methods.getGoldVaultQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('❌ Failed to get gold vault quantity:', error)
      return '0'
    }
  }

  // 获取剩余数量
  async getRemainingQuantity() {
    try {
      const quantity = await this.vgauExchangeContract.methods.getRemainingQuantity().call()
      return this.web3.utils.fromWei(quantity, 'ether')
    } catch (error) {
      console.error('❌ Failed to get remaining quantity:', error)
      return '0'
    }
  }

  // 获取KYC状态
  async getKYCStatus(address = null) {
    try {
      const targetAddress = address || this.currentAccount
      const status = await this.vgauExchangeContract.methods.getKYCStatus(targetAddress).call()
      return status
    } catch (error) {
      console.error('❌ Failed to get KYC status:', error)
      return false
    }
  }

  // 获取KYC阈值
  async getKYCThreshold() {
    try {
      const threshold = await this.vgauExchangeContract.methods.getKYCThreshold().call()
      return this.web3.utils.fromWei(threshold, 'ether')
    } catch (error) {
      console.error('❌ Failed to get KYC threshold:', error)
      return '0'
    }
  }

  // 获取VGAU授权额度
  async getVGAUAllowance(owner, spender) {
    try {
      const allowance = await this.vgauTokenContract.methods.allowance(owner, spender).call()
      return this.web3.utils.fromWei(allowance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get VGAU allowance:', error)
      return '0'
    }
  }

  // 获取USDT授权额度
  async getUSDTAllowance(owner, spender) {
    try {
      const allowance = await this.usdtContract.methods.allowance(owner, spender).call()
      return this.web3.utils.fromWei(allowance, 'ether')
    } catch (error) {
      console.error('❌ Failed to get USDT allowance:', error)
      return '0'
    }
  }

  // 授权VGAU代币
  async approveVGAU(spender, amount) {
    try {
      const weiAmount = this.web3.utils.toWei(amount.toString(), 'ether')
      const gasEstimate = await this.vgauTokenContract.methods
        .approve(spender, weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauTokenContract.methods
        .approve(spender, weiAmount)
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

  // 兑换USDT到VGAU
  async exchangeUSDTForVGAU(usdtAmount) {
    try {
      const weiAmount = this.web3.utils.toWei(usdtAmount.toString(), 'ether')
      const gasEstimate = await this.vgauExchangeContract.methods
        .exchangeUSDTForVGAU(weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauExchangeContract.methods
        .exchangeUSDTForVGAU(weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to exchange USDT for VGAU:', error)
      throw error
    }
  }

  // 兑换VGAU到USDT
  async exchangeVGAUForUSDT(vgauAmount) {
    try {
      const weiAmount = this.web3.utils.toWei(vgauAmount.toString(), 'ether')
      const gasEstimate = await this.vgauExchangeContract.methods
        .exchangeVGAUForUSDT(weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauExchangeContract.methods
        .exchangeVGAUForUSDT(weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(gasEstimate * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to exchange VGAU for USDT:', error)
      throw error
    }
  }

  // 获取所有账户数据
  async getAllAccountData() {
    try {
      const [
        vgauBalance,
        usdtBalance,
        vgauTotalSupply,
        currentGoldPrice,
        goldVaultQuantity,
        remainingQuantity,
        kycStatus,
        kycThreshold
      ] = await Promise.all([
        this.getVGAUBalance(),
        this.getUSDTBalance(),
        this.getVGAUTotalSupply(),
        this.getCurrentGoldPrice(),
        this.getGoldVaultQuantity(),
        this.getRemainingQuantity(),
        this.getKYCStatus(),
        this.getKYCThreshold()
      ])

      return {
        vgauBalance: parseFloat(vgauBalance).toFixed(2),
        usdtBalance: parseFloat(usdtBalance).toFixed(2),
        vgauTotalSupply: parseFloat(vgauTotalSupply).toFixed(2),
        currentGoldPrice: parseFloat(currentGoldPrice).toFixed(2),
        goldVaultQuantity: parseFloat(goldVaultQuantity).toFixed(2),
        remainingQuantity: parseFloat(remainingQuantity).toFixed(2),
        kycStatus,
        kycThreshold: parseFloat(kycThreshold).toFixed(2)
      }
    } catch (error) {
      console.error('❌ Failed to get all account data:', error)
      return {
        vgauBalance: '0.00',
        usdtBalance: '0.00',
        vgauTotalSupply: '0.00',
        currentGoldPrice: '0.00',
        goldVaultQuantity: '0.00',
        remainingQuantity: '0.00',
        kycStatus: false,
        kycThreshold: '0.00'
      }
    }
  }
}

// 创建单例实例
const contractService = new ContractService()

export default contractService 