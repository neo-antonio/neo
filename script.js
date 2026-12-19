/* =========================================================
   Neo Antonio — Portfolio
   Builds the page from window.SITE_DATA (data.js).
   ========================================================= */
(function () {
  "use strict";

  const D = window.SITE_DATA;

  /* ---------------- helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s = "") =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s = "") => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const clean = (a) => (Array.isArray(a) ? a.map((x) => String(x ?? "").trim()).filter(Boolean) : []);
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  const getAt = (path) => String(path).split(".").reduce((o, k) => (o == null ? o : o[k]), D);
  const rootOf = (path) => String(path).split(".")[0];
  const ext = (url, inner, cls = "", attrs = "") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener" ${attrs}>${inner}</a>`;

  const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
  const ICON = {
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 6 8-6"/>'),
    linkedin: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8C7.33 8 8 7.33 8 6.5S7.33 5 6.5 5 5 5.67 5 6.5 5.67 8 6.5 8Z"/><path d="M5 10a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8Z"/><path d="M11 19h1a1 1 0 0 0 1-1v-4.5c0-1.5 3-2.5 3-.5v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-6c0-2-1.5-3-3.5-3S13 10.5 13 10.5V10a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 1a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3h16Zm0 2a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16Z"/></svg>',
    github: '<svg class="fill gh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.08.66-.23.66-.5v-1.69C6.73 19.91 6.14 18 6.14 18A2.69 2.69 0 0 0 5 16.5c-.91-.62.07-.6.07-.6a2.1 2.1 0 0 1 1.53 1 2.15 2.15 0 0 0 2.91.83 2.16 2.16 0 0 1 .63-1.34C8 16.17 5.62 15.31 5.62 11.5a3.87 3.87 0 0 1 1-2.71 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1a9.63 9.63 0 0 1 5 0c1.91-1.29 2.75-1 2.75-1a3.58 3.58 0 0 1 .1 2.64 3.87 3.87 0 0 1 1 2.71c0 3.82-2.34 4.66-4.57 4.91a2.39 2.39 0 0 1 .69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z"/></svg>',
    facebook: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-1.56 19.88v-7h-2.54V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v7A10 10 0 0 0 12 2Z"/></svg>',
    briefcase: svg('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>'),
    alert: svg('<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.3v.2"/>'),
    speaker: svg('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'),
    play: svg('<path d="M8 5.5v13l10-6.5z"/>'),
    pause: svg('<path d="M9 6v12M15 6v12"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    chevDown: svg('<path d="m6 9 6 6 6-6"/>'),
    open: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    blog: svg('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
    send: svg('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
    check: svg('<path d="m5 12 5 5 9-10"/>'),
    left: svg('<path d="m15 5-7 7 7 7"/>'),
    right: svg('<path d="m9 5 7 7-7 7"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    expand: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    clip: svg('<path d="m21 11.5-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"/>'),
    download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    desktop: svg('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>'),
    phone: svg('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'),
    pin: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    // card icons
    store: svg('<path d="M20 11.62V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6.38M7.5 9.75a2.25 2.25 0 0 1-4.49.26c-.02-.17.01-.34.05-.5L4.11 5.5A2 2 0 0 1 6.05 4h11.9a2 2 0 0 1 1.94 1.5l1.05 4c.04.17.07.34.05.51a2.25 2.25 0 0 1-4.49-.26m-9 0a2.25 2.25 0 0 0 4.5 0m-4.5 0L8 4m4 5.75a2.25 2.25 0 0 0 4.5 0M12 9.75V4m4.5 5.75L16 4"/>'),
    code: svg('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>'),
    wallet: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.29 1.29a1 1 0 0 1 1.42 0l8 8a1 1 0 0 1 0 1.42L18 16.41V19a3 3 0 0 1-3 3H5a5 5 0 0 1-5-5V8a4 4 0 0 1 4-4h7.59l2.7-2.71ZM9.59 6H4a2 2 0 0 0-2 2v9a3 3 0 0 0 3 3h10a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2v-.5a1 1 0 0 1 2 0V8h2.59l2-2Zm.82 2H15a3 3 0 0 1 3 3v2.59L21.59 10 15 3.41l-2.29 2.3L10.41 8Z"/></svg>',
    trend: svg('<path d="M3 17 9.5 10.5l4 4L21 7"/><path d="M15 7h6v6"/>'),
    image: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/>'),
    handshake: '<svg class="fill" viewBox="0 0 512 512" aria-hidden="true"><path d="M454.31 249.71 512 206.99 462.14 38.94l-256.67 8.23-24.73 38.4-87.9-21.15L0 256.09l42.29 36.4-22.33 34.55a49.4 49.4 0 0 0 14.46 67.26c7.96 5.15 17.04 7.8 26.3 7.8 2.44 0 4.89-.19 7.33-.56a48.8 48.8 0 0 0 20.39 27.67c8.14 5.26 17.28 7.77 26.32 7.77 2.44 0 4.88-.2 7.28-.57a49 49 0 0 0 20.42 27.7c8.15 5.27 17.29 7.78 26.33 7.78 15.97 0 31.64-7.85 40.93-22.23l6.64-10.27 38.85 25.76.16.1c7.96 5.15 17.04 7.81 26.3 7.81 3.43 0 6.89-.37 10.32-1.1a48.4 48.4 0 0 0 30.64-21.16 48.7 48.7 0 0 0 7.74-24.79c2.49-.14 4.99-.47 7.47-1.01a48.4 48.4 0 0 0 30.64-21.16 48.6 48.6 0 0 0 7.78-24.79c2.48-.14 4.96-.47 7.43-1.01a48.4 48.4 0 0 0 30.64-21.16 48.8 48.8 0 0 0 7.74-24.81 48.6 48.6 0 0 0 44.81-58.77 48.6 48.6 0 0 0-12.61-23.29ZM223.82 79.56l213.95-6.86 36.06 121.53-47.96 35.51-182.6-119.62-52.86 79.13c-4.69 7.26-14.42 9.35-21.68 4.66-7.26-4.69-9.35-14.42-4.64-21.7l59.73-92.65ZM73.99 361.95c-4.7 7.26-14.42 9.35-21.68 4.66a15.6 15.6 0 0 1-4.66-21.68l32.97-51.02a15.7 15.7 0 0 1 21.68-4.66 15.6 15.6 0 0 1 4.65 21.67l-32.96 51.03Zm54.02 34.91c-4.69 7.26-14.42 9.35-21.68 4.66-7.26-4.69-9.35-14.42-4.65-21.68l32.97-51.02a15.7 15.7 0 0 1 21.68-4.66c7.26 4.69 9.35 14.42 4.66 21.68l-32.98 51.02Zm87-16.12-32.97 51.03c-4.7 7.26-14.42 9.35-21.68 4.66a15.6 15.6 0 0 1-4.66-21.68l32.97-51.02a15.7 15.7 0 0 1 21.68-4.67c7.26 4.7 9.35 14.42 4.66 21.68Zm217.48-88.7a15.6 15.6 0 0 1-21.68 4.66l-62.97-40.7-17.89 27.69 51.03 32.97a15.7 15.7 0 0 1-17.01 26.34l-51.03-32.97-17.89 27.69 40.09 25.9a15.7 15.7 0 0 1-17.02 26.34l-43.55-28.14-17.9 27.69 32.62 21.08a15.7 15.7 0 0 1-16.95 26.38l-39.08-25.91 8.44-13.07a48.7 48.7 0 0 0-48.09-74.47 48.6 48.6 0 0 0-54-34.91 48.5 48.5 0 0 0-78.81-23.47l-21.08-18.14 70.22-144.96 50.9 12.24-25.53 39.64a48.7 48.7 0 0 0 81.67 52.87l33.98-51.58 175.87 114.51a15.6 15.6 0 0 1 4.66 21.69Z"/></svg>',
    megaphone: svg('<path d="M4 9.5h3l9-5v15l-9-5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path d="M7 14.5 8.5 20H11l-1-5"/><path d="M19 9.5a3.5 3.5 0 0 1 0 5"/>'),
    chart: svg('<path d="M3 3v18h18"/><path d="M7 15v2M11 11v6M15 7v10M19 12v5"/>'),
    loop: svg('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/>'),
    pen: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    text: svg('<path d="M4 6h16M4 10h16M4 14h10M4 18h7"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>', 'class="ic-sun"'),
    moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>', 'class="ic-moon"'),
  };
  const BTN_ICONS = {
    download: ICON.download,
    github: ICON.github,
    open: ICON.open,
    eye: svg('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>'),
    android: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 4.1 8.6 6.4A8.6 8.6 0 0 1 12 5.7c1.2 0 2.4.25 3.4.7l1.4-2.3a.45.45 0 0 1 .77.47L16.2 6.8A7.6 7.6 0 0 1 20 13H4a7.6 7.6 0 0 1 3.8-6.2L6.4 4.57a.45.45 0 0 1 .78-.47ZM8.6 9.3a.95.95 0 1 0 0 1.9.95.95 0 0 0 0-1.9Zm6.8 0a.95.95 0 1 0 0 1.9.95.95 0 0 0 0-1.9ZM4 14h16v4.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z"/></svg>',
    ios: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.15-2.8.85-3.5.85-.73 0-1.85-.83-3.04-.81A4.5 4.5 0 0 0 4.66 9.6c-1.63 2.8-.42 7 1.17 9.3.78 1.12 1.7 2.38 2.9 2.33 1.17-.05 1.6-.75 3-.75s1.8.75 3.03.72c1.25-.02 2.04-1.14 2.8-2.27a9.8 9.8 0 0 0 1.27-2.6 3.9 3.9 0 0 1-2.43-3.73ZM14.1 5.8c.64-.78 1.07-1.85.95-2.92-.92.04-2.03.61-2.7 1.38-.59.68-1.11 1.78-.97 2.83 1.03.08 2.07-.52 2.72-1.29Z"/></svg>',
    windows: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.3 10.4 4.3v7.1H3Zm8.4-1.15L21 2.8v8.6h-9.6ZM3 12.6h7.4v7.1L3 18.7Zm8.4 0H21v8.6l-9.6-1.35Z"/></svg>',
  };

  /* images: files in /assets, or direct image/video links */
  function mediaSrc(src = "") {
    src = String(src).replace(/\.gifv(\?.*)?$/i, ".mp4$1");
    if (!/^(https?:|data:|blob:|\/\/)/i.test(src)) src = src.split("/").map((p) => encodeURIComponent(decodeURIComponent(p))).join("/");
    return src;
  }
  const isVideo = (s = "") => /\.(mp4|webm|mov|m4v|gifv)(\?.*)?$/i.test(s) || /^data:video\//.test(s);
  function media(src, alt = "", cls = "") {
    if (!src) return "";
    const url = esc(mediaSrc(src));
    return isVideo(src)
      ? `<video class="${cls}" src="${url}" autoplay muted loop playsinline></video>`
      : `<img class="${cls}" src="${url}" alt="${esc(alt)}" loading="lazy" />`;
  }

  /* =========================================================
     HEADER
     ========================================================= */
  function linkChips(inHeader = true) {
    const s = D.site;
    return [
      inHeader ? `<button type="button" class="chip-link" data-contact>${ICON.mail}<span>Email</span></button>` : "",
      ...(s.links || [])
        .filter((l) => !inHeader || l.header !== false)
        .map((l) => ext(l.url, `${ICON[l.icon] || ""}<span>${esc(l.label)}</span>`, "chip-link")),
      inHeader ? themeButton() : "",
    ].join("");
  }

  /* ---------- light / dark mode ---------- */
  // Follows the system setting until the visitor picks one; picking the
  // same mode as the system goes back to following the system.
  const THEME_KEY = "portfolio-theme";
  const sysDark = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  const systemTheme = () => (sysDark.matches ? "dark" : "light");
  const savedTheme = () => { try { const t = localStorage.getItem(THEME_KEY); return t === "light" || t === "dark" ? t : null; } catch (_) { return null; } };
  const currentTheme = () => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  function themeButton() {
    return `<button type="button" class="chip-link theme-btn" data-theme-toggle><span class="theme-ic" aria-hidden="true">${ICON.sun}${ICON.moon}</span><span class="theme-lbl"></span></button>`;
  }
  const heroSrc = (t) => (t === "dark" && D.site.heroImageNight ? D.site.heroImageNight : D.site.heroImage);
  function applyTheme(t) {
    const root = document.documentElement;
    root.setAttribute("data-theme", t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#161614" : "#ebe9e4");
    const img = $("#hero .hero-art img");
    const src = heroSrc(t);
    if (img && src) img.src = mediaSrc(src);
    const next = t === "dark" ? "light" : "dark";
    $$("[data-theme-toggle]").forEach((b) => {
      b.setAttribute("aria-label", `Switch to ${next} mode`);
      b.title = `Switch to ${next} mode`;
      $(".theme-lbl", b).textContent = next === "dark" ? "Dark mode" : "Light mode";
    });
  }
  function setTheme(t) {
    try { if (t === systemTheme()) localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, t); } catch (_) {}
    const run = () => applyTheme(t);
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !still) document.startViewTransition(run);
    else run();
  }
  // system setting changed while the page is open: follow it unless the visitor picked a mode
  const onSystem = () => { if (!savedTheme()) applyTheme(systemTheme()); };
  if (sysDark.addEventListener) sysDark.addEventListener("change", onSystem);
  else if (sysDark.addListener) sysDark.addListener(onSystem);
  function renderHeader() {
    $("#headerLinks").innerHTML = linkChips();
    if (D.site.name) $("#brandName").textContent = D.site.name;
    $("#mobileMenu").innerHTML = `
      <nav class="mobile-nav">${$$(".nav-pill").map((a) => `<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("")}</nav>
      <div class="mobile-chips">${linkChips()}</div>`;
    $("#year").textContent = new Date().getFullYear();
  }

  const menuBtn = $("#menuBtn");
  const menu = $("#mobileMenu");
  // the icon morphs between ☰ and ✕ (CSS); the panel slides in and fades out
  let menuTimer = 0;
  const menuOpen = () => !menu.hidden && !menu.classList.contains("is-closing");
  const setMenu = (open) => {
    clearTimeout(menuTimer);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.classList.toggle("is-open", open);
    if (open) {
      menu.classList.remove("is-closing");
      menu.hidden = false;
      return;
    }
    if (menu.hidden) return;
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { menu.hidden = true; return; }
    menu.classList.add("is-closing");
    menuTimer = setTimeout(() => { menu.hidden = true; menu.classList.remove("is-closing"); }, 220);
  };
  menuBtn.addEventListener("click", () => setMenu(!menuOpen()));
  // the theme button keeps the menu open so you can see the change
  menu.addEventListener("click", (e) => { if (e.target.closest("a, button:not([data-theme-toggle])")) setMenu(false); });

  // highlight the section you're in
  const pills = $$(".nav-pill");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id === "grow" || en.target.id === "services" ? "home" : en.target.id;
        pills.forEach((p) => p.classList.toggle("is-active", p.getAttribute("href") === `#${id}`));
      }),
    { rootMargin: "-40% 0px -55% 0px" }
  );
  ["home", "grow", "services", "projects", "experience", "certificates"].forEach((id) => io.observe(document.getElementById(id)));

  /* =========================================================
     HERO + STATS + AREAS
     ========================================================= */
  function renderHero() {
    const s = D.site;
    $("#hero").innerHTML = `
      <div class="hero-text">
        <p class="kicker">${esc(s.kicker)}</p>
        <h1 class="hero-title">${esc(s.headline || s.name)}</h1>
        <p class="hero-intro">${esc(s.intro)}</p>
        <div class="hero-actions">
          <button type="button" class="btn-outline" data-contact>Let's talk</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">${s.heroImage ? `<img src="${esc(mediaSrc(heroSrc(currentTheme())))}" alt="" />` : ""}</div>`;
  }

  function renderStats() {
    const st = D.stats || { items: [] };
    $("#statsTitle").textContent = st.title || "";
    $("#statsSub").textContent = st.subtitle || "";
    $("#stats").innerHTML = st.items
      .map(
        (x) => `
      <div class="stat tint-${esc(x.tint || "sage")}">
        <p class="stat-label">${ICON[x.icon] || ""}${esc(x.label)}</p>
        <p class="stat-value">${x.approx ? `<span class="stat-approx" title="approximately">~</span>` : ""}<span>${esc(x.value)}</span>${x.alt ? `<span class="stat-alt">(${esc(x.alt)})</span>` : ""}</p>
        <p class="stat-text">${esc(x.text)}</p>
      </div>`
      )
      .join("");
  }

  function renderAreas() {
    $("#areas").innerHTML = D.services
      .map(
        (s, i) => `
      <article class="area${hasWork(s) ? " area-link" : ""}"${hasWork(s) ? ` data-open="services.${i}"` : ""}>
        <div class="area-head">
          <span class="area-icon tint-${esc(s.tint || "sage")}">${ICON[s.icon] || ""}</span>
          <h3 class="area-title">${esc(s.title)}</h3>
        </div>
        ${clean(s.tools).length ? `<div class="tags">${clean(s.tools).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
        <p class="area-text">${s.lead ? `<strong>${esc(s.lead)}</strong> ` : ""}${esc(s.text || "")}</p>
        ${hasWork(s)
          ? `<div class="area-foot"><button type="button" class="btn-soft" data-open="services.${i}">See the work ${ICON.arrow}</button></div>`
          : ""}
      </article>`
      )
      .join("");
  }

  /* =========================================================
     PROJECTS, EXPERIENCE, CERTIFICATES
     ========================================================= */
  const STATUS = { alpha: "Alpha", beta: "Beta", stable: "Stable", poc: "Proof of concept" };
  const verText = (v) => { v = String(v || "").trim(); return !v ? "" : /^\d/.test(v) ? `v${v}` : v; };
  const statusBadge = (p) => {
    const parts = [p.status ? STATUS[p.status] || p.status : "", verText(p.version)].filter(Boolean).join(" ");
    return parts ? `<span class="badge badge-${esc(p.status || "none")}">${esc(parts)}</span>` : "";
  };
  const dateBadge = (x) => (x.period ? `<span class="badge ${x.current ? "badge-current" : ""}">${esc(x.period)}</span>` : "");

  function buttonIcon(b) {
    const pick = b.icon || (b.type === "download" ? "download" : "none");
    if (pick === "custom" && b.customIcon) return media(b.customIcon, "", "btn-custom-icon");
    return BTN_ICONS[pick] || "";
  }
  // relative files (like assets/project/apk/eatshimo v4.2.apk) need their spaces encoded
  const href = (u = "") => (/^(https?:|mailto:|data:|#)/i.test(u) ? u : mediaSrc(u));

  // shorter button names on phones, so buttons fit on one row
  const SHORT_LABELS = { "Install APK": "APK", "Web App": "Web" };
  function projectButtons(p, inPopup = false, extra = "") {
    let btns = (p.buttons || []).filter((b) => b.label || b.url);
    if (inPopup && btns.every((b) => (b.style || "") === "round"))
      // smaller projects: the open link turns into a clear "Try this project" button
      btns = btns.map((b) => (b.icon === "open" ? { ...b, style: "dark", label: "Try this project" } : b));
    if (!btns.length) return "";
    return `<div class="actions">${btns
      .map((b, bi) => {
        const style = b.style || (bi === 0 ? "dark" : "soft");
        const label = esc(b.label || (b.type === "download" ? "Download" : b.type === "preview" ? "Preview" : "Open"));
        const round = style === "round";
        const short = esc(b.short || SHORT_LABELS[b.label] || "");
        const inner = round ? buttonIcon(b) || label : `${buttonIcon(b)}${short ? `<span class="lbl-long">${label}</span><span class="lbl-short">${short}</span>` : `<span>${label}</span>`}`;
        const cls = `btn btn-${style}${b.icon === "custom" && b.keepColors ? " keep-colors" : ""}`;
        const tip = round ? `aria-label="${label}" title="${label}"` : "";
        if (b.type === "preview") return `<button class="${cls}" type="button" data-preview="${esc(b.url)}" data-title="${esc(p.title)}" ${tip}>${inner}</button>`;
        if (b.type === "download")
          // a plain same-tab download link: no new tab, so Chrome saves the file instead of opening a blank tab
          return `<span class="dl-wrap"><a class="${cls}" href="${esc(href(b.url))}" download ${tip}>${inner}</a>${b.scanUrl ? ext(b.scanUrl, esc(b.scanLabel || "VirusTotal scan"), "scan-link") : ""}</span>`;
        return ext(href(b.url), inner, cls, tip);
      })
      .join("")}${extra}</div>`;
  }

  const cover = (x) =>
    x.cover
      ? `<div class="cover">${media(x.cover, x.title || x.company)}</div>`
      : `<div class="cover cover-empty"><img src="${esc(mediaSrc(D.site.logo || ""))}" alt="" /></div>`;

  function card({ path, id, title, badge, text, meta, actions }) {
    const item = getAt(path);
    return `
      <article class="card" id="${id}" data-open="${path}">
        <button class="card-cover" type="button" data-open="${path}" aria-label="Open ${esc(title)}">${cover(item)}</button>
        <div class="card-body">
          <div class="card-top"><h3 class="card-title"><button type="button" data-open="${path}">${esc(title)}</button></h3>${badge || ""}</div>
          ${text ? `<p class="card-text">${esc(text)}</p>` : ""}
          ${meta ? `<p class="card-meta">${esc(meta)}</p>` : ""}
          ${actions || ""}
        </div>
      </article>`;
  }

  function carousel(cards) {
    return `
      <div class="car-track">${cards.join("")}</div>
      <div class="car-nav">
        <button class="car-arrow car-prev" type="button" aria-label="Previous">${ICON.left}</button>
        <button class="car-arrow car-next" type="button" aria-label="Next">${ICON.right}</button>
      </div>`;
  }
  function wireCarousel(root) {
    const track = $(".car-track", root);
    const prev = $(".car-prev", root);
    const next = $(".car-next", root);
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      root.classList.toggle("is-scrollable", max > 0);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 18) : track.clientWidth);
    prev.onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
    next.onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
    track.onscroll = update;
    window.addEventListener("resize", update);
    update();
  }

  function renderProjects() {
    $("#projectCarousel").innerHTML = carousel(
      D.projects.map((p, i) =>
        card({ path: `projects.${i}`, id: `proj-${slug(p.title)}`, title: p.title, badge: statusBadge(p), text: p.summary, actions: projectButtons(p) })
      )
    );
    const mini = D.miniProjects;
    if (!mini || !(mini.items || []).length) { $("#miniProjects").innerHTML = ""; return; }
    const visible = mini.visible || 99;
    const hasMore = mini.items.length > visible;
    $("#miniProjects").innerHTML = `
      <div class="mini-head">
        <h3 class="group-title">${esc(mini.title || "More projects")}</h3>
      </div>
      <div class="mini-body" id="miniBody">
        <div class="list mini-list${hasMore ? " is-collapsed" : ""}">${mini.items
          .map(
            (m, i) => `
          <div class="mini-row${i >= visible ? " mini-extra" : ""}" id="proj-${slug(m.title)}" data-open="miniProjects.items.${i}" tabindex="0" role="button" aria-label="Open ${esc(m.title)}"${i >= visible ? ` style="--i:${i - visible}"` : ""}>
            <div class="mini-main">
              <p class="mini-title">${esc(m.title)}</p>
              <p class="mini-desc">${esc(m.summary || m.description)}</p>
            </div>
            <div class="mini-side">
              ${statusBadge(m)}
              ${projectButtons(m)}
            </div>
          </div>`
          )
          .join("")}</div>
        ${hasMore ? `<div class="mini-more"><button type="button" class="btn-more" id="miniMore" aria-expanded="false"><span>Load all ${mini.items.length} projects</span>${ICON.chevDown}</button></div>` : ""}
      </div>`;
    const list = $(".mini-list");
    const more = $("#miniMore");
    if (!more) return;
    const label = (open) => {
      $("span", more).textContent = open ? "Show fewer projects" : `Load all ${mini.items.length} projects`;
      more.setAttribute("aria-expanded", String(open));
    };
    let busy = false;
    more.onclick = () => {
      if (busy) return;
      const extras = $$(".mini-extra", list);
      if (list.classList.contains("is-collapsed")) {
        // open: rows slide in one after another
        list.classList.remove("is-collapsed");
        extras.forEach((r) => { r.classList.remove("is-leaving"); r.classList.add("is-entering"); });
        setTimeout(() => extras.forEach((r) => r.classList.remove("is-entering")), 600 + extras.length * 45);
        label(true);
      } else {
        // close: rows fade out, then the list folds back
        busy = true;
        extras.forEach((r) => r.classList.add("is-leaving"));
        label(false);
        setTimeout(() => {
          list.classList.add("is-collapsed");
          extras.forEach((r) => r.classList.remove("is-leaving"));
          busy = false;
          const top = $("#miniProjects").getBoundingClientRect().top;
          if (top < 0) $("#miniProjects").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 260);
      }
    };
  }

  const brandChips = (brands = []) =>
    brands.filter((b) => b && b.name).map((b) => (b.url ? ext(b.url, esc(b.name), "tag tag-link") : `<span class="tag">${esc(b.name)}</span>`)).join("");

  function experienceRow(x, path) {
    return `
      <div class="row" data-open="${path}" id="exp-${slug(x.company)}" tabindex="0" role="button" aria-label="Open ${esc(x.company)}">
        <div>
          <p class="row-company">${esc(x.company)}</p>
          ${x.location ? `<p class="row-sub">${esc(x.location)}</p>` : ""}
          ${(x.brands || []).length ? `<div class="tags">${brandChips(x.brands)}</div>` : ""}
        </div>
        <div>${(x.roles || [])
          .map((r) => `<div class="role"><p class="role-title">${esc(r.title)}${r.period ? `<span class="role-period">${esc(r.period)}</span>` : ""}</p>${r.summary ? `<p class="role-summary">${esc(r.summary)}</p>` : ""}</div>`)
          .join("")}</div>
        <div class="row-period"><p class="${x.current ? "current" : ""}">${esc(x.period)}</p>${x.duration ? `<p class="row-duration">${esc(x.duration)}</p>` : ""}</div>
      </div>`;
  }

  // small logo tile; falls back to the brand's initials if the logo file is missing
  const initials = (name = "") => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  function brandCard(x, path) {
    const role = (x.roles || [])[0] || {};
    const logo = x.logo && x.logo.src ? x.logo.src : x.logo || x.cover || "";
    return `
      <article class="card brand-card" id="exp-${slug(x.company)}" data-open="${path}">
        <div class="brand-top">
          <div class="brand-logo-tile"><span>${esc(initials(x.company))}</span>${logo ? `<img src="${esc(mediaSrc(logo))}" alt="" onerror="this.remove()" />` : ""}</div>
          ${dateBadge(x)}
        </div>
        <h3 class="card-title"><button type="button" data-open="${path}">${esc(x.company)}</button></h3>
        ${role.title ? `<p class="brand-role">${esc(role.title)}</p>` : ""}
        ${x.summary || role.summary ? `<p class="card-text brand-desc">${esc(x.summary || role.summary)}</p>` : ""}
        ${x.duration || x.location ? `<p class="card-meta">${esc([x.location, x.duration].filter(Boolean).join(" · "))}</p>` : ""}
      </article>`;
  }

  function renderExperience() {
    $("#experienceGroups").innerHTML = D.experience
      .map((g, gi) => {
        const items = g.items || [];
        const head = `<h3 class="group-title">${esc(g.title)}</h3>`;
        if ((g.display || (gi === 0 ? "list" : "cards")) === "cards") {
          const cards = items.map((x, ii) => brandCard(x, `experience.${gi}.items.${ii}`));
          return `<div class="exp-group">${head}<div class="carousel">${carousel(cards)}</div></div>`;
        }
        return `<div class="exp-group">${head}<div class="list">${items.map((x, ii) => experienceRow(x, `experience.${gi}.items.${ii}`)).join("")}</div></div>`;
      })
      .join("");
  }

  function logoHTML(logo = {}, name = "") {
    if (!logo || !logo.src) return `<div class="cert-logo cert-logo-empty"><span>${esc(initials(name))}</span></div>`;
    const z = Number(logo.zoom) || 1, x = Number(logo.x) || 0, y = Number(logo.y) || 0;
    return `<div class="cert-logo"><div class="cert-logo-inner" style="transform: translate(${x}%, ${y}%) scale(${z})">${media(logo.src, "")}</div></div>`;
  }
  function renderCertificates() {
    const intro = D.certificatesIntro;
    const head = $("#certHead");
    if (head && intro) {
      const inner = `<h2 class="section-title">Certificates</h2>${intro.text ? `<p class="section-sub">${esc(intro.text)}</p>` : ""}`;
      head.innerHTML = intro.url ? `<a class="head-link" href="${esc(intro.url)}" target="_blank" rel="noopener">${inner}</a>` : inner;
    }
    const usedIds = new Set();
    const certId = (c) => {
      let id = `cert-${slug(c.title)}`;
      if (usedIds.has(id)) id = `${id}-${slug(c.issuer || c.id)}`;
      usedIds.add(id);
      return id;
    };
    // long credential IDs are shortened, with a "..." button to show all of it
    const credential = (id) => {
      id = String(id);
      if (id.length <= 14) return `<p class="cert-id">Credential ID: ${esc(id)}</p>`;
      return `<p class="cert-id cert-id-long">Credential ID: <span class="cid-short">${esc(id.slice(0, 8))}</span><span class="cid-full">${esc(id)}</span><button type="button" class="cid-more" aria-expanded="false" aria-label="Show full credential ID">...</button></p>`;
    };
    $("#certCarousel").innerHTML = carousel(
      D.certificates.map(
        (c, ci) => `
      <article class="cert" id="${certId(c)}">
        ${clean(c.units).length ? `
        <div class="cert-units">
          <button type="button" class="cert-info" aria-label="Unit certificates for ${esc(c.title)}" aria-describedby="units-${esc(c.id)}">${INFO_ICON}</button>
          <div class="cert-units-tip" role="tooltip" id="units-${esc(c.id)}">
            <p>${esc(c.unitsLabel || "Includes certificates for:")}</p>
            <ul>${clean(c.units).map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
          </div>
        </div>` : ""}
        ${logoHTML(c.logo, c.issuer)}
        ${c.issuer ? `<p class="cert-issuer">${esc(c.issuer)}</p>` : ""}
        <h3 class="cert-title">${esc(c.title)}</h3>
        ${c.date ? `<p class="cert-date">Issued on ${esc(c.date)}</p>` : ""}
        ${clean(c.tools).length || clean(c.skills).length ? `<div class="tags cert-tags">${clean(c.tools).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}${clean(c.skills).map((t) => `<span class="tag tag-skill">${esc(t)}</span>`).join("")}</div>` : ""}
        <div class="cert-foot">
          ${c.verifyUrl ? ext(c.verifyUrl, "Verify", "btn btn-dark btn-sm") : c.image ? `<button type="button" class="btn btn-dark btn-sm" data-certimg="${ci}">View</button>` : ""}
          ${c.credentialId ? credential(c.credentialId) : `<p class="cert-id" aria-hidden="true">&nbsp;</p>`}
        </div>
      </article>`
      )
    );
  }

  /* =========================================================
     POPUPS
     ========================================================= */
  const stack = [];
  const closeTimers = new WeakMap();
  function openOverlay(el) {
    clearTimeout(closeTimers.get(el));
    el.classList.remove("is-closing");
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (!stack.includes(el)) stack.push(el);
    document.body.classList.add("is-locked");
  }
  const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function closeOverlay(el) {
    if (!el || !el.classList.contains("is-open")) return;
    el.setAttribute("aria-hidden", "true");
    const i = stack.indexOf(el);
    if (i > -1) stack.splice(i, 1);
    if (!stack.length) document.body.classList.remove("is-locked");
    if (el.id === "detail") stopVoice();
    $$("video[controls]", el).forEach((v) => v.pause());
    const finish = () => {
      el.classList.remove("is-open", "is-closing");
      if (el.id === "preview" || el.id === "certView") el.innerHTML = "";
    };
    if (reduceMotion()) return finish();
    el.classList.add("is-closing");
    closeTimers.set(el, setTimeout(finish, 200));
  }
  const closeAll = () => [...stack].forEach(closeOverlay);
  const flash = (el) => { el.classList.add("is-flash"); setTimeout(() => el.classList.remove("is-flash"), 1600); };

  /* ---------- image slider ---------- */
  const hasWork = (s) => (s.screenshots || []).some(hasShot) || (s.files || []).some((f) => f.url);
  const hasShot = (sh) => sh && (sh.src || (sh.chart && window.Charts && Charts.has(sh.chart)));
  const slidesMarkup = (shots, fallback) =>
    shots.length
      ? shots.map((sh) => `<figure class="slide">${
          sh.chart ? `<div class="chart-slide" data-chart="${esc(sh.chart)}"></div>`
          : sh.controls && isVideo(sh.src) ? `<video src="${esc(mediaSrc(sh.src))}" controls playsinline preload="metadata"></video>`
          : media(sh.src, sh.title || "")}</figure>`).join("")
      : `<div class="slide">${fallback}</div>`;
  // draw charts in a slider and replay the one on the current slide
  const playSlide = (root, i) => {
    if (root) $$("video[controls]", root).forEach((v, k) => { if (!v.closest(".slide") || [...root.querySelectorAll(".slide")].indexOf(v.closest(".slide")) !== i) v.pause(); });
    const slide = root && root.querySelectorAll(".slide")[i];
    const chart = slide && slide.querySelector(".chart-slide");
    if (chart && window.Charts) Charts.play(chart);
  };
  const sliderFrame = (inner, extraBtn = "") => `
    <div class="slides-viewport"><div class="slides-track">${inner}</div></div>${extraBtn}`;
  // arrows sit under the picture so they never cover it
  const slideNav = (dark = false) => `
    <div class="slide-nav${dark ? " slide-nav-dark" : ""}">
      <button class="slide-arrow slide-prev" type="button" aria-label="Previous">${ICON.left}</button>
      <div class="slide-dots"></div>
      ${dark ? "" : `<button class="slide-auto" type="button" aria-pressed="true" title="Auto-play slides">${ICON.pause}<span>Auto</span></button>`}
      <button class="slide-arrow slide-next" type="button" aria-label="Next">${ICON.right}</button>
    </div>`;
  // auto-play: on by default, the choice is remembered on this device
  const AUTO_KEY = "portfolio-autoslide";
  const autoPref = () => { try { return localStorage.getItem(AUTO_KEY) !== "off"; } catch (_) { return true; } };
  const saveAuto = (on) => { try { localStorage.setItem(AUTO_KEY, on ? "on" : "off"); } catch (_) {} };

  function makeSlider(root, count, onChange, opts = {}) {
    const nav = root.nextElementSibling && root.nextElementSibling.classList.contains("slide-nav") ? root.nextElementSibling : root;
    const track = $(".slides-track", root), prev = $(".slide-prev", nav), next = $(".slide-next", nav), dots = $(".slide-dots", nav);
    let index = 0;
    root.classList.toggle("has-many", count > 1);
    nav.classList.toggle("has-many", count > 1);
    dots.innerHTML = count > 1 ? Array.from({ length: count }, (_, i) => `<button type="button" aria-label="Image ${i + 1}"></button>`).join("") : "";
    const autoBtn = $(".slide-auto", nav);
    let auto = !!autoBtn && count > 1 && !reduceMotion() && autoPref();
    let timer = null, hover = false;
    const stop = () => { clearInterval(timer); timer = null; };
    const tick = () => {
      if (!root.isConnected) return stop();
      if (hover || document.hidden || !root.closest(".overlay.is-open")) return;
      const slide = root.querySelectorAll(".slide")[index];
      const v = slide && slide.querySelector("video[controls]");
      if (v && !v.paused) return; // let a playing video finish
      go(index + 1 >= count ? 0 : index + 1, true);
    };
    const start = () => { stop(); if (auto) timer = setInterval(tick, opts.interval || 8000); };
    const syncAuto = () => {
      if (!autoBtn) return;
      autoBtn.classList.toggle("is-on", auto);
      autoBtn.setAttribute("aria-pressed", String(auto));
      autoBtn.setAttribute("aria-label", auto ? "Turn off auto-play" : "Turn on auto-play");
      autoBtn.innerHTML = `${auto ? ICON.pause : ICON.play}<span>Auto</span>`;
    };
    if (autoBtn) {
      autoBtn.onclick = () => { auto = !auto; saveAuto(auto); syncAuto(); start(); };
      root.addEventListener("mouseenter", () => (hover = true));
      root.addEventListener("mouseleave", () => (hover = false));
      syncAuto();
    }
    function go(i, fromAuto = false) {
      if (!fromAuto) start();
      index = Math.max(0, Math.min(count - 1, i));
      track.style.transform = `translateX(${-index * 100}%)`;
      prev.disabled = index === 0;
      next.disabled = index >= count - 1;
      $$("button", dots).forEach((d, di) => d.classList.toggle("is-active", di === index));
      onChange && onChange(index);
    }
    prev.onclick = () => go(index - 1);
    next.onclick = () => go(index + 1);
    dots.onclick = (e) => { const b = e.target.closest("button"); if (b) go($$("button", dots).indexOf(b)); };
    let sx = null;
    track.ontouchstart = (e) => (sx = e.touches[0].clientX);
    track.ontouchend = (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      sx = null;
    };
    go(0);
    start();
    return { go, get index() { return index; } };
  }
  let detailSlider = null, lbSlider = null;

  const INFO_ICON = `<svg class="info-i fill" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><circle class="ii" cx="10" cy="5.9" r="1.45"/><rect class="ii" x="8.7" y="8.4" width="2.6" height="6.8" rx="1.3"/></svg>`;

  /* ---------- certificate picture: view only ---------- */
  // Deterrent only: no right-click, drag, long-press save or selection. It can't stop screenshots.
  function openCertImage(i) {
    const c = D.certificates[i];
    if (!c || !c.image) return;
    const el = $("#certView");
    el.innerHTML = `
      <div class="backdrop" data-close></div>
      <div class="cv" role="dialog" aria-modal="true" aria-label="${esc(c.title)} certificate">
        <div class="lb-bar"><p class="lb-title">${esc(c.title)}</p>${closeBtn}</div>
        <div class="cv-frame">
          <img src="${esc(mediaSrc(c.image))}" alt="${esc(c.title)} certificate" draggable="false" />
          <div class="cv-shield" aria-hidden="true"></div>
        </div>
      </div>`;
    const block = (e) => e.preventDefault();
    ["contextmenu", "dragstart", "selectstart", "copy"].forEach((ev) => el.addEventListener(ev, block));
    openOverlay(el);
  }

  /* ---------- voiceover ---------- */
  const voice = new Audio();
  voice.preload = "none";
  let voiceSrc = "";
  const voiceInner = (on) => `<span class="vb-ic">${on ? ICON.pause : ICON.speaker}</span><span class="vb-text">${on ? "Pause" : "Listen"}</span>${on ? `<span class="vb-bars" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}`;
  const syncVoiceButtons = () =>
    $$("[data-audio]").forEach((b) => {
      const on = !voice.paused && b.dataset.audio === voiceSrc;
      b.classList.toggle("is-playing", on);
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = voiceInner(on);
    });
  ["play", "pause", "ended"].forEach((ev) => voice.addEventListener(ev, syncVoiceButtons));
  function toggleVoice(src) {
    if (voiceSrc === src && !voice.paused) return voice.pause();
    if (voiceSrc !== src) { voiceSrc = src; voice.src = mediaSrc(src); }
    voice.play().catch(() => {});
  }
  const stopVoice = () => { if (!voice.paused) voice.pause(); };

  /* ---------- "More files" + file popup ---------- */
  function filesHTML(item, path) {
    const files = (item.files || []).filter((f) => f.url || f.name);
    if (!files.length) return "";
    return `
      <div class="more-files">
        <p class="group-label">${esc(item.filesTitle || `More files on ${item.title || ""}`)}</p>
        <div class="file-list">${files
          .map(
            (f, i) => `
          <button type="button" class="file-row" data-file="${path}.files.${i}">
            <span class="file-ic">${esc((f.type || "file").toUpperCase())}</span>
            <span class="file-name">${esc(f.name)}</span>
            ${f.brand ? `<span class="tag">${esc(f.brand)}</span>` : ""}
          </button>`
          )
          .join("")}</div>
      </div>`;
  }
  function openFile(path) {
    const f = getAt(path);
    if (!f) return;
    const el = $("#filePop");
    el.innerHTML = `
      <div class="backdrop" data-close></div>
      <div class="contact file-pop" role="dialog" aria-modal="true" aria-labelledby="fileTitle">
        <div class="detail-head"><div>
          <p class="detail-kicker">${esc((f.type || "file").toUpperCase())} file ${f.brand ? `<span class="tag">${esc(f.brand)}</span>` : ""}</p>
          <h2 class="contact-title" id="fileTitle">${esc(f.name)}</h2>
        </div>${closeBtn}</div>
        ${(f.notices || (f.notice ? [{ icon: "lock", text: f.notice }] : []))
          .map((n) => `<div class="notice notice-${esc(n.icon || "info")}">${n.icon === "lock" ? ICON.lock : INFO_ICON}<p>${esc(n.text)}</p></div>`)
          .join("")}
        ${f.description ? `<p class="detail-desc">${esc(f.description)}</p>` : ""}
        ${chipGroup("Tools used", f.tools)}
        ${f.url ? `<div class="actions">${ext(href(f.url), `${ICON.open}<span>Open ${esc((f.type || "file").toUpperCase())}</span>`, "btn btn-dark")}</div>` : ""}
      </div>`;
    openOverlay(el);
  }

  /* ---------- detail popup (services, projects, experience) ---------- */
  function findExperience(name) {
    for (let gi = 0; gi < D.experience.length; gi++) {
      const ii = (D.experience[gi].items || []).findIndex((x) => same(x.company, name) || (x.brands || []).some((b) => same(b.name, name)));
      if (ii > -1) return `experience.${gi}.items.${ii}`;
    }
    return null;
  }
  function chipGroup(title, items, kind) {
    const list = clean(items);
    if (!list.length) return "";
    const chips = list
      .map((t) => {
        if (kind === "experience") { const p = findExperience(t); if (p) return `<button class="tag tag-link" type="button" data-open="${p}">${esc(t)}</button>`; }
        if (kind === "projects") { const i = D.projects.findIndex((x) => same(x.title, t)); if (i > -1) return `<button class="tag tag-link" type="button" data-open="projects.${i}">${esc(t)}</button>`; }
        if (kind === "certificates" && D.certificates.some((c) => same(c.title, t))) return `<button class="tag tag-link" type="button" data-cert="${esc(t)}">${esc(t)}</button>`;
        return `<span class="tag">${esc(t)}</span>`;
      })
      .join("");
    return `<div class="chip-group"><p class="group-label">${esc(title)}</p><div class="tags">${chips}</div></div>`;
  }
  function achievements(list = []) {
    const items = (list || []).filter((a) => a.value || a.icon || a.label).slice(0, 3);
    if (!items.length) return "";
    return `<div class="achievements" style="--n:${items.length}">${items
      .map((a) => `<div class="achievement"><div class="ach-main">${a.icon ? media(a.icon, a.label, "ach-icon") : esc(a.value)}</div>${a.label ? `<p class="ach-label">${esc(a.label)}</p>` : ""}</div>`)
      .join("")}</div>`;
  }
  const closeBtn = `<button class="icon-btn" type="button" data-close aria-label="Close">${ICON.close}</button>`;

  // version history list (newest first); long lists fold after 4 entries
  const VERSION_SVG = `<svg viewBox="0 0 24 24" class="fill" aria-hidden="true"><path d="M12.93 2.88l7.19 3.8c1.06.56 1.06 2.09 0 2.65l-1.28.67 1.28.67c1.06.57 1.06 2.09 0 2.66l-1.28.67 1.28.67c1.06.56 1.06 2.09 0 2.65l-7.19 3.8c-.58.31-1.28.31-1.87 0l-7.18-3.8c-1.07-.56-1.07-2.09 0-2.65l1.27-.67-1.27-.67c-1.07-.57-1.07-2.09 0-2.66l1.27-.67-1.27-.67c-1.07-.56-1.07-2.09 0-2.65l7.18-3.8c.59-.31 1.29-.31 1.87 0zM16.7 15.13l-3.77 1.99c-.58.31-1.28.31-1.87 0L7.3 15.13 5.65 16 12 19.35 18.35 16l-1.65-.87zm0-4l-3.77 1.99c-.53.28-1.16.31-1.71.08l-.16-.08L7.3 11.13 5.65 12 12 15.35 18.35 12l-1.65-.87zM12 4.65L5.65 8 12 11.35 18.35 8 12 4.65z"/></svg>`;
  const versionButton = (item, path) =>
    (item.versions || []).filter((x) => x && (x.v || x.notes)).length > 1
      ? `<button type="button" class="btn btn-round btn-version" data-versions="${esc(path)}" aria-label="Version history" title="Version history">${VERSION_SVG}</button>`
      : "";
  function openVersions(path) {
    const item = getAt(path);
    if (!item) return;
    const list = (item.versions || []).filter((x) => x && (x.v || x.notes));
    const el = $("#filePop");
    el.innerHTML = `
      <div class="backdrop" data-close></div>
      <div class="contact ver-pop" role="dialog" aria-modal="true" aria-labelledby="verTitle">
        <div class="detail-head"><div>
          <p class="detail-kicker">${esc(item.title || "")} ${statusBadge(item)}</p>
          <h2 class="contact-title" id="verTitle">${esc(item.versionsTitle || "Version history")}</h2>
        </div>${closeBtn}</div>
        <ol class="ver-list ver-list-pop">${list.map((x, i) => `<li${i === 0 ? ' class="is-latest"' : ""}><span class="ver-tag">${esc(verText(x.v))}</span><span>${esc(x.notes || "")}</span>${i === 0 ? '<span class="ver-now">Latest</span>' : ""}</li>`).join("")}</ol>
      </div>`;
    openOverlay(el);
  }

  function versionLog(item) {
    const list = (item.versions || []).filter((x) => x && (x.v || x.notes));
    if (!list.length) return "";
    const row = (x) => `<li><span class="ver-tag">${esc(verText(x.v))}</span><span>${esc(x.notes || "")}</span></li>`;
    const head = list.slice(0, 4), rest = list.slice(4);
    return `
      <div class="chip-group ver-log">
        <p class="group-label">${esc(item.versionsTitle || "Version history")}</p>
        <ul class="ver-list">${head.map(row).join("")}</ul>
        ${rest.length ? `<details class="ver-more"><summary><span class="when-closed">Show ${rest.length} older versions</span><span class="when-open">Hide older versions</span></summary><ul class="ver-list">${rest.map(row).join("")}</ul></details>` : ""}
      </div>`;
  }
  const legacyBtn = (item, cls) =>
    `<button type="button" class="${cls}" data-preview="${esc(item.legacy.url)}" data-title="${esc(item.legacy.title || `${item.company} (legacy)`)}" data-locked="1">${BTN_ICONS.globe}<span>${esc(item.legacy.label || "Legacy website")}</span></button>`;

  function info(item, root, path = "") {
    if (root === "experience") {
      const roles = (item.roles || []).filter((r) => r.title);
      const legacyThumb = item.legacy && item.legacy.url && item.legacy.thumb;
      return `
        <div class="detail-head"><div>
          <p class="detail-kicker">Experience ${dateBadge(item)}</p>
          <h2 class="detail-title" id="detailTitle">${esc(item.company)}</h2>
          ${item.location || item.duration ? `<p class="detail-meta">${esc([item.location, item.duration].filter(Boolean).join(" · "))}</p>` : ""}
          ${roles.length ? `
          <ol class="role-line${roles.length > 1 ? " is-multi" : ""}" aria-label="${roles.length > 1 ? "My roles" : "My role"}">
            ${roles.map((r) => `<li><span class="role-ic" aria-hidden="true">${ICON.briefcase}</span><div><p class="role-name">${esc(r.title)}</p>${r.period ? `<p class="role-when">${esc(r.period)}</p>` : ""}</div></li>`).join("")}
          </ol>` : ""}
        </div>${closeBtn}</div>
        ${item.notice && item.notice.text ? `<div class="warn-note"><span class="warn-chip">${ICON.alert || ""}${esc(item.notice.label || "Heads up")}</span><p>${esc(item.notice.text)}</p></div>` : ""}
        ${item.about ? `<p class="detail-desc exp-about">${esc(item.about)}</p>` : ""}
        ${item.url || (item.legacy && item.legacy.url && !legacyThumb) ? `<div class="actions">${item.url ? ext(item.url, "Visit website", "btn btn-dark") : ""}${
          item.legacy && item.legacy.url && !legacyThumb ? legacyBtn(item, "btn btn-soft") : ""
        }</div>` : ""}
        ${achievements(item.achievements)}
        ${(item.brands || []).some((b) => b.name) ? `<div class="chip-group"><p class="group-label">Brands</p><div class="tags">${brandChips(item.brands)}</div></div>` : ""}
        ${chipGroup("Tools", item.tools)}
        ${chipGroup("Skills", item.skills)}
        ${chipGroup("Projects", item.projects, "projects")}
        ${chipGroup("Certificates", item.certificates, "certificates")}
        ${item.disclaimer ? `<p class="fine">${esc(item.disclaimer).replace(/\n/g, "<br>")}</p>` : ""}
        ${filesHTML(item, path)}`;
    }
    const isProject = root === "projects" || root === "miniProjects";
    return `
      <div class="detail-head"><div>
        <p class="detail-kicker">${isProject ? "Project" : "Service"} ${isProject ? statusBadge(item) : ""}</p>
        <h2 class="detail-title" id="detailTitle">${esc(item.title)}</h2>
      </div>${closeBtn}</div>
      ${item.description ? `<p class="detail-desc">${esc(item.description)}</p>` : ""}
      ${root === "miniProjects" ? projectButtons(item, true, versionButton(item, path)) : root === "projects" ? projectButtons(item, false, versionButton(item, path)) : ""}
      ${achievements(item.achievements)}

      ${chipGroup("Tools", item.tools)}
      ${chipGroup("Skills", item.skills)}
      ${chipGroup(item.experienceLabel || "Experience", item.experience, "experience")}
      ${chipGroup("Projects", item.projects, "projects")}
      ${chipGroup("Certificates", item.certificates, "certificates")}
      ${item.disclaimer ? `<p class="fine">${esc(item.disclaimer).replace(/\n/g, "<br>")}</p>` : ""}
      ${root === "services" && (item.screenshots || []).some(hasShot) ? filesHTML(item, path) : ""}`;
  }

  function openDetail(path, slide = 0) {
    const item = getAt(path);
    if (!item) return;
    const root = rootOf(path);
    const el = $("#detail");
    const shots = (item.screenshots || []).filter(hasShot);
    const title = item.title || item.company || "";
    stopVoice();
    if (root === "experience" && item.legacy && item.legacy.url && item.legacy.thumb) {
      const L = item.legacy;
      el.innerHTML = `
        <div class="backdrop" data-close></div>
        <div class="detail-shell">
        <button class="icon-btn detail-x" type="button" data-close aria-label="Close">${ICON.close}</button>
        <div class="detail reverse" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
          <div class="detail-media">
            <p class="media-label">${esc(L.thumbLabel || "Legacy website")}</p>
            <div class="frame site-thumb" role="button" tabindex="0" aria-label="Open the legacy website" data-preview="${esc(L.url)}" data-title="${esc(L.title || `${item.company} (legacy)`)}" data-locked="1">
              <iframe src="${esc(mediaSrc(L.url))}" sandbox="allow-same-origin" tabindex="-1" aria-hidden="true" loading="lazy" title=""></iframe>
            </div>
            <div class="actions site-thumb-actions">${legacyBtn(item, "btn btn-dark")}</div>
          </div>
          <div class="detail-info">${info(item, root, path)}</div>
        </div>
        </div>`;
      detailSlider = null;
      const thumb = $(".site-thumb", el), fr = $("iframe", thumb);
      const fit = () => { fr.style.transform = `scale(${thumb.clientWidth / 1280})`; };
      fit();
      if (window.ResizeObserver) new ResizeObserver(fit).observe(thumb);
      if (!el.classList.contains("is-open")) openOverlay(el);
      requestAnimationFrame(fit);
      $(".detail", el).scrollTop = 0;
      fitDetail();
      return;
    }
    if (root === "experience") {
      el.innerHTML = `
        <div class="backdrop" data-close></div>
        <div class="detail no-media" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
          <div class="detail-info">${info(item, root, path)}</div>
        </div>`;
      detailSlider = null;
      if (!el.classList.contains("is-open")) openOverlay(el);
      $(".detail", el).scrollTop = 0;
      return;
    }
    el.innerHTML = `
      <div class="backdrop" data-close></div>
      <div class="detail-shell">
      <button class="icon-btn detail-x" type="button" data-close aria-label="Close">${ICON.close}</button>
      <div class="detail${root === "projects" ? " reverse" : root === "miniProjects" ? " vertical" : ""}" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
        <div class="detail-media${!shots.length && root === "services" && (item.files || []).length ? " files-only" : ""}">
          ${item.mediaLabel && shots.length ? `<p class="media-label">${esc(item.mediaLabel)}</p>` : ""}
          <div class="frame slider${item.verticalMedia ? " is-vertical" : ""}" id="detailSlider">${sliderFrame(
            slidesMarkup(shots, item.cover ? media(item.cover, title) : `<span class="frame-empty">Screenshots coming soon</span>`),
            shots.length ? `<button class="frame-btn" type="button" data-expand aria-label="View bigger">${ICON.expand}</button>` : ""
          )}</div>
          ${slideNav()}
          <div class="shot-info" id="shotInfo"></div>
          ${root !== "services" || !shots.length ? filesHTML(item, path) : ""}
        </div>
        <div class="detail-info">${info(item, root, path)}</div>
      </div>
      </div>`;
    if (window.Charts) Charts.mount(el);
    const infoEl = $("#shotInfo", el);
    const frame = $("#detailSlider", el);
    let lastInfo = "";
    detailSlider = makeSlider(frame, Math.max(shots.length, 1), (i) => {
      playSlide(frame, i);
      const sh = shots[i];
      if (!sh) { infoEl.innerHTML = ""; lastInfo = ""; return; }
      const tags = [...clean(sh.projects), ...clean(sh.brands)].map((n) => `<span class="tag">${esc(n)}</span>`);
      const chips = [...clean(sh.brands).map((n) => `<span class="brand-chip">${esc(n)}</span>`), ...clean(sh.projects).map((n) => `<span class="tag">${esc(n)}</span>`)];
      const note = sh.note
        ? `<span class="info-wrap"><button type="button" class="info-pill" aria-describedby="shotNote">${INFO_ICON}<span class="info-label">${esc(sh.noteLabel || "About this data")}</span></button><span class="info-tip" role="tooltip" id="shotNote">${esc(sh.note)}</span></span>`
        : "";
      const voiceBtn = sh.audio ? `<button type="button" class="btn-voice" data-audio="${esc(sh.audio)}" aria-pressed="false" aria-label="Listen to the voiceover">${voiceInner(false)}</button>` : "";
      const meta = chips.length || note || voiceBtn ? `<div class="shot-meta">${chips.join("")}${note}${voiceBtn ? `<span class="meta-spacer"></span>${voiceBtn}` : ""}</div>` : "";
      const html = `${sh.title ? `<h3 class="shot-title">${esc(sh.title)}</h3>` : ""}${meta}${sh.caption ? `<p class="shot-caption">${esc(sh.caption)}</p>` : ""}${sh.disclaimer ? `<p class="fine">${esc(sh.disclaimer)}</p>` : ""}`;
      // slides that share the same story keep the text (and the voiceover) as is
      if (html !== lastInfo) { infoEl.innerHTML = html; lastInfo = html; syncVoiceButtons(); refit(); }
    });
    const expand = $("[data-expand]", el);
    if (expand) expand.onclick = () => openLightbox(title, shots, detailSlider.index);
    if (!el.classList.contains("is-open")) openOverlay(el);
    $(".detail", el).scrollTop = 0;
    detailSlider.go(slide);
    $$(".detail-media, .detail-info", el).forEach((c) => (c.scrollTop = 0));
    fitDetail();
  }

  /* two-column popups: height follows the shorter side, the longer side scrolls on its own */
  const TWO_COL = window.matchMedia ? matchMedia("(min-width: 1081px)") : { matches: true };
  function fitDetail(again = false) {
    const d = $("#detail .detail:not(.vertical):not(.no-media)");
    if (!d) return;
    const cols = [$(".detail-media", d), $(".detail-info", d)].filter(Boolean);
    const vframe = $(".frame.is-vertical", d);
    if (vframe && !again) vframe.style.width = "";
    d.classList.remove("is-fitted");
    d.style.height = "";
    cols.forEach((c) => c.classList.remove("has-more"));
    if (!TWO_COL.matches || cols.length < 2) return;
    // measure each side at its natural height
    d.classList.add("is-fitted", "is-measuring");
    const [h1, h2] = cols.map((c) => c.scrollHeight);
    d.classList.remove("is-fitted", "is-measuring");
    const maxH = window.innerHeight - 48, minH = 460;
    const target = Math.min(maxH, Math.max(Math.min(h1, h2), Math.min(Math.max(h1, h2), minH)));
    // both sides fit, or the difference is too small to bother scrolling
    if (Math.max(h1, h2) <= target + 60 && Math.max(h1, h2) <= maxH) return;
    // a vertical video shrinks to fit instead of being cut off
    if (vframe && !again && h1 > target) {
      const fh = vframe.offsetHeight, newH = Math.max(340, fh - (h1 - target));
      vframe.style.width = `${Math.round((newH * 9) / 16)}px`;
      return fitDetail(true);
    }
    d.style.height = `${target}px`;
    d.classList.add("is-fitted");
    cols.forEach(markMore);
  }
  // soft fade at the bottom while a side still has more to scroll
  function markMore(c) {
    c.classList.toggle("has-more", c.scrollTop + c.clientHeight < c.scrollHeight - 4);
  }
  document.addEventListener("scroll", (e) => { const c = e.target; if (c && c.classList && (c.classList.contains("detail-media") || c.classList.contains("detail-info"))) markMore(c); }, true);
  let fitRaf = 0;
  const refit = () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitDetail); };
  window.addEventListener("resize", refit);
  // images, version history and slide text can change a side's height
  document.addEventListener("load", (e) => { if (e.target.closest && e.target.closest("#detail")) refit(); }, true);
  document.addEventListener("toggle", (e) => { if (e.target.closest && e.target.closest("#detail")) refit(); }, true);

  function openLightbox(title, shots, start) {
    const el = $("#lightbox");
    el.innerHTML = `
      <div class="backdrop backdrop-dark" data-close></div>
      <div class="lb" role="dialog" aria-modal="true" aria-label="${esc(title)} screenshots">
        <div class="lb-bar"><span class="lb-title" id="lbTitle"></span><span class="lb-count" id="lbCount"></span>
          <button class="icon-btn icon-btn-dark" type="button" data-close aria-label="Close">${ICON.close}</button></div>
        <div class="lb-frame slider" id="lbSlider">${sliderFrame(slidesMarkup(shots, ""))}</div>
        ${slideNav(true)}
      </div>`;
    if (window.Charts) Charts.mount(el);
    lbSlider = makeSlider($("#lbSlider", el), shots.length, (i) => {
      playSlide($("#lbSlider", el), i);
      $("#lbTitle", el).textContent = shots[i]?.title || title;
      $("#lbCount", el).textContent = shots.length > 1 && !shots.some((x) => x.chart) ? `${i + 1} / ${shots.length}` : "";
      detailSlider && detailSlider.go(i);
    });
    lbSlider.go(start);
    openOverlay(el);
  }

  /* ---------- website preview (desktop / phone) ---------- */
  let sbWidth = null;
  function scrollbarWidth() {
    if (sbWidth !== null) return sbWidth;
    const d = document.createElement("div");
    d.style.cssText = "position:absolute;top:-999px;width:100px;height:100px;overflow:scroll";
    document.body.append(d);
    sbWidth = d.offsetWidth - d.clientWidth;
    d.remove();
    return sbWidth;
  }
  function fitPhone() {
    const stage = $("#pvStage"), phone = stage && $(".phone", stage);
    if (!phone || !stage.classList.contains("is-mobile")) return;
    const s = Math.min(1, (stage.clientHeight - 32) / 868, (stage.clientWidth - 32) / 414);
    // zoom re-lays out and re-renders the page at the smaller size, so text stays sharp
    phone.style.zoom = s;
  }
  window.addEventListener("resize", fitPhone);
  // view-only copy of a site: no scripts, no clicks, no navigation
  const LOCK_CSS = `#wpconsent-root,#wpconsent-container,.wpconsent-banner-holder{display:none!important}
a,button,input,select,textarea,label,summary,iframe,[role=button],[onclick]{pointer-events:none!important;cursor:default!important}
html,body{cursor:default!important}`;
  function lockFrame(frame, wrap) {
    const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
    frame.addEventListener("load", () => {
      let doc = null;
      try { doc = frame.contentDocument; } catch (_) {}
      // the legacy page carries its own lock styles too, so this is only a second layer
      if (!doc || !doc.head) return;
      const st = doc.createElement("style");
      st.textContent = LOCK_CSS;
      doc.head.append(st);
      ["click", "auxclick", "dblclick", "submit", "contextmenu", "dragstart"].forEach((ev) => doc.addEventListener(ev, stop, true));
      doc.addEventListener("keydown", (e) => { if (e.key === "Enter") stop(e); }, true);
    });
  }
  function openPreview(url, title, locked = false) {
    const el = $("#preview");
    const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, "");
    el.innerHTML = `
      <div class="backdrop backdrop-dark" data-close></div>
      <div class="pv" role="dialog" aria-modal="true" aria-label="Preview ${esc(title)}">
        <div class="pv-bar">
          <span class="pv-title">${esc(title)}</span>
          <div class="pv-toggle" role="group" aria-label="Device">
            <button type="button" data-device="desktop">${ICON.desktop}<span>Desktop</span></button>
            <button type="button" data-device="mobile">${ICON.phone}<span>Mobile</span></button>
          </div>
          ${locked ? `<span class="pv-lock">View only</span>` : ext(url, "Open in new tab", "pv-open")}
          <button class="icon-btn icon-btn-dark" type="button" data-close aria-label="Close">${ICON.close}</button>
        </div>
        <div class="pv-stage" id="pvStage">
          <div class="pv-desktop"></div>
          <div class="phone" style="--sb:${scrollbarWidth()}px"><div class="phone-screen">
            <div class="phone-status"><span>${esc(now)}</span><span class="phone-island"></span>
              <span class="phone-icons" aria-hidden="true"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.5" y="2.5" width="16" height="7" rx="1.6"/><rect x="24" y="4" width="1.6" height="4" rx=".8" opacity=".45"/></svg></span></div>
            <div class="phone-viewport"></div><div class="phone-home"></div>
          </div></div>
        </div>
      </div>`;
    const frame = document.createElement("iframe");
    frame.src = url;
    frame.title = `${title} preview`;
    frame.referrerPolicy = "no-referrer";
    if (locked) {
      frame.setAttribute("sandbox", "allow-same-origin");
      lockFrame(frame, $(".pv", el));
    }
    const stage = $("#pvStage", el);
    const setDevice = (device) => {
      $$("[data-device]", el).forEach((x) => x.classList.toggle("is-active", x.dataset.device === device));
      stage.classList.toggle("is-mobile", device === "mobile");
      const target = $(device === "mobile" ? ".phone-viewport" : ".pv-desktop", el);
      if (frame.parentNode !== target) target.append(frame);
      fitPhone();
    };
    el.querySelector(".pv-toggle").onclick = (e) => { const b = e.target.closest("[data-device]"); if (b) setDevice(b.dataset.device); };
    openOverlay(el);
    setDevice(window.innerWidth < 700 ? "mobile" : "desktop");
  }

  /* ---------- contact popup ---------- */
  function openContact() {
    const s = D.site;
    const el = $("#contact");
    const dl = (url, label) => (url ? `<a class="cv-btn" href="${esc(href(url))}" download>${ICON.download}<span>${label}</span></a>` : "");
    const downloads = [dl(s.cvUrl, "Download Curriculum Vitae (CV)"), dl(s.resumeUrl, "Download Resume")].filter(Boolean).join("");
    el.innerHTML = `
      <div class="backdrop" data-close></div>
      <div class="contact" role="dialog" aria-modal="true" aria-labelledby="contactTitle">
        <div class="detail-head"><h2 class="contact-title" id="contactTitle">Let's talk</h2>${closeBtn}</div>
        <p class="contact-sub">Email is the fastest way to reach me.</p>
        ${s.email ? `<div class="email-box"><a href="mailto:${esc(s.email)}">${ICON.mail}<span>${esc(s.email)}</span></a><button type="button" class="icon-btn" id="copyEmail" aria-label="Copy email address" title="Copy">${ICON.copy}</button></div>` : ""}
        ${downloads ? `<div class="cv-btns">${downloads}</div>` : ""}
        <div class="contact-links">${linkChips(false)}</div>
      </div>`;
    const copy = $("#copyEmail", el);
    if (copy)
      copy.onclick = async () => {
        try { await navigator.clipboard.writeText(s.email); copy.innerHTML = ICON.check; setTimeout(() => (copy.innerHTML = ICON.copy), 1500); } catch (_) {}
      };
    openOverlay(el);
  }

  /* ---------- one click handler for the page ---------- */
  function goToCert(name) {
    closeAll();
    const el = document.getElementById(`cert-${slug(name)}`);
    if (el) { el.scrollIntoView({ block: "center", inline: "center" }); flash(el); }
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const closer = t.closest("[data-close]");
    if (closer) return closeOverlay(closer.closest(".overlay"));
    if (t.closest("[data-contact]")) return openContact();
    if (t.closest("[data-theme-toggle]")) return setTheme(currentTheme() === "dark" ? "light" : "dark");
    const vb2 = t.closest("[data-versions]");
    if (vb2) return openVersions(vb2.dataset.versions);
    const ci = t.closest("[data-certimg]");
    if (ci) return openCertImage(+ci.dataset.certimg);
    const cm = t.closest(".cid-more");
    if (cm) {
      const p = cm.closest(".cert-id");
      const open = p.classList.toggle("is-open");
      cm.setAttribute("aria-expanded", String(open));
      cm.textContent = open ? "Less" : "...";
      cm.setAttribute("aria-label", open ? "Show shorter credential ID" : "Show full credential ID");
      return;
    }
    const vb = t.closest("[data-audio]");
    if (vb) return toggleVoice(vb.dataset.audio);
    const fr = t.closest("[data-file]");
    if (fr) return openFile(fr.dataset.file);
    const pv = t.closest("[data-preview]");
    if (pv) { e.preventDefault(); return openPreview(pv.dataset.preview, pv.dataset.title || "", pv.dataset.locked === "1"); }
    const cert = t.closest("[data-cert]");
    if (cert) return goToCert(cert.dataset.cert);
    if (t.closest("a")) return;
    const op = t.closest("[data-open]");
    if (op) openDetail(op.dataset.open);
  });
  document.addEventListener("keydown", (e) => {
    const top = stack[stack.length - 1];
    if (e.key === "Escape" && top) return closeOverlay(top);
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".row[data-open], .mini-row[data-open]")) { e.preventDefault(); openDetail(e.target.dataset.open); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".site-thumb[data-preview]")) { e.preventDefault(); openPreview(e.target.dataset.preview, e.target.dataset.title || "", true); }
    if (top && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const d = e.key === "ArrowRight" ? 1 : -1;
      if (top.id === "lightbox" && lbSlider) lbSlider.go(lbSlider.index + d);
      else if (top.id === "detail" && detailSlider) detailSlider.go(detailSlider.index + d);
    }
  });

  /* ---------------- go ---------------- */
  renderHeader();
  renderHero();
  renderStats();
  renderAreas();
  renderProjects();
  renderExperience();
  renderCertificates();
  applyTheme(currentTheme());
  $$(".carousel").forEach(wireCarousel);

  // load the other hero picture in the background, so switching modes is instant
  window.addEventListener("load", () => {
    const other = heroSrc(currentTheme() === "dark" ? "light" : "dark");
    if (other) setTimeout(() => { new Image().src = mediaSrc(other); }, 1200);
  });

  /* ---------- simple animations: fade things up as they come into view ---------- */
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim");
    const groups = [".section-title", ".section-sub", ".stat", ".area", ".card", ".mini-head", ".mini-list", ".group-title", ".list", ".cert"];
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          seen.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    groups.forEach((sel) =>
      $$(sel).forEach((el) => {
        if (el.closest(".overlay")) return;
        const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(sel)) : [];
        el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 5) * 70}ms`);
        el.classList.add("reveal");
        seen.observe(el);
      })
    );
  }
})();
