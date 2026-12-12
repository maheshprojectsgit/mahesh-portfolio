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
    ctx.setDefaultTimeout(8000);
    const page = await ctx.newPage();
    page.errors = [];
    page.on('pageerror', (e) => page.errors.push(e.message));
    page.on('requestfailed', (r) => { if (!r.url().includes('_vercel') && !r.url().endsWith('.mp4')) page.errors.push('failed: ' + r.url()); });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('_vercel')) page.errors.push(r.status() + ' ' + r.url()); });
    await page.goto(BASE + hash, { waitUntil: 'networkidle' });
    return page;
  };
  const jump = (p, sel) => p.$eval(sel, (e) => { document.documentElement.style.scrollBehavior = 'auto'; e.scrollIntoView({ block: 'center' }); });

  const page = await open();

  await test('page loads without errors or broken requests', async () => {
    assert(page.errors.length === 0, page.errors.join('; '));
  });

  await test('page background is white', async () => {
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    assert(bg === 'rgb(255, 255, 255)', bg);
  });

  await test('hero headline and player card fit one screen', async () => {
    assert(/messy business data/.test(await page.textContent('h1')), 'headline');
    await page.waitForTimeout(1800);
    const r = await page.$eval('#player', (e) => e.getBoundingClientRect().bottom);
    assert(r <= 900, 'player card below fold: ' + r);
    assert((await page.$$('.fan__card')).length === 4, 'fan');
  });

  await test('player stats count up to the real values', async () => {
    await page.waitForTimeout(1400);
    const t = await page.$$eval('#player .stats dt', (d) => d.map((x) => x.textContent.trim()));
    assert(t.join('|') === '−80%|+22%|45+|≈20%', t.join('|'));
  });

  await test('player card flips with its button and back', async () => {
    await page.click('#player .face--front .flip');
    await page.waitForTimeout(750);
    assert(await page.$eval('#player', (c) => c.classList.contains('is-flipped')), 'not flipped');
    assert(await page.isVisible('#player .back__title'), 'back hidden');
    await page.click('#player .face--back .flip');
    assert(!(await page.$eval('#player', (c) => c.classList.contains('is-flipped'))), 'still flipped');
  });

  await test('main action reads "Email me" and is a mailto everywhere', async () => {
    const btns = await page.$$eval('[data-email].btn', (a) => a.map((x) => [x.textContent.trim(), x.href]));
    assert(btns.length >= 4, 'count ' + btns.length);
    for (const [t, h] of btns) { assert(t === 'Email me', 'text ' + t); assert(h.startsWith('mailto:'), 'href ' + h); }
  });

  await test('the email address is never printed on the page', async () => {
    const txt = await page.evaluate(() => document.body.innerText);
    assert(!/@gmail\.com/.test(txt), 'email printed');
  });

  await test('deck: eight cards, stats count to content values', async () => {
    assert((await page.$$('#deck-grid .tcard')).length === 8, 'cards');
    await jump(page, '#deck-grid');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 3));
    await page.waitForTimeout(1600);
    const v = await page.$eval('#deck-grid li:first-child .stats dt', (d) => d.textContent.trim());
    assert(v === '≈20%', v);
    const ok = await page.$$eval('#deck-grid img', (i) => i.length === 2 && i.every((x) => x.complete && x.naturalWidth > 0));
    assert(ok, 'chart images');
  });

  await test('set filter shows only data stories, then all', async () => {
    await page.click('.set[data-filter="story"]');
    assert((await page.$$('#deck-grid > li:not([hidden])')).length === 2, 'stories');
    await page.click('.set[data-filter="all"]');
    assert((await page.$$('#deck-grid > li:not([hidden])')).length === 8, 'all');
  });

  await test('scorecard has six roles, the first marked now', async () => {
    assert((await page.$$('#score-rows .score__row')).length === 6, 'roles');
    const t = await page.textContent('#score-rows .score__row:first-child .score__role');
    assert(/Founder's Office/.test(t), t);
  });

  await test('tool icons load', async () => {
    await jump(page, '.stickers');
    await page.waitForTimeout(300);
    const ok = await page.$$eval('.stickers img', (i) => i.length === 9 && i.every((x) => x.complete && x.naturalWidth > 0));
    assert(ok, 'icon missing');
  });

  await test('flipped card opens its case; close clears the hash', async () => {
    await jump(page, '#deck-grid li:nth-child(3) .tcard');
    await page.click('#deck-grid li:nth-child(3) .face--front .flip');
    await page.waitForTimeout(750);
    await page.click('#deck-grid li:nth-child(3) .back__go');
    await page.waitForSelector('#case[open]');
    assert(/Operational Reporting/.test(await page.textContent('#case-title')), 'title');
    await page.click('#case-close');
    await page.waitForFunction(() => !document.getElementById('case').open && !location.hash, null, { timeout: 2000 });
  });

  await test('story case shows its chart gallery; Escape closes', async () => {
    await page.evaluate(() => { location.hash = '#case-europe-in-motion'; });
    await page.waitForSelector('#case[open]');
    assert((await page.$$eval('.case__gallery img', (i) => i.length)) === 10, 'gallery');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('case').open);
  });

  await test('intro film plays in place', async () => {
    await jump(page, '#film');
    await page.click('#play-intro');
    assert(await page.$eval('#intro-video', (v) => v.controls), 'no controls');
    assert(await page.$eval('#film', (f) => f.classList.contains('is-playing')), 'not playing');
  });

  await test('contact links point to LinkedIn and the résumé', async () => {
    assert(/linkedin\.com/.test(await page.getAttribute('#li-link', 'href')), 'linkedin');
    const r = await page.request.get(BASE + 'Mahesh-Chandra-Kotapati-Resume.pdf');
    assert(r.ok(), 'resume ' + r.status());
  });

  const deep = await open({}, '#case-india-flight-fares');
  await test('deep link opens its case', async () => {
    await deep.waitForSelector('#case[open]');
    assert(/Flight Fares/.test(await deep.textContent('#case-title')), 'title');
  });
  const legacy = await open({}, '#/work/operational-reporting-mis');
  await test('legacy hash link opens its case', async () => {
    await legacy.waitForSelector('#case[open]');
    assert(/Operational Reporting/.test(await legacy.textContent('#case-title')), 'title');
  });

  const calm = await open({ reducedMotion: 'reduce' });
  await test('reduced motion shows final numbers at once', async () => {
    await calm.waitForTimeout(300);
    const t = await calm.$$eval('#player .stats dt', (d) => d.map((x) => x.textContent.trim()));
    assert(t[0] === '−80%', t.join('|'));
  });

  for (const [w, h] of [[390, 844], [820, 1180]]) {
    const p = await open({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 });
    await test(`no horizontal overflow at ${w}`, async () => {
      const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(o <= 0, 'overflow ' + o);
    });
    if (w === 390) {
      await test('phone bar appears after the hero and hides at the close', async () => {
        await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 1600); });
        await p.waitForTimeout(500);
        assert(await p.$eval('#phonebar', (b) => b.classList.contains('is-on')), 'not shown');
        await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
        await p.waitForTimeout(500);
        assert(!(await p.$eval('#phonebar', (b) => b.classList.contains('is-on'))), 'still shown');
      });
    }
  }

  await browser.close();
  let fail = 0;
  for (const [ok, name, ms, err] of results) {
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} (${ms}ms)${err ? '\n      ' + err : ''}`);
    if (!ok) fail++;
  }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})();
