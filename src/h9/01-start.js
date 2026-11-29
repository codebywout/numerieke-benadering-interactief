/* =====================================================================
   Hoofdstuk 9 · stap 1: Overzicht
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   1. Overzicht
   ================================================================= */
lessons.push({
  id: 'h9-start', title: 'Waar gaat dit hoofdstuk over?',
  lead: 'Hoe bereken je eigenwaarden van een matrix, en waarom is dat moeilijker dan het lijkt?',
  build(root) {
    const T = ui.term;
    add(root, tex`<div class="prose">
<p>Dit hoofdstuk gaat over het berekenen van de ${T('eigenwaarde', 'eigenwaarden')} en ${T('eigenvector', 'eigenvectoren')} van een vierkante matrix \(A\) met \(m\) rijen en kolommen. Welke aanpak je kiest, hangt af van twee vragen: hoe groot is de matrix, en heb je alle eigenwaarden nodig of maar enkele?</p>
<h2>Twee situaties, twee delen</h2>
<p><b>§9.1 · Enkele eigenwaarden van een heel grote matrix.</b> Denk aan een matrix met miljoenen rijen, zoals de grote grafen uit hoofdstuk 8. Alle eigenwaarden berekenen is dan onhaalbaar, en meestal heb je er ook maar een paar nodig, bijvoorbeeld de grootste. De methodes uit dit deel (de methode van de machten, deelruimte-iteratie, Arnoldi en Lanczos) passen de matrix zelf nooit aan. Ze gebruiken haar alleen om ${T('matvec', 'matrix-vectorproducten')} \(Ax\) te berekenen.</p>
<p><b>§9.2 · Alle eigenwaarden van een kleinere matrix.</b> Tot ongeveer duizend rijen kan je wel alle eigenwaarden berekenen. Het standaardalgoritme, het impliciet verschoven QR-algoritme, vormt de matrix stap voor stap om met ${T('orthogonaal', 'orthogonale transformaties')}. Je gebruikt het ook in §9.1, om het kleine eigenwaardenprobleem op te lossen dat daar overblijft.</p>
<h2>Waarom enkel \(Ax\) bij een grote matrix?</h2>
<p>Omdat \(Ax\) veel goedkoper is dan de matrix omvormen, zoals een ${T('qr')} dat doet. Kies hieronder een grootte en kijk hoe snel het verschil oploopt, zeker bij een ${T('ijl', 'ijle matrix')}.</p></div>`);
    const d = ui.demo(root, 'Rekenkost', 'Rekentijd van \\(Ax\\) en QR',
      'De tijdsas is logaritmisch: elke streep verder op de as is een veelvoud van de vorige tijd. Aannames: \\(2m^2\\) bewerkingen voor \\(Ax\\) bij een volle matrix (\\(10m\\) bij de ijle), \\(4m^3\\) voor QR, en \\(10^{10}\\) bewerkingen per seconde.');
    let m = 1e4, nnz = 0;
    const nl = (v, sig = 2) => v.toLocaleString('nl-BE', { maximumSignificantDigits: sig });
    const kort = s => s < 1e-3 ? `${nl(s * 1e6)} µs` : s < 1 ? `${nl(s * 1e3)} ms` : s < 60 ? `${nl(s)} s`
      : s < 3600 ? `${nl(s / 60)} min` : s < 86400 ? `${nl(s / 3600)} uur` : s < 3.15e7 ? `${nl(s / 86400)} dagen` : `${nl(s / 3.15e7)} jaar`;
    const keer = r => r >= 1e9 ? `${nl(r / 1e9)} miljard` : r >= 1e6 ? `${nl(r / 1e6)} miljoen` : nl(r);
    const macht = v => { const e = Math.floor(Math.log10(v)), mnt = v / 10 ** e; return `${Math.abs(mnt - 1) < 1e-9 ? '' : nl(mnt) + '·'}10<sup>${e}</sup>`; };
    const seg = (label, opts, cur, onPick) => {
      const node = el(`<div class="seg-row"><span class="seg-label">${label}</span><div class="seg" role="group" aria-label="${label}">${opts.map(o => `<button type="button" data-v="${o.v}" aria-pressed="${o.v === cur}">${o.t}</button>`).join('')}</div></div>`);
      node.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', node).forEach(x => x.setAttribute('aria-pressed', x === b)); onPick(+b.dataset.v); });
      return node;
    };
    d.appendChild(seg('Grootte m', [1e2, 1e3, 1e4, 1e5, 1e6].map(v => ({ v, t: v.toLocaleString('nl-BE') })), m, v => { m = v; draw(); }));
    d.appendChild(seg('Matrix', [{ v: 0, t: 'vol' }, { v: 5, t: 'ijl: 5 niet-nullen per rij' }], nnz, v => { nnz = v; draw(); }));
    const out = add(d, '<div class="tl-wrap"></div>');
    // één gemeenschappelijke, logaritmische tijdsas van 0,1 µs tot 30 jaar
    const LO = -7, HI = 9, pos = s => 100 * (Math.log10(s) - LO) / (HI - LO);
    const TICKS = [[1e-6, '1 µs', ''], [1e-3, '1 ms', ''], [1, '1 s', ''], [60, '1 min', 'opt'], [3600, '1 uur', ''], [86400, '1 dag', 'opt'], [3.15e7, '1 jaar', '']];
    const grid = TICKS.map(([s]) => `<span class="tl-grid" style="left:${pos(s)}%"></span>`).join('');
    const draw = () => {
      const ops = { ax: nnz ? 2 * nnz * m : 2 * m * m, qr: 4 * m ** 3 }, t = { ax: ops.ax / 1e10, qr: ops.qr / 1e10 };
      const xa = pos(t.ax), xq = pos(t.qr);
      const row = (k, naam, wat) => `<div class="tl-row tl-${k}">
          <div class="tl-lab"><span class="tl-name">${naam}</span><span class="tl-desc">${wat}</span></div>
          <div class="tl-track">${grid}<div class="tl-bar" style="width:${pos(t[k])}%"></div></div>
          <div class="tl-val">${kort(t[k])}</div></div>`;
      out.innerHTML = `<div class="tl" role="img" aria-label="Ax duurt ${kort(t.ax)}, QR duurt ${kort(t.qr)}: QR is ${keer(ops.qr / ops.ax)} keer trager">
          ${row('ax', 'Ax', 'één product')}
          ${row('qr', 'QR', 'één factorisatie')}
          <div class="tl-row tl-ratio-row"><div></div>
            <div class="tl-track tl-plain"><div class="tl-ratio" style="left:${xa}%;width:${xq - xa}%"><span>${keer(ops.qr / ops.ax)} × trager</span></div></div><div></div></div>
          <div class="tl-row tl-axis-row"><div></div>
            <div class="tl-axis">${TICKS.map(([s, lab, c]) => `<span class="tl-tick ${c}" style="left:${pos(s)}%">${lab}</span>`).join('')}</div><div></div></div>
        </div>`;
      ui.typeset(out);
    };
    draw();
    add(root, tex`<div class="prose"><h2>Waarom is elk algoritme iteratief?</h2>
<p>Een stelsel \(Ax=b\) los je op met een ${T('direct', 'directe methode')}: Gauss-eliminatie geeft na een vast aantal optellingen, vermenigvuldigingen en delingen het exacte antwoord. Voor eigenwaarden bestaat zo'n methode niet.</p>
<p>De eigenwaarden van \(A\) zijn namelijk de nulpunten van de ${T('karveelterm')}, een veelterm van graad \(m\). Voor graad 2 ken je de abc-formule, en voor graad 3 en 4 bestaan er ook (ingewikkelde) formules met wortels. Vanaf graad 5 bestaat zo'n formule niet meer, en dat geldt dus ook voor eigenwaarden:</p></div>`);
    add(root, B('stelling', '9.0.1', tex`<p>Voor elke \(m\ge 5\) bestaat er een matrix \(A\in\mathbb{Q}^{m\times m}\) met een reële eigenwaarde \(r\) die <em>niet</em> uitgedrukt kan worden in termen van rationale getallen en de bewerkingen optellen, aftrekken, vermenigvuldigen, delen en het nemen van \(\sqrt[k]{\cdot}\), \(k\in\mathbb{N}\).</p>`, 'adaptatie van Theorem 25.1 uit [TB97]'));
    add(root, tex`<p class="prose">Elk eigenwaardenalgoritme werkt daarom ${T('iteratief')}: het maakt een reeks benaderingen die steeds dichter bij de echte eigenwaarde komen, en stopt zodra de benadering nauwkeurig genoeg is. De kunst is om dat met zo weinig mogelijk stappen te doen.</p>`);
    add(root, tex`<div class="prose"><h2>Notatie die we overal gebruiken</h2>
<p>In de uitleg (niet in de algoritmes zelf) veronderstellen we dat \(A\) ${T('diagonaliseerbaar')} is:</p>
$$A = XDX^{-1},\quad X=[x_1\ \cdots\ x_m],\quad D=\operatorname{diag}(\lambda_1,\dots,\lambda_m) \tag{9.1}$$
<p>De kolommen \(x_i\) van \(X\) zijn de eigenvectoren, en op de diagonaal van \(D\) staan de bijhorende eigenwaarden \(\lambda_i\). We nummeren ze van groot naar klein volgens hun ${T('modulus')}, de absolute waarde \(|\lambda|\):</p>
$$|\lambda_1|\ge|\lambda_2|\ge\cdots\ge|\lambda_m| \tag{9.2}$$
<p>De eerste, \(\lambda_1\), heet de ${T('dominant')}.</p></div>`);
    ui.quiz(root, { q: 'Waarom vermijden de methodes van §9.1 transformaties zoals een QR-factorisatie van de matrix?',
      opts: ['Omdat die numeriek onstabiel zijn.', 'Omdat ze voor zeer grote matrices te duur zijn: \\(\\sim 4m^3\\) tegenover \\(\\sim 2m^2\\) voor een matrix-vectorproduct.', 'Omdat ze de eigenwaarden veranderen.'],
      correct: 1, why: 'Orthogonale transformaties zijn juist zeer stabiel en (als gelijkvormigheidstransformatie) bewaren ze de eigenwaarden. Het probleem is de kost: kubisch in \\(m\\), en bij ijle matrices gaat bovendien de ijlheid verloren.' });
  },
});
