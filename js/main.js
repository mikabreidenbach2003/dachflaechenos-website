/* ============================================================
   Dachflächen OS — Verkaufsseite · Interaktionen
   ============================================================ */
(function () {
  "use strict";

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Mobile Navigation ---------------- */
  const burger = document.querySelector(".topbar__burger");
  const nav = document.querySelector(".topbar__nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------------- FAQ Accordion ---------------- */
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------------- Hero Scan Engine ---------------- */
  const scan = document.getElementById("scan");
  if (scan) {
    const T_SCAN = 5200, T_HOLD = 3800, T_EXIT = 1300;

    function genDots(seed, count) {
      let s = seed;
      const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      const arr = [];
      for (let i = 0; i < count; i++) {
        const x = 5 + rnd() * 89;
        arr.push({ x, y: 7 + rnd() * 82, s: 13 + rnd() * 24, gold: rnd() > 0.85 });
      }
      return arr;
    }

    const SCENES = [
      {
        img: "assets/scan-map-gewerbe.png",
        overlay: "linear-gradient(rgba(87,164,204,.04), rgba(20,45,72,.04))",
        pinScore: 81.8, pinLabel: "Spitzen-Dach", pinKind: "Dach-Score",
        counter: "42 Dächer", counterLabel: "Treffer im Scan",
        status: "Umkreis-Scan läuft · 42 Dächer gefunden",
        eyebrow: "Solarpotential mit Eigentümerkontakt", value: "81 Mio €",
        dots: genDots(11, 42),
      },
      {
        img: "assets/scan-map-agrar.png",
        overlay: "linear-gradient(rgba(96,150,66,.10), rgba(120,158,78,.08))",
        pinScore: 76.3, pinLabel: "Hof-Dach", pinKind: "Dach-Score",
        counter: "23 Höfe", counterLabel: "Treffer im Scan",
        status: "Raster-Scan läuft · 23 Höfe gefunden",
        eyebrow: "Agrar-Potenzial · Eigentümer = Betreiber", value: "54 Mio €",
        dots: genDots(29, 23),
      },
    ];

    /* Score → colour ramp (grau-blau → petrol → gold) */
    const LO = "#8fb0c4", MID = "#57a4cc", HI = "#c8a84b", MIN = 36.5, MAX = 81.8;
    function mix(a, b, t) {
      const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      const A = p(a), B = p(b);
      return "#" + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, "0")).join("");
    }
    function scoreColor(sc) {
      let t = (sc - MIN) / (MAX - MIN); t = Math.max(0, Math.min(1, t));
      return t < 0.5 ? mix(LO, MID, t * 2) : mix(MID, HI, (t - 0.5) * 2);
    }

    const group = scan.querySelector(".scan__group");
    const map = scan.querySelector(".scan__map");
    const overlay = scan.querySelector(".scan__map-overlay");
    const dotLayer = scan.querySelector(".scan__dots");
    const beamHost = scan.querySelector(".scan__beam-host");
    const statusText = scan.querySelector(".scan__status-text");
    const pinChip = scan.querySelector(".scan__pin .score-chip");
    const pinKind = scan.querySelector(".scan__pin-kind");
    const pinLabel = scan.querySelector(".scan__pin-label");
    const counterLabel = scan.querySelector(".scan__counter-label");
    const counterVal = scan.querySelector(".scan__counter-val");
    const bodyEyebrow = scan.querySelector(".scan__body-eyebrow");
    const bodyValue = scan.querySelector(".scan__value");

    function paint(sc) {
      map.style.backgroundImage = "url('" + sc.img + "')";
      overlay.style.background = sc.overlay;
      statusText.textContent = sc.status;
      const label = String(sc.pinScore).replace(".", ",");
      pinChip.textContent = label;
      pinChip.style.background = scoreColor(sc.pinScore);
      pinKind.textContent = sc.pinKind;
      pinLabel.textContent = sc.pinLabel;
      counterLabel.textContent = sc.counterLabel;
      counterVal.textContent = sc.counter;
      bodyEyebrow.textContent = sc.eyebrow;
      bodyValue.innerHTML = sc.value + '<span class="star">*</span>';

      dotLayer.innerHTML = "";
      sc.dots.forEach((p) => {
        const el = document.createElement("span");
        el.className = "scan__dot";
        el.style.left = p.x + "%";
        el.style.top = p.y + "%";
        el.style.width = p.s + "px";
        el.style.height = p.s + "px";
        el.style.background = p.gold ? "rgba(200,168,75,.62)" : "rgba(87,140,178,.55)";
        el.style.border = p.gold ? "2px solid #9a7f2e" : "2px solid rgba(20,45,72,.7)";
        if (p.gold) el.style.boxShadow = "0 0 0 5px rgba(200,168,75,.18)";
        el.style.transitionDelay = reduced ? "0s" : ((T_SCAN / 1000) + (p.x / 100) * 0.4).toFixed(2) + "s";
        dotLayer.appendChild(el);
      });
    }

    if (reduced) {
      paint(SCENES[0]);
      group.style.transform = "translateX(0)";
      group.style.opacity = "1";
      scan.classList.add("scan--revealed");
      return;
    }

    let idx = 0;
    let timers = [];

    function runScene() {
      const sc = SCENES[idx];
      scan.classList.remove("scan--revealed");
      beamHost.innerHTML = "";
      paint(sc);

      // reset group to entering position (no transition)
      group.style.transition = "none";
      group.style.transform = "translateX(46px)";
      group.style.opacity = "0";
      // force reflow
      void group.offsetWidth;

      // enter (setTimeout rather than rAF so it also fires in a backgrounded tab)
      group.style.transition = "transform 1.1s cubic-bezier(.4,0,.2,1), opacity 1.1s ease";
      timers.push(setTimeout(() => {
        group.style.transform = "translateX(0)";
        group.style.opacity = "1";
        scan.classList.add("scan--revealed");
        // beam single pass
        const beam = document.createElement("div");
        beam.className = "scan__beam";
        beam.style.animation = "heroScanOnce " + T_SCAN + "ms linear forwards";
        beamHost.appendChild(beam);
      }, 40));

      timers.push(setTimeout(() => { beamHost.innerHTML = ""; }, T_SCAN));
      timers.push(setTimeout(() => {
        group.style.transition = "transform 1s ease, opacity 1s ease";
        group.style.transform = "translateX(-70px)";
        group.style.opacity = "0";
      }, T_SCAN + T_HOLD));
      timers.push(setTimeout(() => {
        idx = (idx + 1) % SCENES.length;
        runScene();
      }, T_SCAN + T_HOLD + T_EXIT));
    }

    runScene();
  }

  /* ---------------- Consent Banner ---------------- */
  const banner = document.getElementById("consent");
  if (banner) {
    const STORAGE_KEY = "dfx-consent-v1";
    // Meta-Pixel-ID hier eintragen, sobald vorhanden (leer = Pixel wird nicht geladen).
    const META_PIXEL_ID = "";

    function loadMetaPixel() {
      if (!META_PIXEL_ID || window.__fbqLoaded) return;
      window.__fbqLoaded = true;
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', META_PIXEL_ID);
      window.fbq('track', 'PageView');
      /* eslint-enable */
    }

    function apply(consent) {
      if (consent && consent.marketing) loadMetaPixel();
    }

    function save(marketing) {
      const val = { marketing: marketing, ts: Date.now() };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)); } catch (e) {}
      apply(val);
      hide();
    }

    function hide() { banner.classList.remove("show"); }
    function show() { banner.classList.add("show"); }

    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}

    if (stored) { apply(stored); }
    else { setTimeout(show, 900); }

    const acc = banner.querySelector("[data-consent='accept']");
    const rej = banner.querySelector("[data-consent='reject']");
    if (acc) acc.addEventListener("click", () => save(true));
    if (rej) rej.addEventListener("click", () => save(false));

    // Re-open from footer link
    document.querySelectorAll("[data-consent-open]").forEach((el) => {
      el.addEventListener("click", (e) => { e.preventDefault(); show(); });
    });
  }

  /* ---------------- Referenz-Badges · leichte Scroll-Parallax ---------------- */
  /* Logo bleibt flach; die Badges wandern beim Scrollen nur minimal mit. */
  const mqRefDesktop = window.matchMedia && window.matchMedia("(min-width: 681px)");
  if (mqRefDesktop && !reduced) {
    const FACTORS = { "refbadge--a": 20, "refbadge--b": -14, "refbadge--c": 11 };
    const items = [];
    document.querySelectorAll(".refcard").forEach((card) => {
      card.querySelectorAll(".refbadge").forEach((badge) => {
        let f = 0;
        for (const cls in FACTORS) if (badge.classList.contains(cls)) f = FACTORS[cls];
        items.push({ card: card, badge: badge, f: f });
      });
    });

    let raf = 0;
    function update() {
      raf = 0;
      if (!mqRefDesktop.matches) return;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach((it) => {
        const r = it.card.getBoundingClientRect();
        const center = r.top + r.height / 2;
        let p = (center - vh / 2) / vh;               // ~ -1 … 1 beim Durchscrollen
        p = Math.max(-1, Math.min(1, p));
        it.badge.style.transform = "translateY(" + (p * it.f).toFixed(1) + "px)";
      });
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(update); }

    if (items.length) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      if (mqRefDesktop.addEventListener) {
        mqRefDesktop.addEventListener("change", (e) => {
          if (!e.matches) items.forEach((it) => { it.badge.style.transform = ""; });
          else schedule();
        });
      }
      update();
    }
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
