/* Test van de gebouwde site (dist/index.html): alle lessen op vier breedtes, en de bediening van het venster.
   Gebruik: node build.js --standalone && node test/venster.js
   Playwright is enkel voor deze test nodig. MATHJAX_DIR wijst naar een lokale kopie van het pakket mathjax (3.2.2). */
const fs = require('fs'), path = require('path');
const laad = () => { for (const p of ['playwright', path.join(path.dirname(process.execPath), '../lib/node_modules/playwright')]) { try { return require(p); } catch { /* volgende plaats */ } } console.error('Playwright niet gevonden: npm install -g playwright'); process.exit(2); };
const { chromium } = laad(), html = fs.readFileSync(path.join(__dirname, '../dist/index.html')), MJ = process.env.MATHJAX_DIR;
let mis = 0, goed = 0;
const ok = (v, naam, extra = '') => { if (v) goed++; else { mis++; console.log(`FOUT  ${naam} ${extra}`); } };

async function open(browser, { w = 1440, h = 900, donker = false, gsm = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: donker ? 'dark' : 'light', hasTouch: gsm, isMobile: gsm, permissions: ['clipboard-read', 'clipboard-write'] });
  await ctx.route('**/*', r => {
    const u = r.request().url(), mj = u.split('mathjax@3.2.2/')[1];
    if (u.startsWith('http://localhost/')) return r.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    if (mj && MJ) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(path.join(MJ, mj)) });
    return mj ? r.continue() : r.abort();
  });
  const p = await ctx.newPage(); p.fouten = [];
  p.on('pageerror', e => p.fouten.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) p.fouten.push(m.text()); });
  p.ga = async id => { await p.evaluate(i => { location.hash = i; }, id); await p.waitForTimeout(80); await p.evaluate(() => MathJax.startup.promise); };
  p.is = (sel, fn, arg) => p.$eval(sel, fn, arg).catch(() => null);
  await p.goto('http://localhost/'); await p.waitForFunction(() => window.MathJax && MathJax.typesetPromise);
  return p;
}

/* elke les laadt zonder fouten en past op het scherm */
async function lessen(browser, opt) {
  const p = await open(browser, opt), naam = `${opt.w}px${opt.donker ? ' donker' : ''}`;
  const ids = await p.evaluate(() => App.chapterOrder().flatMap(c => c.lessons.map(l => l.id)));
  for (const id of ['', 'instellingen', ...ids]) {
    await p.ga(id);
    const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, mj: document.querySelectorAll('mjx-merror, [data-mjx-error]').length, h1: !!document.querySelector('#content h1'), stuk: /kon niet geladen worden/.test(document.querySelector('#content').textContent) }));
    ok(r.over <= 0 && !r.mj && r.h1 && !r.stuk, `${naam} les ${id || 'overzicht'}`, JSON.stringify(r));
  }
  ok(!p.fouten.length, `${naam} geen scriptfouten`, p.fouten.slice(0, 3).join(' | '));
  await p.context().close();
}

async function bediening(browser) {
  const p = await open(browser), k = p.keyboard, hash = () => p.evaluate(() => location.hash.slice(1)), foc = f => p.evaluate(f);
  // thema en instellingen blijven bewaard
  await p.click('#themeBtn'); ok(await foc(() => document.documentElement.dataset.theme) === 'dark', 'themaknop zet donker');
  await p.ga('instellingen');
  await p.click('[data-i="thema"] [data-v="light"]'); await k.press('ArrowRight'); ok(await foc(() => document.documentElement.dataset.theme) === 'dark', 'thema kiezen met pijltjes');
  await p.click('[data-i="tekst"] [data-v="groot"]'); await p.click('.ik [role="switch"]');
  await p.reload(); await p.waitForFunction(() => window.MathJax && MathJax.typesetPromise);
  ok(await foc(() => { const d = document.documentElement.dataset; return d.theme === 'dark' && d.tekst === 'groot' && d.beweging === 'uit'; }), 'instellingen bewaard na herladen');
  ok(await p.is('[data-i="tekst"] [data-v="groot"]', b => b.getAttribute('aria-checked')) === 'true', 'gekozen tekstgrootte aangeduid');
  await p.click('[data-i="thema"] [data-v="systeem"]'); ok(await foc(() => !document.documentElement.dataset.theme), 'thema volgt het systeem');
  await p.click('[data-i="tekst"] [data-v="normaal"]');
  // navigatiepaneel
  await p.ga('h2-givens');
  ok(await p.is('.nv-stappen .nu a', a => a.getAttribute('aria-current')) === 'page', 'actieve stap aangeduid');
  await p.focus('.nv-stappen .nu a'); await k.press('ArrowLeft'); ok(await foc(() => document.activeElement.dataset.nv) === 'h2', 'pijl links naar hoofdstuk');
  await k.press('ArrowLeft'); ok(await p.is('[data-nv="k-h2"]', b => b.getAttribute('aria-expanded')) === 'false', 'pijl links klapt dicht');
  await k.press('ArrowRight'); await k.press('ArrowDown'); ok((await foc(() => document.activeElement.dataset.nv)).startsWith('h2-'), 'pijl rechts en omlaag naar eerste stap');
  ok(await hash() === 'h2-givens', 'pijltjes in het paneel wisselen niet van les');
  await p.click('#menuBtn'); ok(await foc(() => document.body.classList.contains('nav-smal')), 'paneel klapt in'); await p.reload(); await p.waitForFunction(() => window.MathJax && MathJax.typesetPromise);
  ok(await foc(() => document.body.classList.contains('nav-smal')), 'ingeklapt paneel bewaard'); await p.click('#menuBtn');
  // contextmenu met muis en toetsenbord
  await p.click('[data-les="h2-givens"] a', { button: 'right' }); ok(await p.is('.menu', () => true), 'contextmenu met de rechtermuisknop');
  await k.press('Escape'); ok(!await p.$('.menu'), 'Esc sluit het menu');
  await p.focus('[data-les="h2-givens"] a'); await k.press('Shift+F10'); ok(await p.is('.menu', m => m.contains(document.activeElement)), 'contextmenu met Shift+F10'); await k.press('Escape');
  ok(await foc(() => document.activeElement.dataset.nv) === 'h2-givens', 'focus terug na het menu');
  // status via de knop in de opdrachtbalk
  await p.click('#statusBtn'); await p.click('.menu button:has-text("Gedaan")');
  ok(await foc(() => App.status('h2-givens')) === 'done' && await p.$('[data-les="h2-givens"] .nv-st.done'), 'status gedaan');
  await p.click('#statusBtn'); await p.click('#statusBtn'); ok(!await p.$('.menu'), 'statusknop opent en sluit');
  // pijltjestoetsen tussen lessen
  await p.evaluate(() => document.activeElement.blur()); const van = await hash(); await k.press('ArrowRight'); await p.waitForTimeout(150); ok(await hash() !== van, 'pijl rechts volgende les');
  await k.press('ArrowLeft'); await p.waitForTimeout(150); ok(await hash() === van, 'pijl links vorige les');
  // zoeken
  await k.press('/'); ok(await foc(() => Zoek.isOpen() && document.activeElement === Zoek.inp), '/ opent zoeken'); await k.type('chebyshev'); await p.waitForSelector('.sr-hit', { timeout: 60000 });
  await k.press('ArrowDown'); await k.press('Enter'); await p.waitForTimeout(200); ok(!await foc(() => Zoek.isOpen()) && await hash() !== van, 'zoekresultaat openen');
  await k.press('Control+k'); await k.type('qqxxzz'); await p.waitForTimeout(500); ok(!await p.$('.sr-hit') && (await p.textContent('.sr-list')).trim().length > 0, 'lege zoekopdracht toont een melding'); await k.press('Escape'); ok(!await foc(() => Zoek.isOpen()), 'Esc sluit zoeken');
  // quiz, bewaren en wissen via de dialoog
  await p.ga('h1-ex'); await p.click('.quiz button.opt'); ok(await foc(() => Object.keys(store.get('ans', {})).length) === 1, 'antwoord bewaard');
  await p.ga('instellingen'); await p.click('[data-act="all-reset"]'); ok(await foc(() => document.activeElement.textContent) === 'Annuleren', 'dialoog zet de focus op Annuleren');
  await k.press('Escape'); ok(!await p.$('dialog') && await foc(() => App.status('h2-givens')) === 'done', 'annuleren wist niets');
  await p.click('[data-act="all-reset"]'); await p.click('dialog .gevaar'); ok(await foc(() => App.status('h2-givens')) === 'todo' && await p.$('.melding'), 'alles wissen en melding');
  // beginscherm
  await p.ga(''); await p.click('.hc-tog'); ok(await p.is('.hc-panel:not([hidden])', () => true), 'hoofdstuk openklappen'); await p.click('.hc-panel:not([hidden]) [data-act="ch-done"]');
  ok(+await p.is('.ring', r => r.getAttribute('aria-valuenow')) > 0, 'hoofdstuk gedaan telt mee'); await p.click('.hc-panel:not([hidden]) [data-act="ch-reset"]'); await p.click('dialog .gevaar'); ok(+await p.is('.ring', r => r.getAttribute('aria-valuenow')) === 0, 'hoofdstuk resetten');
  // aflezen in een grafiek, speler, kopieerknop
  await p.ga('h1-ex'); const g = await p.$('.plot-box svg.plot'); await g.scrollIntoViewIfNeeded(); await p.waitForTimeout(150); const b = await g.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.move(b.x + b.width / 2 + 3, b.y + b.height / 2); ok(await p.$('.plot-tip'), 'aflezing bij de muis'); await p.mouse.move(5, 5); ok(!await p.$('.plot-tip'), 'aflezing verdwijnt');
  await p.ga('h2-givens'); const sp = await p.$('.player'); await sp.scrollIntoViewIfNeeded(); await p.waitForTimeout(200); const t0 = await sp.textContent(); await (await sp.$('[data-a="next"]')).click(); ok(await sp.textContent() !== t0, 'speler gaat vooruit'); await k.press('ArrowLeft'); ok(await sp.textContent() === t0, 'speler terug met pijltje');
  await p.ga('hO-oz1'); const cp = await p.evaluate(() => { const c = document.querySelector('.copy-btn'); if (c) { for (let d = c.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; c.click(); } return c && c.parentElement.querySelector('code').textContent; }); await p.waitForTimeout(150); ok(cp && await foc(() => navigator.clipboard.readText()) === cp, 'code kopiëren');
  // verwijzing
  await p.ga('h2-gram-schmidt'); const x = await p.$('.lesson a.xref'); if (x) { await x.scrollIntoViewIfNeeded(); await x.hover(); await p.waitForTimeout(500); ok(await p.is('.xpop', e => !e.hidden && e.offsetHeight > 0), 'voorvertoning van een verwijzing'); }
  ok(!p.fouten.length, 'bediening zonder scriptfouten', p.fouten.slice(0, 3).join(' | ')); await p.context().close();

  const m = await open(browser, { w: 390, h: 844, gsm: true }); await m.ga('h2-givens'); ok(await m.is('.skip', e => e.getBoundingClientRect().bottom <= 0), 'gsm: overslaan-knop verborgen');
  await m.tap('#menuBtn'); await m.waitForTimeout(350); ok(await m.is('#sidebar', s => s.classList.contains('open') && s.getBoundingClientRect().left >= 0), 'gsm: menu open'); await m.tap('.scrim', { position: { x: 380, y: 400 } }); ok(!await m.is('#sidebar', s => s.classList.contains('open')), 'gsm: tik ernaast sluit');
  await m.tap('#menuBtn'); await m.waitForTimeout(350); await m.tap('.nv-voet a'); await m.waitForTimeout(300); ok(await m.evaluate(() => location.hash) === '#instellingen' && !await m.is('#sidebar', s => s.classList.contains('open')), 'gsm: menu sluit na kiezen');
  ok(!m.fouten.length, 'gsm zonder scriptfouten', m.fouten.join(' | ')); await m.context().close();
}

(async () => {
  const b = await chromium.launch(), deel = process.argv[2]; // 'bediening' of 'lessen': enkel dat deel
  if (deel !== 'lessen') await bediening(b);
  if (deel !== 'bediening') await Promise.all([{ w: 390, h: 844, donker: true }, { w: 768, h: 1024 }, { w: 1024, h: 768 }, { w: 1920, h: 1080, donker: true }].map(o => lessen(b, o)));
  await b.close(); console.log(`${goed} controles goed, ${mis} fout`); process.exit(mis ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
