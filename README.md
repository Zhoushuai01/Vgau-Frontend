# VeriGold Frontend

[![Vue.js](https://img.shields.io/badge/Vue.js-3.3.4-4FC08D?style=flat-square&logo=vue.js)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.5.14-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Web3](https://img.shields.io/badge/Web3-4.4.0-F16822?style=flat-square&logo=web3.js)](https://web3js.readthedocs.io/)
[![Chainlink](https://img.shields.io/badge/Chainlink-1.4.0-375DBF?style=flat-square&logo=chainlink)](https://chain.link/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

VeriGold 是一个基于区块链的黄金资产数字化平台前端应用，使用 Vue 3 + Vite 构建，支持多语言、Web3 钱包集成和完整的用户认证系统。

## ✨ 功能特性

### 🔐 用户认证系统
- **用户注册/登录**：支持邮箱注册和登录
- **密码管理**：安全的密码修改功能，支持密码强度验证
- **忘记密码**：邮箱验证码重置密码
- **用户昵称**：支持用户昵称修改和管理
- **推荐人系统**：邀请码绑定功能
- **2FA认证**：TOTP 双因素认证支持

### 🌐 多语言支持
- **5种语言**：中文繁体、英文、阿拉伯语、法语、葡萄牙语
- **RTL支持**：阿拉伯语右到左布局
- **动态切换**：实时语言切换，无需刷新页面
- **智能检测**：自动检测浏览器语言设置

### 🔗 Web3 集成
- **钱包连接**：支持 MetaMask 等主流钱包
- **智能合约**：VGAU 代币和交易所合约集成
- **交易功能**：代币兑换和交易管理
- **网络支持**：BSC 测试网支持
- **价格预言机**：Chainlink 价格数据集成

### 🛡️ 安全功能
- **KYC验证**：身份验证系统
- **钱包绑定**：安全的钱包绑定机制
- **会话管理**：安全的用户会话管理
- **数据加密**：敏感数据加密存储

### 📱 响应式设计
- **移动端优化**：完全响应式设计
- **现代UI**：美观的用户界面
- **动画效果**：流畅的交互动画
- **无障碍支持**：良好的可访问性

## 🚀 快速开始

### 环境要求

- **Node.js**: >= 16.0.0
- **npm**: >= 8.0.0 或 **yarn**: >= 1.22.0
- **MetaMask**: 浏览器钱包扩展

### 安装依赖

```bash
# 克隆项目
git clone https://github.com/verigold/frontend.git
cd frontend

# 安装依赖
npm install

# 或使用 yarn
yarn install
```

### 环境配置

复制环境配置文件：

```bash
# 开发环境
cp env.development .env.development

# 生产环境
cp env.production .env.production
```

配置环境变量：

```bash
# .env.development
NODE_ENV=development
VITE_APP_ENV=development
VITE_APP_TITLE=VeriGold - 开发环境
VITE_API_BASE_URL=/
VITE_API_TARGET=http://192.168.1.100:8080
VITE_APP_DOMAIN=localhost:3000
VITE_APP_DEBUG=true

# .env.production
NODE_ENV=production
VITE_APP_ENV=production
VITE_APP_TITLE=VeriGold
VITE_API_BASE_URL=https://api.verigold.ai
VITE_API_TARGET=https://api.verigold.ai
VITE_APP_DOMAIN=verigold.ai
VITE_APP_DEBUG=false
```

### 开发服务器

```bash
# 开发模式
npm run dev

# 生产模式预览
npm run dev:prod
```

应用将在 `http://localhost:3000` 启动。

### 构建部署

```bash
# 开发环境构建
npm run build:dev

# 生产环境构建
npm run build

# 预览构建结果
npm run preview
```

## 📁 项目结构

```
src/
├── assets/                 # 静态资源
│   ├── dashboard/         # 仪表板相关图片
│   ├── home/             # 首页相关图片
│   └── images/           # 通用图片资源
├── components/            # Vue 组件
│   ├── BottomNavbar.vue  # 底部导航栏
│   ├── Dashboard.vue     # 仪表板组件
│   ├── Home.vue          # 首页组件
│   ├── LanguageSwitcher.vue # 语言切换器
│   ├── TopNavbar.vue     # 顶部导航栏
│   ├── TwoFactorAuthModal.vue # 2FA认证弹窗
│   └── WalletConnectModal.vue # 钱包连接弹窗
├── composables/          # Vue 组合式函数
│   └── useWeb3.js       # Web3 相关逻辑
├── config/               # 配置文件
│   └── env.js           # 环境配置
├── constants/            # 常量定义
│   ├── networks.js      # 网络配置
│   └── index.js         # 通用常量
├── contracts/            # 智能合约相关
│   ├── abi/             # 合约 ABI 文件
│   │   ├── AggregatorV3Interface.json
│   │   ├── VGAUExchange.json
│   │   └── VGAUToken.json
│   └── deployed_addresses.json # 部署地址
├── i18n/                # 国际化
│   ├── index.js         # i18n 配置
│   └── locales/         # 语言文件
│       ├── ar.js        # 阿拉伯语
│       ├── en.js        # 英语
│       ├── fr.js        # 法语
│       ├── pt.js        # 葡萄牙语
│       └── zh-TW.js     # 中文繁体
├── router/              # 路由配置
│   └── index.js         # 路由定义
├── services/            # API 服务
│   ├── authService.js   # 认证服务
│   ├── contractService.js # 合约服务
│   ├── kycService.js    # KYC 服务
│   ├── walletService.js # 钱包服务
│   └── web3Service.js   # Web3 服务
├── utils/               # 工具函数
│   ├── ApiClient.js     # API 客户端
│   ├── bigIntUtils.js   # 大数处理
│   ├── refreshHandler.js # 刷新处理
│   └── scrollMemory.js  # 滚动记忆
├── views/               # 页面组件
│   ├── AccountSettings.vue # 账户设置
│   ├── ForgotPassword.vue  # 忘记密码
│   ├── KYCVerification.vue # KYC 验证
│   ├── Login.vue        # 登录页面
│   ├── register.vue     # 注册页面
│   └── Dashboard.vue    # 仪表板
├── App.vue              # 根组件
├── main.js              # 入口文件
└── style.css            # 全局样式
```

## 🔧 技术栈

### 前端框架
- **Vue 3**: 渐进式 JavaScript 框架，使用 Composition API
- **Vite**: 下一代前端构建工具，快速热重载
- **Vue Router**: 官方路由管理器
- **Vue I18n**: 国际化插件

### Web3 集成
- **Web3.js 4.4.0**: 以太坊 JavaScript API
- **Chainlink 1.4.0**: 价格预言机集成
- **MetaMask**: 钱包连接支持

### 开发工具
- **Axios 1.11.0**: HTTP 客户端
- **Terser 5.43.1**: JavaScript 压缩器
- **Vite Plugin Vue**: Vue 单文件组件支持

## 🌍 多语言支持

项目支持 5 种语言，所有文本都通过 i18n 系统管理：

| 语言 | 代码 | 文件 | 支持状态 |
|------|------|------|----------|
| 中文繁体 | zh-TW | `src/i18n/locales/zh-TW.js` | ✅ 完整支持 |
| 英语 | en | `src/i18n/locales/en.js` | ✅ 完整支持 |
| 阿拉伯语 | ar | `src/i18n/locales/ar.js` | ✅ 完整支持 (RTL) |
| 法语 | fr | `src/i18n/locales/fr.js` | ✅ 完整支持 |
| 葡萄牙语 | pt | `src/i18n/locales/pt.js` | ✅ 完整支持 |

### 语言切换功能

- **自动检测**：根据浏览器语言设置自动选择
- **本地存储**：记住用户选择的语言
- **实时切换**：无需刷新页面即可切换语言
- **RTL支持**：阿拉伯语自动应用右到左布局

## 🔗 API 集成

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息
- `PUT /api/user/info` - 更新用户信息
- `POST /api/auth/forgot-password` - 忘记密码
- `POST /api/auth/reset-password` - 重置密码

### 钱包相关
- `POST /api/wallet/bind/start-2fa` - 启动钱包绑定2FA
- `POST /api/wallet/bind/challenge` - 获取签名挑战
- `POST /api/wallet/bind/confirm` - 确认钱包绑定
- `GET /api/wallet/list` - 获取钱包列表

### KYC 相关
- `GET /api/kyc/status` - 获取KYC状态
- `POST /api/kyc/submit` - 提交KYC信息
- `GET /api/kyc/requirements` - 获取KYC要求

### 其他功能
- `POST /api/invite/bind` - 绑定推荐人
- `POST /api/auth/2fa/totp/setup` - 设置TOTP
- `POST /api/auth/2fa/totp/verify` - 验证TOTP

## 🔗 智能合约集成

### 合约地址 (BSC 测试网)
- **VGAU Token**: `0x75579C9FB3A30e7c3CaBB5c74E4A6c0DB1e2054d`
- **VGAU Exchange**: `0xbEe820f5ACA3a90f21af24a6573F69E3D3232609`
- **VGAU Access Control**: `0x1b514B0eB5614E4D3d71c235aa733B23b21E0359`
- **VGAU User KYC Manager**: `0x4772F321A71e70060ceB5C1Ce924DAfA4Ad42B8E`
- **VGAU Platform Recharge**: `0xFb015C1e853a66a7713e7C750C2fc4451405601b`
- **BEP20 USDT**: `0xf6307065A593840680765889Fc16461bC7781231`

### 网络配置
- **网络**: BSC 测试网 (Chain ID: 97)
- **RPC URL**: `https://go.getblock.io/002ecef7d24140e6b6ab4bf8d5d33afa`
- **区块浏览器**: `https://testnet.bscscan.com`

## 🛠️ 开发指南

### 代码规范

- 使用 ESLint 进行代码检查
- 遵循 Vue 3 组合式 API 规范
- 组件命名使用 PascalCase
- 文件命名使用 camelCase
- 使用 TypeScript 风格的类型注释

### 组件开发

```vue
<template>
  <div class="component-name">
    <!-- 模板内容 -->
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// 响应式数据
const data = ref('')

// 计算属性
const computedValue = computed(() => {
  return data.value
})

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style scoped>
.component-name {
  /* 样式定义 */
}
</style>
```

### 状态管理

项目使用 Vue 3 的响应式系统进行状态管理，主要状态包括：

- **用户认证状态**: 登录状态、用户信息
- **钱包连接状态**: 钱包地址、网络信息
- **语言设置**: 当前语言、语言选项
- **表单数据**: 各页面的表单状态

### 错误处理

所有 API 调用都包含完整的错误处理：

```javascript
try {
  const response = await api.post('/api/endpoint', data)
  if (response.data.success) {
    // 成功处理
  } else {
    // 业务错误处理
  }
} catch (error) {
  if (error.response) {
    // 服务器错误
  } else if (error.request) {
    // 网络错误
  } else {
    // 其他错误
  }
}
```

### Web3 集成

```javascript
import { useWeb3 } from '../composables/useWeb3.js'

const { 
  isConnected, 
  account, 
  connectWallet, 
  disconnectWallet 
} = useWeb3()

// 连接钱包
await connectWallet()

// 检查连接状态
if (isConnected.value) {
  console.log('钱包已连接:', account.value)
}
```

## 🚀 部署指南

### 开发环境部署

```bash
# 构建开发版本
npm run build:dev

# 预览
npm run preview
```

### 生产环境部署

```bash
# 构建生产版本
npm run build

# 部署到服务器
# 将 dist 目录内容上传到 Web 服务器
```

### Docker 部署

```dockerfile
FROM node:16-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx 配置

```nginx
server {
    listen 80;
    server_name verigold.ai;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 📱 移动端支持

项目完全支持移动端设备：

- **响应式设计**: 适配各种屏幕尺寸
- **触摸优化**: 优化触摸交互体验
- **性能优化**: 移动端性能优化
- **PWA支持**: 可安装为移动应用

## 🔒 安全特性

- **HTTPS支持**: 生产环境强制HTTPS
- **CORS配置**: 跨域请求安全配置
- **XSS防护**: 防止跨站脚本攻击
- **CSRF保护**: 跨站请求伪造保护
- **数据加密**: 敏感数据加密存储

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

### 提交规范

使用约定式提交规范：

- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

### 开发流程

1. **创建Issue**: 描述要解决的问题或新功能
2. **创建分支**: 从main分支创建特性分支
3. **开发功能**: 实现功能并添加测试
4. **代码审查**: 提交PR并等待代码审查
5. **合并代码**: 审查通过后合并到主分支

## 📊 性能优化

- **代码分割**: 按需加载组件和路由
- **资源压缩**: 图片和代码压缩
- **缓存策略**: 静态资源缓存
- **懒加载**: 图片和组件懒加载
- **Tree Shaking**: 移除未使用的代码

## 🐛 故障排除

### 常见问题

1. **钱包连接失败**
   - 检查MetaMask是否已安装
   - 确认网络配置正确
   - 检查RPC URL是否可访问

2. **API请求失败**
   - 检查网络连接
   - 确认API服务器状态
   - 检查CORS配置

3. **构建失败**
   - 检查Node.js版本
   - 清除node_modules重新安装
   - 检查环境变量配置

### 调试模式

启用调试模式查看详细日志：

```bash
# 开发环境
VITE_APP_DEBUG=true npm run dev

# 生产环境
VITE_APP_DEBUG=true npm run build
```

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

- **项目主页**: [https://github.com/verigold/frontend](https://github.com/verigold/frontend)
- **问题反馈**: [Issues](https://github.com/verigold/frontend/issues)
- **邮箱**: support@verigold.ai
- **官网**: [https://verigold.ai](https://verigold.ai)

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和社区成员！

### 特别感谢

- Vue.js 团队提供的优秀框架
- Vite 团队提供的快速构建工具
- Web3.js 团队提供的区块链集成工具
- Chainlink 团队提供的价格预言机服务

---

**VeriGold Frontend** - 让黄金资产数字化变得简单而安全 🏆

> 本项目是 VeriGold 生态系统的一部分，致力于将传统黄金资产与区块链技术相结合，为用户提供安全、透明、高效的黄金投资体验。