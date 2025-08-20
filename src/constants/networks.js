// 网络配置
export const NETWORKS = {
  BSC_TESTNET: {
    id: 97,
    name: 'BNB Smart Chain Testnet',
    rpcUrl: 'https://go.getblock.io/002ecef7d24140e6b6ab4bf8d5d33afa',
    explorer: 'https://testnet.bscscan.com',
    chainId: '0x61',
    nativeCurrency: {
      name: 'BNB',
      symbol: 'tBNB',
      decimals: 18
    },
    blockExplorerUrls: ['https://testnet.bscscan.com'],
    iconUrl: 'https://bscscan.com/assets/svg/logos/logo-bscscan.svg'
  }
}

// 支持的网络列表
export const SUPPORTED_NETWORKS = [
  NETWORKS.BSC_TESTNET
]

// 默认网络
export const DEFAULT_NETWORK = NETWORKS.BSC_TESTNET

// 获取网络配置
export function getNetworkById(id) {
  return SUPPORTED_NETWORKS.find(network => network.id === id)
}

// 获取网络配置（通过chainId）
export function getNetworkByChainId(chainId) {
  return SUPPORTED_NETWORKS.find(network => network.chainId === chainId)
}

// 检查网络是否支持
export function isNetworkSupported(id) {
  // 确保id是数字类型进行比较
  const numericId = typeof id === 'string' ? parseInt(id, 10) : id
  const isSupported = SUPPORTED_NETWORKS.some(network => network.id === numericId)
  console.log('Checking network support for ID:', numericId, 'Type:', typeof numericId, 'Supported:', isSupported)
  return isSupported
}

// 获取网络显示名称
export function getNetworkDisplayName(id) {
  const network = getNetworkById(id)
  return network ? network.name : 'Unknown Network'
} 