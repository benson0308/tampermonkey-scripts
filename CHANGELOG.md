# 更新日志

## 2026-12-26

### 豆包 & DeepSeek 聊天窗口适配（AIchat-layout）1.3.1

- 脚本文件改名为 `AIchat-layout.user.js`，同步更新 `@downloadURL` / `@updateURL` 与文档中的安装地址

### 豆包 & DeepSeek 聊天窗口适配（chat-layout）1.3.0

- 脚本更名为 `chat-layout.user.js`，支持站扩展至 `chat.deepseek.com`
- 豆包适配新版页面结构：聊天区宽度改由 `#chat-route-layout` 的 `--content-max-width` / `--chat-area-max-width` 控制
- 助手消息气泡统一为豆绿配色，覆盖代码块、标题栏、行内代码、表格配色变量
- 发送消息通过 MutationObserver 动态标记，右对齐且宽度随内容、最大 95%
- 新增 DeepSeek 适配：消息列表宽度自适应，用户 / 助手气泡及代码块、表格豆绿配色
- 新增暗色主题配色，跟随站点暗色模式自动切换
- 更新脚本图标与 `icon.png`
- `@downloadURL` / `@updateURL` 更新为 `chat-layout.user.js`

## 2026-12-25

### 知乎排版（zhihu-typography）1.0.0

- 首次发布
- 支持首页 / 关注 / 热榜、问题与回答页、专栏文章、搜索页、专栏列表页
- 主内容区宽度自适应（默认 80%，可配置）
- 统一护眼配色、字体与字号
- 图片最大宽度 / 高度限制并居中显示
- 监听 SPA 路由变化与 DOM 变化，自动重新应用样式

### 豆包聊天窗口排版自适应（doubao-layout）1.0.0

- 首次发布
- 聊天窗口、输入框自适应浏览器宽度（最大 2000px）
- 接收 / 发送消息气泡配色、边框与圆角美化
- 接收消息左对齐、发送消息右对齐并自适应内容宽度
