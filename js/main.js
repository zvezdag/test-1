(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- basics ---------- */
  $$("[data-brand]").forEach(el => (el.textContent = D.brand));
  $$("[data-email]").forEach(el => (el.textContent = D.email));
  $$("[data-location]").forEach(el => (el.textContent = D.location));
  $("#year").textContent = new Date().getFullYear();
  $("#mailLink").href = `mailto:${D.email}`;
  $("#waLink").href = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent("Përshëndetje! Pashë portofolin tuaj dhe dua të flasim për një projekt.")}`;

  $("#stats").innerHTML = D.stats.map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");

  const socialNames = { instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok", linkedin: "LinkedIn" };
  $("#socials").innerHTML = Object.entries(D.socials)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${socialNames[k] || k}</a>`).join("");

  /* ---------- apps ---------- */
  const mockups = {
    fleet: () => `
      <div class="mock"><div class="mock-bar"><i></i><i></i><i></i></div>
        <div class="mock-body">
          <div class="mock-side"><span></span><span></span><span></span><span></span><span></span></div>
          <div class="mock-main">
            <div class="kpis">
              <div class="kpi"><b>48</b>Automjete</div>
              <div class="kpi"><b>36</b>Në lëvizje</div>
              <div class="kpi"><b>-18%</b>Karburant</div>
            </div>
            <div class="map">
              <svg viewBox="0 0 400 160" preserveAspectRatio="none">
                <defs><linearGradient id="rg"><stop offset="0" stop-color="#7c5cff"/><stop offset="1" stop-color="#00e0c6"/></linearGradient></defs>
                <path class="route" d="M10 120 C 80 40, 150 140, 220 60 S 330 30, 380 90"/>
              </svg>
              <span class="car c1"></span><span class="car c2"></span><span class="car c3"></span>
            </div>
          </div>
        </div></div>`,
    shop: () => `
      <div class="mock"><div class="mock-bar"><i></i><i></i><i></i></div>
        <div class="mock-main"><div class="shop-grid">
          ${[[340, 20], [200, 260], [40, 10], [170, 210], [280, 320], [20, 50]].map(([a, b]) =>
            `<div class="shop-item"><div style="background:linear-gradient(135deg,hsl(${a} 80% 60%),hsl(${b} 80% 45%))"></div><span></span><span></span></div>`).join("")}
        </div></div></div>`,
    booking: () => `
      <div class="mock"><div class="mock-bar"><i></i><i></i><i></i></div>
        <div class="mock-main"><div class="kpis"><div class="kpi"><b>12</b>Sot</div><div class="kpi"><b>86</b>Javë</div><div class="kpi"><b>4.9★</b>Vlerësim</div></div>
        <div class="cal">${Array.from({ length: 28 }, (_, i) => `<span class="${[3, 9, 10, 16, 22].includes(i) ? "on" : [5, 13, 19, 25].includes(i) ? "on2" : ""}"></span>`).join("")}</div></div></div>`
  };

  $("#apps").innerHTML = D.apps.map(a => `
    <article class="app reveal ${a.featured ? "featured" : ""}">
      <div class="app-visual">
        ${a.featured ? `<span class="badge">★ Projekti kryesor</span>` : ""}
        ${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.name)}" loading="lazy" />` : (mockups[a.mockup] || mockups.fleet)()}
      </div>
      <div class="app-body">
        <span class="app-type">${esc(a.type)}</span>
        <h3>${esc(a.name)}</h3>
        <p>${esc(a.description)}</p>
        ${a.features?.length ? `<ul class="features">${a.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
        <div class="chips">${(a.tech || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <a class="app-link" href="${esc(a.link || "#kontakt")}">Dua diçka të ngjashme →</a>
      </div>
    </article>`).join("");

  /* ---------- videos ---------- */
  const thumbFor = v => {
    if (v.thumb) return `background-image:url('${esc(v.thumb)}')`;
    if (v.youtube) return `background-image:url('https://img.youtube.com/vi/${esc(v.youtube)}/hqdefault.jpg')`;
    const h = v.hue ?? 260;
    return `background-image:linear-gradient(135deg,hsl(${h} 85% 55%),hsl(${(h + 60) % 360} 80% 35%),hsl(${(h + 140) % 360} 70% 20%))`;
  };

  $("#filters").innerHTML = D.videoCategories.map((c, i) =>
    `<button class="filter ${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");

  $("#videos").innerHTML = D.videos.map((v, i) => `
    <div class="video reveal" data-i="${i}" data-cat="${esc(v.category)}" tabindex="0" role="button" aria-label="Luaj: ${esc(v.title)}">
      <div class="video-bg ${!v.thumb && !v.youtube ? "gen" : ""}" style="${thumbFor(v)}"></div>
      <span class="video-dur">${esc(v.duration || "")}</span>
      <span class="video-play"></span>
      <div class="video-info"><small>${esc(v.category)}</small><h3>${esc(v.title)}</h3></div>
    </div>`).join("");

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter").forEach(x => x.classList.toggle("active", x === b));
    const cat = b.dataset.cat, all = cat === D.videoCategories[0];
    $$(".video").forEach(v => v.classList.toggle("hide", !all && v.dataset.cat !== cat));
  });

  /* modal */
  const modal = $("#modal"), media = $("#modalMedia");
  const openVideo = i => {
    const v = D.videos[i];
    if (v.youtube) media.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(v.youtube)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    else if (v.file) media.innerHTML = `<video src="${esc(v.file)}" controls autoplay playsinline></video>`;
    else media.innerHTML = `<div class="empty"><b>Video po vjen së shpejti 🎬</b>Shto ID-në e YouTube te <code>js/data.js</code> → <code>youtube: "..."</code></div>`;
    modal.classList.toggle("vertical", !!v.vertical);
    $("#modalTitle").textContent = v.title;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  };
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); media.innerHTML = ""; };
  $("#videos").addEventListener("click", e => { const v = e.target.closest(".video"); if (v) openVideo(+v.dataset.i); });
  $("#videos").addEventListener("keydown", e => { if (e.key === "Enter") { const v = e.target.closest(".video"); if (v) openVideo(+v.dataset.i); } });
  modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => e.key === "Escape" && closeModal());

  /* ---------- services ---------- */
  $("#services").innerHTML = D.services.map(s => `
    <div class="service reveal"><div class="ic">${s.icon}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");
  $$(".service").forEach(el => el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));

  /* ---------- nav ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => { burger.classList.toggle("open"); links.classList.toggle("open"); });
  links.addEventListener("click", e => { if (e.target.tagName === "A") { burger.classList.remove("open"); links.classList.remove("open"); } });

  /* cursor glow */
  const glow = $(".cursor-glow");
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

  /* reveal on scroll */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });

  /* ---------- contact form ---------- */
  // On Netlify the form is captured automatically. Elsewhere, fall back to email.
  $("#contactForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#formNote");
    const data = new URLSearchParams(new FormData(f));
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() });
      if (!r.ok) throw 0;
      note.textContent = "✓ Faleminderit! Do të të kontaktojmë së shpejti.";
      f.reset();
    } catch {
      const body = `Emri: ${f.emri.value}\nEmail: ${f.email.value}\nShërbimi: ${f.sherbimi.value}\n\n${f.mesazhi.value}`;
      location.href = `mailto:${D.email}?subject=${encodeURIComponent("Projekt i ri — " + f.sherbimi.value)}&body=${encodeURIComponent(body)}`;
    }
  });
})();
