# SnapHighlight Backend 1.0

SnapHighlight 后端服务 - 模块化单体架构

## 技术栈

- **框架**: NestJS + TypeScript
- **数据库**: PostgreSQL + Prisma ORM
- **缓存/队列**: Redis + BullMQ
- **对象存储**: 阿里云 OSS
- **认证**: JWT + Refresh Token
- **API 文档**: Swagger

## 项目结构

```
backend/
├── src/
│   ├── config/           # 配置模块
│   ├── common/           # 公共组件
│   │   ├── decorators/   # 装饰器
│   │   ├── filters/      # 异常过滤器
│   │   ├── guards/       # 守卫
│   │   ├── interceptors/ # 拦截器
│   │   └── pipes/        # 管道
│   ├── infra/            # 基础设施
│   │   ├── prisma/       # Prisma 服务
│   │   ├── redis/        # Redis 服务
│   │   ├── queue/        # 队列服务
│   │   └── storage/      # 存储服务
│   └── modules/          # 业务模块
│       ├── auth/         # 认证模块
│       ├── user/         # 用户模块
│       ├── session/      # 会话模块
│       ├── capture/      # Capture 模块
│       ├── mark/         # 标记模块
│       ├── asset/        # 资源模块
│       └── sync/         # 同步模块
├── prisma/
│   └── schema.prisma     # 数据库 schema
├── docs/                 # 文档
└── test/                 # 测试
```

## 快速开始

### 1. 环境准备

```bash
# 复制环境变量
cp .env.example .env

# 启动数据库和 Redis (Docker)
docker-compose up -d
```

### 2. 安装依赖

```bash
npm install
```

### 3. 初始化数据库

```bash
# 生成 Prisma Client
npm run prisma:generate

# 同步数据库结构
npm run prisma:push

# 或者使用迁移 (生产环境推荐)
npm run prisma:migrate
```

### 4. 启动开发服务器

```bash
npm run start:dev
```

服务启动后:
- API 地址: http://localhost:3000/api/v1
- Swagger 文档: http://localhost:3000/docs

## API 接口

### 认证 (Auth)
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /auth/email/register | 邮箱注册 |
| POST | /auth/email/login | 邮箱登录 |
| POST | /auth/refresh | 刷新 Token |
| POST | /auth/logout | 退出登录 |
| GET | /auth/me | 获取当前用户 |

### 会话 (Sessions)
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /sessions | 查询会话列表 |
| GET | /sessions/:id | 查询会话详情 |
| POST | /sessions | 创建会话 |
| PATCH | /sessions/:id | 更新会话 |
| DELETE | /sessions/:id | 删除会话 |

### Capture
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /captures | 查询 Capture 列表 |
| GET | /captures/:id | 查询单个 Capture |
| POST | /captures | 创建 Capture |
| PATCH | /captures/:id | 更新 Capture |
| DELETE | /captures/:id | 删除 Capture |

### 标记 (Marks)
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /captures/:captureId/mark | 获取标记 |
| POST | /captures/:captureId/mark | 保存标记 |

### 资源 (Assets)
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /assets/upload-policy | 获取上传签名 |
| POST | /assets/complete | 确认上传完成 |
| GET | /assets/:id | 获取资源详情 |

### 同步 (Sync)
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /sync/push | 推送本地变更 |
| POST | /sync/pull | 拉取服务端变更 |

## 环境变量

| 变量 | 描述 | 示例 |
|------|------|------|
| NODE_ENV | 环境 | development |
| PORT | 服务端口 | 3000 |
| DATABASE_URL | PostgreSQL 连接串 | postgresql://... |
| REDIS_HOST | Redis 主机 | 127.0.0.1 |
| REDIS_PORT | Redis 端口 | 6379 |
| JWT_ACCESS_SECRET | Access Token 密钥 | xxx |
| JWT_REFRESH_SECRET | Refresh Token 密钥 | xxx |
| OSS_* | 阿里云 OSS 配置 | - |

## 开发顺序 (1.0 MVP)

### P0 - 必须
- [x] Prisma Schema
- [x] AuthModule (注册/登录/Token)
- [x] SessionModule (会话 CRUD)
- [x] CaptureModule (Capture CRUD)
- [x] MarkModule (标记保存)
- [x] AssetModule (上传签名)
- [x] SyncModule (基础同步)

### P1 - 重要
- [ ] Apple 登录
- [ ] Redis 缓存优化
- [ ] BullMQ 任务队列
- [ ] 失败重试机制

### P2 - 扩展
- [ ] OCR 文字识别
- [ ] AI 轻整理
- [ ] 分享导入

## 常见问题

### 数据库连接失败
确保 PostgreSQL 已启动并配置正确的 DATABASE_URL

### Redis 连接失败
确保 Redis 已启动，或检查 REDIS_HOST/REDIS_PORT 配置

### OSS 上传失败
1. 检查 OSS 配置是否正确
2. 确保已配置 OSS CORS 规则
3. 验证 Access Key 权限

## License

MIT
