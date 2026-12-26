# 我的油猴脚本合集（tampermonkey-scripts）

这里维护我编写的 Tampermonkey（油猴）用户脚本。

## 脚本列表

| 脚本 | 站点 | 说明 | 源码 |
| --- | --- | --- | --- |
| 知乎排版（zhihu） | 知乎 | 优化知乎网页端排版，正文宽度自适应浏览器 | [zhihu-typography.user.js](./zhihu-typography.user.js) |
| 豆包 & DeepSeek 聊天窗口适配 | 豆包 / DeepSeek | 让豆包和 DeepSeek 聊天窗口、输入框自适应浏览器宽度，美化消息气泡并支持暗色主题 | [AIchat-layout.user.js](./AIchat-layout.user.js) |

> 更多脚本会陆续添加，每个脚本一个独立的 `.user.js` 文件。

## 安装方式

### 方式一：GitHub Raw 安装（推荐）

在 Tampermonkey 中新建脚本并填入下列地址即可自动更新；或直接访问该地址让 Tampermonkey 弹出安装页：

- 知乎排版：
  ```
  https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/zhihu-typography.user.js
  ```
- 豆包 & DeepSeek 聊天窗口适配：
  ```
  https://raw.githubusercontent.com/benson0308/tampermonkey-scripts/main/AIchat-layout.user.js
  ```

### 方式二：手动安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展
2. 打开 Tampermonkey 面板 → **添加新脚本**
3. 删除编辑器里的默认内容，粘贴对应 `.user.js` 文件全文并保存
4. 打开/刷新目标网站即可生效

---

# 脚本：知乎排版（zhihu-typography）

一个用于优化知乎网页端阅读体验的油猴脚本：解除知乎固定宽度限制，让正文宽度自适应浏览器，统一护眼配色、字号与图片尺寸，并自动适配 SPA 路由切换。

> 思路参考 [chthub/changeZhiHuCSS](https://github.com/chthub/changeZhiHuCSS)，在其基础上重写与优化，感谢原作者。

## 功能特性

- **宽度自适应**：主页 / 问题页 / 专栏文章 / 搜索页的正文区域宽度可调（默认 80%，居中显示）
- **排版统一**：正文字体统一为 Times New Roman + 楷体，字号可按页面分别设置
- **护眼配色**：统一浅绿背景 `#d8e2c8`，代码块 `#cbde8c`
- **图片自适应**：图片按比例缩放（默认最大宽 40%、最大高 70vh）并居中
- **精简页面**：隐藏侧边栏、悬浮按钮、部分顶部导航
- **SPA 兼容**：监听路由变化与 DOM 变化，页面切换后自动重新生效

## 适配页面

| 页面 | 匹配规则 | 说明 |
| --- | --- | --- |
| 首页 / 关注 / 热榜 | `www.zhihu.com/`、`/follow`、`/hot` | 隐藏右侧栏，正文自适应 |
| 问题 / 回答页 | `www.zhihu.com/question/*` | 隐藏侧栏与顶部导航 |
| 搜索页 | `www.zhihu.com/search*` | 隐藏搜索侧栏 |
| 专栏文章 | `zhuanlan.zhihu.com/p/*` | 正文与评论自适应 |
| 专栏列表页 | `www.zhihu.com/column/*` | 通用主栏识别 |

## 自定义配置

脚本顶部与 CSS 变量里都可以调整：

| 配置项 | 位置 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `PAGE_WIDTH` | JS 顶部 | `'80%'` | 页面主体宽度（JS 设置） |
| `--zh-page-width` | CSS `html[data-zh-page]` | `80%` | 页面主体宽度（CSS 使用，需与 `PAGE_WIDTH` 保持一致） |
| `--zh-image-width` | CSS 变量 | `40%` | 正文图片最大宽度 |
| `--zh-image-max-height` | CSS 变量 | `70vh` | 正文图片最大高度 |
| `--zh-font-size` | CSS 变量 | `20px` | 首页正文字号 |
| `--zh-font-size-question` | CSS 变量 | `24px` | 回答页正文字号 |
| `--zh-font-size-article` | CSS 变量 | `24px` | 专栏文章正文字号 |
| `--zh-font-size-search` | CSS 变量 | `22px` | 搜索页正文字号 |
| `--zh-title-size` | CSS 变量 | `22px` | 标题字号 |

---

# 脚本：豆包 & DeepSeek 聊天窗口适配（AIchat-layout）

让豆包和 DeepSeek 的聊天窗口、输入框自适应浏览器宽度，美化消息气泡，并提供浅色 / 暗色护眼豆绿配色。

## 匹配页面

- `https://www.doubao.com/*`
- `https://chat.deepseek.com/*`

## 功能特性

- **聊天窗口自适应**：豆包通过 `--doubao-dynamic-width`、DeepSeek 通过 `--message-list-max-width` 控制宽度，屏幕够宽时最大 2000px，变窄时自动收缩并保留 40px 边距
- **输入框自适应**：输入框容器与编辑区占满可用宽度
- **消息气泡美化**：接收 / 发送消息分别使用不同底色、边框与圆角
- **消息对齐**：接收消息左对齐并限制最大宽度 95%，发送消息右对齐、按内容自适应宽度（豆包 / DeepSeek 均通过 MutationObserver 动态标记消息节点）
- **代码块与表格配色**：助手消息内的代码块、行内代码、表格统一为护眼豆绿色系
- **暗色主题**：跟随站点暗色模式（豆包 `data-theme` / `theme-mode`，DeepSeek `data-ds-dark-theme` / `.dark`）自动切换深色配色

## 自定义配置

| 配置项 | 默认值 | 说明 |
| --- | --- | --- |
| `--doubao-dynamic-width` | `min(calc(100vw - 40px), 2000px)` | 豆包聊天区 / 输入区动态最大宽度 |
| `--message-list-max-width` | `min(calc(100% - 40px), 2000px)` | DeepSeek 消息列表最大宽度 |
| `--receive-bg-color` | `#E6F4EA` | 接收消息背景色（暗色 `#1D2520`） |
| `--receive-border-color` | `#B2F0C6` | 接收消息边框色（暗色 `#2C3A33`） |
| `--send-bg-color` | `#F0F8FF` | 发送消息背景色（暗色 `#1F242A`） |
| `--send-border-color` | `#D6E4FF` | 发送消息边框色（暗色 `#2D3640`） |
| `--code-bg-color` | `#D6EADD` | 代码块背景色（暗色 `#131A16`） |
| `--table-head-bg-color` | `#C9E3D3` | 表头背景色（暗色 `#18211C`） |

---

## 目录结构

```
.
├── zhihu-typography.user.js   # 知乎排版脚本
├── AIchat-layout.user.js      # 豆包 & DeepSeek 聊天窗口适配脚本
├── icon.png                   # 脚本图标
├── README.md                  # 项目说明
├── CHANGELOG.md               # 更新记录
├── LICENSE                    # MIT 许可证
└── .gitignore
```

## 更新日志

见 [CHANGELOG.md](./CHANGELOG.md)。

## 许可证

[MIT](./LICENSE) © 2026 Benson
