# SnapHighlight — Frontend

React Native (Expo) 前端 MVP。

## 启动

```bash
npm install          # 已执行
npm start            # Expo 开发服务器
npm run ios          # iOS 模拟器
npm run android      # Android 模拟器
npm run web          # Web 预览
```

## 目录结构

```
frontend/
├── app/                    # Expo Router 页面
│   ├── (auth)/            # 登录注册
│   └── (app)/             # 主应用页面
├── src/
│   ├── components/        # UI 组件
│   ├── hooks/             # 自定义 Hooks
│   ├── store/             # Zustand 状态管理
│   ├── services/          # API / Media / Session
│   ├── db/                # SQLite schema（预留）
│   ├── types/             # TypeScript 类型
│   ├── theme/             # 设计系统 (Obsidian Lens)
│   ├── constants/         # 常量 + Mock 数据
│   └── utils/             # 工具函数
├── docs/                  # 开发文档
├── app.json
├── package.json
└── tsconfig.json
```

## 技术栈

React Native · Expo · TypeScript · Expo Router · Zustand · TanStack Query · expo-camera · expo-image-picker

## 已实现页面

Welcome · Email Login · Email Register · Capture · Mark · Timeline · Session · Gallery

## Mock 数据

图片位于 `src/assets/mock/`（mock1-8.jpg），用于 Timeline/Session/Gallery 演示。
原始图片保留在 `1.0mock可使用相机实拍或截图图片/`。
