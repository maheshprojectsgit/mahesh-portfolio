// Smoke tests for the portfolio. Run: node tests/smoke.js [baseUrl]
// Serves nothing itself: start a static server first, e.g. `python3 -m http.server 8765`.
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:8765/';
const results = [];
const test = async (name, fn) => {
  const t0 = Date.now();
  try { await fn(); results.push([true, name, Date.now() - t0]); }
  catch (e) { results.push([false, name, Date.now() - t0, e.message.split('\n')[0]]); }
};
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

(async () => {
  const browser = await chromium.launch();
  const open = async (opts = {}, hash = '') => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
    const page = await ctx.newPage();
    page.errors = [];
    page.on('pageerror', (e) => page.errors.push(e.message));
    page.on('requestfailed', (r) => { if (!r.url().includes('_vercel')) page.errors.push('failed: ' + r.url()); });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('_vercel')) page.errors.push(r.status() + ' ' + r.url()); });
    await page.goto(BASE + hash, { waitUntil: 'networkidle' });
    return page;
  };
  const pos = (p) => p.evaluate(() => parseFloat(document.getElementById('stage').dataset.pos));

  const page = await open();

  await test('page loads without errors or broken requests', async () => {
    assert(page.errors.length === 0, page.errors.join('; '));
  });

  await test('hero headline and lede render', async () => {
    const h1 = await page.textContent('h1');
    assert(/systems to solve real business problems/i.test(h1), 'headline: ' + h1);
    assert(await page.isVisible('.lede'), 'lede hidden');
  });

  await test('stage sweep settles at 50% on desktop', async () => {
    await page.waitForTimeout(2800);
    assert(Math.abs((await pos(page)) - 50) < 0.5, 'pos=' + (await pos(page)));
  });

  await test('stage responds to keyboard', async () => {
    await page.focus('#stage-range');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    assert((await pos(page)) > 50, 'pos did not move: ' + (await pos(page)));
  });

  const stageBox = async (p) => {
    await p.$eval('#stage', (e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    return (await p.$('#stage')).boundingBox();
  };

  await test('slow drag tracks the hand and stays where released', async () => {
    const box = await stageBox(page);
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width * (await pos(page)) / 100, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.2, y, { steps: 12 });
    assert(Math.abs((await pos(page)) - 20) < 1.5, 'during drag pos=' + (await pos(page)));
    await page.waitForTimeout(150);
    await page.mouse.up();
    await page.waitForTimeout(900);
    const p = await pos(page);
    assert(Math.abs(p - 20) < 1.5, 'after release pos=' + p);
  });

  await test('fast flick carries momentum past the release point', async () => {
    const box = await stageBox(page);
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width * 0.2, y);
    await page.mouse.down();
    for (let i = 1; i <= 6; i++) { await page.mouse.move(box.x + box.width * (0.2 + i * 0.05), y); await page.waitForTimeout(10); }
    await page.mouse.up();
    await page.waitForTimeout(1200);
    const p = await pos(page);
    assert(p > 60 && p <= 100, 'released at 50, ended at ' + p);
  });

  await test('dragging past the end rubber-bands and springs back', async () => {
    const box = await stageBox(page);
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width * (await pos(page)) / 100, y);
    await page.mouse.down();
    await page.mouse.move(box.x - 200, y, { steps: 10 });
    const p = await pos(page);
    assert(p < 0 && p > -20, 'overshoot pos=' + p);
    await page.waitForTimeout(150);
    await page.mouse.up();
    await page.waitForTimeout(1000);
    assert((await pos(page)) === 0, 'settled at ' + (await pos(page)));
  });

  await test('keyboard: Home and End jump to the ends', async () => {
    await page.focus('#stage-range');
    await page.keyboard.press('End');
    assert((await pos(page)) === 100, 'End -> ' + (await pos(page)));
    await page.keyboard.press('Home');
    assert((await pos(page)) === 0, 'Home -> ' + (await pos(page)));
    const vt = await page.getAttribute('#stage-range', 'aria-valuetext');
    assert(/after/i.test(vt), 'valuetext: ' + vt);
  });

  await test('nine outcome bars, widths match their values', async () => {
    const rows = await page.$$eval('#bars .bar-row', (els) => els.map((e) => [e.querySelector('.now').style.getPropertyValue('--v'), e.querySelector('.delta').textContent]));
    assert(rows.length === 9, 'rows=' + rows.length);
    for (const [v, d] of rows) {
      const n = parseFloat(d.replace(/[≈\s]/g, '').replace('−', '-'));
      assert(Math.abs(100 + n - parseFloat(v)) < 0.01, `bar ${v} vs label ${d}`);
    }
  });

  await test('case browser: eight projects, first open by default', async () => {
    assert((await page.$$('.pick')).length === 8, 'picks');
    const open = await page.$$eval('.panel.open', (e) => e.map((x) => x.id));
    assert(open.length === 1 && open[0] === 'panel-ai-business-automation', 'open=' + open);
  });

  await test('clicking a project opens only that panel', async () => {
    await page.click('#pick-vendor-operations-analytics');
    const open = await page.$$eval('.panel.open', (e) => e.map((x) => x.id));
    assert(open.length === 1 && open[0] === 'panel-vendor-operations-analytics', 'open=' + open);
    assert(await page.getAttribute('#pick-vendor-operations-analytics', 'aria-expanded') === 'true', 'aria-expanded');
  });

  await test('full case study expands', async () => {
    await page.click('#panel-vendor-operations-analytics details.full summary');
    assert(await page.isVisible('#panel-vendor-operations-analytics .full-body'), 'full body hidden');
  });

  await test('gallery next button scrolls the charts', async () => {
    await page.click('#pick-europe-in-motion');
    const g = '#g-europe-in-motion';
    const before = await page.$eval(g, (e) => e.scrollLeft);
    await page.click('#panel-europe-in-motion .gal-nav button[data-dir="1"]');
    await page.waitForTimeout(700);
    assert((await page.$eval(g, (e) => e.scrollLeft)) > before, 'did not scroll');
  });

  await test('every case image loads', async () => {
    const bad = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('.panel img')];
      imgs.forEach((i) => (i.loading = 'eager'));
      await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
    });
    assert(bad.length === 0, bad.join(', '));
  });

  await test('video dialog opens and closes', async () => {
    await page.click('#open-video');
    assert(await page.$eval('#video-dialog', (d) => d.open), 'not open');
    await page.click('#close-video');
    assert(!(await page.$eval('#video-dialog', (d) => d.open)), 'still open');
  });

  await test('contact links are wired', async () => {
    const mail = await page.getAttribute('#email-link', 'href');
    const li = await page.getAttribute('#li-link', 'href');
    assert(/^mailto:.+@.+/.test(mail), 'mailto: ' + mail);
    assert(/linkedin\.com\/in\//.test(li), 'linkedin: ' + li);
    const dl = await page.$$eval('a[download]', (a) => a.map((x) => x.getAttribute('href')));
    assert(dl.length && dl.every((h) => h.endsWith('.pdf')), 'résumé links: ' + dl);
  });

  await test('deep link #case-<slug> opens that case', async () => {
    const p = await open({}, '#case-india-flight-fares');
    assert(await p.$eval('#panel-india-flight-fares', (e) => e.classList.contains('open')), 'not opened');
    await p.context().close();
  });

  await test('legacy link #/work/<slug> still opens that case', async () => {
    const p = await open({}, '#/work/operational-reporting-mis');
    assert(await p.$eval('#panel-operational-reporting-mis', (e) => e.classList.contains('open')), 'not opened');
    await p.context().close();
  });

  await test('reduced motion: stage starts at 50% with no sweep', async () => {
    const p = await open({ reducedMotion: 'reduce' });
    assert((await pos(p)) === 50, 'pos=' + (await pos(p)));
    await p.context().close();
  });

  for (const [name, vp] of [['phone 390', { width: 390, height: 844 }], ['tablet 820', { width: 820, height: 1180 }]]) {
    await test(`${name}: no horizontal overflow, no errors`, async () => {
      const p = await open({ viewport: vp });
      await p.waitForTimeout(2800);
      const { sw, iw } = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
      assert(sw <= iw, `scrollWidth ${sw} > ${iw}`);
      assert(p.errors.length === 0, p.errors.join('; '));
      await p.context().close();
    });
  }

  await test('phone: Before/After toggle moves the stage', async () => {
    const p = await open({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    assert((await pos(p)) === 0, 'phone rest=' + (await pos(p)));
    await p.click('.ba-toggle button[data-to="100"]');
    assert((await pos(p)) === 100, 'after Before click=' + (await pos(p)));
    assert(await p.getAttribute('.ba-toggle button[data-to="100"]', 'aria-pressed') === 'true', 'aria-pressed');
    await p.context().close();
  });

  await test('desktop: headline and the whole stage fit the first screen', async () => {
    const p = await open();
    const r = await p.$eval('#stage', (e) => e.getBoundingClientRect().bottom);
    assert(r <= 900, 'stage bottom=' + r);
    await p.context().close();
  });

  await test('phone: tapping a project scrolls it into view', async () => {
    const p = await open({ viewport: { width: 390, height: 844 } });
    await p.click('#pick-india-flight-fares');
    await p.waitForTimeout(900);
    const top = await p.$eval('#pick-india-flight-fares', (e) => e.getBoundingClientRect().top);
    assert(top >= 0 && top < 200, 'pick top=' + top);
    await p.context().close();
  });

  await browser.close();
  let fail = 0;
  for (const [ok, name, ms, err] of results) {
    if (!ok) fail++;
    console.log(`${ok ? '  ✓' : '  ✗'} ${name} (${ms}ms)${err ? '\n      ' + err : ''}`);
  }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
