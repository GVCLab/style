const fs = require("fs");
const JSZip = require("jszip");
const path = require("path");
const { execFileSync } = require("child_process");
const { C } = require("./theme.cjs");

module.exports = async function finalize(file, destination) {
  // Set the Office theme palette too, so newly inserted objects use GBU colors.
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const colors = {
    dk1: C.black,
    lt1: C.white,
    dk2: "0D1142",
    lt2: C.light,
    accent1: C.blue,
    accent2: C.orange,
    accent3: C.gray,
    accent4: "8000C4",
    accent5: C.silver,
    accent6: "A47820",
    hlink: C.blue,
    folHlink: "8000C4",
  };
  for (const name of Object.keys(zip.files).filter((n) =>
    /^ppt\/theme\/theme\d+\.xml$/.test(n),
  )) {
    let xml = await zip.file(name).async("string");
    xml = xml.replace(
      /<a:clrScheme[^>]*>[\s\S]*?<\/a:clrScheme>/,
      '<a:clrScheme name="GBU / GVC Lab">' +
        Object.entries(colors)
          .map(
            ([key, color]) =>
              `<a:${key}><a:srgbClr val="${color}"/></a:${key}>`,
          )
          .join("") +
        "</a:clrScheme>",
    );
    xml = xml.replace(
      /(<a:(?:majorFont|minorFont)>)[\s\S]*?(<\/a:(?:majorFont|minorFont)>)/g,
      '$1<a:latin typeface="PT Sans"/><a:ea typeface="Arial Unicode MS"/><a:cs typeface="PT Sans"/>$2',
    );
    zip.file(name, xml);
  }
  // Keep section links visually quiet, like the HTML and Beamer navigation.
  for (const name of Object.keys(zip.files).filter((n) =>
    /^ppt\/slides\/slide\d+\.xml$/.test(n),
  )) {
    let xml = await zip.file(name).async("string");
    xml = xml.replace(
      /<a:rPr([^>]*)>([\s\S]*?)<\/a:rPr>/g,
      (all, attr, inside) =>
        inside.includes("<a:hlinkClick")
          ? "<a:rPr" +
            attr.replace(/ u="[^"]*"/g, "") +
            ' u="none">' +
            inside +
            "</a:rPr>"
          : all,
    );
    zip.file(name, xml);
  }
  let presentation = await zip.file("ppt/presentation.xml").async("string");
  const notesMaster = presentation.match(
    /<p:notesMasterIdLst>[\s\S]*?<\/p:notesMasterIdLst>/,
  )?.[0];
  if (notesMaster)
    presentation = presentation
      .replace(notesMaster, "")
      .replace("</p:sldMasterIdLst>", "</p:sldMasterIdLst>" + notesMaster);
  zip.file("ppt/presentation.xml", presentation);
  fs.writeFileSync(
    file,
    await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }),
  );
  // Normalize the OOXML package while preserving editable Office objects.
  execFileSync(
    process.env.SOFFICE || "soffice",
    [
      "--headless",
      "--convert-to",
      "pptx",
      "--outdir",
      path.dirname(destination),
      file,
    ],
    { stdio: "inherit" },
  );
  if (!fs.existsSync(destination))
    throw new Error("Missing normalized file: " + destination);
  const normalized = await JSZip.loadAsync(fs.readFileSync(destination));
  for (const name of Object.keys(normalized.files).filter((n) =>
    /^ppt\/slides\/slide\d+\.xml$/.test(n),
  )) {
    const page = Number(name.match(/slide(\d+)\.xml$/)[1]);
    const active = page <= 4 ? 0 : page <= 6 ? 1 : 2;
    let xml = await normalized.file(name).async("string");
    xml = xml.replace(/<a:p>[\s\S]*?<\/a:p>/g, (paragraph) => {
      const label = [...paragraph.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)]
        .map((m) => m[1])
        .join("");
      const index = ["研究背景", "实验与讨论", "参考文献"].indexOf(label);
      if (index < 0 || !paragraph.includes("hlinkClick")) return paragraph;
      const color =
        index === active
          ? page === 6
            ? C.white
            : C.ink
          : page === 6
            ? "938ADD"
            : "999999";
      return paragraph.replace(
        /<a:rPr([^>]*)>([\s\S]*?)<\/a:rPr>/g,
        (_, attributes, inside) => {
          attributes = attributes.replace(/ (?:u|b)="[^"]*"/g, "");
          inside = inside.replace(/<a:solidFill>[\s\S]*?<\/a:solidFill>/g, "");
          return (
            "<a:rPr" +
            attributes +
            ' u="none" b="' +
            (index === active ? "1" : "0") +
            '"><a:solidFill><a:srgbClr val="' +
            color +
            '"/></a:solidFill>' +
            inside +
            "</a:rPr>"
          );
        },
      );
    });
    normalized.file(name, xml);
  }
  fs.writeFileSync(
    destination,
    await normalized.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
    }),
  );
};
