import Web3 from 'web3'
import VGAUTokenABI from '../contracts/abi/VGAUToken.sol/VGAUToken.json'
import VGAUExchangeABI from '../contracts/abi/VGAUExchange.sol/VGAUExchange.json'
import AggregatorV3InterfaceABI from '../contracts/abi/AggregatorV3Interface.json'
import deployedAddresses from '../contracts/deployed_addresses.json'
import web3Service from './web3Service.js'
import BigIntUtils from '../utils/bigIntUtils.js'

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
        console.log('⚠️ Web3Service is not connected, initializing for public data only...')
        
        // 即使钱包未连接，也要初始化web3和合约实例来获取公共数据
        if (!web3Service.web3) {
          console.log('🔄 Web3Service web3 not available, initializing for public data...')
          await web3Service.initializeForPublicData()
        }
        
        this.web3 = web3Service.web3
        this.currentAccount = null // 钱包未连接时没有当前账户
        
        // 初始化合约实例（用于公共数据查询）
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
        console.log('✅ Contract service initialized for public data only')
        return true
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

  // 诊断网络和合约连接状态
  async diagnoseConnection() {
    try {
      console.log('🔍 开始诊断网络和合约连接状态...')
      
      // 1. 检查Web3连接
      if (!web3Service.isConnected()) {
        console.error('❌ Web3未连接')
        return { success: false, error: 'Web3未连接' }
      }
      console.log('✅ Web3连接正常')
      
      // 2. 检查当前网络
      const networkInfo = await web3Service.detectCurrentNetwork()
      console.log('🌐 当前网络信息:', networkInfo)
      
      if (!networkInfo.isSupported) {
        console.warn('⚠️ 当前网络不支持')
        return { success: false, error: '当前网络不支持' }
      }
      
      // 3. 测试RPC连接
      try {
        const blockNumber = await this.web3.eth.getBlockNumber()
        console.log('✅ RPC连接正常，当前区块:', blockNumber)
      } catch (error) {
        console.error('❌ RPC连接失败:', error.message)
        return { success: false, error: 'RPC连接失败' }
      }
      
      // 4. 检查合约代码
      if (this.vgauExchangeContract) {
        const contractAddress = this.vgauExchangeContract.options.address
        const contractCode = await this.web3.eth.getCode(contractAddress)
        
        if (contractCode === '0x') {
          console.error('❌ 合约不存在于当前网络:', contractAddress)
          return { success: false, error: '合约不存在' }
        }
        console.log('✅ 合约存在，代码长度:', contractCode.length)
        
        // 5. 测试金价获取功能 - 直接使用 latestRoundData
        try {
          console.log('🔍 测试金价获取功能...')
          
          // 获取预言机地址
          const dataFeedAddress = await this.vgauExchangeContract.methods.xauUsdDataFeed().call()
          console.log('🔍 获取到预言机地址:', dataFeedAddress)
          
          // 创建预言机合约实例
          const priceFeedContract = new this.web3.eth.Contract(
            AggregatorV3InterfaceABI,
            dataFeedAddress
          )
          
          // 直接调用 latestRoundData
          const callPromise = priceFeedContract.methods.latestRoundData().call()
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error('金价获取超时')), 5000)
          )
          
          const result = await Promise.race([callPromise, timeoutPromise])
          console.log('✅ 金价获取测试成功:', result)
          
          // 测试数据处理
          const priceValue = BigIntUtils.formatInt256ToPositive(result.answer)
          const formattedPrice = BigIntUtils.formatBigIntToReadable(priceValue, 8, 2)
          console.log('✅ 数据处理测试成功，格式化金价:', formattedPrice)
          
        } catch (error) {
          console.error('❌ 金价获取测试失败:', error.message)
          return { success: false, error: `金价获取失败: ${error.message}` }
        }
      }
      
      console.log('🎉 所有诊断项目通过，包括金价获取测试')
      return { success: true, message: '网络和合约连接正常，金价获取功能正常' }
      
    } catch (error) {
      console.error('❌ 诊断过程失败:', error)
      return { success: false, error: error.message }
    }
  }

  // 获取VGAU代币余额 - VGAU代币精度为0，不需要fromWei转换
  async getVGAUBalance(address = null) {
    try {
      this.checkInitialized()
      const targetAddress = address || this.currentAccount
      const balance = await this.vgauTokenContract.methods.balanceOf(targetAddress).call()
      return BigIntUtils.formatBigIntToInteger(balance)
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
      return BigIntUtils.formatBigIntToReadable(balance, 18, 2)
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
      return BigIntUtils.formatBigIntToInteger(totalSupply)
    } catch (error) {
      console.error('❌ Failed to get VGAU total supply:', error)
      return '0'
    }
  }

  // 直接使用 latestRoundData 方法获取金价
  async getLatestGoldPrice(retries = 2) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        this.checkInitialized()
        
        console.log(`🔍 getLatestGoldPrice 第${attempt}次调用`)
        
        // 1. 先获取合约中的预言机地址
        const dataFeedAddress = await this.vgauExchangeContract.methods.xauUsdDataFeed().call()
        console.log('🔍 获取到预言机地址:', dataFeedAddress)
        
        // 2. 创建预言机合约实例
        const priceFeedContract = new this.web3.eth.Contract(
          AggregatorV3InterfaceABI,
          dataFeedAddress
        )
        
        // 3. 直接调用预言机的 latestRoundData 方法
        const result = await priceFeedContract.methods.latestRoundData().call()
        
        console.log('🔍 预言机 latestRoundData 返回的原始数据:', result)
        
        // 4. 处理int256类型的价格，需要转换为正数
        const priceValue = BigIntUtils.formatInt256ToPositive(result.answer)
        const formattedPrice = BigIntUtils.formatBigIntToReadable(priceValue, 8, 2)
        console.log('🔍 格式化后的金价:', formattedPrice)
        
        return {
          price: formattedPrice,
          roundId: BigIntUtils.formatBigIntToInteger(result.roundId),
          updatedAt: BigIntUtils.formatBigIntToInteger(result.updatedAt),
          startedAt: BigIntUtils.formatBigIntToInteger(result.startedAt),
          answeredInRound: BigIntUtils.formatBigIntToInteger(result.answeredInRound)
        }
      } catch (error) {
        console.warn(`❌ 第${attempt}次获取金价失败:`, error.message)
        
        if (attempt === retries) {
          console.error('❌ 所有重试失败，使用默认金价')
          return { price: '3339.35', roundId: '0', updatedAt: '0' } // 默认金价
        }
        
        // 等待后重试
        const waitTime = attempt * 500
        console.log(`⏳ 等待 ${waitTime}ms 后重试获取金价...`)
        await new Promise(resolve => setTimeout(resolve, waitTime))
      }
    }
  }

  // 获取当前金价 - 直接使用合约中的 latestRoundData 方法
  async getCurrentGoldPrice(retries = 2) {
    // 直接调用 getLatestGoldPrice 方法
    return await this.getLatestGoldPrice(retries)
  }

  // 计算每克黄金价格（从盎司价格转换）
  calculateGoldPricePerGram(pricePerOunce) {
    try {
      // 合约中的转换常量：1 盎司 = 31.1035 克
      // OUNCE_TO_GRAM_NUMERATOR = 311035
      // OUNCE_TO_GRAM_DENOMINATOR = 10000
      const OUNCE_TO_GRAM_NUMERATOR = 311035
      const OUNCE_TO_GRAM_DENOMINATOR = 10000
      
      const pricePerOunceNum = parseFloat(pricePerOunce)
      if (pricePerOunceNum <= 0) {
        return '0.00'
      }
      
      // 计算每克价格：pricePerOunce * OUNCE_TO_GRAM_DENOMINATOR / OUNCE_TO_GRAM_NUMERATOR
      const pricePerGram = (pricePerOunceNum * OUNCE_TO_GRAM_DENOMINATOR) / OUNCE_TO_GRAM_NUMERATOR
      
      return pricePerGram.toFixed(2)
    } catch (error) {
      console.error('❌ 计算每克金价失败:', error)
      return '0.00'
    }
  }

  // 获取合约USDT余额
  async getContractUSDTBalance() {
    try {
      this.checkInitialized()
      const balance = await this.vgauExchangeContract.methods.getContractUSDTBalance().call()
      return BigIntUtils.formatBigIntToReadable(balance, 18, 2)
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
      return BigIntUtils.formatBigIntToInteger(balance)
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
      return BigIntUtils.formatBigIntToReadable(threshold, 18, 2)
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
      return BigIntUtils.formatBigIntToReadable(amount, 18, 2)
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
      return BigIntUtils.formatBigIntToInteger(allowance)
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
      return BigIntUtils.formatBigIntToReadable(allowance, 18, 2)
    } catch (error) {
      console.error('❌ Failed to get USDT allowance:', error)
      return '0'
    }
  }

  // 授权VGAU代币 - VGAU代币精度为0，不需要toWei转换
  async approveVGAU(spender, amount) {
    try {
      this.checkInitialized()

      const allowance = await this.getVGAUAllowance(this.currentAccount, spender)
      if (parseFloat(allowance) === parseFloat(amount)) {
        console.log('✅ VGAU授权额度已足够，无需重复授权')
        return;
      } else if (parseFloat(allowance) > 0) {
        console.log('🔄 重置VGAU授权额度为0')
        await this.vgauTokenContract.methods
          .approve(spender, "0")
          .send({ from: this.currentAccount });
      }
             
      console.log(`🔐 开始授权VGAU: ${amount} VGAU`)
      // VGAU代币精度为0，不需要toWei转换
      const gasEstimate = await this.vgauTokenContract.methods
        .approve(spender, amount.toString())
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.vgauTokenContract.methods
        .approve(spender, amount.toString())
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(Number(BigIntUtils.safeToString(gasEstimate)) * 1.2)
        })
      
      console.log('✅ VGAU授权成功')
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

      const allowance = await this.getUSDTAllowance(this.currentAccount, spender)
      if (parseFloat(allowance) >= parseFloat(amount)) {
        console.log('✅ USDT授权额度已足够，无需重复授权', `(当前: ${allowance}, 需要: ${amount})`)
        return;
      } else if (parseFloat(allowance) > 0) {
        console.log('🔄 重置USDT授权额度为0')
        await this.usdtContract.methods
          .approve(spender, "0")
          .send({ from: this.currentAccount });
      }

      console.log(`🔐 开始授权USDT: ${amount} USDT`)
      const weiAmount = this.web3.utils.toWei(amount.toString(), 'ether')
      const gasEstimate = await this.usdtContract.methods
        .approve(spender, weiAmount)
        .estimateGas({ from: this.currentAccount })
      
      const result = await this.usdtContract.methods
        .approve(spender, weiAmount)
        .send({ 
          from: this.currentAccount,
          gas: Math.floor(Number(BigIntUtils.safeToString(gasEstimate)) * 1.2)
        })
      
      console.log('✅ USDT授权成功')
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
      
      console.log('🔍 开始USDT兑换VGAU:', {
        vgauAmount: vgauAmount.toString(),
        currentAccount: this.currentAccount,
        contractAddress: this.vgauExchangeContract.options.address
      })
      
      // 检查合约是否暂停
      const isPaused = await this.vgauExchangeContract.methods.isPaused().call()
      if (isPaused) {
        throw new Error('合约当前处于暂停状态，无法进行兑换')
      }
      
      // 检查合约VGAU余额是否足够
      const contractVgauBalance = await this.vgauExchangeContract.methods.getContractVGAUBalance().call()
      const contractVgauBalanceStr = BigIntUtils.formatBigIntToInteger(contractVgauBalance)
      console.log('🔍 合约VGAU余额:', contractVgauBalanceStr)
      
      if (parseFloat(contractVgauBalanceStr) < parseFloat(vgauAmount)) {
        throw new Error(`合约VGAU余额不足，当前余额: ${contractVgauBalanceStr}, 需要: ${vgauAmount}`)
      }
      
      // 获取用户USDT余额
      const userUsdtBalance = await this.getUSDTBalance()
      console.log('🔍 用户USDT余额:', userUsdtBalance)
      
      // 获取USDT授权额度
      const allowance = await this.getUSDTAllowance(this.currentAccount, this.vgauExchangeContract.options.address)
      console.log('🔍 USDT授权额度:', allowance)
      
      // 检查Chainlink价格数据是否可用
      try {
        const priceData = await this.vgauExchangeContract.methods.getLatestValidXAUPrice().call()
        console.log('🔍 Chainlink价格数据:', priceData)
        
        // 检查价格数据是否过期（超过12分钟）
        const currentTime = Math.floor(Date.now() / 1000)
        const priceAge = currentTime - parseInt(priceData.updatedAt)
        console.log('🔍 价格数据年龄:', priceAge, '秒', priceAge > 720 ? '(已过期)' : '(有效)')
        
        if (priceAge > 720) { // 12分钟 = 720秒
          console.warn('⚠️ Chainlink价格数据已过期，可能导致交易失败')
        }
      } catch (priceError) {
        console.warn('⚠️ 无法获取Chainlink价格数据:', priceError.message)
        console.warn('这可能是交易失败的原因')
      }
      
      // 检查用户的KYC状态和兑换历史
      try {
        const userTotalExchangeUsdt = await this.vgauExchangeContract.methods
          .userTotalExchangeUsdtAmount(this.currentAccount)
          .call()
        console.log('🔍 用户历史兑换USDT总额:', BigIntUtils.formatBigIntToReadable(userTotalExchangeUsdt, 18, 2))
        
        // 计算这次兑换需要的USDT数量 - 使用实时价格
        let requiredUsdt = '0'
        try {
          const priceData = await this.vgauExchangeContract.methods.getLatestValidXAUPrice().call()
          const pricePerOunce = BigIntUtils.formatBigIntToReadable(priceData.price, 8, 2)
          requiredUsdt = await this.getRequiredUSDTByVGAU(vgauAmount, pricePerOunce)
          console.log('🔍 本次兑换预计需要USDT:', requiredUsdt, '(基于实时金价:', pricePerOunce, ')')
        } catch (calcError) {
          console.warn('⚠️ 无法计算精确USDT需求量:', calcError.message)
          requiredUsdt = '70' // 使用保守估算
        }
        
        const totalAfterExchange = parseFloat(BigIntUtils.formatBigIntToReadable(userTotalExchangeUsdt, 18, 2)) + parseFloat(requiredUsdt)
        console.log('🔍 兑换后总额将为:', totalAfterExchange)
        
        if (totalAfterExchange > 100000) {
          console.warn('⚠️ 兑换后将超过10万USDT限制，需要KYC认证')
        }
      } catch (kycError) {
        console.warn('⚠️ 无法检查KYC状态:', kycError.message)
      }
      
      // 检查USDT合约地址和实际余额
      try {
        console.log('🔍 USDT合约地址:', this.usdtContract.options.address)
        const actualUsdtBalance = await this.usdtContract.methods.balanceOf(this.currentAccount).call()
        console.log('🔍 用户实际USDT余额:', BigIntUtils.formatBigIntToReadable(actualUsdtBalance, 18, 2))
        
        const actualAllowance = await this.usdtContract.methods.allowance(
          this.currentAccount, 
          this.vgauExchangeContract.options.address
        ).call()
        console.log('🔍 实际USDT授权额度:', BigIntUtils.formatBigIntToReadable(actualAllowance, 18, 2))
      } catch (usdtError) {
        console.warn('⚠️ 无法检查USDT合约状态:', usdtError.message)
      }
      
      // VGAU代币精度为0，不需要toWei转换
      console.log('🔍 测试合约调用是否会成功...')
      
      // 先用call方法测试，这不会消耗gas但可以检查合约逻辑
      try {
        await this.vgauExchangeContract.methods
          .exchangeUsdtToExactVgau(vgauAmount.toString())
          .call({ from: this.currentAccount })
        console.log('✅ 合约调用测试成功')
      } catch (callError) {
        console.error('❌ 合约调用测试失败:', callError.message)
        
        // 尝试获取更详细的错误信息
        if (callError.data) {
          console.error('🔍 详细错误数据:', callError.data)
        }
        
        // 尝试解析可能的revert原因
        if (callError.message.includes('revert')) {
          console.error('🔍 合约revert，可能的原因:')
          console.error('1. Chainlink价格数据过期或无效')
          console.error('2. 超过KYC限制（10万USDT）')
          console.error('3. 合约内部其他验证失败')
        }
        
        throw new Error(`合约调用失败: ${callError.message}`)
      }
      
      console.log('🔍 开始gas估算...')
      
      let gasLimit
      try {
        const gasEstimate = await this.vgauExchangeContract.methods
          .exchangeUsdtToExactVgau(vgauAmount.toString())
          .estimateGas({ from: this.currentAccount })
        
        gasLimit = Math.floor(Number(BigIntUtils.safeToString(gasEstimate)) * 1.2)
        console.log('🔍 Gas估算成功:', BigIntUtils.safeToString(gasEstimate), '-> 使用gas:', gasLimit)
      } catch (gasError) {
        // Gas估算失败，使用固定的gas限制
        gasLimit = 500000 // 50万gas应该足够大多数交易
        console.warn('⚠️ Gas估算失败，使用固定gas限制:', gasLimit)
        console.warn('Gas估算错误:', gasError.message)
      }
      
      const result = await this.vgauExchangeContract.methods
        .exchangeUsdtToExactVgau(vgauAmount.toString())
        .send({ 
          from: this.currentAccount,
          gas: gasLimit
        })
      
      console.log('✅ USDT兑换VGAU成功:', result)
      return result
    } catch (error) {
      console.error('❌ Failed to exchange USDT to exact VGAU:', error)
      
      // 提供更详细的错误信息
      if (error.message.includes('Internal JSON-RPC error')) {
        console.error('🔍 可能的原因:')
        console.error('1. 合约VGAU余额不足')
        console.error('2. 用户USDT余额不足')
        console.error('3. USDT授权额度不足')
        console.error('4. 合约处于暂停状态')
        console.error('5. 网络拥堵导致gas估算失败')
        
        // 尝试重新获取合约状态
        try {
          const isPaused = await this.vgauExchangeContract.methods.isPaused().call()
          const contractVgauBalance = await this.vgauExchangeContract.methods.getContractVGAUBalance().call()
          const userUsdtBalance = await this.getUSDTBalance()
          const allowance = await this.getUSDTAllowance(this.currentAccount, this.vgauExchangeContract.options.address)
          
          console.error('🔍 当前合约状态:', {
            isPaused,
            contractVgauBalance: BigIntUtils.formatBigIntToInteger(contractVgauBalance),
            userUsdtBalance,
            allowance,
            requestedVgau: vgauAmount.toString()
          })
        } catch (statusError) {
          console.error('🔍 无法获取合约状态:', statusError)
        }
      }
      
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
          gas: Math.floor(Number(BigIntUtils.safeToString(gasEstimate)) * 1.2)
        })
      
      return result
    } catch (error) {
      console.error('❌ Failed to exchange VGAU to USDT:', error)
      throw error
    }
  }



  // 计算兑换VGAU需要的USDT数量
  async getRequiredUSDTByVGAU(vgauAmount, pricePerOunce, retries = 3) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        this.checkInitialized()
        
        // 检查网络连接状态
        if (!web3Service.isConnected()) {
          throw new Error('Web3 not connected')
        }
        
        // 检查当前网络
        const currentNetwork = await web3Service.detectCurrentNetwork()
        if (!currentNetwork.isSupported) {
          console.warn('⚠️ 当前网络不支持，尝试切换网络...')
          await web3Service.switchToSupportedNetwork()
        }
        
        // VGAU 是 0 位小数，所以直接使用整数
        // pricePerOunce 需要转换为正确的格式（通常是 8 位小数）
        const pricePerOunceWei = this.web3.utils.toWei(pricePerOunce.toString(), 'ether')
        
        console.log(`🔍 getRequiredUSDTByVGAU 第${attempt}次调用参数:`, {
          vgauAmount: vgauAmount.toString(),
          pricePerOunce: pricePerOunce.toString(),
          pricePerOunceWei: pricePerOunceWei,
          contractAddress: this.vgauExchangeContract.options.address,
          networkId: web3Service.networkId
        })
        
        // 添加超时控制
        const callPromise = this.vgauExchangeContract.methods
          .getRequiredUSDTByVGAU(vgauAmount.toString(), pricePerOunceWei)
          .call()
        
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('合约调用超时')), 15000)
        )
        
        const result = await Promise.race([callPromise, timeoutPromise])
        
        console.log('🔍 getRequiredUSDTByVGAU 合约返回:', result)
        
        // 检查返回结果是否有效
        if (!result || result === '0') {
          console.log('⚠️ 合约返回无效结果，使用金价作为汇率')
          return pricePerOunce.toString()
        }
        
        // 返回的 USDT 数量需要从 Wei 转换为可读格式
        const formattedResult = BigIntUtils.formatBigIntToReadable(result, 18, 2)
        console.log('🔍 格式化后的结果:', formattedResult)
        
        return formattedResult
      } catch (error) {
        console.warn(`❌ 第${attempt}次合约调用失败:`, error.message)
        
        // 分析错误类型
        if (error.message.includes('Internal JSON-RPC error')) {
          console.warn('🔍 RPC服务器内部错误')
        } else if (error.message.includes('timeout') || error.message.includes('超时')) {
          console.warn('🔍 请求超时')
        } else if (error.message.includes('network')) {
          console.warn('🔍 网络连接问题')
        }
        
        // 如果是最后一次尝试，返回金价作为汇率
        if (attempt === retries) {
          console.error('❌ 所有重试失败，使用金价作为汇率:', pricePerOunce)
          return pricePerOunce.toString()
        }
        
        // 等待后重试，每次等待时间递增
        const waitTime = attempt * 1000
        console.log(`⏳ 等待 ${waitTime}ms 后重试...`)
        await new Promise(resolve => setTimeout(resolve, waitTime))
      }
    }
  }

  // 获取公共数据（不需要钱包连接）
  async getPublicData() {
    try {
      this.checkInitialized()
      
      const [
        currentGoldPrice,
        contractUsdtBalance,
        contractVgauBalance,
        kycThreshold
      ] = await Promise.all([
        this.getLatestGoldPrice(),
        this.getContractUSDTBalance(),
        this.getContractVGAUBalance(),
        this.getKYCThreshold()
      ])

      console.log('🔍 获取到的公共数据:', {
        currentGoldPrice: currentGoldPrice.price,
        contractUsdtBalance,
        contractVgauBalance,
        kycThreshold
      })

      return {
        currentGoldPrice: currentGoldPrice.price || '3339.35',
        contractUsdtBalance: contractUsdtBalance,
        contractVgauBalance: contractVgauBalance,
        kycThreshold: kycThreshold
      }
    } catch (error) {
      console.error('❌ Failed to get public data:', error)
      return {
        currentGoldPrice: '3339.35',
        contractUsdtBalance: '0.00',
        contractVgauBalance: '0',
        kycThreshold: '0.00'
      }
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
        this.getLatestGoldPrice(),
        this.getContractUSDTBalance(),
        this.getContractVGAUBalance(),
        this.getKYCThreshold(),
        this.getUserTotalExchangeUsdtAmount()
      ])

      console.log('🔍 获取到的金价数据:', currentGoldPrice)
      console.log('🔍 金价 price 字段:', currentGoldPrice.price)

      return {
        vgauBalance: vgauBalance,
        usdtBalance: usdtBalance,
        vgauTotalSupply: vgauTotalSupply,
        currentGoldPrice: currentGoldPrice.price || '3339.35',
        contractUsdtBalance: contractUsdtBalance,
        contractVgauBalance: contractVgauBalance,
        kycThreshold: kycThreshold,
        userTotalExchangeUsdtAmount: userTotalExchangeUsdtAmount
      }
    } catch (error) {
      console.error('❌ Failed to get all account data:', error)
      return {
        vgauBalance: '0',
        usdtBalance: '0.00',
        vgauTotalSupply: '0',
        currentGoldPrice: '3339.35',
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