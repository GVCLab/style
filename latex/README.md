# LaTeX / Beamer

本目录的四个入口共享 `example.tex` 的示例内容：

| 入口 | 品牌 | 比例 |
| --- | --- | --- |
| `main.tex` | GBU / GVC Lab | 16:9 |
| `main-gbu.tex` | GBU | 16:9 |
| `main-4x3.tex` | GBU / GVC Lab | 4:3 |
| `main-gbu-4x3.tex` | GBU | 4:3 |

Overleaf：上传整个仓库，编译器设为 **XeLaTeX**，选择 `latex/main*.tex` 中的对应入口为主文件。本地以仓库根目录为工作目录运行 `make latex`；也可使用 `make gvc`、`make gbu` 或 `make fourthree`。

修改 `latex/example.tex` 的报告信息和示例内容。主题由标准 Beamer 模块组成：`beamerthemeGBU.sty` 加上 color / font / inner / outer 四个模块。公共 Logo 位于根目录 `assets/`。PDF 输出到 `docs/pdf/`，编译中间文件位于 `.build/latex/`。

## 主题选项

在 `\usetheme[...]{GBU}` 中配置：

| 选项 | 默认 | 用途 |
| --- | --- | --- |
| `lab=gvc` / `lab=gbu` | `gvc` | 联名或纯校徽 |
| `lang=zh` / `lang=en` | `zh` | 图表及致谢文案语言 |
| `navbar=true` / `false` | `true` | 顶部章节导航 |
| `titlepage=blue` / `white` | `blue` | 蓝底或白底封面 |
| `accent=orange` / `amber` | `orange` | 强调色 |
| `cornerlogo=true` / `all` / `false` | `true` | 内容页角标、全开或关闭 |
| `totalframes=true` / `false` | `true` | 显示总页数 |
| `sectionpage=true` / `false` | `false` | 插入章节过渡页 |
| `logo=...` / `outrologo=...` | 内置 | 自定义首尾 Logo |

`darkframes` 环境用于蓝底内容页，`\makethankyou` / `\makeoutro` 用于致谢和封底。

中文字体依次回退到 Noto Sans CJK SC、macOS 的 STHeiti、TeX Live 的 Fandol。macOS 回退字体使用 TrueType 和 Unicode 映射。自行在其他目录复用主题时，将本目录加入 TeX 搜索路径，并保留 `assets/` 路径，或通过主题选项指定 Logo。
