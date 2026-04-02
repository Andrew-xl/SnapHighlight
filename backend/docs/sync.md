# 同步设计文档

## 同步策略

### 1.0 简单增量同步

不做复杂 CRDT，采用 Last Write Wins 策略。

### 核心原则

1. **客户端本地优先**: 所有操作先在本地完成
2. **联网后同步**: 定期 push 本地变更到服务端
3. **按时间拉取**: 客户端记录 lastPulledAt，服务端返回此时间后的增量
4. **冲突处理**: 使用 updatedAt 字段，Last Write Wins

## 同步时机

### 客户端 push 时机
- 登录成功后
- 网络恢复后
- App 冷启动后
- 本地操作累积一定数量后

### 客户端 pull 时机
- 每次 push 完成后
- App 进入前台时
- 用户主动刷新时

## 数据流

### Push 流程
```
客户端 → POST /sync/push → 服务端处理 → 更新数据库 → 返回成功
```

### Pull 流程
```
客户端 → POST /sync/pull → 服务端查询增量 → 返回变更列表
```

## 对象 Key 设计

```
snaphighlight/{userId}/{yyyyMMdd}/{assetType}/{timestamp}_{random}.{ext}

示例:
snaphighlight/u_abc123/20260326/original/1711430000000_abcd.jpg
snaphighlight/u_abc123/20260326/marked/1711430000001_efgh.png
```

## SyncCursor 表

用于记录用户的同步状态:
- `lastPushedAt`: 上次推送时间
- `lastPulledAt`: 上次拉取时间
- 服务端可据此快速查询增量数据
