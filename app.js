const main = document.querySelector("main");
const categories = {
  omega: { label: "Omega Continuum", works: omega },
  cross: { label: "Crossover & Alternatif", works: cross },
  originals: { label: "Karya Independen", works: originals }
};
const slug = text => text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const pathFor = (group, work) => group + "/" + slug(work[0]);
const coverIndex = (group, index) => group === "omega" && index < 16 ? index + 1 : null;
function artwork(group, work, index, variant = 0) {
  const cover = coverIndex(group, index);
  const image = cover ? `<img src="cover-${cover}.webp" alt="" loading="lazy">` : "";
  return `<div class="art palette-${index % 6} variant-${variant} ${cover ? "illustrated" : ""}">${image}<span>${work[0]}</span></div>`;
}
function card(group, work, index) {
  return `<a class="card" href="#${pathFor(group, work)}">
    ${artwork(group, work, index)}
    <div class="card-copy">${work[1] || work[3] ? `<small>${work[1] || work[3]}</small>` : ""}
    <h3>${work[0]}</h3><span class="card-link">Lihat detail <span aria-hidden="true">↗</span></span></div>
  </a>`;
}
function home() {
  return `<section class="hero">
    <div class="hero-content"><p class="eyebrow">Nostra Fiction</p>
    <h1>Cerita yang<br>membentuk <em>dunia.</em></h1>
    <p>Studio kreatif yang mengembangkan cerita orisinal untuk novel, komik, film, dan gim.</p>
    <div class="actions"><a class="button light" href="#omega">Jelajahi katalog ↗</a><a class="button outline" href="#wiki">Universe Wiki</a></div></div>
    <a class="hero-credit" href="#omega">OMEGA CONTINUUM ↗</a>
  </section>
  <section class="section"><div class="section-head"><div><p class="eyebrow">Semesta bersama</p><h2>Omega Continuum</h2></div><a href="#omega" class="text-link">Lihat ${omega.length} seri ↗</a></div>
  <p class="intro">Di Bumi dan berbagai dunia lain, setiap cerita punya konfliknya sendiri. Segel Kerajaan dan pertarungan melawan takdir menghubungkan kisah-kisahnya.</p>
  <div class="grid">${[0, 2, 8, 14].map(i => card("omega", omega[i], i)).join("")}</div></section>
  <section class="section independent"><div class="section-head"><h2>Karya Independen</h2><a href="#originals" class="text-link">Jelajahi karya ↗</a></div>
  <p class="intro">Novel dan cerita yang berdiri di luar Omega Continuum.</p>
  <div class="grid">${originals.slice(0, 2).map((work, i) => card("originals", work, i)).join("")}</div></section>`;
}
function studio() {
  return `<section class="page-head"><p class="eyebrow">Tentang studio</p><h1>Nostra Fiction</h1><p>Rumah bagi cerita orisinal lintas media.</p></section>
  <section class="studio-copy"><img src="logo.png" alt="Logo Nostra Fiction"><div>
  <h2>Dari satu cerita, lahir sebuah dunia.</h2>
  <p>Nostra Fiction mengembangkan karya fiksi yang dapat diceritakan melalui novel, komik, film, dan gim. Katalog studio mencakup karya independen dan cerita yang saling terhubung dalam semesta bersama.</p>
  <p>Omega Continuum adalah semesta utama studio. Beragam penulis dapat mengembangkan cerita di dalamnya, mulai dari romansa hingga horor dan fiksi ilmiah, dengan aturan dunia bersama seperti Segel Kerajaan.</p>
  <div class="actions"><a class="button primary" href="#omega">Lihat Omega Continuum ↗</a><a class="text-link" href="#originals">Karya Independen ↗</a></div></div></section>`;
}
function catalog(group) {
  const {label, works} = categories[group];
  const descriptions = {
    omega: `Jelajahi ${omega.length} seri yang berbagi satu semesta.`,
    cross: "Pertemuan antarseri dan kisah dari garis waktu alternatif Omega Continuum.",
    originals: "Karya orisinal Nostra Fiction dengan dunia dan tokohnya sendiri."
  };
  return `<section class="page-head"><p class="eyebrow">Katalog Nostra Fiction</p><h1>${label}</h1><p>${descriptions[group]}</p></section>
  <div class="catalog"><aside aria-label="Kategori katalog">${Object.entries(categories).map(([key, value]) => `<a href="#${key}" ${group === key ? 'aria-current="page"' : ""}>${value.label}</a>`).join("")}</aside>
  <section class="listing" aria-label="${label}"><div class="search-row"><input id="search" type="search" aria-label="Cari judul" placeholder="Cari judul…"><p id="count" aria-live="polite">${works.length} judul</p></div>
  <div class="grid" id="works">${works.map((work, i) => card(group, work, i)).join("")}</div></section></div>`;
}
function detail(group, work, index) {
  const [title, genre, synopsis, format] = work;
  const illustrated = coverIndex(group, index);
  const variants = illustrated ? [0, 1, 2] : [0];
  return `<a class="back" href="#${group}">← ${categories[group].label}</a>
  <div class="detail"><section class="gallery" aria-label="Galeri ilustrasi ${title}">
    <div class="stage"><div id="slide">${artwork(group, work, index)}</div>
    ${illustrated ? '<button class="prev" aria-label="Gambar sebelumnya">‹</button><button class="next" aria-label="Gambar berikutnya">›</button>' : ""}</div>
    ${illustrated ? `<div class="thumbs">${variants.map(v => `<button data-slide="${v}" aria-label="Tampilan ${v + 1}" aria-pressed="${v === 0}">${artwork(group, work, index, v)}</button>`).join("")}</div>` : ""}
  </section>
  <section class="detail-copy"><p class="eyebrow">${categories[group].label}</p><h1>${title}</h1>
  <h2>Sinopsis</h2>
  ${(synopsis || "Segera ditambahkan.").split("||").map(p => `<p>${p}</p>`).join("")}
  <dl><div><dt>Semesta</dt><dd>${group === "originals" ? "Karya Independen" : "Omega Continuum"}</dd></div>${genre ? `<div><dt>Genre</dt><dd>${genre}</dd></div>` : ""}${format ? `<div><dt>Format</dt><dd>${format}</dd></div>` : ""}</dl>
  <a class="button primary" href="#${group}">Kembali ke katalog</a></section></div>`;
}
function archiveText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function universe(id) {
  const editions = {ensiklopedia: "Ensiklopedia lengkap", rangkuman: "Rangkuman"};
  const links = Object.entries(editions).map(([key, label]) => `<a href="#wiki/${key}" class="text-link">${label}</a>`).join(" · ");
  if (Object.hasOwn(editions, id)) {
    const chapters = wikiArchives[id].map(({title, items}) => {
      const content = items.map(([tag, text]) => `<${tag}>${archiveText(text)}</${tag}>`).join("");
      return `<details><summary>${archiveText(title)}</summary>${content}</details>`;
    }).join("");
    return `<section class="page-head"><a href="#wiki">← Universe Wiki</a><h1>${editions[id]}</h1><p>Arsip pengembangan 16 November 2026. Urutan seri dan status ide mengikuti edisi dokumen. Entri 28 memuat judul dan sinopsis terbaru.</p></section><div class="wiki">${chapters}</div>`;
  }
  const sections = wikiGroups.map(([heading, entries], groupIndex) => {
    const articles = entries.map(([title, copy], index) => {
      const paragraphs = copy.split("||").map(paragraph => `<p>${paragraph}</p>`).join("");
      return `<details ${groupIndex === 0 && index === 0 ? "open" : ""}><summary>${title}</summary>${paragraphs}</details>`;
    }).join("");
    return `<section><h2>${heading}</h2>${articles}</section>`;
  }).join("");
  return `<section class="page-head"><p class="eyebrow">Nostra Fiction</p><h1>Universe Wiki</h1><p>Ensiklopedia dunia, tokoh, dan cerita Nostra Fiction. Memuat spoiler dan catatan pengembangan.</p></section><div class="wiki"><section><h2>Arsip Omega Continuum</h2><p>${links}</p></section>${sections}</div>`;
}
function render() {
  const [page, requestedId] = location.hash.slice(1).split("/");
  const id = page === "omega" && requestedId === "the-day-and-the-night" ? "unauthorised" : requestedId;
  const category = categories[page];
  const index = category && id ? category.works.findIndex(work => slug(work[0]) === id) : -1;
  const work = index >= 0 ? category.works[index] : null;
  main.innerHTML = work ? detail(page, work, index) : category ? catalog(page) : page === "wiki" ? universe(id) : page === "studio" ? studio() : home();
  document.title = (work?.[0] || category?.label || (page === "wiki" ? "Universe Wiki" : "")) ? `${work?.[0] || category?.label || "Universe Wiki"} — Nostra Fiction` : "Nostra Fiction";
  for (const link of document.querySelectorAll("nav a")) {
    const selected = link.hash === "#" + page || (page === "cross" && link.hash === "#omega");
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const input = document.querySelector("#search");
  input?.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    const matches = category.works.map((entry, i) => ({ entry, i })).filter(({entry}) => entry[0].toLowerCase().includes(query));
    document.querySelector("#count").textContent = matches.length + " judul";
    document.querySelector("#works").innerHTML = matches.map(({entry, i}) => card(page, entry, i)).join("") || "<p>Judul tidak ditemukan.</p>";
  });
  if (work && coverIndex(page, index)) {
    let active = 0;
    const setSlide = value => {
      active = (value + 3) % 3;
      document.querySelector("#slide").innerHTML = artwork(page, work, index, active);
      document.querySelectorAll("[data-slide]").forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.slide) === active));
    };
    document.querySelector(".prev").onclick = () => setSlide(active - 1);
    document.querySelector(".next").onclick = () => setSlide(active + 1);
    document.querySelectorAll("[data-slide]").forEach(button => button.onclick = () => setSlide(Number(button.dataset.slide)));
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { render(); main.focus({preventScroll:true}); });
render();
