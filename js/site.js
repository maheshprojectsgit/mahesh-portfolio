{
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const phone = matchMedia('(max-width: 640px)');
  const bySlug = Object.fromEntries(C.projects.map((p) => [p.slug, p]));
  const setOf = (p) => (p.personal ? 'story' : p.kind === 'research' ? 'research' : 'work');
  const flipIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Numbers: "−80%" -> prefix, value, suffix ---------- */
  const parse = (v) => {
    const m = String(v).match(/^([^\d]*?)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return null;
    return { pre: m[1], n: parseFloat(m[2]), dec: (m[2].split('.')[1] || '').length, post: m[3] };
  };
  const statHTML = (o) => {
    const p = parse(o.value);
    const val = p ? `${esc(p.pre)}<span data-count="${p.n}" data-dec="${p.dec}">${esc(p.n.toFixed(p.dec))}</span>${esc(p.post)}` : esc(o.value);
    return `<div><dt>${val}</dt><dd>${esc(o.label)}</dd></div>`;
  };

  /* ---------- Card art: small charts drawn from each project's real outcomes ---------- */
  const F = 'var(--frame)';
  const bar = (x, y, w, h, fill, d, extra = '') => `<rect class="bar" style="--d:${d}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="#111" stroke-width="2" ${extra}/>`;
  const label = (x, y, t, a = 'middle', s = 15) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}">${esc(t)}</text>`;
  const svg = (body, aria) => `<svg class="art" viewBox="0 0 200 150" role="img" aria-label="${esc(aria)}">${body}</svg>`;
  const dots = (n, cols, r, gap, x0, y0, fill) => {
    let s = '';
    for (let i = 0; i < n; i++) s += `<circle class="dot" style="--d:${i}" cx="${x0 + (i % cols) * gap}" cy="${y0 + Math.floor(i / cols) * gap}" r="${r}" fill="${fill}" stroke="#111" stroke-width="1.2"/>`;
    return s;
  };
  const beforeAfter = (pairs, aria) => {
    // pairs: [label, afterPercentOfBefore]
    const base = 122, H = 96; let b = `<line x1="14" x2="186" y1="${base}" y2="${base}" stroke="#111" stroke-width="2"/>`;
    const slot = 172 / pairs.length;
    pairs.forEach(([t, after], i) => {
      const x = 14 + i * slot + slot / 2;
      b += bar(x - 30, base - H, 26, H, '#fff', i * 2);
      b += bar(x + 4, base - H * after / 100, 26, H * after / 100, F, i * 2 + 1);
      b += label(x, base + 20, t, 'middle', 14);
    });
    return svg(b, aria);
  };
  const ART = {
    'ai-business-automation': () => beforeAfter([['reports ≈−20%', 80], ['visuals ≈−50%', 50]], 'Bars: reporting time down about 20%, visual-building time down about 50%'),
    'operational-reporting-mis': () => beforeAfter([['manual reporting −80%', 20]], 'Bar: manual reporting down 80%'),
    'executive-bi-platform': () => {
      let b = '';
      ['CRM', 'ERP', 'Finance'].forEach((t, i) => { b += `<g>${bar(10, 16 + i * 40, 54, 30, '#fff', i, '')}${label(37, 36 + i * 40, t, 'middle', 12)}</g>`; });
      b += `<path d="M66 31 C86 31 86 75 100 75 M66 71 H100 M66 111 C86 111 86 75 100 75" fill="none" stroke="#111" stroke-width="2"/>`;
      for (let i = 0; i < 7; i++) b += bar(104 + (i % 4) * 22, 40 + Math.floor(i / 4) * 40, 18, 32, F, 3 + i);
      b += label(148, 130, '7 pages', 'middle', 14);
      return svg(b, 'Three sources, CRM, ERP and finance, joined into one model feeding a seven-page dashboard');
    },
    'product-analytics-experimentation': (p) => {
      const short = ['efficiency', 'utilisation', 'costs', 'drop-offs']; const mid = 70; let b = `<line x1="10" x2="190" y1="${mid}" y2="${mid}" stroke="#111" stroke-width="2"/>`;
      p.outcomes.forEach((o, i) => {
        const v = parseFloat(String(o.value).replace('−', '-').replace('+', ''));
        const h = Math.abs(v) * 2.4, x = 18 + i * 44;
        b += bar(x, v > 0 ? mid - h : mid, 30, h, v > 0 ? F : '#fff', i);
        b += label(x + 15, v > 0 ? mid - h - 6 : mid + h + 16, o.value, 'middle', 14);
        b += label(x + 15, v > 0 ? mid + 16 : mid - 8, short[i], 'middle', 9);
      });
      return svg(b, 'Bars: fulfilment efficiency +22%, utilisation +18%, variable costs −15%, process drop-offs −15%');
    },
    'vendor-operations-analytics': () => svg(dots(45, 9, 6, 17, 32, 20, F) + label(100, 120 + 22, '45+ vendors', 'middle', 15), 'Forty-five dots, one per vendor managed'),
    'agricultural-supply-chain-research': () => svg(dots(90, 15, 4.4, 11.6, 19, 22, F) + label(100, 120 + 22, '90 country-commodity pairs', 'middle', 13), 'Ninety dots, one per country-commodity pair studied'),
  };

  /* ---------- Hero: the fan behind the player card ---------- */
  const fanData = [
    { slug: 'europe-in-motion', c: 'var(--blue)', x: '-185px', y: '-10px', r: '-16deg' },
    { slug: 'agricultural-supply-chain-research', c: 'var(--sun)', x: '-95px', y: '-75px', r: '-7deg', ink: true },
    { slug: 'operational-reporting-mis', c: 'var(--orange)', x: '105px', y: '-70px', r: '8deg' },
    { slug: 'india-flight-fares', c: 'var(--blue)', x: '185px', y: '5px', r: '17deg' },
  ];
  $('#fan').innerHTML = fanData.map((f, i) => {
    const p = bySlug[f.slug];
    const art = p.gallery ? `<img src="${p.gallery[0].src}" alt=""${f.slug === 'europe-in-motion' ? ' class="crop"' : ''} />` : ART[f.slug](p);
    return `<div class="fan__card${f.ink ? ' fan__card--ink' : ''}" style="--c:${f.c};--x:${f.x};--y:${f.y};--r:${f.r};--i:${i}"><b>${esc(p.title)}</b><i>${art}</i><em>${esc(p.outcomes[0].value)}</em></div>`;
  }).join('');

  /* ---------- The deck ---------- */
  const order = ['ai-business-automation', 'europe-in-motion', 'operational-reporting-mis', 'india-flight-fares', 'product-analytics-experimentation', 'executive-bi-platform', 'agricultural-supply-chain-research', 'vendor-operations-analytics'];
  $('#deck-grid').innerHTML = order.map((slug, i) => {
    const p = bySlug[slug]; const set = setOf(p);
    const g = p.gallery && p.gallery[0];
    const art = g
      ? `<div class="tcard__art tcard__art--chart"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /></div>`
      : `<div class="tcard__art">${(ART[slug] || (() => ''))(p)}</div>`;
    const meta = p.personal ? p.period : `${p.org}, ${p.period}`;
    return `<li data-set="${set}"><div class="tcard" data-set="${set}" style="--k:${i % 4}">
      <div class="tcard__inner">
        <div class="face face--front">
          <div class="tcard__top"><span class="tcard__name">${esc(p.title)}</span><span class="tcard__no">${i + 2}/9</span></div>
          <p class="tcard__meta">${esc(meta)}</p>
          ${art}
          <dl class="stats">${p.outcomes.slice(0, 2).map(statHTML).join('')}</dl>
          <button class="flip" type="button" aria-label="Flip the ${esc(p.title)} card">${flipIcon}</button>
        </div>
        <div class="face face--back">
          <p class="back__title">${esc(p.title)}</p>
          <p class="back__text">${esc(p.summary)}</p>
          <a class="btn btn--go back__go" href="#case-${slug}" tabindex="-1">Read the case</a>
          <button class="flip" type="button" aria-label="Flip the ${esc(p.title)} card back" tabindex="-1">${flipIcon}</button>
        </div>
      </div>
    </div></li>`;
  }).join('');

  /* ---------- Flipping ---------- */
  const setFlipped = (card, on) => {
    card.classList.toggle('is-flipped', on);
    const [front, back] = $$('.face', card);
    front.inert = on; back.inert = !on;
    $$('a, button', back).forEach((el) => el.removeAttribute('tabindex'));
  };
  $$('.tcard').forEach((card) => {
    $$('.face', card)[1].inert = true;
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const flipBtn = e.target.closest('.flip');
      if (!flipBtn && !e.target.closest('.face')) return;
      const on = !card.classList.contains('is-flipped');
      setFlipped(card, on);
      if (flipBtn) $('.flip', $$('.face', card)[on ? 1 : 0]).focus({ preventScroll: true });
    });
  });

  /* ---------- Tilt and foil, fine pointers only ---------- */
  $$('.tcard').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (!fine.matches || reduce.matches) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
      card.style.setProperty('--rx', `${(0.5 - py) * 12}deg`);
      card.style.setProperty('--gx', `${px * 100}%`);
      card.style.setProperty('--gy', `${py * 100}%`);
      card.style.setProperty('--foil', '1');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      ['--ry', '--rx', '--foil'].forEach((v) => card.style.removeProperty(v));
    });
  });

  /* ---------- Count-up ---------- */
  const countUp = (root) => {
    $$('[data-count]', root).forEach((el) => {
      if (el.dataset.done) return; el.dataset.done = '1';
      const end = Math.abs(parseFloat(el.dataset.count)), dec = +(el.dataset.dec || 0);
      if (reduce.matches) return;
      const t0 = performance.now(), dur = 1100;
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 4);
        el.textContent = (end * e).toFixed(dec);
        if (t < 1) requestAnimationFrame(tick);
      };
      el.textContent = (0).toFixed(dec); requestAnimationFrame(tick);
    });
  };
  // Player card numbers use the same data-count markup but carry the sign in their text.
  $$('#player [data-count]').forEach((el) => { el.dataset.count = Math.abs(parseFloat(el.dataset.count)); });
  $$('#player dt').forEach((dt) => {
    const span = $('[data-count]', dt); if (!span) return;
    const txt = span.textContent; const m = txt.match(/^([^\d]*)/); if (m && m[1]) { span.before(m[1]); span.textContent = txt.slice(m[1].length); }
  });
  setTimeout(() => countUp($('#player')), reduce.matches ? 0 : 1100);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); countUp(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.25 });
  $$('.deck .tcard').forEach((c) => {
    // Only cards still below the fold wait to draw; anything already on screen stays drawn.
    if (!reduce.matches && c.getBoundingClientRect().top > innerHeight) c.classList.add('armed');
    io.observe(c);
  });

  /* ---------- Filters ---------- */
  $$('.set').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    $$('.set').forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    $$('#deck-grid > li').forEach((li) => { li.hidden = !(f === 'all' || li.dataset.set === f); });
    $$('#deck-grid > li:not([hidden]) .tcard').forEach((c) => { c.classList.add('is-in'); countUp(c); });
  }));

  /* ---------- Scorecard ---------- */
  const runs = { Recordent: '≈20%', 'Saint Louis University': '+22%', 'Shadowfax Technologies': '45+', 'KCP Industries': '−80%' };
  $('#score-rows').innerHTML = C.experience.map((r, i) => `<div class="score__row" role="row">
    <span class="score__years" role="cell">${esc(r.when)}</span>
    <span class="score__runs" role="cell">${esc(runs[r.org] || '')}</span>
    <span class="score__role" role="cell">${esc(r.role)}${i === 0 ? '<span class="now">Now</span>' : ''}</span>
    <span class="score__team" role="cell">${esc(r.org)}</span>
    <span class="score__best" role="cell">${esc(r.points[0])}</span>
  </div>`).join('');

  /* ---------- Intro, extras, contact ---------- */
  $('#book-title').textContent = C.book.title;
  $('#book-note').textContent = C.book.note;
  $('#doi-link').href = C.doi;
  $('#edu').innerHTML = C.education.map((e) => `<span>${esc(e.degree)}, ${esc(e.school)}, ${esc(e.when)}</span>`).join('');
  $('#play-intro').addEventListener('click', () => {
    const v = $('#intro-video'); $('#film').classList.add('is-playing'); v.controls = true; v.play().catch(() => {}); v.focus();
  });
  const mail = 'mailto:' + C.profile.email;
  $$('[data-email]').forEach((a) => { a.href = mail; });
  $('#li-link').href = C.profile.linkedin;
  $('#copy-email').addEventListener('click', async () => {
    const out = $('#copied');
    try { await navigator.clipboard.writeText(C.profile.email); out.textContent = 'Copied.'; }
    catch { out.textContent = 'Copy failed. Use Email me instead.'; }
    clearTimeout(out._t); out._t = setTimeout(() => { out.textContent = ''; }, 2600);
  });

  /* ---------- Nav and phone bar ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const bar_ = $('#phonebar'); let heroOut = false, closeIn = false;
  const sync = () => bar_.classList.toggle('is-on', heroOut && !closeIn);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; sync(); }).observe($('.hero .actions'));
  new IntersectionObserver(([e]) => { closeIn = e.isIntersecting; sync(); }).observe($('.closing'));

  /* ---------- Case dialog ---------- */
  const dlg = $('#case');
  const list = (a) => `<ul>${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const fill = (p) => {
    const cs = p.case;
    dlg.dataset.set = setOf(p);
    $('#case-meta').textContent = p.personal ? `Personal project, ${p.period}` : `${p.org}, ${p.period}`;
    const outs = p.outcomes.map((o) => `<div><dt>${esc(o.value)}</dt><dd>${esc(o.label)}</dd></div>`).join('');
    const gal = p.gallery ? `<div class="case__gallery" tabindex="0" aria-label="Charts">${p.gallery.map((g) =>
      `<figure><div class="pic"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /></div><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}</div>` : '';
    const rows = [
      ['Context', `<p>${esc(cs.context)}</p>`], ['Problem', `<p>${esc(cs.problem)}</p>`],
      ['Constraints', list(cs.constraints)], ['Approach', list(cs.approach)],
      ['How it works', `<p>${esc(cs.implementation)}</p>`], ['Results', list(cs.results)],
      ['What it means', `<p>${esc(cs.implications)}</p>`], ['Lessons', list(cs.lessons)],
      ['Tools', `<div class="case__tools">${p.tools.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`],
    ];
    if (p.slug === 'agricultural-supply-chain-research') rows.push(['Paper', `<p><a href="${C.doi}" target="_blank" rel="noopener">Read it on Zenodo</a></p>`]);
    if (cs.visualNote && !p.gallery) rows.push(['Note', `<p class="case__note">${esc(cs.visualNote)}</p>`]);
    $('#case-body').innerHTML = `<h2 id="case-title">${esc(p.title)}</h2><p class="case__summary">${esc(p.summary)}</p>
      <dl class="case__outs">${outs}</dl>${gal}
      <div class="case__grid">${rows.map(([h, b]) => `<h3>${h}</h3><div>${b}</div>`).join('')}</div>`;
    dlg.scrollTop = 0;
  };
  let lastFocus = null;
  const slugFromHash = () => {
    const h = decodeURIComponent(location.hash);
    const m = h.match(/^#case-(.+)$/) || h.match(/^#\/work\/(.+)$/);
    return m && bySlug[m[1]] ? m[1] : null;
  };
  const openFromHash = () => {
    const s = slugFromHash();
    if (!s) { if (dlg.open) dlg.close(); return; }
    fill(bySlug[s]);
    if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); $('#case-close').focus(); }
  };
  addEventListener('hashchange', openFromHash);
  openFromHash();
  $('#case-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    if (slugFromHash()) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#case-"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); openFromHash(); }
  });
}
