# 资产清单 (Assets Inventory)

本文档列出了项目中所有关键资产及其用途。

## 1. 源文件 (Source Files)

这些文件由 **Live2D Cubism Editor** 管理，不直接用于 Web 浏览。

- **`hiyori_free_t08.cmo3`**: Live2D 模型源文件。包含网格、变形器、参数定义和材质。
- **`hiyori_free_t03.can3`**: Live2D 动画源文件（Scene）。包含时间轴、关键帧和动画逻辑。

## 2. 运行时资产 (Runtime Assets)

位于 `/runtime` 目录，由查看器加载。

### 核心配置文件
- **`hiyori_free_t08.model3.json`**: **查看器入口文件**。索引了模型的所有子资源（贴图、动作、物理等）。
- **`hiyori_free_t08.cdi3.json`**: 辅助显示文件，包含参数的易读名称。

### 二进制与仿真
- **`hiyori_free_t08.moc3`**: 导出的二进制模型数据，包含计算好的顶点信息。
- **`hiyori_free_t08.physics3.json`**: 物理模拟配置（如头发、衣服的摇摆）。

### 贴图数据
- **`hiyori_free_t08.2048/texture_00.png`**: 模型图集 (Texture Atlas)，2048x2048 分辨率。

### 动作数据 (`/runtime/motion`)
详细的动作表现与映射关系，请参阅 **[docs/MOTIONS.md](file:///Users/zhou1/Projects/hiyori_free_zh/docs/MOTIONS.md)**。

| 文件名 | 对应动作 | 说明 |
| :--- | :--- | :--- |
| `hiyori_m01.motion3.json` | 默认闲置 | Idle 状态循环播放 |
| `hiyori_m02 - m08` | 交互动作 | 包括 TapBody、开心、惊讶等多种表情 |

## 3. 已生成媒体 (Generated Output)

位于 `/output` 目录。

- **`imagegen/hiyori_fullbody_transparent_clean_v2_cropped_hd2x.png`**: 
  - 描述: 高清透明背景的角色全身立绘。
  - 用途: 外部宣传、静态 UI 占位符。

## 4. 资产维护建议

- **导出设置**: 若修改了 `.cmo3`，请选择 "Export for Runtime" (Moc3 导出) 并覆盖到 `/runtime` 目录。
- **贴图优化**: 如需移动端优化，可在导出时将贴图限制为 1024x1024。

---
*Created by Antigravity AI Assistant*
