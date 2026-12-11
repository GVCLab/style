# GBU / GVC Lab 演示主题

![GBU / GVC Lab 三格式、双画幅示意图](docs/theme-overview.png)

大湾区大学（GBU）与 GVC Lab 的中英双语演示主题，提供 **LaTeX、HTML、可编辑 PowerPoint** 三种格式，以及 **16:9 / 4:3** 两种画幅。沿用量子蓝（`#0E00B2`）、橙色强调（`#FF4A05`）、平面内容块和居中章节导航。

**[在线预览首页](https://gvclab.github.io/style/)**

| 画幅 | HTML 演示 | 可编辑 PPTX | LaTeX 联名版 | LaTeX 纯校徽版 |
| --- | --- | --- | --- | --- |
| 16:9 | [在线](https://gvclab.github.io/style/html/index.html) · [离线](html/standalone.html) | [下载 PPTX](pptx/GBU-GVC-16x9.pptx) | [PDF](docs/pdf/main.pdf) · [源码](latex/main.tex) | [PDF](docs/pdf/main-gbu.pdf) · [源码](latex/main-gbu.tex) |
| 4:3 | [在线](https://gvclab.github.io/style/html/index-4x3.html) · [离线](html/standalone-4x3.html) | [下载 PPTX](pptx/GBU-GVC-4x3.pptx) | [PDF](docs/pdf/main-4x3.pdf) · [源码](latex/main-4x3.tex) | [PDF](docs/pdf/main-gbu-4x3.pdf) · [源码](latex/main-gbu-4x3.tex) |

HTML、PPTX 均可下载后离线使用；表格数字为虚构的排版示例。

## 使用与编辑

- **[HTML](html/README.md)**：直接打开 `html/index.html`；方向键翻页，`O` 总览，`F` 全屏。“设置”支持切换画幅和品牌。
- **[PowerPoint](pptx/README.md)**：打开对应 `.pptx`，复制示例页后修改。文字、表格、流程图和连接线均可编辑，Logo 使用官方原图。
- **[LaTeX](latex/README.md)**：Overleaf 上传整个仓库，选择 XeLaTeX 和 `latex/main*.tex` 入口。

## 代码结构

```text
assets/           共享 Logo 和字体，各格式不再重复存放
latex/            四个入口、Beamer 主题、参考文献与共享示例内容
html/             HTML 模板、样式、交互及生成的双比例离线版
pptx/             PowerPoint 主题绘制、页面内容和生成入口
scripts/          HTML 打包等构建脚本
docs/             主题示意图、截图与 pdf/ 下的四个 PDF 预览
index.html        GitHub Pages 画幅选择页
```

## 构建

下载即用无需构建。修改源码后，在仓库根目录按需运行：

```sh
make html         # Python 3，无第三方 Python 依赖
npm ci            # 首次生成 PPTX 前安装 Node.js 依赖
make pptx         # Node.js + LibreOffice，生成两个 PPTX
make latex        # XeLaTeX + BibTeX，生成四个 PDF 到 docs/pdf/
```

`make all` 构建全部格式。HTML 的 `index-4x3.html`、`standalone*.html` 均由 `html/index.html` 派生，请修改源文件后重新构建。LaTeX 编译中间文件位于 `.build/latex/`，`make clean` 可清理。GitHub Pages 从 `main` 根目录发布，原有在线预览地址保持不变。

## 预览

[HTML 16:9](docs/preview-html.png) · [HTML 4:3](docs/preview-html-4x3.png) · [PPTX 16:9](docs/preview-pptx-16x9.png) · [PPTX 4:3](docs/preview-pptx-4x3.png)

![GBU / GVC Lab 主题预览](docs/preview-gvc.png)

版式参考 [Masaryk University Archives 的 mubeamer 模板](https://www.overleaf.com/latex/templates/a-beamer-theme-for-the-university-archives-at-the-masaryk-university-in-brno/fybckyrchprp)。标志素材来自 GVC Lab 与[大湾区大学标识规范](https://www.gbu.edu.cn/about_us.html#bsxt)，请遵守各自的使用规范；PT Sans 字体许可附于 `assets/fonts/`。
