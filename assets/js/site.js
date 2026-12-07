/* =========================================================
   site.js: shared header, footer and small interactions.
   Edit the menu, announcement bar and contact details HERE
   and every page updates.
   ========================================================= */
(function () {
  "use strict";

  // Works out the site root from this script's own URL, so links
  // work at any folder depth, on GitHub Pages and when opened locally.
  var me = document.currentScript;
  var ROOT = me ? me.src.replace(/assets\/js\/site\.js.*$/, "") : "./";

  var CONFIG = {
    labName: "Coforge Data & AI Lab",
    institute: "IIT (BHU) Varanasi",
    email: "manager.ailab@itbhu.ac.in",
    location: "First Floor, TLC Building, IIT (BHU), Varanasi 221005",
    officialPage: "https://www.iitbhu.ac.in/cf/ailab",
    iitLogo: "assets/img/logos/iitbhu_wordmark.jpg", // IIT (BHU) wordmark (from the poster)
    coforgeLogo: "assets/img/logos/coforge.png", // official Coforge logo (transparent PNG)
    // Open Day 2026 registration form and poster (used in header, banner and footer)
    registerUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe1VT3SKCvS0FY0TP609CyaeYnCw9XdT6udKKgQtEdq7e5PFg/viewform",
    poster: "assets/img/events/open-day-2026-poster.png",
    // Announcement bar shown on every page. Set to null to hide it.
    announce: {
      text: "Open Day 2026 · Fri 25 Dec · Research Abstract Competition registration is open",
      short: "Open Day · 25 Dec · Registration open",
      linkText: "Details",
      href: "events/open-day-2026/index.html",
      until: "2026-12-25T23:59:00+05:30"
    }
  };

  var NAV = [
    { id: "home",       label: "Home",       href: "index.html" },
    { id: "events",     label: "Events",     href: "events/index.html" },
    { id: "projects",   label: "Projects",   href: "projects.html" },
    { id: "courses",    label: "Courses",    href: "courses.html" },
    { id: "facilities", label: "Facilities", href: "facilities.html" },
    { id: "team",       label: "Team",       href: "team.html" },
    { id: "contact",    label: "Contact",    href: "contact.html" }
  ];

  // Small icon set used across pages (stroke icons).
  var P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
    code: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M10 9l-2.5 2.5L10 14M14 9l2.5 2.5L14 14M8 21h8"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5h4zM12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5h-4z"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    cert: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-6 3-10.5 6"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    hand: '<path d="M2 14l4-4 4 3 4-4 4 3 4-4"/><path d="M2 20h20"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-5 6-7 10-9"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.arrow) + "</svg>";
  }

  function url(p) { return /^(https?:|mailto:|#)/.test(p) ? p : ROOT + p; }

  function header(active) {
    var iit = CONFIG.iitLogo
      ? '<img src="' + url(CONFIG.iitLogo) + '" alt="IIT (BHU) logo" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:\'IIT BHU\'}))">'
      : "<span>IIT BHU</span>";
    var links = NAV.map(function (n) {
      return '<a href="' + url(n.href) + '"' + (n.id === active ? ' class="active" aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("");
    var cof = CONFIG.coforgeLogo ? '<span class="coforge-mark"><span class="logo-pill"><img src="' + url(CONFIG.coforgeLogo) + '" alt="Coforge"></span></span>' : "";
    return '<a class="skip" href="#main">Skip to content</a>' + announce() +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="' + url("index.html") + '"><span class="iit">' + iit + '</span><span class="divider"></span>' +
      '<span class="name"><b>Coforge <em>Data &amp; AI</em> Lab</b><small>' + CONFIG.institute + "</small></span></a>" +
      '<button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>' +
      '<nav class="nav" id="site-nav" aria-label="Main">' + links +
      '<a class="btn btn-primary btn-sm nav-cta" href="' + CONFIG.registerUrl + '" target="_blank" rel="noopener">Register</a>' + cof +
      "</nav></div></header>";
  }

  function announce() {
    var a = CONFIG.announce;
    if (!a || (a.until && new Date() > new Date(a.until))) return "";
    return '<div class="announce"><span class="dot"></span><span class="long">' + a.text + '</span><span class="short">' + (a.short || a.text) + '</span> · <a href="' + url(a.href) + '">' + a.linkText + '</a> · <a href="' + CONFIG.registerUrl + '" target="_blank" rel="noopener">Register →</a></div>';
  }

  function footer() {
    var y = new Date().getFullYear();
    return '<footer class="site-footer"><div class="wrap"><div class="cols">' +
      '<div class="about"><div class="foot-logos"><span class="logo-pill"><img src="' + url(CONFIG.iitLogo) + '" alt="IIT (BHU) Varanasi"></span>' + (CONFIG.coforgeLogo ? '<span class="logo-pill"><img src="' + url(CONFIG.coforgeLogo) + '" alt="Coforge"></span>' : "") + '</div><a class="brand" href="' + url("index.html") + '"><span class="name"><b>Coforge <em>Data &amp; AI</em> Lab</b><small>' + CONFIG.institute + "</small></span></a>" +
      "<p>An industry–academia partnership between Coforge and IIT (BHU) Varanasi, set up as a CSR initiative to build skills, research and real-world AI experience.</p></div>" +
      "<div><h4>Explore</h4><ul>" + NAV.slice(1).map(function (n) { return '<li><a href="' + url(n.href) + '">' + n.label + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h4>Events</h4><ul><li><a href="' + url("events/open-day-2026/index.html") + '">Open Day 2026</a></li><li><a href="' + url("events/school-open-day-2026/index.html") + '">Open Day for Schools</a></li><li><a href="' + url("events/hackathon-2027/index.html") + '">AI Hackathon</a></li><li><a href="' + url("events/index.html#posts") + '">All posts</a></li><li><a href="' + CONFIG.registerUrl + '" target="_blank" rel="noopener">Open Day registration form ↗</a></li><li><a href="' + url(CONFIG.poster) + '" download>Open Day poster (PNG)</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:' + CONFIG.email + '">' + CONFIG.email + "</a></li><li class=\"muted\" style=\"font-size:.9rem\">" + CONFIG.location + '</li><li><a href="' + CONFIG.officialPage + '" target="_blank" rel="noopener">Official IIT (BHU) page ↗</a></li></ul></div>' +
      '</div><div class="bottom"><span>© ' + y + " Coforge Data &amp; AI Lab, IIT (BHU) Varanasi</span><span>चेतना और कृत्रिम बुद्धिमत्ता का समन्वय</span></div></div></footer>" +
      '<div class="lightbox" role="dialog" aria-label="Image preview"><img alt=""></div>';
  }

  function mount() {
    var page = document.body.getAttribute("data-page") || "";
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if (h) h.outerHTML = header(page);
    if (f) f.outerHTML = footer();

    // mobile menu
    var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var o = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", o);
        btn.setAttribute("aria-label", o ? "Close menu" : "Open menu");
      });
      nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
    }
    // fill [data-icon] placeholders
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
    initReveal(); initCounters(); initLightbox(); initNeural();
  }

  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  function initCounters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, end = +el.getAttribute("data-count"), t0 = null;
        function step(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
        requestAnimationFrame(step); io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(function (e) { io.observe(e); });
  }

  function initLightbox() {
    var lb = document.querySelector(".lightbox"); if (!lb) return;
    var im = lb.querySelector("img");
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-zoom]");
      if (t) { e.preventDefault(); im.src = t.getAttribute("data-zoom") || t.src; im.alt = t.alt || ""; lb.classList.add("open"); }
      else if (e.target.closest(".lightbox")) lb.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  // Light "neural network" background for the hero. Skipped if motion is reduced.
  function initNeural() {
    var c = document.getElementById("neural");
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = c.getContext("2d"), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), run = true;
    function size() {
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, W * H / 16000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 });
    }
    function draw() {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i]; a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) { ctx.strokeStyle = "rgba(242,103,34," + (0.22 * (1 - d / 140)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = i % 4 ? "rgba(255,255,255,.55)" : "rgba(242,103,34,.9)";
        ctx.beginPath(); ctx.arc(a.x, a.y, i % 4 ? 1.4 : 2.2, 0, 7); ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener("resize", size);
    new IntersectionObserver(function (es) { run = es[0].isIntersecting; if (run) draw(); }).observe(c);
  }

  window.SITE = { ROOT: ROOT, url: url, icon: icon, CONFIG: CONFIG };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
