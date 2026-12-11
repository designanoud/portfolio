let activeCat = "all";

function renderUX() {
  const list = document.getElementById("ux-list");
  list.innerHTML = PROJECTS.filter((p) => p.type === "ux")
    .map((p) => {
      const media = p.showcase
        ? `<div class="media device-media">${devicesHTML(p.showcase)}</div>`
        : p.cover ? `<div class="media" style="background-image:url('${esc(p.cover)}')"></div>` : `<div class="media empty"></div>`;
      const tag = p.soon ? "div" : "a";
      return `<${tag} class="ux-card reveal" ${p.soon ? "" : `href="${projectUrl(p)}"`}>
        ${media.replace("</div>", p.soon ? `<span class="badge">${t("card.soon")}</span></div>` : "</div>")}
        <div class="body">
          ${p.year ? `<span class="eyebrow">${esc(p.year)}</span>` : ""}
          <h3>${esc(L(p.title))}</h3>
          <p>${esc(L(p.summary))}</p>
          <div class="chips">${(p.tags || []).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
          ${p.soon ? "" : `<span class="more">${t("card.view")} ${ARROW}</span>`}
        </div>
      </${tag}>`;
    })
    .join("");
}

const GROUP_ORDER = ["identity", "logos", "social", "profiles", "print", "ai", "decks"];

function graphicGroups() {
  const graphic = PROJECTS.filter((p) => p.type === "graphic" && !p.soon);
  const cats = [...new Set(graphic.map((p) => p.category))].sort(
    (x, y) => (GROUP_ORDER.indexOf(x) + 99) % 99 - (GROUP_ORDER.indexOf(y) + 99) % 99
  );
  return cats.map((c) => [c, graphic.filter((p) => p.category === c)]);
}

function coverCard(p) {
  const bg = p.cover ? `style="background-image:url('${esc(p.cover)}')"` : "";
  return `<a class="w-card reveal" href="${projectUrl(p)}" style="--c:${esc(p.color || "#a6916c")}">
    <div class="bg" ${bg}></div>
    <div class="shade"></div>
    <div class="cap">
      <span class="cat">${esc(L(CATEGORIES[p.category]))}${p.year ? " · " + esc(p.year) : ""}</span>
      <h4>${esc(L(p.title))}</h4>
      <span class="go">${t("card.view")} ${ARROW}</span>
    </div>
  </a>`;
}

function renderFilters() {
  const el = document.getElementById("filters");
  el.innerHTML = [["all", t("work.all")], ...graphicGroups().map(([c]) => [c, L(CATEGORIES[c])])]
    .map(([k, label]) => `<button data-cat="${k}" class="${k === activeCat ? "active" : ""}">${esc(label)}</button>`)
    .join("");
  el.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      activeCat = b.dataset.cat;
      el.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll(".g-group").forEach((g) => g.classList.toggle("hide", activeCat !== "all" && g.dataset.cat !== activeCat));
    })
  );
}

function renderGraphic() {
  const unit = LANG === "ar" ? (n) => (n === 1 ? "عمل واحد" : n === 2 ? "عملين" : `${n} أعمال`) : (n) => `${n} work${n === 1 ? "" : "s"}`;
  document.getElementById("g-grid").innerHTML = graphicGroups()
    .map(([c, items], i) => {
      const hide = activeCat !== "all" && c !== activeCat ? " hide" : "";
      return `<section class="g-group${hide}" data-cat="${c}">
        <header class="g-head reveal">
          <span class="num">${String(i + 1).padStart(2, "0")}</span>
          <h3>${esc(L(CATEGORIES[c]))}</h3>
          <span class="count">${unit(items.length)}</span>
        </header>
        <div class="w-grid n${items.length === 1 ? 1 : items.length % 2 === 0 && items.length < 5 ? 2 : 3}${items.length > 4 && items.length % 3 === 2 ? " lead" : ""}">${items.map(coverCard).join("")}</div>
      </section>`;
    })
    .join("");
}

function renderAbout() {
  document.getElementById("timeline").innerHTML = JOURNEY.map((j) => `<li><span class="y">${esc(j.year)}</span><p>${esc(j[LANG])}</p></li>`).join("");
  document.getElementById("skills").innerHTML = SKILLS.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
}

function renderContact() {
  document.getElementById("mail").href = `mailto:${SITE.email}`;
  document.getElementById("wa").href = `https://wa.me/${SITE.whatsapp}`;
  const names = { behance: "Behance", linkedin: "LinkedIn", instagram: "Instagram" };
  const items = Object.entries(SITE.links).filter(([, v]) => v).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${names[k]}</a>`);
  items.push(`<a href="mailto:${SITE.email}">${SITE.email}</a>`, `<a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">+${SITE.whatsapp}</a>`);
  document.getElementById("socials").innerHTML = items.join("");
}

renderHooks.push(renderUX, renderFilters, renderGraphic, renderAbout, renderContact);
applyLang();
