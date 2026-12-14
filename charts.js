/* =========================================================
   Case Review charts
   Animated charts drawn in the site's own style (colours, font,
   rounded labels). A slide uses one with  { "chart": "<id>" }
   in data.js instead of an image "src".
   ========================================================= */
(function () {
  "use strict";

  const COLORS = {
    cac: "#3e5878",      // deep slate blue (site "blue" tint ink)
    clv: "#2f6b58",      // green (site "mint" tint ink)
    soft: "#9fb3cc",     // light blue for secondary lines
    grid: "#d6d5cf",
    text: "#8a8c85",
    ink: "#23241f",
    good: "#1f6b3c",
    spend: "#d9682b",
    bar: "#7891b2", // a little deeper so white numbers stay readable
  };

  /* ---------- the charts ---------- */
  // Values are ADJUSTED from the real figures (NDA): they keep the trend
  // and scale but are not the exact numbers.
  const CAC = "Customer Acquisition Cost";
  const MONTHS = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((m) => [m, "", ""]);
  const CHARTS = {
    // Customer acquisition cost vs CLV benchmark, year 1 – year 4 (anonymized brand)
    "pickaroo-cac-clv": {
      max: 15000,
      ticks: [0, 5000, 10000, 15000],
      labels: [
        ["Year 1", "monthly", "average"],
        ["Year 2", "monthly", "average"],
        ["Year 3", "months 1 - 8", "average"],
        ["Year 3", "month 9", "average"],
        ["Year 4", "month 1", ""],
      ],
      series: [
        { name: "CLV Benchmark", color: COLORS.clv, values: [340, 410, 410, 460, 600], pills: "below" },
        { name: CAC, color: COLORS.cac, values: [3100, 4000, 13900, 3800, 650], pills: "above", highlightLast: true },
      ],
      legend: [[CAC, COLORS.cac], ["CLV Benchmark", COLORS.clv]],
    },
    // Daily cost per sign-up and customer acquisition cost, year 4 month 2
    "pickaroo-feb-2026": {
      max: 1500,
      ticks: [0, 500, 1000, 1500],
      labels: null,
      caption: "Year 4, month 2",
      series: [
        { name: "Cost per sign-up", color: COLORS.soft, points: false, values: [30, 40, 60, 260, 430, 480, 410, 280, 260, 240, 200, 200, 180, 180, 160, 160], marks: { 5: "\u20B1480", 15: "\u20B1160" } },
        { name: CAC, color: COLORS.cac, points: false, values: [40, 70, 130, 880, 1100, 1400, 700, 540, 560, 520, 470, 460, 390, 380, 350, 360], marks: { 5: "\u20B11.4K", 15: "\u20B1360" } },
      ],
      legend: [["Cost per sign-up", COLORS.soft], [CAC, COLORS.cac]],
    },
    // Brand B: monthly purchases (bars) and spend (line), months 2–8 (month 5 = Google's bidding update)
    "brandb-spend-purchase": {
      max: 80000, ticks: [0, 20000, 40000, 60000, 80000], fmt: "peso",
      right: { max: 300, ticks: [0, 100, 200, 300], fmt: "num" },
      labels: MONTHS,
      series: [
        { name: "Purchases", type: "bar", axis: "right", color: COLORS.bar, values: [64, 128, 186, 178, 104, 129, 152], barLabels: true },
        { name: "Spend", color: COLORS.spend, values: [15000, 33000, 46000, 44000, 36000, 54000, 32000], points: false },
      ],
      legend: [["Spend", COLORS.spend], ["Purchases", COLORS.bar]],
    },
    // Brand B: click volume (line) and cost per click (bars), months 2–8
    "brandb-clicks": {
      max: 8000, ticks: [0, 2000, 4000, 6000, 8000], fmt: "num",
      right: { max: 15, ticks: [0, 5, 10, 15], fmt: "peso" },
      labels: MONTHS,
      series: [
        { name: "Cost per click", type: "bar", axis: "right", color: COLORS.soft, values: [9.4, 4.9, 7.4, 9.6, 6.5, 12.6, 8.4] },
        { name: "Click volume", color: COLORS.cac, values: [1600, 6800, 6200, 4600, 5500, 4300, 3800], pills: "above", fmt: "num" },
      ],
      legend: [["Click volume", COLORS.cac], ["Cost per click", COLORS.soft]],
    },
    // Brand B: change in each paid funnel step vs last month
    "brandb-funnel": {
      kind: "diverging",
      min: -15, max: 10, ticks: [-15, -10, -5, 0, 5, 10],
      yTitle: "Change vs last month \u00B7 Overall CVR 1.9% \u2192 1.8%",
      steps: [
        { name: "Page view", sub: "to get quotation", from: 21.3, to: 18.9, change: -11.3 },
        { name: "Get quotation", sub: "to add to cart", from: 71.9, to: 71.4, change: -0.7 },
        { name: "Add to cart", sub: "to checkout", from: 50.9, to: 51.2, change: 0.6 },
        { name: "Checkout", sub: "to purchase", from: 24.6, to: 26.1, change: 6.1 },
      ],
      series: [{ name: "Change", values: [] }],
      legend: [["Drop", "#c8463b"], ["Gain", "#2f8a57"]],
    },
  };

  /* ---------- helpers ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const W = 1000, H = 667;
  const peso = (v) => "\u20B1" + Math.round(v).toLocaleString("en-US");
  const short = (v) => (v >= 1000 ? `\u20B1${v / 1000}K` : `\u20B1${v}`);
  const num = (v) => (v >= 1000 ? `${+(v / 1000).toFixed(1)}K` : String(v));
  const FMT = {
    peso: (v) => (v >= 1000 ? short(v) : `\u20B1${v}`),
    pesoFull: peso,
    num,
    pct: (v) => `${v}%`,
  };
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (parent) parent.append(n);
    return n;
  };

  // smooth line through points without overshooting (monotone cubic)
  function smoothPath(pts) {
    const n = pts.length;
    if (n < 2) return "";
    const dx = [], dy = [], m = [];
    for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; dy[i] = pts[i + 1][1] - pts[i][1]; m[i] = dy[i] / dx[i]; }
    const t = [m[0]];
    for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    t[n - 1] = m[n - 2];
    for (let i = 0; i < n - 1; i++) {
      if (m[i] === 0) { t[i] = t[i + 1] = 0; continue; }
      const a = t[i] / m[i], b = t[i + 1] / m[i], s = a * a + b * b;
      if (s > 9) { const k = 3 / Math.sqrt(s); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
    }
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3;
      d += ` C${pts[i][0] + h},${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h},${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]},${pts[i + 1][1]}`;
    }
    return d;
  }

  function pill(g, x, y, text, { bg, fg = "#fff", size = 22, padX = 14, h = 38, cls = "" } = {}) {
    const w = text.length * size * 0.56 + padX * 2;
    const grp = el("g", { class: `cr-pill ${cls}`, transform: `translate(${x - w / 2},${y - h / 2})` }, g);
    el("rect", { width: w, height: h, rx: h / 2, fill: bg }, grp);
    const t = el("text", { x: w / 2, y: h / 2 + size * 0.36, "text-anchor": "middle", "font-size": size, "font-weight": 700, fill: fg }, grp);
    t.textContent = text;
    return grp;
  }

  /* ---------- diverging bars: change per step ---------- */
  function drawDiverging(svg, c) {
    const left = 120, right = 930, top = 190, bottom = 450;
    const ys = (v) => top + ((c.max - v) / (c.max - c.min)) * (bottom - top);
    const n = c.steps.length, slot = (right - left) / n;
    const xs = (i) => left + slot * (i + 0.5);
    const RED = "#c8463b", GREEN = "#2f8a57";
    const lg = el("g", { class: "cr-legend" }, svg);
    c.legend.forEach(([name, color]) => {
      const chip = el("g", { class: "cr-chip" }, lg);
      el("rect", { x: 0, y: 46, width: name.length * 13 + 66, height: 48, rx: 24, fill: "#f3f2ee" }, chip);
      el("rect", { x: 18, y: 60, width: 20, height: 20, rx: 6, fill: color }, chip);
      const t = el("text", { x: 48, y: 78, "font-size": 22, "font-weight": 500, fill: COLORS.ink }, chip);
      t.textContent = name;
    });
    const grid = el("g", { class: "cr-grid" }, svg);
    c.ticks.forEach((v) => {
      const y = ys(v);
      el("line", { x1: left, x2: right, y1: y, y2: y, stroke: v === 0 ? "#9d9e98" : COLORS.grid, "stroke-width": v === 0 ? 2.5 : 2, "stroke-dasharray": v === 0 ? "" : "2 10", "stroke-linecap": "round" }, grid);
      const t = el("text", { x: left - 18, y: y + 7, "text-anchor": "end", "font-size": 20, fill: COLORS.text }, grid);
      t.textContent = `${v > 0 ? "+" : ""}${v}%`;
    });
    const yt = el("text", { x: left - 70, y: 150, "font-size": 19, fill: COLORS.text, class: "cr-xlabels" }, svg);
    yt.textContent = c.yTitle || "";
    const g = el("g", { class: "cr-series" }, svg);
    const labels = el("g", { class: "cr-labels" }, g);
    const zero = ys(0), bw = Math.min(110, slot * 0.46);
    c.steps.forEach((st, i) => {
      const x = xs(i), y = ys(st.change), up = st.change >= 0;
      const h = Math.max(Math.abs(zero - y), 4);
      const b = el("rect", { x: x - bw / 2, y: up ? zero - h : zero, width: bw, height: h, rx: 10, fill: up ? GREEN : RED, class: "cr-bar" }, g);
      b.style.transformOrigin = `${x}px ${zero}px`;
      const t = el("text", { x, y: up ? zero - h - 14 : zero + h + 32, "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: up ? GREEN : RED, class: "cr-pill" }, labels);
      t.textContent = `${up ? "+" : ""}${st.change}%`;
    });
    const xl = el("g", { class: "cr-xlabels" }, svg);
    c.steps.forEach((st, i) => {
      const x = xs(i);
      const a = el("text", { x, y: 528, "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: COLORS.ink }, xl);
      a.textContent = st.name;
      const b = el("text", { x, y: 556, "text-anchor": "middle", "font-size": 19, fill: COLORS.text }, xl);
      b.textContent = st.sub;
      const r = el("text", { x, y: 594, "text-anchor": "middle", "font-size": 21, "font-weight": 500, fill: COLORS.ink }, xl);
      r.textContent = `${st.from}% \u2192 ${st.to}%`;
    });
  }

  /* ---------- draw one chart ---------- */
  function draw(host, id) {
    const c = CHARTS[id];
    if (!c) { host.textContent = ""; return; }
    if (c.kind === "diverging") {
      host.innerHTML = "";
      const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "cr-svg", role: "img", "aria-label": "Change in each paid funnel step versus last month" });
      host.append(svg);
      drawDiverging(svg, c);
      return;
    }
    host.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "cr-svg", role: "img", "aria-label": c.series.map((s) => s.name).join(" and ") + " chart" });
    host.append(svg);

    const left = 120, right = 930, top = 150, bottom = c.labels ? 470 : 560;
    const xs = (i, n) => left + 40 + (i * (right - left - 80)) / (n - 1);
    const ys = (v) => bottom - (v / c.max) * (bottom - top);

    // legend
    const lg = el("g", { class: "cr-legend" }, svg);
    c.legend.forEach(([name, color]) => {
      const chip = el("g", { class: "cr-chip" }, lg);
      el("rect", { x: 0, y: 46, width: name.length * 13 + 66, height: 48, rx: 24, fill: "#f3f2ee" }, chip);
      const isBar = c.series.some((s) => s.name === name && s.type === "bar");
      el("rect", { x: 18, y: 60, width: 20, height: 20, rx: 6, fill: isBar ? color : "#fff", stroke: color, "stroke-width": 4 }, chip);
      const t = el("text", { x: 48, y: 78, "font-size": 22, "font-weight": 500, fill: COLORS.ink }, chip);
      t.textContent = name;
    });

    // grid + y labels
    const grid = el("g", { class: "cr-grid" }, svg);
    c.ticks.forEach((v) => {
      const y = ys(v);
      el("line", { x1: left, x2: right, y1: y, y2: y, stroke: v === 0 ? "#c9c8c2" : COLORS.grid, "stroke-width": v === 0 ? 2 : 2, "stroke-dasharray": v === 0 ? "" : "2 10", "stroke-linecap": "round" }, grid);
      const t = el("text", { x: left - 18, y: y + 7, "text-anchor": "end", "font-size": 20, fill: COLORS.text }, grid);
      t.textContent = (FMT[c.fmt] || short)(v);
    });
    if (c.right) {
      c.right.ticks.forEach((v) => {
        const y = bottom - (v / c.right.max) * (bottom - top);
        const t = el("text", { x: right + 18, y: y + 7, "text-anchor": "start", "font-size": 20, fill: COLORS.text }, grid);
        t.textContent = (FMT[c.right.fmt] || String)(v);
      });
    }

    if (c.yTitle) {
      const yt = el("text", { x: left - 70, y: top - 34, "font-size": 19, fill: COLORS.text, class: "cr-xlabels" }, svg);
      yt.textContent = c.yTitle;
    }

    // x labels
    if (c.labels) {
      const xl = el("g", { class: "cr-xlabels" }, svg);
      c.labels.forEach(([a, b, d], i) => {
        const x = xs(i, c.labels.length);
        const t1 = el("text", { x, y: 568, "text-anchor": "middle", "font-size": c.labels.length > 5 ? 22 : 28, "font-weight": 700, fill: COLORS.ink }, xl);
        t1.textContent = a;
        [b, d].forEach((line, k) => {
          if (!line) return;
          const t = el("text", { x, y: 600 + k * 26, "text-anchor": "middle", "font-size": 20, fill: COLORS.text }, xl);
          t.textContent = line;
        });
      });
    } else if (c.caption) {
      const t = el("text", { x: (left + right) / 2, y: 615, "text-anchor": "middle", "font-size": 22, fill: COLORS.text, class: "cr-xlabels" }, svg);
      t.textContent = c.caption;
    }

    // series
    c.series.forEach((s, si) => {
      const n = s.values.length;
      const yOf = s.axis === "right" && c.right ? (v) => bottom - (v / c.right.max) * (bottom - top) : ys;
      const vf = s.fmt ? FMT[s.fmt] : peso;
      const pts = s.values.map((v, i) => [xs(i, n), yOf(v)]);
      const g = el("g", { class: "cr-series", "data-i": si }, svg);
      if (s.type === "bar") {
        const bw = Math.min(64, ((right - left - 80) / Math.max(n - 1, 1)) * 0.5);
        pts.forEach(([x, y], i) => {
          const h = Math.max(bottom - y, 2);
          const b = el("rect", { x: x - bw / 2, y, width: bw, height: h, rx: 10, fill: s.color, class: "cr-bar" }, g);
          b.style.transformOrigin = `${x}px ${bottom}px`;
        });
        const labels = el("g", { class: "cr-labels" }, g);
        if (s.barLabels)
          pts.forEach(([x, y], i) => {
            const t = el("text", { x, y: bottom - 14, "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: "#fff", class: "cr-pill cr-barval" }, labels);
            t.textContent = (s.fmt ? FMT[s.fmt] : num)(s.values[i]);
          });
        Object.entries(s.barMarks || {}).forEach(([i, text]) => {
          const [x, y] = pts[i];
          pill(labels, x, bottom - 24, text, { bg: "rgba(255,255,255,0.92)", fg: COLORS.ink, size: 18, h: 30 });
        });
        return;
      }
      el("path", { d: smoothPath(pts), fill: "none", stroke: s.color, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round", class: "cr-line" }, g);
      if (s.points !== false) pts.forEach(([x, y], i) => {
        const dot = el("circle", { cx: x, cy: y, r: 10, fill: "#fff", stroke: s.color, "stroke-width": 5, class: "cr-dot", "data-i": i }, g);
        dot.style.transformOrigin = `${x}px ${y}px`;
      });
      const labels = el("g", { class: "cr-labels" }, g);
      if (s.pills === "above" || s.pills === "below") {
        pts.forEach(([x, y], i) => {
          const last = s.highlightLast && i === n - 1;
          if (last) {
            pill(labels, x - 52, y - 80, vf(s.values[i]), { bg: s.color, size: 34, h: 60, padX: 22, cls: "cr-big" });
            const arrow = el("g", { class: "cr-pill cr-arrow", transform: `translate(${x - 78},${y - 172})` }, labels);
            el("rect", { width: 52, height: 56, rx: 12, fill: COLORS.good }, arrow);
            el("path", { d: "M26 14v26M15 30l11 11 11-11", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, arrow);
          } else {
            const txt = s.pillText && s.pillText[i] != null ? s.pillText[i] : vf(s.values[i]);
            const unknown = s.pillText && s.pillText[i] != null;
            pill(labels, x, s.pills === "above" ? y - 40 : bottom + 34, txt, unknown ? { bg: "#e2e1dc", fg: "#6b6d66", size: 22 } : { bg: s.color, size: 22 });
          }
        });
      }
      if (s.deltas) {
        pts.forEach(([x, y], i) => {
          const d = s.deltas[i];
          if (!d) return;
          const up = d.trim()[0] === "+";
          pill(labels, x, y - 86, d, { bg: up ? "#dcefe3" : "#f8dedb", fg: up ? COLORS.good : "#a3271d", size: 19, h: 32 });
        });
      }
      if (s.marks) {
        Object.entries(s.marks).forEach(([i, text]) => {
          const [x, y] = pts[i];
          const end = Number(i) === n - 1;
          pill(labels, end ? x + 6 : x, end ? y - (si === 1 ? 34 : -34) : y - 40, text, { bg: s.color, size: 22 });
        });
      }
    });
  }

  // size every pill to its real text width (fonts differ between devices)
  function fit(svg) {
    svg.querySelectorAll(".cr-pill").forEach((g) => {
      const rect = g.querySelector("rect"), t = g.querySelector("text");
      if (!t) return;
      const tw = t.getComputedTextLength ? t.getComputedTextLength() : 0;
      if (!tw) return;
      const h = +rect.getAttribute("height"), pad = h * 0.38;
      const oldW = +rect.getAttribute("width"), w = tw + pad * 2;
      const m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(g.getAttribute("transform"));
      const cx = +m[1] + oldW / 2;
      rect.setAttribute("width", w);
      t.setAttribute("x", w / 2);
      g.setAttribute("transform", `translate(${cx - w / 2},${m[2]})`);
    });
    // legend chips
    svg.querySelectorAll(".cr-legend .cr-chip").forEach((g) => {
      const t = g.querySelector("text"), tw = t.getComputedTextLength();
      if (tw) g.querySelector("rect").setAttribute("width", tw + 66);
    });
    const lg = svg.querySelector(".cr-legend");
    if (lg) {
      let x = 0;
      const chips = [...lg.querySelectorAll(".cr-chip")];
      chips.forEach((c) => { c.setAttribute("transform", `translate(${x},0)`); x += +c.querySelector("rect").getAttribute("width") + 14; });
      lg.setAttribute("transform", `translate(${(W - (x - 14)) / 2},0)`);
    }
  }

  /* ---------- animate ---------- */
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play(host) {
    const svg = host && host.querySelector(".cr-svg");
    if (!svg || reduce() || !svg.animate) return;
    svg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    svg.querySelectorAll(".cr-grid, .cr-legend, .cr-xlabels").forEach((g) => g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease", fill: "both" }));
    svg.querySelectorAll(".cr-series").forEach((g, si) => {
      const delay = 200 + si * 250;
      const line = g.querySelector(".cr-line");
      if (line) {
        const len = line.getTotalLength();
        line.style.strokeDasharray = `${len}`;
        line.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1400, delay, easing: ease, fill: "both" });
      }
      const bars = g.querySelectorAll(".cr-bar");
      bars.forEach((b, i) =>
        b.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 700, delay: 150 + i * 90, easing: ease, fill: "both" })
      );
      const dots = g.querySelectorAll(".cr-dot");
      dots.forEach((d, i) =>
        d.animate([{ opacity: 0, transform: "scale(0.2)" }, { opacity: 1, transform: "scale(1)" }], { duration: 400, delay: delay + (1300 * i) / Math.max(dots.length - 1, 1), easing: ease, fill: "both" })
      );
      g.querySelectorAll(".cr-pill").forEach((p) => {
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: delay + 1100 + (p.classList.contains("cr-big") || p.classList.contains("cr-arrow") ? 300 : 0), easing: "ease", fill: "both" });
      });
    });
  }

  /* ---------- public ---------- */
  window.Charts = {
    has: (id) => !!CHARTS[id],
    // draw every chart placeholder inside a container
    mount(root) {
      const hosts = [...(root || document).querySelectorAll("[data-chart]")];
      hosts.forEach((host) => draw(host, host.dataset.chart));
      const refit = () => hosts.forEach((h) => { const svg = h.querySelector(".cr-svg"); if (svg) fit(svg); });
      refit();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    },
    play,
  };
})();
