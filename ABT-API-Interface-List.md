# ABT Platform API 接口详细清单

## 📊 接口总览

**总接口数量**: 131个  
**版本**: v0.0.1-SNAPSHOT  
**基础URL**: http://localhost:8080

---

## 🔐 用户认证管理 (8个接口)

### 公开接口
| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/auth/register` | POST | 用户注册 | 200/400 |
| `/api/auth/login` | POST | 用户登录 | 200/401/400 |
| `/api/auth/check-availability` | GET | 检查用户名/邮箱可用性 | 200/400 |

### 用户接口
| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/auth/2fa/verify` | POST | 2FA验证 | 200/400 |
| `/api/auth/2fa/email/send-code` | POST | 发送邮箱验证码 | 200 |
| `/api/auth/2fa/cancel` | POST | 取消2FA验证 | 200 |
| `/api/auth/session` | GET | 获取会话信息 | 200 |
| `/api/auth/me` | GET | 获取当前用户信息 | 200/401 |

---

## 💰 用户资金管理 (12个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/user-funds/balances` | GET | 获取用户余额 | 200/401 |
| `/api/user-funds/balances/{currency}` | GET | 获取指定货币余额 | 200/400/401 |
| `/api/user-funds/withdraw` | POST | 提交提现申请 | 200/400/401/409/429 |
| `/api/user-funds/withdraw/{operationId}` | GET | 获取提现状态 | 200 |
| `/api/user-funds/withdraw/{operationId}/2fa-status` | GET | 获取2FA执行状态 | 200 |
| `/api/user-funds/withdraw/execute/{operationId}` | POST | 执行提现操作 | 200 |
| `/api/user-funds/withdraw/info` | GET | 获取提现信息 | 200 |
| `/api/user-funds/withdraw/info/{currency}` | GET | 获取指定货币提现信息 | 200 |
| `/api/user-funds/operations` | GET | 获取操作记录 | 200 |
| `/api/user-funds/ledger` | GET | 获取资金流水 | 200 |

---

## 🔗 钱包管理 (10个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/wallet/list` | GET | 获取钱包列表 | 200 |
| `/api/wallet/list/chain/{chainId}` | GET | 获取指定链钱包 | 200 |
| `/api/wallet/count` | GET | 统计钱包数量 | 200 |
| `/api/wallet/check` | GET | 检查钱包是否已绑定 | 200 |
| `/api/wallet/chains` | GET | 获取支持的链类型 | 200 |
| `/api/wallet/bind` | POST | 绑定钱包(旧接口) | 200 |
| `/api/wallet/bind/challenge` | POST | 获取绑定挑战 | 200 |
| `/api/wallet/bind/confirm` | POST | 确认钱包绑定 | 200 |
| `/api/wallet/{walletId}/status` | PUT | 启用/禁用钱包 | 200 |
| `/api/wallet/{walletId}/remark` | PUT | 更新钱包备注 | 200 |
| `/api/wallet/{walletId}` | DELETE | 解绑钱包 | 200 |

---

## 📄 KYC认证 (8个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/kyc/status` | GET | 获取KYC状态 | 200 |
| `/api/kyc/auth-status` | GET | 获取KYC认证状态 | 200 |
| `/api/kyc/application` | POST | 提交KYC申请 | 200 |
| `/api/kyc/files/upload-config` | GET | 获取上传配置 | 200 |
| `/api/kyc/files/upload-credential` | POST | 获取上传凭证 | 200 |
| `/api/kyc/files/presigned-upload` | POST | 获取预签名URL | 200 |
| `/api/kyc/files/direct-upload` | POST | 直接上传文件 | 200 |
| `/api/kyc/files/session/{tempFileId}/preview` | GET | 预览临时文件 | 200 |
| `/api/kyc/files/session/{tempFileId}` | DELETE | 删除临时文件 | 200 |

---

## 🎯 积分管理 (8个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/points/my` | GET | 获取我的积分信息 | 200 |
| `/api/points/my/statistics` | GET | 获取积分统计 | 200 |
| `/api/points/my/records` | GET | 获取积分记录 | 200 |
| `/api/points/my/records/recent` | GET | 获取最近积分记录 | 200 |
| `/api/points/my/records/by-type` | GET | 按类型获取积分记录 | 200 |
| `/api/points/my/records/by-time` | GET | 按时间获取积分记录 | 200 |
| `/api/points/my/check-sufficient` | GET | 检查积分是否充足 | 200 |

---

## 👥 邀请管理 (6个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/invite/my-code` | GET | 获取我的邀请码 | 200 |
| `/api/invite/my-inviter` | GET | 获取我的邀请人 | 200 |
| `/api/invite/my-downline` | GET | 获取我的下线 | 200 |
| `/api/invite/bind` | POST | 绑定邀请人 | 200 |

---

## 📁 文件存储 (4个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/file-storage/upload/confirm` | POST | 确认上传完成 | 200/400/401/500 |

---

## 🔧 用户管理 (7个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/user/info` | PUT | 修改用户信息 | 200/400/401 |
| `/api/user/change-password` | POST | 更改密码 | 200/400/401 |
| `/api/user/totp/enable` | POST | 启用TOTP | 200/401 |
| `/api/user/totp/disable` | POST | 禁用TOTP | 200/401 |
| `/api/user/totp/confirm` | POST | 确认TOTP绑定 | 200/400/401 |
| `/api/user/backup-codes/regenerate` | POST | 重新生成备用代码 | 200/401 |
| `/api/user/2fa/options` | GET | 获取2FA选项 | 200/401 |

---

## 👨‍💼 管理员用户管理 (6个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/users` | GET | 用户列表查询 | 200/400/403 |
| `/api/admin/users/{userId}` | GET | 查看用户详细信息 | 200/404/403 |
| `/api/admin/users/info` | PUT | 修改用户信息 | 200/400/404/403 |
| `/api/admin/users/force-change-password` | POST | 强制修改用户密码 | 200/400/404/403 |
| `/api/admin/users/unbind-2fa` | POST | 强制解绑用户2FA认证 | 200/400/404/403 |

---

## 💼 管理员资金管理 (15个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/user-funds/balances/{userId}` | GET | 获取用户余额 | 200 |
| `/api/admin/user-funds/balances/{userId}/{currency}` | GET | 获取用户指定货币余额 | 200 |
| `/api/admin/user-funds/balances/{userId}/adjust` | POST | 调整用户余额 | 200 |
| `/api/admin/user-funds/balances/{userId}/freeze` | POST | 冻结/解冻用户余额 | 200 |
| `/api/admin/user-funds/balances/batch-adjust` | POST | 批量调整余额 | 200 |
| `/api/admin/user-funds/balances/batch-freeze` | POST | 批量冻结余额 | 200 |
| `/api/admin/user-funds/balances/batch-rebuild` | POST | 批量重建余额 | 200 |
| `/api/admin/user-funds/withdraw/pending` | GET | 获取待审核提现 | 200 |
| `/api/admin/user-funds/withdraw/{operationId}/review` | POST | 审核提现申请 | 200 |
| `/api/admin/user-funds/withdraw/audit-logs` | GET | 获取提现审核日志 | 200 |
| `/api/admin/user-funds/operations/{userId}` | GET | 获取用户操作记录 | 200 |
| `/api/admin/user-funds/ledger/{userId}` | GET | 获取用户资金流水 | 200 |
| `/api/admin/user-funds/statistics` | GET | 获取资金统计 | 200 |
| `/api/admin/user-funds/statistics/{currency}` | GET | 获取指定货币统计 | 200 |
| `/api/admin/user-funds/export/operations` | GET | 导出操作记录 | 200 |
| `/api/admin/user-funds/export/balances` | GET | 导出余额数据 | 200 |

---

## 📋 管理员KYC管理 (8个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/kyc/applications` | GET | 获取KYC申请列表 | 200 |
| `/api/admin/kyc/applications/{id}` | GET | 获取KYC申请详情 | 200 |
| `/api/admin/kyc/applications/{id}/review` | POST | 审核KYC申请 | 200 |
| `/api/admin/kyc/applications/{id}/revoke` | POST | 吊销KYC | 200 |
| `/api/admin/kyc/users/{userId}/applications` | GET | 获取用户KYC申请历史 | 200 |
| `/api/admin/kyc/statistics` | GET | 获取KYC统计信息 | 200 |

---

## 🔐 管理员钱包管理 (8个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/wallet/user/{userId}` | GET | 获取指定用户的钱包列表 | 200 |
| `/api/admin/wallet/user/{userId}/chain/{chainId}` | GET | 获取用户在指定链上的钱包 | 200 |
| `/api/admin/wallet/chain/{chainId}` | GET | 获取指定链上的所有钱包 | 200 |
| `/api/admin/wallet/address/{walletAddress}/chain/{chainId}` | GET | 根据地址查询钱包信息 | 200 |
| `/api/admin/wallet/statistics/user/{userId}` | GET | 获取用户钱包统计 | 200 |
| `/api/admin/wallet/statistics/chain/{chainId}` | GET | 获取链上钱包统计 | 200 |
| `/api/admin/wallet/{walletId}/status` | PUT | 管理员设置钱包状态 | 200 |

---

## 🎯 管理员积分管理 (10个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/points/users/{userId}` | GET | 获取指定用户的积分信息 | 200 |
| `/api/admin/points/users/{userId}` | DELETE | 删除用户积分数据 | 200 |
| `/api/admin/points/users/{userId}/records` | GET | 获取指定用户的积分记录 | 200 |
| `/api/admin/points/users/{userId}/adjust` | POST | 调整用户积分 | 200 |
| `/api/admin/points/users/{userId}/validate` | POST | 验证用户积分一致性 | 200 |
| `/api/admin/points/users/{userId}/repair` | POST | 修复用户积分一致性 | 200 |
| `/api/admin/points/users/by-range` | GET | 按积分范围查询用户 | 200 |
| `/api/admin/points/statistics` | GET | 获取积分统计信息 | 200 |
| `/api/admin/points/records` | GET | 查询积分记录 | 200 |
| `/api/admin/points/leaderboard/earned` | GET | 获取累计获得积分排行榜 | 200 |
| `/api/admin/points/leaderboard/current` | GET | 获取当前积分排行榜 | 200 |

---

## 👥 管理员邀请管理 (8个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/invite/upline` | GET | 查询指定用户的向上链 | 200 |
| `/api/admin/invite/inviter` | GET | 查询指定用户的邀请人 | 200 |
| `/api/admin/invite/downline` | GET | 查询指定用户的直推列表 | 200 |
| `/api/admin/invite/code` | GET | 查询指定用户的邀请码 | 200 |
| `/api/admin/invite/unbind` | POST | 解绑直推邀请人 | 200 |
| `/api/admin/invite/rebind` | POST | 重新绑定直推邀请人 | 200 |
| `/api/admin/invite/code/rotate` | POST | 更换用户邀请码 | 200 |

---

## 📁 文件存储管理 (6个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/file-storage/admin/strategies` | GET | 获取存储策略列表 | 200/403 |
| `/api/file-storage/admin/statistics` | GET | 获取存储统计信息 | 200/403 |
| `/api/file-storage/admin/sessions/{uploadToken}/expire` | POST | 强制过期上传会话 | 200/404/403 |
| `/api/file-storage/admin/cleanup/expired-sessions` | POST | 清理过期会话 | 200/403 |
| `/api/file-storage/admin/files/{fileId}` | DELETE | 强制删除文件 | 200/404/403 |

---

## 📊 请求日志管理 (4个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/request-logs` | GET | 获取请求日志 | 200 |
| `/api/admin/request-logs/{requestId}` | GET | 获取请求日志详情 | 200 |
| `/api/admin/request-logs/stats` | GET | 获取请求日志统计 | 200 |
| `/api/admin/request-logs/cleanup` | POST | 清理请求日志 | 200 |

---

## 🔧 系统监控 (9个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/admin/files/{fileId}` | GET | 获取文件 | 200 |
| `/api/admin/files/{fileId}/preview` | GET | 获取文件预览 | 200 |
| `/api/admin/user-funds/recharge-listener/status` | GET | 获取充值监听器状态 | 200 |
| `/api/admin/user-funds/recharge-listener/health` | GET | 获取充值监听器健康状态 | 200 |
| `/api/admin/user-funds/recharge-listener/config` | GET | 获取充值监听器配置 | 200 |
| `/api/admin/user-funds/recharge-listener/start` | POST | 启动充值监听器 | 200 |
| `/api/admin/user-funds/recharge-listener/stop` | POST | 停止充值监听器 | 200 |
| `/api/admin/user-funds/recharge-listener/restart` | POST | 重启充值监听器 | 200 |
| `/api/admin/user-funds/recharge-listener/config/event-listener` | PUT | 更新事件监听器配置 | 200 |

---

## 📈 Spring Boot Actuator (6个接口)

| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/actuator` | GET | Actuator根端点 | 200 |
| `/actuator/health` | GET | 健康检查 | 200 |
| `/actuator/info` | GET | 应用信息 | 200 |
| `/actuator/metrics` | GET | 指标列表 | 200 |
| `/actuator/metrics/{requiredMetricName}` | GET | 获取指定指标 | 200/404 |
| `/actuator/prometheus` | GET | Prometheus指标 | 200 |

---

## 🌍 其他功能 (5个接口)

### 公开接口
| 接口路径 | 方法 | 功能描述 | 状态码 |
|----------|------|----------|--------|
| `/api/nationality/codes` | GET | 获取所有国家代码列表 | 200 |
| `/api/nationality/common-codes` | GET | 获取常用国家代码列表 | 200 |
| `/api/nationality/normalize` | POST | 标准化国籍为国家代码 | 200 |
| `/api/public/health` | GET | 公共健康检查 | 200 |
| `/api/public/test/*` | GET | 测试接口 | 200 |

---

## 📊 接口统计汇总

### 按HTTP方法统计
- **GET**: 78个接口 (59.5%)
- **POST**: 42个接口 (32.1%)
- **PUT**: 8个接口 (6.1%)
- **DELETE**: 3个接口 (2.3%)

### 按权限级别统计
- **公开接口**: 12个接口 (9.2%)
- **用户接口**: 67个接口 (51.1%)
- **管理员接口**: 52个接口 (39.7%)

### 按功能模块统计
- **核心业务**: 用户认证、资金管理、钱包管理 (30个接口)
- **管理功能**: 管理员各类管理功能 (52个接口)
- **辅助功能**: 积分、邀请、KYC、文件存储 (49个接口)

### 按状态码分布
- **200**: 成功响应 (所有接口)
- **400**: 请求参数错误 (约30个接口)
- **401**: 未认证 (约40个接口)
- **403**: 权限不足 (约20个接口)
- **404**: 资源不存在 (约10个接口)
- **409**: 业务规则冲突 (约5个接口)
- **429**: 请求过于频繁 (约3个接口)
- **500**: 服务器内部错误 (约2个接口)

---

*此清单提供了ABT Platform所有131个API接口的详细信息，包括路径、方法、功能描述和状态码。* 