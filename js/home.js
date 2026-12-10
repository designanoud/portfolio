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

function renderFilters() {
  const graphic = PROJECTS.filter((p) => p.type === "graphic");
  const cats = [...new Set(graphic.map((p) => p.category))];
  const el = document.getElementById("filters");
  el.innerHTML = [["all", t("work.all")], ...cats.map((c) => [c, L(CATEGORIES[c])])]
    .map(([k, label]) => `<button data-cat="${k}" class="${k === activeCat ? "active" : ""}">${esc(label)}</button>`)
    .join("");
  el.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      activeCat = b.dataset.cat;
      el.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll(".g-card").forEach((card) => card.classList.toggle("hide", activeCat !== "all" && card.dataset.cat !== activeCat));
    })
  );
}

function renderGraphic() {
  document.getElementById("g-grid").innerHTML = PROJECTS.filter((p) => p.type === "graphic")
    .map((p) => {
      const hide = activeCat !== "all" && p.category !== activeCat ? " hide" : "";
      const media = p.cover ? `<div class="media" style="background-image:url('${esc(p.cover)}')"></div>` : `<div class="media empty"></div>`;
      return `<a class="g-card reveal${p.soon ? " soon" : ""}${hide}" data-cat="${p.category}" ${p.soon ? "" : `href="${projectUrl(p)}"`}>
        ${media}
        <div class="info">
          <div><h3>${esc(L(p.title))}</h3><span class="cat">${esc(L(CATEGORIES[p.category]))}${p.soon ? " · " + t("card.soon") : ""}</span></div>
          ${p.soon ? "" : ARROW}
        </div>
      </a>`;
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
