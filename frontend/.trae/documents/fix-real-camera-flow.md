# 为什么现在的代码使用真机扫码也还是“假”的？

您的问题非常关键。答案是：**即使您现在使用真机扫码打开了相机，拍完照之后，它仍然会显示一张假照片。**

## 根本原因分析

虽然 `expo-camera` 在真机上能成功调用摄像头并返回真实的图片路径（`uri`），但是当前项目的**数据传递和展示层被硬编码为了 Mock 数据**。具体体现在以下几个环节：

### 1. 拦截并覆盖真实路径的 `createCaptureFromAsset`
在 `src/components/capture/CaptureCamera.tsx` 中，拍摄或选择照片后，代码调用了：
```typescript
const { capture } = await createCaptureFromAsset(
  { uri: photo.uri, width: photo.width, height: photo.height },
  'camera'
);
```
但在 `src/services/session.ts`（或者底层的 Repository）中，这个真实的 `uri` 并没有被妥善保存和传递，而是被强行转换成了一个带 `mock` 标记的对象。

### 2. Mark 页面强制使用 Mock 数据
在 `app/(app)/mark/[captureId].tsx` 中，页面的初始化逻辑写死了去 `MOCK_CAPTURES` 里找数据：
```typescript
useEffect(() => {
  if (captureId) {
    // 试图在假数据列表里找刚才生成的 ID，显然找不到
    const found = MOCK_CAPTURES.find(c => c.id === captureId);
    if (found) setCapture(found);
    // 找不到就强制显示第一张假照片 mock1.jpg
    else setCapture(MOCK_CAPTURES[0]); 
  } else {
    setCapture(MOCK_CAPTURES[0]);
  }
}, [captureId, reset]);
```
并且在渲染图片时：
```typescript
<Image
  source={getMockAsset(capture.originalLocalPath)} // 强制从本地静态资源读取
/>
```

## 修复计划

要让您的真机能够真正完成“拍照 -> 真实展示并涂鸦”的流程，我们需要打通真实数据的流转，移除这里的强制 Mock 逻辑。

### 步骤一：利用全局状态 (Zustand) 传递真实图片
由于目前没有接本地 SQLite 数据库，跨页面传递大图片 `uri` 最好的方式是使用项目中已有的 `useCaptureStore`。
1. 修改 `CaptureCamera.tsx`：拍照/相册选图后，将包含真实 `uri` 的数据存入 Zustand (`setCurrentCapture`)。

### 步骤二：改造 Mark 页面
1. 修改 `mark/[captureId].tsx`：首先尝试从 Zustand Store 读取 `currentCapture`。
2. 如果 `currentCapture.originalLocalPath` 是以 `file://` 开头的真实路径，就使用 `{ uri: capture.originalLocalPath }` 渲染真实的 `<Image />`。
3. 只有当没有真实数据时，才回退到现有的 Mock 逻辑（保证首页点进来的预览不坏）。

---
**确认：**
只要完成上述两步，您用手机扫码拍照后，就能立刻看到自己刚刚拍下的真实照片，并能在上面画画了。请您批准这个修复计划，我将立即为您执行！