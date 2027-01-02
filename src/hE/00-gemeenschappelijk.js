/* =====================================================================
   Examenvragen · gemeenschappelijke hulpmiddelen
   Eén stap per hoofdstuk. Elke vraag: opgave met deelvragen, en per
   deelvraag een uitgewerkte oplossing die je openklikt.
   ===================================================================== */
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const lessons = [];
const LETTERS = 'abcdefghij';

/* v = { titel, stem, delen: [{ q, a }], les: [[lesId, tekst], …] }
   a mag een functie zijn: die loopt pas bij het opbouwen van de stap (nodig voor ui.plot).
   Een deel zonder q is een vraag zonder deelvragen: enkel de knop om de oplossing te openen. */
/* Een '<' in een formule zou de HTML-parser als begin van een tag lezen: zet het om naar \lt */
const mathSafe = h => h.replace(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/g, m => m.replace(/</g, '\\lt ').replace(/>/g, '\\gt '));
const opsom = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1];

function examVraag(root, v) {
  add(root, `<div class="prose"><h2>${v.titel}</h2></div>`);
  const delen = v.delen.map((d, i) => `<li class="exq-part">${d.q ? `<div class="exq-q"><span class="exq-l" aria-hidden="true">${LETTERS[i]}</span><div>${mathSafe(d.q)}</div></div>` : ''}<details class="exq-a"><summary><span class="chev" aria-hidden="true"></span>${d.q ? `Toon oplossing ${LETTERS[i]}` : 'Toon oplossing'}</summary><div class="exq-body voorbeeld vb">${mathSafe(typeof d.a === 'function' ? d.a() : d.a)}</div></details></li>`).join('');
  const les = v.les ? `<p class="exq-les">Meer uitleg in de stappen ${opsom(v.les.map(([id, t]) => `<a href="#${id}">${t}</a>`))}.</p>` : '';
  add(root, `<section class="exq"><div class="exq-stem">${mathSafe(v.stem)}</div><ol class="exq-parts">${delen}</ol>${les}</section>`);
}

/* Eén stap met alle examenvragen van een hoofdstuk, gevolgd door de zelfgemaakte oefenvragen uit 01-oefenvragen.js */
function examLes({ id, title, lead, intro, vragen }) {
  const oefen = OEFEN[id] || [];
  lessons.push({
    id, title, lead: lead + (oefen.length ? ` Daarna ${oefen.length === 1 ? 'volgt één zelfgemaakte oefenvraag' : `volgen ${['twee', 'drie', 'vier'][oefen.length - 2]} zelfgemaakte oefenvragen`}.` : ''),
    build(root) {
      if (intro) add(root, `<div class="prose">${intro}</div>`);
      vragen.forEach(v => examVraag(root, v));
      oefen.forEach(v => examVraag(root, { ...v, stem: '<p class="exq-eigen">Zelfgemaakt in examenstijl, geen vraag uit een vorig examen</p>' + v.stem }));
    },
  });
}

/* Kleine meetkundige figuur: inhoud in een viewBox van b × h, met pijlpunten per kleur */
function schets(b, h, aria, inhoud, cap) {
  const id = 'ps' + Math.random().toString(36).slice(2, 8);
  const kop = { a: 'var(--accent)', w: 'var(--warm)', h: 'var(--hot)' };
  const defs = Object.entries(kop).map(([k, c]) => `<marker id="${id}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('');
  const o = {
    pijl: (x1, y1, x2, y2, k, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${kop[k]}" stroke-width="2.4"${dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#${id}${k})"/>`,
    lijn: (x1, y1, x2, y2, c = 'var(--muted)', dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5"${dash ? ' stroke-dasharray="5 4"' : ''}/>`,
    punt: (x, y, c = 'var(--ink)') => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`,
    tekst: (x, y, s, c = 'var(--ink)', anker = 'start') => `<text x="${x}" y="${y}" text-anchor="${anker}" font-size="14" fill="${c}">${s}</text>`,
  };
  return `<figure class="fig-plot"><svg viewBox="0 0 ${b} ${h}" width="${b}" style="max-width:100%;display:block;margin:auto" role="img" aria-label="${aria}"><defs>${defs}</defs>${inhoud(o)}</svg><figcaption>${cap}</figcaption></figure>`;
}

/* Pseudocode als vaste blok (ui.algo geeft een knoop terug, hier als HTML) */
const algo = (title, lines) => ui.algo(title, lines).outerHTML;

/* Genormaliseerde B-spline N_{i,k+1}(x) via de recursie (5.27), knopen t (array), i = index in t */
function bspl(t, i, k, x) {
  if (k === 0) return t[i] <= x && x < t[i + 1] ? 1 : 0;
  const a = t[i + k] > t[i] ? (x - t[i]) / (t[i + k] - t[i]) * bspl(t, i, k - 1, x) : 0;
  const b = t[i + k + 1] > t[i + 1] ? (t[i + k + 1] - x) / (t[i + k + 1] - t[i + 1]) * bspl(t, i + 1, k - 1, x) : 0;
  return a + b;
}
const range = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
const KLEUR = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)'];
