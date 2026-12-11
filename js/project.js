function postCols(p) {
  const g = p.gallery || [];
  if (p.gridStyle !== "posts" || g.some((x) => /story/.test(x))) return 3;
  const n = g.length;
  return n <= 5 ? n : n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : 4;
}

function renderProject() {
  const slug = new URLSearchParams(location.search).get("p");
  const list = PROJECTS.filter((p) => !p.soon);
  const i = list.findIndex((p) => p.slug === slug);
  const p = list[i];
  const root = document.getElementById("cs");

  if (!p) {
    location.replace("index.html#work");
    return;
  }
  document.title = `${L(p.title)} | ${t("hero.name")}`;
  const next = list[(i + 1) % list.length];
  const back = p.type === "ux" ? "index.html#ux" : "index.html#work";

  const meta = [
    ["cs.client", L(p.client)],
    ["cs.category", L(CATEGORIES[p.category])],
    ["cs.year", p.year],
    ["cs.role", L(p.role)],
  ].filter(([, v]) => v);

  const sections = (p.sections || [])
    .map((s) => {
      const body = L(s.body);
      const imgs = (s.images || []).map((src) => `<img class="reveal" src="${esc(src)}" alt="${esc(L(s.title))}" loading="lazy" />`).join("");
      const text = body ? `<p>${esc(body)}</p>` : imgs ? "" : `<p class="empty">${esc(t("cs.soon"))}</p>`;
      return `<section class="cs-section reveal${text ? "" : " no-text"}"><h2>${esc(L(s.title))}</h2>${text}</section>${imgs ? `<div class="cs-gallery cs-gallery-wide${s.layout === "row" ? " row" : (s.images || []).length === 3 ? " trio" : ""}" style="--n:${(s.images || []).length}">${imgs}</div>` : ""}`;
    })
    .join("");

  const stories = (p.stories || []).map((src) => `<img class="reveal" src="${esc(src)}" alt="${esc(L(p.title))}" loading="lazy" />`).join("");
  const gallery = (p.gallery || []).map((src) => `<img class="reveal${/story/.test(src) ? " tall" : ""}" src="${esc(src)}" alt="${esc(L(p.title))}" loading="lazy" />`).join("");

  root.innerHTML = `
    <header class="cs-hero reveal">
      <a class="back" href="${back}">${ARROW} ${t("cs.back")}</a>
      <h1 class="cs-title">${esc(L(p.title))}</h1>
      <p class="cs-summary">${esc(L(p.summary))}</p>
      <dl class="cs-meta">${meta.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </header>
    ${p.showcase ? `<div class="cs-showcase reveal">${devicesHTML(p.showcase)}<p>${t("cs.preview")}</p></div>` : ""}
    ${p.heroImage ? `<div class="cs-hero-img reveal"><img src="${esc(p.heroImage)}" alt="${esc(L(p.title))}" /></div>` : ""}
    ${p.cover && !p.showcase && !p.hideCover && !p.heroImage ? `<div class="cs-cover reveal"><img src="${esc(p.cover)}" alt="${esc(L(p.title))}" /></div>` : ""}
    ${sections}
    ${gallery ? `<section class="section" style="padding-bottom:0"><span class="eyebrow">${t("cs.gallery")}</span><div class="cs-gallery${p.gridStyle === "posts" ? " posts" : ""}" style="--cols:${postCols(p)}">${gallery}</div>${stories ? `<div class="cs-gallery stories" style="--cols:${Math.min(p.stories.length, 6)}">${stories}</div>` : ""}</section>` : ""}
    ${next && next !== p ? `<a class="cs-next reveal" href="${projectUrl(next)}"><span>${t("cs.next")}</span><h3>${esc(L(next.title))}</h3></a>` : ""}
  `;
}

renderHooks.push(renderProject);
applyLang();
