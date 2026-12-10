# GBU / GVC Lab Beamer Theme

大湾区大学（GBU）与生成式视觉计算实验室（GVC Lab）的 **16:9 Beamer 主题**，默认支持中英混排。提供联名版和纯校徽版，采用量子蓝首尾页、无阴影的平面卡片，以及内容页右上角的简洁角标。顶部导航无底色，章节标题居中并以 `·` 分隔；点击可跳转，仅高亮当前章节。

A widescreen Beamer theme for Great Bay University and GVC Lab, with bilingual typesetting and two ready-to-use examples.

## 效果预览 / Preview

### GBU / GVC Lab 联名版

[示例 PDF](main.pdf) · [LaTeX 源码](main.tex)

![GBU / GVC Lab 联名版的九页示例截图](docs/preview-gvc.png)

### GBU 纯校徽版

[示例 PDF](main-gbu.pdf) · [LaTeX 源码](main-gbu.tex)

![GBU 纯校徽版的九页示例截图](docs/preview-gbu.png)

## 快速开始 / Quick start

- **Overleaf**：下载整个仓库的 ZIP 并上传，选择 **XeLaTeX**，主文件设为 `main.tex`（联名）或 `main-gbu.tex`（纯校徽）。
- **本地 / Local**：安装 TeX Live（含 XeLaTeX 与 BibTeX），运行 `make` 编译两个版本，或用 `make gvc` / `make gbu` 单独编译。

中文字体按顺序选用 Noto Sans CJK SC、macOS 自带的 STHeiti（黑体-简），或 TeX Live 自带的 Fandol 黑体。macOS 回退字体采用 TrueType，生成的 PDF 会嵌入 Unicode 映射，改善预览和复制的兼容性。

## 主题选项 / Options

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
