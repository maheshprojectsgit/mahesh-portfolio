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

  await test('hero names the work and fits one screen', async () => {
    const h1 = (await page.textContent('h1')).replace(/\s+/g, ' ').trim();
    assert(/^I build (dashboards|automations|KPI systems|data models)$/.test(h1), 'headline: ' + h1);
    const b = await page.$eval('.hero', (e) => e.getBoundingClientRect().height);
    assert(Math.abs(b - 900) < 2, 'hero height ' + b);
    const foot = await page.$eval('.hero__foot', (e) => e.getBoundingClientRect().bottom);
    assert(foot <= 900, 'hero foot below fold: ' + foot);
  });

  await test('live word rotates without moving the line', async () => {
    const w0 = await page.$eval('#live-word', (e) => e.getBoundingClientRect().width);
    const seen = new Set();
    for (let i = 0; i < 12; i++) { seen.add(await page.textContent('.live__slot')); await page.waitForTimeout(400); }
    const w1 = await page.$eval('#live-word', (e) => e.getBoundingClientRect().width);
    assert(seen.size >= 2, 'word did not change: ' + [...seen]);
    assert(Math.abs(w0 - w1) < 1, `slot width moved ${w0} -> ${w1}`);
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

  await test('two data stories with real images', async () => {
    assert((await page.$$('.story')).length === 2, 'stories');
    await jump(page, '#stories');
    await page.waitForTimeout(500);
    const ok = await page.$$eval('.story img', (i) => i.every((x) => x.complete && x.naturalWidth > 0));
    assert(ok, 'story image not loaded');
  });

  await test('work rows: five, each a case link', async () => {
    const hrefs = await page.$$eval('#cases a', (a) => a.map((x) => x.getAttribute('href')));
    assert(hrefs.length === 5 && hrefs.every((h) => h.startsWith('#case-')), hrefs.join());
  });

  await test('flow diagram draws wires and packets reach the outputs', async () => {
    await jump(page, '#flow');
    assert((await page.$$('#wires path')).length === 7, 'wires');
    await page.waitForSelector('.out.is-hit', { timeout: 4000 });
  });

  await test('statement lights word by word on scroll', async () => {
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, document.getElementById('method').offsetTop - innerHeight); });
    await page.waitForTimeout(100);
    const before = await page.$$eval('#statement .w.on', (w) => w.length);
    await page.evaluate(() => scrollTo(0, document.getElementById('method').offsetTop));
    await page.waitForTimeout(100);
    const after = await page.$$eval('#statement .w.on', (w) => w.length);
    assert(after > before, `${before} -> ${after}`);
  });

  await test('six roles, the first marked now', async () => {
    assert((await page.$$('.role')).length === 6, 'roles');
    const t = await page.textContent('.role--now h3');
    assert(/Founder's Office/.test(t), t);
  });

  await test('tool icons load', async () => {
    await jump(page, '.tools');
    await page.waitForTimeout(300);
    const ok = await page.$$eval('.tools img', (i) => i.length === 9 && i.every((x) => x.complete && x.naturalWidth > 0));
    assert(ok, 'icon missing');
  });

  await test('case dialog opens from a row, closes and clears the hash', async () => {
    await jump(page, '#cases');
    await page.click('#cases a >> nth=0');
    await page.waitForSelector('#case[open]');
    assert(/Executive Business Intelligence/.test(await page.textContent('#case-title')), 'title');
    assert(page.url().includes('#case-executive-bi-platform'), page.url());
    await page.click('#case-close');
    await page.waitForFunction(() => !document.getElementById('case').open && !location.hash, null, { timeout: 2000 });
  });

  await test('story opens with its chart gallery; Escape closes', async () => {
    await jump(page, '.story');
    await page.click('.story >> nth=0');
    await page.waitForSelector('#case[open]');
    const n = await page.$$eval('.case__gallery img', (i) => i.length);
    assert(n === 10, 'gallery images ' + n);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('case').open);
  });

  await test('mega menu opens, lists cases, closes on Escape', async () => {
    await page.evaluate(() => scrollTo(0, 0));
    await page.click('#work-trigger');
    assert(await page.isVisible('#mega'), 'hidden');
    assert((await page.$$('#mega-work a')).length === 5, 'work links');
    await page.keyboard.press('Escape');
    assert(!(await page.isVisible('#mega')), 'still open');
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
  await test('reduced motion holds the first word and lights the statement', async () => {
    await calm.waitForTimeout(2600);
    assert((await calm.textContent('.live__slot')) === 'dashboards', 'word moved');
    assert(await calm.$$eval('#statement .w', (w) => w.every((x) => x.classList.contains('on'))), 'statement dim');
  });

  for (const [w, h] of [[390, 844], [820, 1180]]) {
    const p = await open({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 });
    await test(`no horizontal overflow at ${w}`, async () => {
      const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(o <= 0, 'overflow ' + o);
    });
    await test(`hero fits one screen at ${w}`, async () => {
      const foot = await p.$eval('.hero__foot', (e) => e.getBoundingClientRect().bottom);
      assert(foot <= h, 'foot at ' + foot);
    });
    if (w === 390) {
      await test('phone menu opens and links work', async () => {
        await p.click('#menu-trigger');
        assert(await p.isVisible('#mega'), 'menu hidden');
        await p.click('#mega a[href="#experience"]');
        assert(!(await p.isVisible('#mega')), 'menu still open');
      });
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
