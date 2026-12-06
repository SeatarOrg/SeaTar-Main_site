# 海渡 SeaTar · www.seatar.org

公益技术组织「海渡 SeaTar」的官网。静态单页 + 404 页，原生 HTML/CSS/JS，无框架、无构建步骤，可直接部署到 GitHub Pages。

- 设计依据：《海渡 SeaTar 官网美术设计规范》v1.0
- **交付文档：[`DELIVERY.md`](DELIVERY.md)** —— 部署步骤、规范落地对照、数据维护、待确认项都在这里
- 内容修改：`data/projects.json`、`data/posts.json`、`data/stats.json` 是页面内容的唯一来源
- 样式 Token：`css/tokens.css`（与规范第 12 章一一对应，改一处全站生效）

## 本地预览

页面通过 `fetch()` 读取 `data/*.json`，请走 HTTP 而不是 `file://`：

```bash
python -m http.server 8000
# 打开 http://localhost:8000/
```

## 部署

仓库：[Seatar-org/SeaTar-Main_site](https://github.com/Seatar-org/SeaTar-Main_site)，域名：<https://www.seatar.org/>（由根目录的 `CNAME` 文件指定）。

把全部文件推到 `main` 分支根目录，在 Settings → Pages 选择 `Deploy from a branch` → `main` / `/ (root)`，Custom domain 填 `www.seatar.org` 并勾选 Enforce HTTPS。DNS 需要把 `www` 的 CNAME 记录指向 `seatar-org.github.io`。详见 [`DELIVERY.md`](DELIVERY.md) 第 2 节。

## 中英双语

页面右上角（手机端在菜单里）可切换中文 / EN，选择会记在浏览器里；也可以用 `?lang=en` 直接打开英文版。英文文案在 `js/i18n-en.js`（页面固定文案）和 `data/*.json` 每条记录的 `en` 字段（项目、文章、数据条）。新增中文文案时请同步补英文，缺失的条目会显示中文。

## 目录

```
├── index.html  404.html
├── robots.txt  sitemap.xml  LICENSE  LICENSE-CONTENT.md
├── css/    tokens.css  main.css
├── js/     main.js  i18n-en.js
├── data/   projects.json  posts.json  stats.json
└── assets/ brand/ icons/ avatars/ fonts/ og-image.png
```

## 协议

代码以 MIT 协议开源（[`LICENSE`](LICENSE)），文字与图片以 CC BY 4.0 协议共享（[`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)），品牌标识不在 CC BY 范围内。字体使用 Inter、JetBrains Mono（SIL OFL 1.1，仅 Latin 子集自托管）；Logo 文字转曲用到 Noto Sans SC（SIL OFL 1.1，未随站点分发）；UI 图标来自 Lucide（ISC）。
