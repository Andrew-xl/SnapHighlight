# SnapHighlight 国际化 (i18n) 实施计划

## 1. 目标与范围
- **目标**：为项目引入国际化支持，默认支持英文 (en) 和中文 (zh)。
- **范围**：所有硬编码的文案，包括页面组件、通用组件、路由相关的提示、验证信息等。

## 2. 技术选型
在 React Native / Expo 项目中，最成熟的国际化方案是 `i18next` 配合 `react-i18next`。
同时，我们需要 `expo-localization` 来获取系统当前的语言设置，以实现默认语言的自动匹配。

## 3. 实施步骤

### 步骤一：安装依赖
我们将安装国际化所需的核心依赖：
```bash
npx expo install expo-localization
npm install i18next react-i18next
```

### 步骤二：目录结构调整与配置
在 `src/` 目录下创建 `i18n/` 文件夹来集中管理多语言：
```
src/
└── i18n/
    ├── index.ts          # i18next 的初始化和配置
    └── locales/
        ├── en.ts         # 英文文案
        └── zh.ts         # 中文文案
```

### 步骤三：初始化 `i18n`
在 `src/i18n/index.ts` 中配置 `i18next`：
- 使用 `expo-localization` 获取设备的系统语言 (`Localization.getLocales()[0].languageTag`)。
- 加载 `en` 和 `zh` 资源。
- 设定回退语言（fallback language）为英文。

### 步骤四：在根入口引入
在 `app/_layout.tsx` 中引入 `src/i18n/index.ts`，确保应用启动时加载多语言配置。

### 步骤五：替换页面硬编码文本（分阶段进行）
使用 `react-i18next` 提供的 `useTranslation` hook，将应用中的硬编码字符串替换为变量。
主要涉及以下模块（将作为执行时的 Todo 列表）：
1. **认证流程 (Auth)**：Welcome 页面, Email Login, Email Register 页面。
2. **主流程 (App)**：Timeline, Capture, Session 页面等。
3. **通用组件 (Common)**：Button, FAB 等内部的文字（如果有）。

### 步骤六：语言切换功能（可选，推荐）
在设置页或开发调试页提供一个切换语言的按钮，调用 `i18n.changeLanguage('zh')` 或 `i18n.changeLanguage('en')`，实现应用内热切换。

---
**确认：** 
请您查看此国际化实施计划。如果您批准，我将开始执行第一步，安装相关依赖并为您搭建好 `src/i18n` 目录结构和中英双语的配置基础。