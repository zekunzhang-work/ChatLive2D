// 复制本文件为 config.js，填入你的 Gemini API Key
// 获取地址：https://aistudio.google.com/apikey
window.HIYORI_CONFIG = {
  GEMINI_API_KEY: 'YOUR_API_KEY_HERE',
  GEMINI_MODEL: 'gemini-2.5-flash',   // 可选: gemini-2.5-flash-lite, gemini-2.5-pro
  POSITION: 'right',                  // 人物位置: 'left' | 'right' | 'center'

  // ── 反代：若遇到 "User location is not supported for the API use" / 400
  //    把 https://generativelanguage.googleapis.com 替换为你的反代域名。
  //    反代只需转发路径、方法、body、query 到官方地址；CORS 需允许本站来源。
  //    示例（Cloudflare Workers）：
  //    GEMINI_BASE_URL: 'https://your-worker.your-subdomain.workers.dev',
  // GEMINI_BASE_URL: '',
};
