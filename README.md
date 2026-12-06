<p align="center">
  <a href="https://www.seatar.org/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-vertical-white.svg">
      <img src="assets/brand/logo-vertical.svg" alt="海渡 SeaTar" height="120">
    </picture>
  </a>
</p>

<h3 align="center">让技术像海一样，渡到每个需要它的人</h3>

<p align="center">
  <a href="https://www.seatar.org/">官网</a> ·
  <a href="https://www.seatar.org/?lang=en">English</a> ·
  <a href="https://github.com/Seatar-org/SeaTar-Main_site/issues">反馈问题</a> ·
  <a href="DELIVERY.md">维护文档</a>
</p>

---

海渡 SeaTar 是一个公益技术组织。我们开源全部项目，公开全部过程，把经验毫无保留地分享出来。

这个仓库是官网 [www.seatar.org](https://www.seatar.org/) 的全部源码。网站是一个静态单页加 404 页，用原生 HTML、CSS、JavaScript 写成，不依赖任何框架，也没有构建步骤，推送到 `main` 分支后由 GitHub Pages 直接发布。

## 本地运行

页面通过 `fetch()` 读取 `data/` 下的 JSON，直接双击 `index.html` 打开时数据区会是空的，需要起一个本地服务：

```bash
git clone https://github.com/Seatar-org/SeaTar-Main_site.git
cd SeaTar-Main_site
python -m http.server 8000
```

然后在浏览器打开 <http://localhost:8000/>。

## 修改内容

最常改的三块内容各有一个文件，文件开头写了修改方法，还附有可以直接复制的模板。在 GitHub 网页上打开文件，点右上角的铅笔图标，改完点 **Commit changes**，一两分钟后网站会自动更新。

| 想改什么 | 改哪个文件 |
| --- | --- |
| 数据条：开源项目数、贡献者数、技术文章数、累计 Star | [`data/stats.js`](data/stats.js) |
| 开源项目：修改、增加、删除项目卡片 | [`data/projects.js`](data/projects.js) |
| 同船的人：成员头像墙 | [`data/crew.js`](data/crew.js) |
| 技术分享文章 | `data/posts.json` |
| 页面上的其他文字 | `index.html` |
| 英文版文案 | `js/i18n-en.js`，以及上面数据文件里以 `_en` 结尾的字段 |
| 颜色、间距、圆角等 | `css/tokens.css`，改一处全站生效 |

修改数据文件时，引号、逗号、冒号这类格式符号必须用英文半角，文字内容可以用中文。改完如果对应区块变成空白或显示加载失败，多半是格式写错了，按 F12 打开浏览器控制台，可以看到出错的行号。样式约定和部署细节见 [`DELIVERY.md`](DELIVERY.md)。

## 目录结构

```text
├── index.html  404.html       页面
├── css/                       tokens.css（设计变量）、main.css
├── js/                        main.js（交互）、i18n-en.js（英文词典）
├── data/                      stats.js  projects.js  crew.js  posts.json（页面内容）
├── assets/                    brand/  icons/  avatars/  fonts/  og-image.png
├── CNAME                      自定义域名 www.seatar.org
└── robots.txt  sitemap.xml
```

## 参与贡献

发现错字、链接失效或显示问题，欢迎直接[提交 Issue](https://github.com/Seatar-org/SeaTar-Main_site/issues/new) 或发起 Pull Request。提交前请在本地按上面的方法预览一遍。

## 协议

- **本站**（本仓库的代码、文字、图片和数据）：[CC BY 4.0](LICENSE)，转载或改编请注明来源「海渡 SeaTar」
- **组织的开源项目**：统一以 [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) 开源，以各项目仓库为准
- **不在 CC BY 范围内**：「海渡」「SeaTar」名称与 Logo、第三方字体（SIL OFL 1.1）与图标（ISC），详见 [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)

---

<details>
<summary><b>English</b></summary>

SeaTar (海渡) is a nonprofit tech collective. We open-source every project, work in the open, and share what we learn without holding anything back.

This repository contains the full source of [www.seatar.org](https://www.seatar.org/): plain HTML, CSS and JavaScript with no framework and no build step, published by GitHub Pages from the `main` branch. To preview locally, run `python -m http.server 8000` in the repository root and open <http://localhost:8000/>.

This site is licensed under CC BY 4.0. SeaTar's own open-source projects are released under GPLv3. The SeaTar name and logos, third-party fonts and icons are not covered by CC BY; see [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).

</details>
