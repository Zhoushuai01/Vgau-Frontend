<template>
  <div class="wallet-connect-modal" v-if="isVisible">
    <div class="modal-overlay" @click="closeModal"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">Connect Wallet</h2>
        <button class="close-button" @click="closeModal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div class="modal-body">
        <!-- 当前网络状态显示 -->
        <div class="current-network-info">
          <span class="network-label">Current Network:</span>
          <div class="current-network-badge">
            <span class="network-name">{{ currentNetworkName || 'Detecting...' }}</span>
          </div>
          <div class="network-status">
            <span class="status-indicator" :class="{ supported: isCurrentNetworkSupported, unsupported: !isCurrentNetworkSupported }">
              {{ isCurrentNetworkSupported ? 'Supported' : 'Not Supported' }}
            </span>
            </div>
          </div>
          
        <!-- 连接状态显示 -->
        <div v-if="isConnecting" class="connection-status">
          <div class="status-spinner"></div>
          <span class="status-text">{{ connectionStatus }}</span>
            </div>

        <!-- 错误消息显示 -->
        <div v-if="errorMessage" class="error-message">
          <span class="error-text">{{ errorMessage }}</span>
          </div>
          
        <!-- 钱包连接按钮 -->
        <div class="wallet-options">
          <button 
            class="wallet-button metamask-button" 
            @click="connectMetaMask"
            :disabled="isConnecting"
          >
            <div class="wallet-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 7V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="wallet-info">
              <span class="wallet-name">MetaMask</span>
              <span class="wallet-description">Connect to MetaMask wallet</span>
            </div>
          </button>
        </div>
        

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import web3Service from '../services/web3Service.js'
import constants from '../constants.js'

// Props
const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['close', 'wallet-connected'])

// 响应式数据
const isConnecting = ref(false)
const connectionStatus = ref('')
const errorMessage = ref('')
const currentNetworkName = ref('')
const isCurrentNetworkSupported = ref(false)

// 关闭模态框
const closeModal = () => {
  emit('close')
  resetState()
  
  // 触发钱包连接取消事件
  window.dispatchEvent(new CustomEvent('wallet-connect-cancelled'))
}

// 重置状态
const resetState = () => {
  isConnecting.value = false
  connectionStatus.value = ''
  errorMessage.value = ''
}

// 检测当前网络
const detectCurrentNetwork = async () => {
  try {
    if (window.ethereum) {
      const networkId = await window.ethereum.request({ method: 'eth_chainId' })
      const networkNames = {
        '0x1': 'Ethereum Mainnet',
        '0x3': 'Ropsten Testnet',
        '0x4': 'Rinkeby Testnet',
        '0x5': 'Goerli Testnet',
        '0x2a': 'Kovan Testnet',
        '0x38': 'BSC Mainnet',
        '0x61': 'BSC Testnet',
        '0x89': 'Polygon Mainnet',
        '0x13881': 'Polygon Mumbai Testnet',
        '0xa4b1': 'Arbitrum One',
        '0x66eee': 'Arbitrum Sepolia'
      }
      
      currentNetworkName.value = networkNames[networkId] || `Network ${parseInt(networkId, 16)}`
      // 只支持BSC测试链 - 将16进制转换为10进制进行比较
      const networkIdDecimal = parseInt(networkId, 16)
      isCurrentNetworkSupported.value = networkIdDecimal === 97
      
      console.log('🌐 Detected network:', {
        chainId: networkId,
        name: currentNetworkName.value,
        isSupported: isCurrentNetworkSupported.value
      })
    }
  } catch (error) {
    console.error('❌ Network detection failed:', error)
    currentNetworkName.value = 'Detection Failed'
    isCurrentNetworkSupported.value = false
  }
}

// 连接MetaMask
const connectMetaMask = async () => {
  try {
    resetState()
    isConnecting.value = true
    
    // 检查MetaMask是否安装
    if (!window.ethereum) {
      throw new Error('MetaMask not installed. Please install MetaMask extension.')
    }
    
    connectionStatus.value = 'Connecting to MetaMask...'
    
    // 检测当前网络
    await detectCurrentNetwork()
    
    connectionStatus.value = 'Initializing Web3 service...'
    
    // 初始化Web3服务
    await web3Service.initialize(window.ethereum)
    
    connectionStatus.value = 'Requesting account access...'
    
    // 获取网络信息
    const networkInfo = await web3Service.getCurrentNetworkInfo()
    console.log('📊 Final network info:', networkInfo)
    
    connectionStatus.value = 'Wallet connected successfully!'
    
    // 触发连接成功事件
    emit('wallet-connected', { 
      address: web3Service.currentAccount,
      network: networkInfo
    })
    
    // 关闭模态框
    closeModal()
    
  } catch (error) {
    console.error('❌ 钱包连接失败:', error)
    isConnecting.value = false
    connectionStatus.value = ''
    
    // 处理不同类型的错误
    let errorMsg = ''
    
    if (error.code === 4001) {
      errorMsg = 'User rejected the connection request'
    } else if (error.message.includes('MetaMask not installed')) {
      errorMsg = 'MetaMask not detected. Please install MetaMask extension'
    } else if (error.message.includes('Unsupported network')) {
      // 提取网络ID并显示具体信息
      const networkMatch = error.message.match(/network: (\d+)/)
      if (networkMatch) {
        const networkId = parseInt(networkMatch[1])
        const networkNames = {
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
        const networkName = networkNames[networkId] || `Network ${networkId}`
        
        // 检查是否是BSC测试链，如果是则显示不同的消息
        if (networkId === 97 || networkId === '97') {
          errorMsg = 'Network detection error. Please refresh the page and try again'
        } else {
          errorMsg = `Current network (${networkName}) is not supported. The app only supports BSC Testnet. Please switch to BSC Testnet and try again.`
        }
      } else {
        errorMsg = 'Network not supported. The app only supports BSC Testnet. Please switch to BSC Testnet and try again.'
      }
    } else if (error.message.includes('Failed to switch to supported network')) {
      errorMsg = 'Please manually switch to BSC Testnet and try again'
    } else if (error.message.includes('Provider not available')) {
      errorMsg = 'Wallet provider not available. Please ensure the wallet is properly installed and unlocked'
    } else if (error.message.includes('No accounts found')) {
      errorMsg = 'No accounts found. Please unlock your wallet and try again'
    } else {
      errorMsg = error.message || 'Connection failed. Please try again'
    }
    
    errorMessage.value = errorMsg
  }
}

// 监听模态框显示状态
watch(() => props.isVisible, (newValue) => {
  if (newValue) {
    detectCurrentNetwork()
  }
})

// 组件挂载时检测网络
onMounted(() => {
  if (props.isVisible) {
    detectCurrentNetwork()
  }
})
</script>

<style scoped>
.wallet-connect-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  overflow: hidden;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  /* animation: overlayFadeIn 0.3s ease-out; */
}

@keyframes overlayFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  position: relative;
  width: 100%;
  max-width: 480px;
  background: #1a1a1a;
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  max-height: 80vh;
  overflow-y: auto;
  animation: modalFadeIn 0.2s ease-out;
  margin: auto;
  /* 确保内容在容器中央 */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  color: #FFFFFF;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
}

.modal-body {
  padding: 24px;
}

/* 当前网络状态样式 */
.current-network-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.network-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
}

.current-network-badge {
  padding: 6px 12px;
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;
}

.network-name {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 12px;
  color: #FFD700;
}

.network-status {
  margin-left: auto;
}

.status-indicator {
  padding: 4px 8px;
  border-radius: 6px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 11px;
}

.status-indicator.supported {
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.status-indicator.unsupported {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

/* 连接状态样式 */
.connection-status {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 16px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
}

.status-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-top: 2px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.status-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #3b82f6;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误消息样式 */
.error-message {
  margin-bottom: 20px;
  padding: 16px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
}

.error-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #ef4444;
  line-height: 1.5;
}

/* 钱包选项样式 */
.wallet-options {
  margin-bottom: 24px;
}

.wallet-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 12px;
}

.wallet-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 215, 0, 0.5);
  transform: translateY(-2px);
}

.wallet-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.wallet-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 12px;
  color: #FFD700;
}

.wallet-info {
  flex: 1;
  text-align: left;
}

.wallet-name {
  display: block;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: #FFFFFF;
  margin-bottom: 4px;
}

.wallet-description {
  display: block;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

/* 网络信息样式 */
.network-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.network-badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.network-badge {
  padding: 4px 8px;
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 4px;
}

.network-note {
  margin-top: 4px;
}

.note-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 11px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.6);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .wallet-connect-modal {
    padding: 10px;
  }
  
  .modal-content {
    width: 100%;
    max-width: none;
  }
  
  .modal-header {
    padding: 20px;
  }
  
  .modal-body {
    padding: 20px;
  }
  
  .current-network-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .network-status {
    margin-left: 0;
  }
}
</style> 