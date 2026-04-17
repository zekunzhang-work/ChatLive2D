# 技术架构设计 (Architecture)

本文档说明了 `hiyori_free_zh` 查看器的技术实现细节和资产流程。

## 1. 核心渲染流程

查看器使用 **PixiJS v5** 作为绘制引擎，并通过 `pixi-live2d-display` 插件桥接 Live2D Cubism SDK。

### 初始化逻辑 (`viewer/index.html`)

1. **库加载**: 
   - `pixi.js`: 加载 WebGL 渲染环境。
   - `live2dcubismcore`: Live2D 专有运算库。
   - `cubism4.min.js`: 用于解析和显示 Live2D 模型的插件。
2. **应用初始化**:
   - 注册 `PIXI.Ticker` 到 `Live2DModel` 以驱动动画更新。
   - 创建 `PIXI.Application` 并绑定到 HTML5 Canvas。
3. **模型加载**:
   - `Live2DModel.from('runtime/hiyori_free_t08.model3.json')`: 这是一个异步过程，会自动根据配置文件加载 `.moc3`、贴图和动作文件。

## 2. 交互系统

### 视线追踪 (Eye Tracking)
模型默认支持跟随鼠标。在 PixiJS 中，模型会捕获舞台的交互事件并自动更新 Live2D 参数。

### 命中检测 (Hit Detection)
模型文件中定义了“命中区域”（Hit Areas），例如 `Body`。
```javascript
model.on('hit', (hitAreas) => {
    if (hitAreas.includes('Body')) {
        model.motion('TapBody'); // 触发点击身体的动作
    }
});
```

## 3. 资产工作流

Live2D 的资产生命周期如下：

1. **创作阶段**: 使用 Live2D Cubism Editor 编辑 `hiyori_free_t08.cmo3`。
2. **动画阶段**: 使用 Cubism Animator 制作 `hiyori_free_t03.can3`。
3. **导出阶段**: 导出为 **Runtime (嵌入式)** 格式，生成 `runtime/` 文件夹中的内容。
   - 这是查看器真正读取的格式，它是二进制优化的。
4. **运行阶段**: 查看器读取 `model3.json` 索引文件，按需加载资源。

## 4. 关键参数映射

| 参数 ID | 描述 | 用途 |
| :--- | :--- | :--- |
| `ParamAngleX/Y/Z` | 头部旋转 | 通过鼠标位置自动计算 |
| `ParamEyeBallX/Y` | 视点移动 | 视线追踪 |
| `TapBody` | 身体点击动作 | 触发特定 Motion |

---
*Created by Antigravity AI Assistant*
