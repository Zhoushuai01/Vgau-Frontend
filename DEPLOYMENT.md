# VeriGold 项目部署指南

## 环境配置

### 开发环境
- **域名**: localhost:3000
- **API代理**: 代理到 http://192.168.1.100:8080
- **端口**: 3000

### 生产环境
- **域名**: verigold.ai
- **API地址**: https://verigold.ai/api
- **端口**: 80/443 (标准HTTP/HTTPS端口)

## 启动命令

### 开发环境
```bash
# 启动开发服务器
npm run dev

# 或者明确指定开发模式
npm run dev -- --mode development
```

### 生产环境
```bash
# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 开发模式但使用生产配置（用于测试）
npm run dev:prod
```

## 环境变量配置

### 开发环境 (env.development)
```
NODE_ENV=development
VITE_APP_ENV=development
VITE_APP_TITLE=VeriGold - 开发环境
VITE_API_BASE_URL=/api
VITE_API_TARGET=http://192.168.1.100:8080
VITE_APP_DOMAIN=localhost:3000
```

### 生产环境 (env.production)
```
NODE_ENV=production
VITE_APP_ENV=production
VITE_APP_TITLE=VeriGold
VITE_API_BASE_URL=https://verigold.ai/api
VITE_APP_DOMAIN=verigold.ai
```

## 部署步骤

### 1. 构建生产版本
```bash
npm run build
```

### 2. 部署到服务器
将 `dist/` 目录中的所有文件上传到你的Web服务器根目录。

### 3. 服务器配置
确保服务器配置了正确的域名解析和SSL证书。

### 4. API服务配置
确保生产环境的API服务运行在 `https://verigold.ai/api`

## 注意事项

1. **环境切换**: 开发环境使用代理，生产环境直接访问API
2. **域名配置**: 生产环境使用 `verigold.ai` 域名
3. **SSL证书**: 生产环境需要配置HTTPS
4. **CORS配置**: 确保API服务器允许来自 `verigold.ai` 的跨域请求

## 故障排除

### 开发环境问题
- 检查代理配置是否正确
- 确认后端服务是否运行在 `192.168.1.100:8080`

### 生产环境问题
- 检查域名解析是否正确
- 确认SSL证书是否有效
- 验证API服务是否可访问 