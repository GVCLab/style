const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
const { I, font, BRAND, defineMasters, loadAssets } = require("./theme.cjs");
const addSlides = require("./slides.cjs");
const finalize = require("./office.cjs");

(async () => {
  await loadAssets();
  const scratch = path.join(__dirname, "../.build");
  fs.mkdirSync(scratch, { recursive: true });
  const raw = fs.mkdtempSync(path.join(scratch, "pptx-"));
  try {
    for (const aspect of ["16x9", "4x3"]) {
      const wide = aspect === "16x9",
        W = wide ? 1280 : 960;
      const pres = new pptxgen();
      pres.defineLayout({ name: "GBU", width: I(W), height: 7.5 });
      pres.layout = "GBU";
      pres.author = "GBU / GVC Lab";
      pres.company = "Great Bay University";
      pres.lang = "zh-CN";
      pres.subject = "Editable GBU / GVC Lab presentation theme";
      pres.title = "GBU / GVC Lab · " + (wide ? "16:9" : "4:3") + " 演示模板";
      pres.theme = { headFontFace: font, bodyFontFace: font };
      defineMasters(pres, W);
      addSlides(pres, aspect);
      const file = path.join(
        process.env.GVC_PPTX_OUTPUT || __dirname,
        `GBU-${BRAND === "gvc" ? "GVC" : "Only"}-${aspect}.pptx`,
      );
      const rawFile = path.join(raw, path.basename(file));
      await pres.writeFile({ fileName: rawFile });
      await finalize(rawFile, file);
      console.log(file);
    }
  } finally {
    fs.rmSync(raw, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
