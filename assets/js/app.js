/* Renders the portfolio from window.SITE (assets/js/data.js).
   Routes: "#/work/<slug>" shows a case study; anything else shows the home page
   and scrolls to the section named by the hash. */
(function () {
  "use strict";

  var S = window.SITE;
  var P = S.profile;
  var app = document.getElementById("app");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOME_TITLE = "Mahesh Chandra Kotapati — AI, Analytics & Business Operations";

  var PHOTOS = {
    about: "Two people reviewing notes on paper beside open laptops",
    "ai-business-automation": "Close-up of a circuit board",
    "executive-bi-platform": "Laptop showing an analytics dashboard",
    "product-analytics-experimentation": "Sticky notes mapping problems and experiments on a wall",
    "vendor-operations-analytics": "A warehouse aisle lined with stocked shelves",
    "operational-reporting-mis": "An engineer working on a laptop in an industrial lab",
    "agricultural-supply-chain-research": "A golden crop field at sunrise",
    "europe-in-motion": "An airliner on final approach over a runway with the Alps behind",
    "india-flight-fares": "Indian flight fare insights from two Tableau dashboards"
  };

  var PHOTO_STATS = {
    "europe-in-motion": [["17.63M", "flights, 2025"], ["18.39M", "en-route delay minutes"], ["220 Mt", "flight CO₂"], ["3.10%", "extra distance flown"]],
    "india-flight-fares": [["2.3×", "fare, 1–3 days out vs 15–21"], ["+11%", "Fri–Sun vs Tue–Thu"], ["₹3.9K", "midnight departures"], ["6–7×", "Business vs Economy"]]
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function img(name, alt, extra) {
    return '<img src="assets/img/photo-' + name + '.jpg" alt="' + esc(alt) + '" loading="lazy" decoding="async"' + (extra || "") + ">";
  }
  var ICON = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-3.93v-11Z"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>'
  };
  function resumeBtn(cls, label) {
    return '<a class="btn ' + cls + '" href="' + esc(P.resume) + '" download>' + ICON.download + "<span>" + (label || "Résumé (PDF)") + "</span></a>";
  }
  function chips(list, dark) {
    return '<ul class="chips">' + list.map(function (t) {
      return '<li class="chip' + (dark ? " chip-dark" : "") + '">' + esc(t) + "</li>";
    }).join("") + "</ul>";
  }
  function outcomes(list) {
    return '<dl class="outcomes">' + list.map(function (o) {
      return '<div class="outcome"><dt>' + esc(o.value) + "</dt><dd>" + esc(o.label) + "</dd></div>";
    }).join("") + "</dl>";
  }
  function projectTop(p) {
    return '<div class="project-top"><span class="flight" aria-label="Project ' + esc(p.index) + '">' + esc(p.index) + '</span><span class="org">' +
      esc(p.org) + "</span><span>" + esc(p.period) + "</span></div>";
  }

  /* ---------- diagrams (SVG, drawn in the site palette) ---------- */
  var C = { navy: "#13232f", ink: "#17222c", slate: "#5b6874", rule: "#cdd3d6", paper: "#f9faf7", chalk: "#edefea", amber: "#f2b134", amberInk: "#8a5a00", tint: "#e3e7e4" };

  function svgOpen(w, h, label) {
    return '<svg class="dg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(label) + '">';
  }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 15) + '"' +
      (o.anchor ? ' text-anchor="' + o.anchor + '"' : "") +
      ' fill="' + (o.fill || C.ink) + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") +
      (o.mono ? ' font-family="IBM Plex Mono, monospace"' : "") + ">" + esc(s) + "</text>";
  }
  function box(x, y, w, h, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 8 : o.rx) + '" fill="' + (o.fill || C.paper) +
      '" stroke="' + (o.stroke || C.ink) + '" stroke-width="' + (o.sw || 1.5) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : "") + "/>";
  }

  function dgWorkflow() {
    var s = svgOpen(860, 460, "Workflow: Zoho Books and internal portals feed Python and Zapier automation, then Power BI, producing daily reports");
    s += '<defs><marker id="ah" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="' + C.amberInk + '"/></marker></defs>';
    ["Sources", "Automation", "Processing", "Reporting"].forEach(function (l, i) {
      s += txt([20, 245, 460, 675][i], 30, l, { size: 14, fill: C.slate, weight: 600 });
    });
    s += '<line x1="20" y1="44" x2="840" y2="44" stroke="' + C.rule + '"/>';
    s += box(20, 92, 160, 82) + txt(36, 126, "Zoho Books", { weight: 650, size: 17 }) + txt(36, 150, "Finance data", { fill: C.slate, size: 14 });
    s += box(20, 212, 160, 82) + txt(36, 246, "Internal portals", { weight: 650, size: 17 }) + txt(36, 270, "Operational data", { fill: C.slate, size: 14 });
    s += box(245, 152, 150, 92, { fill: C.navy, stroke: C.navy }) + txt(262, 190, "Python + Zapier", { weight: 650, size: 17, fill: C.chalk }) + txt(262, 214, "Connect, prepare", { fill: "#9db8cc", size: 14 });
    s += box(460, 152, 150, 92, { fill: C.navy, stroke: C.navy }) + txt(477, 190, "Power BI", { weight: 650, size: 17, fill: C.chalk }) + txt(477, 214, "Model, visualise", { fill: "#9db8cc", size: 14 });
    ["Sales", "Revenue", "Profit", "Employees"].forEach(function (l, i) {
      var y = 70 + i * 62;
      s += box(675, y, 165, 46, { fill: C.tint, stroke: C.tint }) + txt(690, y + 29, l, { weight: 600, size: 16 }) + txt(826, y + 29, "Daily", { anchor: "end", size: 13, fill: C.amberInk, weight: 600 });
    });
    var line = function (d) { return '<path d="' + d + '" fill="none" stroke="' + C.amberInk + '" stroke-width="2" marker-end="url(#ah)"/>'; };
    s += line("M180 133 C 215 133, 215 192, 241 192") + line("M180 253 C 215 253, 215 206, 241 206") + line("M395 198 L 456 198");
    [0, 1, 2, 3].forEach(function (i) { s += line("M610 198 C 642 198, 642 " + (93 + i * 62) + ", 671 " + (93 + i * 62)); });
    s += box(20, 340, 820, 92, { fill: "none", stroke: C.rule, dash: "6 6", sw: 1.5 });
    s += txt(40, 375, "Also built with Claude", { weight: 650, size: 16 });
    s += txt(40, 405, "Internal credit-report portal, a website, and SOPs for team execution", { fill: C.slate, size: 15 });
    return s + "</svg>";
  }

  function dgOperations() {
    var steps = ["Vendor onboarding", "Dispatch & routes", "Quality checks", "Delivery", "SLA monitoring"];
    var s = svgOpen(860, 400, "Illustrative operations flow from vendor onboarding to SLA monitoring");
    s += txt(30, 36, "Illustrative vendor and delivery chain", { size: 14, fill: C.slate, weight: 600 });
    s += '<line x1="70" y1="130" x2="790" y2="130" stroke="' + C.ink + '" stroke-width="2"/>';
    steps.forEach(function (l, i) {
      var x = 70 + i * 180, last = i === 4;
      s += '<circle cx="' + x + '" cy="130" r="22" fill="' + (last ? C.amber : C.paper) + '" stroke="' + (last ? C.amber : C.ink) + '" stroke-width="2"/>';
      s += txt(x, 136, String(i + 1), { anchor: "middle", size: 15, mono: true, fill: C.ink });
      s += txt(x, 186, l, { anchor: "middle", size: 15, weight: 600 });
    });
    var notes = [["SQL + Tableau", "Root-cause analysis of failures", "and SLA breaches"], ["SAP ERP", "Inventory reconciliation and", "dispatch coordination"], ["Cohort analysis", "Retention signals → interventions", "(+12% retention)"]];
    notes.forEach(function (n, i) {
      var x = 30 + i * 275;
      s += '<line x1="' + x + '" y1="250" x2="' + x + '" y2="340" stroke="' + C.amberInk + '" stroke-width="3"/>';
      s += txt(x + 16, 272, n[0], { weight: 650, size: 16 }) + txt(x + 16, 300, n[1], { fill: C.slate, size: 14.5 }) + txt(x + 16, 322, n[2], { fill: C.slate, size: 14.5 });
    });
    return s + "</svg>";
  }

  function dgBeforeAfter() {
    var s = svgOpen(860, 420, "Before and after: manual reporting versus structured SQL reporting, an 80% reduction in manual reporting");
    s += '<line x1="430" y1="24" x2="430" y2="396" stroke="' + C.rule + '" stroke-dasharray="5 5"/>';
    s += txt(30, 40, "Before: manual", { size: 15, weight: 650, fill: C.slate });
    s += txt(460, 40, "After: SQL KPI reporting", { size: 15, weight: 650, fill: C.amberInk });
    ["Inventory", "Warehouse", "Dispatch", "Production"].forEach(function (l, i) {
      var y = 66 + i * 72, dx = i % 2 ? 26 : 0;
      s += box(30 + dx, y, 300, 52, { fill: C.paper, stroke: C.slate, dash: "4 4", rx: 4 });
      s += txt(48 + dx, y + 32, l + " sheet", { size: 16 });
      s += txt(316 + dx, y + 32, "copy, paste, repeat", { anchor: "end", size: 12.5, fill: C.slate });
    });
    s += box(460, 66, 370, 150, { fill: C.navy, stroke: C.navy });
    s += txt(480, 98, "SQL KPI reporting architecture", { size: 14, fill: "#9db8cc", weight: 600 });
    ["Inventory", "Warehouse", "Dispatch", "Production"].forEach(function (l, i) {
      var x = 480 + i * 85;
      s += box(x, 124, 76, 64, { fill: C.chalk, stroke: C.chalk, rx: 6 }) + txt(x + 38, 161, l, { anchor: "middle", size: 12.5, weight: 600 });
    });
    s += '<text x="460" y="318" font-size="88" font-weight="780" fill="' + C.ink + '" letter-spacing="-3">−80%</text>';
    s += txt(462, 350, "manual reporting, per the résumé", { size: 15, fill: C.slate });
    s += txt(462, 386, "★ Best Data-Driven Strategy award", { size: 15, weight: 650, fill: C.amberInk });
    return s + "</svg>";
  }

  function dgResearch() {
    var s = svgOpen(860, 440, "Illustrative matrix of 90 country-commodity pairs");
    s += txt(30, 36, "Illustrative matrix: 9 × 10 = 90 pairs, not real results", { size: 14, fill: C.slate, weight: 600 });
    var g = '<g transform="translate(30 60)">';
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 10; c++) {
        var v = (Math.sin(r * 1.7 + c * 0.9) + Math.cos(r * 0.6 - c * 1.3) + 2) / 4;
        g += '<rect x="' + c * 40 + '" y="' + r * 36 + '" width="36" height="32" rx="3" fill="' + C.navy + '" opacity="' + (0.08 + v * 0.85).toFixed(2) + '"/>';
      }
    }
    g += txt(0, 352, "Commodities →", { size: 13, fill: C.slate }) + "</g>";
    s += g;
    s += '<g transform="translate(490 72)">' + txt(0, 0, "Methodology", { size: 16, weight: 650, fill: C.amberInk });
    ["Define a vulnerability index", "Apply across 90 country-commodity pairs", "Publish data and code on Zenodo"].forEach(function (l, i) {
      var y = 40 + i * 74;
      s += '<circle cx="15" cy="' + (y + 10) + '" r="15" fill="' + C.navy + '"/>' + txt(15, y + 15, String(i + 1), { anchor: "middle", size: 14, mono: true, fill: C.amber });
      s += txt(44, y + 16, l, { size: 16 });
      s += '<line x1="0" y1="' + (y + 46) + '" x2="340" y2="' + (y + 46) + '" stroke="' + C.rule + '"/>';
    });
    s += txt(0, 278, "DOI 10.5281/zenodo.22867344", { size: 13.5, mono: true, fill: C.slate }) + "</g>";
    return s + "</svg>";
  }

  function dgDashboard() {
    var kpis = [["Metric A", "72", "+8%"], ["Metric B", "1.4k", "+3%"], ["Metric C", "38%", "−2%"], ["Metric D", "9.1", "+0.4"]];
    var actual = [42, 46, 45, 53, 58, 57, 66, 72], plan = [40, 44, 48, 51, 55, 59, 63, 67];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
    var seg = [["A", 64], ["B", 48], ["C", 71], ["D", 39], ["E", 55]];
    var s = svgOpen(860, 470, "Illustrative executive dashboard with synthetic data: KPI blocks, a trend chart and a segment bar chart");
    s += box(0.75, 0.75, 858.5, 468.5, { fill: C.paper, stroke: C.rule, rx: 10 });
    s += txt(24, 36, "Executive KPI, page 1 of 7", { size: 14, weight: 650, fill: C.ink });
    s += txt(836, 36, "Synthetic sample data", { size: 13, anchor: "end", fill: C.amberInk, weight: 600 });
    s += '<line x1="24" y1="52" x2="836" y2="52" stroke="' + C.rule + '"/>';
    kpis.forEach(function (k, i) {
      var x = 24 + i * 206;
      s += box(x, 68, 194, 96, { fill: "#fff", stroke: C.rule, rx: 8 });
      s += txt(x + 16, 94, k[0], { size: 13, fill: C.slate }) + '<text x="' + (x + 16) + '" y="140" font-size="34" font-weight="750" fill="' + C.ink + '">' + esc(k[1]) + "</text>";
      s += txt(x + 178, 140, k[2], { size: 14, anchor: "end", weight: 650, fill: k[2].charAt(0) === "−" ? "#a3412a" : "#2f6b3c" });
    });
    // trend
    var X0 = 40, W = 470, Y0 = 430, H = 190, min = 35, max = 75;
    s += txt(24, 206, "Actual vs plan", { size: 13, weight: 650, fill: C.slate });
    function pt(v, i) { return [X0 + i * (W / 7), Y0 - (v - min) / (max - min) * H]; }
    for (var gI = 0; gI < 4; gI++) { var gy = Y0 - gI * H / 3; s += '<line x1="' + X0 + '" y1="' + gy + '" x2="' + (X0 + W) + '" y2="' + gy + '" stroke="' + C.rule + '" stroke-width="1"/>'; }
    var pa = actual.map(pt), pp = plan.map(pt);
    s += '<path d="M' + pa.map(function (p) { return p.join(" "); }).join(" L") + " L" + (X0 + W) + " " + Y0 + " L" + X0 + " " + Y0 + ' z" fill="' + C.amber + '" opacity=".14"/>';
    s += '<polyline points="' + pp.map(function (p) { return p.join(","); }).join(" ") + '" fill="none" stroke="' + C.slate + '" stroke-width="2" stroke-dasharray="5 5"/>';
    s += '<polyline points="' + pa.map(function (p) { return p.join(","); }).join(" ") + '" fill="none" stroke="' + C.navy + '" stroke-width="3"/>';
    months.forEach(function (m, i) { s += txt(X0 + i * (W / 7), Y0 + 22, m, { size: 12, anchor: "middle", fill: C.slate }); });
    s += '<line x1="330" y1="200" x2="352" y2="200" stroke="' + C.navy + '" stroke-width="3"/>' + txt(358, 205, "Actual", { size: 12.5, fill: C.slate });
    s += '<line x1="418" y1="200" x2="440" y2="200" stroke="' + C.slate + '" stroke-width="2" stroke-dasharray="5 5"/>' + txt(446, 205, "Plan", { size: 12.5, fill: C.slate });
    // segments
    s += txt(560, 206, "By segment", { size: 13, weight: 650, fill: C.slate });
    seg.forEach(function (sg, i) {
      var y = 232 + i * 40, w = sg[1] / 80 * 220;
      s += txt(560, y + 19, sg[0], { size: 13, mono: true, fill: C.slate });
      s += '<rect x="586" y="' + y + '" width="230" height="26" rx="4" fill="' + C.tint + '"/>';
      s += '<rect x="586" y="' + y + '" width="' + w.toFixed(1) + '" height="26" rx="4" fill="' + C.navy + '"/>';
      s += txt(594 + w, y + 18, String(sg[1]), { size: 12.5, fill: C.ink, weight: 600 });
    });
    return s + "</svg>";
  }

  function dgExperiments() {
    var data = [["Fulfilment efficiency", 22], ["Utilisation", 18], ["Variable costs", -15], ["Process drop-offs", -15]];
    var s = svgOpen(860, 560, "Bar chart of documented outcomes: fulfilment efficiency plus 22 percent, utilisation plus 18, variable costs minus 15, process drop-offs minus 15. Below it, an illustrative funnel shape that is not project data.");
    s += txt(0, 22, "Documented outcomes, % change", { size: 15, weight: 650, fill: C.ink });
    var zero = 400, unit = 13; // px per percentage point
    s += '<line x1="' + zero + '" y1="42" x2="' + zero + '" y2="282" stroke="' + C.ink + '" stroke-width="1.5"/>';
    data.forEach(function (d, i) {
      var y = 52 + i * 58, w = Math.abs(d[1]) * unit, x = d[1] > 0 ? zero : zero - w;
      s += txt(0, y + 28, d[0], { size: 15.5, weight: 600 });
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="4" fill="' + (d[1] > 0 ? C.navy : C.amberInk) + '"/>';
      var label = (d[1] > 0 ? "+" : "−") + Math.abs(d[1]) + "%";
      s += d[1] > 0 ? txt(x + w + 10, y + 28, label, { size: 16, weight: 700 }) : txt(x - 10, y + 28, label, { size: 16, weight: 700, anchor: "end" });
    });
    s += '<line x1="0" y1="316" x2="860" y2="316" stroke="' + C.rule + '"/>';
    s += txt(0, 352, "Illustrative funnel shape, not project data", { size: 15, weight: 650, fill: C.slate });
    [100, 72, 51, 38].forEach(function (v, i) {
      var y = 372 + i * 38;
      s += txt(0, y + 22, "Stage " + (i + 1), { size: 14, fill: C.slate });
      s += '<rect x="90" y="' + y + '" width="' + (v / 100 * 700) + '" height="28" rx="4" fill="' + C.navy + '" opacity="' + (0.25 + v / 100 * 0.6).toFixed(2) + '"/>';
    });
    return s + "</svg>";
  }

  var DIAGRAMS = {
    workflow: dgWorkflow, operations: dgOperations, beforeafter: dgBeforeAfter,
    research: dgResearch, dashboard: dgDashboard, experiments: dgExperiments
  };

  /* ---------- home ---------- */
  function boardHTML() {
    var width = S.results.reduce(function (m, r) { return Math.max(m, Array.from(r[0]).length); }, 0);
    var rows = S.results.map(function (r) {
      var chars = Array.from(r[0]);
      while (chars.length < width) chars.unshift(" ");
      var flaps = chars.map(function (ch) {
        return '<span class="flap' + (ch === " " ? " blank" : "") + '" data-final="' + esc(ch) + '">' + (ch === " " ? "&nbsp;" : esc(ch)) + "</span>";
      }).join("");
      return '<li class="board-row"><span class="flaps" aria-hidden="true">' + flaps + '</span><span class="board-label"><span class="visually-hidden">' +
        esc(r[0]) + " </span>" + esc(r[1]) + "</span></li>";
    }).join("");
    return '<div class="board" id="board"><div class="board-head"><h2>Selected results</h2><span>From the work below</span></div>' +
      '<ul class="board-rows">' + rows + "</ul></div>";
  }

  var boardPlayed = false;
  function playBoard() {
    if (boardPlayed || reduceMotion) return;
    boardPlayed = true;
    var GLYPHS = "0123456789+−%≈₹×.CKMr";
    var cells = Array.prototype.slice.call(document.querySelectorAll("#board .flap"));
    var perRow = cells.length / S.results.length;
    var jobs = cells.map(function (el, i) {
      var final = el.getAttribute("data-final");
      var row = Math.floor(i / perRow), col = i % perRow;
      return { el: el, final: final, left: final === " " ? 0 : 6 + row * 2 + col * 1 + Math.floor(Math.random() * 4) };
    });
    jobs.forEach(function (j) { if (j.left) { j.el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; } });
    var timer = setInterval(function () {
      var busy = false;
      jobs.forEach(function (j) {
        if (!j.left) return;
        busy = true;
        j.left -= 1;
        j.el.textContent = j.left ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : j.final;
        j.el.classList.remove("tick"); void j.el.offsetWidth; j.el.classList.add("tick");
      });
      if (!busy) clearInterval(timer);
    }, 70);
  }

  function heroHTML() {
    return '<section class="hero" id="top"><div class="wrap hero-grid"><div>' +
      '<p class="hero-name">' + esc(P.name) + "</p>" +
      "<h1>Systems to solve real business problems.</h1>" +
      '<p class="hero-lede">I combine AI, analytics, and business operations to turn complex problems into practical systems, actionable insights, and measurable improvements.</p>' +
      '<div class="hero-ctas"><a class="btn btn-amber" href="#work">Explore my work</a><a class="btn btn-ghost-dark" href="#contact">Get in touch</a>' + resumeBtn("btn-ghost-dark") + "</div>" +
      '<div class="hero-meta"><span><span class="status-dot" aria-hidden="true"></span><strong>' + esc(P.role) + "</strong> at " + esc(P.company) + "</span><span>15-day notice period</span></div>" +
      "</div>" + boardHTML() + "</div></section>";
  }

  function introHTML() {
    return '<section class="intro" id="intro" aria-labelledby="intro-h"><div class="wrap intro-grid"><div>' +
      '<h2 id="intro-h">Not in the mood to read? Watch this.</h2>' +
      "<p>Who I am, what I’ve delivered, the projects below and where I want to work next — in half a minute.</p>" +
      '<div class="intro-tags">' + chips(["AI", "Analytics", "GTM"], true) + "</div></div>" +
      '<video controls playsinline preload="metadata" poster="poster.jpg" aria-label="Animated 30-second intro to Mahesh Chandra Kotapati"><source src="intro.mp4" type="video/mp4"></video>' +
      "</div></section>";
  }

  function projectHTML(p) {
    var stats = PHOTO_STATS[p.slug];
    var media = '<div class="project-media"><a href="#/work/' + p.slug + '" tabindex="-1" aria-hidden="true">' +
      img(p.slug, PHOTOS[p.slug] || "", p.slug === "india-flight-fares" ? ' style="object-position:top"' : "") + "</a>" +
      (stats ? '<dl class="stats">' + stats.map(function (st) { return "<div><dt>" + esc(st[0]) + "</dt><dd>" + esc(st[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
      "</div>";
    var pub = p.kind === "research"
      ? '<div class="pub"><strong>Publication: ' + esc(S.publication.title) + "</strong><p>" + esc(S.publication.note) + "</p></div>"
      : "";
    var extra = p.kind === "research"
      ? '<a class="textlink" href="' + esc(S.zenodo) + '" target="_blank" rel="noopener noreferrer">Zenodo record</a>'
      : "";
    return '<article class="project" id="work-' + p.index + '">' + media + "<div>" + projectTop(p) +
      '<h4><a href="#/work/' + p.slug + '">' + esc(p.title) + "</a></h4>" +
      '<p class="project-summary">' + esc(p.summary) + "</p>" + outcomes(p.outcomes) + pub + chips(p.tools) +
      '<div class="project-actions"><a class="btn btn-navy" href="#/work/' + p.slug + '">Read the case study</a>' + extra + "</div>" +
      "</div></article>";
  }

  function workHTML() {
    var main = S.projects.filter(function (p) { return !p.personal; });
    var own = S.projects.filter(function (p) { return p.personal; });
    return '<section class="section section-paper" id="work" aria-labelledby="work-h"><div class="wrap">' +
      '<div class="section-head"><h2 id="work-h">Proof, not promises.</h2><p>Eight projects. Each one opens into a case study: the problem, the constraints, what I did and what changed.</p></div>' +
      '<div class="work-group"><div class="work-group-head"><h3>Work and research</h3><span>' + main.length + " projects</span></div>" + main.map(projectHTML).join("") + "</div>" +
      '<div class="work-group"><div class="work-group-head"><h3>Personal projects</h3><span>' + own.length + " projects</span></div>" + own.map(projectHTML).join("") + "</div>" +
      "</div></section>";
  }

  function aboutHTML() {
    return '<section class="section about" id="about" aria-labelledby="about-h"><div class="wrap about-grid">' +
      '<div class="about-media">' + img("about", PHOTOS.about) + "</div><div>" +
      '<h2 id="about-h">I work where data meets execution.</h2><div class="about-copy">' +
      "<p>My work spans analytics, business operations, and practical AI implementation.</p>" +
      "<p>I enjoy understanding how a business works, identifying friction, and building systems that make decisions and execution more effective.</p>" +
      "<p>Today I work directly with the founder, coordinating Sales, Operations, Finance, HR and Customer teams. I use Claude and ChatGPT daily to build and improve workflows — including an internal portal and a website built with Claude.</p>" +
      "<p>Before that: business intelligence and operational analytics at KCP, Shadowfax and Saint Louis University, where I completed my MS in Analytics.</p></div>" +
      chips(["MS Analytics, Saint Louis University", "BI & operational analytics", "AI-assisted workflows", "Cross-functional leadership"]) +
      '<div class="currently"><span class="status-dot" aria-hidden="true"></span><div><small>Currently</small><b>' + esc(P.role) + "</b><span>" + esc(P.company) + ", B2B credit intelligence</span></div></div>" +
      "</div></div></section>";
  }

  function capsHTML() {
    return '<section class="section section-paper" id="capabilities" aria-labelledby="caps-h"><div class="wrap">' +
      '<div class="section-head"><h2 id="caps-h">How I create value.</h2><p>Each capability is shown against the problem it solves, not as a skill bar.</p></div>' +
      '<ul class="caps">' + S.capabilities.map(function (c) {
        return '<li class="cap"><h3>' + esc(c.solves) + '</h3><span class="group">' + esc(c.group) + "</span>" + chips(c.tools) + "</li>";
      }).join("") + "</ul></div></section>";
  }

  function experienceHTML() {
    return '<section class="section" id="experience" aria-labelledby="exp-h"><div class="wrap">' +
      '<div class="section-head"><h2 id="exp-h">Five environments, one thread.</h2></div>' +
      '<ol class="timeline">' + S.experience.map(function (e) {
        return '<li class="job"><div class="job-when">' + esc(e.when) + "</div><div><h3>" + esc(e.role) + '</h3><p class="org">' + esc(e.org) + "</p><ul>" +
          e.points.map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul></div></li>";
      }).join("") + "</ol>" +
      '<div class="edu" aria-label="Education">' + S.education.map(function (ed) {
        return '<div class="edu-item"><h4>' + esc(ed.degree) + "</h4><p>" + esc(ed.school) + ", " + esc(ed.when) + (ed.note ? ". " + esc(ed.note) : "") + "</p></div>";
      }).join("") + "</div></div></section>";
  }

  function contactHTML() {
    return '<section class="contact" id="contact" aria-labelledby="contact-h"><div class="wrap">' +
      '<h2 id="contact-h">Have a problem worth solving?</h2>' +
      '<p class="contact-lede">I\'m interested in conversations around analytics, intelligent automation, business operations, and building better systems.</p>' +
      '<div class="contact-links"><a class="btn btn-amber" href="mailto:' + esc(P.email) + '">' + ICON.mail + "<span>" + esc(P.email) + "</span></a>" +
      '<a class="btn btn-ghost-dark" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + "<span>LinkedIn</span></a>" +
      resumeBtn("btn-ghost-dark", "Résumé") + "</div>" +
      '<footer class="footer"><span>© 2026 ' + esc(P.name) + '</span><a href="#top">Back to top</a></footer>' +
      "</div></section>";
  }

  function renderHome() {
    document.title = HOME_TITLE;
    app.innerHTML = heroHTML() + introHTML() + workHTML() + aboutHTML() + capsHTML() + experienceHTML() + contactHTML();
    playBoard();
  }

  /* ---------- case study ---------- */
  function renderCase(slug) {
    var i = -1;
    S.projects.forEach(function (p, k) { if (p.slug === slug) i = k; });
    if (i < 0) {
      document.title = "Case study — Mahesh Chandra Kotapati";
      app.innerHTML = '<section class="case-hero"><div class="wrap"><a class="back" href="#work">' + ICON.back + "<span>Back to work</span></a><h1>Case study not found.</h1></div></section>" + contactHTML();
      return;
    }
    var p = S.projects[i], c = p.case, next = S.projects[(i + 1) % S.projects.length];
    document.title = p.title + " — Mahesh Chandra Kotapati";

    var secs = [];
    function sec(id, title, body, wide) { secs.push({ id: id, title: title, html: '<section class="case-sec' + (wide ? " case-wide" : "") + '" id="' + id + '" aria-labelledby="' + id + '-h"><h2 id="' + id + '-h">' + title + "</h2>" + body + "</section>" }); }
    function ul(list) { return "<ul>" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    function ol(list) { return "<ol>" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>"; }

    sec("context", "Context", "<p>" + esc(c.context) + "</p>");
    sec("problem", "Business problem", "<p>" + esc(c.problem) + "</p>");
    sec("constraints", "Constraints", ul(c.constraints));
    sec("approach", "Approach", ol(c.approach));
    sec("implementation", "Tools & implementation", "<p>" + esc(c.implementation) + "</p>" + chips(p.tools));
    if (DIAGRAMS[p.kind]) {
      var extraNote = p.kind === "experiments" ? "<p style=\"margin-top:16px\">SQL funnel, cohort and segmentation analysis was used to locate where drop-offs occurred.</p>" : "";
      var cap = p.kind === "dashboard" ? "Illustrative dashboard · synthetic data · real company figures are confidential" : c.visualNote;
      sec("visual", "Visual explanation", '<figure class="figure"><div class="figure-scroll">' + DIAGRAMS[p.kind]() + "</div><figcaption>" + esc(cap) + "</figcaption></figure>" + extraNote, true);
    }
    if (p.gallery) {
      sec("figures", "Figures", "<p>" + esc(c.visualNote) + "</p>" + '<div class="gallery">' + p.gallery.map(function (g) {
        return '<figure><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy" decoding="async"><figcaption><b>Fig. ' + esc(g.fig) + "</b>" + esc(g.caption) + "</figcaption></figure>";
      }).join("") + "</div>", true);
    }
    var resultsExtra = p.kind === "research"
      ? '<p style="margin-top:20px">' + esc(S.publication.title) + ": " + esc(S.publication.note) + ' <a class="textlink" href="' + esc(S.zenodo) + '" target="_blank" rel="noopener noreferrer">Zenodo record</a></p>'
      : "";
    sec("results", "Results", ul(c.results) + resultsExtra);
    sec("implications", "Business implications", "<p>" + esc(c.implications) + "</p>");
    sec("lessons", "Lessons learned", ul(c.lessons));

    app.innerHTML =
      '<section class="case-hero"><div class="wrap"><a class="back" href="#work">' + ICON.back + "<span>All work</span></a>" +
      projectTop(p) + "<h1>" + esc(p.title) + '</h1><p class="project-summary">' + esc(p.summary) + "</p>" + outcomes(p.outcomes) +
      "</div></section>" +
      '<div class="wrap"><div class="case-banner">' + img(p.slug, PHOTOS[p.slug] || "", p.slug === "india-flight-fares" ? ' style="object-position:top"' : "") + "</div>" +
      '<div class="case-body"><nav aria-label="On this page"><ul class="case-toc">' + secs.map(function (s) { return '<li><a href="#' + s.id + '" data-local>' + s.title + "</a></li>"; }).join("") + "</ul></nav>" +
      "<div>" + secs.map(function (s) { return s.html; }).join("") +
      '<a class="next-case" href="#/work/' + next.slug + '"><span><small>Next case study</small><strong>' + esc(next.title) + "</strong></span>" + ICON.next + "</a>" +
      "</div></div></div>" + contactHTML();
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  var current = null;
  function route() {
    var h = location.hash || "";
    var m = h.match(/^#\/work\/([\w-]+)/);
    if (m) {
      current = "case:" + m[1];
      renderCase(m[1]);
      return;
    }
    if (current !== "home") {
      current = "home";
      renderHome();
    }
    var id = h.replace(/^#\/?/, "");
    if (id) {
      var el = document.getElementById(id);
      if (el) requestAnimationFrame(function () { el.scrollIntoView(); });
    } else {
      window.scrollTo(0, 0);
    }
  }

  // In-page links on a case study (the table of contents) scroll without changing route.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-local]");
    if (!a) return;
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
  });

  // Mobile menu
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", route);
  route();
})();
