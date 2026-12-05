/* PRENDAS DEL NORTE — Lógica de interacción (GSAP opcional, con fallbacks nativos) */
(function () {
  "use strict";
  var D = window.PRENDAS_DATA;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currency = "CLP";
  var activeFilter = "all";

  function fmt(p, cur) {
    cur = cur || currency;
    if (cur === "CLP") return "$" + p.priceCLP.toLocaleString("es-CL") + " CLP";
    return "US$ " + p.priceUSD.toLocaleString("en-US");
  }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  /* ---------- Preloader ---------- */
  var preloaderDone = false;
  function hidePreloader() {
    if (preloaderDone) return;
    preloaderDone = true;
    var p = $("#preloader"); if (p) p.classList.add("is-hidden");
    document.body.classList.add("is-loaded");
    heroIntro();
  }
  window.addEventListener("load", function () { setTimeout(hidePreloader, 500); });
  setTimeout(hidePreloader, 3500);

  /* ---------- Observer de aparicion (declarado antes del render inicial) ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target; io.unobserve(el);
      if (window.gsap && !reduceMotion) {
        gsap.fromTo(el, { y: el.classList.contains("reveal-scale") ? 0 : 46, scale: el.classList.contains("reveal-scale") ? 0.94 : 1, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: "power3.out", delay: (el.dataset.delay || 0) * 1 });
      } else el.style.opacity = 1;
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function observeReveals(els) {
    els.forEach(function (el) {
      if (window.gsap && !reduceMotion) el.style.opacity = 0;
      io.observe(el);
    });
  }

  /* ---------- Renderizado de catálogo ---------- */
  function productCard(p) {
    return '<article class="product-card reveal-up" data-collection="' + p.collectionId + '">' +
      '<div class="product-card__media"><img src="' + p.image + '" alt="' + esc(p.name) + ' — ' + esc(p.shortDesc) + '" loading="lazy" width="800" height="800">' +
      '<span class="product-card__sheen"></span><span class="product-card__badge">' + esc(p.badge) + '</span></div>' +
      '<div class="product-card__body"><span class="product-card__collection">' + esc(p.collectionName) + '</span>' +
      '<h3 class="product-card__title">' + esc(p.name) + '</h3><p class="product-card__desc">' + esc(p.shortDesc) + '</p>' +
      '<div class="product-card__footer"><span class="product-card__price" data-price="' + p.id + '">' + fmt(p) + '</span>' +
      '<button type="button" class="product-card__btn" data-open-product="' + p.id + '">Ver Detalles</button></div></div></article>';
  }
  function renderCatalog() {
    var list = D.products.filter(function (p) { return activeFilter === "all" || p.collectionId === activeFilter; });
    $("#catalogGrid").innerHTML = list.map(productCard).join("");
    observeReveals($$("#catalogGrid .reveal-up"));
    var c = D.collections[activeFilter];
    $("#collectionDescription").textContent = c ? c.tagline + " " + c.description :
      "Tres universos de alta joyería concebidos en ediciones numeradas. Cada pieza se entrega con certificación internacional y garantía vitalicia.";
  }
  function renderExclusives() {
    var ex = D.products.filter(function (p) { return p.exclusive; }).sort(function (a, b) { return a.exclusiveRank - b.exclusiveRank; });
    $("#exclusivesGrid").innerHTML = ex.map(function (p) {
      return '<article class="exclusive-card reveal-up"><img class="exclusive-card__img" src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<div class="exclusive-card__overlay"></div><div class="exclusive-card__content"><span class="exclusive-card__edition">' + esc(p.edition) + '</span>' +
        '<h3 class="exclusive-card__title">' + esc(p.name) + '</h3><p class="exclusive-card__desc">' + esc(p.shortDesc) + '</p>' +
        '<div class="exclusive-card__bar"><span class="exclusive-card__price" data-price="' + p.id + '">' + fmt(p) + '</span>' +
        '<button type="button" class="btn btn--outline" data-open-product="' + p.id + '"><span>Ver Detalles</span></button></div></div></article>';
    }).join("");
  }
  function renderInstagram() {
    $("#instagramGrid").innerHTML = D.instagramFeed.map(function (g, i) {
      return '<div class="ig-tile reveal-up" tabindex="0" role="button" data-ig="' + i + '" aria-label="Ver publicación: ' + esc(g.collection) + '">' +
        '<img src="' + g.image + '" alt="' + esc(g.caption) + '" loading="lazy"><div class="ig-tile__overlay"><span class="ig-tile__tag">' + esc(g.collection) +
        '</span><p class="ig-tile__caption">' + esc(g.caption) + '</p><span class="ig-tile__likes">♡ ' + g.likes + '</span></div></div>';
    }).join("");
  }
  function updatePrices() {
    $$("[data-price]").forEach(function (el) {
      var p = D.products.filter(function (x) { return x.id === el.dataset.price; })[0];
      if (p) el.textContent = fmt(p);
    });
  }
  renderCatalog(); renderExclusives(); renderInstagram();

  /* ---------- Filtros y divisa ---------- */
  function setFilter(f) {
    activeFilter = f;
    $$(".filter-tab").forEach(function (t) {
      var on = t.dataset.filter === f; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on);
    });
    renderCatalog();
  }
  $$(".filter-tab").forEach(function (t) { t.addEventListener("click", function () { setFilter(t.dataset.filter); }); });
  $$(".currency-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      currency = b.dataset.currency;
      $$(".currency-btn").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      updatePrices();
    });
  });

  /* ---------- Delegación de clicks ---------- */
  document.addEventListener("click", function (e) {
    var sel = e.target.closest("[data-select-collection]");
    if (sel) { setFilter(sel.dataset.selectCollection); closeMega(); closeMobile(); }
    var op = e.target.closest("[data-open-product]");
    if (op) { e.preventDefault(); closeMega(); closeMobile(); openProduct(op.dataset.openProduct); }
    var ig = e.target.closest("[data-ig]");
    if (ig) openIg(+ig.dataset.ig);
    if (e.target.closest("[data-close-modal]")) closeModals();
    var link = e.target.closest('a[href^="#"]');
    if (link && link.getAttribute("href").length > 1) {
      var t = document.getElementById(link.getAttribute("href").slice(1));
      if (t) { e.preventDefault(); closeMobile(); t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModals(); closeMega(); closeMobile(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-ig]")) { e.preventDefault(); openIg(+e.target.dataset.ig); }
  });

  /* ---------- Modales ---------- */
  function openModal(m) { m.hidden = false; document.body.classList.add("no-scroll"); }
  function closeModals() {
    $$(".modal").forEach(function (m) { m.hidden = true; });
    document.body.classList.remove("no-scroll");
    stopFilm();
    var v = $("#institutionalVideoPlayer"); if (v && !v.paused) v.pause();
  }
  function openProduct(id) {
    var p = D.products.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    $("#modalProductImg").src = p.image; $("#modalProductImg").alt = p.name;
    $("#modalProductBadge").textContent = p.badge;
    $("#modalProductCollection").textContent = p.collectionName;
    $("#modalProductTitle").textContent = p.name;
    $("#modalProductEdition").textContent = p.edition;
    $("#modalProductPrice").textContent = fmt(p, "CLP");
    $("#modalProductPriceAlt").textContent = "≈ " + fmt(p, "USD");
    $("#modalProductStory").textContent = p.story;
    var labels = { metal: "Metal", gemstones: "Gemas", certification: "Certificación", craftsmanship: "Artesanía", availability: "Disponibilidad" };
    $("#modalProductSpecs").innerHTML = Object.keys(p.specs).map(function (k) {
      return '<div class="product-specs__item"><dt>' + labels[k] + '</dt><dd>' + esc(p.specs[k]) + '</dd></div>';
    }).join("");
    $("#modalInquireBtn").dataset.piece = p.name;
    openModal($("#productModal"));
  }
  $("#modalInquireBtn").addEventListener("click", function () {
    var piece = this.dataset.piece; closeModals();
    var sel = $("#clientInterest");
    $("#clientMessage").value = "Me interesa conocer en privado la pieza: " + piece + ".";
    var map = { "Diamante": "Colección Diamante Imperial", "Imperial": "Colección Diamante Imperial", "Royal": "Colección Diamante Imperial", "Atacama": "Colección Oro del Desierto", "Sol": "Colección Oro del Desierto", "Dunas": "Colección Oro del Desierto", "Platinum": "Colección Elite Platinum" };
    Object.keys(map).forEach(function (k) { if (piece.indexOf(k) > -1) sel.value = map[k]; });
    document.getElementById("asesoria").scrollIntoView({ behavior: "smooth" });
  });
  function openIg(i) {
    var g = D.instagramFeed[i]; if (!g) return;
    $("#igModalImg").src = g.image; $("#igModalImg").alt = g.caption;
    $("#igModalTitle").textContent = g.collection; $("#igModalCaption").textContent = g.caption;
    $("#igModalLikes").textContent = "♡ " + g.likes; $("#igModalDate").textContent = g.date;
    openModal($("#instagramModal"));
  }

  /* ---------- Film institucional (video real si existe, si no reel) ---------- */
  var filmTimer = null, filmIdx = 0, filmProg = 0, filmPaused = false;
  var chapters = D.media.institutionalFilm.chapters;
  function showChapter(i) {
    var c = chapters[i];
    $("#filmReelImg").src = c.image;
    $("#filmReelChapter").textContent = "ACTO " + c.number;
    $("#filmReelTitle").textContent = c.title;
    $("#filmReelSubtitle").textContent = c.subtitle;
  }
  function stopFilm() { clearInterval(filmTimer); filmTimer = null; }
  function startFilm() {
    stopFilm(); filmIdx = 0; filmProg = 0; filmPaused = false; showChapter(0);
    $("#filmTogglePlayBtn").textContent = "Pausar";
    filmTimer = setInterval(function () {
      if (filmPaused) return;
      filmProg += 100 / (chapters.length * 80); // ~8 s por acto
      if (filmProg >= 100) filmProg = 0;
      var idx = Math.min(chapters.length - 1, Math.floor(filmProg / (100 / chapters.length)));
      if (idx !== filmIdx) { filmIdx = idx; showChapter(idx); }
      $("#filmProgressBar").style.width = filmProg + "%";
    }, 100);
  }
  $("#filmTogglePlayBtn").addEventListener("click", function () {
    filmPaused = !filmPaused; this.textContent = filmPaused ? "Reanudar" : "Pausar";
  });
  $("#openFilmModalBtn").addEventListener("click", function () {
    openModal($("#filmModal"));
    var v = $("#institutionalVideoPlayer");
    // Intenta video real; si falla (archivo ausente) usa el reel
    var showReel = function () { v.hidden = true; $("#filmReelShowcase").hidden = false; startFilm(); };
    fetch(D.media.institutionalFilm.videoSrc, { method: "HEAD" }).then(function (r) {
      if (r.ok) { v.hidden = false; $("#filmReelShowcase").hidden = true; v.play().catch(function () {}); } else showReel();
    }).catch(showReel);
  });

  /* ---------- Header, mega menú, drawer ---------- */
  var header = $("#siteHeader"), mega = $("#megaMenu"), trig = $("#megaMenuTrigger");
  var ticking = false;
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); ticking = false; }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  function openMega() { mega.classList.add("is-open"); header.classList.add("megamenu-open"); trig.setAttribute("aria-expanded", "true"); mega.setAttribute("aria-hidden", "false"); }
  function closeMega() { mega.classList.remove("is-open"); header.classList.remove("megamenu-open"); trig.setAttribute("aria-expanded", "false"); mega.setAttribute("aria-hidden", "true"); }
  var megaHideT;
  trig.addEventListener("click", function () { mega.classList.contains("is-open") ? closeMega() : openMega(); });
  $("#megaMenuTriggerWrap").addEventListener("mouseenter", function () { clearTimeout(megaHideT); openMega(); });
  [$("#megaMenuTriggerWrap"), mega].forEach(function (el) {
    el.addEventListener("mouseleave", function () { megaHideT = setTimeout(closeMega, 220); });
  });
  mega.addEventListener("mouseenter", function () { clearTimeout(megaHideT); });
  $$(".mega-col", mega).forEach(function (col) {
    col.addEventListener("mouseenter", function () {
      var c = D.collections[col.dataset.preview];
      $("#megaPreviewImg").src = c.previewImage; $("#megaPreviewTitle").textContent = c.name;
      $("#megaPreviewTag").textContent = "Colección " + c.roman;
      $("#megaPreviewLink").dataset.selectCollection = c.id;
    });
  });
  var tog = $("#mobileMenuToggle"), drawer = $("#mobileDrawer");
  function closeMobile() { tog.classList.remove("is-active"); drawer.classList.remove("is-open"); tog.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll"); }
  tog.addEventListener("click", function () {
    var open = !drawer.classList.contains("is-open");
    if (!open) return closeMobile();
    tog.classList.add("is-active"); drawer.classList.add("is-open"); tog.setAttribute("aria-expanded", "true"); document.body.classList.add("no-scroll");
  });

  /* ---------- Carrusel de reels ---------- */
  (function reels() {
    var v = $("#showcaseVideo"); if (!v) return;
    var list = D.instagramReels.filter(function (r) { return r.src; }), idx = 0, started = 0, MAXS = 14;
    var dots = $("#showcaseDots");
    dots.innerHTML = list.map(function (r, i) { return "<button type=\"button\" data-i=\"" + i + "\" aria-label=\"Video " + (i + 1) + "\"></button>"; }).join("");
    function mmss(s) { s = Math.floor(s || 0); return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); }
    var loaded = false;
    function load(i) {
      loaded = true;
      idx = (i + list.length) % list.length;
      var r = list[idx];
      v.muted = true; v.preload = "auto"; v.src = r.src; v.load();
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      $("#showcaseTitle").textContent = r.title;
      $("#showcaseCount").textContent = "Video " + (idx + 1) + " / " + list.length + " · Catálogo Instagram";
      $("#showcaseTime").textContent = "00:00";
      $("#showcaseBar").style.width = "0%";
      Array.prototype.slice.call(dots.querySelectorAll("button")).forEach(function (b, k) { b.classList.toggle("is-active", k === idx); });
    }
    v.addEventListener("timeupdate", function () {
      var cap = Math.min(MAXS, v.duration || MAXS);
      $("#showcaseTime").textContent = mmss(v.currentTime);
      $("#showcaseBar").style.width = Math.min(100, (v.currentTime / cap) * 100) + "%";
      if (v.currentTime >= MAXS) load(idx + 1);
    });
    v.addEventListener("ended", function () { load(idx + 1); });
    v.addEventListener("error", function () { if (list.length > 1) setTimeout(function () { load(idx + 1); }, 800); });
    $("#showcasePrev").addEventListener("click", function () { load(idx - 1); });
    $("#showcaseNext").addEventListener("click", function () { load(idx + 1); });
    dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) load(+b.dataset.i); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !loaded) { load(0); }
        else if (loaded) { if (vis) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause(); }
      }, { threshold: 0.15 }).observe($(".showcase__stage"));
    } else {
      load(0);
    }
  })();

  /* ---------- Hero: video real, reel, partículas ---------- */
  var heroVideo = $("#heroVideo");
  heroVideo.muted = true; var pp = heroVideo.play(); if (pp && pp.catch) pp.catch(function () {});
  heroVideo.addEventListener("error", function () { heroVideo.remove(); });
  $("#wspFloat").addEventListener("click", function (e) { if (this.getAttribute("href") === "#") e.preventDefault(); });
  var source = heroVideo.querySelector("source");
  if (source) source.addEventListener("error", function () { heroVideo.remove(); });

  new IntersectionObserver(function (en) {
    var p;
    if (en[0].isIntersecting) { p = heroVideo.play && heroVideo.play(); if (p && p.catch) p.catch(function () {}); } else if (heroVideo.pause) heroVideo.pause();
  }, { threshold: 0.05 }).observe($("#inicio"));

  var scene = 0, slides = $$(".hero__slide"), dots = $$(".reel-dot"), sceneT;
  function goScene(i) {
    scene = i;
    slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
  }
  dots.forEach(function (d) { d.addEventListener("click", function () { goScene(+d.dataset.goScene); clearInterval(sceneT); sceneT = setInterval(next, 7000); }); });
  function next() { goScene((scene + 1) % slides.length); }
  sceneT = setInterval(next, 7000);

  (function particles() {
    var cv = $("#heroParticles"); if (!cv || reduceMotion) return;
    var ctx = cv.getContext("2d"), w, h, pts = [];
    function size() { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; }
    size(); window.addEventListener("resize", size);
    var n = window.innerWidth < 700 ? 22 : 48;
    for (var i = 0; i < n; i++) pts.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.00025 + 0.00008, a: Math.random() * Math.PI * 2 });
    var visible = true;
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(cv);
    (function loop(t) {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        pts.forEach(function (p) {
          p.y -= p.v * 16; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
          var tw = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + p.a));
          ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283);
          ctx.fillStyle = "rgba(231,207,160," + (0.55 * tw) + ")"; ctx.shadowColor = "#C8A86B"; ctx.shadowBlur = 8; ctx.fill();
        });
      }
      requestAnimationFrame(loop);
    })(0);
  })();

  /* ---------- Animaciones: GSAP si cargó, IntersectionObserver si no ---------- */
  function heroIntro() {
    var items = $$(".hero-animate");
    if (window.gsap && !reduceMotion) {
      gsap.fromTo(items, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: "power3.out", stagger: 0.18, delay: 0.1 });
    } else items.forEach(function (el) { el.style.opacity = 1; });
  }
  window.addEventListener("load", function () {
    // Hero-animate inicia oculto sólo si GSAP está disponible
    observeReveals($$(".reveal-up, .reveal-scale"));
    if (!window.gsap) return;
    $$(".hero-animate").forEach(function (el) { /* ya animados */ });
    $$(".pillar-card").forEach(function (el, i) { el.dataset.delay = i * 0.08; });
    // Parallax con ScrollTrigger si está disponible; si no, listener ligero
    var pEls = $$("[data-parallax]");
    if (reduceMotion) return;
    if (gsap.registerPlugin && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      pEls.forEach(function (el) {
        var k = parseFloat(el.dataset.parallax);
        gsap.to(el, { yPercent: k * 40, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }
  });
  if (!window.gsap) {
    // Fallback parallax sin GSAP
    window.addEventListener("scroll", function () {
      $$("[data-parallax]").forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        el.style.transform = "translate3d(0," + (r.top * parseFloat(el.dataset.parallax)) + "px,0)";
      });
    }, { passive: true });
  }

  /* Glow dorado que sigue al cursor en tarjetas */
  $$(".glow-card").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mouse-x", (e.clientX - r.left) + "px"); c.style.setProperty("--mouse-y", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- Testimonios ---------- */
  var tIdx = 0, tT;
  var slidesEl = $("#testimonialSlides"), dotsEl = $("#testimonialDots");
  slidesEl.innerHTML = D.testimonials.map(function (t, i) {
    return '<figure class="testimonial-slide' + (i === 0 ? " is-active" : "") + '"><blockquote class="testimonial-slide__text">' + esc(t.quote) + '</blockquote>' +
      '<figcaption><div class="testimonial-slide__author">' + esc(t.author) + '</div><div class="testimonial-slide__role">' + esc(t.role) + ' · ' + esc(t.city) + '</div>' +
      '<span class="testimonial-slide__piece">' + esc(t.piece) + '</span></figcaption></figure>';
  }).join("");
  dotsEl.innerHTML = D.testimonials.map(function (t, i) {
    return '<button type="button" class="testimonial-dot' + (i === 0 ? " is-active" : "") + '" data-t="' + i + '" aria-label="Testimonio ' + (i + 1) + '"></button>';
  }).join("");
  function showT(i) {
    var n = D.testimonials.length; tIdx = (i + n) % n;
    $$(".testimonial-slide").forEach(function (s, k) { s.classList.toggle("is-active", k === tIdx); });
    $$(".testimonial-dot").forEach(function (s, k) { s.classList.toggle("is-active", k === tIdx); });
  }
  function autoT() { clearInterval(tT); tT = setInterval(function () { showT(tIdx + 1); }, 8000); }
  $("#prevTestimonial").addEventListener("click", function () { showT(tIdx - 1); autoT(); });
  $("#nextTestimonial").addEventListener("click", function () { showT(tIdx + 1); autoT(); });
  dotsEl.addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (b) { showT(+b.dataset.t); autoT(); } });
  autoT();

  /* ---------- Formularios ---------- */
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $("#conciergeForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("#clientName").value.trim(), m = $("#clientEmail").value.trim(), ph = $("#clientPhone").value.trim(), msg = $("#clientMessage").value.trim();
    var err = $("#conciergeError"), text = "";
    if (n.length < 3) text = "Por favor, indíquenos su nombre completo.";
    else if (!emailRe.test(m)) text = "Ingrese un correo electrónico válido.";
    else if (ph.replace(/\D/g, "").length < 8) text = "Ingrese un teléfono de contacto válido.";
    else if (msg.length < 5) text = "Cuéntenos brevemente qué desea consultar.";
    if (text) { err.textContent = text; err.hidden = false; return; }
    err.hidden = true;
    $("#reservationCode").textContent = "REF · PN-2026-" + Math.floor(1000 + Math.random() * 9000);
    $("#conciergeSuccessText").textContent = n.split(" ")[0] + ", un asesor gemológico se comunicará con usted en menos de 2 horas hábiles.";
    this.hidden = true; $("#conciergeSuccess").hidden = false;
  });
    $("#resetConciergeBtn").addEventListener("click", function () {
    $("#conciergeForm").reset(); $("#conciergeForm").hidden = false; $("#conciergeSuccess").hidden = true;
  });
  $("#newsletterForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var fb = $("#newsletterFeedback"), v = $("#newsletterEmail").value.trim();
    if (!emailRe.test(v)) { fb.textContent = "Ingrese un correo electrónico válido."; return; }
    fb.textContent = "Bienvenido al Círculo Privado. Recibirá nuestras invitaciones exclusivas."; this.reset();
  });

  /* ---------- Música de fondo (autoplay a medio volumen) ---------- */
  (function backgroundMusic() {
    var audio = $("#bgMusic");
    var btn = $("#musicToggleBtn");
    if (!audio) return;
    var cfg = D.media && D.media.backgroundMusic;
    var targetVol = (cfg && typeof cfg.volume === "number") ? cfg.volume : 0.5;
    if (cfg && cfg.src && audio.getAttribute("src") !== cfg.src) audio.src = cfg.src;
    audio.volume = targetVol;
    var userPaused = false;

    function syncUI() {
      if (!btn) return;
      var playing = !audio.paused && !audio.ended;
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? "Pausar música de fondo" : "Reproducir música de fondo");
      btn.title = playing ? "Pausar música · De Amanecia" : "Reproducir música · De Amanecia";
    }

    function detachUnlock() {
      ["pointerdown", "touchstart", "keydown", "click"].forEach(function (ev) {
        document.removeEventListener(ev, onFirstGesture, true);
      });
    }

    function tryPlay() {
      if (userPaused) return;
      audio.volume = targetVol;
      var p = audio.play();
      if (p && p.then) {
        p.then(function () {
          syncUI();
          detachUnlock();
        }).catch(function () {
          syncUI();
        });
      } else {
        syncUI();
      }
    }

    function onFirstGesture(e) {
      if (btn && e.target && e.target.closest && e.target.closest("#musicToggleBtn")) return;
      if (!audio.paused) { detachUnlock(); syncUI(); return; }
      tryPlay();
    }

    ["pointerdown", "touchstart", "keydown", "click"].forEach(function (ev) {
      document.addEventListener(ev, onFirstGesture, { capture: true, passive: true });
    });

    audio.addEventListener("play", function () { syncUI(); detachUnlock(); });
    audio.addEventListener("pause", syncUI);

    if (btn) {
      btn.addEventListener("click", function () {
        if (audio.paused) {
          userPaused = false;
          audio.volume = targetVol;
          var p = audio.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          userPaused = true;
          audio.pause();
          detachUnlock();
        }
        syncUI();
      });
    }

    syncUI();
    tryPlay();
  })();
})();
