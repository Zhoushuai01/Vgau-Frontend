import Web3 from 'web3'

// 创建 Web3 实例用于工具方法
const web3 = new Web3()

/**
 * BigInt 处理工具类
 * 用于安全地处理区块链中的大数值转换
 */
class BigIntUtils {
  
  /**
   * 将 BigInt 转换为可读的数字字符串
   * @param {BigInt|string|number} bigIntValue - 要转换的值
   * @param {number} decimals - 小数位数，默认18
   * @param {number} precision - 显示精度，默认2
   * @returns {string} 格式化后的字符串
   */
  static formatBigIntToReadable(bigIntValue, decimals = 18, precision = 2) {
    try {
      if (!bigIntValue) return '0'
      
      // 确保输入是字符串
      const valueStr = bigIntValue.toString()
      
      // 如果值为0，直接返回
      if (valueStr === '0') return '0'
      
      // 使用 Web3 的 fromWei 方法转换
      const formatted = web3.utils.fromWei(valueStr, 'ether')
      
      // 根据精度格式化
      const num = parseFloat(formatted)
      if (isNaN(num)) return '0'
      
      return num.toFixed(precision)
    } catch (error) {
      console.error('❌ 格式化 BigInt 失败:', error)
      return '0'
    }
  }

  /**
   * 将 BigInt 转换为整数（适用于 VGAU 等精度为0的代币）
   * @param {BigInt|string|number} bigIntValue - 要转换的值
   * @returns {string} 整数字符串
   */
  static formatBigIntToInteger(bigIntValue) {
    try {
      if (!bigIntValue) return '0'
      
      // 确保输入是字符串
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

  /**
   * 安全地处理 BigInt 运算
   * @param {Function} operation - 要执行的运算函数
   * @param {string} defaultValue - 默认值
   * @returns {string} 运算结果
   */
  static safeBigIntOperation(operation, defaultValue = '0') {
    try {
      const result = operation()
      return result ? result.toString() : defaultValue
    } catch (error) {
      console.error('❌ BigInt 运算失败:', error)
      return defaultValue
    }
  }

  /**
   * 检查值是否为 BigInt 或大数字字符串
   * @param {any} value - 要检查的值
   * @returns {boolean} 是否为 BigInt 或大数字
   */
  static isBigIntOrLargeNumber(value) {
    if (typeof value === 'bigint') return true
    if (typeof value === 'string' && value.length > 15) return true
    if (typeof value === 'number' && value > Number.MAX_SAFE_INTEGER) return true
    return false
  }

  /**
   * 处理int256类型的BigInt，转换为正数
   * @param {BigInt|string|number} bigIntValue - 要转换的值
   * @returns {string} 正数字符串
   */
  static formatInt256ToPositive(bigIntValue) {
    try {
      if (!bigIntValue) return '0'
      
      // 确保输入是字符串
      const valueStr = bigIntValue.toString()
      
      // 如果值为0，直接返回
      if (valueStr === '0') return '0'
      
      // 检查是否为负数（以'-'开头）
      if (valueStr.startsWith('-')) {
        // 移除负号，返回正数
        return valueStr.substring(1)
      }
      
      return valueStr
    } catch (error) {
      console.error('❌ 处理int256失败:', error)
      return '0'
    }
  }

  /**
   * 安全地将任何值转换为字符串，特别处理BigInt
   * @param {any} value - 要转换的值
   * @returns {string} 转换后的字符串
   */
  static safeToString(value) {
    try {
      if (value === null || value === undefined) return '0'
      if (typeof value === 'bigint') return value.toString()
      if (typeof value === 'string') return value
      if (typeof value === 'number') {
        if (isNaN(value)) return '0'
        if (!isFinite(value)) return '0'
        return value.toString()
      }
      return value.toString()
    } catch (error) {
      console.error('❌ 安全字符串转换失败:', error)
      return '0'
    }
  }

  /**
   * 将科学计数法转换为普通数字字符串
   * @param {string|number} value - 科学计数法数值
   * @returns {string} 普通数字字符串
   */
  static formatScientificNotation(value) {
    try {
      if (!value) return '0'
      
      const str = value.toString()
      
      // 检查是否包含科学计数法
      if (str.includes('e') || str.includes('E')) {
        const num = parseFloat(str)
        if (isNaN(num)) return '0'
        
        // 使用 toFixed 避免科学计数法
        return num.toFixed(20).replace(/\.?0+$/, '')
      }
      
      return str
    } catch (error) {
      console.error('❌ 格式化科学计数法失败:', error)
      return '0'
    }
  }

  /**
   * 格式化大数字为可读格式（添加千位分隔符）
   * @param {string|number} value - 要格式化的值
   * @param {number} decimals - 小数位数
   * @returns {string} 格式化后的字符串
   */
  static formatLargeNumber(value, decimals = 2) {
    try {
      if (!value) return '0'
      
      const num = parseFloat(value)
      if (isNaN(num)) return '0'
      
      // 格式化为指定小数位数
      const formatted = num.toFixed(decimals)
      
      // 分割整数和小数部分
      const parts = formatted.split('.')
      const integerPart = parts[0]
      const decimalPart = parts[1] || ''
      
      // 为整数部分添加千位分隔符
      const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      
      // 组合结果
      return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger
    } catch (error) {
      console.error('❌ 格式化大数字失败:', error)
      return '0'
    }
  }

  /**
   * 将数值转换为指定精度的字符串
   * @param {string|number} value - 要转换的值
   * @param {number} precision - 精度
   * @returns {string} 转换后的字符串
   */
  static toFixedString(value, precision = 2) {
    try {
      if (!value) return '0'
      
      const num = parseFloat(value)
      if (isNaN(num)) return '0'
      
      return num.toFixed(precision)
    } catch (error) {
      console.error('❌ 转换为固定精度字符串失败:', error)
      return '0'
    }
  }
}

export default BigIntUtils 