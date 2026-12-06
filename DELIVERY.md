# 海渡 SeaTar 官网 · 交付文档

| 项目 | 内容 |
| --- | --- |
| 交付物 | 可直接部署到 GitHub Pages 的静态官网（单页滚动 + 404） |
| 设计依据 | 《海渡 SeaTar 官网美术设计规范》v1.0（2026-12-04） |
| 技术栈 | 原生 HTML + CSS + JavaScript，**无框架、无构建步骤** |
| 仓库 | [Seatar-org/SeaTar-Main_site](https://github.com/Seatar-org/SeaTar-Main_site)，`main` 分支根目录 |
| 域名 | <https://www.seatar.org/>（根目录 `CNAME` 文件） |
| 交付日期 | 2026-12-05 |
| 文档版本 | 1.1（v1.1 修订内容见第 12 节） |
| 语言 | 中文 / English，可切换（见 7.1 节） |

---

## 1. 交付概览

本次交付把规范从「长什么样、放在哪、怎么动」落成了可部署的页面：

- **页面**：首页（10 个区块：提示条 → 导航 → 首屏 → 数据条 → 关于 → 项目 → 分享 → 参与 → 社区 → 结尾行动 → 页脚）、404 页。
- **样式**：设计 Token 与规范第 12 章一一对应，组件样式覆盖第 6 章全部 18 个组件。
- **脚本**：导航状态、移动端抽屉、区块高亮、中英切换、项目筛选、数据渲染、复制、数字递增、出现动效、减弱动效、按钮加载态。
- **英文版**：页面固定文案在 `js/i18n-en.js`，项目 / 文章 / 数据条的英文在 `data/*.json` 每条记录的 `en` 字段。
- **仓库文件**：`LICENSE`（MIT）、`LICENSE-CONTENT.md`（CC BY 4.0 与品牌标识说明）、`robots.txt`、`sitemap.xml`。
- **资产**：Logo 四件套（文字已转曲）、5 个品牌图标、星点图、23 个占位头像、favicon、Apple Touch Icon、1200×630 分享卡片。
- **数据**：项目、文章、数据条分别存放于 `data/*.json`，增删内容不需要改页面结构。

预览方式见第 2 节；规范逐条落地对照见第 4 节。

---

## 2. 部署与预览

### 2.1 部署到 GitHub Pages（4 步）

1. 仓库已存在：[Seatar-org/SeaTar-Main_site](https://github.com/Seatar-org/SeaTar-Main_site)（2026-12-05 创建，目前为空，默认分支 `main`）。
2. 把本目录下的**全部文件**推到仓库根目录：

   ```bash
   git init
   git add .
   git commit -m "feat: SeaTar 官网 v1.1"
   git branch -M main
   git remote add origin https://github.com/Seatar-org/SeaTar-Main_site.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages → Build and deployment**：Source 选 `Deploy from a branch`，Branch 选 `main` / `/ (root)`，保存。**Custom domain** 填 `www.seatar.org`（根目录的 `CNAME` 文件已写好，推送后通常会自动填入），DNS 检查通过后勾选 **Enforce HTTPS**。
4. 在域名服务商处添加 DNS 记录：

   | 主机记录 | 类型 | 值 | 说明 |
   | --- | --- | --- | --- |
   | `www` | CNAME | `seatar-org.github.io` | 必需 |
   | `@`（裸域 seatar.org） | A | `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153` | 可选，让 `seatar.org` 自动跳到 `www` |

   DNS 生效一般需要几分钟到几小时。建议同时在 GitHub 账号 Settings → Pages 里对 `seatar.org` 做域名验证，防止他人抢占。

生效后访问 `https://www.seatar.org/`。仓库内的 `.nojekyll` 用于关闭 Jekyll 处理，保证 `assets/`、`data/` 等目录原样发布。

> **为什么必须用自定义域名**：`SeaTar-Main_site` 不是 `<账号>.github.io` 形式的仓库，不用自定义域名时站点地址是 `seatar-org.github.io/SeaTar-Main_site/`，位于子路径下。首页用的是相对路径，仍能工作；但 `404.html` 用以 `/` 开头的绝对路径（为了在深层路径下也能加载样式），在子路径下会失效。配置 `www.seatar.org` 后站点位于域名根目录，两者都正常。

### 2.2 本地预览（必须走 HTTP）

页面通过 `fetch()` 读取 `data/*.json`，**直接双击 `index.html`（`file://`）会导致数据区空白**。请起一个本地静态服务：

```bash
# 任选其一
python -m http.server 8000
npx serve .
```

然后打开 `http://localhost:8000/`。

### 2.3 目录结构

```
SeaTar-Main_site/
├── CNAME                      # 自定义域名 www.seatar.org
├── index.html                 # 首页（单页滚动，10 个区块）
├── 404.html                   # 404 页（GitHub Pages 自动使用根目录同名文件）
├── favicon.svg  favicon-32.png  apple-touch-icon.png
├── .nojekyll                  # 关闭 Jekyll
├── robots.txt  sitemap.xml    # 搜索引擎（sitemap 含中英 hreflang）
├── LICENSE                    # 代码：MIT
├── LICENSE-CONTENT.md         # 文字与图片：CC BY 4.0；品牌标识另行说明
├── README.md  DELIVERY.md     # 说明文档（不参与页面渲染）
├── assets/
│   ├── brand/                 # Logo 各版本、星点图
│   ├── icons/                 # 5 个品牌专属图标
│   ├── avatars/               # 贡献者头像（占位，见 10.2）
│   ├── fonts/                 # Inter / JetBrains Mono 拉丁子集 woff2
│   └── og-image.png           # 1200×630 分享卡片
├── css/
│   ├── tokens.css             # 第 12 章设计 Token
│   └── main.css               # 组件与页面样式
├── js/
│   ├── main.js                # 全部交互
│   └── i18n-en.js             # 英文词典，切到 EN 时才加载
└── data/
    ├── projects.json  posts.json  stats.json
```

---

## 3. 体积与性能预算

以下为 v1.0 实测（原始 / gzip 后）。**v1.1 未重新称重**：本次修订环境无法运行命令行，`js/main.js` 增加了中英切换等模块，体积预计在 25–30 KB 之间，仍需部署前用 `ls -l` 或浏览器 DevTools 的 Network 面板复核是否在 30 KB 预算内。`js/i18n-en.js`（约 8 KB）只在切到 EN 时加载，不计入中文首屏。

| 首屏资源 | 原始 | gzip |
| --- | --- | --- |
| `index.html` | 34.2 KB | 8.6 KB |
| `css/tokens.css` | 3.4 KB | 1.6 KB |
| `css/main.css` | 56.5 KB | 10.6 KB |
| `js/main.js` | 18.7 KB | 5.8 KB |
| `assets/fonts/inter-latin-var.woff2` | 47.1 KB | 47.1 KB（woff2 本身已压缩） |
| Logo 横版 ×2（反白 / 标准） | 14.6 KB | 6.2 KB |
| `assets/brand/starfield.svg` | 3.3 KB | 0.8 KB |
| **首屏合计** | **177.9 KB** | **80.7 KB** |

对照规范 11.2 节：

| 指标 | 预算 | 实测 | 结论 |
| --- | --- | --- | --- |
| 首屏总资源 | ≤ 300 KB | 177.9 KB | 通过 |
| JS 总量 | ≤ 30 KB | 18.7 KB | 通过 |
| 单张图片 | ≤ 200 KB | 最大 `og-image.png` 98.4 KB | 通过 |
| 字体 | 只加载拉丁子集 | Inter 47.1 KB + JetBrains Mono 20.7 KB（仅代码块用到，非首屏） | 通过 |

其他已做的性能处理：Inter 用 `preload` + `font-display: swap`；首屏以下头像、封面、图片全部 `loading="lazy"`；SVG 图标内联为一份 sprite（22 个 symbol，仅 1 次请求）；不使用任何框架与 polyfill。

---

## 4. 规范落地对照

### 4.1 第 1–5 章：品牌、Logo、色彩、字体、布局

| 规范条款 | 落地位置 | 说明 |
| --- | --- | --- |
| 1.1 三个视觉元素（海 / 渡 / 星） | `assets/brand/logo-*.svg`、首屏罗盘、波浪分隔 | 波浪=海，虚线航线=渡，四角星=星 |
| 1.3 内容优先 / 克制用色 / 人人可用 / 轻量 | 全站 | 正文最大宽 680px、橙每屏 1 处、无框架 |
| 2.1 图形标构成 | `logo-mark.svg` | 圆轮廓 r=21、三道波浪、四角星、左下→星光的弧线；等宽 2px 圆头描边，仅星星为填充 |
| 2.2 三种组合与最小尺寸 | `logo-horizontal(.white).svg`（161×48）、`logo-vertical(.white).svg`（132×126.8）、`logo-mark(-white).svg`（48×48） | 导航 32px、移动端 28px、页脚 32px；4 倍以上余量满足最小尺寸要求 |
| 2.3 配色版本 | 标准版 + 反白版 + 单色（`logo-mark-white.svg` 可作单色底） | 星星恒为 `amber-400` |
| 2.4 禁止事项 | 无拉伸、无旋转、无投影、无发光 | Logo 只按等比缩放使用 |
| 2.5 交付文件 | 全部产出，另加 `logo-mark-white.svg`、`logo-vertical-white.svg`、`starfield.svg` | favicon 见 5.2 |
| 3.1 三组色板 + 功能色 | `css/tokens.css` | 与表格逐一对应，全站不写死色值 |
| 3.2 70/20/8/2 用色比例 | 白/sea-50 底 + 墨灰文字 + 海蓝结构 + 每屏单处橙 | 首屏橙=「加入我们」，结尾区橙=「开始贡献」 |
| 3.3 对比度 | 只用表内已校验组合 | 抽查：首屏副标题 `sea-300` 在渐变最深处（`sea-700`）为 5.18:1，仍 ≥ 4.5 |
| 3.4 唯一渐变「深海渐变」 | `.hero`、`.page-404` 用渐变；结尾区与页脚用纯色 `sea-900` | 无彩虹/橙蓝/文字渐变 |
| 4.1 字体栈 + 自托管 | `css/main.css` 顶部 `@font-face`；Inter 可变字重拉丁子集 47 KB | 中文全部走系统字体；JetBrains Mono 可选自托管（已托管拉丁子集） |
| 4.1 等宽数字 | `body { font-variant-numeric: tabular-nums }` + `.stat__num` | 数据条、日期、Star 数不抖动 |
| 4.2 字号层级 | `.t-display / .t-h1 / .t-h2 / .t-h3 / .t-h4 / .t-lead / .t-stat / .t-overline` | 桌面与移动两套值，平板用 `clamp()` 过渡 |
| 4.3 排版规则 | 正文 680px、导语 640px 居中、中英混排留半角空格、标题不加句号 | 已逐句校对文案 |
| 5.1 断点与容器 | `640 / 768 / 1024` 媒体查询；容器 1200px，边距 20→24→32→40 | 背景铺满视口，只有内容受容器约束 |
| 5.2 间距 | `--space-1 … --space-10` | 全站只用 4 的倍数 |
| 5.3 圆角 / 5.4 阴影 / 5.5 层级 | Token 直用 | 阴影带海蓝色调，非纯黑 |

### 4.2 第 6 章：组件

| 组件 | 关键实现 | 对应选择器 |
| --- | --- | --- |
| 6.1 按钮总则 | `sm/md/lg` 三档；边框计入高度；悬停上移 1px + `shadow-sm`；按下 80ms 回位；`outline` 焦点环（不用 box-shadow）；移动端 `sm` 按钮用透明伪元素补足 44×44 | `.btn` `.btn--sm/md/lg` |
| 6.2 主按钮 | sea-600 → 700 → 900；带 `arrow-up-right` 时悬停箭头右上移 2px | `.btn--primary` |
| 6.3 强调按钮 | `amber-400` 底 + **sea-900 字**；悬停 `shadow-accent`；每屏最多一个 | `.btn--accent` |
| 6.4 描边按钮 | 1.5px 边框、透明底、悬停 sea-50 | `.btn--secondary` |
| 6.5 深色描边按钮 | `white/50%` 边框、悬停 `white/8%` + 实白边框、焦点 `amber-400` | `.btn--ghost` |
| 6.6 文字按钮 / 链接 | 文字按钮悬停出 1px 下划线 + 箭头右移 3px；正文链接 40% 下划线、悬停变实色 2px | `.text-btn` `.link` |
| 6.7 图标按钮 | 32/40px，`aria-label` 必填，悬停 600ms 出 `ink-900` 提示气泡 | `.icon-btn` `[data-tip]` |
| 6.8 标签与筛选标签 | Tag 5 种（技术栈/招募中/已完成/中性/深色）；Chip 单选组 `role="radiogroup"` + 方向键切换 + 选中态 14px 对勾 + 移动端横向滚动与 24px 渐隐 | `.tag--*` `.chip` |
| 6.9 卡片 | 项目卡 7 段结构、悬停上移 4px + 图标底色加深、整卡可点击（标题链接伪元素铺满）；价值卡无边框 sea-50；文章卡左侧 4px 竖条悬停出现 | `.project-card` `.value-card` `.article-card` |
| 6.10 代码块 | 深色 `sea-800` + 40px 工具条 + 语言名 + 复制按钮；6 组语法高亮色；复制后图标变对勾、文案「已复制」、`success-on-dark`，2s 复原，`aria-live` 播报；复制时自动去掉行首 `$ ` | `.code` `.code__copy` `.tok-*` |
| 6.11 导航栏 | 桌面 72px / 移动 60px；透明态↔吸顶态 240ms；吸顶 `white/88%` + `blur(12px)`，不支持时退回纯白；当前区块 2px×16px 圆头横条；移动端抽屉 `min(86vw,360px)`、焦点锁环、Esc/遮罩/链接关闭、关闭后焦点回到菜单按钮、打开时锁定页面滚动 | `.topbar` `.nav` `.drawer` |
| 6.12 语言切换 | 32px 分段控件、40px 段宽、`aria-pressed` | `.lang`（启用条件见 10.1） |
| 6.13 区块标题组 | 眉标（16×2px 橙短横线 + 大写）+ 标题 + 导语；项目区/分享区桌面端左对齐并在标题底边齐平处放文字按钮 | `.t-overline` `.section-head` `.section-head-row` |
| 6.14 数据条 | 白卡 + `radius-xl` + `shadow-lg` + 4 等分竖分隔线；数字 `stat` 字号、单位 `amber-600`；进入视口 0→目标值 1200ms `ease-out`；移动端 2×2 十字分隔线、内边距 24px | `.stats-card` `.stat` |
| 6.15 步骤条 | 48px 圆形序号、2px `sea-200` 虚线航线 6 实 6 空、末步实心橙圆（`amber-600` 描边保证 3:1）；移动端竖排 | `.steps` `.step` |
| 6.16 回到顶部 | 超过一屏淡入、48px 圆形、悬停变 sea-600、点击后焦点移到跳转链接 | `.back-to-top` |
| 6.17 跳到主要内容 | 页面第一个可聚焦元素，`top:-100px` 隐藏，聚焦时落到 12px | `.skip-link` |
| 6.18 提示条 | 40px `sea-600`、右侧关闭、`localStorage` 记住关闭、全站仅一条 | `.notice` |

### 4.3 第 7–9 章：图标、图片、页面区块、动效

| 规范条款 | 落地 |
| --- | --- |
| 7.1 图标风格 | 24 画板、1.75px 描边、圆头圆角、`currentColor`；UI 图标取自 **Lucide（ISC 协议）** |
| 7.2 品牌专属图标 | `assets/icons/` 五个自绘：`arrow-up-right`（箭杆末端带波浪弧）、`star-4`（内凹弧四角星）、`wave`、`ferry`、`lighthouse` |
| 7.3 波浪分隔线 | 双层 SVG、后层 `sea-200` 50%、相位错开 1/4 波长、桌面 80px / 移动 48px、`preserveAspectRatio="none"`；**全站只用两处**（首屏底部、结尾区顶部），后层 12s 平移 24px |
| 7.4 星点 | `assets/brand/starfield.svg` 预渲染 54 个白点（1–3px，透明度 0.3–0.8，固定随机种子，每次一致）；另有 4 颗 12–18px `star-4` 做 4s 呼吸（移动端隐藏 2 颗） |
| 7.5 分享卡片 | `assets/og-image.png` 1200×630：深海渐变 + 底部波浪 + 左下竖版反白 Logo（高 120）+ 右侧白色 56/700 两行标语 + 右下 `sea-300` 域名 + 四周 64px 安全边距 |
| 8.1 区块顺序与背景交替 | 深 → 白 → 白 → 浅蓝 → 白 → 浅蓝 → 白 → 深 → 深，锚点 `scroll-margin-top: 88px` |
| 8.2 首屏 | `min-height: clamp(640px, 100vh, 860px)`；12 列 7/5 分栏；眉标标签、主标题（「渡」字 `amber-400`，全站唯一局部着色）、副标题、双按钮、辅助信息；右侧 420px 罗盘（三圈 + 虚线航线 + 64px 四角星），<1024 隐藏；移动端居中、按钮竖排全宽 |
| 8.3 数据条 | 上移 −72px 压在波浪上（移动端 −48px），下方留 24px |
| 8.4 关于 | 居中标题组 + 3 张价值卡（wave/lighthouse/ferry）+ 32px `sea-200` 引号与 64px 引言 + 署名 |
| 8.5 项目 | 左对齐标题组 + 右侧「查看全部项目」；筛选 5 项；桌面 3 列 / 平板 2 列 / 移动 1 列；切换筛选 160ms 淡出 + 200ms 淡入（不做位置飞移）；空状态 = 64px ferry + 文案 + 描边按钮 |
| 8.6 分享 | 7/5 两栏；精选卡 16:9 封面（`sea-800` 底 + 64px `sea-300` 灯塔）+ 眉标/标题/摘要/元信息；右栏 3 张无图卡片以 1px 分隔线相连；下方全宽代码块「如何复用项目」 |
| 8.7 参与 | 居中标题组 + 4 步步骤条 + 3 张参与方式卡（`sm` 描边按钮） |
| 8.8 社区 | 64px 圆形头像墙（桌面 12/行、平板 8/行、移动 5/行 48px）+ 末尾「+37」；悬停放大 1.08 并出提示气泡；合作伙伴 Logo 36px、灰度 60%、悬停还原 |
| 8.9 结尾行动区 | 顶部 80px 波浪 + 纯色 sea-900 + 右上三颗星（12/16/24px，透明度 100/60/30%）+ 居中标题导语 + 双 `lg` 按钮 + 邮箱补充 |
| 8.10 页脚 | 12 列：品牌栏（反白 Logo + 使命 + 3 个 `sm` 图标按钮）+ 三个链接栏；下半部分 48px 后分割线 + 两侧版权信息；移动端链接栏 2 列 |
| 8.11 404 | `404.html`：整屏 sea-900 + 星点 + 120px `sea-300` ferry + display「404」+ 导语 + `lg` 强调按钮，导航保持透明态 |
| 9.1 时长与曲线 | `--duration-fast/base/medium/slow` + 两条 `cubic-bezier` |
| 9.2 动效清单 | 仅实现：区块进入（16px 淡入 600ms、同组依次 60ms 最多 5 个）、首屏波浪平移、星点呼吸、数字递增、悬停按下；无视差、无鼠标跟随、无加载遮罩、无轮播、无打字机 |
| 9.3 减弱动效 | `prefers-reduced-motion: reduce` 下：位移全部取消、波浪与呼吸停止、数字直接显示终值、平滑滚动改瞬时 |

### 4.4 第 10、11 章：无障碍与响应式

| 要求 | 落地 |
| --- | --- |
| 每页一个 `<h1>` | 首页 = 首屏主标题；404 = 「404」；实测 `h1×1 / h2×6`，不跳级 |
| 语义地标 | `<nav aria-label="主导航">`、`<main id="main">`、`<footer>`、抽屉 `role="dialog" aria-modal="true"` |
| 键盘 | 全部可点击元素可 Tab；焦点环 2px + 2px 间隙始终可见；抽屉内焦点循环；Esc 关闭 |
| 图标按钮 | 全部带 `aria-label`（GitHub / 邮件 / RSS / 关闭提示条 / 打开菜单 / 回到顶部） |
| 动态内容 | 复制成功、筛选结果（「显示 N 个项目」）经 `aria-live="polite"` 播报 |
| 图片 | 装饰性（星点、波浪、罗盘、图标）`aria-hidden`；头像有 `alt` |
| 触控 | 移动端按钮 ≥ 44×44（`sm` 用透明区补足）；相邻点击区间距 ≥ 8px |
| 颜色不作为唯一信息 | 状态标签同时有文字与圆点；选中的筛选标签同时有对勾 |
| 语言 | `<html lang="zh-CN">`，切英文时接口已预留（见 10.1） |
| 视口缩放 | 200% 下无横向滚动（代码块自身可横向滚动） |

---

## 5. 品牌资产说明

### 5.1 Logo 与「文字标必须转曲」

`海渡 SeaTar` 的文字标**已转成 SVG 路径**，不依赖任何网页字体：

- 中文「海渡」：Noto Sans SC 700（SIL OFL 1.1）
- 英文「SeaTar」：Inter 600（SIL OFL 1.1）

转换流程：字体子集 woff → ttf → 用 opentype.js 取字形轮廓 → 生成 `<path>`。字体只用于转曲，**不随站点分发**（站点只加载 Inter 的拉丁子集 woff2 用于正文）。

| 文件 | 尺寸 | 用途 |
| --- | --- | --- |
| `assets/brand/logo-horizontal.svg` | 161×48 | 吸顶态导航、页脚（深底时用反白版） |
| `assets/brand/logo-horizontal-white.svg` | 161×48 | 透明态导航、页脚 |
| `assets/brand/logo-vertical.svg` | 132×126.8 | 竖版标准版 |
| `assets/brand/logo-vertical-white.svg` | 132×126.8 | 深色底、分享卡片 |
| `assets/brand/logo-mark.svg` | 48×48 | 单图形标 |
| `assets/brand/logo-mark-white.svg` | 48×48 | 单图形标反白（Apple Touch Icon 用） |
| `assets/brand/starfield.svg` | 1440×620 | 首屏与 404 的星点图层 |
| `assets/brand/square/seatar-mark-square.svg` | 1:1，透明底 | 叠放在浅色背景上、文档插图 |
| `assets/brand/square/seatar-mark-square-white.svg` | 1:1，白底标准色 | 浅色场合的头像 |
| `assets/brand/square/seatar-mark-square-sea.svg` | 1:1，`sea-600` 底反白 | GitHub 账号头像、App 图标（推荐） |
| `assets/brand/square/seatar-mark-square-deep.svg` | 1:1，`sea-900` 底反白 | 深色主题、海报角标 |
| `assets/brand/square/export-png.html` | 导出工具 | 浏览器打开后按 180 / 256 / 400 / 512 / 1024 px 导出上述 4 个版本的 PNG |

正方形版本的几何与 `logo-mark.svg` 完全一致，只把画布从 48×48 外扩到 60×60，四周各留 10%。平台把头像裁成圆形时，圆环刚好在裁切圈以内。这几个文件不参与网站渲染，不影响页面体积。

图形标几何：正圆 r=21 / 2px 描边；三道波浪（2 周期、振幅 1.2–1.45）；四角星（内凹弧）圆心 (32.4, 14.6) r=4.3；航线弧 `M11.8,40.2 Q14.6,29.4 29.0,18.4`。安全距离（≥ 图形标高度 1/2）在各使用处均已留白。

### 5.2 favicon 与分享卡片

- `favicon.svg`：单图形标标准版，描边由 2 调整为 **2.3**，仅为 16px 下的可辨认性；**内部元素相对位置未改**。
- `favicon-32.png`：由 512px 渲染后 LANCZOS 下采样，保证边缘干净。
- `apple-touch-icon.png`：180×180，`#1E5A8C` 底 + 反白图形标，四周留 20px（内容区 140px）。
- `assets/og-image.png`：1200×630，2 倍渲染后下采样。

> 素材更新提示：`favicon-32.png`、`apple-touch-icon.png`、`og-image.png` 是**渲染产物**，改了 Logo 后需按 5.2 的参数重新导出（源文件都是 `assets/brand/*.svg`）。

---

## 6. 设计 Token

`css/tokens.css` 与规范第 12 章**逐行对应**，未新增颜色或尺寸；只做了两处结构性补充：

1. `@media (max-width: 1023px) { :root { --nav-height: 60px } }` —— 对应 12 章注释「移动端 60px」。
2. `:root { --notice-h: 0px; --header-h: calc(var(--notice-h) + var(--nav-height)) }` —— 由既有 Token 派生，用于首屏让出固定头部高度。

开发约定：任何组件都只引用变量，不写死色值与尺寸（媒体查询里的断点值除外）。

---

## 7. 交互实现（`js/main.js`）

| 模块 | 行为 | 备注 |
| --- | --- | --- |
| 提示条 | 关闭后写入 `localStorage.seatar.notice.dismissed = 1`，并移除 `body.has-notice`（首屏顶部留白随之收回） | 隐私模式下 try/catch 静默降级 |
| 导航 | 滚动 ≥ 24px 切吸顶态；提示条同时收起；`rAF` 节流 | 吸顶态 `backdrop-filter` 不支持时退回纯白 |
| 区块高亮 | 以视口中线判定当前区块，写 `aria-current="true"`，横条 2px×16px | 桌面与抽屉链接同步 |
| 抽屉 | 打开→锁滚动→聚焦第一个链接；Tab 循环；Esc / 遮罩 / 链接关闭；关闭后焦点回菜单按钮 | `void offsetWidth` 强制重排保证过渡生效 |
| 项目筛选 | `role="radiogroup"`，左右方向键切换；160ms 淡出 → 换卡 → 200ms 淡入；`aria-live` 播报 | 整卡点击由标题链接的 `::after` 铺满 |
| 数据渲染 | `fetch data/*.json` 渲染项目卡、精选文章 + 文章列表、数据条 | 失败时项目区显示「数据加载失败」并给出空状态 |
| 数字递增 | `IntersectionObserver` 进入视口（阈值 0.4）后 1200ms `ease-out` 从 0 递增 | 减弱动效时直接显示终值；未进入视口时保留真实数值 |
| 复制 | `navigator.clipboard` + `execCommand` 兜底；去掉行首 `$ `；2s 后复原 | 成功才切「已复制」，失败播报「请手动选择代码」 |
| 回到顶部 | 超过 0.9 屏淡入；点击平滑回顶并把焦点交给「跳到主要内容」 | |
| 出现动效 | `IntersectionObserver` 加 `.is-in`，同组用 `--reveal-delay` 依次 60ms | `prefers-reduced-motion` 或浏览器不支持时直接显示 |
| 语言切换 | 点击「中 / EN」切换；首次切 EN 时按需加载 `js/i18n-en.js`，加载期间组件 `aria-busy`；选择写入 `localStorage.seatar.lang`；支持 `?lang=en` | 见 7.1 |
| 按钮加载态 | `SeaTar.setLoading(btn, true/false)`：锁宽、换旋转圆环、`aria-busy`、禁止重复点击 | 目前页面无异步按钮，留给以后的表单 |

### 7.1 中英切换的工作方式

页面里的中文文案用三种属性标记，英文值放在 `js/i18n-en.js` 中同名键下：

| 标记 | 替换内容 | 例子 |
| --- | --- | --- |
| `data-i18n="键"` | 元素文字 | `<h2 data-i18n="about.title">我们为什么做海渡</h2>` |
| `data-i18n-html="键"` | 元素内部 HTML（含 `<br>`、链接） | 首屏标题、提示条 |
| `data-i18n-attr="属性:键;属性:键"` | 属性值 | `aria-label`、`content`、`data-tip` |

中文原文不另存，第一次切换时从页面读取，所以**改中文只需改 HTML**。由 JSON 渲染的内容读取每条记录的 `en` 对象（如 `"en": { "name": "Tide", "summary": "…" }`），没有 `en` 或缺字段时显示中文。

切换后同步更新：`<html lang>`、`<title>`、`meta description`、两个语言组件的 `aria-pressed` 与滑块位置、菜单按钮和复制按钮的文案，并重绘项目、文章、数据条（数字不再重播动画）、头像墙。已保存英文偏好时，页面在词典加载完成前保持透明，避免先闪一下中文；1.5 秒后无论如何显示。

**新增文案时**：在 HTML 上加 `data-i18n` 键，再到 `i18n-en.js` 补同名键。漏补不会报错，只会显示中文。

**SEO 说明**：英文版是同一页面的客户端切换，搜索引擎主要收录中文。`index.html` 与 `sitemap.xml` 已声明 `hreflang="en"` 指向 `?lang=en`，但不执行 JS 的爬虫只会看到中文。如果之后需要英文被单独收录，应改为生成独立的 `/en/index.html`。

---

## 8. 数据维护

三份 JSON 是页面内容的唯一来源，改 JSON 即改页面。

### 8.1 `data/projects.json`

```jsonc
{
  "updated": "2026-12-04",              // 人工维护的时间戳
  "categories": [                        // 筛选标签（顺序即展示顺序）
    { "id": "all", "label": "全部" },
    { "id": "devtools", "label": "开发工具" }
  ],
  "items": [
    {
      "id": "ferry-cli",
      "name": "渡口 CLI",
      "summary": "3 行以内、固定显示 3 行的简介",
      "category": "devtools",            // 对应 categories[].id
      "tags": ["TypeScript", "Node.js"], // 最多展示 3 个，超出显示 +N
      "status": "hiring",                // hiring | done | stable | archived
      "statusLabel": "招募中",            // 标签文字（颜色由 status 决定）
      "repo": "https://github.com/Seatar-org/ferry-cli",
      "demo": "https://seatar-org.github.io/ferry-cli",
      "stars": 1240,                     // 1000 以上自动显示 1.2k
      "forks": 86,
      "icon": "ferry"                    // ferry | wave | lighthouse | star-4 | book-open | anchor …
    }
  ]
}
```

首页最多渲染 6 张卡片；新增项目直接往 `items` 里加即可。

### 8.2 `data/posts.json`

`featured: true` 的那篇进左侧精选卡（无则取第一篇），其余取前 3 篇进右栏列表。`cover` 留空时用「`sea-800` 底 + 居中 `sea-300` 灯塔」兜底，填了图片路径则显示 16:9 封面。

### 8.3 `data/stats.json`

`value`（数字）、`suffix`（单位，如 `k`，会以 `amber-600` 呈现）、`label`（说明）、`decimals`（小数位，0–3）。顺序即展示顺序，建议保持 4 项以对应 4 等分卡片。`key` 为 `contributors` 的那一项同时决定头像墙末尾「+N」的数字。

### 8.4 英文字段

三份 JSON 的每条记录都可以带一个 `en` 对象，只写需要翻译的字段，其余字段（链接、数字、图标）共用：

```jsonc
{
  "name": "海图手册",
  "summary": "从零到上线的工程实践手册……",
  "tags": ["Markdown", "教程", "工程实践"],
  "statusLabel": "已完成",
  "en": {
    "name": "Sea Chart Handbook",
    "summary": "An engineering handbook from zero to production……",
    "tags": ["Markdown", "Tutorial", "Engineering"],
    "statusLabel": "Complete"
  }
}
```

可翻译字段：项目的 `name` / `summary` / `tags` / `statusLabel`，分类的 `label`，文章的 `category` / `title` / `excerpt`，数据条的 `label`。渲染时所有 JSON 文本都会转义，链接只接受 `http(s)://`、`mailto:` 和站内路径。

---

## 9. 自测结果

在 Edge（Chromium 内核）下用 1440 / 1920 / 1280 / 1024 / 768 / 390 六档宽度逐区块截图核对，并做了脚本化行为验证。

| 项目 | 结果 |
| --- | --- |
| 布局 | 1920/1440/1024/768/390 均无横向溢出（`scrollWidth == clientWidth`） |
| 断点 | 640 / 768 / 1024 变化符合 11.1 节表格（导航、首屏、数据条、项目列数、步骤条方向、头像墙列数、页脚列数） |
| 交互 | 抽屉开关与焦点归位、Esc 关闭、筛选切换与播报、复制反馈、区块高亮、回到顶部按钮出现、吸顶态切换——全部通过 |
| 语义 | `h1` 1 个、`h2` 6 个、标题不跳级；HTML 标签闭合校验通过 |
| 减弱动效 | 开启后位移与循环动画停止，数字直接显示终值 |
| 体积 | 首屏 177.9 KB（gzip 80.7 KB）、JS 18.7 KB，均在预算内 |

> **v1.1 说明**：上表是 v1.0 的结果。v1.1 的修订环境无法启动浏览器和命令行，改动只做了静态复核：逐行检查 JS 的语法和启动顺序、JSON 格式、HTML 嵌套，并核对 i18n 键名在 HTML 与词典中一一对应。**没有在浏览器里实际运行过**。部署前请按第 12.3 节的清单手动过一遍。

**尚未在本次环境完成**：Lighthouse 实测（本机无可用的 DevTools 运行环境）。部署后建议跑一次，重点看：

1. 无障碍：文案与链接的 `aria-label`、对比度（本页全部取自规范已校验组合）；
2. 性能：首屏字体 `preload` 已就位，若追求 100 分可把 `main.css` 做一次压缩（预计 56.5 → 42 KB）；
3. 最佳实践：外链已全部 `rel="noopener"`，`target="_blank"` 已加提示。

---

## 10. 与规范的差异 / 待确认项

以下不是遗漏，而是需要你方提供素材或确认后再定稿的部分，均已在代码中留好接口。

### 10.1 英文版（v1.1 已启用）

v1.0 中 EN 为禁用状态。v1.1 已补齐全站英文文案并启用切换，实现方式见 7.1 节。英文文案由开发方撰写，**上线前建议由母语者或组织成员通读一遍**，尤其是首屏标题（"ferried" 对应「渡」字的橙色强调）和引言。

### 10.2 占位内容清单

| 占位项 | 现状 | 替换方式 |
| --- | --- | --- |
| GitHub 账号 | 已替换为 `github.com/Seatar-org`（2026-12-05） | — |
| 主站仓库 | 已替换为 `Seatar-org/SeaTar-Main_site`（编辑此页、贡献指南、行为准则、开源协议、品牌资源、代码示例） | 仓库里需补 `CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`，否则这两个链接 404 |
| 域名 | 已替换为 `www.seatar.org`（canonical、og、sitemap、robots、`CNAME`） | 配置 DNS，见 2.1 节 |
| 联系邮箱 | `hello@seatar.org` | 域名已对上，但需确认这个邮箱真实存在并有人收信；否则全局替换 |
| 分享卡片图片 | `assets/og-image.png` 是渲染好的位图，右下角印有域名 | 如图上仍是旧域名，需按 5.2 节参数重新导出（v1.1 环境无法运行渲染脚本） |
| 示例项目与文章 | `data/*.json` 中的仓库（`ferry-cli`、`tide`、`blog` 等）在 `Seatar-org` 下并不存在 | 换成真实项目后再上线，否则卡片点进去都是 404 |
| 贡献者头像 | 23 个字母占位 SVG（`assets/avatars/`） | 换成真实头像（建议 128×128 WebP/PNG），并改 `js/main.js` 顶部的 `CREW` 数组（填 GitHub 用户名，同时作为头像文件名） |
| 贡献者链接 | 占位期间所有头像都链到组织页 | 换成真实用户名后，把 `js/main.js` 中的 `CREW_PROFILE` 改为 `true`，头像即链到各自主页 |
| 贡献者总数 | 由 `data/stats.json` 的 `contributors` 决定，「+N」= 总数 − 已展示头像数 | 只改 JSON 即可 |
| 英文文案 | 开发方撰写 | 母语者审读 `js/i18n-en.js` 与 `data/*.json` 的 `en` 字段 |
| 「开放任务」等按钮 | 链到 GitHub 搜索：`user:Seatar-org label:"good first issue"` / `documentation` / `design` | 确认仓库里实际使用的 Issue 标签名 |
| 合作伙伴 | 4 个示例 Logo（内联 SVG） | 替换为真实 Logo；**没有合作伙伴时删除 `<div class="partners" id="partners">` 整段**（8.8 节要求整段隐藏） |
| 项目 / 文章 / 数据条 | 示例数据 | 改 `data/*.json` |

### 10.3 已做的合理判断（如与预期不符可直接调）

| 事项 | 处理 | 依据 |
| --- | --- | --- |
| 项目卡「查看源码」 | 整卡可点击时它是**视觉标签**（`<span>`）而非第二个链接 | 6.9 节「卡片里不再嵌套第二个可点击元素」；因此 `demo` 字段暂未渲染，需要双入口时把整卡链接改为两个文字按钮 |
| 提示条文案 | 精简为「本站内容以 CC BY 4.0 协议共享」 | 6.18 节要求高 40px 单行；原句在 390px 下会折行 |
| 页脚栏目标题 | `<h4>` 改为 `<h2>`，视觉仍是 `h4` 字号 | 页脚紧接正文的 `h2`，用 `h4` 会跳级（10 章） |
| 手机端导航的语言切换 | 只出现在抽屉里，导航栏不显示 | 6.11 节规定移动端导航只保留 GitHub 和菜单按钮；404 页没有抽屉，保留在导航栏 |
| 英文版 SEO | 客户端切换，不生成独立英文页 | 无构建步骤；需要英文单独收录时再改，见 7.1 节 |
| favicon 描边 | 2 → 2.3 | 仅提升 16px 可辨认性，图形标内部相对位置未动（2.4 节） |
| 首屏星点 | 预渲染 54 个白点 + 4 颗 DOM 星 | 7.4 节「不在前端随机生成」 |
| 代码块行号 | 未启用 | 6.10 节标注为「可选」 |
| 顶部提示条 | 滚动后收起（高度 240ms 归零） | 规范未规定，为避免固定头部长期占用 40px 视口 |
| 移动端 `sm` 按钮 | 透明伪元素把点击区补到 44×44 | 10 章触控要求 |

---

## 11. 后续维护速查

| 想改什么 | 改哪里 |
| --- | --- |
| 颜色 / 间距 / 圆角 / 阴影 | `css/tokens.css`（改一处全站生效） |
| 按钮、卡片等样式 | `css/main.css`，按文件内 24 个小节的注释定位 |
| 文案 | `index.html` / `data/*.json` |
| 项目、文章、数据条 | `data/projects.json` / `posts.json` / `stats.json` |
| 图标 | `index.html` 顶部的 `<svg class="sprite">`（品牌图标另有 `assets/icons/*.svg` 独立文件，需同步修改） |
| 品牌图形 | 改 `assets/brand/*.svg`；重出 PNG 见 5.2 |
| 交互 | `js/main.js`，按文件内模块注释（导航 / 抽屉 / 中英切换 / 筛选 / 渲染 / 复制 / 动效）定位 |
| 英文文案 | `js/i18n-en.js`（页面固定文案）、`data/*.json` 的 `en` 字段（数据内容） |
| 贡献者名单 | `js/main.js` 顶部的 `CREW` 与 `CREW_PROFILE` |

上线后建议每季度检查一次外链有效性。

---

## 12. v1.1 修订记录（2026-12-05）

### 12.1 问题修复

| 问题 | 原因 | 修复位置 |
| --- | --- | --- |
| 手机端导航的 GitHub 和菜单按钮没有靠右 | 链接组隐藏后，工具组的 `margin-left` 是固定值 | `main.css` `.nav__tools` 改为 `margin-left: auto` |
| 提示条显示时，首屏顶部留白没有加上提示条高度 | `--header-h` 只在 `:root` 计算，读不到 `body.has-notice` 上的 `--notice-h` | `main.css` 在 `body` 上重新计算 `--header-h` |
| 首屏、结尾区、404、透明态导航的焦点环是蓝色 | 深色区焦点环规则只匹配 `.is-dark` / `.section--dark`，页面没用这两个类 | 改为匹配实际区块；深色区强调按钮用白色焦点环（规范 6.3） |
| 透明态导航的 GitHub 图标是深灰色，在深蓝底上看不清 | 图标按钮默认用浅色背景配色 | 补透明态配色（规范 6.7 深色背景） |
| 菜单按钮打开后不会变成 × | 缺样式 | 汉堡按钮 200ms 变形；抽屉内新增同位置的关闭按钮 |
| 抽屉关闭时面板瞬间消失 | `visibility` 立即切换 | `visibility` 延迟到滑出动画结束 |
| 抽屉打开时把窗口拉宽到桌面，焦点掉到 `<body>` | 菜单按钮被隐藏，焦点无处可回 | 关闭抽屉并把焦点交给 Logo |
| 项目卡键盘聚焦时出现两层焦点环 | 卡片 `:focus-within` 与链接 `:focus-visible` 同时生效 | 焦点环只画在铺满卡片的伪元素上 |
| 「+37」头像悬停出现空黑块 | 气泡读取 `data-name`，该格没有 | 只给带用户名的头像出气泡 |
| 数据条数字可能播放两次递增 | HTML 静态数字和 JSON 渲染各挂一个观察器 | 全局只播一次，只保留一个观察器 |
| 「+N」写死为 37 | 与 `stats.json` 不联动 | 由 `contributors` 总数减去展示头像数计算 |
| 头像链到 `github.com/占位名` | 会把访客带到碰巧同名的陌生账号 | 占位期间统一链到组织页（`CREW_PROFILE`） |
| 筛选标签需要按 5 次 Tab 才能离开 | 每个标签都可 Tab 聚焦 | roving tabindex：只有选中项可 Tab，组内用方向键 / Home / End |
| 404 页在深层路径（如 `/a/b`）下样式和脚本全部失效 | 资源用相对路径 | 改为以 `/` 开头的绝对路径（项目站点部署需改前缀，见文件注释） |
| 页脚栏目标题跳级（`h2` 之后直接 `h4`） | 标签层级 | 改为 `h2`，视觉不变 |
| 引言 `<figcaption>` 不在首尾，HTML 校验不通过 | 元素顺序 | 闭合引号图形移到前面（绝对定位，布局不变） |
| 提示条收起后，看不见的关闭按钮仍可 Tab 到 | 只把高度设为 0 | 收起后同时 `visibility: hidden` |
| JSON 内容直接拼进 `innerHTML` | 无转义 | 所有文本经 `esc()` 转义，链接经 `safeUrl()` 过滤 |
| 缺少按钮加载态（规范 6.1） | 未实现 | 新增 `.btn__spinner` 与 `SeaTar.setLoading()` |
| 复制失败时仍可能显示「已复制」 | `execCommand` 返回值未检查 | 检查返回值，失败时播报提示 |

### 12.2 新增

英文版与语言切换（7.1 节）、`LICENSE`、`LICENSE-CONTENT.md`、`robots.txt`、`sitemap.xml`、`hreflang` 声明、语言切换滑块动画（规范 6.12 的 200ms 横向滑动）。「开放任务」「认领文档」「参与设计」三个按钮改为链到按标签筛选的 GitHub Issue 搜索，「提议一个项目」链到 Discussions，「开源协议」链到仓库内的 `LICENSE`。

### 12.3 部署前手动检查清单

v1.1 没有在浏览器中运行过，请本地起服务（2.2 节）后逐条确认：

1. 桌面宽度打开首页，控制台无报错；项目卡、文章列表、数据条、头像墙都有内容。
2. 点 EN：全站文案变英文，`<html lang="en">`，项目和文章是英文；刷新后仍是英文，且不先闪中文。再点「中」恢复。
3. 打开 `/?lang=en` 直接进入英文版。
4. 窗口缩到 390px：导航只剩 Logo、GitHub、菜单按钮且靠右；打开抽屉，按钮变 ×，Tab 只在抽屉内循环，Esc 能关闭，关闭后焦点回到菜单按钮。
5. 用 Tab 走一遍首屏和结尾区，焦点环为橙色；强调按钮上为白色。
6. 在筛选标签上用左右方向键切换，项目随之变化；Tab 一次即可离开标签组。
7. 点代码块「复制」，粘贴结果不含 `$`。
8. 访问一个不存在的深层路径（部署后如 `/a/b/c`），404 页样式完整，「返回首页」可用。
9. 系统开启「减弱动态效果」后刷新，数字直接显示终值，波浪和星星不动。
10. 用 DevTools 确认 `js/main.js` 体积在 30 KB 预算内（第 3 节）。

### 12.4 仍待提供

GitHub 地址、仓库、域名已于 2026-12-05 替换为真实值（见 12.5 节）。仍待确认的是联系邮箱、分享卡片图片和示例数据，见 10.2 节。

### 12.6 1:1 图形标与 favicon 修复（2026-12-05）

新增 `assets/brand/square/`，见 5.1 节表格末尾。

修复了 `favicon.svg`：文件开头是一段 CSS 风格的 `/* … */` 注释，写在 `<svg>` 之前。SVG 按 XML 解析，根元素之前出现文字属于格式错误，浏览器会加载失败，只能退回 `favicon-32.png`。现在已改为 XML 注释 `<!-- … -->`，图形内容没有变化。

### 12.5 真实地址替换（2026-12-05）

| 原占位 | 替换为 |
| --- | --- |
| `github.com/seatar` | `github.com/Seatar-org` |
| `github.com/seatar/seatar.github.io` | `github.com/Seatar-org/SeaTar-Main_site` |
| `seatar.github.io`（站点网址） | `www.seatar.org`，新增 `CNAME` |
| `github.com/seatar/.github/…`（贡献指南、行为准则） | 主站仓库根目录下的同名文件 |
| `github.com/seatar/brand` | 主站仓库的 `assets/brand/` 目录 |
| `orgs/seatar/discussions`（提议项目） | 主站仓库「新建 Issue」页（仓库未开启 Discussions） |
| `orgs/seatar/people`（+N 头像） | 主站仓库的贡献者统计页 |
| GitHub 搜索 `org:seatar` | `user:Seatar-org` |

最后三项不是简单换名。GitHub API 显示 `Seatar-org` 目前是**个人账号**（类型 User），不是 GitHub 组织，所以 `/orgs/…` 页面和 `org:` 搜索都不存在。如果以后把它转成正式组织（账号 Settings → Organizations → Turn into an organization），可以改回组织成员页和 Discussions。

首页「技术分享」区下方的代码示例改成了克隆主站仓库并本地预览的三条命令，因为原来示例里的 `ferry-cli` 仓库并不存在。
