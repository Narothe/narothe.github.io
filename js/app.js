(function () {
  "use strict";

  var CFG = window.SITE_CONFIG;
  var I18N = window.I18N;
  var langs = Object.keys(I18N);
  var DEFAULT = "pl";
  var lang = pickLang();
  var activeFilter = "all";

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function tx(obj) { return (obj && (obj[lang] || obj.en || obj.pl)) || ""; }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.language || "pl").slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : DEFAULT;
  }

  /* zastępcza grafika: warstwy w kolorze hue */
  function placeholder(hue) {
    var layers = "";
    for (var i = 0; i < 7; i++) {
      var w = 120 - i * 10, x = (200 - w) / 2, y = 150 - i * 14;
      layers += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="10" rx="5" fill="hsl(' + hue + ',85%,' + (38 + i * 4) + '%)"/>';
    }
    return '<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="200" height="170" fill="hsl(' + hue + ',25%,12%)"/>' + layers + '</svg>';
  }
  /* plik w danych: "ścieżka" albo { src: "ciemny", light: "jasny" } - wersja jasna pokazuje się w jasnym motywie */
  function pic(x) { return typeof x === "string" ? { d: x } : { d: x.src, l: x.light }; }
  function themed(p) { return p.l && resolvedTheme() === "light" ? p.l : p.d; }
  function imgTag(p, alt, extra) {
    return '<img src="' + esc(themed(p)) + '"' + (p.l ? ' data-dark="' + esc(p.d) + '" data-light="' + esc(p.l) + '"' : "") +
      ' alt="' + esc(alt) + '"' + (extra || "") + ">";
  }
  function art(item, alt) {
    if (item.image) return imgTag(pic(item.image), alt, ' loading="lazy"');
    return placeholder(item.hue || 210);
  }

  /* ---------- statyczne teksty ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    var tt = $("#themeToggle");
    if (tt) { tt.setAttribute("aria-label", t("theme.toggle")); tt.title = t("theme.toggle"); }
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) { n.innerHTML = t(n.getAttribute("data-i18n-html")); });
  }

  /* ---------- sekcje budowane z danych ---------- */
  function renderServices() {
    var items = [
      ["print", "M4 18h16M6 14h12M8 10h8M10 6h4"],
      ["proto", "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5"],
      ["model", "M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"],
      ["own", "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"]
    ];
    var g = $("#servicesGrid"); g.innerHTML = "";
    items.forEach(function (it) {
      var c = el("article", "card",
        '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + it[1] + '"/></svg>' +
        "<h3>" + esc(t("service." + it[0] + ".t")) + "</h3><p>" + esc(t("service." + it[0] + ".d")) + "</p>");
      g.appendChild(c);
    });
  }

  function renderFilters() {
    var cats = ["all"];
    window.PROJECTS.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
    var box = $("#filters"); box.innerHTML = "";
    /* przy jednej kategorii filtr nic nie daje, więc go chowamy */
    box.style.display = cats.length < 3 ? "none" : "";
    cats.forEach(function (c) {
      var b = el("button", "chip" + (c === activeFilter ? " active" : ""),
        esc(c === "all" ? t("filter.all") : t("cat." + c)));
      b.type = "button";
      b.setAttribute("aria-pressed", c === activeFilter);
      b.onclick = function () { activeFilter = c; renderFilters(); renderProjects(); };
      box.appendChild(b);
    });
  }

  function renderProjects() {
    var g = $("#projectsGrid"); g.innerHTML = "";
    window.PROJECTS.filter(function (p) { return activeFilter === "all" || p.category === activeFilter; })
      .forEach(function (p) {
        var c = el("button", "tile",
          '<div class="tile-art">' + art(p, tx(p.title)) + "</div>" +
          '<div class="tile-body"><span class="tag">' + esc(t("cat." + p.category)) + "</span>" +
          "<h3>" + esc(tx(p.title)) + "</h3></div>");
        c.type = "button";
        c.onclick = function () { openModal(p); };
        g.appendChild(c);
      });
  }

  function buyLinks(p) {
    return (p.links || []).map(function (l) {
      return l.url
        ? '<a class="btn btn-small" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("shop.buy")) + " " + esc(l.platform) + "</a>"
        : '<span class="btn btn-small btn-disabled" aria-disabled="true">' + esc(l.platform) + " · " + esc(t("shop.soon")) + "</span>";
    }).join("");
  }

  function renderProducts() {
    var g = $("#productsGrid"); g.innerHTML = "";
    window.PRODUCTS.forEach(function (p) {
      /* produkt z galerią: kliknięcie zdjęcia otwiera okno ze zdjęciami, opisem i przyciskami kupna */
      var more = !!(p.gallery && p.gallery.length);
      var artHtml = more
        ? '<button type="button" class="tile-art tile-art-btn" aria-label="' + esc(t("shop.photos") + ": " + tx(p.title)) + '">' + art(p, tx(p.title)) + "</button>"
        : '<div class="tile-art">' + art(p, tx(p.title)) + "</div>";
      var c = el("article", "tile product",
        artHtml +
        '<div class="tile-body"><h3>' + esc(tx(p.title)) + '</h3><p class="price">' + esc(p.price) + '</p><div class="buy">' + buyLinks(p) + "</div></div>");
      if (more) c.querySelector(".tile-art-btn").onclick = function () { openModal(p); };
      g.appendChild(c);
    });
  }

  function renderSteps() {
    var o = $("#stepsList"); o.innerHTML = "";
    for (var i = 1; i <= 4; i++) {
      o.appendChild(el("li", "", "<h3>" + esc(t("step" + i + ".t")) + "</h3><p>" + esc(t("step" + i + ".d")) + "</p>"));
    }
  }

  function renderFacts() {
    var u = $("#factsList"); u.innerHTML = "";
    for (var i = 1; i <= 4; i++) u.appendChild(el("li", "", esc(t("fact." + i))));
  }

  function renderSocial() {
    var names = { instagram: "Instagram", facebook: "Facebook", allegro: "Allegro", olx: "OLX", vinted: "Vinted", github: "GitHub" };
    var box = $("#socialLinks"); box.innerHTML = "";
    Object.keys(CFG.social).forEach(function (k) {
      if (!CFG.social[k]) return;
      var a = el("a", "", names[k]);
      a.href = CFG.social[k]; a.target = "_blank"; a.rel = "noopener noreferrer";
      box.appendChild(a);
    });
  }

  function renderLang() {
    var box = $("#lang"); box.innerHTML = "";
    langs.forEach(function (l) {
      var b = el("button", l === lang ? "active" : "", esc(I18N[l]._name));
      b.type = "button";
      box.appendChild(b);
    });
    /* klik w dowolne miejsce przełącznika (też w obramowanie) zmienia język na kolejny */
    box.onclick = function () { setLang(langs[(langs.indexOf(lang) + 1) % langs.length]); };
  }

  /* ---------- modal ---------- */
  var modal = $("#modal"), lastFocus = null;
  function openModal(p) {
    lastFocus = document.activeElement;
    renderMedia(p);
    $("#modalTitle").textContent = tx(p.title);
    $("#modalDesc").textContent = tx(p.desc);
    $("#modalSpecs").innerHTML = [
      ["spec.price", p.price], ["spec.material", p.material], ["spec.time", p.time], ["spec.use", tx(p.use)]
    ].filter(function (s) { return s[1]; })
      .map(function (s) { return "<li><span>" + esc(t(s[0])) + "</span>" + esc(s[1]) + "</li>"; })
      .join("");
    $("#modalBuy").innerHTML = buyLinks(p);
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    $("#modalClose").focus();
  }
  /* duży podgląd (animacja lub zdjęcie) + miniatury, gdy projekt ma ich więcej */
  function renderMedia(p) {
    var box = $("#modalArt"), title = tx(p.title);
    var items = [], cur = 0;
    if (p.video) items.push({ video: pic(p.video), thumb: p.image ? pic(p.image) : { d: "" } });
    if (p.image) items.push({ src: pic(p.image), thumb: pic(p.image) });
    /* element galerii: "ścieżka" albo { src: "ścieżka", light: "jasna wersja", label: { pl: "...", en: "..." } } */
    (p.gallery || []).forEach(function (g) {
      items.push({ src: pic(g), thumb: pic(g), label: tx(g.label) });
    });
    if (!items.length) { box.innerHTML = placeholder(p.hue || 210); return; }

    box.innerHTML = "";
    var wrap = el("div", "stage-wrap"), stage = el("div", "stage"), strip = el("div", "thumbs");
    wrap.appendChild(stage); box.appendChild(wrap);
    function show(i) {
      cur = i;
      var m = items[i];
      if (m.video) {
        var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        stage.innerHTML = '<video src="' + esc(themed(m.video)) + '" poster="' + esc(themed(m.thumb)) + '" loop muted playsinline' +
          (still ? " controls" : " autoplay") + ' aria-label="' + esc(title) + '"></video>';
        var v = stage.firstChild;
        v.muted = true;
        /* bez paska odtwarzacza, żeby nie zasłaniał osi i podpisu; kliknięcie = pauza / start */
        if (!still) v.onclick = function () { if (v.paused) v.play(); else v.pause(); };
      } else {
        stage.innerHTML = imgTag(m.src, m.label ? title + " - " + m.label : title) +
          (m.label ? '<span class="badge">' + esc(m.label) + "</span>" : "");
      }
      Array.prototype.forEach.call(strip.children, function (b, n) {
        b.setAttribute("aria-pressed", n === i);
        if (n === i && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
      });
    }
    function step(d) { show((cur + d + items.length) % items.length); }
    /* po zmianie motywu odświeża duży podgląd (miniatury podmienia syncImages) */
    refreshModal = function () { show(cur); };
    if (items.length > 1) {
      items.forEach(function (m, i) {
        var b = el("button", "thumb" + (m.video ? " is-video" : ""), imgTag(m.thumb, ""));
        b.type = "button";
        b.setAttribute("aria-label", title + " " + (i + 1) + "/" + items.length + (m.label ? " - " + m.label : ""));
        if (m.label) b.title = m.label;
        b.onclick = function () { show(i); };
        strip.appendChild(b);
      });
      box.appendChild(strip);
      [["prev", "M15.5 5l-7 7 7 7", -1, "gallery.prev"], ["next", "M8.5 5l7 7-7 7", 1, "gallery.next"]].forEach(function (a) {
        var b = el("button", "gallery-nav " + a[0],
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + a[1] + '"/></svg>');
        b.type = "button"; b.setAttribute("aria-label", t(a[3]));
        b.onclick = function () { step(a[2]); };
        wrap.appendChild(b);
      });
      galleryStep = step;
      /* przesunięcie palcem w lewo / prawo */
      var x0 = null;
      wrap.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      wrap.addEventListener("touchend", function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      });
    }
    show(0);
  }
  var refreshModal = null, galleryStep = null;
  function closeModal() {
    refreshModal = null; galleryStep = null;
    $("#modalArt").innerHTML = "";      /* zatrzymuje odtwarzanie filmu */
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  $("#modalClose").onclick = closeModal;
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    else if (galleryStep && e.key === "ArrowLeft") galleryStep(-1);
    else if (galleryStep && e.key === "ArrowRight") galleryStep(1);
  });

  /* ---------- menu mobilne ---------- */
  var toggle = $("#menuToggle"), nav = $("#nav");
  toggle.onclick = function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  };
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- motyw jasny/ciemny ---------- */
  var root = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)");
  function resolvedTheme() {
    var s = root.getAttribute("data-theme");
    return s || (mq.matches ? "dark" : "light");
  }
  var shownTheme = resolvedTheme();
  function syncTheme() {
    var th = resolvedTheme();
    root.setAttribute("data-resolved", th);
    if (th === shownTheme) return;
    shownTheme = th;
    /* zdjęcia mające wersję jasną: jasne w jasnym motywie, ciemne w ciemnym */
    document.querySelectorAll("img[data-light]").forEach(function (im) {
      im.src = th === "light" ? im.getAttribute("data-light") : im.getAttribute("data-dark");
    });
    if (refreshModal) refreshModal();
  }
  $("#themeToggle").onclick = function () {
    var next = resolvedTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncTheme();
  };
  /* dopóki użytkownik nie wybrał ręcznie, śledzimy zmiany ustawienia systemu */
  (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(syncTheme);

  /* ---------- formularz ---------- */
  var form = $("#quoteForm"), status = $("#formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    var d = new FormData(form);
    if (d.get("botcheck")) return;
    var ok = String(d.get("name")).trim() && /^\S+@\S+\.\S+$/.test(String(d.get("email")).trim()) && String(d.get("message")).trim();
    if (!ok) { status.textContent = t("quote.err"); status.classList.add("error"); return; }

    var body =
      "Imię/Name: " + d.get("name") + "\nE-mail: " + d.get("email") +
      "\nLink: " + (d.get("link") || "-") + "\nMateriał/Material: " + d.get("material") +
      "\nIlość/Qty: " + d.get("qty") + "\n\n" + d.get("message");

    if (CFG.formAction) {
      var cap = form.querySelector("textarea[name='h-captcha-response']");
      if (cap && !cap.value) { status.textContent = t("quote.captcha"); status.classList.add("error"); return; }
      if (CFG.accessKey) d.append("access_key", CFG.accessKey);
      d.append("subject", "Wycena / Quote - Narothe 3D Labs");
      d.append("from_name", "Narothe 3D Labs - formularz");
      d.append("replyto", String(d.get("email")).trim());
      var btn = form.querySelector("button[type=submit]"); btn.disabled = true;
      fetch(CFG.formAction, { method: "POST", headers: { Accept: "application/json" }, body: d })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || j.success === false) throw new Error(); }); })
        .then(function () {
          status.textContent = t("quote.ok"); status.classList.add("ok"); form.reset();
          if (window.hcaptcha) try { window.hcaptcha.reset(); } catch (x) {}
        })
        .catch(function () { status.textContent = t("quote.fail") + CFG.email; status.classList.add("error"); })
        .then(function () { btn.disabled = false; });
    } else {
      location.href = "mailto:" + CFG.email + "?subject=" + encodeURIComponent("Wycena / Quote - Narothe 3D Labs") +
        "&body=" + encodeURIComponent(body);
      status.textContent = t("quote.mailto") + CFG.email; status.classList.add("ok");
    }
  });

  /* ---------- start ---------- */
  function renderAll() {
    applyStatic(); renderLang(); renderServices(); renderFilters();
    renderProjects(); renderProducts(); renderSteps(); renderFacts(); renderSocial();
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    renderAll();
    if (!modal.hidden) closeModal();
  }
  $("#captcha").setAttribute("data-theme", resolvedTheme());
  $("#year").textContent = new Date().getFullYear();
  renderAll();
})();

