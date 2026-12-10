// ---------- Language ----------
const params = new URLSearchParams(location.search);
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let LANG = params.get("lang") || store.get("lang") || "ar";
if (!I18N[LANG]) LANG = "ar";

const t = (key) => I18N[LANG][key] ?? key;
const L = (obj) => (obj && typeof obj === "object" ? obj[LANG] || obj.ar || "" : obj || "");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const renderHooks = [];
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  const btn = document.getElementById("lang");
  if (btn) btn.textContent = LANG === "ar" ? "EN" : "ع";
  renderHooks.forEach((fn) => fn());
  observeReveal();
}
document.getElementById("lang")?.addEventListener("click", () => {
  LANG = LANG === "ar" ? "en" : "ar";
  store.set("lang", LANG);
  applyLang();
});

// ---------- Nav ----------
const nav = document.getElementById("nav");
const burger = nav.querySelector(".burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
if (!nav.classList.contains("scrolled")) {
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
  { threshold: 0.12 }
);
function observeReveal() {
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

// ---------- Starfield ----------
(function stars() {
  const c = document.getElementById("stars");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pts = [], w, h, dpr;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr;
    h = c.height = innerHeight * dpr;
    const n = Math.round((innerWidth * innerHeight) / 5000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.1 + 0.2) * dpr, p: Math.random() * Math.PI * 2, s: 0.004 + Math.random() * 0.012, gold: Math.random() < 0.12 }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const s of pts) {
      s.p += s.s;
      ctx.globalAlpha = 0.35 + Math.sin(s.p) * 0.35 + 0.3;
      ctx.fillStyle = s.gold ? "#e8c484" : "#ffffff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener("resize", size);
  size();
  draw();
})();

document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

const ARROW = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

// ---------- Device mockups (laptop + phone with auto-scroll) ----------
function devicesHTML(sc) {
  if (!sc) return "";
  return `<div class="devices">
    <div class="laptop"><div class="screen" style="background-image:url('${esc(sc.desktop)}')"></div><div class="base"></div></div>
    ${sc.mobile ? `<div class="phone"><div class="screen" style="background-image:url('${esc(sc.mobile)}')"></div></div>` : ""}
  </div>`;
}
