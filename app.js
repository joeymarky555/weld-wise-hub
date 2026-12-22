/* Weld Wise Hub: structure built from the Welder SEO Silo Report. Pages come from js/pages.js. */
(function () {
  "use strict";
  var W = window.WW, C = W.config;
  var main = document.getElementById("main-content");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var base = C.siteName;

  /* ---------- page data ---------- */
  var P = W.pages, byUrl = {}, byRoute = {};
  P.forEach(function (p) { byUrl[p.u] = p; byRoute[p.r] = p; });
  var PATH = !!C.paths;
  /* liveOnly (set by the build): only pages with real content exist. Unfinished pages are not built or linked. */
  var STRICT = !!C.liveOnly;
  function isLive(p) {
    if (STRICT) return p.st === "T" || !!(W.content || {})[p.r] || p.r === "welding-tools";
    return p.st === "P" || p.st === "X" || p.st === "T";
  }
  var live = P.filter(isLive);
  if (STRICT && byRoute["welding-tools"]) {
    byRoute["welding-tools"].h = "Welding Lens Shade Finder"; byRoute["welding-tools"].n = "Lens shade finder";
    W.meta = W.meta || {};
    if (!W.meta["welding-tools"]) W.meta["welding-tools"] = { title: "Welding Lens Shade Finder | " + C.siteName, desc: "Pick a welding process and an arc current to see the minimum and suggested lens shade from the OSHA eye protection fact sheet." };
  }
  var SPECIAL = { home: "/", sitemap: "/site-map/", "build-plan": "/build-plan/", "blog-template": "/blog-template/" };
  /* real page addresses have no trailing slash (/about, /contact). Home is just "/" */
  function tidy(u) { return u === "/" ? u : u.replace(/\/+$/, ""); }
  function pathFor(id) {
    if (SPECIAL[id]) return tidy(SPECIAL[id]);
    var al = { shade: "welding-tools", helmets: "welding-helmets", gear: "welding-equipment", guides: "welding-guides" };
    if (al[id]) id = al[id];
    var q = byRoute[id]; return q && isLive(q) ? tidy(q.u) : null;
  }
  function asset(f) { return (PATH ? "/" : "") + f; }
  var AUTH = "/author";
  function avatar(big) {
    var src = C.authorImgSm || C.authorImg;
    return src ? '<a class="av' + (big ? " av--lg" : "") + ' av--img" href="#author-abdul-hadi" tabindex="-1" aria-hidden="true"><img src="' + asset(src) + '" alt="" width="' + (big ? 64 : 42) + '" height="' + (big ? 64 : 42) + '" decoding="async"></a>'
      : '<span class="av' + (big ? " av--lg" : "") + '" aria-hidden="true">WW</span>';
  }
  function authorLink() { return C.author ? '<a href="#author-abdul-hadi" rel="author">' + esc(C.author) + "</a>" : '<span class="fill">Author name</span>'; }
  function href(p) { return PATH ? tidy(p.u) : "#" + p.r; }
  /* in path mode, every internal "#route" link becomes the page's real address */
  function fixLinks(root) {
    if (!PATH && !STRICT) return;
    $$('a[href^="#"]', root).forEach(function (a) {
      var h = a.getAttribute("href").slice(1), u = h ? pathFor(h) : null;
      if (u) { if (PATH) a.setAttribute("href", u); }
      else if (STRICT && h && !a.hasAttribute("data-to") && (byRoute[h] || { welders: 1 }[h]) && !a.classList.contains("btn")) {
        var s = document.createElement("span"); s.innerHTML = a.innerHTML; a.parentNode.replaceChild(s, a);
      }
    });
  }
  function label(p) { return p.n || p.h; }
  function link(p, txt) { return '<a href="' + href(p) + '">' + esc(txt || label(p)) + "</a>"; }
  function U(u) { return byUrl[u]; }
  function sortOrd(a, b) { return (a.ord || 999) - (b.ord || 999); }
  function kind(p) {
    if (p.st === "T") return "";
    var i = p.int || "";
    if (i.indexOf("Informational") === 0) return "Guide";
    if (i.indexOf("Commercial research") === 0) return "Cost guide";
    if (i.indexOf("Mixed") === 0) return "Buying guide and reference";
    return "Buying guide";
  }
  function isCommercial(p) { return p.st !== "T" && (p.int || "").indexOf("Informational") !== 0; }
  function children(p) {
    var k = live.filter(function (c) { return c.p === p.u && c.st !== "T"; }).sort(sortOrd);
    if (!k.length && /Sub-hub/.test(p.lv) && byUrl[p.p] && byUrl[p.p].silo !== p.silo) k = live.filter(function (c) { return c.st === "P" && c.silo === p.silo && c.u !== p.u; }).sort(sortOrd);
    return k;
  }
  function chain(p) { var out = [], x = p, n = 0; while (x && n++ < 8) { out.unshift(x); x = byUrl[x.p]; if (x && !isLive(x)) x = null; } return out; }
  function crumbs(p) {
    var c = chain(p), h = ['<a href="#home">Home</a>'];
    c.forEach(function (x, i) { h.push(i === c.length - 1 ? '<span aria-current="page">' + esc(label(x)) + "</span>" : link(x)); });
    return h.join(" / ");
  }
  var GROUP = { Basics: "Learn the basics", Technique: "Technique", Setup: "Setup and gas", Materials: "Materials", Troubleshooting: "Troubleshooting", Projects: "Projects and builds", Tables: "Projects and builds", Welders: "Choose a welder", Equipment: "Equipment", Consumables: "Consumables", Safety: "Safety gear", Brands: "Brands", Tools: "Tools" };
  function groupOf(p) { return p.st === "X" ? "By process" : (GROUP[p.silo] || p.silo); }

  /* ---------- navigation ---------- */
  var NAV = [
    { label: "Welders", hub: "/welders/", groups: [
      { h: "Choose by", urls: ["/welders/beginners/", "/welders/budget/", "/welders/portable/", "/welders/industrial/", "/welders/auto-body/", "/welders/aluminum/"] },
      { h: "Learn the specs", urls: ["/welders/cost/", "/welders/amperage/", "/welders/duty-cycle/", "/welders/inverter/", "/welders/generator-power/"] },
      { h: "By process", urls: ["/mig-welders/", "/tig-welders/", "/flux-core-welders/", "/stick-welders/", "/multi-process-welders/", "/spot-welders/", "/laser-welders/", "/engine-driven-welders/"] }] },
    { label: "Equipment", hub: "/welding-equipment/", groups: [
      { h: "Equipment", urls: ["/welding-equipment/starter-kits/", "/welding-carts/", "/welding-parts/"] },
      { h: "Accessories", hub: "/welding-accessories/", urls: ["/welding-accessories/welding-leads/", "/welding-accessories/ground-clamps/", "/welding-accessories/electrode-holders/", "/welding-accessories/extension-cords/", "/welding-accessories/gas-regulators/", "/welding-accessories/gas-cylinders/", "/welding-accessories/clamps/", "/welding-accessories/magnets/", "/welding-accessories/positioners/"] },
      { h: "Tables", hub: "/welding-tables/", urls: ["/welding-tables/portable/", "/welding-tables/fixture/"] },
      { h: "Consumables", hub: "/welding-consumables/", urls: ["/welding-wire/", "/welding-rods/", "/welding-consumables/anti-spatter/"] }] },
    { label: "Safety", hub: "/welding-safety/", groups: [
      { h: "Helmets", hub: "/welding-helmets/", urls: ["/welding-helmets/auto-darkening/", "/welding-helmets/pancake/", "/welding-helmets/hoods/", "/welding-helmets/papr/", "/welding-helmets/accessories/"] },
      { h: "Protection", urls: ["/welding-gloves/", "/welding-respirators/", "/welding-safety/clothing/", "/welding-safety/blankets/", "/welding-safety/welding-curtains/", "/welding-safety/fume-extractors/"] }] },
    { label: "Brands", hub: "/welding-brands/", groups: [
      { h: "Manufacturers", urls: ["/welding-brands/miller/", "/welding-brands/lincoln-electric/", "/welding-brands/esab/", "/welding-brands/hobart/", "/welding-brands/yeswelder/"] },
      { h: "Value and retail brands", urls: ["/welding-brands/everlast/", "/welding-brands/vevor/", "/welding-brands/harbor-freight/", "/welding-brands/eastwood/"] }] },
    { label: "Guides", hub: "/welding-guides/", groups: [
      { h: "Start here", urls: ["/welding-guides/types-of-welding/", "/welding-guides/learn-welding/", "/welding-guides/welding-vs-soldering/", "/welding-guides/tips/", "/welding-guides/positions/", "/welding-guides/joints/"] },
      { h: "Set up and fix", urls: ["/welding-guides/setup/", "/welding-guides/shielding-gas/", "/welding-guides/troubleshooting/"] },
      { h: "Materials", hub: "/welding-guides/materials/", urls: ["/welding-guides/aluminum/", "/welding-guides/stainless-steel/", "/welding-guides/mild-steel/", "/welding-guides/cast-iron/", "/welding-guides/sheet-metal/"] },
      { h: "Projects", hub: "/welding-guides/projects/", urls: ["/welding-guides/diy-welding-table/", "/welding-guides/diy-welding-cart/"] }] },
    { label: "Tools", hub: "/welding-tools/" }
  ];
  NAV.forEach(function (n) {
    n.set = {}; n.set[n.hub] = 1;
    (n.groups || []).forEach(function (g) { if (g.hub) n.set[g.hub] = 1; g.urls.forEach(function (u) { n.set[u] = 1; }); });
  });
  function topFor(p) {
    var x = p, i;
    while (x) {
      for (i = 0; i < NAV.length; i++) if (NAV[i].set[x.u]) return i;
      x = byUrl[x.p];
    }
    return -1;
  }
  function navLi(u) { var p = U(u); return p && isLive(p) ? "<li>" + link(p) + "</li>" : ""; }
  function buildNav() {
    var extra = STRICT ? ['<div class="nav-item"><a class="nav-link" data-top="90" href="' + href(U("/about/")) + '">About</a></div>', '<div class="nav-item"><a class="nav-link" data-top="91" href="' + href(U("/contact/")) + '">Contact</a></div>'] : [];
    $("#nav").innerHTML = NAV.map(function (n, i) {
      var hub = U(n.hub);
      if (STRICT) {
        var liveGroups = (n.groups || []).filter(function (g) { return g.urls.some(function (u) { var q = U(u); return q && isLive(q); }); });
        if (n.groups && !liveGroups.length) return hub && isLive(hub) ? '<div class="nav-item"><a class="nav-link" data-top="' + i + '" href="' + href(hub) + '">' + esc(n.label) + "</a></div>" : "";
        if (!n.groups && !(hub && isLive(hub))) return "";
      }
      if (!n.groups) return '<div class="nav-item"><a class="nav-link" data-top="' + i + '" href="' + href(hub) + '">' + esc(n.label) + "</a></div>";
      return '<div class="nav-item"><button type="button" class="nav-btn" data-top="' + i + '" aria-expanded="false" aria-controls="mega-' + i + '">' + esc(n.label) + '</button>' +
        '<div class="mega" id="mega-' + i + '" hidden><div class="wrap mega-in">' + (hub && isLive(hub) ? '<a class="mega-all" href="' + href(hub) + '">All ' + esc(n.label.toLowerCase()) + ' &rarr;</a>' : "") + '<div class="mega-cols">' +
        n.groups.map(function (g) {
          var hp = g.hub ? U(g.hub) : null, items = g.urls.map(navLi).join("");
          if (STRICT && !items) return "";
          return "<div><h3>" + (hp && (!STRICT || isLive(hp)) ? link(hp, g.h) : esc(g.h)) + "</h3><ul>" + items + "</ul></div>";
        }).join("") + "</div></div></div></div>";
    }).join("") + extra.join("");
  }
  var navTimer = 0;
  function closeMega(except) {
    $$(".nav-btn").forEach(function (b) {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      var m = document.getElementById(b.getAttribute("aria-controls")); if (m) m.hidden = true;
    });
  }
  function toggleMega(b, force) {
    var open = force === undefined ? b.getAttribute("aria-expanded") !== "true" : force;
    closeMega(open ? b : null);
    b.setAttribute("aria-expanded", String(open));
    var panel = document.getElementById(b.getAttribute("aria-controls")); panel.hidden = !open;
    if (open && !reduce && window.gsap) gsap.fromTo(panel.querySelectorAll(".mega-all,.mega-cols > div"), { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .38, stagger: .045, ease: "power3.out", overwrite: true, clearProps: "transform,opacity,visibility" });
  }
  function bindNav() {
    var nav = $("#nav"), fine = window.matchMedia("(hover:hover) and (pointer:fine)");
    nav.addEventListener("click", function (e) {
      var b = e.target.closest(".nav-btn"); if (!b) return;
      var hoverOpened = fine.matches && window.innerWidth > 900 && b.getAttribute("aria-expanded") === "true" && b.dataset.pin !== "1";
      $$(".nav-btn").forEach(function (x) { delete x.dataset.pin; });
      if (hoverOpened) { b.dataset.pin = "1"; clearTimeout(navTimer); return; }
      toggleMega(b);
      if (b.getAttribute("aria-expanded") === "true") b.dataset.pin = "1";
    });
    $$(".nav-item", nav).forEach(function (it) {
      var b = $(".nav-btn", it); if (!b) return;
      it.addEventListener("mouseenter", function () { if (!fine.matches || window.innerWidth <= 900) return; clearTimeout(navTimer); toggleMega(b, true); });
      it.addEventListener("mouseleave", function () { if (!fine.matches || window.innerWidth <= 900) return; navTimer = setTimeout(function () { if (b.dataset.pin !== "1") toggleMega(b, false); }, 160); });
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav-item") && !e.target.closest("#menu-btn")) closeMega(null); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var open = $('.nav-btn[aria-expanded="true"]');
      closeMega(null); $("#nav").classList.remove("open"); $("#menu-btn").setAttribute("aria-expanded", "false");
      if (open) open.focus();
    });
    $("#menu-btn").addEventListener("click", function () { var o = nav.classList.toggle("open"); this.setAttribute("aria-expanded", String(o)); });
  }
  function buildFoot() {
    function col(h, urls) { var li = urls.map(function (u) { var p = U(u); return p && (!STRICT || isLive(p)) ? "<li>" + link(p) + "</li>" : ""; }).join(""); return li ? "<div><h2>" + esc(h) + "</h2><ul>" + li + "</ul></div>" : ""; }
    function aboutCol() {
      var items = live.filter(function (p) { return p.st === "T"; }).map(function (p) { return "<li>" + link(p) + "</li>"; });
      items.push('<li><a href="#sitemap">Site map</a></li>');
      return '<div class="foot-about"><h2>About</h2><ul style="--rows:' + Math.ceil(items.length / 2) + '">' + items.join("") + "</ul></div>";
    }
    $("#foot-cols").innerHTML =
      col("Welders", ["/welders/", "/welders/beginners/", "/welders/budget/", "/welders/portable/", "/welders/industrial/", "/welding-brands/"]) +
      col("Equipment and safety", ["/welding-equipment/", "/welding-accessories/", "/welding-tables/", "/welding-consumables/", "/welding-safety/", "/welding-helmets/"]) +
      col("Learn", ["/welding-guides/", "/welding-guides/learn-welding/", "/welding-guides/types-of-welding/", "/welding-guides/shielding-gas/", "/welding-tools/"]) +
      aboutCol();
  }

  /* ---------- shared pieces ---------- */
  function pageHead(crumb, title, sub, meta) {
    return '<div class="page-head"><div class="wrap"><p class="crumb">' + crumb + "</p><h1>" + esc(title) + "</h1>" + (sub ? '<p class="sub">' + esc(sub) + "</p>" : "") + (meta ? '<p class="meta">' + meta + "</p>" : "") + '<i class="hrule" aria-hidden="true"></i></div></div>';
  }
  function disclose() {
    return '<div class="disclose"><p><b>How we earn.</b> As an Amazon Associate I earn from qualifying purchases. Some links on this site are affiliate links. <a href="#affiliate-disclosure">Read our disclosure</a>.</p></div>';
  }
  function rows(list, meta) {
    return '<div class="glist">' + list.map(function (c) {
      return '<a class="grow" href="' + href(c) + '"><div><h3>' + esc(c.h) + '</h3></div><p class="d">' + esc(meta ? meta(c) : (c.cl || "")) + '</p><span class="go">Open</span></a>';
    }).join("") + "</div>";
  }
  function directory(p, kids) {
    var groups = {}, order = [];
    kids.forEach(function (c) { var g = groupOf(c); if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(c); });
    var ix = order.indexOf("By process"); if (ix > 1) { order.splice(ix, 1); order.splice(1, 0, "By process"); }
    var multi = order.length > 1;
    var meta = function (c) { var cc = children(c).length; return (c.cl || "") + (cc ? " \u00b7 " + cc + " pages inside" : ""); };
    if (!multi) return '<h2 class="dir-h">In this section</h2>' + rows(kids, meta);
    return order.map(function (g) { return '<h2 class="dir-h">' + esc(g) + "</h2>" + rows(groups[g], meta); }).join("");
  }
  function sideNav(p) {
    var par = byUrl[p.p], list, title;
    if (p.p === "/") { list = live.filter(function (x) { return x.p === "/" && x.st === "P"; }).sort(sortOrd); title = "Sections"; }
    else { list = par && isLive(par) ? live.filter(function (x) { return x.p === p.p && x.st !== "T"; }).sort(sortOrd) : []; title = par && isLive(par) ? label(par) : ""; }
    if (!list.length) return "";
    return '<aside class="side" aria-label="In this section"><h2>' + esc(title) + "</h2>" +
      (par && isLive(par) && p.p !== "/" ? '<p class="back"><a href="' + href(par) + '">&larr; All ' + esc(label(par).toLowerCase()) + "</a></p>" : "") +
      "<ul>" + list.map(function (x) { return "<li" + (x.u === p.u ? ' class="on"' : "") + ">" + (x.u === p.u ? '<span aria-current="page">' + esc(label(x)) + "</span>" : link(x)) + "</li>"; }).join("") + "</ul></aside>";
  }
  function placeholder(p) {
    if (!C.showPlanNotes) { var bi = (W.intro || {})[p.u]; return bi ? '<div class="soon soon--intro"><p class="lede">' + esc(bi) + '</p><p class="fine">The full guide is being finished. In the meantime, explore the pages below.</p></div>' : '<div class="soon"><p>This page is being prepared.</p></div>'; }
    var sp = p.st === "X" ? "Reserved process hub. Detailed plan to follow." : (p.tm ? "Planned for " + p.tm.toLowerCase() + "." : "");
    return '<div class="soon"><h2>Content goes here</h2><p>' + esc(sp) + ' Add the article under <code>WW.content["' + esc(p.r) + '"]</code> in <code>js/content.js</code>.</p>' +
      '<h3>Coverage required by the SEO plan</h3><ul>' + (p.cov || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      '<p class="kw"><b>Primary keyword:</b> ' + esc(p.k) + (p.vol ? " (US volume " + p.vol.toLocaleString("en-US") + ")" : "") + "</p></div>";
  }
  function related(p, kids) {
    var skip = {}; skip[p.u] = 1; skip[p.p] = 1; kids.forEach(function (k) { skip[k.u] = 1; });
    var list = (p.lo || []).map(U).filter(function (x) { return x && isLive(x) && x.st !== "T" && !skip[x.u]; });
    if (!list.length) return "";
    return '<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">Related</h2><ul class="rel-list">' + list.map(function (x) { return "<li><b>" + link(x, x.h) + "</b><span class=\"fine\">" + esc(x.cl || "") + "</span></li>"; }).join("") + "</ul></section>";
  }
  /* ---------- article layout (pages with content, and the blog sample) ---------- */
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section"; }
  function article(o) {
    var box = document.createElement("div"); box.innerHTML = o.body;
    var used = {}, toc = [];
    $$("h2:not(.kt-h)", box).forEach(function (h) {
      var id = h.id || slug(h.textContent); while (used[id]) id += "-2"; used[id] = 1; h.id = id; toc.push([id, h.textContent]);
    });
    var words = (box.textContent || "").trim().split(/\s+/).length, mins = Math.max(1, Math.round(words / 220));
    var author = C.author ? esc(C.author) : '<span class="fill">Author name</span>';
    var upd = esc(o.updated || C.updated);
    var tocList = toc.length ? '<ol>' + toc.map(function (t) { return '<li><a href="' + o.self + '" data-to="' + t[0] + '">' + esc(t[1]) + "</a></li>"; }).join("") + "</ol>" : "";
    var head = '<div class="page-head art-head"><div class="wrap"><p class="crumb">' + o.crumb + '</p><p class="kicker">' + esc(o.kind) + "</p><h1>" + esc(o.title) + "</h1>" + (o.dek ? '<p class="dek">' + esc(o.dek) + "</p>" : "") +
      '<div class="byline">' + avatar(false) + '<div><b>By ' + authorLink() + '</b><span>Updated ' + upd + " &middot; " + mins + ' min read</span></div><a class="how" href="#review-methodology">How we review</a></div><i class="hrule" aria-hidden="true"></i></div></div>';
    return head + '<div class="wrap art"><div class="art-main">' + (o.commercial ? disclose() : "") +
      (toc.length ? '<details class="toc-m"><summary>On this page</summary>' + tocList + "</details>" : "") +
      '<div class="prose">' + box.innerHTML + "</div>" +
      '<aside class="authorbox">' + avatar(true) + '<div><h2>About the author</h2><p><b>' + authorLink() + '</b>, ' + esc(C.authorRole || "author") + '. ' + esc(C.authorShort || "") + '</p><p class="fine"><a href="#author-abdul-hadi">More about ' + esc(C.author || "the author") + '</a> &middot; Reviewed against our <a href="#editorial-policy">editorial policy</a>. Found a mistake? See <a href="#corrections">corrections</a>.</p></div></aside>' +
      (o.after || "") + "</div>" +
      '<aside class="art-rail" aria-label="Contents"><div class="toc"><h2>On this page</h2>' + tocList + '</div><div class="rail-note"><b>How we choose</b><p>Specs come from manufacturer pages. Links that earn a commission are marked.</p><a href="#review-methodology">Read the method</a></div></aside></div>';
  }
  function renderPage(p) {
    var kids = children(p), body = W.content[p.r];
    var extra = p.r === "welding-tools" ? toolsHTML() : "";
    if (body) {
      return article({ self: "#" + p.r, crumb: crumbs(p), kind: kind(p), title: p.h, dek: (W.meta[p.r] || {}).dek || "", updated: (W.meta[p.r] || {}).updated, body: body, commercial: isCommercial(p),
        after: extra + (kids.length ? directory(p, kids) : "") + related(p, kids) });
    }
    if (STRICT) return pageHead(crumbs(p), p.h, "A free tool from " + C.siteName + ". Pick a process and an arc current to see the minimum and suggested lens shade.", "Free tool") + '<div class="wrap pg"><div class="pg-main">' + extra + "</div></div>";
    return pageHead(crumbs(p), p.h, "", kind(p)) +
      '<div class="wrap pg"><div class="pg-main">' + (isCommercial(p) ? disclose() : "") +
      placeholder(p) + extra +
      (kids.length ? directory(p, kids) : "") + related(p, kids) + "</div>" + sideNav(p) + "</div>";
  }
  function renderSample() {
    var S = W.sample, picks = ["/welders/budget/", "/welding-helmets/", "/welding-equipment/starter-kits/"].map(U).filter(Boolean);
    var rel = '<section class="related" aria-labelledby="rel-h"><h2 id="rel-h">Keep reading</h2><ul class="rel-list">' + picks.map(function (x) { return "<li><b>" + link(x, x.h) + '</b><span class="fine">' + esc(x.cl || "") + "</span></li>"; }).join("") + "</ul></section>";
    var snip = '<section class="snips" aria-labelledby="sn-h"><h2 id="sn-h">Writing a post</h2><p>Paste these patterns into your article HTML in <code>js/content.js</code>. Everything else, including the contents rail, reading time and author box, is added for you.</p>' +
      S.snippets.map(function (s) { return "<details><summary>" + esc(s[0]) + "</summary><pre><code>" + esc(s[1]) + "</code></pre></details>"; }).join("") +
      '<p class="fine">Register it as <code>WW.content["welders-beginners"] = "&lt;p class=\'lede\'&gt;...&lt;/p&gt;";</code> using the page route. Optional: <code>WW.meta["welders-beginners"] = { title, desc, dek, updated };</code></p></section>';
    return article({ self: "#blog-template", crumb: '<a href="#home">Home</a> / <a href="#welders">Welders</a> / Blog post sample', kind: "Buying guide \u00b7 design sample", title: S.title, dek: S.dek, body: S.html, commercial: true, after: rel + snip });
  }
  function initArticle() {
    var heads = $$(".prose h2[id]"), links = $$(".toc a[data-to]");
    $$("[data-to]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); var t = document.getElementById(a.getAttribute("data-to")); if (!t) return;
        var d = a.closest("details"); if (d) d.open = false;
        t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    });
    if (!heads.length || !("IntersectionObserver" in window)) return;
    var cur = "";
    function mark(id) { if (id === cur) return; cur = id; links.forEach(function (a) { if (a.getAttribute("data-to") === id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }
    function pick() {
      var y = window.innerHeight * 0.28, best = heads[0].id;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top <= y) best = h.id; });
      mark(best);
    }
    var t = 0; var onS = function () { if (!t) t = requestAnimationFrame(function () { t = 0; pick(); }); };
    window.addEventListener("scroll", onS, { passive: true }); pick();
    unbind = function () { window.removeEventListener("scroll", onS); };
  }
  function notFound(id) { return { id: "__404", title: "Page not found | " + base, desc: "This page does not exist.", render: renderNotFound, index: false }; }
  function renderNotFound() {
    return pageHead('<a href="#home">Home</a> / Page not found', "Page not found", "The page you asked for does not exist or has moved.") +
      '<div class="wrap"><div class="about"><p>Try one of these instead:</p><ul><li><a href="#home">Home page</a></li>' + (STRICT ? '<li><a href="#welding-tools">Lens shade finder</a></li><li><a href="#about">About us</a></li><li><a href="#contact">Contact</a></li>' : '<li><a href="#welders">Welders</a></li><li><a href="#welding-equipment">Welding equipment</a></li><li><a href="#welding-safety">Welding safety</a></li>') + '<li><a href="#sitemap">Site map</a></li></ul></div></div>';
  }
  function initContact() {
    var f = $("#contact-form"); if (!f) return;
    var out = $("#cf-status"), btn = $("button[type=submit]", f);
    f.addEventListener("submit", function (e) {
      e.preventDefault(); out.className = "cf-status";
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
      if (d.website) return;               /* honeypot: bots fill this in */
      delete d.website;
      if (C.formEndpoint) {
        btn.disabled = true; out.textContent = "Sending...";
        fetch(C.formEndpoint, { method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" }, body: JSON.stringify(d) })
          .then(function (r) { if (!r.ok) throw new Error("bad"); f.reset(); out.className = "cf-status ok"; out.textContent = "Thanks. Your message has been sent."; })
          .catch(function () { out.className = "cf-status bad"; out.textContent = "The message could not be sent. Please try again in a moment."; })
          .then(function () { btn.disabled = false; });
      } else if (C.contactEmail) {
        var body = "Name: " + d.name + "\nEmail: " + d.email + "\nAbout: " + d.topic + (d.page ? "\nPage: " + d.page : "") + "\n\n" + d.message;
        window.location.href = "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(d.topic + " | " + base) + "&body=" + encodeURIComponent(body);
        out.className = "cf-status ok"; out.textContent = "Your email app should open with the message ready to send.";
      } else {
        out.className = "cf-status bad"; out.textContent = "Sorry, the form is unavailable right now. Please try again later."; if (window.console) console.warn("Contact form: set contactEmail or formEndpoint in js/config.js");
      }
    });
  }
  function renderAuthor(p) {
    var name = esc(C.author || "Abdul Hadi"), arts = Object.keys(W.content || {}).map(function (k) { return byRoute[k]; }).filter(Boolean);
    var lead = '<div class="wrap"><div class="author">' +
      '<figure class="author-ph"><img src="' + asset(C.authorImg) + '" alt="' + name + ', author of ' + esc(C.siteName) + '" width="800" height="1000" decoding="async"></figure>' +
      '<div class="author-tx">' +
      '<h2>About ' + name + '</h2>' +
      '<p>' + name + ' is the author and editor of ' + esc(C.siteName) + ', and an SEO and content writing professional with 4 years of experience in the United States domestic market. He also handles multiple projects in Canada, so he writes with an eye on how people in both countries search for, compare and buy products.</p>' +
      '<p>His work sits where search and writing meet. He plans content around the questions readers actually type into search engines, structures each page so it is easy to scan, and writes in plain language that answers the question first and explains second. On this site that means welders, welding equipment and safety gear, covered in buying guides, comparisons and how-to articles that help readers match a machine, a process and a set of gear to their own work.</p>' +
      '<p>Every page starts from manufacturer specifications and published standards such as ANSI Z49.1, and follows the site\'s <a href="#editorial-policy">editorial policy</a> and <a href="#review-methodology">review methodology</a>. Where something comes from documentation and not from hands-on use, the page says so.</p>' +
      (C.authorBio ? "<p>" + esc(C.authorBio) + "</p>" : "") +
      '<h3>Experience and focus</h3><ul class="ticks"><li>4 years of experience in the United States domestic market</li><li>Multiple projects handled in Canada</li><li>SEO: keyword research, search intent, on-page optimization, content structure and internal linking</li><li>Content writing: buying guides, comparisons, how-to articles and service pages</li><li>Subject matter here: welders, welding equipment, welding safety and beginner guides</li></ul>' +
      '<p class="author-cta"><a class="btn" href="#contact">Contact ' + name + '</a> ' + (STRICT ? '<a class="btn btn--ghost" href="#welding-tools">Try the shade finder</a>' : '<a class="btn btn--ghost" href="#welding-guides">Read the guides</a>') + '</p></div></div>' +
      (STRICT && !arts.length ? "" : '<section class="author-arts"><h2>Articles by ' + name + '</h2>' +
      (arts.length ? '<ul class="rel-list">' + arts.map(function (x) { return "<li><b>" + link(x, x.h) + '</b><span class="fine">' + esc(x.cl || "") + "</span></li>"; }).join("") + "</ul>"
        : '<p>New guides are added here as they are published. Start with these sections:</p><ul class="rel-list"><li><b><a href="#welders">Welders</a></b><span class="fine">Buying guides by process and skill level</span></li><li><b><a href="#welding-equipment">Welding equipment</a></b><span class="fine">Tables, carts, accessories, consumables</span></li><li><b><a href="#welding-safety">Welding safety</a></b><span class="fine">Helmets, gloves, clothing, fume control</span></li><li><b><a href="#welding-guides">Welding guides</a></b><span class="fine">Learn the basics</span></li></ul>') +
      '</section>') + '</div>';
    return pageHead(crumbs(p), p.h, (C.authorRole || "Author") + " at " + C.siteName + ".") + lead;
  }
  function renderTrust(p) {
    if (p.r === "author-abdul-hadi") return renderAuthor(p);
    var t = W.trust[p.r], html = typeof t.html === "function" ? t.html(C) : t.html;
    return pageHead(crumbs(p), p.h, t.lede) + '<div class="wrap"><div class="about">' +
      html + "</div></div>";
  }

  /* ---------- lens shade tool (lives on /welding-tools/) ---------- */
  function seg(name, opts, sel) {
    return '<div class="seg" role="radiogroup">' + opts.map(function (o, i) {
      var id = name + "-" + i;
      return '<input type="radio" name="' + name + '" id="' + id + '" value="' + esc(o[0]) + '"' + (o[0] === sel ? " checked" : "") + '><label for="' + id + '">' + esc(o[1]) + "</label>";
    }).join("") + "</div>";
  }
  function toolsHTML() {
    var s = W.shade, keys = Object.keys(s);
    return '<section class="tool" aria-labelledby="shade-h"><h2 id="shade-h" class="dir-h">' + (STRICT ? "Find your shade" : "Lens shade finder") + '</h2><p class="muted">' + (STRICT ? "Choose a process and an arc current below." : "Choose a process and an arc current to see the minimum and suggested lens shade.") + '</p>' +
      '<div class="shade-grid"><form id="shade-form" onsubmit="return false"><fieldset class="fgroup" style="margin-top:0"><legend>Process</legend>' + seg("sp", keys.map(function (k) { return [k, s[k].name]; }), "gmaw") + '</fieldset><fieldset class="fgroup" id="band-group"><legend>Arc current</legend><div id="band-seg"></div></fieldset>' +
      '<p class="fine" style="margin-top:18px">Source: OSHA fact sheet <a href="https://www.osha.gov/Publications/OSHAfactsheet-eyeprotection-during-welding.pdf" target="_blank" rel="noopener">Eye protection during welding</a>, reproducing ANSI Z49.1.</p></form>' +
      '<div class="shade-out" aria-live="polite"><div class="lens" aria-hidden="true"><i id="lens-dark"></i><b class="flash"></b><span>Illustration only</span></div><div class="row"><div><span class="lab">Suggested shade</span><span class="big" id="sh-sug"></span></div><div><span class="lab">Minimum shade</span><span class="big" id="sh-min"></span></div></div><p class="note" id="sh-note"></p><div class="warn"><b>How to use it.</b> Start with a shade that is too dark to see the weld zone, then step lighter until you can see the puddle comfortably. Never go below the minimum. Many auto-darkening helmets top out at shade 13, so check that yours covers the number you need.</div></div></div>' +
      '<h3 class="dir-sub">Full chart</h3><div class="tablewrap" tabindex="0" role="region" aria-label="Lens shade chart"><table class="shade-table"><thead><tr><th scope="col">Process</th><th scope="col">Arc current</th><th scope="col">Minimum</th><th scope="col">Suggested</th></tr></thead><tbody>' +
      keys.map(function (k) { return s[k].bands.map(function (b) { return "<tr><th scope=\"row\">" + esc(s[k].name) + "</th><td data-l=\"Arc current\">" + esc(b.label) + "</td><td data-l=\"Minimum\">" + b.min + "</td><td data-l=\"Suggested\">" + (b.sug || "Not published") + "</td></tr>"; }).join(""); }).join("") +
      "</tbody></table></div></section>";
  }
  function initShade() {
    var f = $("#shade-form"); if (!f) return; var s = W.shade;
    function bands() {
      var k = f.elements.sp.value;
      $("#band-seg").innerHTML = seg("sb", s[k].bands.map(function (b, i) { return [String(i), b.label]; }), "1");
      out();
    }
    var firstOut = true;
    function out() {
      var k = f.elements.sp.value, i = +f.elements.sb.value, b = s[k].bands[i], shown = b.sug || b.min;
      $("#sh-sug").textContent = b.sug || "None"; $("#sh-min").textContent = b.min;
      var tau = Math.pow(10, -3 * (shown - 1) / 7), oneIn = Math.round(1 / tau / 100) * 100;
      $("#sh-note").textContent = (b.sug ? "At shade " + shown : "At the minimum shade " + shown) + ", the lens lets through roughly 1 part in " + oneIn.toLocaleString("en-US") + " of visible light. " + (b.sug ? "" : "No suggested shade is published for this band, so start at the minimum and adjust for comfort. ");
      $("#lens-dark").style.setProperty("--dark", Math.min(.97, .5 + .47 * (shown - 5) / 9).toFixed(2));
      /* the text is already final for screen readers; the motion is only visual. The lens flashes like an auto-darkening helmet, then settles. */
      if (!firstOut && !reduce && window.gsap) {
        gsap.fromTo(["#sh-sug", "#sh-min"], { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: "power3.out", stagger: .07, overwrite: true, clearProps: "transform,opacity,visibility" });
        gsap.fromTo(".lens .flash", { opacity: .85 }, { opacity: 0, duration: .45, ease: "power2.out", overwrite: true });
        gsap.fromTo("#sh-note", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .45, delay: .12, ease: "power3.out", overwrite: true, clearProps: "transform,opacity,visibility" });
      }
      firstOut = false;
    }
    f.addEventListener("change", function (e) { if (e.target.name === "sp") bands(); else out(); });
    bands();
  }

  /* ---------- home ---------- */
  var PROCCOL = ["#E8C872", "#D39A3A", "#B2652B", "#8E3F7A", "#5B3FA0", "#2C62C9", "#7E8798", "#4A5468"];
  function panelLinks(urls) {
    var l = urls.map(U).filter(function (p) { return p && (!STRICT || isLive(p)); });
    if (!l.length) return "";
    return "<ul>" + l.map(function (p) { return "<li>" + link(p) + '<span aria-hidden="true">&rarr;</span></li>'; }).join("") + "</ul>";
  }
  var HELMET = `<svg viewBox="0 0 460 520" role="img" aria-label="A welding helmet. The lens is clear until an arc is struck, then it goes dark at once.">
<defs>
<linearGradient id="hsh" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#F6F8F9"/><stop offset=".55" stop-color="#CBD6DC"/><stop offset="1" stop-color="#8CA0AB"/></linearGradient>
<linearGradient id="hln" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F7D9"/><stop offset=".55" stop-color="#B7D2A8"/><stop offset="1" stop-color="#6F9E9A"/></linearGradient>
<radialGradient id="hpin"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="#C4DAFF"/><stop offset="1" stop-color="#3C6CFF" stop-opacity="0"/></radialGradient>
<clipPath id="hcl"><rect x="112" y="196" width="236" height="138" rx="16"/></clipPath>
</defs>
<path d="M62 220C62 110 140 40 230 40s168 70 168 180l12 160c2 60-34 94-80 98H130c-46-4-82-38-80-98z" fill="url(#hsh)" stroke="#0F1B21" stroke-width="4" stroke-linejoin="round"/>
<path d="M204 41c16-1 36-1 52 0l7 92c-20-7-46-7-66 0z" fill="#FFC400" stroke="#0F1B21" stroke-width="4" stroke-linejoin="round"/>
<rect x="92" y="176" width="276" height="176" rx="30" fill="#0A1217" stroke="#0F1B21" stroke-width="4"/>
<g clip-path="url(#hcl)">
<rect x="112" y="196" width="236" height="138" fill="url(#hln)"/>
<path d="M112 300 190 196h32l-78 138h-32z" fill="#fff" opacity=".3"/>
<path d="M236 334 290 196h14l-52 138z" fill="#fff" opacity=".18"/>
<rect class="h-dark" x="112" y="196" width="236" height="138" fill="#03070A"/>
<circle class="h-pin" cx="230" cy="296" r="40" fill="url(#hpin)"/>
<circle class="h-pin" cx="230" cy="296" r="4" fill="#fff"/>
<rect class="h-flash" x="112" y="196" width="236" height="138" fill="#fff"/>
</g>
<g fill="#0F1B21"><rect x="150" y="398" width="160" height="8" rx="4"/><rect x="166" y="418" width="128" height="8" rx="4"/><rect x="184" y="438" width="92" height="8" rx="4"/></g>
<circle cx="52" cy="272" r="17" fill="#FFC400" stroke="#0F1B21" stroke-width="4"/><circle cx="408" cy="272" r="17" fill="#FFC400" stroke="#0F1B21" stroke-width="4"/>
</svg>`;
  var JOINTS = [
    '<svg class="joint" viewBox="0 0 92 62" aria-hidden="true"><rect class="pl" x="4" y="26" width="40" height="20"/><rect class="pl" x="48" y="26" width="40" height="20"/><path class="bd" pathLength="1" d="M34 25Q46 8 58 25" stroke="#C99A2E"/></svg>',
    '<svg class="joint" viewBox="0 0 92 62" aria-hidden="true"><rect class="pl" x="4" y="14" width="54" height="16"/><rect class="pl" x="34" y="30" width="54" height="16"/><path class="bd" pathLength="1" d="M60 12Q68 12 68 22" stroke="#B2652B" transform="translate(-4 10)"/></svg>',
    '<svg class="joint" viewBox="0 0 92 62" aria-hidden="true"><rect class="pl" x="4" y="38" width="84" height="16"/><rect class="pl" x="38" y="6" width="16" height="32"/><path class="bd" pathLength="1" d="M20 36Q36 36 36 20M72 36Q56 36 56 20" stroke="#8E3F7A"/></svg>',
    '<svg class="joint" viewBox="0 0 92 62" aria-hidden="true"><rect class="pl" x="8" y="6" width="16" height="48"/><rect class="pl" x="24" y="38" width="62" height="16"/><path class="bd" pathLength="1" d="M26 22Q26 36 42 36" stroke="#2C62C9"/></svg>'
  ];
  function renderHome() {
    var proc = P.filter(function (p) { return p.st === "X"; });
    var starts = [["/welders/beginners/", "Buying your first welder", "Compare beginner-friendly processes and match a machine to your power and budget."], ["/welding-equipment/", "Gearing up the shop", "Starter kits, carts, tables, accessories and consumables."], ["/welding-safety/", "Protecting yourself", "Helmets, gloves, clothing and fume control."], ["/welding-guides/learn-welding/", "Learning to weld", "A beginner guide to the skills, the kit and the practice."]];
    if (STRICT) starts = [["/welding-tools/", "Find your lens shade", "Pick a process and an arc current to see the shade range OSHA lists."], ["/editorial-policy/", "How we choose", "How pages are planned, written and kept honest."], ["/affiliate-disclosure/", "How we earn money", "What affiliate links are, and what they never change."], ["/author/", "Who writes the guides", "Meet the author behind " + C.siteName + "."]];
    var liveStarts = starts.filter(function (s) { var q = U(s[0]); return q && (!STRICT || isLive(q)); });
    var checks = [["Match the lens to the arc", "The right lens shade depends on the process and the current. Too light and the arc can injure your eyes. Check the range before you strike.", STRICT ? ["/welding-tools/", "Open the shade finder"] : ["/welding-safety/", "Read about helmets"]],
      ["Control the fumes", "Welding makes fumes and gases. Keep your head out of the plume and use ventilation or extraction at the source, as your manual describes.", null],
      ["Cover your skin", "Arc light burns skin much like sunburn, and sparks and spatter fly. Wear dry gloves and flame-resistant clothing with no gaps at the wrists or neck.", null]];
    var terms = [["Amperage", "The welding current. Thicker metal generally needs more of it."], ["Duty cycle", "How many minutes in a ten-minute period a welder can run at a given output before it needs to cool."], ["Shielding gas", "A gas that keeps air away from the molten puddle, so the weld stays clean and strong."], ["Filler metal", "The material that melts into the joint. It comes as wire, rod or a stick electrode."], ["Input voltage", "The supply a machine runs from, such as 120 V or 240 V. It decides where you can plug in."], ["Lens shade", "How dark the helmet lens is. A higher number blocks more light."]];
    var rv = [["Process and metals", "Which processes the machine runs (MIG, TIG, stick or flux-core) and which metals and thicknesses the maker rates it for."], ["Power input", "Whether it plugs into 120V, 240V or both, and which breaker or generator the manual says it needs."], ["Output and duty cycle", "Rated amperage, read together with the duty cycle. The two only mean something as a pair, so we never quote one alone."], ["Weight and size", "Listed weight and dimensions, and whether the machine is practical to carry or really wants a cart."], ["What comes in the box", "The gun or torch, leads and clamp that ship with it, plus what you still have to buy: wire or rods, gas and protective gear."], ["Warranty and support", "Warranty terms quoted as the maker publishes them, and where to find manuals and replacement parts."]];
    var trust = [["We say when we earn money", "Links that can earn a commission are marked, and the Amazon Associate statement sits on its own page. A retailer cannot buy a recommendation.", "#affiliate-disclosure", "Read the affiliate disclosure"], ["Facts come from the source", "Manufacturer documentation, standards bodies and government safety publications come first. A figure we cannot verify is left out.", "#editorial-policy", "Read the editorial policy"], ["Evidence is labelled", "Each page says whether it rests on documentation or on hands-on use, and we never invent test results.", "#review-methodology", "Read the review methodology"], ["Mistakes get fixed in the open", "Send us an error and we check it, correct the page and change its updated date. Big changes get a short note.", "#corrections", "See how corrections work"], ["A named author stands behind it", "Abdul Hadi writes and edits the guides, and his page tells you who he is and what he does.", "#author-abdul-hadi", "Meet the author"], ["We keep your data small", "No accounts, and no advertising or analytics cookies. The contact form is the only way we collect anything from you.", "#privacy-policy", "Read the privacy policy"]];
    var made = [["Start with the source", "We work from manufacturer specifications and published standards such as ANSI Z49.1 and OSHA guidance, not from hearsay."], ["Answer first", "Each page opens with what you most need to know, then explains the detail behind it."], ["Mark every affiliate link", "Where a link can earn a commission, the page says so. It never decides what we include."], ["Fix what is wrong", "If a reader spots a mistake, we check it, correct it and note the change."]];
    var faq = [["Is Weld Wise Hub independent?", "No manufacturer or retailer pays for a place in a guide. Some links earn us a commission when you buy, they are marked, and they do not change which products we include."], ["Do you test the products yourselves?", "Our guides work from manufacturer specifications and published standards. Where we have not tested something ourselves, we say so on the page."], ["Who writes the guides?", esc(C.author) + " writes and edits every guide on the site. You can read more on the author page."], ["How do I report a mistake?", "Use the contact form and choose the correction option. Our corrections policy explains how we handle them."], ["Can you tell me which settings to use for my job?", "We cannot give individual welding or safety advice. For that, follow your equipment manual, ANSI Z49.1 and a qualified instructor."]];
    var seam = '<div class="wrap" aria-hidden="true"><div class="seam"><i></i></div></div>';
    var half = proc.map(function (p) { return "<span>" + esc(p.n.replace(/ welders$/i, "")) + "</span><i></i>"; }).join("");
    var ticker = proc.length ? '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + half + half + half + half + "</div></div>" : "";
    var vals = [["Independent", "No brand pays to be on the page. Commissions do not decide what we recommend."], ["Plain-spoken", "We answer the question first, then explain. Jargon gets translated, not repeated."], ["Safety first", "Protective gear comes before accessories, and our guidance follows ANSI Z49.1 and OSHA publications."], ["Open about sources", "We say where each fact comes from, and what we have not tested ourselves."]];
    return '<section class="hero2 on-y" aria-labelledby="h1"><div class="wrap"><div class="hero-l">' +
      '<h1 id="h1">Weld wise. Choose with confidence.</h1><p class="sub">Weld Wise Hub is an independent welding guide. We explain welders, equipment and safety gear in plain language, so you can pick the right setup for your work and use it safely.</p>' +
      '<div class="hero-cta">' + (STRICT ? '<a class="btn" href="#welding-tools">Find your lens shade</a>' : '<a class="btn" href="#welders">Find a welder</a>') + '<a class="btn btn--ghost" href="#about">Who we are</a></div>' +
      '<ul class="hero-facts"><li>Independent and reader-first</li><li>Safety before accessories</li><li>Affiliate links always marked</li></ul></div>' +
      '<div class="helm" id="helm"><div class="helm-disc"></div>' + HELMET + '<canvas class="sparks" aria-hidden="true"></canvas><button type="button" class="btn helm-btn" aria-pressed="false">Strike an arc</button></div></div></section>' +
      (liveStarts.length ? '<nav class="startbar" aria-label="Start here"><ul>' + liveStarts.map(function (s) { var p = U(s[0]); return '<li><a href="' + href(p) + '"><b>' + esc(s[1]) + "</b><span>" + esc(s[2]) + "</span></a></li>"; }).join("") + "</ul></nav>" : "") +
      '<section class="band" aria-labelledby="why-h"><div class="wrap story"><div class="story-l"><p class="kicker">Why Weld Wise Hub exists</p><h2 id="why-h">Welding advice should be easy to trust.</h2></div>' +
      '<div class="story-r"><p>Welding gear is expensive, the jargon is thick, and a wrong choice can be dangerous as well as costly. Weld Wise Hub exists to cut through that. We turn specifications, standards and manufacturer documentation into guides that say what matters, what does not, and where each product falls short.</p>' +
      '<p>Some of our links earn us a commission when you buy. We tell you where that happens, and it never decides what we recommend. <a href="#about">Read our story</a></p></div></div></section>' +
      seam +
      '<section class="band" aria-labelledby="val-h"><div class="wrap"><div class="sec-head"><h2 id="val-h">What we stand for</h2><p>Four commitments that shape every guide on the site.</p></div><div class="values">' +
      vals.map(function (v, i) { return "<div>" + JOINTS[i] + "<h3>" + v[0] + "</h3><p>" + v[1] + "</p></div>"; }).join("") + "</div></div></section>" +
      ticker +
      '<section class="band band--plate" aria-labelledby="proc-h"><div class="wrap"><div class="sec-head"><h2 id="proc-h">Start with your process</h2><p>The process decides the machine, the consumables and the helmet, so many readers begin here.</p></div><div class="prows">' +
      proc.map(function (p, i) { var on = !STRICT || isLive(p); return '<' + (on ? 'a href="' + href(p) + '"' : "div") + ' class="prow' + (on ? "" : " prow--static") + '" style="--c:' + PROCCOL[i] + '"><h3>' + esc(p.n) + "</h3><p>" + esc(p.desc) + "</p>" + "</" + (on ? "a" : "div") + ">"; }).join("") + "</div></div></section>" +
      '<section class="band" aria-labelledby="rev-h"><div class="wrap"><div class="sec-head"><h2 id="rev-h">How we test and review welders</h2><p>A welder is not a small purchase, so every review runs through the same six points. Two machines can then sit side by side without guesswork.</p></div>' +
      '<div class="sheet"><div class="sheet-bar"><b>The review checklist</b><span>Same points for every machine</span></div><ul class="sheet-grid">' +
      rv.map(function (r) { return '<li><span class="tick" aria-hidden="true"></span><div><h3>' + r[0] + "</h3><p>" + r[1] + "</p></div></li>"; }).join("") + '</ul>' +
      '<p class="sheet-foot">Before we recommend a machine, we also confirm the exact model and version on the retailer listing, that it is in stock in the United States, and that the specification we quote matches the maker\'s own documentation.</p></div>' +
      '<div class="rv-more"><div><h3>Two kinds of evidence</h3><p><b>Documentation-based</b> is the default. Facts come from manuals, specification sheets, published standards and retailer listings, and the page says so.</p><p><b>Hands-on</b> is used only where we have handled the product ourselves. The page then says so and describes what we did.</p></div>' +
      '<div><h3>What you will not find here</h3><p>No star ratings or review counts. No invented test results or usage hours. No printed prices, because they change daily and our links go to the current listing.</p><p><a class="more" href="#review-methodology">Read the full review methodology</a></p></div></div></div></section>' +
      '<section class="band band--night" aria-labelledby="tool-h"><div class="wrap lens-grid"><div class="lens-copy"><h2 id="tool-h">A free tool: set the right lens shade before you strike an arc</h2><p>Not sure which lens shade to use? Pick your process and your amperage, and the finder shows the range from the OSHA eye-protection fact sheet, which follows ANSI Z49.1.</p><a class="btn" href="#welding-tools">Open the shade finder</a></div>' +
      '<div class="lensd" role="img" aria-label="A welding lens darkening so the arc glare settles"><div class="glare"></div><div class="shade"></div><div class="scale"><span>Lighter</span><u><i></i></u><span>Darker</span></div></div></div></section>' +
      '<section class="band" aria-labelledby="chk-h"><div class="wrap"><div class="sec-head"><h2 id="chk-h">Three checks before you strike an arc</h2><p>They apply to almost every job. Your equipment manual and ANSI Z49.1 cover the rest.</p></div><div class="checks">' +
      checks.map(function (c, i) { var l = c[2] && U(c[2][0]); return '<article><span class="ck" aria-hidden="true"></span><h3>' + c[0] + "</h3><p>" + c[1] + "</p>" + (l && (!STRICT || isLive(l)) ? '<a class="more" href="' + href(l) + '">' + c[2][1] + "</a>" : "") + "</article>"; }).join("") + "</div></div></section>" +
      '<section class="band band--plate" aria-labelledby="term-h"><div class="wrap"><div class="sec-head"><h2 id="term-h">Welding terms in plain English</h2><p>The words on spec sheets and product pages, explained once and simply.</p></div><dl class="terms">' +
      terms.map(function (t) { return "<div><dt>" + t[0] + "</dt><dd>" + t[1] + "</dd></div>"; }).join("") + "</dl></div></section>" +
      '<section class="band" aria-labelledby="made-h"><div class="wrap"><div class="sec-head"><h2 id="made-h">How a guide gets made</h2><p>Four habits behind every page. The <a href="#editorial-policy">editorial policy</a> and <a href="#review-methodology">review methodology</a> set out the detail.</p></div><ol class="made">' +
      made.map(function (m) { return "<li><h3>" + m[0] + "</h3><p>" + m[1] + "</p></li>"; }).join("") + "</ol></div></section>" +
      '<section class="band band--plate" aria-labelledby="who-h"><div class="wrap meet"><figure class="meet-ph"><img src="' + asset(C.authorImg) + '" alt="' + esc(C.author) + ', author of ' + esc(C.siteName) + '" width="800" height="1000" loading="lazy" decoding="async"></figure>' +
      '<div class="meet-tx"><p class="kicker">The person behind the guides</p><h2 id="who-h">Meet ' + esc(C.author) + '</h2>' +
      '<p>' + esc(C.author) + ' is an SEO and content writing professional with 4 years of experience in the United States domestic market, and he handles multiple projects in Canada. He writes and edits the guides on Weld Wise Hub, working from manufacturer specifications and published safety standards.</p>' +
      '<p class="author-cta"><a class="btn" href="#author-abdul-hadi">About ' + esc(C.author) + '</a> <a class="btn btn--ghost" href="#about">About the site</a></p></div></div></section>' +
      '<section class="band band--night" aria-labelledby="trust-h"><div class="wrap"><div class="sec-head"><h2 id="trust-h">Why trust Weld Wise Hub</h2><p>You should not have to take our word for it. Each promise below points to the page where you can check it.</p></div><div class="trustg">' +
      trust.map(function (t) { return '<article><h3>' + t[0] + "</h3><p>" + t[1] + '</p><a class="more" href="' + t[2] + '">' + t[3] + "</a></article>"; }).join("") + "</div></div></section>" +
      '<section class="band" aria-labelledby="faq-h"><div class="wrap faqwrap"><div class="faq-l"><h2 id="faq-h">Common questions</h2><p>Short answers about how the site works. The <a href="#faq">full FAQ</a> has more, and for anything else, <a href="#contact">send us a message</a>.</p></div><div class="faq">' +
      faq.map(function (q) { return "<details><summary>" + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("") + "</div></div></section>" +
      '<section class="band band--night cta-band on-y" aria-labelledby="cta-h"><div class="wrap cta-in"><div><h2 id="cta-h">Questions, feedback or a correction?</h2><p>We read every message. If something on the site is unclear or wrong, tell us and we will look at it.</p></div><a class="btn" href="#contact">Contact Weld Wise Hub</a></div></section>';
  }

  /* ---------- sitemap and build plan ---------- */
  function tree(parentUrl, depth) {
    var kids = live.filter(function (p) { return p.p === parentUrl && p.st !== "T"; }).sort(sortOrd);
    if (!kids.length) return "";
    return "<ul>" + kids.map(function (p) { return "<li>" + link(p, p.h) + tree(p.u, depth + 1) + "</li>"; }).join("") + "</ul>";
  }
  function renderSitemap() {
    return pageHead('<a href="#home">Home</a> / Site map', "Site map", "Every page on the site, by section.") +
      '<div class="wrap"><div class="smap">' + (STRICT ? "<ul>" + live.filter(function (p) { return p.st !== "T"; }).map(function (p) { return "<li>" + link(p, p.h) + "</li>"; }).join("") + "</ul>" : tree("/", 0)) + '<h2 class="dir-h">About this site</h2><ul>' + live.filter(function (p) { return p.st === "T"; }).map(function (p) { return "<li>" + link(p, p.h) + "</li>"; }).join("") + "</ul></div></div>";
  }
  var STLAB = { P: "Planned", H: "Held", R: "Reserved to MIG", X: "Process hub", T: "Trust page" };
  function renderPlan() {
    var cnt = function (f) { return P.filter(f).length; };
    var silos = []; P.forEach(function (p) { if (silos.indexOf(p.silo) < 0) silos.push(p.silo); });
    var stat = function (n, l, s) { return "<div><b>" + n + "</b><span>" + l + "</span>" + (s ? "<small>" + s + "</small>" : "") + "</div>"; };
    return pageHead('<a href="#home">Home</a> / Build plan', "Build plan", "Working view of the Welder SEO Silo Report. Not linked from the site and marked noindex. Blog post design: see the sample at #blog-template.") +
      '<div class="wrap plan"><div class="pstats">' +
      stat(cnt(function (p) { return p.st === "P"; }), "Planned pages", "Phase 1: " + cnt(function (p) { return p.st === "P" && p.ph === 1; }) + " \u00b7 Phase 2: " + cnt(function (p) { return p.st === "P" && p.ph === 2; }) + " \u00b7 Phase 3: " + cnt(function (p) { return p.st === "P" && p.ph === 3; })) +
      stat(cnt(function (p) { return p.st === "H"; }), "Held candidates", "Wait for SERP, merchant or expert checks") +
      stat(cnt(function (p) { return p.st === "R"; }), "Reserved to MIG", "Covered by the separate MIG plan") +
      stat(live.length, "Pages built in this site", cnt(function (p) { return p.st === "X"; }) + " process hubs and " + cnt(function (p) { return p.st === "T"; }) + " trust pages included") +
      '</div><form class="filters" id="pf" onsubmit="return false"><label class="f">Search<input type="search" id="pq" placeholder="Title, URL or keyword" autocomplete="off"></label>' +
      '<label class="f">Silo<select id="ps"><option value="">All</option>' + silos.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("") + "</select></label>" +
      '<label class="f">Status<select id="pt"><option value="">All</option><option value="P">Planned</option><option value="H">Held</option><option value="R">Reserved to MIG</option><option value="X">Process hub</option><option value="T">Trust page</option></select></label>' +
      '<label class="f">Phase<select id="pp"><option value="">All</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label></form>' +
      '<p class="count" id="pcount" aria-live="polite"></p><div class="tablewrap" tabindex="0" role="region" aria-label="Page list"><table class="ptable"><thead><tr><th scope="col">ID</th><th scope="col">Page and URL</th><th scope="col">Silo</th><th scope="col">Phase</th><th scope="col">Status</th><th scope="col">Primary keyword</th><th scope="col">US vol.</th></tr></thead><tbody>' +
      P.slice().sort(function (a, b) { return (a.st === "P" ? 0 : 1) - (b.st === "P" ? 0 : 1) || (a.ord || 999) - (b.ord || 999) || a.id.localeCompare(b.id); }).map(function (p) {
        var h = isLive(p) ? link(p, p.h) : esc(p.h);
        return '<tr data-s="' + esc(p.silo) + '" data-t="' + p.st + '" data-p="' + p.ph + '" data-q="' + esc((p.h + " " + p.u + " " + p.k).toLowerCase()) + '"><td>' + p.id + "</td><td><b>" + h + '</b><br><span class="fine">' + esc(p.u) + "</span></td><td>" + esc(p.silo) + "</td><td>" + (p.ph || "-") + "</td><td>" + STLAB[p.st] + (isLive(p) && p.st !== "T" ? '<br><span class="fine">Built</span>' : "") + "</td><td>" + esc(p.k) + "</td><td>" + (p.vol ? p.vol.toLocaleString("en-US") : "-") + "</td></tr>";
      }).join("") + "</tbody></table></div></div>";
  }
  function initPlan() {
    var f = $("#pf"), rowsEl = $$("#main-content .ptable tbody tr");
    function run() {
      var q = $("#pq").value.trim().toLowerCase(), s = $("#ps").value, t = $("#pt").value, ph = $("#pp").value, n = 0;
      rowsEl.forEach(function (r) {
        var ok = (!q || r.getAttribute("data-q").indexOf(q) >= 0) && (!s || r.getAttribute("data-s") === s) && (!t || r.getAttribute("data-t") === t) && (!ph || r.getAttribute("data-p") === ph);
        r.hidden = !ok; if (ok) n++;
      });
      $("#pcount").textContent = n + " of " + rowsEl.length + " pages shown";
    }
    f.addEventListener("input", run); f.addEventListener("change", run); run();
  }

  /* ---------- routes ---------- */
  var ALIAS = { shade: "welding-tools", helmets: "welding-helmets", gear: "welding-equipment", guides: "welding-guides" };
  function getRoute(id) {
    if (ALIAS[id]) id = ALIAS[id];
    if (id === "home") return { id: id, title: base + " | Independent welding guides and gear advice", desc: "Weld Wise Hub is an independent welding guide: plain-language advice on welders, welding equipment and safety gear, written by " + (C.author || "Abdul Hadi") + ".", render: renderHome, init: heroArc, index: true };
    if (id === "sitemap") return { id: id, title: "Site map | " + base, desc: "Every page on Weld Wise Hub, by section.", render: renderSitemap, index: true };
    if ((id === "blog-template" || id === "build-plan") && C.devPages === false) return notFound(id);
    if (id === "blog-template" && W.sample) return { id: id, title: "Blog post design sample | " + base, desc: "Design sample of a finished article.", render: renderSample, init: null, index: false, art: true };
    if (id === "build-plan") return { id: id, title: "Build plan | " + base, desc: "Working view of the site structure.", render: renderPlan, init: initPlan, index: false };
    if (id === "__404" || (!byRoute[id] && id !== "home" && id !== "sitemap" && id !== "blog-template" && id !== "build-plan")) return notFound(id);
    var p = byRoute[id];
    if (p && isLive(p)) {
      var m = W.meta[id] || {}, has = !!(W.content[id] || p.st === "T" || STRICT);
      return { id: id, p: p, title: m.title || (p.h.indexOf(base) >= 0 ? p.h : p.h + " | " + base), desc: m.desc || (p.st === "T" ? (p.r === "author-abdul-hadi" ? (C.author || "Abdul Hadi") + " is an SEO and content writing professional and the author of " + base + ". Read about his work and find his articles on welders, welding equipment and safety gear." : ((W.trust[p.r] || {}).desc || p.h)) : p.h + ": an independent " + kind(p).toLowerCase() + " from " + base + "."), render: function () { return p.st === "T" ? renderTrust(p) : renderPage(p); }, init: p.r === "welding-tools" ? initShade : p.r === "contact" ? initContact : null, index: has, art: !!W.content[id] };
    }
    if (STRICT) return notFound(id);
    return { id: "home", title: base, desc: "", render: renderHome, init: heroArc, index: true };
  }

  var mm = null, stopArc = null, unbind = null;
  function setMeta(rt) {
    document.title = rt.title;
    var d = $('meta[name="description"]'); if (d) d.setAttribute("content", rt.desc);
    var r = $('meta[name="robots"]'); if (!r) { r = document.createElement("meta"); r.name = "robots"; document.head.appendChild(r); }
    r.setAttribute("content", rt.index ? "index,follow" : "noindex,follow");
    var top = rt.p ? topFor(rt.p) : -1;
    if (STRICT && rt.p) { if (rt.p.r === "about" || rt.p.r === "author-abdul-hadi") top = 90; else if (rt.p.r === "contact") top = 91; }
    $$("[data-top]").forEach(function (a) { if (+a.getAttribute("data-top") === top) a.setAttribute("data-on", ""); else a.removeAttribute("data-on"); });
    var ld = $("#ld-page"), data = null;
    if (rt.p && rt.p.st !== "T") {
      data = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home" }].concat(chain(rt.p).map(function (x, i) { return { "@type": "ListItem", position: i + 2, name: label(x) }; })) };
    }
    if (rt.p && rt.p.r === "author-abdul-hadi") {
      var site = PATH && C.siteUrl ? C.siteUrl.replace(/\/+$/, "") : (PATH ? location.origin : "");
      data = { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: C.author || "Abdul Hadi", jobTitle: C.authorRole || "Author", knowsAbout: ["SEO", "Content writing", "Welding equipment"], url: site + AUTH, image: site + "/" + C.authorImg, worksFor: { "@type": "Organization", name: base } } };
    }
    ld.textContent = data ? JSON.stringify(data) : "";
    if (PATH) {
      var url = (C.siteUrl ? C.siteUrl.replace(/\/+$/, "") : location.origin) + (rt.id === "__404" ? location.pathname : pathFor(rt.id) || location.pathname);
      [["link", "rel", "canonical", "href", url], ["meta", "property", "og:title", "content", rt.title], ["meta", "property", "og:description", "content", rt.desc], ["meta", "property", "og:url", "content", url], ["meta", "property", "og:type", "content", "website"], ["meta", "property", "og:site_name", "content", base], ["meta", "name", "twitter:card", "content", "summary"]].forEach(function (m) {
        var el = $(m[0] + "[" + m[1] + '="' + m[2] + '"]'); if (!el) { el = document.createElement(m[0]); el.setAttribute(m[1], m[2]); document.head.appendChild(el); }
        el.setAttribute(m[3], m[4]);
      });
    }
  }

  function currentId() {
    if (!PATH) return (location.hash || "#home").slice(1) || "home";
    var path = location.pathname.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/?$/, "/");
    if (path === "/") return "home";
    for (var k in SPECIAL) if (SPECIAL[k] === path) return k;
    var p = byUrl[path]; return p && isLive(p) ? p.r : "__404";
  }
  var first = true;
  function route() {
    var id = currentId();
    var rt = getRoute(id);
    if (stopArc) { stopArc(); stopArc = null; }
    if (unbind) { unbind(); unbind = null; }
    main.innerHTML = rt.render();
    fixLinks(main);
    setMeta(rt);
    closeMega(null); $("#nav").classList.remove("open"); $("#menu-btn").setAttribute("aria-expanded", "false");
    if (rt.init) rt.init();
    if (rt.art) initArticle();
    window.scrollTo(0, 0);
    if (!first) main.focus({ preventScroll: true });
    first = false;
    motion();
    progress();
  }
  if (!PATH) window.addEventListener("hashchange", route);

  buildNav(); bindNav(); buildFoot(); fixLinks(document.querySelector("header")); fixLinks(document.querySelector("footer"));

  /* ---------- bead progress line ---------- */
  var beadEl = $("#bead"), ticking = false;
  function progress() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight, p = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
    beadEl.style.transform = "translate3d(" + (-100 + p * 100) + "%,0,0)";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(progress); } }, { passive: true });
  window.addEventListener("resize", progress);

  /* ---------- motion ---------- */
  function splitWords(el) {
    if (!el || el.dataset.split) return;
    var t = el.textContent.trim(); el.setAttribute("aria-label", t);
    el.innerHTML = t.split(/\s+/).map(function (w) { return '<span class="w" aria-hidden="true"><span class="wi">' + esc(w) + "</span></span>"; }).join(" ");
    el.dataset.split = "1";
  }
  var REVEAL = ".grow,.values > div,.checks article,.terms > div,.made li,.sheet-grid li,.trustg article,.rv-more > div,.silo,.method > div,.rel-list li,.pick,.callout,.keytake,.fig,.pull,.steps li,.faq details,.authorbox,.tablewrap,.smap > ul > li,.snips details,.lens-copy,.about > *";
  function motion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (mm) mm.revert();
    mm = gsap.matchMedia();
    mm.add({ ok: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 801px)" }, function (ctx) {
      if (!ctx.conditions.ok) return;
      var wide = ctx.conditions.wide;

      /* 1. headline words rise out of a mask; the helmet drops in and the page settles around it */
      var h1 = $(".hero2 h1, .page-head h1"); splitWords(h1);
      var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (h1) tl.from($$(".wi", h1), { yPercent: 118, duration: .95, ease: "power4.out", stagger: .06 }, 0);
      tl.from(".crumb,.kicker,.page-head .sub,.page-head .dek,.page-head .meta,.byline,.hero2 .sub,.hero-cta,.hero-facts", { y: 16, autoAlpha: 0, duration: .65, stagger: .07, clearProps: "all" }, .18);
      if ($(".hrule")) tl.fromTo(".hrule", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.inOut", transformOrigin: "0 50%" }, .25);
      if ($(".helm")) {
        tl.from(".helm-disc", { scale: .6, autoAlpha: 0, duration: .9, ease: "power4.out", transformOrigin: "50% 60%" }, .1);
        tl.from(".helm svg", { y: -70, autoAlpha: 0, duration: .9, ease: "back.out(1.25)" }, .3);
        tl.from(".helm-btn", { y: 14, autoAlpha: 0, duration: .5, clearProps: "opacity,visibility,y" }, .95);
      }
      if ($(".startbar li")) tl.from(".startbar li", { y: 18, autoAlpha: 0, duration: .55, stagger: .07, clearProps: "all" }, .7);

      /* 2. content below the fold arrives in small batches */
      var targets = $$(REVEAL);
      if (targets.length) {
        gsap.set(targets, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(targets, {
          start: "top 91%", once: true, interval: .08, batchMax: 6,
          onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: .75, ease: "power3.out", stagger: .07, overwrite: true, clearProps: "transform,opacity,visibility" }); }
        });
      }

      /* 3. home: weld seams are laid as you scroll, joint icons are drawn, the helmet drifts away with the hero */
      $$(".seam").forEach(function (s) {
        gsap.fromTo($("i", s), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: s, start: "top 92%", end: "top 55%", scrub: .5 } });
      });
      $$(".joint .bd").forEach(function (p) {
        gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 90%", once: true } });
      });
      if ($(".hero2") && wide) {
        gsap.to(".helm", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero2", start: "top top", end: "bottom top", scrub: .6 } });
        $$(".prow").forEach(function (r, i) {
          gsap.fromTo(r, { "--b": 0 }, { "--b": 1, ease: "none", scrollTrigger: { trigger: r, start: "top 90%", end: "top 62%", scrub: .4 } });
        });
      }

      /* 4. lens scene: the lens darkens and the arc glare settles as you scroll through it */
      var lens = $(".lensd");
      if (lens) {
        var st = { trigger: lens, start: "top 88%", end: "bottom 30%", scrub: .5 };
        gsap.fromTo(".lensd .shade", { opacity: .02 }, { opacity: .95, ease: "none", scrollTrigger: st });
        gsap.fromTo(".lensd .glare", { scale: 2.3, opacity: 1 }, { scale: .75, opacity: .85, ease: "none", scrollTrigger: st });
        gsap.fromTo(".lensd .scale i", { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "0 50%", scrollTrigger: st });
      }

      /* 5. footer weld line is laid as the footer arrives */
      gsap.fromTo(".foot", { "--s": 0 }, { "--s": 1, ease: "none", scrollTrigger: { trigger: ".foot", start: "top 100%", end: "top 55%", scrub: .5 } });

      /* 6. headings in articles: a heat bead draws under each h2 */
      $$(".prose h2").forEach(function (h) {
        gsap.fromTo(h, { "--u": 0 }, { "--u": 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
      });

      /* 7. section headings: each word rises out of a mask as the heading arrives */
      $$(".sec-head h2,.story-l h2,.meet-tx h2,.faq-l h2,.lens-copy h2,.cta-in h2").forEach(function (h) {
        if (h.children.length) return;
        splitWords(h);
        var wi = $$(".wi", h);
        gsap.set(wi, { yPercent: 112 });
        ScrollTrigger.create({ trigger: h, start: "top 90%", once: true, onEnter: function () { gsap.to(wi, { yPercent: 0, duration: .85, ease: "power4.out", stagger: .045, clearProps: "transform" }); } });
      });

      /* 8. the process ticker keeps moving, speeds up as you scroll and turns around when you scroll back */
      var track = $(".ticker-track");
      if (track) {
        var run = gsap.to(track, { xPercent: -50, ease: "none", duration: 46, repeat: -1 });
        run.pause();
        ScrollTrigger.create({
          trigger: ".ticker", start: "top bottom", end: "bottom top",
          onToggle: function (self) { if (self.isActive) run.resume(); else run.pause(); },
          onUpdate: function (self) {
            var d = self.direction, boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 7);
            gsap.to(run, { timeScale: d * boost, duration: .25, overwrite: true, onComplete: function () { gsap.to(run, { timeScale: d, duration: 1.2, overwrite: true }); } });
          }
        });
      }

      /* 9. photos are uncovered with a wipe; the step numbers are stamped; the checklist ticks pop; a line joins the steps */
      $$(".meet-ph,.author-ph").forEach(function (f) {
        gsap.fromTo(f, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.15, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: f, start: "top 85%", once: true } });
      });
      $$(".made li").forEach(function (li, i) {
        gsap.set(li, { "--so": 0 });
        ScrollTrigger.create({ trigger: li, start: "top 92%", once: true, onEnter: function () { gsap.fromTo(li, { "--so": 0, "--st": 1.7, "--sr": -9 }, { "--so": 1, "--st": 1, "--sr": 0, duration: .55, delay: .08 + i * .07, ease: "power4.out" }); } });
      });
      if ($(".made") && wide) gsap.fromTo(".made", { "--ln": 0 }, { "--ln": 1, ease: "none", scrollTrigger: { trigger: ".made", start: "top 82%", end: "bottom 62%", scrub: .5 } });
      var ticks = $$(".sheet .tick");
      if (ticks.length) {
        gsap.set(ticks, { scale: 0 });
        ScrollTrigger.batch(ticks, { start: "top 92%", once: true, interval: .08, batchMax: 6, onEnter: function (els) { gsap.to(els, { scale: 1, duration: .5, delay: .12, ease: "back.out(2.2)", stagger: .09, overwrite: true, clearProps: "transform" }); } });
      }

      /* 10. the shade chart: each row is marked with a flash of heat as it arrives (no movement, so the scrolling table never grows a scrollbar) */
      var rows = $$(".shade-table tbody tr");
      if (rows.length) {
        gsap.set(rows, { autoAlpha: 0 });
        ScrollTrigger.batch(rows, { start: "top 94%", once: true, interval: .06, batchMax: 6, onEnter: function (els) { gsap.fromTo(els, { autoAlpha: 0, backgroundColor: "rgba(255,196,0,.6)" }, { autoAlpha: 1, backgroundColor: "rgba(255,196,0,0)", duration: .8, ease: "power2.out", stagger: .06, overwrite: true, clearProps: "backgroundColor,opacity,visibility" }); } });
      }

      /* 11. on dark bands a warm arc light follows the pointer (mouse and trackpad only) */
      var offs = [];
      if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
        $$(".band--night:not(.cta-band),.startbar").forEach(function (b) {
          var raf = 0, px = 0, py = 0;
          function mv(e) { var r = b.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; if (!raf) raf = requestAnimationFrame(function () { raf = 0; b.style.setProperty("--mx", px + "px"); b.style.setProperty("--my", py + "px"); }); }
          b.addEventListener("pointermove", mv, { passive: true });
          offs.push(function () { b.removeEventListener("pointermove", mv); cancelAnimationFrame(raf); });
        });
      }
      return function () { offs.forEach(function (f) { f(); }); };
    });
    ScrollTrigger.refresh();
  }

  /* ---------- hero: auto-darkening helmet. The lens snaps dark when an arc is struck, sparks fly. ---------- */
  function heroArc() {
    var box = $("#helm"); if (!box) return;
    var cv = $("canvas.sparks", box), btn = $(".helm-btn", box), ctx = cv.getContext("2d");
    var on = false, userSet = false, timer = 0, raf = 0, running = false, last = 0, w = 0, h = 0, sparks = [], vis = true;
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (var i = 0; i < sparks.length; i++) {
        var s = sparks[i], k = Math.max(0, s.life / s.max);
        ctx.lineWidth = 1 + k * 1.6;
        ctx.strokeStyle = "rgba(255," + (190 + k * 60 | 0) + "," + (90 + k * 120 | 0) + "," + (.25 + k * .75) + ")";
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * .03, s.y - s.vy * .03); ctx.stroke();
      }
    }
    function tick(t) {
      var dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
      if (on) for (var n = 0; n < 3; n++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 150 + Math.random() * 330; sparks.push({ x: w * .5 + (Math.random() - .5) * 14, y: h * .9, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 + Math.random() * .4, max: 1 }); }
      for (var i = sparks.length - 1; i >= 0; i--) { var s = sparks[i]; s.life -= dt; s.vy += 620 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.life <= 0 || s.y > h) sparks.splice(i, 1); }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
      draw();
      if (running && (on || sparks.length)) raf = requestAnimationFrame(tick); else running = false;
    }
    function kick() { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(tick); }
    function setArc(v) {
      on = v; box.classList.toggle("on", v);
      if (btn) { btn.setAttribute("aria-pressed", v ? "true" : "false"); btn.textContent = v ? "Lift the arc" : "Strike an arc"; }
      if (v) kick();
    }
    function loop() {
      if (userSet || reduce || !vis || document.hidden) { timer = setTimeout(loop, 1200); return; }
      setArc(true);
      timer = setTimeout(function () { if (userSet) return; setArc(false); timer = setTimeout(loop, 2800); }, 2000);
    }
    if (btn) btn.addEventListener("click", function () { userSet = true; clearTimeout(timer); setArc(!on); });
    size();
    if (!reduce) timer = setTimeout(loop, 1500);
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }) : null;
    if (io) io.observe(box);
    var onResize = function () { size(); };
    window.addEventListener("resize", onResize);
    /* the helmet leans slightly toward the pointer */
    var move = null, fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (!reduce && fine && window.gsap) {
      var svg = $("svg", box), qx = gsap.quickTo(svg, "x", { duration: .8, ease: "power3.out" }), qr = gsap.quickTo(svg, "rotation", { duration: .8, ease: "power3.out" });
      move = function (e) { var r = box.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth; qx(dx * 36); qr(dx * 6); };
      window.addEventListener("pointermove", move, { passive: true });
    }
    stopArc = function () { clearTimeout(timer); running = false; cancelAnimationFrame(raf); if (io) io.disconnect(); window.removeEventListener("resize", onResize); if (move) window.removeEventListener("pointermove", move); };
  }

  route();
  var ft = $("footer.foot"); if (ft) ft.hidden = false;
})();
