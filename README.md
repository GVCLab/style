# GBU / GVC Lab Presentation Theme

大湾区大学（GBU）与生成式视觉计算实验室（GVC Lab）的 **16:9 / 4:3 演示主题**，提供 **LaTeX / Beamer** 和 **HTML** 两种版本，默认支持中英混排。提供联名版和纯校徽版，采用量子蓝首尾页、无阴影的平面卡片，以及内容页右上角的简洁角标。顶部导航无底色，章节标题居中并以 `·` 分隔；点击可跳转，仅高亮当前章节。

Widescreen LaTeX / Beamer and offline HTML presentation themes for Great Bay University and GVC Lab, with bilingual typesetting and two branding modes.

## 在线预览 / Live preview

**[打开 GitHub Pages 预览首页](https://gvclab.github.io/style/)**

| 画幅 | HTML 在线演示 | HTML 离线单文件 | LaTeX 联名版 | LaTeX 纯校徽版 |
| --- | --- | --- | --- | --- |
| 16:9 宽屏 | [在线预览](https://gvclab.github.io/style/html/index.html) | [下载 HTML](https://gvclab.github.io/style/html/standalone.html) | [PDF](main.pdf) · [源码](main.tex) | [PDF](main-gbu.pdf) · [源码](main-gbu.tex) |
| 4:3 标准 | [在线预览](https://gvclab.github.io/style/html/index-4x3.html) | [下载 HTML](https://gvclab.github.io/style/html/standalone-4x3.html) | [PDF](main-4x3.pdf) · [源码](main-4x3.tex) | [PDF](main-gbu-4x3.pdf) · [源码](main-gbu-4x3.tex) |

在线预览由 GitHub Pages 提供，跟随 `main` 分支更新。离线 HTML 可从预览首页下载；直接访问上表单文件链接会在浏览器中打开，可另存为 HTML。

## HTML 版本 / HTML slides

无需 LaTeX、Node.js 或在线 CDN。下载后直接在浏览器中打开，内含九页可编辑示例，沿用量子蓝首尾页、橙色强调、平面内容块和原始 Logo。

- **单文件使用**：[16:9 standalone.html](https://github.com/GVCLab/style/raw/refs/heads/main/html/standalone.html) / [4:3 standalone-4x3.html](https://github.com/GVCLab/style/raw/refs/heads/main/html/standalone-4x3.html)，保存后双击打开；字体、Logo、CSS 和 JavaScript 均已内嵌，可离线演示。
- **编辑与复用**：下载整个仓库，打开 [html/index.html](html/index.html)，编辑页面中的 `<section class="slide">`；样式与交互分别位于 `html/theme.css` 和 `html/theme.js`。保留 `html/assets/`。
- **重新生成单文件**：在仓库根目录运行 `python3 html/build-standalone.py`，生成 16:9 和 4:3 的可编辑入口与离线单文件。
- **功能**：方向键 / 空格翻页，顶部章节跳转，`O` 总览，`F` 全屏，`B` 黑屏，触摸滑动和打印 PDF。全屏是否可用取决于浏览器支持。
- **主题设置**：页面底部“设置”可切换 GBU / GVC 联名或纯校徽、蓝 / 白封面、橙 / 琥珀强调色，以及画幅、导航、角标和总页数。保存默认值时修改 `<body>` 的 `data-*` 属性。
- **打印 PDF**：使用“打印 / PDF”，关闭页眉页脚、启用背景图形，采用 CSS 定义的 16:9 页面和无边距。

[完整 HTML 使用与编辑说明](html/README.md)

### HTML 16:9

![HTML 16:9 九页示例预览](docs/preview-html.png)

### HTML 4:3

![HTML 4:3 九页示例预览](docs/preview-html-4x3.png)

## LaTeX 效果预览 / LaTeX preview

### GBU / GVC Lab 联名版

[示例 PDF](main.pdf) · [LaTeX 源码](main.tex)

![GBU / GVC Lab 联名版的九页示例截图](docs/preview-gvc.png)

### GBU 纯校徽版

[示例 PDF](main-gbu.pdf) · [LaTeX 源码](main-gbu.tex)

![GBU 纯校徽版的九页示例截图](docs/preview-gbu.png)

## LaTeX 快速开始 / LaTeX quick start

- **Overleaf**：下载整个仓库的 ZIP 并上传，选择 **XeLaTeX**。16:9 主文件设为 `main.tex`（联名）或 `main-gbu.tex`（纯校徽）；4:3 使用 `main-4x3.tex` 或 `main-gbu-4x3.tex`。
- **本地 / Local**：安装 TeX Live（含 XeLaTeX 与 BibTeX），运行 `make` 编译四个示例，或用 `make gvc` / `make gbu` 编译 16:9，用 `make fourthree` 编译两个 4:3 示例。

中文字体按顺序选用 Noto Sans CJK SC、macOS 自带的 STHeiti（黑体-简），或 TeX Live 自带的 Fandol 黑体。macOS 回退字体采用 TrueType，生成的 PDF 会嵌入 Unicode 映射，改善预览和复制的兼容性。

## LaTeX 主题选项 / LaTeX options

在 `\usetheme[...]{GBU}` 中设置选项：

| 选项 | 默认 | 用途 |
| --- | --- | --- |
| `lab=gvc` / `lab=gbu` | `gvc` | 联名或纯校徽 |
| `lang=zh` / `lang=en` | `zh` | 图表及致谢文案语言 |
| `navbar=true` / `false` | `true` | 显示顶部章节导航 |
| `titlepage=blue` / `titlepage=white` | `blue` | 蓝底或白底封面 |
| `accent=orange` / `accent=amber` | `orange` | 强调色 |
| `cornerlogo=true` / `all` / `false` | `true` | 默认只在内容页和致谢页显示角标；也可全开或关闭 |
| `totalframes=true` / `false` | `true` | 页脚是否显示总页数 |
| `sectionpage=true` / `false` | `false` | 是否自动插入章节过渡页 |
| `logo=...` / `outrologo=...` | 内置标志 | 自定义封面或封底 Logo |

蓝底内容页使用 `darkframes` 环境；用 `\makethankyou` 和 `\makeoutro` 插入致谢页和封底。

版式参考 [Masaryk University Archives 的 mubeamer 模板](https://www.overleaf.com/latex/templates/a-beamer-theme-for-the-university-archives-at-the-masaryk-university-in-brno/fybckyrchprp)。标志素材来自 GVC Lab 和[大湾区大学标识规范](https://www.gbu.edu.cn/about_us.html#bsxt)，请遵守各自的使用规范。

## GitHub Pages 部署

仓库设置为从 `main` 分支根目录发布。根目录 `index.html` 为双画幅选择页，`.nojekyll` 保证静态文件直接发布。修改 HTML 源码后先运行 `python3 html/build-standalone.py`，再提交页面及生成文件；推送后等待 Pages 构建完成。
