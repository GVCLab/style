/* GBU / GVC HTML theme — no dependencies, works with file://. */
(() => {
  "use strict";
  const body = document.body,
    deck = document.querySelector(".deck"),
    slides = [...document.querySelectorAll(".slide")],
    $ = (s) => document.querySelector(s);
  const sections = [
    ...new Set(slides.map((s) => s.dataset.section).filter(Boolean)),
  ];
  let current = 0,
    overview = false;
  const requestedAspect = new URLSearchParams(location.search).get("aspect");
  if (["16:9", "4:3"].includes(requestedAspect))
    body.dataset.aspect = requestedAspect;
  const dimensions = () => ({
    width: body.dataset.aspect === "4:3" ? 960 : 1280,
    height: 720,
  });
  const printPage = document.createElement("style");
  printPage.id = "print-page-size";
  document.head.append(printPage);
  slides.forEach((s, i) => {
    s.id = `slide-${i + 1}`;
    s.setAttribute("role", "group");
    s.setAttribute("aria-roledescription", "幻灯片");
    s.setAttribute(
      "aria-label",
      `${i + 1} / ${slides.length}：${s.querySelector("h1,h2,p")?.textContent || ""}`,
    );
    if (s.dataset.section) {
      const nav = document.createElement("nav");
      nav.className = "nav";
      nav.setAttribute("aria-label", "章节导航");
      sections.forEach((name, j) => {
        if (j) {
          const dot = document.createElement("span");
          dot.textContent = "·";
          dot.setAttribute("aria-hidden", "true");
          nav.append(dot);
        }
        const a = document.createElement("a");
        a.textContent = name;
        a.href = `#slide-${slides.findIndex((x) => x.dataset.section === name) + 1}`;
        if (name === s.dataset.section) {
          a.className = "current";
          a.setAttribute("aria-current", "true");
        }
        nav.append(a);
      });
      s.prepend(nav);
    }
    if (!s.matches(".cover,.outro,.section")) {
      const logo = document.createElement("img");
      logo.className = "corner";
      logo.dataset.brand = "corner";
      logo.alt = "";
      s.append(logo);
    }
    if (s.dataset.section) {
      const foot = document.createElement("footer");
      foot.className = "foot";
      const meta = document.createElement("span");
      meta.textContent = `${body.dataset.author} · ${body.dataset.shortTitle} · ${body.dataset.date}`;
      const number = document.createElement("span");
      number.innerHTML = `${i + 1}<span class="total"> / ${slides.length}</span>`;
      foot.append(meta, number);
      s.append(foot);
    }
  });
  // Fixed asset map also lets the standalone build embed both brand variants.
  const assets = {
    gvcCover: "../assets/gbu-gvclab-logo-light.png",
    gvcWhite: "../assets/gbu-gvclab-logo.png",
    gvcCorner: "../assets/gbu-gvc-mini.png",
    gvcCornerLight: "../assets/gbu-gvc-mini-light.png",
    gbuCover: "../assets/gbu-logo-outro.png",
    gbuWhite: "../assets/gbu-logo-blue.png",
    gbuCorner: "../assets/gbu-mini.png",
    gbuCornerLight: "../assets/gbu-mini-light.png",
  };
  function theme() {
    if (!["16:9", "4:3"].includes(body.dataset.aspect))
      body.dataset.aspect = "16:9";
    printPage.textContent =
      "@page{size:" +
      (body.dataset.aspect === "4:3" ? "254mm 190.5mm" : "338.667mm 190.5mm") +
      ";margin:0}";
    const lab = body.dataset.lab === "gbu" ? "gbu" : "gvc",
      white = body.dataset.cover === "white";
    $(".cover").classList.toggle("white", white);
    document.querySelectorAll("[data-brand]").forEach((img) => {
      const kind = img.dataset.brand;
      img.src =
        kind === "outro"
          ? assets.gbuCover
          : kind === "cover"
            ? assets[lab + (white ? "White" : "Cover")]
            : assets[lab + (img.closest(".dark") ? "CornerLight" : "Corner")];
      if (kind === "cover")
        img.alt =
          lab === "gbu" ? "大湾区大学标志" : "大湾区大学与 GVC Lab 联名标志";
    });
    $("[data-outro-text]").textContent =
      lab === "gbu"
        ? "大湾区大学 · Great Bay University"
        : "GVC Lab · 生成式视觉计算实验室";
    const link = $("[data-outro-url]");
    link.href = link.textContent =
      lab === "gbu" ? "https://www.gbu.edu.cn" : "https://gvclab.github.io";
    document.querySelectorAll("[data-option]").forEach((el) => {
      if (el.type === "checkbox")
        el.checked = body.dataset[el.dataset.option] !== "false";
      else el.value = body.dataset[el.dataset.option];
    });
  }
  function resize() {
    body.style.setProperty(
      "--scale",
      Math.max(
        0.05,
        Math.min(
          innerWidth / dimensions().width,
          (innerHeight - (document.fullscreenElement ? 0 : 64)) /
            dimensions().height,
        ),
      ),
    );
    if (overview)
      document
        .querySelectorAll(".thumb")
        .forEach((t) =>
          t.style.setProperty(
            "--thumb-scale",
            t.clientWidth / dimensions().width,
          ),
        );
  }
  function go(index, hash = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === current);
      s.inert = !overview && i !== current;
      s.setAttribute("aria-hidden", String(!overview && i !== current));
    });
    $("#count").textContent = `${current + 1} / ${slides.length}`;
    $("#prev").disabled = current === 0;
    $("#next").disabled = current === slides.length - 1;
    $(".progress").style.width = `${((current + 1) / slides.length) * 100}%`;
    $("#announce").textContent = slides[current].getAttribute("aria-label");
    if (hash) history.replaceState(null, "", `#slide-${current + 1}`);
  }
  function fromHash() {
    const match = location.hash.match(/^#slide-(\d+)$/);
    go(match ? Number(match[1]) - 1 : 0, false);
  }
  function toggleOverview(force) {
    overview = force ?? !overview;
    body.classList.toggle("overview", overview);
    $("#overview").setAttribute("aria-pressed", String(overview));
    if (overview) {
      slides.forEach((s, i) => {
        const t = document.createElement("div");
        t.className = "thumb";
        t.tabIndex = 0;
        t.setAttribute("role", "button");
        t.setAttribute("aria-label", s.getAttribute("aria-label"));
        s.before(t);
        t.append(s);
        const select = () => {
          toggleOverview(false);
          go(i);
        };
        t.addEventListener("click", select);
        t.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            select();
          }
        });
      });
    } else
      document.querySelectorAll(".thumb").forEach((t) => {
        t.before(t.firstElementChild);
        t.remove();
      });
    go(current, false);
    resize();
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await body.requestFullscreen();
    } catch {
      $("#announce").textContent = "此浏览器不允许全屏，请使用浏览器全屏菜单。";
    }
  }
  $("#prev").onclick = () => go(current - 1);
  $("#next").onclick = () => go(current + 1);
  $("#overview").onclick = () => toggleOverview();
  $("#fullscreen").onclick = fullscreen;
  $("#print").onclick = () => window.print();
  $("#settings").onclick = () => $("#options").showModal();
  $("#help").onclick = () => $("#shortcuts").showModal();
  document
    .querySelectorAll("[data-close]")
    .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
  document.querySelectorAll("[data-option]").forEach(
    (el) =>
      (el.onchange = () => {
        body.dataset[el.dataset.option] =
          el.type === "checkbox" ? String(el.checked) : el.value;
        theme();
        resize();
      }),
  );
  document.addEventListener("keydown", (e) => {
    if (
      document.querySelector("dialog[open]") ||
      /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return;
    const k = e.key.toLowerCase();
    if (k === "escape") {
      body.classList.remove("blackout");
      if (overview) toggleOverview(false);
      return;
    }
    if (
      [
        "arrowright",
        "arrowdown",
        "pagedown",
        " ",
        "arrowleft",
        "arrowup",
        "pageup",
        "home",
        "end",
      ].includes(k) &&
      !overview
    ) {
      e.preventDefault();
      body.classList.remove("blackout");
      if (["arrowright", "arrowdown", "pagedown", " "].includes(k))
        go(current + 1);
      else if (["arrowleft", "arrowup", "pageup"].includes(k)) go(current - 1);
      else go(k === "home" ? 0 : slides.length - 1);
    } else if (k === "o") toggleOverview();
    else if (k === "f") fullscreen();
    else if (k === "b") body.classList.toggle("blackout");
    else if (k === "?") $("#shortcuts").showModal();
  });
  let touch = null;
  $(".stage").addEventListener(
    "touchstart",
    (e) => {
      touch = {
        x: e.changedTouches[0].clientX,
        y: e.changedTouches[0].clientY,
      };
    },
    { passive: true },
  );
  $(".stage").addEventListener(
    "touchend",
    (e) => {
      if (!touch || overview) return;
      const dx = e.changedTouches[0].clientX - touch.x,
        dy = e.changedTouches[0].clientY - touch.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5)
        go(current + (dx < 0 ? 1 : -1));
      touch = null;
    },
    { passive: true },
  );
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("resize", resize);
  document.addEventListener("fullscreenchange", () => {
    $("#fullscreen").textContent = document.fullscreenElement
      ? "退出全屏"
      : "全屏";
    resize();
  });
  window.addEventListener("beforeprint", () =>
    slides.forEach((s) => {
      s.inert = false;
      s.setAttribute("aria-hidden", "false");
    }),
  );
  window.addEventListener("afterprint", () => go(current, false));
  theme();
  fromHash();
  resize();
})();
