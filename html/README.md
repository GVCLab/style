# GBU / GVC Lab HTML 演示主题

依据 [GVCLab/style](https://github.com/GVCLab/style) 的 `9db631f45c6b60d3f413d2ace90dd44814ffbebc` 制作。提供 16:9 和 4:3 两种画幅，保留量子蓝（#0E00B2）、橙色强调（#FF4A05）、居中章节导航、平面内容块和原始标志素材。示例内容沿用原仓库九页，表格数字明确为虚构排版数据。

## 在线预览

[预览首页](https://gvclab.github.io/style/) · [16:9](https://gvclab.github.io/style/html/index.html) · [4:3](https://gvclab.github.io/style/html/index-4x3.html)

“设置”中切换画幅会重新排版，图片和 Logo 保持原比例。打印页面跟随当前选择的画幅。也可给任一 HTML 入口添加 `?aspect=4:3` 或 `?aspect=16:9`。

## 使用

双击 `index.html`（16:9）或 `index-4x3.html`（4:3），无需安装依赖或启动服务器。分享多文件版本时保留根目录 `assets/` 和 `html/`；也可在仓库根目录运行 `python3 scripts/build-html.py`，生成同目录的 `standalone.html`（16:9）、`standalone-4x3.html`（4:3）和可编辑的 `index-4x3.html`，所有样式、脚本、Logo 和英文字体均内嵌，单个文件即可离线演示。

- 左右方向键、空格、PageUp / PageDown：翻页
- Home / End：首页 / 末页
- O：总览，点击缩略图或聚焦后按 Enter 进入该页
- F：全屏；B：黑屏；?：帮助；Esc：退出总览、黑屏或弹窗
- 触摸屏可左右滑动。顶部章节标题支持点击跳转。
- “设置”可即时切换品牌、封面、强调色、导航、角标和总页数。临时切换不会写回文件。
- “打印 / PDF”使用浏览器打印。选择保存为 PDF，关闭页眉页脚，使用跟随当前画幅的 CSS 页面、无边距，并开启背景图形。

## 编辑内容

修改 `index.html` 中的文字。一个 `<section class="slide">` 对应一张幻灯片，复制该元素即可添加页面。ID、页码、总页数和导航由脚本生成。`data-section="章节名"` 指定所属章节，相同名称会归为同一节。

```html
<section class="slide" data-section="研究方法">
  <h2>本页标题</h2>
  <h3>可选副标题</h3>
  <div class="content">
    <p>可编辑正文，<span class="alert">突出重点</span>。</p>
  </div>
</section>
```

常用版式：`.cover` 封面、`.dark` 蓝底内容页、`.thanks` 致谢、`.outro` 封底；内容块使用 `.card`、`.card.example`、`.card.warning`。`.footnote` 为脚注。标题和角标应保留足够间距。16:9 画布为 1280 × 720，4:3 画布为 960 × 720，浏览器整体缩放而不重排正文；新增大量内容时应拆页。

默认设置位于 `<body>` 的 `data-*` 属性：

| 属性 | 可选值 |
| --- | --- |
| data-aspect | 16:9 / 4:3 |
| data-lab | gvc / gbu |
| data-cover | blue / white |
| data-accent | orange / amber |
| data-navbar | true / false |
| data-cornerlogo | true / false |
| data-totalframes | true / false |
| data-author / data-short-title / data-date | 页脚文字 |

页面封面正文的报告人、日期和单位需在封面元素中编辑。页脚内容通过 body 属性设置。若修改页序，需同步修正正文中手写的 `#slide-N` 引用。可自行在主题中添加 `<img>`、`<video controls>`、SVG 或其他 HTML 元素；离线文件应使用本地素材。新增素材若要内嵌到单文件，需要扩展打包脚本。

## 文件

- `index.html` / `index-4x3.html`：16:9 / 4:3 可编辑的九页示例（修改 16:9 源文件后运行生成脚本同步两种比例）
- `theme.css`：配色、字体、布局、总览与打印样式
- `theme.js`：导航、翻页、主题切换、全屏和触摸支持
- `../assets/`：各格式共享的 Logo 与字体（英文字体位于 `fonts/`）
- `scripts/build-html.py`：离线单文件生成脚本（仅 Python 标准库）

中文字体按系统顺序回退至 Noto Sans CJK SC / PingFang SC / Microsoft YaHei / sans-serif，未内嵌中文字库，跨系统字形和换行可能略有差异。公式示例使用原生 HTML 上下标，复杂 LaTeX 公式可另接本地 MathJax 或 KaTeX。本主题未引入在线 CDN。

标志来源和使用规范沿用原仓库：GVC Lab 与大湾区大学标识规范（https://www.gbu.edu.cn/about_us.html#bsxt）。原仓库说明版式参考 Masaryk University Archives 的 mubeamer 模板。HTML 版本为重新实现，未声称逐像素匹配或覆盖全部 Beamer 功能。

## 验证范围

2026-12-11：Chrome 中检查九页渲染、图片和字体加载、键盘翻页、章节跳转、总览和四种品牌 / 封面组合。单文件版本在 390 × 844 触摸视口与离线网络模拟下通过资源及控件尺寸检查。通过 Chrome 实际打印为九页 960 × 540 pt 的 16:9 PDF，并渲染检查输出。尚未在 Safari、Firefox 或其他操作系统实测。

新增画幅验证：两种 HTML 画幅均检查九页边界及画幅切换；4:3 实际打印为九页 720 × 540 pt 的 PDF，并渲染检查页面。对应的 GBU / GVC 两个 4:3 LaTeX PDF 均编译为九页。
