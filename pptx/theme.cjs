const path = require("path");
const fs = require("fs");
const sharp = require("sharp");
const C = {
  blue: "0E00B2",
  ink: "0D00B2",
  orange: "FF4A05",
  alert: "DF3E00",
  silver: "D2D3CF",
  gray: "828282",
  light: "F0EFFA",
  example: "F5F5F5",
  warm: "FFF0E9",
  black: "171717",
  white: "FFFFFF",
};
const font = "Arial Unicode MS";
const I = (n) => n / 96;
const pt = (n) => Math.round(n * 0.75 * 2) / 2;
const assetMeta = {};
const ASSETS = path.join(__dirname, "../assets");
const BRAND = process.env.GVC_BRAND === "gbu" ? "gbu" : "gvc";
function rich(value, options = {}) {
  const source =
    typeof value === "string" ? [{ text: value, options: {} }] : value;
  return source.flatMap((run) =>
    (
      run.text.match(
        /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]+|[^\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]+/g,
      ) || []
    ).map((text) => ({
      text,
      options: {
        fontFace: /[\u2e80-\u9fff\uf900-\ufaff]/.test(text) ? font : "PT Sans",
        ...structuredClone(options),
        ...structuredClone(run.options),
      },
    })),
  );
}
function text(slide, value, x, y, w, h, size = 28, opts = {}) {
  const { hyperlink, ...boxOptions } = opts;
  const runOptions = {
    ...(opts.fontFace ? { fontFace: opts.fontFace } : {}),
    ...(hyperlink ? { hyperlink, underline: false } : {}),
  };
  slide.addText(rich(value, runOptions), {
    x: I(x),
    y: I(y),
    w: I(w),
    h: I(h),
    fontFace: font,
    fontSize: pt(size),
    margin: 0,
    breakLine: false,
    color: C.black,
    valign: "mid",
    align: "left",
    lang: "zh-CN",
    fit: "resize",
    ...boxOptions,
  });
}
function rect(
  slide,
  x,
  y,
  w,
  h,
  fill,
  line = null,
  name = "Editable rectangle",
) {
  slide.addShape("rect", {
    x: I(x),
    y: I(y),
    w: I(w),
    h: I(h),
    fill: { color: fill },
    line: { color: line || fill, width: line ? 1 : 0 },
    objectName: name,
  });
}
function line(slide, x, y, w, color = C.silver, width = 0.7, arrow = false) {
  slide.addShape("line", {
    x: I(x),
    y: I(y),
    w: I(w),
    h: 0,
    line: {
      color,
      width,
      ...(arrow ? { beginArrowType: "none", endArrowType: "triangle" } : {}),
    },
    objectName: arrow ? "Editable flow connector" : "Editable divider",
  });
}
function img(slide, name, x, y, h) {
  const m = assetMeta[name];
  slide.addImage({
    path: path.join(ASSETS, name),
    x: I(x),
    y: I(y),
    w: I((h * m.width) / m.height),
    h: I(h),
    altText: name,
    objectName: "Official brand logo",
  });
}
function rule(slide, W, y) {
  rect(slide, 57, y - 9, 19, 19, C.orange);
  line(slide, 86, y, W - 143);
}
function notes(slide, extra = "") {
  slide.addNotes(
    "GBU / GVC Lab 可编辑演示模板。示例内容沿用 GVCLab/style。文字、表格、图形与流程连接线均为原生对象，Logo 为官方原图。可复制本页更换内容；在“视图 > 幻灯片母版”修改公共 Logo 和页脚。章节导航为页内超链接，增删或重排页面后请检查跳转目标。" +
      extra,
  );
}
function nav(slide, W, active, dark = false) {
  const items = [
    ["研究背景", 2],
    ["实验与讨论", 5],
    ["参考文献", 7],
  ];
  const positions = [W / 2 - 220, W / 2 - 45, W / 2 + 130];
  items.forEach(([label, target], i) => {
    text(slide, label, positions[i], 9, 120, 24, 16, {
      color:
        active === i ? (dark ? C.white : C.ink) : dark ? "938ADD" : "999999",
      bold: active === i,
      align: "center",
      ...(dark ? {} : {hyperlink: { slide: target, tooltip: "转到" + label }}),
      objectName: "Section navigation: " + label,
    });
    if (i < 2)
      text(slide, "·", positions[i] + 130, 9, 30, 24, 16, {
        color: dark ? "938ADD" : "999999",
        align: "center",
      });
  });
}
function masterImage(name, x, y, h) {
  const m = assetMeta[name];
  return {
    image: {
      path: path.join(ASSETS, name),
      x: I(x),
      y: I(y),
      w: I((h * m.width) / m.height),
      h: I(h),
      altText: "Official GBU / GVC Lab mark",
    },
  };
}
function defineMasters(pres, W) {
  const corner = BRAND === "gvc" ? "gbu-gvc-mini.png" : "gbu-mini.png",
    lightCorner =
      BRAND === "gvc" ? "gbu-gvc-mini-light.png" : "gbu-mini-light.png";
  for (const [name, dark] of [
    ["GBU-GVC Content", false],
    ["GBU-GVC Dark content", true],
  ]) {
    const color = dark ? C.white : C.ink;
    pres.defineSlideMaster({
      title: name,
      background: { color: dark ? C.blue : C.white },
      objects: [
        masterImage(
          dark ? lightCorner : corner,
          W - 57 - (37 * assetMeta[corner].width) / assetMeta[corner].height,
          49,
          37,
        ),
        {
          text: {
            text: "报告人 · 生成式视频研究 · 2026 年 12 月 10 日",
            options: {
              x: I(57),
              y: I(682),
              w: I(W - 280),
              h: I(24),
              fontFace: font,
              fontSize: 10.5,
              color,
              margin: 0,
            },
          },
        },
        {
          text: {
            text: "/ 9",
            options: {
              x: I(W - 99),
              y: I(682),
              w: I(42),
              h: I(24),
              fontFace: "PT Sans",
              fontSize: 10.5,
              color,
              margin: 0,
              align: "left",
            },
          },
        },
        {
          placeholder: {
            options: {
              name: "Slide title",
              type: "title",
              x: I(57),
              y: I(55),
              w: I(W - 230),
              h: I(55),
              fontFace: font,
              fontSize: pt(W === 960 ? 34 : 36),
              bold: true,
              color,
              align: "left",
              margin: 0,
            },
          },
        },
      ],
      slideNumber: {
        x: I(W - 145),
        y: I(682),
        w: I(40),
        h: I(24),
        fontFace: "PT Sans",
        fontSize: 10.5,
        color,
        margin: 0,
        align: "right",
      },
    });
  }
  pres.defineSlideMaster({
    title: "GBU-GVC Blue cover",
    background: { color: C.blue },
    objects: [],
  });
  pres.defineSlideMaster({
    title: "GBU-GVC Thank you",
    background: { color: C.white },
    objects: [
      masterImage(
        corner,
        W - 57 - (37 * assetMeta[corner].width) / assetMeta[corner].height,
        49,
        37,
      ),
    ],
  });
  pres.defineSlideMaster({
    title: "GBU-GVC Blue outro",
    background: { color: C.blue },
    objects: [],
  });
}
function content(pres, W, title, section, subtitle = "", dark = false) {
  const slide = pres.addSlide({
    masterName: dark ? "GBU-GVC Dark content" : "GBU-GVC Content",
  });
  slide.addText(rich(title), {
    placeholder: "Slide title",
    objectName: "Slide title",
    align: "left",
    margin: 0,
  });
  nav(slide, W, section, dark);
  if (subtitle)
    text(slide, subtitle, 57, 116, W - 190, 45, W === 960 ? 26 : 28, {
      bold: true,
      color: dark ? C.white : C.ink,
      objectName: "Slide subtitle",
    });
  notes(slide);
  return slide;
}
function bullet(
  slide,
  txt,
  x,
  y,
  w,
  size = 28,
  color = C.black,
  bulletColor = C.ink,
) {
  rect(slide, x, y + 15, 9, 9, bulletColor, null, "Editable square bullet");
  text(slide, txt, x + 27, y, w - 27, 44, size, {
    color,
    objectName: "Bullet text",
  });
}
function footnote(slide, W, value) {
  line(slide, 57, 624, (W - 114) * 0.4, C.black, 0.5);
  text(slide, value, 57, 632, W - 114, 37, 18, { objectName: "Footnote" });
}

async function loadAssets() {
  for (const f of fs.readdirSync(ASSETS).filter((f) => f.endsWith(".png")))
    assetMeta[f] = await sharp(path.join(ASSETS, f)).metadata();
}
module.exports = {
  C,
  I,
  pt,
  font,
  BRAND,
  rich,
  text,
  rect,
  line,
  img,
  rule,
  notes,
  nav,
  defineMasters,
  content,
  bullet,
  footnote,
  loadAssets,
};
