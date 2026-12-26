/* =========================================================
   events.js: renders event pages, the Events hub and the
   home-page banner from data/events.js. You should not need
   to edit this file to add events or posts.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SITE, U = S.url, I = S.icon, EV = window.EVENTS || [];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function d(s) { if (!s) return null; if (/^\d{4}-\d{2}$/.test(s)) s += "-01"; return new Date(s.length <= 10 ? s + "T00:00:00+05:30" : s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ist(dt) { // date parts in Indian time
    var x = new Date(dt.getTime() + (330 + dt.getTimezoneOffset()) * 60000);
    return { d: x.getDate(), m: MONTHS[x.getMonth()], y: x.getFullYear() };
  }
  function fmt(s) { var t = d(s); if (!t) return ""; var p = ist(t); return (/^\d{4}-\d{2}$/.test(s) ? "" : p.d + " ") + p.m + " " + p.y; }

  function status(e) {
    var now = new Date(), s = d(e.start), en = d(e.end) || (s && new Date(s.getTime() + 8 * 3600e3));
    if (!s) return { key: "tba", label: "Coming soon" };
    if (now < s) return { key: "upcoming", label: "Upcoming" };
    if (now <= en) return { key: "live", label: "Happening now" };
    return { key: "past", label: "Past event" };
  }
  function pageUrl(e) { return U("events/" + e.id + "/index.html"); }
  function find(id) { for (var i = 0; i < EV.length; i++) if (EV[i].id === id) return EV[i]; return null; }

  /* ---------- gallery ---------- */
  // A gallery item with a `photos` list becomes an album card: a still cover with a
  // photo count. Clicking it opens a full-screen viewer for the whole album.
  var CHEV = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var STACK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="14" height="14" rx="2"/><path d="M3 17V5a2 2 0 0 1 2-2h12"/></svg>';
  var CLOSE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function galleryItemHTML(g) {
    var cap = g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "";
    var more = g.photos || g.slides;
    if (!more || !more.length) return '<figure><img src="' + U(g.src) + '" alt="' + esc(g.caption || "") + '" loading="lazy" data-zoom>' + cap + "</figure>";
    var urls = [g.src].concat(more).map(U), title = g.caption || "Photos";
    return '<figure class="album"><button type="button" class="album-open" data-album="' + esc(JSON.stringify(urls)) + '" data-title="' + esc(title) + '" aria-label="Open album: ' + esc(title) + ", " + urls.length + ' photos">' +
      '<img src="' + urls[0] + '" alt="" loading="lazy"><span class="album-badge">' + STACK + urls.length + " photos</span></button>" + cap + "</figure>";
  }

  var AV = null; // the viewer, built on first open
  function viewer() {
    if (AV) return AV;
    var el = document.createElement("div");
    el.className = "album-viewer"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.hidden = true;
    el.innerHTML = '<div class="av-top"><div><b class="av-title"></b> <span class="av-count" aria-live="polite"></span></div>' +
      '<button type="button" class="av-close" aria-label="Close album">' + CLOSE + "</button></div>" +
      '<div class="av-stage"><button type="button" class="av-nav prev" aria-label="Previous photo">' + CHEV + "</button>" +
      '<img class="av-img" alt=""><button type="button" class="av-nav next" aria-label="Next photo">' + CHEV + "</button></div>" +
      '<div class="av-thumbs" role="tablist" aria-label="All photos"></div>';
    document.body.appendChild(el);
    AV = { el: el, img: el.querySelector(".av-img"), count: el.querySelector(".av-count"), title: el.querySelector(".av-title"), thumbs: el.querySelector(".av-thumbs"), urls: [], i: 0, back: null };
    el.addEventListener("click", function (ev) {
      if (ev.target.closest(".av-close") || ev.target === el || ev.target.classList.contains("av-stage")) return closeAlbum();
      if (ev.target.closest(".av-nav")) return go(ev.target.closest(".av-nav").classList.contains("next") ? AV.i + 1 : AV.i - 1);
      var t = ev.target.closest("[data-av]"); if (t) go(+t.getAttribute("data-av"));
    });
    var x0 = null, stage = el.querySelector(".av-stage");
    stage.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (ev) {
      if (x0 === null) return; var dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? AV.i + 1 : AV.i - 1);
    });
    return AV;
  }
  function go(i) {
    var n = AV.urls.length; i = (i + n) % n; AV.i = i;
    AV.img.classList.add("av-fade");
    AV.img.onload = function () { AV.img.classList.remove("av-fade"); };
    AV.img.src = AV.urls[i];
    AV.img.alt = AV.title.textContent + ", photo " + (i + 1) + " of " + n;
    AV.count.textContent = (i + 1) + " / " + n;
    [].forEach.call(AV.thumbs.children, function (b, k) { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
    var on = AV.thumbs.children[i]; if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    new Image().src = AV.urls[(i + 1) % n]; new Image().src = AV.urls[(i - 1 + n) % n]; // neighbours ready
  }
  function openAlbum(btn) {
    var v = viewer();
    v.urls = JSON.parse(btn.getAttribute("data-album")); v.back = btn;
    v.title.textContent = btn.getAttribute("data-title");
    v.el.setAttribute("aria-label", v.title.textContent);
    v.thumbs.innerHTML = v.urls.map(function (u, k) { return '<button type="button" role="tab" data-av="' + k + '" aria-label="Photo ' + (k + 1) + '"><img src="' + u + '" alt="" loading="lazy"></button>'; }).join("");
    v.el.hidden = false; document.documentElement.classList.add("av-lock");
    go(0); v.el.querySelector(".av-close").focus();
  }
  function closeAlbum() {
    if (!AV || AV.el.hidden) return;
    AV.el.hidden = true; document.documentElement.classList.remove("av-lock");
    if (AV.back) AV.back.focus();
  }
  function initAlbums() {
    document.addEventListener("click", function (ev) { var b = ev.target.closest(".album-open"); if (b) openAlbum(b); });
    document.addEventListener("keydown", function (ev) {
      if (!AV || AV.el.hidden) return;
      if (ev.key === "Escape") { ev.preventDefault(); closeAlbum(); }
      else if (ev.key === "ArrowRight" || ev.key === "ArrowDown") { ev.preventDefault(); go(AV.i + 1); }
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") { ev.preventDefault(); go(AV.i - 1); }
      else if (ev.key === "Tab") { // keep focus inside the viewer
        var f = AV.el.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- countdown ---------- */
  function countdownHTML(e) {
    if (!e.countdown || !e.start || status(e).key !== "upcoming") return "";
    return '<div class="countdown" data-countdown="' + esc(e.start) + '" aria-label="Time left until ' + esc(e.title) + '">' +
      "<div><b>--</b><small>days</small></div><div><b>--</b><small>hours</small></div><div><b>--</b><small>mins</small></div><div><b>--</b><small>secs</small></div></div>";
  }
  function tickCountdowns() {
    var els = document.querySelectorAll("[data-countdown]");
    if (!els.length) return;
    function tick() {
      els.forEach(function (el) {
        var ms = d(el.getAttribute("data-countdown")) - new Date();
        if (ms < 0) ms = 0;
        var v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
        el.querySelectorAll("b").forEach(function (b, i) { b.textContent = String(v[i]).padStart(2, "0"); });
      });
    }
    tick(); setInterval(tick, 1000);
  }

  /* ---------- calendar (.ics) ---------- */
  function ics(e) {
    function z(t) { return t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var s = d(e.start), en = d(e.end) || new Date(s.getTime() + 3 * 3600e3);
    var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Coforge Data & AI Lab//Events//EN", "BEGIN:VEVENT",
      "UID:" + e.id + "@coforge-ailab-iitbhu", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(s), "DTEND:" + z(en),
      "SUMMARY:" + e.title + " · Coforge Data & AI Lab", "LOCATION:" + (e.venue || "").replace(/,/g, "\\,"),
      "DESCRIPTION:" + (e.summary || "").replace(/,/g, "\\,") + "\\n" + location.href, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
    a.download = e.id + ".ics"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- posts ---------- */
  function postHTML(p, e, showEvent) {
    var t = d(p.date), parts = t ? ist(t) : { d: "", m: "", y: "" };
    var anchor = e.id + "--" + p.id;
    var href = pageUrl(e) + "#" + anchor;
    return '<article class="card post reveal" id="' + (showEvent ? "all-" : "") + anchor + '">' +
      '<div class="when"><b>' + parts.d + "</b>" + parts.m + " " + parts.y + "</div>" +
      "<div>" + (p.tag ? '<span class="tag orange">' + esc(p.tag) + "</span> " : "") +
      (showEvent ? '<a class="ev-link" href="' + pageUrl(e) + '">' + esc(e.title) + "</a>" : "") +
      "<h3>" + esc(p.title) + '</h3><div class="post-body">' + (p.body || "") + "</div>" +
      (p.image ? '<div class="post-img"><img src="' + U(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" data-zoom></div>' : "") +
      '<div class="post-actions">' +
      (p.link ? '<a class="btn btn-ghost btn-sm" href="' + U(p.link.href) + '"' + (/^https?:/.test(p.link.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(p.link.label) + " " + I("arrow") + "</a>" : "") +
      (showEvent ? '<a class="btn btn-ghost btn-sm" href="' + href + '">Open post</a>' : '<button class="copy-link" data-copy="' + href + '">Copy link</button>') +
      "</div></div></article>";
  }
  function sortPosts(list) { return list.sort(function (a, b) { return (d(b.p.date) || 0) - (d(a.p.date) || 0); }); }
  function allPosts() { var out = []; EV.forEach(function (e) { (e.posts || []).forEach(function (p) { out.push({ p: p, e: e }); }); }); return sortPosts(out); }

  /* ---------- event card ---------- */
  function cardHTML(e) {
    var st = status(e);
    var img = e.poster || e.cover;
    return '<a class="card glow ev-card reveal" data-status="' + st.key + '" href="' + pageUrl(e) + '">' +
      '<div class="thumb">' + (img ? '<img src="' + U(img) + '" alt="" loading="lazy">' : '<div class="ph">' + esc(e.title) + "</div>") +
      '<span class="status ' + st.key + '">' + st.label + "</span></div>" +
      '<div class="body"><span class="meta">' + esc(e.kind) + " · " + esc(e.dateLabel) + "</span>" +
      "<h3>" + esc(e.title) + "</h3><p class=\"muted\">" + esc(e.summary) + '</p><span class="more">View event ' + I("arrow") + "</span></div></a>";
  }

  /* ---------- EVENT PAGE ---------- */
  function renderEvent(root) {
    var e = find(root.getAttribute("data-event"));
    if (!e) { root.innerHTML = '<section><div class="wrap"><h1>Event not found</h1><p><a href="' + U("events/index.html") + '">Back to all events</a></p></div></section>'; return; }
    var st = status(e), h = [], nav = [];
    document.title = e.title + " · Coforge Data & AI Lab, IIT (BHU)";

    // hero
    var actions = [];
    if (e.register && e.register.url) actions.push('<a class="btn btn-primary" href="' + esc(e.register.url) + '" target="_blank" rel="noopener">' + esc(e.register.label || "Register") + " " + I("arrow") + "</a>");
    if (e.start && st.key === "upcoming") actions.push('<button class="btn btn-ghost" data-ics>' + I("calendar") + " Add to calendar</button>");
    (e.downloads || []).forEach(function (x) { actions.push('<a class="btn btn-ghost" href="' + U(x.href) + '" download>' + I("download") + " " + esc(x.label) + "</a>"); });

    h.push('<section class="ev-hero"><div class="bg" style="background-image:url(\'' + U(e.cover || e.poster || "assets/img/lab_photo.jpg") + '\')"></div><div class="wrap layout"><div>' +
      '<div class="crumbs"><a href="' + U("index.html") + '">Home</a><span>/</span><a href="' + U("events/index.html") + '">Events</a><span>/</span>' + esc(e.title) + "</div>" +
      '<div class="kicker"><span class="status ' + st.key + '">' + st.label + '</span><span class="tag">' + esc(e.kind) + "</span></div>" +
      "<h1>" + esc(e.title) + '</h1><p class="sub">' + esc(e.summary) + "</p>" +
      '<div class="ev-facts">' +
      "<div><small>Date</small><b>" + esc(e.dateLabel) + "</b></div>" +
      "<div><small>Time</small><b>" + esc(e.timeLabel) + "</b></div>" +
      "<div><small>Venue</small><b>" + esc(e.venueShort || e.venue) + "</b></div>" +
      "<div><small>Who</small><b>" + esc(e.audience) + (e.fee ? " · " + esc(e.fee) : "") + "</b></div></div>" +
      countdownHTML(e) +
      '<div class="hero-actions">' + actions.join("") + "</div>" +
      (e.tribute ? '<p class="ev-tribute">✦ ' + esc(e.tribute) + "</p>" : "") +
      "</div>" + (e.poster ? '<img class="poster" src="' + U(e.poster) + '" alt="' + esc(e.title) + ' poster" data-zoom>' : "") + "</div></section>");

    // sections
    var sec = [];
    nav.push(["overview", "Overview"]);
    sec.push('<section class="ev-section" id="overview"><div class="wrap"><span class="label">about_this_event</span><div class="two-col"><div class="prose"><h2>What to expect</h2>' +
      (e.about || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<div class="grid g2" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' + (e.highlights || []).map(function (x, i) {
        return '<div class="card glow reveal"><div class="icon' + (i % 2 ? " plum" : "") + '">' + I(x.icon) + "</div><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div>";
      }).join("") + "</div></div></div></section>");

    if (e.steps) {
      nav.push(["how", e.steps.title]);
      sec.push('<section class="ev-section" id="how"><div class="wrap"><span class="label">process</span><h2>' + esc(e.steps.title) + '</h2><div class="grid g4" style="margin-top:1.5rem">' +
        e.steps.items.map(function (x, i) { return '<div class="card reveal"><div class="mono" style="color:var(--orange);font-weight:700;margin-bottom:.6rem">0' + (i + 1) + "</div><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></div>"; }).join("") + "</div></div></section>");
    }

    if (e.competition) {
      var c = e.competition, now = new Date(), cur = -1;
      c.timeline.forEach(function (s, i) { if (d(s.date) <= now) cur = i; });
      var lastDone = cur === c.timeline.length - 1 && now - d(c.timeline[cur].date) > 864e5;
      nav.push(["competition", "Competition"]);
      sec.push('<section class="ev-section" id="competition"><div class="wrap"><span class="label">call_for_abstracts</span>' +
        "<h2>" + esc(c.title) + '</h2><p class="lead">' + esc(c.subtitle) + ". " + esc(c.text) + '</p><div class="tl">' +
        c.timeline.map(function (s, i) {
          var cls = i < cur || (lastDone && i === cur) ? "done" : i === cur ? "current" : "";
          var p = ist(d(s.date));
          return '<div class="step ' + cls + '"><div class="node">' + String(p.d).padStart(2, "0") + "<span>" + p.m.toUpperCase() + "</span></div><div><h4>" + esc(s.title) + "</h4><p>" + esc(s.text) + "</p></div></div>";
        }).join("") + "</div>" +
        (c.prize ? '<div class="prize reveal" style="margin-top:2.5rem"><div class="trophy">🏆</div><div><b>' + esc(c.prize.headline) + '</b><span class="muted">' + esc(c.prize.text) + "</span></div></div>" : "") +
        "</div></section>");
    }

    if (e.programme) {
      nav.push(["programme", "Programme"]);
      sec.push('<section class="ev-section" id="programme"><div class="wrap"><span class="label">schedule</span><h2>' + esc(e.programmeTitle || "Programme") + '</h2><div class="programme reveal" style="margin-top:1.5rem;max-width:820px">' +
        e.programme.map(function (r) { return '<div class="row"><span class="dur">' + esc(r[0]) + '</span><span class="item">' + esc(r[1]) + "</span></div>"; }).join("") +
        (e.programmeTotal ? '<div class="row total"><span class="dur">Total</span><span class="item">' + esc(e.programmeTotal) + "</span></div>" : "") + "</div>" +
        (e.programmeNote ? '<p class="note" style="max-width:820px">' + esc(e.programmeNote) + "</p>" : "") + "</div></section>");
    }

    var posts = sortPosts((e.posts || []).map(function (p) { return { p: p, e: e }; }));
    nav.push(["posts", "Posts & updates"]);
    sec.push('<section class="ev-section" id="posts"><div class="wrap"><span class="label">updates</span><h2>Posts &amp; updates</h2><p class="muted">News, announcements and photos for this event. Newest first.</p><div class="posts" style="margin-top:1.5rem">' +
      (posts.length ? posts.map(function (x) { return postHTML(x.p, e, false); }).join("") : '<p class="muted">No posts yet. Check back soon.</p>') + "</div></div></section>");

    if (e.gallery && e.gallery.length) {
      nav.push(["gallery", "Gallery"]);
      sec.push('<section class="ev-section" id="gallery"><div class="wrap"><span class="label">gallery</span><h2>Photos</h2><div class="gallery">' +
        e.gallery.map(galleryItemHTML).join("") + "</div></div></section>");
    }

    if (e.faq && e.faq.length) {
      nav.push(["faq", "FAQ"]);
      sec.push('<section class="ev-section" id="faq"><div class="wrap"><span class="label">faq</span><h2>Frequently asked questions</h2><div class="faq" style="margin-top:1.5rem;max-width:860px">' +
        e.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") + "</div></div></section>");
    }

    var reg = e.register;
    nav.push(["register", reg ? "Register" : "Stay updated"]);
    sec.push('<section class="ev-section" id="register"><div class="wrap"><div class="register reveal"><div><span class="label">' + (reg ? "register" : "stay_updated") + "</span>" +
      (reg ? "<h2>Join us on " + esc(e.dateLabel.split(",").pop().trim()) + '</h2><p class="muted">' + esc(reg.note || "") + '</p><div class="hero-actions" style="margin-top:1.2rem"><a class="btn btn-primary" href="' + esc(reg.url) + '" target="_blank" rel="noopener">' + esc(reg.label || "Register") + " " + I("arrow") + '</a><a class="btn btn-ghost" href="mailto:' + S.CONFIG.email + '">' + I("mail") + " Ask a question</a></div>"
        : '<h2>Registration opens soon</h2><p class="muted">Details will be posted on this page. To be notified, email us.</p><div class="hero-actions" style="margin-top:1.2rem"><a class="btn btn-primary" href="mailto:' + S.CONFIG.email + "?subject=" + encodeURIComponent("Notify me: " + e.title) + '">' + I("mail") + " Notify me</a></div>") +
      "</div>" + (reg && reg.qr ? '<div class="qr"><img src="' + U(reg.qr) + '" alt="QR code to register"><small>SCAN TO REGISTER</small></div>' : "") + "</div></div></section>");

    // other events
    var others = EV.filter(function (x) { return x.id !== e.id; });
    if (others.length) sec.push('<section class="ev-section"><div class="wrap"><span class="label">more_events</span><h2>Other events</h2><div class="grid g3" style="margin-top:1.5rem">' + others.map(cardHTML).join("") + "</div></div></section>");

    var sub = '<nav class="subnav" aria-label="On this page"><div class="wrap">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + esc(n[1]) + "</a>"; }).join("") + "</div></nav>";
    root.innerHTML = h.join("") + sub + sec.join("");

    var b = root.querySelector("[data-ics]"); if (b) b.addEventListener("click", function () { ics(e); });
    spy(root);
  }

  // highlight current sub-nav item
  function spy(root) {
    var links = root.querySelectorAll(".subnav a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) { var t = document.getElementById(a.getAttribute("href").slice(1)); if (t) io.observe(t); });
  }

  /* ---------- EVENTS HUB ---------- */
  function renderHub(root) {
    var order = { live: 0, upcoming: 1, tba: 2, past: 3 };
    var list = EV.slice().sort(function (a, b) { return order[status(a).key] - order[status(b).key] || (d(a.start) || 9e15) - (d(b.start) || 9e15); });
    var grid = root.querySelector("[data-events-grid]");
    if (grid) grid.innerHTML = list.map(cardHTML).join("");
    var f = root.querySelector(".filters");
    if (f) f.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button"); if (!btn) return;
      f.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
      var k = btn.getAttribute("data-filter");
      grid.querySelectorAll(".ev-card").forEach(function (c) {
        var s = c.getAttribute("data-status");
        c.style.display = k === "all" || (k === "upcoming" && s !== "past") || k === s ? "" : "none";
      });
    });
    var pl = root.querySelector("[data-all-posts]");
    if (pl) pl.innerHTML = allPosts().map(function (x) { return postHTML(x.p, x.e, true); }).join("");
    var ms = root.querySelector("[data-milestones]");
    if (ms) ms.innerHTML = (window.MILESTONES || []).map(function (m) {
      return '<div class="item reveal' + (m.future ? " future" : "") + '">' + (m.date ? '<span class="when">' + fmt(m.date) + "</span>" : "") +
        "<h3>" + (m.link ? '<a href="' + U(m.link) + '" style="color:inherit">' + esc(m.title) + " →</a>" : esc(m.title)) + "</h3><p>" + esc(m.text) + "</p></div>";
    }).join("");
  }

  /* ---------- HOME ---------- */
  function renderHome() {
    var fe = document.querySelector("[data-featured-event]");
    var e = EV.filter(function (x) { return x.featured; })[0];
    if (fe && e) {
      var st = status(e);
      fe.innerHTML = '<div class="feature reveal"><div><span class="status ' + st.key + '">' + st.label + '</span> <span class="tag">' + esc(e.kind) + "</span>" +
        "<h2>" + esc(e.title) + '</h2><p class="muted" style="max-width:56ch">' + esc(e.summary) + "</p>" +
        '<div class="hero-actions" style="gap:.5rem;margin:.6rem 0"><span class="chip">' + I("calendar").replace("<svg", '<svg width="14" height="14"') + " <b>" + esc(e.dateLabel) + '</b></span><span class="chip">' + I("pin").replace("<svg", '<svg width="14" height="14"') + " " + esc(e.venueShort) + "</span></div>" +
        countdownHTML(e) +
        '<div class="hero-actions">' + (e.register ? '<a class="btn btn-primary" href="' + esc(e.register.url) + '" target="_blank" rel="noopener">' + esc(e.register.label) + " " + I("arrow") + "</a>" : "") +
        '<a class="btn btn-ghost" href="' + pageUrl(e) + '">Event details</a></div></div>' +
        (e.poster ? '<img class="poster" src="' + U(e.poster) + '" alt="' + esc(e.title) + ' poster" data-zoom>' : "") + "</div>";
    }
    var lp = document.querySelector("[data-latest-posts]");
    if (lp) lp.innerHTML = allPosts().slice(0, 3).map(function (x) { return postHTML(x.p, x.e, true); }).join("");
  }

  /* ---------- boot ---------- */
  var evRoot = document.querySelector("[data-event]");
  if (evRoot) renderEvent(evRoot);
  var hub = document.querySelector("[data-events-hub]");
  if (hub) renderHub(hub);
  renderHome();
  tickCountdowns();
  initAlbums();

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-copy]"); if (!b) return;
    var t = b.getAttribute("data-copy");
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = "Copied ✓"; }, function () { prompt("Copy this link:", t); });
    setTimeout(function () { b.textContent = "Copy link"; }, 2000);
  });
  // when opening a shared post link, re-jump after render
  if (location.hash) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 50); }
})();
