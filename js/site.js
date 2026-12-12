{
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Before / after stage ---------- */
  const stage = $('#stage');
  const range = $('#stage-range');
  const setPos = (v) => { stage.style.setProperty('--pos', v + '%'); range.value = v; };
  range.addEventListener('input', () => { cancelSweep(); setPos(+range.value); });
  // Pointer drag on the whole stage: the range input stays for keyboard users.
  const fromPointer = (e) => {
    const r = stage.getBoundingClientRect();
    return Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)) * 10) / 10;
  };
  let dragging = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true; cancelSweep();
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('dragging');
    setPos(fromPointer(e));
  });
  stage.addEventListener('pointermove', (e) => { if (dragging) setPos(fromPointer(e)); });
  const endDrag = () => { dragging = false; stage.classList.remove('dragging'); };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  let raf = 0;
  const cancelSweep = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
  if (reduce) setPos(50);
  else {
    setPos(94);
    const start = performance.now() + 700, from = 94, to = innerWidth > 980 ? 50 : innerWidth > 720 ? 40 : 10, dur = 1700;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      setPos(Math.round((from + (to - from) * ease(t)) * 10) / 10);
      if (t < 1) raf = requestAnimationFrame(tick); else raf = 0;
    };
    raf = requestAnimationFrame(tick);
  }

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
    </li>`).join('') + `<li class="bars-key" aria-hidden="true"><span><i style="background:#3a3732"></i>Before (100)</span><span><i style="background:var(--cream)"></i>After</span></li>`;

  /* ---------- Case visuals ---------- */
  const cell = (t, s = '', cls = '') => `<div${cls ? ` class="${cls}"` : ''}>${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</div>`;
  const fig = (inner, cap) => `<figure class="visual">${inner}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  const gallery = (items, id) => `
    <figure class="visual">
      <div class="gallery" id="g-${id}" tabindex="0" aria-label="Charts, scroll sideways">
        ${items.map((g) => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}
      </div>
      ${items.length > 1 ? `<div class="gal-nav"><button type="button" data-g="${id}" data-dir="-1" aria-label="Previous chart">‹</button><button type="button" data-g="${id}" data-dir="1" aria-label="Next chart">›</button></div>` : ''}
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
    return `<details class="full"><summary>Read the full case study</summary><div class="full-body">${parts.map(([h, v]) => `<section><h4>${h}</h4>${v}</section>`).join('')}</div></details>`;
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
        <ul class="outcomes">${p.outcomes.map((o) => `<li><strong>${esc(o.value)}</strong><span>${esc(o.label)}</span></li>`).join('')}</ul>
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
