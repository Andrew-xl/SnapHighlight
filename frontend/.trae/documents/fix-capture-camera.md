# Capture 页面“假页面”原因分析与修复计划

## 1. 问题分析
您提到的拍照页面（Capture 页面）是个“假页面”，主要有两个原因：

### 原因 A: 模拟器无法使用真机相机
当前项目使用的是 `expo-camera` 库提供的 `CameraView` 组件：
```tsx
<CameraView
  ref={cameraRef}
  style={styles.camera}
  facing="back"
/>
```
在 iOS 模拟器中，苹果官方不支持直接调用 Mac 的物理摄像头。因此，当 `expo-camera` 在 iOS 模拟器上运行时，它通常只会渲染一个黑屏或者占位图，无法显示真实的相机预览。这会让页面看起来像是“假的”。

### 原因 B: 拍摄后的 Mock 行为
目前的拍照逻辑（`takePicture` 函数）中，虽然尝试调用了 `cameraRef.current.takePictureAsync()`，但由于整个应用目前处于 MVP（最小可行性产品）阶段，它高度依赖于 `MOCK_CAPTURES` 和 `MOCK_ASSETS`（在 `src/constants/mockData.ts` 中）。
在 `createCaptureFromAsset` 中，如果使用的是模拟数据，它并不会将您“拍摄”的内容真实落盘并传递给后续页面，而是强行回退到了展示第一张静态的 Mock 图片（`MOCK_CAPTURES[0]`）。

---

## 2. 修复计划

为了让开发过程顺畅，并让相机功能（至少相册功能）能够真实串联起来，我们将执行以下步骤：

### 步骤一：为模拟器添加友好的“Fallback”支持
既然模拟器无法预览相机，我们将添加一个占位界面，当检测到设备是模拟器时，提示用户“模拟器不支持相机，请使用相册或真机测试”。

### 步骤二：修复真实数据的传递 (取消强制 Mock)
目前 `mark/[captureId].tsx` 页面在接收到上个页面的 `captureId` 时，如果找不到就会强制展示 `MOCK_CAPTURES[0]`，并且没有真实读取设备相册选中的本地 `uri`：
1. 我们需要修改 `src/services/session.ts` 中的 `createCaptureFromAsset`，使其返回包含真实 `uri` 的新对象。
2. 我们需要修改 `mark/[captureId].tsx`，让它能够展示刚才在相册中选中的真实图片，而不是一直显示 mock 数据。

### 步骤三：验证相册导入功能
由于模拟器无法拍照，我们将确保“相册导入（Album）”按钮能够真实打开模拟器的图库，选择照片后，能够带着这张真实照片进入 `Mark`（标记）页面进行涂鸦。

---

**确认：**
请您批准此计划。批准后，我将优化相机组件以适配模拟器环境，并打通“相册导入 -> 真实图片展示”的完整数据流，摘掉“假页面”的帽子。