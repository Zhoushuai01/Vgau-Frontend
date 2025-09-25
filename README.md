# VeriGold 前端项目

## 项目简介

VeriGold 是一个基于区块链的黄金代币化平台，通过 DAO（去中心化自治组织）机制实现实体黄金与区块链代币的锚定。该项目实现了"1克黄金 = 1代币"的核心理念，为用户提供安全、透明的黄金投资和交易体验。

## 技术栈

### 前端框架
- **Vue 3.3.4** - 现代化的渐进式JavaScript框架
- **Vite 4.5.14** - 快速的前端构建工具
- **Vue Router 4.5.1** - 官方路由管理器
- **Vue I18n 9.14.5** - 国际化解决方案

### 区块链技术
- **Web3.js 4.4.0** - 以太坊JavaScript API库
- **Chainlink** - 去中心化预言机网络，用于获取黄金价格数据
- **BSC (Binance Smart Chain) Testnet** - 测试网络环境

### 开发工具
- **@vitejs/plugin-vue** - Vite的Vue插件
- **Terser** - JavaScript压缩工具
- **Axios 1.11.0** - HTTP客户端

### 智能合约
- **Solidity ^0.8.28** - 智能合约开发语言
- **OpenZeppelin** - 安全的智能合约库
- **Chainlink Price Feeds** - 价格预言机集成

## 项目结构

```
vgau-frontend/
├── src/
│   ├── components/          # Vue组件
│   │   ├── Dashboard.vue    # 主仪表板
│   │   ├── Home.vue         # 首页
│   │   ├── TopNavbar.vue    # 顶部导航
│   │   ├── BottomNavbar.vue # 底部导航
│   │   ├── LanguageSwitcher.vue # 语言切换器
│   │   ├── TwoFactorAuthModal.vue # 2FA模态框
│   │   └── WalletConnectModal.vue # 钱包连接模态框
│   ├── views/               # 页面视图
│   │   ├── Login.vue        # 登录页面
│   │   ├── register.vue     # 注册页面
│   │   ├── ForgotPassword.vue # 忘记密码
│   │   ├── AccountSettings.vue # 账户设置
│   │   └── KYCVerification.vue # KYC验证
│   ├── services/            # 业务服务
│   │   ├── authService.js   # 认证服务
│   │   ├── web3Service.js   # Web3服务
│   │   ├── contractService.js # 合约服务
│   │   ├── kycService.js    # KYC服务
│   │   └── walletService.js # 钱包服务
│   ├── contracts/           # 智能合约
│   │   ├── abi/            # 合约ABI文件
│   │   └── deployed_addresses.json # 部署地址
│   ├── composables/         # Vue组合式API
│   │   └── useWeb3.js      # Web3组合式函数
│   ├── i18n/               # 国际化
│   │   ├── index.js        # i18n配置
│   │   └── locales/        # 语言包
│   │       ├── zh-TW.js    # 繁体中文
│   │       ├── en.js       # 英文
│   │       ├── ar.js       # 阿拉伯文
│   │       ├── fr.js       # 法文
│   │       └── pt.js       # 葡萄牙文
│   ├── constants/          # 常量定义
│   │   └── networks.js     # 网络配置
│   ├── utils/              # 工具函数
│   │   ├── ApiClient.js    # API客户端
│   │   ├── bigIntUtils.js  # BigInt工具
│   │   ├── refreshHandler.js # 刷新处理
│   │   └── scrollMemory.js # 滚动记忆
│   ├── config/             # 配置文件
│   │   └── env.js         # 环境配置
│   ├── router/             # 路由配置
│   │   └── index.js       # 路由定义
│   ├── assets/             # 静态资源
│   │   ├── images/        # 图片资源
│   │   ├── dashboard/     # 仪表板相关图片
│   │   └── home/          # 首页相关图片
│   ├── App.vue            # 根组件
│   ├── main.js            # 入口文件
│   └── style.css          # 全局样式
├── VGAUToken.sol          # VGAU代币合约
├── VGAUExchange.sol       # 兑换合约
├── package.json           # 项目依赖
├── vite.config.js         # Vite配置
├── env.development        # 开发环境配置
├── env.production         # 生产环境配置
└── README.md             # 项目文档
```

## 核心功能

### 1. 用户认证系统
- **用户注册/登录** - 支持邮箱密码认证
- **忘记密码** - 密码重置功能
- **双因素认证 (2FA)** - 增强安全性
- **多语言支持** - 支持5种语言（中文繁体、英文、阿拉伯文、法文、葡萄牙文）

### 2. 钱包集成
- **Web3钱包连接** - 支持MetaMask等主流钱包
- **多网络支持** - 目前支持BSC测试网
- **钱包状态管理** - 实时监控钱包连接状态

### 3. 代币交易
- **VGAU代币** - 平台原生代币，1克黄金 = 1代币
- **USDT兑换** - 支持USDT与VGAU双向兑换
- **实时价格** - 集成Chainlink预言机获取黄金价格
- **交易历史** - 完整的交易记录

### 4. KYC验证
- **身份验证** - 用户身份信息验证
- **合规检查** - 满足监管要求
- **文档上传** - 支持身份证明文件上传

### 5. 账户管理
- **资产查看** - 实时显示USDT和VGAU余额
- **交易记录** - 详细的交易历史
- **账户设置** - 个人信息管理

## 智能合约

### VGAUToken合约
- **代币标准** - 基于ERC20标准
- **精度设置** - 0位小数（整数代币）
- **权限控制** - 基于角色的访问控制
- **暂停功能** - 紧急情况下可暂停转账

### VGAUExchange合约
- **双向兑换** - USDT ↔ VGAU
- **价格预言机** - 集成Chainlink获取黄金价格
- **KYC限制** - 大额交易需要KYC验证
- **手续费管理** - 可配置的交易手续费

## 环境配置

### 开发环境
```bash
# 开发环境配置
NODE_ENV=development
VITE_APP_ENV=development
VITE_APP_TITLE=VeriGold - 开发环境
VITE_API_BASE_URL=/
VITE_API_TARGET=http://192.168.1.100:8080
VITE_APP_DOMAIN=localhost:3000
VITE_APP_DEBUG=true
```

### 生产环境
```bash
# 生产环境配置
NODE_ENV=production
VITE_APP_ENV=production
VITE_APP_TITLE=VeriGold
VITE_API_BASE_URL=https://api.verigold.ai
VITE_APP_DOMAIN=verigold.ai
VITE_APP_DEBUG=false
```

## 安装和运行

### 前置要求
- Node.js >= 16.0.0
- npm >= 8.0.0
- 现代浏览器（支持ES6+）

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
# 启动开发服务器
npm run dev

# 使用生产环境配置启动开发服务器
npm run dev:prod
```

### 构建项目
```bash
# 构建生产版本
npm run build

# 构建开发版本
npm run build:dev
```

### 预览构建结果
```bash
# 预览生产构建
npm run preview

# 预览生产构建（生产环境配置）
npm run preview:prod
```

## 网络配置

### 支持的网络
- **BSC Testnet** (Chain ID: 97)
  - RPC URL: `https://go.getblock.io/002ecef7d24140e6b6ab4bf8d5d33afa`
  - 区块浏览器: `https://testnet.bscscan.com`
  - 原生代币: tBNB

### 合约地址
```json
{
  "VGAUContracts#VGAUAccessControl": "0x1b514B0eB5614E4D3d71c235aa733B23b21E0359",
  "VGAUContracts#VGAUToken": "0x75579C9FB3A30e7c3CaBB5c74E4A6c0DB1e2054d",
  "VGAUContracts#VGAUUserKycManager": "0x4772F321A71e70060ceB5C1Ce924DAfA4Ad42B8E",
  "VGAUContracts#VGAUExchange": "0xbEe820f5ACA3a90f21af24a6573F69E3D3232609",
  "VGAUContracts#VGAUPlatformRecharge": "0xFb015C1e853a66a7713e7C750C2fc4451405601b",
  "MockBEP20USDTModule#BEP20USDT": "0xf6307065A593840680765889Fc16461bC7781231"
}
```

## 开发指南

### 代码规范
- 使用ES6+语法
- 组件采用Vue 3 Composition API
- 使用TypeScript风格的类型注释
- 遵循Vue官方风格指南

### 目录结构说明
- `components/` - 可复用的Vue组件
- `views/` - 页面级组件
- `services/` - 业务逻辑服务
- `composables/` - Vue 3组合式API
- `utils/` - 工具函数
- `constants/` - 常量定义

### 国际化
项目支持多语言，语言文件位于`src/i18n/locales/`目录下。添加新语言需要：
1. 在`locales/`目录下创建新的语言文件
2. 在`i18n/index.js`中注册新语言
3. 实现所有必要的翻译键值对

### 样式规范
- 使用CSS3和现代布局技术
- 响应式设计，支持移动端
- 使用CSS变量管理主题色彩
- 组件样式使用scoped作用域

## API接口

项目使用RESTful API与后端通信，主要接口包括：

### 认证相关
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/2fa/verify` - 2FA验证
- `POST /api/auth/forgot-password` - 忘记密码

### 用户相关
- `GET /api/user/profile` - 获取用户信息
- `PUT /api/user/profile` - 更新用户信息
- `POST /api/user/kyc` - 提交KYC信息

### 交易相关
- `GET /api/transactions` - 获取交易记录
- `POST /api/transactions/exchange` - 执行兑换交易

## 安全考虑

### 前端安全
- 输入验证和清理
- XSS防护
- CSRF令牌验证
- 敏感信息不在前端存储

### 区块链安全
- 智能合约权限控制
- 价格预言机验证
- 交易金额限制
- KYC合规检查

## 部署说明

### 开发环境部署
1. 配置开发环境变量
2. 启动后端API服务
3. 运行`npm run dev`
4. 访问`http://localhost:3000`

### 生产环境部署
1. 配置生产环境变量
2. 运行`npm run build`
3. 将`dist/`目录部署到Web服务器
4. 配置HTTPS和域名

## 故障排除

### 常见问题
1. **钱包连接失败** - 检查网络配置和钱包插件
2. **交易失败** - 检查Gas费用和网络状态
3. **价格获取失败** - 检查Chainlink预言机状态
4. **API请求失败** - 检查后端服务状态和网络连接

### 调试模式
开发环境下可以启用调试模式：
```bash
VITE_APP_DEBUG=true npm run dev
```

## 贡献指南

1. Fork项目仓库
2. 创建功能分支
3. 提交代码更改
4. 创建Pull Request
5. 等待代码审查

## 许可证

本项目采用私有许可证，仅供内部使用。

## 联系方式

如有问题或建议，请联系开发团队。

---

**注意**: 这是一个测试网络项目，请勿在生产环境中使用真实资金进行交易。