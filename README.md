# VeriGold - Vue3 项目

## 项目简介

VeriGold 是一个基于 Vue3 和 Vite 构建的现代化 Web 应用程序，提供用户认证、账户管理和交易功能。

## 技术栈

- **前端框架**: Vue 3.3.4
- **构建工具**: Vite 4.4.5
- **路由管理**: Vue Router 4.5.1
- **样式**: 自定义 CSS + 响应式设计
- **开发语言**: JavaScript/HTML/CSS

## 功能特性

- 🔐 用户认证系统（登录/注册/密码重置）
- 👤 账户设置管理
- 📱 响应式设计，支持移动端
- 🎨 现代化 UI 设计
- 📍 滚动位置记忆功能
- 🌐 多语言支持

## 项目结构

```
VeriGold/
├── public/                 # 静态资源
│   └── vite.svg           # 项目图标
├── src/                    # 源代码
│   ├── assets/            # 资源文件
│   │   ├── dashboard/     # 仪表板相关图片
│   │   ├── home/          # 首页相关图片
│   │   └── images/        # 通用图片资源
│   ├── components/        # Vue 组件
│   │   ├── BottomNavbar.vue
│   │   ├── Dashboard.vue
│   │   ├── Home.vue
│   │   └── TopNavbar.vue
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── utils/             # 工具函数
│   │   └── scrollMemory.js
│   ├── views/             # 页面组件
│   │   ├── AccountSettings.vue
│   │   ├── ForgotPassword.vue
│   │   ├── Login.vue
│   │   ├── register.vue
│   │   └── SetPassword.vue
│   ├── App.vue            # 根组件
│   ├── main.js            # 应用入口
│   └── style.css          # 全局样式
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── vite.config.js         # Vite 配置
└── README.md              # 项目说明
```

## 快速开始

### 环境要求

- Node.js 16.0 或更高版本
- npm 7.0 或更高版本

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 主要页面

### 1. 首页 (Home)
- 项目介绍和主要功能展示
- 响应式设计，支持多种设备

### 2. 登录页面 (Login)
- 用户登录表单
- 表单验证和错误处理

### 3. 注册页面 (Register)
- 新用户注册
- 邮箱验证功能

### 4. 仪表板 (Dashboard)
- 用户交易界面
- 数据展示和管理

### 5. 账户设置 (AccountSettings)
- 个人信息管理
- 安全设置
- 通知偏好配置

## 组件说明

### TopNavbar
顶部导航栏组件，包含主要导航链接和用户菜单。

### BottomNavbar
底部导航栏组件，提供移动端友好的导航体验。

### 滚动记忆功能
使用 `useScrollMemory` 组合式函数实现页面滚动位置记忆，提升用户体验。

## 样式系统

项目使用自定义 CSS 样式，包含：

- 响应式网格系统
- 现代化表单样式
- 一致的按钮设计
- 深色主题配色方案

## 开发指南

### 添加新页面

1. 在 `src/views/` 目录下创建新的 Vue 组件
2. 在 `src/router/index.js` 中添加路由配置
3. 更新导航组件以包含新页面链接

### 添加新组件

1. 在 `src/components/` 目录下创建组件
2. 在需要使用的页面中导入并使用

### 样式规范

- 使用 BEM 命名约定
- 优先使用 CSS 变量定义颜色和尺寸
- 确保所有组件都是响应式的

## 部署

### 构建

```bash
npm run build
```

### 部署到静态服务器

将 `dist` 目录中的文件部署到任何静态文件服务器。

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 项目 Issues: [GitHub Issues](https://github.com/your-username/VeriGold/issues)
- 邮箱: your-email@example.com

---

**注意**: 这是一个示例项目，请根据实际需求进行修改和配置。 