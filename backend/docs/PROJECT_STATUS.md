# SnapHighlight 后端项目状态报告

> 生成时间: 2026-03-26  
> 版本: 1.0 MVP

---

## 📊 项目概览

| 项目 | 信息 |
|------|------|
| 项目名称 | SnapHighlight Backend |
| 技术栈 | NestJS + TypeScript + Prisma + PostgreSQL |
| 代码文件 | 68 个 TypeScript 文件 |
| 架构风格 | 模块化单体 (Modular Monolith) |

---

## ✅ 已完成功能

### 1. 项目基础设施
- [x] NestJS 项目结构搭建
- [x] TypeScript 配置
- [x] Prisma ORM 集成
- [x] Docker Compose (PostgreSQL + Redis)
- [x] 环境变量配置模板 (.env.example)
- [x] Swagger API 文档集成

### 2. 数据库设计 (Prisma Schema)
- [x] User 表 (用户)
- [x] RefreshToken 表 (Token管理)
- [x] Session 表 (会话聚合)
- [x] Capture 表 (单张图片记录)
- [x] MarkStroke 表 (标记轨迹)
- [x] Asset 表 (资源元数据)
- [x] SyncCursor 表 (同步游标)
- [x] 枚举定义 (LoginProvider, CaptureSourceType, AssetType, SyncStatus)

### 3. 基础设施层 (Infra)
- [x] PrismaService (数据库连接管理)
- [x] RedisService (缓存服务基础)
- [x] QueueService (BullMQ 队列封装)
- [x] StorageService (阿里云 OSS 封装)

### 4. 认证模块 (AuthModule)
- [x] 邮箱注册 (EmailRegisterDto)
- [x] 邮箱登录 (EmailLoginDto)
- [x] Token 刷新 (RefreshTokenDto)
- [x] 退出登录
- [x] 获取当前用户 (getCurrentUser)
- [x] JWT 策略 (JwtStrategy)
- [x] Refresh Token 数据库持久化
- [x] 密码 bcrypt 加密

### 5. 会话模块 (SessionModule)
- [x] 会话列表查询 (分页)
- [x] 会话详情查询
- [x] 创建会话
- [x] 更新会话 (标题)
- [x] 删除会话 (软删除)
- [x] 自动归组逻辑 (2小时间隔)

### 6. Capture 模块 (CaptureModule)
- [x] 创建 Capture
- [x] 查询 Capture 列表
- [x] 查询单个 Capture
- [x] 更新 Capture (绑定资源ID)
- [x] 删除 Capture (软删除)
- [x] 自动归组到 Session

### 7. 标记模块 (MarkModule)
- [x] 保存标记轨迹 (upsert)
- [x] 获取标记轨迹
- [x] 校验 Capture 归属

### 8. 资源模块 (AssetModule)
- [x] 生成 OSS 上传签名
- [x] 确认上传完成
- [x] 获取资源详情
- [x] ObjectKey 归属校验

### 9. 同步模块 (SyncModule)
- [x] Push 变更到服务端
- [x] Pull 服务端增量
- [x] 支持 session/capture/mark 同步
- [x] 软删除同步
- [x] SyncCursor 更新

### 10. 公共组件
- [x] HttpExceptionFilter (统一异常处理)
- [x] TransformInterceptor (统一响应格式)
- [x] JwtAuthGuard (JWT 认证守卫)
- [x] CurrentUser 装饰器

### 11. 文档
- [x] README.md (项目说明)
- [x] docs/api.md (API 接口文档)
- [x] docs/sync.md (同步设计文档)

---

## ❌ 欠缺/待完善功能

### 🔴 P0 - 必须完成 (MVP 发布前)

#### 1. Apple 登录
```
状态: 未实现
文件: src/modules/auth/
缺失:
  - dto/apple-login.dto.ts
  - strategies/apple.strategy.ts
  - auth.service.ts 中的 loginByApple() 方法
  - Apple Sign In 验证逻辑
备注: iOS 上架必须
```

#### 2. 用户模块 (UserModule)
```
状态: 空壳模块
缺失:
  - user.controller.ts
  - user.service.ts
  - DTO (更新昵称/头像)
建议接口:
  - PATCH /users/profile (更新个人资料)
  - GET /users/profile (获取个人资料)
```

#### 3. BullMQ 任务处理器
```
状态: 只有 QueueService，无 Processor
缺失:
  - src/jobs/processors/asset.processor.ts
  - src/jobs/processors/sync.processor.ts
待实现任务:
  - 缩略图生成
  - 上传完成后的后处理
  - 同步失败重试
```

#### 4. OSS CORS 配置
```
状态: StorageService 已封装，但未说明
缺失:
  - OSS Bucket CORS 配置文档
  - 前端直传配置说明
```

#### 5. 单元测试
```
状态: 无
缺失:
  - jest.config.js (已在 package.json 配置)
  - 测试覆盖率
建议: 每个 module 至少有一个 .spec.ts
```

#### 6. 登录限流保护
```
状态: 未实现
缺失:
  - Redis 限流逻辑
  - 登录失败次数限制
建议: 5分钟内连续失败5次，锁定15分钟
```

### 🟡 P1 - 重要 (正式版)

#### 7. Redis 配置完善
```
状态: RedisService 只有基础方法
缺失:
  - Redis 连接池配置
  - Redis 密码支持
  - Redis SSL/TLS (生产环境)
```

#### 8. 队列重试机制
```
状态: 已配置 BullMQ，队列名称定义
缺失:
  - Processor 实现
  - 失败告警
  - 死信队列处理
```

#### 9. Session 自动归组边界情况
```
状态: 基础逻辑已实现
待完善:
  - 归组时间窗口可配置
  - 跨天归组逻辑
  - 手动指定 Session 的场景
```

#### 10. Capture 列表查询优化
```
状态: 基础实现
待完善:
  - 按时间范围筛选
  - 按 Session 筛选
  - 按来源类型筛选
  - 分页 cursor 方式 (大列表优化)
```

#### 11. 错误码国际化
```
状态: 硬编码中文
待完善:
  - i18n 国际化支持
  - 错误码文档化
```

### 🟢 P2 - 增强 (后续版本)

#### 12. OCR 文字识别
```
状态: 架构预留
待实现:
  - OCR Module
  - 阿里云 OCR / 腾讯云 OCR 集成
  - Capture 处理队列
```

#### 13. AI 轻整理
```
状态: 架构预留
待实现:
  - AI Module
  - Session 摘要生成
  - 自动标签
```

#### 14. 分享导入
```
状态: 未规划
待实现:
  - ShareImportModule
  - 导入链接生成
  - 导入验证
```

#### 15. 部署脚本
```
状态: 无
缺失:
  - Dockerfile
  - Docker 镜像构建
  - CI/CD 配置
  - 部署文档
```

#### 16. 日志系统
```
状态: 使用 NestJS 内置 Logger
待完善:
  - 结构化日志 (Pino)
  - 日志文件输出
  - 日志聚合配置
```

---

## 📋 启动前检查清单

### 开发环境
```bash
# 1. 复制环境变量
cp .env.example .env

# 2. 填写必要配置
# - DATABASE_URL (PostgreSQL)
# - REDIS_HOST / REDIS_PORT
# - JWT_ACCESS_SECRET / JWT_REFRESH_SECRET
# - OSS_* 配置

# 3. 启动依赖服务
docker-compose up -d

# 4. 安装依赖
npm install

# 5. 生成 Prisma Client
npm run prisma:generate

# 6. 同步数据库
npm run prisma:push

# 7. 启动开发服务器
npm run start:dev
```

### 生产环境额外检查
- [ ] PostgreSQL SSL 配置
- [ ] Redis 密码和 SSL
- [ ] JWT 密钥强密码
- [ ] OSS 权限配置
- [ ] API 限流配置
- [ ] CORS 白名单配置
- [ ] 日志持久化
- [ ] 监控告警

---

## 🗺️ 开发顺序建议

### 第一阶段: MVP 完成 (当前)
```
1. ✅ 基础架构
2. ✅ Auth (邮箱登录)
3. ✅ Session 模块
4. ✅ Capture 模块
5. ✅ Mark 模块
6. ✅ Asset 模块
7. ✅ Sync 模块
8. ⬜ Apple 登录 (必须)
9. ⬜ User 模块完善
10. ⬜ 单元测试 (至少核心逻辑)
```

### 第二阶段: 正式发布
```
1. ⬜ BullMQ Processor 实现
2. ⬜ Redis 缓存优化
3. ⬜ 限流保护
4. ⬜ 分页优化
5. ⬜ Dockerfile
6. ⬜ 部署文档
```

### 第三阶段: 迭代功能
```
1. ⬜ OCR 集成
2. ⬜ AI 整理
3. ⬜ 分享导入
```

---

## 📁 目录结构 (当前)

```
backend/
├── src/
│   ├── main.ts                    # 入口
│   ├── app.module.ts              # 根模块
│   ├── config/                    # 配置模块
│   ├── common/                    # 公共组件
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── types/
│   ├── infra/                     # 基础设施
│   │   ├── prisma/
│   │   ├── redis/
│   │   ├── queue/
│   │   └── storage/
│   └── modules/                   # 业务模块
│       ├── auth/                  # ✅ 完成
│       ├── user/                  # ⚠️ 空壳
│       ├── session/               # ✅ 完成
│       ├── capture/               # ✅ 完成
│       ├── mark/                  # ✅ 完成
│       ├── asset/                 # ✅ 完成
│       └── sync/                  # ✅ 完成
├── prisma/
│   └── schema.prisma              # ✅ 完成
├── docs/                          # ✅ 完成
├── test/                          # ⚠️ 空目录
├── docker-compose.yml             # ✅ 完成
├── package.json                   # ✅ 完成
└── README.md                      # ✅ 完成
```

---

## 🔧 配置文件说明

### .env 配置项 (必须填写的)
```
# 数据库
DATABASE_URL=postgresql://user:pass@host:5432/snaphighlight

# Redis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=your_password

# JWT (必须使用强密钥!)
JWT_ACCESS_SECRET=your_access_secret_min_32_chars
JWT_REFRESH_SECRET=your_refresh_secret_min_32_chars
JWT_ACCESS_EXPIRES=7d
JWT_REFRESH_EXPIRES=30d

# 阿里云 OSS
OSS_REGION=oss-cn-beijing
OSS_BUCKET=your-bucket
OSS_ACCESS_KEY_ID=your_key_id
OSS_ACCESS_KEY_SECRET=your_key_secret
OSS_ENDPOINT=https://oss-cn-beijing.aliyuncs.com
OSS_PUBLIC_BASE_URL=https://your-cdn-domain.com
```

---

## 📞 联系方式

如有疑问，请参考:
- Swagger 文档: http://localhost:3000/docs
- 项目 README: ./README.md
- API 文档: ./docs/api.md
- 同步设计: ./docs/sync.md

---

*本文档会随项目进度更新*
