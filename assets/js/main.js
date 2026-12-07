/* ===========================================================
   AFRAVIVA HOMES — shared behaviour
   =========================================================== */

const WHATSAPP_NUMBER = "85267706337";

function waLink(text){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function whatsappLink(propertyName){
  const msg = propertyName
    ? `Hi Afraviva Homes, I'd like to know more about renting at ${propertyName}.`
    : `Hi Afraviva Homes, I'd like to know more about renting one of your properties.`;
  return waLink(msg);
}

/* ---- opt-in soundtrack ----
   Nothing plays until a visitor presses a Listen / Sound button: browsers
   block sound that starts on its own, and unexpected audio drives people
   off. One shared <audio> element, so starting a track stops any other;
   it fades in and out, and stops when the visitor switches tabs. */
const afravivaSound = (() => {
  let audio = null, activeBtn = null, fadeTimer = null;
  const VOLUME = 0.9;
  function fade(to, ms, done){
    clearInterval(fadeTimer);
    const from = audio.volume, steps = Math.max(1, Math.round(ms / 40));
    let i = 0;
    fadeTimer = setInterval(() => {
      i++;
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * i / steps));
      if(i >= steps){ clearInterval(fadeTimer); if(done) done(); }
    }, 40);
  }
  function show(btn, playing){
    if(!btn) return;
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    btn.classList.toggle("is-playing", playing);
    const label = btn.querySelector(".sound-label");
    if(label) label.textContent = playing ? (btn.dataset.labelOn || "Pause") : (btn.dataset.labelOff || "Listen");
  }
  function stop(){
    const btn = activeBtn;
    activeBtn = null;
    show(btn, false);
    if(audio && !audio.paused) fade(0, 600, () => audio.pause());
  }
  function play(btn){
    if(!audio){
      audio = new Audio();
      audio.preload = "none";
      audio.addEventListener("ended", () => { show(activeBtn, false); activeBtn = null; });
    }
    if(activeBtn && activeBtn !== btn) show(activeBtn, false);
    if(audio.dataset.src !== btn.dataset.sound){
      audio.src = btn.dataset.sound;
      audio.dataset.src = btn.dataset.sound;
    } else if(audio.ended){
      audio.currentTime = 0;
    }
    audio.loop = btn.dataset.soundLoop === "true";
    clearInterval(fadeTimer);
    audio.volume = 0;
    activeBtn = btn;
    show(btn, true);
    audio.play().then(() => fade(VOLUME, 1000)).catch(() => { show(btn, false); activeBtn = null; });
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-sound]");
    if(!btn) return;
    e.preventDefault();
    if(btn === activeBtn && audio && !audio.paused) stop(); else play(btn);
  });
  document.addEventListener("visibilitychange", () => { if(document.hidden) stop(); });
  return { stop };
})();

/* All enquiry/notify forms have no backend — submitting hands the
   visitor's details to WhatsApp instead, since that's the one
   channel on this static site that actually reaches the business. */
function openWhatsAppWithForm(text){
  if(window.afravivaStats) window.afravivaStats.track("whatsapp");
  window.open(waLink(text), "_blank", "noopener");
}

function flashButton(btn, text, duration){
  if(!btn) return;
  const original = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = original; }, duration || 2400);
}

/* ===========================================================
   Shared header/footer — single source of truth, injected into
   every page's #site-header / #site-footer mount points so a
   link or copy change only has to happen once.
   =========================================================== */
const SITE_HEADER_HTML = `<header class="site-header">
  <div class="wrap nav">
    <a href="index.html" class="brand">
      <img class="mark" src="assets/img/afraviva-logo.png" alt="">
      <span class="brand-name">Afra<span class="v-flag">V</span>iva Homes</span>
    </a>
    <nav class="nav-links">
      <a href="https://afraviva.com" class="nav-back">&larr; AfraViva.com</a>
      <a href="index.html" data-page="index.html">Home</a>
      <a href="properties.html" data-page="properties.html">Properties</a>
      <a href="about.html" data-page="about.html">About</a>
      <a href="contact.html" data-page="contact.html">Contact</a>
    </nav>
    <div class="nav-cta">
      <a href="contact.html" class="btn btn-ghost"><span class="btn-label">Enquire</span></a>
      <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>`;
const SITE_FOOTER_HTML = `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <div class="footer-brand">
          <img class="mark" src="assets/img/afraviva-logo.png" alt="" width="26" height="26">
          <span class="brand-name">Afra<span class="v-flag">V</span>iva Homes</span>
        </div>
        <p style="max-width:32ch;font-size:14px;">Luxury serviced apartments across Nairobi and the Kenyan Coast, for short to long-term stay, shown honestly at whatever stage they're actually at.</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="properties.html">All properties</a></li>
          <li><a href="properties.html#nairobi">Nairobi</a></li>
          <li><a href="properties.html#coast">Coast</a></li>
          <li><a href="about.html">About Afra<span class="v-flag">V</span>iva</a></li>
          <li><a href="https://afraviva.com">&larr; AfraViva.com</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Properties</h4>
        <ul>
          <li><a href="property.html?slug=the-marquis">Marquis Residency</a></li>
          <li><a href="property.html?slug=capricorn">Capricorn</a></li>
          <li><a href="property.html?slug=kai-apartments">Kai Residency</a></li>
          <li><a href="property.html?slug=1870-west">1870 West</a></li>
          <li><a href="property.html?slug=gemini">Gemini</a></li>
          <li><a href="property.html?slug=enaki">Enaki</a></li>
          <li><a href="property.html?slug=sensei">Sensei</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Get in touch</h4>
        <ul>
          <li><a href="contact.html">Enquiry form</a></li>
          <li><a href="#" data-whatsapp="general">WhatsApp</a></li>
          <li><a href="mailto:hello@afravivahomes.co.ke">hello@afravivahomes.co.ke</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Afra<span class="v-flag">V</span>iva Homes, part of the <a href="https://africanext.biz" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">AfricaNext Group</a>. All rights reserved. · <a href="https://afraviva.com/privacy/" style="color:inherit;text-decoration:underline;">Privacy Policy</a><span data-consent-settings hidden> · <a href="#" style="color:inherit;text-decoration:underline;">Cookie settings</a></span> · Site developed by Jude Kioko</span>
      <span>Nairobi · Diani · Mombasa</span>
    </div>
  </div>
</footer>`;

(function(){
  const headerMount = document.getElementById("site-header");
  if(headerMount) headerMount.outerHTML = SITE_HEADER_HTML;
  const footerMount = document.getElementById("site-footer");
  if(footerMount) footerMount.outerHTML = SITE_FOOTER_HTML;
})();

document.addEventListener("DOMContentLoaded", () => {

  /* ---- mobile nav ---- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if(toggle && links){
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  /* ---- active nav link ---- */
  const path = location.pathname.split("/").pop() || "index.html";
  const activePage = path === "property.html" ? "properties.html" : path;
  document.querySelectorAll(".nav-links a[data-page]").forEach(a => {
    if(a.dataset.page === activePage) a.classList.add("active");
  });

  /* ---- reveal on scroll ---- */
  const revealEls = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in"));
  }

  /* ---- homepage hero video reel: pause/play toggle ----
     afravivaInitHeroReel (called from index.html's own inline script,
     which runs before this DOMContentLoaded handler fires) owns
     building the slides, the initial autoplay/reduced-motion check,
     and advancing on "ended" — this just wires the manual toggle to
     whichever slide is currently active. */
  const heroToggle = document.querySelector(".hero-video-toggle");
  if(heroToggle){
    const iconPause = heroToggle.querySelector(".icon-pause");
    const iconPlay = heroToggle.querySelector(".icon-play");
    heroToggle.addEventListener("click", () => {
      const active = document.querySelector(".hero-reel-slide.active");
      if(!active) return;
      const nowPlaying = active.paused;
      if(nowPlaying){ active.play().catch(() => {}); } else { active.pause(); }
      heroToggle.setAttribute("aria-pressed", nowPlaying ? "true" : "false");
      heroToggle.setAttribute("aria-label", nowPlaying ? "Pause background video" : "Play background video");
      iconPause.style.display = nowPlaying ? "" : "none";
      iconPlay.style.display = nowPlaying ? "none" : "";
    });
  }

  /* ---- wire up any WhatsApp buttons ---- */
  document.querySelectorAll("[data-whatsapp]").forEach(el => {
    el.href = whatsappLink(el.dataset.whatsapp === "general" ? null : el.dataset.whatsapp);
  });

});

/* ---- enquiry/notify forms: route to WhatsApp ----
   Delegated on document (rather than bound per-form at page load) so
   forms re-rendered later — e.g. the property grid after a filter
   click — stay wired without needing to be rebound. */
document.addEventListener("submit", (e) => {
  const form = e.target;

  if(form.matches(".tbc-card form")){
    e.preventDefault();
    const emailInput = form.querySelector("input[type=email]");
    const propertyName = form.closest(".tbc-card")?.querySelector("h3")?.textContent?.trim();
    openWhatsAppWithForm(
      `Hi Afraviva Homes, please notify me at ${emailInput.value.trim()} when ${propertyName || "this property"}'s details are confirmed.`
    );
    flashButton(form.querySelector("button"), "Opening WhatsApp ✓");
    emailInput.value = "";
    return;
  }

  if(form.matches(".enquiry-box form") || form.matches(".contact-form")){
    e.preventDefault();
    const btn = form.querySelector("button[type=submit], .btn");
    const propertyName = document.querySelector(".p-name")?.textContent?.trim();
    const tbcEmail = form.querySelector("#tbc-email");

    let lines;
    if(tbcEmail){
      lines = [`Hi Afraviva Homes, please notify me at ${tbcEmail.value.trim()} when ${propertyName || "this property"}'s details are confirmed.`];
    } else {
      const name = form.querySelector("#name, #c-name")?.value.trim();
      const phone = form.querySelector("#phone, #c-phone")?.value.trim();
      const email = form.querySelector("#c-email")?.value.trim();
      const property = form.querySelector("#c-property")?.value.trim() || propertyName;
      const message = form.querySelector("#message, #c-message")?.value.trim();

      lines = [`Hi Afraviva Homes, I'd like to enquire.`, `Name: ${name}`, `Phone: ${phone}`];
      if(email) lines.push(`Email: ${email}`);
      if(property) lines.push(`Property: ${property}`);
      if(message) lines.push(`Message: ${message}`);
    }

    openWhatsAppWithForm(lines.join("\n"));
    flashButton(btn, "Opening WhatsApp ✓", 2600);
    form.reset();
  }
});

/* ===========================================================
   Property card renderer — used on home + listing pages
   =========================================================== */
function afravivaCardArtHTML(p){
  return p.coverImage
    ? `<img src="${p.coverImage}" alt="${p.name}" loading="lazy">`
    : afravivaArt(p.artVariant, p.status);
}

function afravivaCardHTML(p){
  if(p.status === "tbc"){
    return `
    <div class="p-card">
      <div class="p-card-art">${afravivaCardArtHTML(p)}</div>
      <div class="tbc-card" style="border:none;padding:24px;">
        <span class="tag tag-tbc">${p.statusLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <form>
          <input type="email" required placeholder="Email for updates" aria-label="Email for updates">
          <button type="submit">Notify</button>
        </form>
        <p class="form-privacy">Sending opens WhatsApp, so your details reach us through WhatsApp (Meta). See our <a href="https://afraviva.com/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.</p>
      </div>
    </div>`;
  }
  const tagClass = p.status === "ready" ? "tag-ready" : "tag-progress";
  return `
  <a class="p-card" href="property.html?slug=${p.slug}">
    <div class="p-card-art">
      <span class="p-card-tag"><span class="tag ${tagClass}">${p.statusLabel}</span>${p.award ? `<span class="tag tag-award">&#9733; Award-winning</span>` : ""}</span>
      ${afravivaCardArtHTML(p)}
    </div>
    <div class="p-card-body">
      <div class="p-card-loc">${p.neighbourhood} · ${p.regionLabel}</div>
      <h3>${p.name}</h3>
      <p class="p-card-desc">${p.description}</p>
      <div class="p-card-foot">
        <span class="quarter">${p.quarterLabel}</span>
        <span class="view">View property →</span>
      </div>
    </div>
  </a>`;
}

/* ===========================================================
   Homepage hero — rotating video reel, one property at a time
   =========================================================== */
function afravivaInitHeroReel(videosContainerId, captionId){
  const mount = document.getElementById(videosContainerId);
  const caption = document.getElementById(captionId);
  if(!mount) return;

  const slides = [];
  AFRAVIVA_PROPERTIES.forEach(p => {
    (p.videos || []).forEach(v => {
      // The reel fills a wide landscape box, so upright (portrait) clips get
      // zoomed into a thin strip, and low-resolution ones look blurry. Those
      // stay on their property pages only. Mark a clip `hero: false` to skip it.
      if(v.portrait || v.hero === false) return;
      slides.push({
        src: v.src,
        poster: p.coverImage || "",
        name: p.name,
        sub: v.label || (p.neighbourhood || "").split(/[,/]/)[0].trim()
      });
    });
  });
  if(!slides.length) return;

  mount.innerHTML = slides.map((s, i) => `
    <video class="hero-video-bg hero-reel-slide${i === 0 ? " active" : ""}" muted playsinline preload="metadata"${s.poster ? ` poster="${s.poster}"` : ""}>
      <source src="${s.src}" type="video/mp4">
    </video>`).join("");

  const videoEls = [...mount.querySelectorAll("video")];
  let index = 0;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateCaption(){
    if(!caption) return;
    caption.innerHTML = `<span class="hero-reel-name">${slides[index].name}</span><span class="hero-reel-sub">${slides[index].sub}</span>`;
  }

  function showSlide(next){
    videoEls[index].classList.remove("active");
    videoEls[index].pause();
    index = next;
    videoEls[index].classList.add("active");
    videoEls[index].currentTime = 0;
    updateCaption();
    if(!reducedMotion){ videoEls[index].play().catch(() => {}); }
  }

  videoEls.forEach(v => v.addEventListener("ended", () => showSlide((index + 1) % videoEls.length)));

  updateCaption();
  if(!reducedMotion){ videoEls[0].play().catch(() => {}); }
}

/* ===========================================================
   Readiness Ledger — the signature homepage element
   =========================================================== */
function afravivaRenderLedger(containerId){
  const wrap = document.getElementById(containerId);
  if(!wrap) return;

  const items = wrap.querySelector(".ledger-items");
  const fill = wrap.querySelector(".ledger-axis-fill");
  const mobileList = wrap.querySelector(".ledger-list-mobile");

  const maxPos = Math.max(...AFRAVIVA_PROPERTIES.map(p => p.ledgerPos));
  if(fill) fill.style.width = maxPos + "%";

  AFRAVIVA_PROPERTIES.forEach(p => {
    if(items){
      const div = document.createElement("div");
      div.className = `ledger-item ${p.ledgerRow} is-${p.status}`;
      div.style.left = p.ledgerPos + "%";
      div.innerHTML = `
        <div class="dot"></div>
        <div class="li-text">
          <div class="li-name">${p.name}</div>
          <div class="li-loc">${p.neighbourhood}</div>
        </div>`;
      items.appendChild(div);
    }
    if(mobileList){
      const row = document.createElement("div");
      row.className = "lm-row";
      row.innerHTML = `<span>${p.name} <span style="opacity:.55">— ${p.neighbourhood}</span></span><span style="font-family:var(--f-mono);font-size:11px;opacity:.7;text-transform:uppercase;">${p.quarterLabel}</span>`;
      mobileList.appendChild(row);
    }
  });
}

/* ===========================================================
   Property page — auto-advancing photo gallery carousel
   =========================================================== */
function afravivaInitCarousel(containerId, intervalMs){
  const el = document.getElementById(containerId);
  if(!el) return;

  const slides = [...el.querySelectorAll(".gc-slide")];
  const dots = [...el.querySelectorAll(".gc-dot")];
  const prevBtn = el.querySelector(".gc-prev");
  const nextBtn = el.querySelector(".gc-next");
  if(slides.length < 2) return;

  let index = 0;
  let timer = null;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(i){
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle("active", n === index);
      s.setAttribute("aria-hidden", n === index ? "false" : "true");
    });
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  }
  function next(){ show(index + 1); }
  function prev(){ show(index - 1); }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    if(reducedMotion) return;
    stop();
    timer = setInterval(next, intervalMs || 4500);
  }

  prevBtn && prevBtn.addEventListener("click", () => { prev(); start(); });
  nextBtn && nextBtn.addEventListener("click", () => { next(); start(); });
  dots.forEach((d, n) => d.addEventListener("click", () => { show(n); start(); }));

  el.addEventListener("mouseenter", stop);
  el.addEventListener("mouseleave", start);
  el.addEventListener("focusin", stop);
  el.addEventListener("focusout", start);

  start();
}

/* ===========================================================
   Listing page filters
   =========================================================== */
function afravivaInitFilters(gridId){
  const grid = document.getElementById(gridId);
  if(!grid) return;

  function paint(list){
    grid.innerHTML = list.map(afravivaCardHTML).join("");
  }

  const buttons = document.querySelectorAll(".filter-btn");

  function applyFilter(f){
    buttons.forEach(b => {
      const isActive = b.dataset.filter === f;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
    if(f === "all"){ paint(AFRAVIVA_PROPERTIES); return; }
    if(f === "ready" || f === "progress" || f === "tbc"){
      paint(AFRAVIVA_PROPERTIES.filter(p => p.status === f));
      return;
    }
    paint(AFRAVIVA_PROPERTIES.filter(p => p.region === f));
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  /* deep-link support: properties.html#nairobi / #coast pre-applies that filter */
  const hashFilter = location.hash.slice(1);
  const hasMatchingButton = Array.from(buttons).some(b => b.dataset.filter === hashFilter);
  applyFilter(hasMatchingButton ? hashFilter : "all");
}
