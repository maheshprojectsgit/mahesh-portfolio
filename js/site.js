{
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Before / after stage ---------- */
  // One authored moment on load: the divider sweeps from "before" to its rest position,
  // then a single data packet runs the pipeline. Any input cancels it.
  const stage = $('#stage');
  const range = $('#stage-range');
  const after = $('.after', stage);
  const handle = $('.handle', stage);
  const disc = $('.handle span', stage);
  const tagB = $('.before .tag', stage);
  const tagA = $('.after .tag', stage);
  const gain = $('.gain', stage);
  const packet = $('.packet', stage);
  const toggle = [...document.querySelectorAll('.ba-toggle button')];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const phone = () => innerWidth <= 720;
  const rest = () => (phone() ? 0 : innerWidth > 980 ? 50 : 40);
  let W = stage.clientWidth || 1;
  let pos = 50;

  // Writes go straight to clip-path and transform: no inherited variable, no layout.
  const setPos = (p) => {
    pos = p;
    const shown = clamp(p, 0, 100);
    const x = (p / 100) * W;
    after.style.clipPath = `inset(0 0 0 ${shown}%)`;
    handle.style.transform = `translate3d(${x}px,0,0)`;
    disc.style.translate = `calc(-50% + ${clamp(x, 29, W - 29) - x}px) -50%`;
    tagB.style.opacity = clamp((p - 8) / 10, 0, 1);
    tagA.style.opacity = clamp((92 - p) / 10, 0, 1);
    gain.style.opacity = clamp((70 - p) / 20, 0, 1);
    // On phones the toggle is the control; the handle fades out when it rests at an edge.
    handle.style.opacity = phone() ? clamp(Math.min(shown, 100 - shown) / 6, 0, 1) : 1;
    const r = Math.round(shown);
    range.value = r;
    range.setAttribute('aria-valuetext', r < 50 ? 'Mostly after: the automated pipeline' : r > 50 ? 'Mostly before: manual spreadsheets' : 'Half before, half after');
    stage.dataset.pos = Math.round(p * 10) / 10;
    toggle.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.to === '100' ? shown >= 50 : shown < 50)));
  };
  new ResizeObserver(() => { W = stage.clientWidth || 1; setPos(pos); }).observe(stage);

  // Motion primitives
  let anim = 0;
  const stop = () => { cancelAnimationFrame(anim); anim = 0; };
  const easeIO = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2); // ≈ cubic-bezier(.77,0,.175,1)
  const easeOut = (t) => 1 - (1 - t) ** 5; // ≈ cubic-bezier(.23,1,.32,1)
  const tween = (to, dur, ease, done) => {
    stop();
    const from = pos, t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      setPos(from + (to - from) * ease(t));
      if (t < 1) anim = requestAnimationFrame(step); else { anim = 0; if (done) done(); }
    };
    anim = requestAnimationFrame(step);
  };
  // Release is physics: a spring seeded with the hand's velocity (%/s). Slightly underdamped.
  const spring = (to, v0, done) => {
    stop();
    let x = pos, v = v0, last = performance.now();
    const k = 320, c = 32;
    const step = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000); last = now;
      for (let i = 0; i < 4; i++) { const h = dt / 4; v += (-k * (x - to) - c * v) * h; x += v * h; }
      if (Math.abs(x - to) < 0.05 && Math.abs(v) < 0.5) { setPos(to); anim = 0; if (done) done(); }
      else { setPos(x); anim = requestAnimationFrame(step); }
    };
    anim = requestAnimationFrame(step);
  };

  // The data packet: sources → Python + Zapier → Power BI → outputs, then the outputs light up.
  let lastPulse = -1e9;
  const pulse = () => {
    const outs = [...after.querySelectorAll('.out')].filter((o) => o.offsetWidth);
    const flash = () => outs.forEach((o, i) => {
      setTimeout(() => o.classList.add('hit'), i * 40);
      setTimeout(() => o.classList.remove('hit'), i * 40 + (reduce ? 1000 : 480));
    });
    if (pos > 60) return;
    const now = performance.now();
    if (now - lastPulse < 4000) return;
    lastPulse = now;
    if (reduce || !packet.animate) { flash(); return; }
    const base = after.getBoundingClientRect();
    const pts = [...after.querySelectorAll('.flow > .col')]
      .filter((el) => el.offsetWidth)
      .map((el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - base.left, r.top + r.height / 2 - base.top]; });
    if (pts.length < 2) { flash(); return; }
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = seg.reduce((a, b) => a + b, 0);
    let run = 0;
    const frames = pts.map((p, i) => {
      if (i) run += seg[i - 1];
      return { transform: `translate(${p[0]}px,${p[1]}px)`, offset: run / total };
    });
    frames[0].opacity = 0; frames[frames.length - 1].opacity = 0;
    if (frames.length > 2) frames[1].opacity = 1;
    packet.animate(frames, { duration: 900, easing: 'cubic-bezier(.45,0,.55,1)' }).onfinish = flash;
  };
  const afterSettle = (to) => { if (to <= 40) pulse(); };
  const settle = (to, v) => {
    if (reduce) { stop(); setPos(to); afterSettle(to); }
    else spring(to, v, () => afterSettle(to));
  };
  const snap = (t, dir) => {
    if (phone()) return dir ? (dir > 0 ? 100 : 0) : t >= 50 ? 100 : 0;
    for (const s of [0, 50, 100]) if (Math.abs(t - s) < 5) return s;
    return t;
  };

  // Intro
  let intro = !reduce;
  let introTimer = 0;
  const cancelIntro = () => { if (!intro) return; intro = false; clearTimeout(introTimer); stop(); };
  if (reduce) setPos(rest());
  else {
    setPos(100);
    const go = () => { if (intro) tween(rest(), 1100, easeIO, () => { intro = false; pulse(); }); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { introTimer = setTimeout(go, phone() ? 900 : 600); });
  }

  // Drag: 1:1 while held, rubber-band past the ends, momentum + spring on release.
  let drag = null;
  const pct = (e) => ((e.clientX - stage.getBoundingClientRect().left) / W) * 100;
  const band = (p) => (p < 0 ? p * 0.2 : p > 100 ? 100 + (p - 100) * 0.2 : p);
  stage.addEventListener('pointerdown', (e) => {
    if (drag || e.button !== 0) return;
    cancelIntro();
    const p = pct(e);
    drag = { id: e.pointerId, x0: e.clientX, moved: false, tap: p, samples: [[performance.now(), e.clientX]] };
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('dragging');
    if (Math.abs(p - pos) > 4 && !reduce) tween(p, 200, easeOut); else { stop(); setPos(p); }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x0) < 4) return;
    drag.moved = true;
    stop();
    setPos(band(pct(e)));
    const now = performance.now();
    drag.samples.push([now, e.clientX]);
    while (drag.samples.length > 2 && now - drag.samples[0][0] > 80) drag.samples.shift();
  });
  const release = (e, cancelled) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    stage.classList.remove('dragging');
    if (stage.hasPointerCapture(d.id)) stage.releasePointerCapture(d.id);
    if (cancelled) { settle(clamp(pos, 0, 100), 0); return; }
    if (!d.moved) { const to = snap(clamp(d.tap, 0, 100), 0); reduce ? settle(to, 0) : tween(to, 260, easeOut, () => afterSettle(to)); return; }
    const s = d.samples, [t0, x0] = s[0], [t1, x1] = s[s.length - 1];
    // A hand that stopped before letting go has no velocity, whatever came earlier.
    const vpx = t1 > t0 && performance.now() - t1 < 80 ? (x1 - x0) / (t1 - t0) : 0; // px per ms
    const v = (vpx / W) * 100; // % per ms
    const flick = Math.abs(vpx) > 0.11;
    const target = snap(clamp(flick ? pos + v * 120 : pos, 0, 100), flick ? Math.sign(v) : 0);
    settle(target, v * 1000);
  };
  stage.addEventListener('pointerup', (e) => release(e, false));
  stage.addEventListener('pointercancel', (e) => release(e, true));
  stage.addEventListener('lostpointercapture', (e) => release(e, true));

  // Keyboard: instant, never animated. Arrows 2%, Shift+Arrows 10%, Home/End.
  range.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 2;
    const moves = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step };
    let to;
    if (e.key in moves) to = clamp(pos + moves[e.key], 0, 100);
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = 100;
    else return;
    e.preventDefault(); cancelIntro(); stop(); setPos(to);
  });
  range.addEventListener('input', () => { cancelIntro(); stop(); setPos(+range.value); });

  // Phone: Before / After toggle
  toggle.forEach((b) => b.addEventListener('click', () => {
    cancelIntro();
    const to = +b.dataset.to;
    if (reduce) { setPos(to); afterSettle(to); } else tween(to, 420, easeIO, () => afterSettle(to));
  }));

  /* ---------- What changed: index bars (before = 100) ---------- */
  const changes = [
    { what: 'Manual reporting', where: 'KCP Industries', d: -80, label: '−80%' },
    { what: 'Time spent building visuals', where: 'Recordent', d: -50, label: '≈ −50%' },
    { what: 'Daily reporting time', where: 'Recordent', d: -20, label: '≈ −20%' },
    { what: 'Variable costs', where: 'Saint Louis University', d: -15, label: '−15%' },
    { what: 'Process drop-offs', where: 'Saint Louis University', d: -15, label: '−15%' },
    { what: 'Vendor spend', where: 'Recordent', d: -13, label: '≈ −13%' },
    { what: 'Partner retention', where: 'Shadowfax Technologies', d: 12, label: '+12%' },
    { what: 'Utilisation', where: 'Saint Louis University', d: 18, label: '+18%' },
    { what: 'Fulfilment efficiency', where: 'Saint Louis University', d: 22, label: '+22%' },
  ];
  $('#bars').innerHTML = changes.map((c) => `
    <li class="bar-row">
      <span class="what">${esc(c.what)}<small>${esc(c.where)}</small></span>
      <span class="track" role="img" aria-label="${esc(c.what)}: from 100 to ${100 + c.d}">
        <span class="was"></span><span class="now" style="--v:${100 + c.d}"></span>
      </span>
      <span class="delta">${esc(c.label)}</span>
    </li>`).join('') + `<li class="bars-key" aria-hidden="true"><span><i class="k-was"></i>Before (100)</span><span><i class="k-now"></i>After</span></li>`;

  /* ---------- Case visuals ---------- */
  const cell = (t, s = '', cls = '') => `<div${cls ? ` class="${cls}"` : ''}>${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</div>`;
  const fig = (inner, cap) => `<figure class="visual">${inner}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  const gallery = (items, id) => `
    <figure class="visual">
      <div class="gallery" id="g-${id}" tabindex="0" aria-label="Charts, scroll sideways">
        ${items.map((g) => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}
      </div>
      ${items.length > 1 ? `<div class="gal-nav"><button type="button" data-g="${id}" data-dir="-1" aria-label="Previous chart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" data-g="${id}" data-dir="1" aria-label="Next chart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div>` : ''}
    </figure>`;

  const visuals = {
    workflow: () => fig(`<div class="d-flow">
        <div class="d-stack">${cell('Zoho Books', 'Finance data')}${cell('Internal portals', 'Operational data')}</div>
        ${cell('Python + Zapier', 'Connect and prepare', 'hot')}
        ${cell('Power BI', 'Model and visualise')}
        <div class="d-stack">${cell('Sales, revenue', 'Refreshed daily')}${cell('Profit, employees', 'Refreshed daily')}</div>
      </div>`, 'The reporting pipeline: source systems feed Power BI automatically instead of by copy-paste.'),
    dashboard: () => fig(`<div class="d-merge">
        <div class="d-stack">${cell('CRM')}${cell('ERP')}${cell('Finance data')}</div>
        <span class="d-arrow"></span>
        ${cell('One data model', 'Three systems reconciled', 'hot')}
        <span class="d-arrow"></span>
        <div class="d-stack">${cell('KPI platform', 'Built for CEO decisions')}${cell('Benchmarking dashboard', 'Seven pages')}</div>
      </div>`, 'Company figures are confidential, so this shows the structure, not the numbers.'),
    experiments: (p) => fig(`<div class="d-div">${p.outcomes.map((o) => {
        const n = parseFloat(o.value.replace('−', '-'));
        const w = Math.abs(n) / 30 * 50;
        return `<div class="r"><span>${esc(o.label[0].toUpperCase() + o.label.slice(1))}</span><span class="ax"><span class="${n >= 0 ? 'up' : 'down'}" style="width:${w}%"></span><b style="${n >= 0 ? `left:calc(50% + ${w}% + 8px)` : `right:calc(50% + ${w}% + 8px)`}">${esc(o.value)}</b></span></div>`;
      }).join('')}</div>`, 'Documented outcomes, as % change. Costs and drop-offs went down, which is the goal.'),
    operations: () => fig(`<div class="d-steps">${['Vendor onboarding', 'Dispatch and routes', 'Quality checks', 'Delivery', 'SLA monitoring'].map((s) => `<div>${s}</div>`).join('')}</div>`,
      'The vendor and delivery chain I analysed with SQL and Tableau to find where fulfilment failed and SLAs broke.'),
    beforeafter: () => fig(`<div class="d-ba">
        <div><h5>Before: by hand</h5>${['Inventory sheet', 'Warehouse sheet', 'Dispatch sheet', 'Production sheet'].map((s) => `<div class="m">${s}<small>copy, paste, repeat</small></div>`).join('')}</div>
        <div><h5>After: SQL KPI reporting</h5><div class="auto"><p>One reporting architecture</p>${['Inventory', 'Warehouse', 'Dispatch', 'Production'].map((s) => `<div>${s}</div>`).join('')}</div></div>
      </div>`, 'Manual reporting fell by 80% and fed executive month-end planning. The work won a Best Data-Driven Strategy award.'),
    research: () => {
      const v = (r, c) => ((r * 37 + c * 61 + r * c * 13) % 100) / 100;
      let cells = '';
      for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) cells += `<i style="opacity:${(0.08 + v(r, c) * 0.92).toFixed(2)}"></i>`;
      return fig(`<div class="d-matrix" role="img" aria-label="Grid of 90 country and commodity pairs">${cells}</div>`,
        'A 9 × 10 grid stands for the 90 country–commodity pairs. Shading is illustrative; the Zenodo record has the real results.');
    },
    aviation: (p) => gallery(p.gallery, p.slug),
    fares: (p) => gallery(p.gallery, p.slug),
  };

  const list = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const fullCase = (k) => {
    const parts = [
      ['Context', k.context && `<p>${esc(k.context)}</p>`],
      ['The problem', k.problem && `<p>${esc(k.problem)}</p>`],
      ['Constraints', k.constraints && list(k.constraints)],
      ['What I did', k.approach && list(k.approach)],
      ['How it works', k.implementation && `<p>${esc(k.implementation)}</p>`],
      ['Results', k.results && list(k.results)],
      ['What it means', k.implications && `<p>${esc(k.implications)}</p>`],
      ['Lessons', k.lessons && list(k.lessons)],
    ].filter(([, v]) => v);
    return `<details class="full"><summary><span class="ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>Read the full case study</summary><div class="full-body">${parts.map(([h, v]) => `<section><h4>${h}</h4>${v}</section>`).join('')}</div></details>`;
  };

  const year = (p) => (p.period.match(/\d{4}/g) || []).slice(-1)[0] || '';
  $('#cases').innerHTML = C.projects.map((p, i) => `
    <div class="case">
      <button class="pick" type="button" id="pick-${p.slug}" aria-expanded="${i === 0}" aria-controls="panel-${p.slug}">
        <span class="t">${esc(p.title)}</span><span class="o">${esc(p.org)}</span><span class="y">${esc(year(p))}</span>
      </button>
      <article class="panel${i === 0 ? ' open' : ''}" id="panel-${p.slug}" aria-labelledby="pick-${p.slug}">
        <h3>${esc(p.title)}</h3>
        <p class="meta">${p.personal ? `${esc(p.period)}<span class="personal">Personal project</span>` : `${esc(p.org)}, ${esc(p.period)}`}</p>
        <p class="summary">${esc(p.summary)}</p>
        ${p.kind === 'experiments' ? '' : `<ul class="outcomes">${p.outcomes.map((o) => `<li><strong>${esc(o.value)}</strong><span>${esc(o.label)}</span></li>`).join('')}</ul>`}
        ${(visuals[p.kind] || (() => ''))(p)}
        <p class="tools"><b>Tools:</b> ${p.tools.map(esc).join(', ')}</p>
        ${p.slug === 'agricultural-supply-chain-research' ? `<p><a class="link" href="${esc(C.doi)}">Open the Zenodo record</a></p>` : ''}
        ${p.case ? fullCase(p.case) : ''}
      </article>
    </div>`).join('');

  const openCase = (slug, scroll) => {
    const btn = document.getElementById('pick-' + slug);
    if (!btn) return;
    document.querySelectorAll('.pick').forEach((b) => b.setAttribute('aria-expanded', String(b === btn)));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('open', p.id === 'panel-' + slug));
    if (scroll) (innerWidth <= 980 ? btn : $('#work')).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  $('#cases').addEventListener('click', (e) => {
    const b = e.target.closest('.pick');
    if (b) {
      const slug = b.id.slice(5);
      openCase(slug, innerWidth <= 980);
      try { history.replaceState(null, '', '#case-' + slug); } catch (_) { /* sandboxed frames */ }
      return;
    }
    const g = e.target.closest('.gal-nav button');
    if (g) {
      const el = document.getElementById('g-' + g.dataset.g);
      el.scrollBy({ left: +g.dataset.dir * el.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  const fromHash = () => {
    const h = decodeURIComponent(location.hash);
    const m = h.match(/^#case-(.+)$/) || h.match(/^#\/work\/(.+)$/);
    if (m) openCase(m[1], true);
  };
  addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- About, experience, writing, contact ---------- */
  $('#caps').innerHTML = C.capabilities.map((c) => `<li><b>${esc(c.solves)}.</b><span>${c.tools.map(esc).join(', ')}</span></li>`).join('');
  $('#timeline').innerHTML = C.experience.map((x) => `
    <li><div><span class="org">${esc(x.org)}</span><span class="role">${esc(x.role)}</span></div>${list(x.points)}<span class="when">${esc(x.when)}</span></li>`).join('');
  $('#edu').innerHTML = C.education.map((e) => `<div><b>${esc(e.degree)}</b><span>${esc(e.school)}, ${esc(e.when)}${e.note ? `. ${esc(e.note)}` : ''}</span></div>`).join('');
  $('#doi-link').href = C.doi;
  $('#book-title').textContent = C.book.title;
  $('#book-note').textContent = C.book.note;

  const email = C.profile.email;
  const mail = $('#email-link');
  mail.href = 'mailto:' + email;
  mail.textContent = email;
  $('#li-link').href = C.profile.linkedin;
  $('#copy-email').addEventListener('click', async () => {
    const out = $('#copied');
    try { await navigator.clipboard.writeText(email); out.textContent = 'Email copied: ' + email; }
    catch (_) { out.textContent = 'Copy blocked by the browser. The address is ' + email; }
  });

  /* ---------- Video dialog ---------- */
  const dlg = $('#video-dialog');
  const vid = $('#intro-video');
  $('#open-video').addEventListener('click', () => { dlg.showModal(); vid.play().catch(() => {}); });
  const close = () => { vid.pause(); dlg.close(); };
  $('#close-video').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => vid.pause());
}
