# SnapHighlight

**中文 | [English](./README.md)**

> 拍下高光时刻，留住每一页感悟。

SnapHighlight 是一款专为阅读爱好者设计的移动应用，让你通过拍照或截图快速捕获书中的精华内容，并在图片上自由标注、归档成阅读会话，随时回顾与整理。

---

## 功能特性

- **快速捕获** — 使用相机拍摄或从相册导入书页、笔记、截图
- **自由标注** — 在图片上手写划线、圈注，标记重点内容
- **自动归组** — 按时间窗口将多张 Capture 自动归入同一阅读 Session
- **时间线视图** — 按时间轴浏览所有阅读会话与高光瞬间
- **画廊展示** — 全屏浏览 Session 内的图片，支持滑动切换
- **云端同步** — 增量同步本地变更与服务端数据，支持离线优先

---

## 项目结构

```
SnapHighlight/
├── frontend/          # React Native (Expo) 移动端
└── backend/           # NestJS RESTful API 服务
```

---

## 技术栈

### 前端 (`frontend/`)

| 技术 | 用途 |
|------|------|
| React Native + Expo | 跨平台移动应用框架 |
| TypeScript | 类型安全 |
| Expo Router | 文件系统路由 |
| Zustand | 轻量状态管理 |
| TanStack Query | 服务端状态 & 缓存 |
| expo-camera | 相机拍摄 |
| expo-image-picker | 相册选图 |

**设计语言**：Obsidian Lens —— 深色磨砂玻璃质感，金色点缀，极简无边框风格。

### 后端 (`backend/`)

| 技术 | 用途 |
|------|------|
| NestJS + TypeScript | 模块化单体后端框架 |
| PostgreSQL + Prisma | 关系型数据库 & ORM |
| Redis + BullMQ | 缓存 & 异步任务队列 |
| 阿里云 OSS | 图片资源对象存储 |
| JWT (Access + Refresh) | 身份认证 |
| Swagger | API 文档 |

---

## 快速开始

### 后端

```bash
cd backend

# 复制并配置环境变量
cp .env.example .env

# 启动 PostgreSQL + Redis
docker-compose up -d

# 安装依赖 & 初始化数据库
npm install
npm run prisma:generate
npm run prisma:push

# 启动开发服务器（默认端口 3000）
npm run start:dev
```

API 地址：`http://localhost:3000/api/v1`
Swagger 文档：`http://localhost:3000/docs`

### 前端

```bash
cd frontend

# 安装依赖
npm install

# 启动 Expo 开发服务器
npm start

# 运行到指定平台
npm run ios       # iOS 模拟器
npm run android   # Android 模拟器
npm run web       # Web 预览
```

---

## 已实现页面

| 页面 | 路由 | 功能 |
|------|------|------|
| Welcome | `/` | 引导页 & 登录入口 |
| Email Login | `/email-login` | 邮箱登录 |
| Email Register | `/email-register` | 邮箱注册 |
| Capture | `/capture` | 拍照 / 选图 |
| Mark | `/mark/:id` | 手写标注画布 |
| Timeline | `/timeline` | 阅读时间线 |
| Session | `/session/:id` | 会话详情 |
| Gallery | `/gallery/:id` | 图片全屏浏览 |

---

## API 模块概览

| 模块 | 路径前缀 | 说明 |
|------|----------|------|
| 认证 | `/auth` | 注册、登录、Token 刷新、退出 |
| 会话 | `/sessions` | Session CRUD（含自动归组） |
| Capture | `/captures` | 图片记录 CRUD |
| 标记 | `/captures/:id/mark` | 标注轨迹保存 & 查询 |
| 资源 | `/assets` | OSS 上传签名 & 资源确认 |
| 同步 | `/sync` | 增量 Push / Pull |

---

## 开发状态（1.0 MVP）

### 已完成

- [x] 用户认证（邮箱注册 / 登录）
- [x] Session 模块（含自动归组）
- [x] Capture 模块
- [x] Mark 标注模块
- [x] Asset 上传模块（阿里云 OSS）
- [x] 增量同步模块
- [x] 前端全部核心页面

### 待完成

- [ ] Apple 登录（iOS 上架必须）
- [ ] 用户资料模块
- [ ] BullMQ 任务处理器（缩略图、重试）
- [ ] 单元测试
- [ ] 登录限流保护
- [ ] Dockerfile & 部署脚本

### 规划中

- [ ] OCR 文字识别
- [ ] AI 轻整理（Session 摘要 & 自动标签）
- [ ] 分享导入

---

## 文档

| 文档 | 路径 |
|------|------|
| 后端 README | `backend/README.md` |
| 后端项目状态 | `backend/docs/PROJECT_STATUS.md` |
| API 接口文档 | `backend/docs/api.md` |
| 同步设计文档 | `backend/docs/sync.md` |
| 前端开发笔记 | `frontend/docs/frontend-dev-notes.md` |

---

## License

MIT
