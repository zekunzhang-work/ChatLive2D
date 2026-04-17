# Live2D 桃濑日和 (Momose Hiyori) 查看器

这是一个基于 **PixiJS** 和 **Live2D Cubism SDK** 构建的模型展示项目。它展示了 Live2D 官方示例角色“桃濑日和”在 Web 端的高质量渲染与基础交互。

主页面 `viewer/index.html` 提供**底部数字人 Widget**：悬停出现圆泡菜单（打招呼 / 戳一戳 / 对话），对话模式由 **Google Gemini** 驱动（需在 `config.js` 中配置 API Key）。

## 🚀 快速启动

由于浏览器跨域策略（CORS），建议通过本地服务器运行项目。

1. **配置 Gemini（首次）**：复制 `viewer/config.example.js` 为 `viewer/config.js`，在 [Google AI Studio](https://aistudio.google.com/apikey) 创建 API Key 并填入。请勿将 `config.js` 提交到公开仓库（已在 `.gitignore` 中忽略）。
2. **使用 VS Code 插件**：安装 `Live Server` 插件，在 `viewer/index.html` 上右键点击 "Open with Live Server"。
3. **使用 Node.js** 或 Python：
  ```bash
   npx http-server ./viewer
   # 或: python3 -m http.server 8080 --directory viewer
  ```
4. 打开浏览器访问 `http://localhost:8080`（端口以终端输出为准）。

## 📁 目录结构

- `viewer/` - 查看器 Web 实现
  - `index.html` - 主入口：数字人 + Gemini 对话
  - `config.example.js` / `config.js` - Gemini 与位置配置（复制 example 为 `config.js`）
  - `demo.html` - 独立演示（React + goey-toast），与主入口无关时可忽略
  - `runtime/` - 渲染所需的模型资产副本
- `runtime/` - 原始导出的模型资产
  - `.moc3` - 模型几何数据
  - `.model3.json` - 模型配置文件
  - `.physics3.json` - 物理模拟文件
  - `motion/` - 动作捕捉数据
- `output/` - 导出的媒体资源
- `hiyori_free_t08.cmo3` - Live2D Cubism Editor 工程源文件
- `hiyori_free_t03.can3` - Live2D Cubism 动画工程文件

## 🛠️ 技术栈

- **渲染引擎**: [PixiJS v5](https://pixijs.com/)
- **Live2D 核心**: [Live2D Cubism Core](https://www.live2d.com/sdk/download/web/)
- **集成库**: [pixi-live2d-display](https://github.com/guansss/pixi-live2d-display)

## 🎮 交互功能

- **默认态**：人物固定在页面底部（可在 `config.js` 中设置 `POSITION`: `left` / `right` / `center`）。
- **悬停**：人物侧方出现三个圆泡（打招呼、戳一戳、对话）；悬停移出约 300ms 后收回。
- **对话**：进入近景对话区，输入文字由 Gemini 回复；**人物头顶**展示当前这一轮的回复气泡（不再显示用户侧气泡，高度有上限避免遮挡头部）；右上角「✕ 关闭」左侧的**圆形历史按钮**（带角标）会在存在更早轮次时出现，点击弹出经典气泡式的往期对话面板。
- **Demo 面板**（页面左上角）：调节人物在左/中/右、Widget 整体缩放、人物模型缩放；部分选项会写入 `localStorage`。**重置为默认**会清除上述本地记录，位置恢复为 `config.js` 的 `POSITION`，两项缩放恢复为 100%。面板内说明了**主动发言**的定时逻辑，并可**手动触发**一条（可选开场/引导/待机或按自动规则）。**「04 动作映射与运行时」**分区汇总了 `DEFAULT_EMOTION_MOTION_MAP` / `emotionMotionMap`（Gemini 情绪 JSON → `model.motion`）、悬停圆泡、对话发送/口型/错误分支、主动发言与 `idle/hover/chat` 状态及 `layoutLive2D` 要点；与代码保持同步时可对照该表与 `viewer/index.html` 内同名常量。

### 本地存储与话术修改


| 用途             | `localStorage` 键                                                                                      |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| Demo 人物位置      | `hiyori_demo_pos`（`left` / `center` / `right`）                                                        |
| Widget 缩放      | `hiyori_demo_widget_scale`（数字字符串，如 `100` 表示 100%）                                                     |
| 人物缩放           | `hiyori_demo_model_scale`                                                                             |
| 情绪 → motion 映射 | `hiyori_demo_emotion_motion_map`（JSON：`{ "happy": { "group": "Idle", "index": 1 }, ... }`，调试面板 04 可改） |


在 `viewer/index.html` 内可编辑：

- `**LINES_WELCOME`**：会话首次「开场」类冒泡；
- `**LINES_ENGAGEMENT`** / `**LINES_IDLE`**：之后随机「引导 / 空闲」类短句；
- `**IDLE_CHIRPS_ALL`**：上述三类合并数组，便于检索；**定时与随机逻辑仍按三类分别使用**。

主动发言间隔约 22～50 秒、首轮开场与比例说明见 Demo 面板内文案。

- **渲染**：Pixi 使用 `devicePixelRatio` 作为 `resolution`，并用 `layoutLive2D`（`ResizeObserver` + 窗口 `resize`）按画布 CSS 尺寸 `renderer.resize`，避免首帧尺寸为 0 导致人物不显示；已去掉易与布局冲突的 `resizeTo` + `autoDensity` 组合。
- **待机冒泡**：按会话首次展示「开场」类话术，之后随机「引导社媒 / 空闲填充」类短句（可在 `index.html` 内数组中改文案）。
- **视线跟随**：角色视线会随鼠标位置移动（Live2D 默认行为）。

更简单的旧版「仅展示」逻辑可参考历史提交或自行精简 `index.html`。

## 🌐 Gemini 地区限制（`User location is not supported`）

若控制台 / 气泡出现 `400 FAILED_PRECONDITION: User location is not supported for the API use`，
说明你的出口 IP 不在 Gemini API 的支持地区（例如中国大陆、香港等）。解决方式三选一：

### 方案 A：换个出口（0 代码）

- 用一台在支持地区（如 US / JP / TW / SG）的机器（或 VPN / 机场代理）访问本页。
- 注意：代理**必须能让浏览器的请求出海**，而不仅是网页本身能打开。

### 方案 B：Cloudflare Workers 反代（推荐，免费 5 分钟）

1. 登录 https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Create Worker**，随便起个名。
2. 把默认代码替换为下面这段，**Save and Deploy**：

   ```js
   export default {
     async fetch(req) {
       const url = new URL(req.url);
       const upstream = 'https://generativelanguage.googleapis.com' + url.pathname + url.search;
       const init = {
         method: req.method,
         headers: req.headers,
         body: ['GET', 'HEAD'].includes(req.method) ? undefined : req.body,
       };
       const res = await fetch(upstream, init);
       const out = new Response(res.body, res);
       out.headers.set('Access-Control-Allow-Origin', '*');
       out.headers.set('Access-Control-Allow-Headers', '*');
       out.headers.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
       return out;
     },
   };
   ```

3. 拿到 Worker 域名（形如 `https://xxx.your-name.workers.dev`），填到 `viewer/config.js`：

   ```js
   window.HIYORI_CONFIG = {
     GEMINI_API_KEY: '你的 Key',
     GEMINI_MODEL: 'gemini-2.5-flash',
     GEMINI_BASE_URL: 'https://xxx.your-name.workers.dev',
   };
   ```

4. 刷新页面即可。Worker 免费额度对个人演示绰绰有余；若担心被滥用，可在 Worker 里加一层 `Referer` / 简易 token 校验。

> 同理适用：**Vercel Edge Functions**、**Deno Deploy**、任何能转发 HTTPS 的代理，只要**请求实际从支持地区出境**。

### 方案 C：走统一网关（更规范）

- **Vercel AI Gateway**：统一路由到多家模型（含 Gemini），自带日志 / 限流 / 密钥代管，适合生产。
- **OpenRouter** 等第三方聚合网关也可转发 Gemini 模型。

这类方案通常不再使用 `generativelanguage.googleapis.com` 的原生格式，需要把 `handleSend` / `sendToGemini` 的 URL 与 body 换成网关文档里的格式；只改 `GEMINI_BASE_URL` 不够。

---

## 📚 文档

- `[docs/MOTIONS.md](docs/MOTIONS.md)` — 模型动作文件与组名、建议触发场景（与 `model.motion(group, index)` 索引对应关系以 `hiyori_free_t08.model3.json` 为准）。
- `[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)`、`[docs/ASSETS.md](docs/ASSETS.md)` — 架构与资源说明。

## 📄 授权说明

本项目使用的素材属于 Live2D 官方示例数据。具体使用许可请参阅项目根目录 [ReadMe.txt](ReadMe.txt)。

---

*Created by Antigravity AI Assistant*