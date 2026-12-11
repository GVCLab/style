const {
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
} = require("./theme.cjs");

module.exports = function addSlides(pres, aspect) {
  const wide = aspect === "16x9",
    W = wide ? 1280 : 960,
    body = wide ? 28 : 26;
  // 1 — cover
  let s = pres.addSlide({ masterName: "GBU-GVC Blue cover" });
  img(
    s,
    BRAND === "gvc" ? "gbu-gvclab-logo-light.png" : "gbu-logo-outro.png",
    57,
    58,
    wide ? 72 : 65,
  );
  text(
    s,
    "生成式视觉计算：从图像到视频",
    57,
    wide ? 218 : 215,
    W - 114,
    76,
    wide ? 48 : 42,
    { bold: true, color: C.white, objectName: "Presentation title" },
  );
  text(
    s,
    "Generative Visual Computing: From Images to Video",
    57,
    wide ? 288 : 286,
    W - 114,
    60,
    wide ? 30 : 27,
    { color: C.silver, objectName: "Presentation subtitle" },
  );
  rule(s, W, wide ? 375 : 370);
  text(s, "报告人", 57, 425, W - 114, 37, 25, {
    bold: true,
    color: C.white,
    objectName: "Presenter",
  });
  text(s, "your.name@gbu.edu.cn", 57, 460, W - 114, 34, 25, {
    bold: true,
    color: C.white,
    objectName: "Presenter email",
  });
  text(
    s,
    BRAND === "gvc"
      ? "大湾区大学 · 生成式视觉计算实验室（GVC Lab）"
      : "大湾区大学 · Great Bay University",
    57,
    525,
    W - 114,
    36,
    wide ? 21 : 20,
    { color: C.silver, objectName: "Affiliation" },
  );
  text(s, "2026 年 12 月 10 日", 57, 585, W - 114, 38, 23, {
    color: C.silver,
    objectName: "Date",
  });
  notes(s, "封面报告人和日期为供替换的模板示例。");
  // 2 — text hierarchy and editable equation
  s = content(pres, W, "从单帧到连续视频", 0, "任务与研究目标");
  text(
    s,
    [
      { text: "任务：", options: { color: C.ink } },
      { text: "以参考图像为条件，生成具有" },
      { text: "时间一致性", options: { color: C.alert, bold: true } },
      { text: "的视频。" },
    ],
    57,
    225,
    W - 114,
    48,
    body,
  );
  bullet(s, "保持角色外观与场景结构", 85, 279, W - 142, body);
  bullet(s, "控制跨帧运动与细节", 85, 327, W - 142, body);
  bullet(s, "使用姿态或轨迹作为运动条件", 131, 375, W - 188, wide ? 26 : 24);
  bullet(s, "按片段生成，并对齐相邻片段", 177, 421, W - 234, wide ? 24 : 22);
  text(
    s,
    [
      { text: "1.  ", options: { color: C.ink } },
      { text: "以扩散模型为基线 " },
      { text: "[2]", options: { color: C.ink, hyperlink: { slide: 7 } } },
    ],
    77,
    481,
    W - 134,
    42,
    body,
  );
  text(
    s,
    [
      { text: "1.1  ", options: { color: C.ink } },
      { text: "预测扰动并优化重建目标" },
    ],
    125,
    525,
    W - 182,
    42,
    wide ? 26 : 24,
  );
  text(
    s,
    [
      { text: "ℒ = 𝔼[‖ε − ε" },
      { text: "θ", options: { subscript: true } },
      { text: "(x" },
      { text: "t", options: { subscript: true } },
      { text: ", t)‖" },
      { text: "2", options: { subscript: true } },
      { text: "2", options: { superscript: true } },
      { text: "]" },
    ],
    57,
    589,
    W - 114,
    58,
    32,
    {
      align: "center",
      fontFace: "Cambria Math",
      objectName: "Editable equation text",
    },
  );
  // 3 — three native block shapes
  s = content(pres, W, "方法与约束", 0);
  const cards = [
    [
      "研究问题",
      "如何在长序列中兼顾角色一致性、画面质量和推理延迟？",
      C.light,
      C.ink,
      C.ink,
    ],
    [
      "示例：流式肖像动画",
      "以单张肖像和连续运动信号驱动视频生成，例如 PersonaLive。",
      C.example,
      C.gray,
      "4C4C4C",
    ],
    [
      "评价时的注意事项",
      "帧率不能代替首帧延迟；两个指标应分别报告。",
      C.warm,
      C.orange,
      C.alert,
    ],
  ];
  cards.forEach(([title, copy, fill, border, color], i) => {
    const y = 204 + i * 118;
    rect(s, 57, y, W - 114, 104, fill, null, "Editable content block");
    rect(s, 57, y, 6, 104, border, null, "Block accent");
    text(s, title, 82, y + 10, W - 164, 35, 26, {
      bold: true,
      color,
      objectName: "Block title",
    });
    text(s, copy, 82, y + 48, W - 164, 47, wide ? 27 : 24, {
      objectName: "Block body",
    });
  });
  footnote(s, W, "实验室主页：https://gvclab.github.io");
  // 4 — native shapes and native connectors
  s = content(pres, W, "推理流程", 0);
  const nw = wide ? 195 : 160,
    gap = wide ? 48 : 30,
    total = 4 * nw + 3 * gap,
    start = (W - total) / 2;
  [
    "条件输入\nReference",
    "特征编码\nEncoder",
    "流式去噪\nDenoiser",
    "帧输出\nVideo",
  ].forEach((label, i) => {
    const x = start + i * (nw + gap);
    rect(s, x, 320, nw, 116, C.light, C.blue, "Flow stage " + (i + 1));
    text(s, label, x + 8, 337, nw - 16, 80, wide ? 27 : 25, {
      align: "center",
      objectName: "Editable flow label",
    });
    if (i < 3)
      line(s, x + nw, 378, gap, i === 2 ? C.orange : C.blue, 1.4, true);
  });
  text(
    s,
    [
      { text: "图：", options: { color: C.ink } },
      { text: "流式视频生成的概念流程。" },
    ],
    57,
    465,
    W - 114,
    46,
    25,
    { align: "center", objectName: "Figure caption" },
  );
  footnote(s, W, "流程仅用于展示版式，不代表具体论文的完整架构。");
  // 5 — native PowerPoint table, not text boxes or an image
  s = content(pres, W, "结果对比", 1, "排版示例，非实测结果");
  const tw = wide ? 920 : 846,
    col = wide ? [230, 310, 190, 190] : [184, 282, 190, 190];
  const rows = [
    ["方法", "首帧延迟（ms）", "帧率（fps）", "显存（GB）"],
    ["离线基线", "640", "12", "11.4"],
    ["分段推理", "310", "20", "8.3"],
    ["流式推理", "180", "28", "7.6"],
  ].map((row, i) =>
    row.map((v, j) => ({
      text: v,
      options: {
        bold: i === 0 || (i === 3 && j > 0),
        align: j === 0 ? "left" : "right",
        color: C.black,
        border: [
          { pt: 0, color: "FFFFFF" },
          { pt: 0, color: "FFFFFF" },
          { pt: i === 0 ? 1.1 : 0, color: i === 0 ? "222222" : "FFFFFF" },
          { pt: 0, color: "FFFFFF" },
        ],
      },
    })),
  );
  s.addTable(rows, {
    x: I((W - tw) / 2),
    y: I(270),
    w: I(tw),
    h: I(232),
    colW: col.map(I),
    rowH: I(58),
    margin: [6, 8, 6, 8],
    fontFace: font,
    fontSize: pt(wide ? 26 : 24),
    color: C.black,
    fill: { color: C.white },
    border: { pt: 0, color: C.white },
    valign: "mid",
    autoPage: false,
    objectName: "Editable results table",
  });
  text(
    s,
    [
      { text: "表：", options: { color: C.ink } },
      { text: "虚构数据，仅用于演示表格版式。" },
    ],
    57,
    530,
    W - 114,
    49,
    wide ? 25 : 24,
    { align: "center", objectName: "Table caption" },
  );
  notes(
    s,
    "本页所有表格数值为虚构数据，仅演示格式，不能用作实验结果。双击单元格即可修改。",
  );
  // 6 — dark body slide
  s = content(pres, W, "三个值得关注的问题", 1, "Takeaways", true);
  [
    ["看起来像谁？", "衡量长序列中的角色一致性。"],
    ["什么时候能看到？", "分别报告首帧延迟与持续帧率。"],
    ["在哪些条件下失效？", "展示快速运动与遮挡场景。"],
  ].forEach(([lead, copy], i) => {
    rect(s, 85, 337 + i * 67, 9, 9, C.white, null, "Editable square bullet");
    text(
      s,
      [
        { text: lead, options: { color: "FF8552", bold: true } },
        { text: copy, options: { color: C.white } },
      ],
      112,
      320 + i * 67,
      W - 169,
      62,
      wide ? 28 : 26,
      { objectName: "Takeaway" },
    );
  });
  // 7 — references
  s = content(pres, W, "参考文献", 2);
  text(s, "[1]", 57, wide ? 269 : 238, 52, 45, wide ? 27 : 25, {
    color: C.ink,
  });
  text(
    s,
    [
      { text: "GVC Lab. " },
      {
        text: "PersonaLive: Expressive Portrait Image Animation for Live Streaming.",
        options: { italic: true },
      },
      {
        text: "\nhttps://github.com/GVCLab/PersonaLive",
        options: {
          hyperlink: { url: "https://github.com/GVCLab/PersonaLive" },
          color: C.black,
        },
      },
    ],
    117,
    wide ? 266 : 235,
    W - 174,
    wide ? 108 : 145,
    wide ? 27 : 25,
    { valign: "top", objectName: "Reference 1" },
  );
  text(s, "[2]", 57, wide ? 402 : 412, 52, 45, wide ? 27 : 25, {
    color: C.ink,
  });
  text(
    s,
    [
      {
        text: "Jonathan Ho, Ajay Jain, and Pieter Abbeel. “Denoising Diffusion Probabilistic Models.” In: ",
      },
      {
        text: "Advances in Neural Information Processing Systems.",
        options: { italic: true },
      },
      { text: " Vol. 33. 2020, pp. 6840–6851." },
    ],
    117,
    wide ? 400 : 410,
    W - 174,
    wide ? 150 : 190,
    wide ? 27 : 25,
    { valign: "top", objectName: "Reference 2" },
  );
  // 8 — thank you
  s = pres.addSlide({ masterName: "GBU-GVC Thank you" });
  text(s, "感谢聆听！欢迎交流与提问。", 57, 331, W - 114, 66, 30, {
    align: "center",
    objectName: "Thank you message",
  });
  notes(s);
  // 9 — outro
  s = pres.addSlide({ masterName: "GBU-GVC Blue outro" });
  img(s, "gbu-logo-outro.png", 57, 260, 70);
  rule(s, W, 390);
  text(
    s,
    BRAND === "gvc"
      ? "GVC Lab · 生成式视觉计算实验室"
      : "大湾区大学 · Great Bay University",
    57,
    426,
    W - 114,
    45,
    27,
    { color: C.silver, objectName: "Closing affiliation" },
  );
  const url =
    BRAND === "gvc" ? "https://gvclab.github.io" : "https://www.gbu.edu.cn";
  text(s, url, 57, 472, W - 114, 45, 27, {
    color: C.silver,
    objectName: "Closing URL",
  });
  notes(s);
};
