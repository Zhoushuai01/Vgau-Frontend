<template>
  <div v-if="visible" class="wallet-connect-modal-overlay" @click="handleOverlayClick">
    <div class="wallet-connect-modal" @click.stop>
      <div class="modal-header">
        <h3 class="modal-title">Connect wallet</h3>
        <button class="close-button" @click="handleClose">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15 5L5 15M5 5L15 15" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div class="modal-content">
        <div class="wallet-list">
          <!-- MetaMask -->
          <div 
            v-if="detectedWallets.metamask" 
            class="wallet-item" 
            @click="connectWallet('metamask')"
          >
            <div class="wallet-icon metamask-icon">
              <img 
                v-if="walletIcons.metamask" 
                :src="walletIcons.metamask" 
                alt="MetaMask" 
                class="wallet-icon-img"
              />
              <svg v-else width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#E2761B"/>
                <path d="M24.5 2L18 10.5L19.5 6L24.5 2Z" fill="#E4761B"/>
                <path d="M7.5 2L13.8 10.6L12.5 6L7.5 2Z" fill="#E4761B"/>
                <path d="M21 22.5L18.5 26L23.5 27.5L24.5 22.5H21Z" fill="#E4761B"/>
                <path d="M2 22.5L3 27.5L8 26L5.5 22.5H2Z" fill="#E4761B"/>
                <path d="M7.5 15L6 18L8.5 18.5L7.5 15Z" fill="#E4761B"/>
                <path d="M23.5 15L22 18.5L24.5 18L23.5 15Z" fill="#E4761B"/>
                <path d="M8 26L12 24L9 21.5L8 26Z" fill="#E4761B"/>
                <path d="M20 24L24 26L23 21.5L20 24Z" fill="#E4761B"/>
                <path d="M24 18L21 18.5L23.5 20.5L24 18Z" fill="#E4761B"/>
                <path d="M8 18L8.5 20.5L11 18.5L8 18Z" fill="#E4761B"/>
                <path d="M8 18L11 18.5L11 15L8 18Z" fill="#E4761B"/>
                <path d="M21 18.5L24 18L23 15L21 18.5Z" fill="#E4761B"/>
                <path d="M24 18L21 18.5L21 20.5L24 18Z" fill="#E4761B"/>
                <path d="M8 18L8.5 20.5L8 18Z" fill="#E4761B"/>
                <path d="M12 24L16 24L15 21L12 24Z" fill="#E4761B"/>
                <path d="M16 24L20 24L19 21L16 24Z" fill="#E4761B"/>
              </svg>
            </div>
            <span class="wallet-name">MetaMask</span>
          </div>
          
          <!-- OKX Wallet -->
          <div 
            v-if="detectedWallets.okx" 
            class="wallet-item" 
            @click="connectWallet('okx')"
          >
            <div class="wallet-icon okx-icon">
              <img 
                v-if="walletIcons.okx" 
                :src="walletIcons.okx" 
                alt="OKX Wallet" 
                class="wallet-icon-img"
              />
              <svg v-else width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#000000"/>
                <path d="M8 8L24 24M24 8L8 24" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <span class="wallet-name">OKX Wallet</span>
          </div>
          
          <!-- WalletConnect -->
          <div 
            class="wallet-item" 
            @click="connectWallet('walletconnect')"
          >
            <div class="wallet-icon walletconnect-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#3B99FC"/>
                <path d="M16 8C11.6 8 8 11.6 8 16C8 20.4 11.6 24 16 24C20.4 24 24 20.4 24 16C24 11.6 20.4 8 16 8ZM16 22C12.7 22 10 19.3 10 16C10 12.7 12.7 10 16 10C19.3 10 22 12.7 22 16C22 19.3 19.3 22 16 22Z" fill="#FFFFFF"/>
              </svg>
            </div>
            <span class="wallet-name">WalletConnect</span>
          </div>
          
          <!-- Coinbase Wallet -->
          <div 
            v-if="detectedWallets.coinbase" 
            class="wallet-item" 
            @click="connectWallet('coinbase')"
          >
            <div class="wallet-icon coinbase-icon">
              <img 
                v-if="walletIcons.coinbase" 
                :src="walletIcons.coinbase" 
                alt="Coinbase Wallet" 
                class="wallet-icon-img"
              />
              <svg v-else width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#0052FF"/>
                <path d="M16 8C11.6 8 8 11.6 8 16C8 20.4 11.6 24 16 24C20.4 24 24 20.4 24 16C24 11.6 20.4 8 16 8ZM16 22C12.7 22 10 19.3 10 16C10 12.7 12.7 10 16 10C19.3 10 22 12.7 22 16C22 19.3 19.3 22 16 22Z" fill="#FFFFFF"/>
              </svg>
            </div>
            <span class="wallet-name">Coinbase Wallet</span>
          </div>
          
          <!-- 如果没有检测到钱包，显示安装提示 -->
          <div v-if="!hasDetectedWallets" class="no-wallet-message">
            <p>No wallet detected. Please install a wallet extension to continue.</p>
            <div class="install-links">
              <a href="https://metamask.io/" target="_blank" class="install-link">Install MetaMask</a>
              <a href="https://www.okx.com/web3" target="_blank" class="install-link">Install OKX Wallet</a>
            </div>
          </div>
        </div>
        
        <div class="network-info">
          <span class="network-label">Current Network：</span>
          <div class="network-badge">
            <span class="network-name">Arbitrum One</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['close', 'wallet-connected'])

// 检测到的钱包
const detectedWallets = ref({
  metamask: false,
  okx: false,
  coinbase: false
})

// 钱包图标
const walletIcons = ref({
  metamask: null,
  okx: null,
  coinbase: null
})

// 计算是否有检测到的钱包
const hasDetectedWallets = computed(() => {
  return Object.values(detectedWallets.value).some(wallet => wallet)
})

// 检测浏览器中已安装的钱包
const detectWallets = () => {
  // 检测 MetaMask
  if (typeof window.ethereum !== 'undefined') {
    // 检测 MetaMask
    if (window.ethereum.isMetaMask) {
      detectedWallets.value.metamask = true
      getWalletIcon('metamask')
    }
    
    // 检测 OKX Wallet
    if (window.ethereum.isOkxWallet) {
      detectedWallets.value.okx = true
      getWalletIcon('okx')
    }
    
    // 检测 Coinbase Wallet
    if (window.ethereum.isCoinbaseWallet) {
      detectedWallets.value.coinbase = true
      getWalletIcon('coinbase')
    }
  }
  
  // 检测其他钱包提供者
  if (window.okxwallet) {
    detectedWallets.value.okx = true
    getWalletIcon('okx')
  }
  
  if (window.coinbaseWalletExtension) {
    detectedWallets.value.coinbase = true
    getWalletIcon('coinbase')
  }
  
  // 如果没有检测到任何钱包，默认显示 MetaMask 和 WalletConnect
  if (!Object.values(detectedWallets.value).some(wallet => wallet)) {
    detectedWallets.value.metamask = true
  }
}

// 获取钱包图标
const getWalletIcon = (walletType) => {
  try {
    // 直接设置扩展图标URL，让浏览器处理加载
    const iconUrl = getExtensionIcon(walletType)
    if (iconUrl) {
      walletIcons.value[walletType] = iconUrl
    }
  } catch (error) {
    console.log(`Failed to get icon for ${walletType}:`, error)
  }
}

// 获取扩展图标
const getExtensionIcon = (walletType) => {
  try {
    // 尝试从扩展的 manifest 获取图标
    const extensionIds = {
      metamask: 'nkbihfbeogaeaoehlefnkodbefgpgknn',
      okx: 'mcohilncbfahbmgdjkbpemcciiolgcge',
      coinbase: 'hnfanknocfeofbddlgcijnmhnfnkdnaad'
    }
    
    const extensionId = extensionIds[walletType]
    if (extensionId) {
      // 尝试不同的图标路径
      const iconPaths = [
        `chrome-extension://${extensionId}/images/icon-128.png`,
        `chrome-extension://${extensionId}/images/icon-64.png`,
        `chrome-extension://${extensionId}/images/icon-48.png`,
        `chrome-extension://${extensionId}/images/icon-32.png`,
        `chrome-extension://${extensionId}/images/icon-16.png`,
        `chrome-extension://${extensionId}/icon-128.png`,
        `chrome-extension://${extensionId}/icon-64.png`,
        `chrome-extension://${extensionId}/icon-48.png`,
        `chrome-extension://${extensionId}/icon-32.png`,
        `chrome-extension://${extensionId}/icon-16.png`
      ]
      
      // 返回第一个可能的路径，让浏览器处理  加载
      return iconPaths[0]
    }
  } catch (error) {
    console.log(`Failed to get extension icon for ${walletType}:`, error)
  }
  
  return null
}

// 连接钱包
const connectWallet = async (walletType) => {
  try {
    let provider = null
    
    switch (walletType) {
      case 'metamask':
        if (window.ethereum && window.ethereum.isMetaMask) {
          provider = window.ethereum
        } else {
          // 如果没有检测到 MetaMask，引导用户安装
          window.open('https://metamask.io/download/', '_blank')
          return
        }
        break
      case 'okx':
        if (window.okxwallet) {
          provider = window.okxwallet
        } else if (window.ethereum && window.ethereum.isOkxWallet) {
          provider = window.ethereum
        } else {
          window.open('https://www.okx.com/web3', '_blank')
          return
        }
        break
      case 'coinbase':
        if (window.coinbaseWalletExtension) {
          provider = window.coinbaseWalletExtension
        } else if (window.ethereum && window.ethereum.isCoinbaseWallet) {
          provider = window.ethereum
        } else {
          window.open('https://www.coinbase.com/wallet', '_blank')
          return
        }
        break
      case 'walletconnect':
        // 这里可以集成 WalletConnect
        console.log('WalletConnect integration needed')
        return
    }
    
    if (provider) {
      // 直接使用Web3服务连接钱包
      const web3Service = await import('../services/web3Service.js')
      
      // 初始化Web3
      await web3Service.default.initialize(provider)
      
      // 获取账户
      const accounts = await web3Service.default.requestAccounts()
      if (accounts && accounts.length > 0) {
        const address = accounts[0]
        
        // 发送连接成功事件
        emit('wallet-connected', { 
          address: address, 
          walletType
        })
        
        handleClose()
      }
    } else {
      throw new Error(`Wallet ${walletType} not found`)
    }
  } catch (error) {
    console.error('Failed to connect wallet:', error)
    if (error.code === 4001) {
      alert('User rejected the connection request')
    } else {
      alert(`Failed to connect ${walletType}: ${error.message}`)
    }
  }
}

// 处理关闭
const handleClose = () => {
  emit('close')
}

// 处理遮罩点击
const handleOverlayClick = () => {
  handleClose()
}

// 组件挂载时检测钱包
onMounted(() => {
  detectWallets()
})
</script>

<style scoped>
.wallet-connect-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  animation: fadeIn 0.3s ease;
}

.wallet-connect-modal {
  background: #1A1A17;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  width: 380px;
  max-width: 90vw;
  animation: slideIn 0.3s ease;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 24px 16px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 20px;
  line-height: 1.2;
  color: #FFFFFF;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.modal-content {
  padding: 24px;
}

.wallet-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.wallet-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.wallet-item:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 215, 0, 0.5);
  transform: translateY(-1px);
}

.wallet-icon {
  width: 51px;
  height: 51px;
  border-radius: 11px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease;
}

.wallet-icon-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 11px;
}

.wallet-item:hover .wallet-icon {
  transform: scale(1.05);
}

.metamask-icon {
  background: rgba(226, 118, 27, 0.1);
}

.okx-icon {
  background: rgba(0, 0, 0, 0.1);
}

.walletconnect-icon {
  background: rgba(59, 153, 252, 0.1);
}

.coinbase-icon {
  background: rgba(0, 82, 255, 0.1);
}

.wallet-name {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
}

.no-wallet-message {
  text-align: center;
  padding: 24px;
}

.no-wallet-message p {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 16px;
}

.install-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.install-link {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFD700;
  text-decoration: none;
  padding: 8px 16px;
  border: 1px solid #FFD700;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.install-link:hover {
  background: #FFD700;
  color: #000000;
}

.network-info {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.network-label {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.21;
  color: rgba(255, 255, 255, 0.5);
}

.network-badge {
  padding: 4px 8px;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 4px;
}

.network-name {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.21;
  color: #FFD700;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .wallet-connect-modal {
    width: 95vw;
    margin: 20px;
  }
  
  .modal-header {
    padding: 20px 20px 16px 20px;
  }
  
  .modal-content {
    padding: 20px;
  }
  
  .wallet-item {
    padding: 12px;
  }
  
  .wallet-icon {
    width: 40px;
    height: 40px;
  }
}
</style> 