// 网络配置
export const NETWORKS = {
  BSC_TESTNET: {
    id: 97,
    name: 'BNB Smart Chain Testnet',
    rpcUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545',
    explorer: 'https://testnet.bscscan.com',
    chainId: '0x61',
    nativeCurrency: {
      name: 'BNB',
      symbol: 'tBNB',
      decimals: 18
    },
    blockExplorerUrls: ['https://testnet.bscscan.com'],
    iconUrl: 'https://bscscan.com/assets/svg/logos/logo-bscscan.svg'
  },
  ARBITRUM_ONE: {
    id: 42161,
    name: 'Arbitrum One',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorer: 'https://arbiscan.io',
    chainId: '0xa4b1',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    },
    blockExplorerUrls: ['https://arbiscan.io'],
    iconUrl: 'https://arbitrum.io/static/media/logo.2b9c8c8c.svg'
  },
  ARBITRUM_SEPOLIA: {
    id: 421614,
    name: 'Arbitrum Sepolia',
    rpcUrl: 'https://sepolia-rollup.arbitrum.io/rpc',
    explorer: 'https://sepolia.arbiscan.io',
    chainId: '0x66eee',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    },
    blockExplorerUrls: ['https://sepolia.arbiscan.io'],
    iconUrl: 'https://arbitrum.io/static/media/logo.2b9c8c8c.svg'
  }
}

// 支持的网络列表
export const SUPPORTED_NETWORKS = [
  NETWORKS.BSC_TESTNET,
  NETWORKS.ARBITRUM_ONE,
  NETWORKS.ARBITRUM_SEPOLIA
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
  console.log('Checking network support for ID:', numericId, 'Type:', typeof numericId)
  const isSupported = SUPPORTED_NETWORKS.some(network => network.id === numericId)
  console.log('Is supported:', isSupported, 'Supported networks:', SUPPORTED_NETWORKS.map(n => n.id))
  return isSupported
}

// 获取网络显示名称
export function getNetworkDisplayName(id) {
  const network = getNetworkById(id)
  return network ? network.name : 'Unknown Network'
} 