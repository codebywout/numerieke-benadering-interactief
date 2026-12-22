/* =====================================================================
   Oefenzittingen · gemeenschappelijke hulpmiddelen
   Eén stap per oefenzitting. Elke opgave: de opgave met deelvragen, en
   per deelvraag een uitgewerkte oplossing die je openklikt (zelfde vorm
   als de examenvragen in hoofdstuk E).
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const lessons = [];
const LETTERS = 'abcdefghij';

/* Een '<' in een formule zou de HTML-parser als begin van een tag lezen: zet het om naar \lt */
const mathSafe = h => h.replace(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/g, m => m.replace(/</g, '\\lt ').replace(/>/g, '\\gt '));
const opsom = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1];

/* MATLAB-code als vast blok. De backslash wordt een entiteit, zodat mathSafe en MathJax
   in A\b of R\(Q'*b) geen formule zien. Insprong van de bron wordt weggehaald. */
function code(src, titel) {
  const lines = src.replace(/\r\n?/g, '\n').replace(/^\n+|\s+$/g, '').split('\n');
  const ind = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  const body = lines.map(l => l.slice(ind)).join('\n')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\\/g, '&#92;').replace(/\$/g, '&#36;');
  return `<figure class="oz-code">${titel ? `<figcaption>${titel}</figcaption>` : ''}<pre><code>${body}</code></pre></figure>`;
}

/* v = { titel, stem, delen: [{ q, a }], les: [[lesId, tekst], …] }
   a mag een functie zijn: die loopt pas bij het opbouwen van de stap (nodig voor ui.plot).
   Een deel zonder q is een opgave zonder deelvragen: enkel de knop om de oplossing te openen. */
function ozVraag(root, v) {
  add(root, `<div class="prose"><h2>${v.titel}</h2></div>`);
  const delen = v.delen.map((d, i) => `<li class="exq-part">${d.q ? `<div class="exq-q"><span class="exq-l" aria-hidden="true">${LETTERS[i]}</span><div>${mathSafe(d.q)}</div></div>` : ''}<details class="exq-a"><summary><span class="chev" aria-hidden="true"></span>${d.q ? `Toon oplossing ${LETTERS[i]}` : 'Toon oplossing'}</summary><div class="exq-body voorbeeld vb">${mathSafe(typeof d.a === 'function' ? d.a() : d.a)}</div></details></li>`).join('');
  const les = v.les ? `<p class="exq-les">Meer uitleg in de stappen ${opsom(v.les.map(([id, t]) => `<a href="#${id}">${t}</a>`))}.</p>` : '';
  add(root, `<section class="exq"><div class="exq-stem">${mathSafe(v.stem)}</div><ol class="exq-parts">${delen}</ol>${les}</section>`);
}

/* Eén stap met alle opgaves van een oefenzitting */
function ozLes({ id, title, lead, intro, vragen }) {
  lessons.push({
    id, title, lead,
    build(root) {
      if (intro) add(root, `<div class="prose">${intro}</div>`);
      vragen.forEach(v => ozVraag(root, v));
    },
  });
}

/* Kleine hulpmiddelen voor de figuren */
const range = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
const KLEUR = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)'];
const fig = (plot, cap) => `<figure class="fig-plot">${plot}<figcaption>${cap}</figcaption></figure>`;
/* Chebyshev-veeltermen T_0..T_n in x */
function cheb(x, n) { const T = [1, x]; for (let k = 2; k <= n; k++) T.push(2 * x * T[k - 1] - T[k - 2]); return T.slice(0, n + 1); }
const chebEval = (c, x) => cheb(x, c.length - 1).reduce((s, t, k) => s + c[k] * t, 0);
/* vaste pseudo-toevalsgetallen (normaal verdeeld), zodat een figuur bij elk bezoek dezelfde is */
function rand01(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
}
function randn(seed) {
  const u = rand01(seed);
  return () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
}
