{
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 720px)');
  const bySlug = Object.fromEntries(C.projects.map((p) => [p.slug, p]));
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const stories = C.projects.filter((p) => p.personal);
  const work = C.projects.filter((p) => !p.personal);

  /* ---------- Contact ---------- */
  const mail = 'mailto:' + C.profile.email;
  $$('[data-email]').forEach((a) => { a.href = mail; });
  $('#li-link').href = C.profile.linkedin;
  $('#copy-email').addEventListener('click', async () => {
    const out = $('#copied');
    try { await navigator.clipboard.writeText(C.profile.email); out.textContent = 'Email address copied.'; }
    catch { out.textContent = 'Copy failed. Use the Email me button instead.'; }
    clearTimeout(out._t); out._t = setTimeout(() => { out.textContent = ''; }, 2600);
  });

  /* ---------- Stories (photo pair) ---------- */
  $('#stories').innerHTML = stories.map((p) => {
    const g = p.gallery[0];
    const outs = p.outcomes.slice(0, 2).map((o) => `<div><dt>${esc(o.value)}</dt><dd>${esc(o.label)}</dd></div>`).join('');
    return `<a class="story" href="#case-${p.slug}">
      <span class="story__pic"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /></span>
      <span class="story__text">
        <p class="story__meta">${esc(p.period)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="story__line">${esc(p.summary)}</p>
        <dl class="story__facts">${outs}</dl>
        <span class="story__more">Read the case ${arrow}</span>
      </span>
    </a>`;
  }).join('');

  /* ---------- Work rows ---------- */
  $('#cases').innerHTML = work.filter((p) => p.slug !== 'ai-business-automation').map((p) => {
    const o = p.outcomes[0];
    return `<li><a href="#case-${p.slug}">
      <span class="case-row__when">${esc(p.period)}</span>
      <span class="case-row__title">${esc(p.title)}<small>${esc(p.org)}</small></span>
      <span class="case-row__fact"><b>${esc(o.value)}</b>${esc(o.label)}</span>
      <span class="case-row__go" aria-hidden="true">${arrow}</span>
    </a></li>`;
  }).join('');

  /* ---------- Mega menu lists ---------- */
  const megaItem = (p) => `<li><a href="#case-${p.slug}">${esc(p.title)}<small>${esc(p.org === 'Personal project' ? p.period : p.org)}</small></a></li>`;
  $('#mega-stories').innerHTML = stories.map(megaItem).join('');
  $('#mega-work').innerHTML = work.slice(0, 5).map(megaItem).join('');

  /* ---------- Experience ---------- */
  $('#roles').innerHTML = C.experience.map((r, i) => `<li class="role${i === 0 ? ' role--now' : ''}">
      <p class="role__when">${esc(r.when)}</p>
      <div><h3>${esc(r.role)}</h3><p class="role__org">${esc(r.org)}</p>
      <ul>${r.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    </li>`).join('');

  /* ---------- About ---------- */
  $('#book-title').textContent = C.book.title;
  $('#book-note').textContent = C.book.note;
  $('#doi-link').href = C.doi;
  $('#edu').innerHTML = C.education.map((e) => `<span class="edu">${esc(e.degree)}, ${esc(e.school)}, ${esc(e.when)}</span>`).join('');

  const film = $('#film'), video = $('#intro-video');
  $('#play-intro').addEventListener('click', () => {
    film.classList.add('is-playing');
    video.controls = true;
    video.play().catch(() => {});
    video.focus();
  });

  /* ---------- Nav ---------- */
  const nav = $('#nav'), mega = $('#mega');
  const triggers = [$('#work-trigger'), $('#menu-trigger')];
  const setMega = (open) => {
    mega.hidden = !open;
    nav.classList.toggle('is-open', open);
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(open)));
    $('#menu-trigger').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open && phone.matches ? 'hidden' : '';
  };
  triggers.forEach((t) => t.addEventListener('click', () => setMega(mega.hidden)));
  mega.addEventListener('click', (e) => { if (e.target.closest('a')) setMega(false); });
  document.addEventListener('click', (e) => { if (!mega.hidden && !nav.contains(e.target)) setMega(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mega.hidden) { setMega(false); triggers[phone.matches ? 1 : 0].focus(); } });
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Phone bar: after the hero, gone at the close ---------- */
  const bar = $('#phonebar');
  let heroOut = false, closeIn = false;
  const syncBar = () => bar.classList.toggle('is-on', heroOut && !closeIn);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; syncBar(); }).observe($('.hero .actions'));
  new IntersectionObserver(([e]) => { closeIn = e.isIntersecting; syncBar(); }).observe($('.closing'));

  /* ---------- Hero live word ---------- */
  const live = $('#live-word');
  const slot = $('.live__slot', live);
  const words = live.dataset.words.split('|');
  const lockWidth = () => {
    const probe = slot.cloneNode(); probe.style.cssText = 'position:absolute;visibility:hidden;';
    live.appendChild(probe);
    let w = 0; for (const t of words) { probe.textContent = t; w = Math.max(w, probe.getBoundingClientRect().width); }
    probe.remove(); live.style.minWidth = Math.ceil(w) + 'px';
  };
  let timer = null, running = false;
  const swap = (t) => new Promise((res) => {
    slot.classList.remove('is-in'); slot.classList.add('is-out');
    setTimeout(() => {
      slot.textContent = t; slot.classList.remove('is-out'); void slot.offsetWidth; slot.classList.add('is-in');
      res();
    }, 260);
  });
  const playWords = () => {
    if (running || reduce.matches || phone.matches) return;
    running = true;
    const seq = [...words.slice(1), ...words, words[0]].slice(0, words.length * 2);
    let i = 0;
    const step = () => {
      if (i >= seq.length) { running = false; return; }
      swap(seq[i++]).then(() => { timer = setTimeout(step, 2000); });
    };
    timer = setTimeout(step, 2000);
  };
  document.fonts.ready.then(() => { lockWidth(); playWords(); });
  $('#hero-title').addEventListener('pointerenter', playWords);
  addEventListener('resize', () => { live.style.minWidth = ''; lockWidth(); });

  /* ---------- Flow wires and data packets ---------- */
  const flow = $('#flow'), svg = $('#wires');
  const NS = 'http://www.w3.org/2000/svg';
  const edges = [['a', 'c'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['d', 'f'], ['d', 'g'], ['d', 'h']];
  let paths = {};
  const drawWires = () => {
    const box = flow.getBoundingClientRect();
    const stacked = phone.matches;
    svg.innerHTML = ''; paths = {};
    for (const [from, to] of edges) {
      const a = $(`[data-n="${from}"]`, flow).getBoundingClientRect();
      const b = $(`[data-n="${to}"]`, flow).getBoundingClientRect();
      let d;
      if (stacked) {
        const x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top;
        const x2 = b.left + b.width / 2 - box.left, y2 = b.top - box.top;
        const my = (y1 + y2) / 2;
        d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
      } else {
        const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top;
        const mx = (x1 + x2) / 2;
        d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      }
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); svg.appendChild(p);
      paths[from + to] = p;
    }
  };
  const packet = (key, delay, dur) => new Promise((res) => {
    const p = paths[key]; if (!p) return res();
    const len = p.getTotalLength();
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3.5'); c.style.opacity = '0'; svg.appendChild(c);
    const t0 = performance.now() + delay;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / dur));
      if (now >= t0) {
        const pt = p.getPointAtLength(ease(t) * len);
        c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.style.opacity = '1';
      }
      if (t < 1) requestAnimationFrame(tick); else { c.remove(); res(); }
    };
    requestAnimationFrame(tick);
  });
  let flowing = false;
  const runFlow = async () => {
    if (flowing || reduce.matches) return;
    flowing = true;
    await Promise.all([packet('ac', 0, 700), packet('bc', 120, 700)]);
    await packet('cd', 0, 600);
    const outs = ['e', 'f', 'g', 'h'];
    await Promise.all(outs.map((o, i) => packet('d' + o, i * 70, 520).then(() => {
      const el = $(`[data-n="${o}"]`, flow); el.classList.add('is-hit');
      setTimeout(() => el.classList.remove('is-hit'), 1400);
    })));
    setTimeout(() => { flowing = false; }, 1600);
  };
  document.fonts.ready.then(drawWires);
  addEventListener('resize', drawWires);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) runFlow(); }, { threshold: 0.6 }).observe(flow);
  flow.addEventListener('pointerenter', runFlow);

  /* ---------- Statement: word by word on scroll ---------- */
  const st = $('#statement');
  const wrapWords = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) wrapWords(n);
    }
  };
  wrapWords(st);
  const ws = $$('.w', st);
  const paint = () => {
    if (reduce.matches) { ws.forEach((w) => w.classList.add('on')); return; }
    const r = st.getBoundingClientRect();
    const mid = innerHeight * 0.62;
    const prog = (mid - r.top) / Math.max(1, r.height);
    const n = Math.round(Math.min(1, Math.max(0, prog)) * ws.length);
    ws.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  addEventListener('scroll', paint, { passive: true }); paint();

  /* ---------- Case dialog ---------- */
  const dlg = $('#case');
  const list = (a) => `<ul>${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const fill = (p) => {
    const cs = p.case;
    $('#case-meta').textContent = p.personal ? `Personal project, ${p.period}` : `${p.org}, ${p.period}`;
    const outs = p.outcomes.map((o) => `<div><dt>${esc(o.value)}</dt><dd>${esc(o.label)}</dd></div>`).join('');
    const gal = p.gallery ? `<div class="case__gallery" tabindex="0" aria-label="Charts">${p.gallery.map((g) =>
      `<figure><div class="pic"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /></div><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}</div>` : '';
    const rows = [
      ['Context', `<p>${esc(cs.context)}</p>`],
      ['Problem', `<p>${esc(cs.problem)}</p>`],
      ['Constraints', list(cs.constraints)],
      ['Approach', list(cs.approach)],
      ['How it works', `<p>${esc(cs.implementation)}</p>`],
      ['Results', list(cs.results)],
      ['What it means', `<p>${esc(cs.implications)}</p>`],
      ['Lessons', list(cs.lessons)],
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
  const shut = () => dlg.close();
  $('#case-close').addEventListener('click', shut);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) shut(); });
  dlg.addEventListener('close', () => {
    if (slugFromHash()) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });
  // Clicking a case link while the hash already points at it should reopen it.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#case-"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); openFromHash(); }
  });
}
