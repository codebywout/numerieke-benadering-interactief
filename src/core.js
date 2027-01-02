/* =====================================================================
   core.js — het "geraamte" van de cursussite:
   - COURSE: de inhoudstafel van de hele cursus
   - registerChapter(): elk hoofdstuk (bv. ch09.js) registreert zijn stappen
   - router op de hash (#h9-machten), zijbalk, voortgang (localStorage)
   - UI-bouwstenen voor lessen: kaders, demo-panelen, matrices, grafieken,
     algoritme-listings, quizvragen
   Een nieuw hoofdstuk toevoegen = een bestand chNN.js schrijven dat
   registerChapter({...}) oproept, en het opnemen in build.js.
   ===================================================================== */

const COURSE = {
  title: 'Numerieke benadering met toepassing in de datawetenschappen',
  short: 'Numerieke benadering',
  parts: [
    { title: 'Inleiding', chapters: [{ num: '1', id: 'h1', title: 'Inleiding' }] },
    { title: 'Deel I · Lineaire benaderingsproblemen', chapters: [
      { id: 'h2', num: '2', title: 'Benadering van vectoren' },
      { id: 'h3', num: '3', title: 'Benaderen van functies' },
      { id: 'h4', num: '4', title: 'Benadering door middel van veeltermen' },
      { id: 'h5', num: '5', title: 'Benaderen door middel van splinefuncties' },
      { id: 'h6', num: '6', title: 'Discrete benadering op basis van meetdata' },
      { id: 'h7', num: '7', title: 'Regularisatietechnieken' } ] },
    { title: 'Deel II · Data, grafen en eigenwaarden', chapters: [
      { id: 'h8', num: '8', title: 'Grafen en eigenwaarden in datawetenschappen' },
      { num: '9', title: 'Eigenwaardenalgoritmes', id: 'h9' } ] },
    { title: 'Deel III · Niet-lineaire benaderingsproblemen', chapters: [
      { num: '10', id: 'h10', title: 'Niet-lineaire benaderingsproblemen' },
      { id: 'h11', num: '11', title: 'Optimalisatie-algoritmes' },
      { id: 'h12', num: '12', title: 'IJle representaties en benaderingen' } ] },
    { title: 'Deel IV · Appendices', chapters: [
      { id: 'hA', num: 'A', title: 'Vectoren en matrices' },
      { id: 'hB', num: 'B', title: 'Conditie en stabiliteit' } ] },
    { title: 'Examenvoorbereiding', chapters: [
      { id: 'hO', num: 'O', title: 'Oefenzittingen, met oplossing' },
      { id: 'hE', num: 'E', title: 'Vragen uit vorige examens en oefenvragen, met oplossing' } ] },
  ],
};

/* Woordenlijst voor de uitlegballonnen (ui.term). LaTeX mag, met \( \). */
const GLOSSARY = {
  eigenwaarde: { t: 'eigenwaarde', d: String.raw`Een getal \(\lambda\) waarvoor er een vector \(x\neq 0\) bestaat met \(Ax=\lambda x\). De matrix rekt die vector enkel uit (of krimpt of keert hem om) met factor \(\lambda\), zonder zijn richting te veranderen.` },
  eigenvector: { t: 'eigenvector', d: String.raw`Een vector \(x\neq 0\) met \(Ax=\lambda x\). Het is een richting die \(A\) niet verandert, alleen de lengte.` },
  matvec: { t: 'matrix-vectorproduct', d: String.raw`Het product \(Ax\) van de matrix met één vector. Elke rij van \(A\) wordt met \(x\) vermenigvuldigd, wat ongeveer \(2m^2\) bewerkingen kost voor een volle \(m\times m\) matrix.` },
  orthogonaal: { t: 'orthogonale transformatie', d: String.raw`Vermenigvuldigen met een matrix \(Q\) waarvoor \(Q^*Q=I\), zoals een rotatie of spiegeling. Lengtes en hoeken blijven behouden, en \(Q^*AQ\) heeft dezelfde eigenwaarden als \(A\).` },
  qr: { t: 'QR-factorisatie', d: String.raw`Een matrix schrijven als \(A=QR\) met \(Q\) orthogonaal en \(R\) bovendriehoeks (hoofdstuk 2). Kost ongeveer \(4m^3\) bewerkingen voor een volle \(m\times m\) matrix.` },
  ijl: { t: 'ijle matrix', d: String.raw`Een matrix waarvan bijna alle elementen nul zijn. Je bewaart alleen de niet-nullen, en \(Ax\) kost dan ongeveer 2 bewerkingen per niet-nul element.` },
  karveelterm: { t: 'karakteristieke veelterm', d: String.raw`\(p_A(\lambda)=\det(\lambda I-A)\), een veelterm van graad \(m\). Zijn nulpunten zijn precies de eigenwaarden van \(A\).` },
  cayley: { t: 'Cayley-Hamilton', d: String.raw`De stelling van Cayley-Hamilton: elke vierkante matrix is een nulpunt van haar eigen karakteristieke veelterm \(p_A(z)=\det(zI-A)\), dus \(p_A(A)=0\) (de nulmatrix). Voorbeeld: \(A=\left[\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right]\) heeft \(p_A(z)=z^2-4z+3\), en \(A^2-4A+3I=0\). Hier is \(\hat p\) de karakteristieke veelterm van \(H_k\). Daarom is \(\hat p(H_k)=0\), maar niet noodzakelijk \(\hat p(H_m)=0\).` },
  diagonaliseerbaar: { t: 'diagonaliseerbaar', d: String.raw`\(A\) heeft \(m\) lineair onafhankelijke eigenvectoren. Dan kan je \(A\) schrijven als \(XDX^{-1}\) met \(D\) een diagonaalmatrix. Bijna elke matrix is diagonaliseerbaar, en het maakt de analyse veel eenvoudiger.` },
  modulus: { t: 'modulus', d: String.raw`De absolute waarde van een (mogelijk complex) getal, dus de afstand tot 0. Zo is \(|a+bi|=\sqrt{a^2+b^2}\). Voor een reëel getal is dat gewoon \(|x|\), dus \(|-5|=5\). Eigenwaarden kunnen complex zijn, daarom vergelijken we hun modulus.` },
  dominant: { t: 'dominante eigenwaarde', d: String.raw`De eigenwaarde met de grootste modulus, \(\lambda_1\). Als je \(A\) vaak na elkaar toepast, groeit \(\lambda_1^k\) het snelst en overheerst ze alle andere.` },
  iteratief: { t: 'iteratief', d: String.raw`Een methode die een reeks steeds betere benaderingen maakt en stopt zodra die nauwkeurig genoeg is, in plaats van na een vast aantal stappen het exacte antwoord te geven.` },
  direct: { t: 'directe methode', d: String.raw`Een methode die na een vast, eindig aantal bewerkingen het exacte antwoord geeft (op afrondingsfouten na), zoals Gauss-eliminatie voor \(Ax=b\).` },
  rayleigh: { t: 'Rayleigh-quotiënt', d: String.raw`\(r(x)=\dfrac{x^*Ax}{x^*x}\). Is \(x\) een eigenvector, dan geeft dit precies de eigenwaarde. Voor een benaderde eigenvector geeft het een goede schatting van de eigenwaarde.` },
  lineair: { t: 'lineaire convergentie', d: String.raw`De fout wordt elke stap met ongeveer dezelfde factor \(C\lt 1\) vermenigvuldigd, dus \(e_{k+1}\approx C\,e_k\). Je wint per stap een vast aantal correcte cijfers.` },
  kwadratisch: { t: 'kwadratische convergentie', d: String.raw`Als \(e_{k+1}\approx C\,e_k^2\), verdubbelt het aantal correcte cijfers ongeveer elke stap, bijvoorbeeld \(10^{-5}\to10^{-10}\to10^{-20}\).` },
  kubisch: { t: 'kubische convergentie', d: String.raw`Als \(e_{k+1}\approx C\,e_k^3\), verdrievoudigt het aantal correcte cijfers ongeveer elke stap.` },
  factor: { t: 'convergentiefactor', d: String.raw`Het getal \(C\) in \(e_{k+1}\approx C\,e_k\). Hoe kleiner, hoe sneller. Bij \(C=0.1\) win je per stap één correct cijfer, bij \(C=0.9\) heb je ongeveer 22 stappen per cijfer nodig.` },
  verschuiving: { t: 'verschuiving', d: String.raw`Een getal \(\sigma\) (of \(\rho\)) dat je aftrekt, zoals in \(A-\sigma I\). De eigenvectoren blijven dezelfde, de eigenwaarden schuiven op tot \(\lambda_i-\sigma\). Zo kies je welke eigenwaarde dicht bij nul komt te liggen.` },
  orthonormaal: { t: 'orthonormaal', d: String.raw`Vectoren die onderling loodrecht staan (inwendig product 0) en elk lengte 1 hebben.` },
  deelruimte: { t: 'deelruimte', d: String.raw`Een verzameling vectoren die gesloten is onder optellen en vermenigvuldigen met een getal, zoals een vlak door de oorsprong. \(\langle v_1,\dots,v_n\rangle\) is de deelruimte opgespannen door \(v_1,\dots,v_n\), dus alle lineaire combinaties ervan.` },
  gramschmidt: { t: 'Gram-Schmidt', d: String.raw`Vectoren één voor één orthonormaal maken. Trek van elke nieuwe vector zijn componenten volgens de vorige basisvectoren af, en normaliseer wat overblijft (hoofdstuk 2).` },
  krylov: { t: 'Krylov-ruimte', d: String.raw`\(\mathcal{K}_k(A,b)=\langle b,Ab,\dots,A^{k-1}b\rangle\), alle combinaties van de vectoren die de methode van de machten in \(k\) stappen maakt.` },
  ritz: { t: 'Ritz-waarden', d: String.raw`De eigenwaarden van de kleine matrix \(H_k\) uit Arnoldi. Ze benaderen eigenwaarden van \(A\), en worden beter naarmate \(k\) groeit.` },
  hessenberg: { t: 'Hessenberg-matrix', d: String.raw`Een matrix met nullen onder de eerste subdiagonaal (\(h_{ij}=0\) als \(i\gt j+1\)). Ze is bijna bovendriehoeks, want er staat maar één diagonaal extra onder de hoofddiagonaal.` },
  subdiagonaal: { t: 'subdiagonaal', d: String.raw`De diagonaal net onder de hoofddiagonaal, met de elementen \(a_{21},a_{32},\dots,a_{m,m-1}\).` },
  householder: { t: 'Householder-reflectie', d: String.raw`Een spiegeling \(I-2vv^*\) (met \(\|v\|_2=1\)) die een gekozen vector afbeeldt op een veelvoud van \(e_1\). Zo maak je in één keer een hele kolom nullen (hoofdstuk 2).` },
  gelijkvormig: { t: 'gelijkvormig', d: String.raw`\(B=S^{-1}AS\) is gelijkvormig met \(A\). Gelijkvormige matrices hebben dezelfde eigenwaarden. Met \(S=Q\) unitair wordt dat \(B=Q^*AQ\).` },
  unitair: { t: 'unitair', d: String.raw`Een vierkante matrix \(Q\) met \(Q^*Q=I\). De kolommen zijn orthonormaal en \(Q^{-1}=Q^*\). De complexe versie van een orthogonale matrix.` },
  hermitiaans: { t: 'Hermitiaans', d: String.raw`Een matrix met \(A=A^*\), dus gelijk aan haar complex toegevoegde getransponeerde. Voor een reële matrix betekent dat symmetrisch. Alle eigenwaarden zijn dan reëel.` },
  tridiagonaal: { t: 'tridiagonaal', d: String.raw`Een matrix met enkel elementen op de hoofddiagonaal en de twee diagonalen ernaast. De rest is nul.` },
  invariant: { t: 'A-invariante deelruimte', d: String.raw`Een deelruimte \(\mathcal{D}\) met \(A\mathcal{D}\subseteq\mathcal{D}\). Dus \(A\) stuurt elke vector van \(\mathcal{D}\) opnieuw naar \(\mathcal{D}\).` },
  residu: { t: 'residu', d: String.raw`Wat overblijft als je een benadering in de vergelijking invult, hier \((A-\lambda I)q\). Is het residu nul, dan is \((\lambda,q)\) een exact eigenpaar.` },
  projectie: { t: 'orthogonale projectie', d: String.raw`Het dichtstbijzijnde punt in een deelruimte. Op \(\langle q_1,\dots,q_k\rangle\) met orthonormale \(q_i\) is de projectiematrix \(Q_kQ_k^*\).` },
  monisch: { t: 'monisch', d: String.raw`Een veelterm waarvan de coëfficiënt van de hoogste macht 1 is, zoals \(z^k+c_{k-1}z^{k-1}+\dots+c_0\).` },
  spectral: { t: 'spectral mapping theorem', d: String.raw`\(p(A)\) heeft dezelfde eigenvectoren als \(A\), en eigenwaarden \(p(\lambda_1),\dots,p(\lambda_m)\).` },
  bulge: { t: 'bulge', d: String.raw`Niet-nul elementen die tijdelijk onder de subdiagonaal verschijnen en de Hessenberg-vorm verstoren. Het QR-algoritme duwt ze langs de diagonaal naar buiten.` },
  afsplitsen: { t: 'afsplitsen', d: String.raw`Is een subdiagonaalelement (bijna) nul, dan valt de matrix uiteen in twee blokken op de diagonaal. De eigenwaarden van elk blok bereken je dan apart.` },
  blokdriehoeks: { t: 'blok-bovendriehoeks', d: String.raw`Van de vorm \(\begin{bmatrix}S_{11}&S_{12}\\0&S_{22}\end{bmatrix}\). De eigenwaarden zijn die van \(S_{11}\) samen met die van \(S_{22}\).` },
  machineprecisie: { t: 'machineprecisie', d: String.raw`De relatieve nauwkeurigheid van rekenen met kommagetallen in dubbele precisie, ongeveer \(10^{-16}\). Nauwkeuriger kan een computer niet rekenen.` },
  herortho: { t: 'herorthogonalisatie', d: String.raw`Het orthogonaliseren een tweede keer uitvoeren, omdat afrondingsfouten na de eerste keer kleine niet-loodrechte restjes achterlaten.` },
  norm1: { t: '1-norm', d: String.raw`De som van de absolute waarden van de componenten: \(\|\mathbf x\|_1=|x_1|+|x_2|+\dots+|x_n|\). Voor \((4,3)\) is dat \(7\). Ze heet ook de Manhattan-norm, en haar eenheidsbol in het vlak is een ruit.` },
};

/* Woorden in de lestekst die automatisch een uitlegballon krijgen (eerste keer per stap) */
const TERM_WORDS = {
  eigenwaarde: ['eigenwaarden', 'eigenwaarde'], eigenvector: ['eigenvectoren', 'eigenvector'],
  matvec: ['matrix-vectorproducten', 'matrix-vectorproduct'], orthogonaal: ['orthogonale transformaties', 'orthogonale transformatie'],
  qr: ['QR-factorisatie'], ijl: ['ijle matrices', 'ijle matrix'], karveelterm: ['karakteristieke veelterm'],
  diagonaliseerbaar: ['diagonaliseerbaar'], modulus: ['modulus'], dominant: ['dominante eigenwaarde'],
  iteratief: ['iteratief', 'iteratieve'], direct: ['directe methode'], rayleigh: ['Rayleigh-quotiënt'],
  lineair: ['lineaire convergentie'], kwadratisch: ['kwadratische convergentie', 'kwadratisch'], kubisch: ['kubisch'],
  factor: ['convergentiefactor'], verschuiving: ['verschuivingen', 'verschuiving'], orthonormaal: ['orthonormale', 'orthonormaal'],
  deelruimte: ['deelruimte'], gramschmidt: ['Gram-Schmidt'], krylov: ['Krylov-ruimte'], ritz: ['Ritz-waarden', 'Ritz-waarde'],
  hessenberg: ['Hessenberg-matrix', 'Hessenberg-vorm'], subdiagonaal: ['subdiagonaal'],
  householder: ['Householder-reflecties', 'Householder-reflectie', 'Householder-transformaties', 'Householder-transformatie'],
  gelijkvormig: ['gelijkvormigheidstransformatie', 'gelijkvormige', 'gelijkvormig'], unitair: ['unitaire', 'unitair'],
  hermitiaans: ['Hermitiaanse', 'Hermitiaans'], tridiagonaal: ['tridiagonale', 'tridiagonaal'], invariant: ['A-invariante deelruimte'],
  residu: ['residu'], projectie: ['orthogonale projectie'], monisch: ['monische'], spectral: ['spectral mapping theorem'],
  bulge: ['uitstulping', 'bulge'], afsplitsen: ['afsplitsen'], blokdriehoeks: ['blok-bovendriehoeks', 'blokdriehoeks'],
  machineprecisie: ['machineprecisie'], herortho: ['herorthogonalisatie'],
  norm1: ['1-norm'],
};
/* Begrippen die bij elke vermelding een ballon krijgen, niet alleen de eerste keer */
const TERM_ALTIJD = new Set(['norm1']);

const CHAPTERS = {};

/* Oefenles 'Begrip toetsen' aan het einde van elk hoofdstuk (src/hN/98-begrip.js) */
const BEGRIP_LEAD = 'Begrijp je de stof echt, of herken je ze enkel? Deze vragen laten je redeneren en kort rekenen met wat in het hoofdstuk staat.';
const BEGRIP_INTRO = '';
function registerChapter(ch) { CHAPTERS[ch.id] = ch; }
const chapLabel = n => n === 'E' ? 'Examenvragen' : n === 'O' ? 'Oefenzittingen' : (/^[A-Z]$/.test(String(n)) ? 'Bijlage ' : 'Hoofdstuk ') + n;

/* ---------------------------------------------------------------------
   Kleine hulpfuncties
   --------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
/* titel met een macht: e^x wordt eˣ in een kop of in het paneel */
const titel = t => t.replace(/\^(\w)/g, '<sup>$1</sup>');
function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
const tex = String.raw; // inhoud met LaTeX: backslashes blijven staan

const store = {
  get(k, d) { try { const v = localStorage.getItem('nb:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nb:' + k, JSON.stringify(v)); } catch { /* geen opslag: geen probleem */ } },
};

/* Getallen formatteren zoals in de cursus */
function fmt(v, d = 6, mode = 'auto') {
  if (v === undefined || v === null || Number.isNaN(v)) return '·';
  if (mode === 'exp' || (mode === 'auto' && v !== 0 && (Math.abs(v) < 1e-3 || Math.abs(v) >= 1e5)))
    return v.toExponential(Math.max(1, d - 2)).replace(/-/g, '−');
  return v.toFixed(d).replace(/-/g, '−');
}
const fmtC = (z, d = 4) => z.im === 0 || Math.abs(z.im) < 1e-12 ? fmt(z.re, d, 'fix')
  : `${fmt(z.re, d, 'fix')} ${z.im < 0 ? '−' : '+'} ${fmt(Math.abs(z.im), d, 'fix')}i`;

/* ---------------------------------------------------------------------
   UI-bouwstenen
   --------------------------------------------------------------------- */
const ui = {
  typeset(node) {
    ui.xrefs(node);
    if (window.MathJax && MathJax.typesetPromise) {
      return MathJax.typesetPromise([node]).then(() => { ui.glueMath(node); ui.fitMath(node); }).catch(() => {});
    }
    return Promise.resolve();
  },
  /* Ronde 12: een leesteken na een formule mag nooit alleen op een nieuwe regel staan.
     Een browser mag een regel afbreken vlak voor of na een formule (een "atomair" element), zelfs
     vóór een punt of komma. Daarom zetten we de formule samen met het leesteken erna (of het haakje
     ervoor) in een span die niet afbreekt. */
  glueMath(node) {
    const CLOSE = /^(?:-[\p{L}\d]+)?[.,;:!?)\]}%»”’'"…]*/u, OPEN = /[(\[{«„“‘]+$/u;
    $$('mjx-container:not([display="true"])', node).forEach(m => {
      let t = m;
      // formule die alleen in een <b>, <i>, ... staat: lijm dat element
      while (!t.nextSibling && t.parentElement !== node && /^(B|I|EM|STRONG|SUB|SUP)$/.test(t.parentElement.tagName) && t.parentElement.childNodes.length === 1) t = t.parentElement;
      if (t.parentElement.classList.contains('mj-nb')) return;
      const nx = t.nextSibling, pv = t.previousSibling;
      const c = nx && nx.nodeType === 3 ? CLOSE.exec(nx.data)[0] : '', o = pv && pv.nodeType === 3 ? (OPEN.exec(pv.data) || [''])[0] : '';
      if (!c && !o) return;
      const span = document.createElement('span'); span.className = 'mj-nb';
      t.before(span);
      if (o) span.appendChild(pv.splitText(pv.data.length - o.length));
      span.appendChild(t);
      if (c) { nx.splitText(c.length); span.appendChild(nx); }
    });
  },
  /* Te brede displayformules (op gsm) kleiner zetten zodat ze passen; tot 60 %, daaronder scrollen.
     Een ResizeObserver herberekent dit zodra een ingeklapt blok zichtbaar wordt of de breedte wijzigt. */
  fitMath(node) {
    // in een voorbeeldkaart staan ook genummerde formules links; MathJax centreert die in een eigen svg
    $$('.kaart svg[data-table][preserveAspectRatio="xMidYMid"]', node).forEach(v => { v.setAttribute('preserveAspectRatio', 'xMinYMid'); v.setAttribute('viewBox', v.getAttribute('viewBox').replace(/^\S+/, '0')); });
    const fit = m => {
      const w = m.clientWidth; if (!w) return;
      const cur = parseFloat(m.style.fontSize) || 100;
      if (!m._nat || cur === 100) m._nat = m.scrollWidth * 100 / cur; /* natuurlijke breedte, gemeten op 100 % */
      const r = w / m._nat, pct = r >= 1 ? 100 : Math.max(60, Math.floor(r * 98));
      if (Math.abs(pct - cur) >= 1) m.style.fontSize = pct === 100 ? '' : pct + '%';
    };
    const ms = [...node.querySelectorAll('mjx-container[display="true"]')];
    if (window.ResizeObserver) {
      if (!ui._fitRO) ui._fitRO = new ResizeObserver(entries => entries.forEach(e => { const m = e.target; if (m.clientWidth && m._fitW !== m.clientWidth) { m._fitW = m.clientWidth; fit(m); } }));
      ms.forEach(m => ui._fitRO.observe(m));
    }
    /* Ronde 12: een formule in de lopende tekst die breder is dan de regel (op een gsm), wordt ook
       wat kleiner gezet (tot 70 %), zodat ze samen met het leesteken erna binnen de pagina blijft. */
    if (window.ResizeObserver) {
      if (!ui._fitInRO) ui._fitInRO = new ResizeObserver(es => es.forEach(e => {
        const b = e.target; if (!b.isConnected) { ui._fitInRO.unobserve(b); return; }
        const w = b.clientWidth; if (w && w !== b._fiw) { b._fiw = w; ui.fitInline(b); }
      }));
      new Set($$('mjx-container:not([display="true"])', node).map(m => m.closest('p, li, dd, figcaption'))).forEach(b => {
        if (b && !b.closest('table, .scroll-x, .mat-wrap, .algo')) ui._fitInRO.observe(b);
      });
    }
    /* de MathJax-lettertypen laden asynchroon: breedtes veranderen nog even na het zetten */
    [250, 1200, 3000].forEach(t => setTimeout(() => ms.forEach(m => m.isConnected && fit(m)), t));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ms.forEach(m => m.isConnected && fit(m)));
  },

  fitInline(b) {
    const cs = getComputedStyle(b), avail = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
    $$('mjx-container:not([display="true"])', b).forEach(m => {
      const cur = parseFloat(m.style.fontSize) || 100, w = m.getBoundingClientRect().width; if (!w) return;
      const nb = m.parentElement.classList.contains('mj-nb') ? m.parentElement.getBoundingClientRect().width - w : 0;
      const nat = w * 100 / cur, pct = nat + nb <= avail ? 100 : Math.max(70, Math.floor((avail - nb) / nat * 100));
      if (Math.abs(pct - cur) >= 1) m.style.fontSize = pct === 100 ? '' : `${pct}%`;
      m.classList.toggle('mj-wide', nat * pct / 100 + nb > avail + 1); // past zelfs verkleind niet: scrolt in zijn eigen vak
    });
  },

  /* type: stelling | definitie | intuitie | samenvatting | opmerking | voorbeeld | letop */
  box(type, title, body, sub = '') {
    const names = { stelling: 'Stelling', eigenschap: 'Eigenschap', definitie: 'Definitie', intuitie: 'Intuïtie', samenvatting: 'Samengevat', opmerking: 'Opmerking', voorbeeld: 'Uitgewerkt voorbeeld', letop: 'Let op' };
    let head = title ? `${names[type] && !title.startsWith(names[type]) ? names[type] + ' ' : ''}${title}` : names[type];
    const cap = q => /^\p{L}\p{Ll}/u.test(q) ? q.charAt(0).toUpperCase() + q.slice(1) : q; /* 'x²', 'κ₂', 'eˣ' niet kapitaliseren */
    const num = title && /^\s*([\d.]+):\s*(.+)$/.exec(title);
    if (title && title.startsWith(':')) { // "Intuïtie: waarom …" → badge "Intuïtie" + vraag ernaast
      head = names[type]; sub = cap(title.slice(1).trim());
    } else if (num && names[type]) { // " 4.4: eˣ benaderen …" → badge "Uitgewerkt voorbeeld 4.4" + titel ernaast (geen hoofdletters in de formule)
      head = names[type] + ' ' + num[1]; sub = cap(num[2]);
    }
    { // "Opmerking 2.5, rangdeficiënte A" als titel: nummer naar het label, rest als titel
      const dup = names[type] && sub && new RegExp('^' + names[type] + '\\s+([\\d.]+)[,:]?\\s*(.*)$', 'i').exec(sub);
      if (dup && head === names[type]) { head = names[type] + ' ' + dup[1]; sub = cap(dup[2]); }
    }
    const ttl = `<span class="lbl">${head}</span>${sub ? `<span class="sub">${sub}</span>` : ''}`;
    const th = t => `<span class="th-ico" aria-hidden="true">${icoon(t)}</span>`;
    if (type === 'eigenschap') return `<div class="box stelling th"><div class="th-head">${th('stelling')}<span class="th-ttl"><span class="th-eyebrow">${head}</span>${sub ? `<span class="th-sub">${cap(sub)}</span>` : ''}</span></div><div class="th-body">${body}</div></div>`;
    if (type === 'stelling' || type === 'definitie') // kaart: kop met icoon, label en titel; een volgend bewijs schuift erin (ui.folding)
      return `<div class="box ${type} th"><div class="th-head">${th(type)}<span class="th-ttl"><span class="th-eyebrow">${head}</span>${sub ? `<span class="th-sub">${cap(sub)}</span>` : ''}</span></div><div class="th-body">${body}</div></div>`;
    if (type === 'opmerking') // notitie: icoon links, label en tekst rechts
      return `<div class="box ${type} nt"><div class="nt-main"><div class="nt-head"><span class="nt-eyebrow">${head}</span>${sub ? `<span class="nt-sub">${cap(sub)}</span>` : ''}</div>${body}</div></div>`;
    if (type === 'voorbeeld') { // Ronde 10: een voorbeeld uit de cursus (met nummer) staat open, een extra voorbeeld is een compacte rij die je openklikt
      const vb = sub && /^Voorbeeld\s+([\dA-B]+\.\d+)[,:]?\s*(.*)$/i.exec(sub);
      if (vb) { head = 'Voorbeeld ' + vb[1]; sub = cap(vb[2]); }
      const nr = /^(?:Uitgewerkt voorbeeld|Voorbeeld)\s+([\dA-B]+\.\d+)$/.exec(head);
      if (nr) head = 'Voorbeeld ' + nr[1];
      const open = !!nr;
      return `<div class="box ${type} foldable ${open ? 'ex-cursus' : 'ex-extra folded'}"><button type="button" class="ex-head fold-head" aria-expanded="${open}"><span class="ex-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg></span><span class="ex-ttl"><span class="ex-eyebrow">${head}</span>${sub ? `<span class="ex-sub">${sub}</span>` : ''}</span><span class="fold-hint"><span class="fold-txt">${open ? 'Verbergen' : 'Toon uitwerking'}</span><span class="chev" aria-hidden="true"></span></span></button><div class="fold-body">${body}</div></div>`;
    }
    return `<div class="box ${type}"><div class="box-title">${ttl}</div>${body}</div>`;
  },

  /* voorbeeld als kaart, altijd open. De titel is een gewone h2 erboven (dan staat hij in "Op deze pagina").
     Opbouw: <p><b>Gegeven.</b> …</p>, stappen als <h4>1. …</h4>, en <p><b>Besluit.</b> …</p> (zie shapeExample). */
  example(body) { return `<div class="voorbeeld vb">${body}</div>`; },

  proof(body, label = 'Bewijs') {
    return `<details class="proof"><summary><span class="chev" aria-hidden="true"></span>${label}</summary><div>${body}</div></details>`;
  },

  /* Demo-paneel: geeft het body-element terug waarin de demo zichzelf opbouwt.
     info (optioneel): uitleg die verborgen zit achter een ?-knop rechts in de kop. */
  demo(parent, tag, title, info) {
    const d = el(`<section class="demo foldable folded"><div class="demo-head fold-head" aria-expanded="false"><span class="tag">${tag}</span><span class="t">${title}</span><button type="button" class="fold-btn" aria-label="In- of uitklappen"><span class="fold-txt">Uitklappen</span><span class="chev" aria-hidden="true"></span></button></div><div class="demo-body fold-body"></div></section>`);
    parent.appendChild(d);
    const body = $('.demo-body', d);
    if (info) ui.info(body, info);
    return body;
  },

  /* Uitleg achter de ?-knop van een demo zetten (maakt de knop aan als die er nog niet is) */
  info(body, html) {
    const sec = body.closest('.demo'); let btn = $('.info-btn', sec);
    if (!btn) {
      btn = el('<button class="info-btn" type="button" aria-label="Uitleg bij deze demo">?<span class="tip" hidden></span></button>');
      $('.demo-head', sec).insertBefore(btn, $('.fold-btn', sec));
    }
    $('.tip', btn).insertAdjacentHTML('beforeend', `<p>${html}</p>`);
  },

  /* Zet de eerste keer dat een begrip uit TERM_WORDS in de lestekst voorkomt om naar een
     uitlegballon. Slaat formules, titels, demo's, quizzen en bestaande begrippen over. */
  /* Verwijzingen (REFS, gemaakt door build.js): "(2.4)" en "Stelling 2.4.1" in de tekst worden een
     link a.xref. Bij hover (of een tik op gsm) toont App.initXref de formule of de stelling zelf.
     Genummerde formules en kaarten krijgen data-xt="eq-2.4" / "st-2.4.1", zodat #les/eq-2.4 ernaar springt. */
  _XSKIP: 'mjx-container,svg,script,style,code,pre,textarea,select,a,button,summary,h1,h2,h3,.th-head,.nt-head,.box-title,.xref,.xpop,.demo-body,.algo',
  _XRE: /\((\d{1,2}|[AB])\.(\d{1,2})\)|\b([Ss]telling|[Dd]efinitie|[Ee]igenschap)\s+((?:\d{1,2}|[AB])(?:\.\d{1,2})+)/g,
  xrefs(root) {
    if (typeof REFS === 'undefined' || !root || root.closest?.('.xpop')) return;
    $$('.box.th', root).forEach(c => {
      const m = /^(?:Stelling|Definitie|Eigenschap)\s+([\dA-B][\d.]*?)\.?(?:\s*\(.*\))?$/.exec($('.th-eyebrow', c)?.textContent.trim() || '');
      if (m && !c.dataset.xt) c.dataset.xt = 'st-' + m[1];
    });
    const nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(ui._XSKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n; (n = w.nextNode());) if (/\(\d|\(A\.|\(B\.|telling|efinitie|igenschap|\\tag/.test(n.nodeValue)) nodes.push(n);
    const cur = typeof App !== 'undefined' ? App._cur : null;
    for (const node of nodes) {
      const txt = node.nodeValue, math = [], hits = [];
      txt.replace(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/g, (m, off) => {
        math.push([off, off + m.length]);
        const t = /\\tag\{([^}]+)\}/.exec(m); if (t && m.startsWith('$$')) hits.push({ s: off, e: off, anchor: t[1] });
        return m;
      });
      for (const m of txt.matchAll(ui._XRE)) {
        const s = m.index; if (math.some(([a, b]) => s >= a && s < b)) continue;
        const key = m[1] ? `${m[1]}.${m[2]}` : m[4], r = m[1] ? REFS.eq[key] : REFS.st[key];
        if (!r) continue;
        const kind = m[1] ? 'eq' : 'st';
        hits.push({ s, e: s + m[0].length, kind, key, l: r.l });
      }
      if (!hits.length) continue;
      hits.sort((a, b) => b.s - a.s); // van achter naar voor splitsen
      for (const h of hits) {
        const rest = node.splitText(h.s); rest.splitText(h.e - h.s);
        let x;
        if (h.anchor) { x = document.createElement('span'); x.className = 'eq-anchor'; x.dataset.xt = 'eq-' + h.anchor.split('–')[0]; }
        else {
          x = document.createElement('a'); x.className = 'xref'; x.textContent = rest.nodeValue;
          x.href = `#${h.l}/${h.kind}-${h.key}`; x.dataset.ref = `${h.kind}:${h.key}`;
          if (h.l === cur) x.dataset.here = '1';
          rest.nodeValue = '';
        }
        node.parentNode.insertBefore(x, rest);
        if (!rest.nodeValue) rest.remove();
      }
    }
  },
  autoTerms(root) {
    const used = new Set($$('.term', root).map(t => t.dataset.key));
    const skip = 'svg,h1,h2,h3,.demo,.controls,.quiz,.algo,.box-title,.th-head,.nt-head,a,button,summary,.term,table.data,mjx-container,code,.pager';
    const list = [];
    Object.entries(TERM_WORDS).forEach(([k, ws]) => ws.forEach(w => list.push([k, w])));
    list.sort((a, b) => b[1].length - a[1].length);
    for (const [key, word] of list) {
      if (used.has(key)) continue;
      const re = new RegExp(`(?<![\\p{L}\\-])${word}(?![\\p{L}\\-])`, 'iu');
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      let node, done = false;
      while (!done && (node = walker.nextNode())) {
        const txt = node.nodeValue;
        // gebieden binnen formules overslaan
        const math = []; txt.replace(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/g, (m, off) => { math.push([off, off + m.length]); return m; });
        let from = 0, m;
        while ((m = re.exec(txt.slice(from)))) {
          const s = from + m.index, e = s + m[0].length;
          if (math.some(([a, b]) => s >= a && s < b)) { from = e; continue; }
          const span = el(ui.term(key, m[0]));
          const after = node.splitText(s); after.nodeValue = after.nodeValue.slice(m[0].length);
          node.parentNode.insertBefore(span, after);
          used.add(key); done = !TERM_ALTIJD.has(key); break;
        }
      }
    }
  },

  /* Netwerkdiagram zoals Figuur 10.3; lagen tot en met 'active' tonen hun waarden. */
  netwerk(sizes, vals = null, active = -1) {
    const W = 360, H = 230, L = sizes.length, r = 19;
    const X = (l) => 30 + (l * (W - 60)) / (L - 1);
    const Y = (l, i) => 100 + (i - (sizes[l] - 1) / 2) * 58;
    let s = `<svg class="plot" viewBox="0 0 ${W} ${H}" style="max-width:420px;margin:0 auto" role="img" aria-label="neuraal netwerk met ${sizes.join(", ")} neuronen per laag">`;
    for (let l = 1; l < L; l++)
      for (let i = 0; i < sizes[l]; i++)
        for (let j = 0; j < sizes[l - 1]; j++)
          s += `<line x1="${X(l - 1)}" y1="${Y(l - 1, j)}" x2="${X(l)}" y2="${Y(l, i)}" style="stroke:${l === active ? "var(--accent)" : "var(--line)"};stroke-width:${l === active ? 1.6 : 1}"/>`;
    for (let l = 0; l < L; l++) {
      for (let i = 0; i < sizes[l]; i++) {
        const on = vals && l <= active;
        s += `<circle cx="${X(l)}" cy="${Y(l, i)}" r="${r}" style="fill:${on ? "var(--accent-soft)" : "var(--surface)"};stroke:${l === active ? "var(--accent)" : "var(--muted)"};stroke-width:${l === active ? 2.2 : 1.2}"/>`;
        if (on) s += `<text x="${X(l)}" y="${Y(l, i) + 4}" text-anchor="middle" style="font-size:11.5px;fill:var(--ink);font-family:var(--font-mono)">${vals[l][i].toFixed(2)}</text>`;
      }
      s += `<text x="${X(l)}" y="${H - 8}" text-anchor="middle" style="font-size:12px;fill:var(--muted)">laag ${l + 1}</text>`;
    }
    return s + "</svg>";
  },

  /* Begrip met uitlegballon (hover, focus of tik). key verwijst naar GLOSSARY. */
  term(key, label) {
    const g = GLOSSARY[key];
    if (!g) return label || key;
    return `<span class="term" data-key="${key}" tabindex="0" role="button" aria-label="${(label || g.t).replace(/<[^>]+>|\\[()]/g, '')}: uitleg">${label || g.t}<span class="tip" hidden>${g.d}</span></span>`;
  },

  /* Matrix als HTML. opts: d (decimalen), mode ('fix'|'exp'|'auto'), cls(i,j,v) → klassenaam, label */
  matrix(M, opts = {}) {
    const d = opts.d ?? 4, mode = opts.mode ?? 'fix', n = M[0].length;
    let cells = '';
    M.forEach((row, i) => row.forEach((v, j) => {
      const isZero = v === 0;
      let c = opts.cls ? opts.cls(i, j, v) || '' : '';
      if (isZero && !c) c = 'zero';
      const txt = opts.symbolic ? (isZero ? '0' : '×') : (isZero ? '0' : fmt(v, d, mode));
      cells += `<span class="c ${c}">${txt}</span>`;
    }));
    const lab = opts.label ? `<span class="mat-label">${opts.label}</span>` : '';
    return `<div class="mat-wrap">${lab}<div class="mat" style="grid-template-columns:repeat(${n},auto)">${cells}</div>${opts.after ? `<span class="mat-label">${opts.after}</span>` : ''}</div>`;
  },

  /* SVG-lijngrafiek. series: [{pts:[[x,y]], color:'var(--accent)', dash, marker, open (open bolletje), width, label}]
     Ronde 12: de grafiek wordt getekend op de breedte die ze echt krijgt. Zo is de tekst erin overal
     12 px: op een gsm niet piepklein en op een breed scherm niet opgeblazen. o.width en o.height zijn
     de maten op een breed scherm. Is o.equal gezet, dan blijven x en y op dezelfde schaal. */
  plot(o) {
    const leg = (o.series || []).filter(se => se.label).map(se => `<span><i style="background:${se.color || 'var(--accent)'}"></i>${se.label}</span>`).join('');
    return ui._respBox(o, ui._plotSvg, ui._plotDims, leg);
  },
  /* doos die meegroeit: render(o, W, H) tekent de svg, dims(o, breedte) kiest W en H */
  _respBox(o, render, dims, leg) {
    const id = ++ui._pid, W0 = o.width || 680;
    ui._pq.set(id, { o, render, dims }); if (ui._pq.size > 300) ui._pq.delete(ui._pq.keys().next().value);
    ui._plotWatch();
    const d = dims(o, innerWidth < 700 ? Math.min(W0, innerWidth - 64) : W0);
    return `<div class="plot-box" data-plot="${id}" data-w="${d.w}" data-h="${d.h}">${render(o, d.w, d.h)}${leg ? `<div class="legend">${leg}</div>` : ''}</div>`;
  },
  _pid: 0, _pq: new Map(), _pw: new WeakMap(), SCROLLERS: '.scroll-x, .mat-wrap, .algo',
  _plotDims(o, w) {
    const W0 = o.width || 680, H0 = o.height || 260, W = Math.max(220, Math.round(w));
    if (o.equal) return { w: W, h: Math.round(H0 * W / W0) };
    return { w: W, h: W >= W0 ? H0 : Math.round(Math.min(H0, Math.max(H0 * 0.72, W * 0.8))) };
  },
  /* tekent elke grafiek opnieuw zodra haar echte breedte bekend is (vóór het scherm ververst) */
  _plotWatch() {
    if (ui._pro || !window.ResizeObserver || !window.MutationObserver) return;
    ui._pro = new ResizeObserver(es => es.forEach(e => {
      const box = e.target, r = ui._pw.get(box);
      if (!box.isConnected || !r) { ui._pro.unobserve(box); return; }
      const w = e.contentRect.width; if (w < 60) return;
      const d = r.dims(r.o, w);
      if (Math.abs(d.w - box._w) < 6 && Math.abs(d.h - box._h) < 6) return;
      box._w = d.w; box._h = d.h;
      const svg = box.querySelector(':scope > svg.plot'); if (svg) svg.outerHTML = r.render(r.o, d.w, d.h);
    }));
    const take = box => {
      const id = +box.dataset.plot, r = ui._pq.get(id); if (!r) return;
      ui._pq.delete(id); ui._pw.set(box, r); box._w = +box.dataset.w; box._h = +box.dataset.h; ui._pro.observe(box);
    };
    /* brede tabellen, matrices en algoritmes: de rand vervaagt aan de kant waar nog iets verborgen zit */
    const edge = sc => {
      const r = sc.scrollWidth - sc.clientWidth - sc.scrollLeft;
      sc.classList.toggle('more-r', r > 2); sc.classList.toggle('more-l', sc.scrollLeft > 2);
    };
    const sro = new ResizeObserver(es => es.forEach(e => { if (e.target.isConnected) edge(e.target); else sro.unobserve(e.target); }));
    document.addEventListener('scroll', e => { const t = e.target; if (t.nodeType === 1 && t.matches(ui.SCROLLERS)) edge(t); }, { capture: true, passive: true });
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1 || n.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
      if (n.matches('.plot-box[data-plot]')) take(n);
      if (n.matches(ui.SCROLLERS)) sro.observe(n);
      if (n.firstElementChild) { n.querySelectorAll('.plot-box[data-plot]').forEach(take); n.querySelectorAll(ui.SCROLLERS).forEach(x => sro.observe(x)); }
    }))).observe(document.body, { childList: true, subtree: true });
  },
  _plotSvg(o, W, Hh) {
    const ml = 58, mr = 16, mt = 12, mb = 40;
    const pw = W - ml - mr, ph = Hh - mt - mb;
    const ylog = !!o.ylog;
    const tr = v => ylog ? Math.log10(Math.max(v, 1e-300)) : v;
    const [x0, x1] = o.x, [y0r, y1r] = o.y, y0 = tr(y0r), y1 = tr(y1r);
    const X = x => ml + (x - x0) / (x1 - x0) * pw;
    const Y = y => mt + ph - (Math.min(Math.max(tr(y), y0 - 5), y1 + 5) - y0) / (y1 - y0) * ph;
    const clipId = 'c' + Math.random().toString(36).slice(2, 8);
    const geo = JSON.stringify({ W, ml, mt, pw, ph, x0, x1, y0, y1, log: ylog }); // voor Fluent.initAflezen
    let s = `<svg class="plot" data-geo='${geo}' viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${o.aria || 'grafiek'}"><defs><clipPath id="${clipId}"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>`;
    // raster + ticks y
    const yt = o.yticks || (ylog ? niceLogTicks(y0, y1) : niceTicks(y0, y1, 5));
    yt.forEach(t => {
      const yy = mt + ph - (t - y0) / (y1 - y0) * ph;
      s += `<line class="grid" x1="${ml}" x2="${ml + pw}" y1="${yy}" y2="${yy}"/>`;
      s += `<text x="${ml - 8}" y="${yy + 4}" text-anchor="end">${ylog ? '10' + sup(t) : fmtTick(t)}</text>`;
    });
    const xt = o.xticks || niceTicks(x0, x1, Math.max(4, Math.min(7, Math.round(pw / 60))));
    xt.forEach(t => {
      const xx = X(t);
      s += `<line class="grid" x1="${xx}" x2="${xx}" y1="${mt}" y2="${mt + ph}"/>`;
      s += `<text x="${xx}" y="${mt + ph + 18}" text-anchor="middle">${fmtTick(t)}</text>`;
    });
    if (!ylog && y0 < 0 && y1 > 0) s += `<line class="axis" x1="${ml}" x2="${ml + pw}" y1="${Y(0)}" y2="${Y(0)}"/>`;
    s += `<line class="axis" x1="${ml}" x2="${ml}" y1="${mt}" y2="${mt + ph}"/><line class="axis" x1="${ml}" x2="${ml + pw}" y1="${mt + ph}" y2="${mt + ph}"/>`;
    if (o.xlabel) s += `<text class="as-naam" x="${ml + pw / 2}" y="${Hh - 4}" text-anchor="middle">${o.xlabel}</text>`;
    if (o.ylabel) s += `<text class="as-naam" x="14" y="${mt + ph / 2}" text-anchor="middle" transform="rotate(-90 14 ${mt + ph / 2})">${o.ylabel}</text>`;
    s += `<g clip-path="url(#${clipId})">`;
    (o.series || []).forEach(se => {
      const pts = se.pts.filter(p => Number.isFinite(p[1]) && (!ylog || p[1] > 0));
      const col = se.color || 'var(--accent)';
      if (!se.noLine && pts.length > 1) {
        const dpath = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
        s += `<path d="${dpath}" style="fill:none;stroke:${col};stroke-width:${se.width || 2};${se.dash ? 'stroke-dasharray:' + se.dash : ''}"/>`;
      }
      if (se.marker) pts.forEach(p => {
        s += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${se.r || 3.5}" style="${se.open ? `fill:var(--surface);stroke:${col};stroke-width:2` : `fill:${se.fill || col};stroke:var(--surface);stroke-width:1.2`}"/>`;
      });
    });
    return s + '</g></svg>';
  },

  /* Getallenas met markeringen: groups: [{vals:[x], color, r, label, shape:'tick'|'dot'}] */
  numberLine(o) {
    const leg = (o.groups || []).filter(g => g.label).map(g => `<span><i style="background:${g.color}"></i>${g.label}</span>`).join('');
    return ui._respBox(o, ui._nlSvg, (o, w) => ({ w: Math.max(220, Math.round(w)), h: o.height || 86 }), leg);
  },
  _nlSvg(o, W, Hh) {
    const ml = 20, mr = 20, pw = W - ml - mr, yAxis = 46;
    const [x0, x1] = o.x, X = x => ml + (x - x0) / (x1 - x0) * pw;
    let s = `<svg class="plot" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${o.aria || 'getallenas'}">`;
    s += `<line class="axis" x1="${ml}" x2="${ml + pw}" y1="${yAxis}" y2="${yAxis}"/>`;
    (o.ticks || niceTicks(x0, x1, Math.max(4, Math.min(8, Math.round(pw / 60))))).forEach(t => {
      s += `<line class="axis" x1="${X(t)}" x2="${X(t)}" y1="${yAxis}" y2="${yAxis + 5}"/><text x="${X(t)}" y="${yAxis + 20}" text-anchor="middle">${fmtTick(t)}</text>`;
    });
    (o.groups || []).forEach(g => g.vals.forEach(v => {
      if (v < x0 || v > x1) return;
      if (g.shape === 'tick') s += `<line x1="${X(v)}" x2="${X(v)}" y1="${yAxis - 12}" y2="${yAxis}" style="stroke:${g.color};stroke-width:1.2"/>`;
      else s += `<circle cx="${X(v)}" cy="${yAxis - (g.dy ?? 16)}" r="${g.r || 5}" style="fill:${g.color};stroke:var(--surface);stroke-width:1.5"/>`;
    }));
    (o.labels || []).forEach(l => { s += `<text x="${X(l.x)}" y="${yAxis - (l.dy ?? 26)}" text-anchor="middle" style="fill:${l.color || 'var(--muted)'};font-weight:600">${l.text}</text>`; });
    return s + '</svg>';
  },

  /* Algoritme-listing met oplichtende regel. lines: array strings (mag LaTeX bevatten met \( \)) */
  algo(title, lines) {
    const node = el(`<div class="algo"><div class="ttl">${title}</div>${lines.map((l, i) => `<div class="ln" data-n="${i + 1}"><span class="n">${i + 1}</span><span>${l}</span></div>`).join('')}</div>`);
    node.highlight = n => $$('.ln', node).forEach(x => x.classList.toggle('on', +x.dataset.n === n || (Array.isArray(n) && n.includes(+x.dataset.n))));
    return node;
  },

  /* Meerkeuzevraag met uitleg */
  quiz(parent, { q, opts, correct, why, tag = 'Snelle check' }) {
    const node = el(`<div class="quiz"><div class="q-tag">${tag}</div><div class="q">${q}</div><div class="opts"></div><div class="why" hidden></div></div>`);
    const box = $('.opts', node), w = $('.why', node);
    // voortgang: het gekozen antwoord blijft bewaard per stap (App.ans), tot je het wist
    const ctx = ui._qctx, qi = ctx ? ctx.n++ : -1;
    const choose = (i, typeset = true) => {
      $$('button', box).forEach((x, k) => { x.disabled = true; if (k === correct) x.classList.add('right'); });
      if (i !== correct) box.children[i].classList.add('wrong');
      w.innerHTML = `<b>${i === correct ? 'Juist.' : 'Niet helemaal.'}</b> ${why}`;
      w.hidden = false; if (typeset) ui.typeset(w);
    };
    opts.forEach((o, i) => {
      const b = el(`<button class="opt" type="button">${o}</button>`);
      b.addEventListener('click', () => { choose(i); if (ctx) { App.saveAnswer(ctx.id, qi, i, i === correct); App.refreshAnswers?.(); } });
      box.appendChild(b);
    });
    node._reset = () => { $$('button', box).forEach(x => { x.disabled = false; x.classList.remove('right', 'wrong'); }); w.hidden = true; w.innerHTML = ''; };
    if (ctx) { node.dataset.qi = qi; const a = App.ans[ctx.id]?.[qi]; if (a && a[0] < opts.length) choose(a[0], false); }
    parent.appendChild(node);
    return node;
  },

  /* Open vraag: eerst zelf nadenken, dan de uitleg openen */
  ask(parent, { q, a, tag = 'Denkvraag' }) {
    const node = el(`<div class="quiz ask"><div class="q-tag">${tag}</div><div class="q">${q}</div><button class="opt reveal" type="button" aria-expanded="false">Toon het antwoord</button><div class="why" hidden></div></div>`);
    const b = $('.reveal', node), w = $('.why', node);
    b.addEventListener('click', () => {
      const open = w.hidden; w.hidden = !open; b.setAttribute('aria-expanded', open);
      b.textContent = open ? 'Verberg het antwoord' : 'Toon het antwoord';
      if (open && !w.innerHTML) { w.innerHTML = a; ui.typeset(w); }
    });
    parent.appendChild(node);
    return node;
  },

  /* Oefenles aan het einde van een hoofdstuk. items: { h } wordt een kopje,
     { q, opts, correct, why } een meerkeuzevraag, { q, a } een open vraag. */
  practice(root, intro, items) {
    if (intro) root.appendChild(el(`<div class="prose"><p>${intro}</p></div>`));
    let n = 0;
    items.forEach(it => {
      if (it.h) { root.appendChild(el(`<div class="prose"><h2>${it.h}</h2>${it.p ? `<p>${it.p}</p>` : ''}</div>`)); return; }
      n++;
      if (it.opts) ui.quiz(root, { ...it, tag: `Vraag ${n}` });
      else ui.ask(root, { ...it, tag: `Vraag ${n} · leg uit` });
    });
  },

  /* Ronde 9: een stelling, eigenschap of definitie die als lopende tekst geschreven is
     (<p><b>Stelling 3.4.9 (titel).</b> …</p>) wordt dezelfde kaart als ui.box('stelling', …).
     Eindigt de zin niet op een punt, dan hoort de formule erna nog bij de kaart.
     De rest van de .prose komt in een nieuw .prose-blok na de kaart, zodat een
     volgend bewijs (ui.proof) in de kaart kan schuiven. */
  promoteStatements(root) {
    const RE = /^(Stelling|Eigenschap|Definitie)\s+([\dA-Z][\d.]*?)\.?\s*(?:\((.+)\))?\.?$/;
    $$('.prose > p', root).forEach(p => {
      const b = p.firstElementChild;
      if (!b || b.tagName !== 'B' || p.firstChild !== b) return;
      const m = RE.exec(b.textContent.trim()); if (!m) return;
      const prose = p.parentNode, take = [p];
      const ends = p.textContent.trim().replace(/\\\)$/, '').trim();
      if (!/[.!?]$/.test(ends)) { // "… als en slechts als" + $$formule$$
        let n = p.nextSibling;
        while (n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.nextSibling;
        if (n && n.nodeType === 3 && /^\s*\$\$/.test(n.nodeValue)) {
          const s = n.nodeValue, end = s.indexOf('$$', s.indexOf('$$') + 2) + 2;
          if (end > 1) { if (end < s.length) n.splitText(end); take.push(n); }
        }
      }
      b.remove();
      const type = { Stelling: 'stelling', Eigenschap: 'eigenschap', Definitie: 'definitie' }[m[1]];
      const holder = document.createElement('div'); take.forEach(x => holder.appendChild(x.cloneNode(true)));
      holder.firstChild.innerHTML = holder.firstChild.innerHTML.replace(/^\s+/, '');
      const card = el(ui.box(type, m[2], holder.innerHTML, m[3] || ''));
      // splitsen: alles na het laatste overgenomen knooppunt naar een nieuw prose-blok
      const tail = document.createElement('div'); tail.className = prose.className;
      let n = take[take.length - 1].nextSibling;
      while (n) { const nx = n.nextSibling; tail.appendChild(n); n = nx; }
      take.forEach(x => x.remove());
      prose.after(card);
      if (tail.textContent.trim() || tail.children.length) card.after(tail);
      if (!prose.textContent.trim() && !prose.children.length) prose.remove();
    });
  },

  /* Demo-uitleg in vaste stappen (De vraag. / Het idee. / Wat je ziet. / Probeer dit. / Wat je leert.):
     het vetgedrukte begin wordt een label, zodat je de structuur in één oogopslag ziet. */
  labelSteps(root) {
    const RE = /^(De vraag|Het idee|Wat je ziet|Probeer dit|Wat je leert|Wat de demo doet|Wat verwacht je\?)\.?$/;
    $$('.prose > p', root).forEach(p => {
      const b = p.firstElementChild;
      if (!b || b.tagName !== 'B' || p.firstChild !== b) return;
      const m = RE.exec(b.textContent.trim()); if (!m) return;
      p.classList.add('lp', 'lp-' + m[1].toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''));
      b.className = 'lp-lbl'; b.textContent = m[1].replace(/\.$/, '');
    });
  },

  /* In- en uitklappen van uitgewerkte voorbeelden en demo's (standaard ingeklapt). */
  folding(root) {
    $$('.voorbeeld > .fold-body, .vb', root).forEach(b => ui.shapeExample(b));
    // extra voorbeelden die na elkaar komen, vormen samen één rustig lijstje
    $$('.box.voorbeeld.ex-extra', root).forEach(b => {
      const prev = b.previousElementSibling;
      if (prev && prev.classList.contains('ex-group')) { prev.appendChild(b); return; }
      const g = el('<div class="ex-group"></div>'); b.before(g); g.appendChild(b);
    });
    $$('.ex-group', root).forEach(g => {
      const n = g.children.length;
      g.insertAdjacentHTML('afterbegin', `<div class="ex-group-lbl">${n === 1 ? 'Extra voorbeeld' : `Extra voorbeelden (${n})`}<span>klik om te openen</span></div>`);
    });
    // een bewijs dat direct op een stelling volgt, hoort onderaan in dezelfde kaart
    $$('.box.th', root).forEach(t => { const n = t.nextElementSibling; if (n && n.matches('details.proof')) { n.classList.add('in-th'); t.appendChild(n); } });
    const set = (f, open) => {
      f.classList.toggle('folded', !open);
      $('.fold-head', f).setAttribute('aria-expanded', open);
      const t = $('.fold-txt', f);
      if (t) t.textContent = f.classList.contains('demo') ? (open ? 'Inklappen' : 'Uitklappen') : (open ? 'Verbergen' : 'Toon uitwerking');
    };
    root.addEventListener('click', e => {
      const h = e.target.closest('.fold-head'); if (!h || e.target.closest('.info-btn')) return;
      const f = h.closest('.foldable'); set(f, f.classList.contains('folded'));
    });
  },

  /* Uitgewerkt voorbeeld in drie delen: "Gegeven" als kaartje, de stappen (h4) als genummerde
     tijdlijn, en "Besluit" als afsluitend kader. Werkt op de ruwe HTML, vóór MathJax. */
  shapeExample(body) {
    if (body.matches('.vb:not(.exq-body)')) body.classList.add('kaart');
    const isDisplay = n => n.nodeType === 3 ? /^\s*\$\$/.test(n.textContent) || !n.textContent.trim() : false;
    const lead = (p, word) => p && p.tagName === 'P' && p.firstElementChild && p.firstElementChild.tagName === 'B'
      && p.firstChild === p.firstElementChild && p.firstElementChild.textContent.trim() === word + '.';
    const mark = (p, cls, label) => {
      p.firstElementChild.remove(); if (p.firstChild && p.firstChild.nodeType === 3) p.firstChild.textContent = p.firstChild.textContent.replace(/^\s+/, '');
      const box = el(`<div class="${cls}"><div class="ex-lbl">${label}</div></div>`);
      p.replaceWith(box); box.appendChild(p); return box;
    };
    // Gegeven: neem ook direct volgende display-formules mee
    [...body.children].filter(p => lead(p, 'Gegeven')).forEach(p => {
      const box = mark(p, 'ex-gegeven', 'Gegeven');
      while (box.nextSibling && (isDisplay(box.nextSibling) || box.nextSibling.nodeType === 8)) box.appendChild(box.nextSibling);
    });
    [...body.children].filter(p => lead(p, 'Besluit')).forEach(p => {
      const box = mark(p, 'ex-besluit', 'Besluit');
      while (box.nextSibling && (isDisplay(box.nextSibling) || box.nextSibling.nodeType === 8)) box.appendChild(box.nextSibling);
    });
    // Antwoord (oefeningen, examenvragen): zelfde kader als het besluit, maar vooraan
    [...body.children].filter(p => lead(p, 'Antwoord')).forEach(p => mark(p, 'ex-besluit ex-antwoord', 'Antwoord'));
    const heads = $$(':scope > h4', body);
    if (!heads.length) return;
    let steps = null;
    let n = 0;
    heads.forEach(h => {
      // staat er een kader (besluit) tussen twee stappen, dan begint na het kader een nieuwe tijdlijn
      if (!steps || h.previousElementSibling !== steps) { steps = el('<div class="ex-steps"></div>'); h.before(steps); }
      const m = /^\s*(?:Stap\s+)?(\d+)\s*[.:]\s*/i.exec(h.innerHTML);
      const step = el('<div class="ex-step"></div>');
      const nr = m ? m[1] : null; if (m) h.innerHTML = h.innerHTML.slice(m[0].length) || h.innerHTML;
      step.appendChild(el(`<span class="ex-nr${nr ? '' : ' dot'}" aria-hidden="true">${nr || ''}</span>`));
      if (nr) n++;
      const nodes = [h]; let x = h.nextSibling;
      while (x && !(x.classList && x.classList.contains('ex-besluit')) && x.tagName !== 'H4') { nodes.push(x); x = x.nextSibling; }
      nodes.forEach(q => step.appendChild(q));
      steps.appendChild(step);
    });
    if (heads.length === 1 && !n) steps.classList.add('enkel');
  },

  /* Ronde 10: 'Test jezelf' staat niet in de cursus en wordt niet meer getoond (zoals eerder 'Kort samengevat').
     De vragen blijven in de bronbestanden; zet showOefen op true om ze terug te tonen. */
  showOefen: false,
  studyBottom(root, lesson) {
    if (!ui.showOefen || !lesson.oefen) return;
    const tags = { begrip: 'Begrip', reken: 'Rekenen', examen: 'Examenstijl' };
    root.insertAdjacentHTML('beforeend', `<h2>Test jezelf</h2>
      <ol class="oefen">${lesson.oefen.map((o, i) => `<li class="oef"><div class="oef-head"><span class="oef-nr">${i + 1}</span><span class="oef-tag ${o.t}">${tags[o.t] || o.t}</span></div><div class="oef-q">${o.q}</div><details class="oef-a"><summary><span class="chev" aria-hidden="true"></span>Toon oplossing</summary><div>${o.a}</div></details></li>`).join('')}</ol>`);
  },

  /* Stappenspeler: knoppen ◀ ▶, schuifbalk, afspelen. onShow(i) tekent stap i. */
  stepper(parent, n, onShow, o = {}) {
    const id = 's' + Math.random().toString(36).slice(2, 8);
    /* Ronde 13: stappen zetten met pijltjes (chevrons), afspelen met een driehoek. Zo lijkt de
       afspeelknop niet langer op "volgende". Vorige en Afspelen dragen een woord (op gsm enkel het icoon). */
    const ico = { first: icoon('begin'), prev: icoon('links'), next: icoon('rechts'), play: icoon('speelVol'), pause: icoon('pauzeVol') };
    const node = el(`<div class="player" role="group" aria-label="Stappenspeler">
      <div class="player-btns">
        <button class="pbtn" type="button" data-a="first" aria-label="Naar het begin" title="Naar het begin (Home)">${ico.first}</button>
        <button class="pbtn" type="button" data-a="prev" aria-label="Vorige stap" title="Vorige stap (←)">${ico.prev}<span class="lbl">Vorige</span></button>
        <button class="pbtn primary" type="button" data-a="next" aria-label="Volgende stap" title="Volgende stap (→)">Volgende ${ico.next}</button>
        <button class="pbtn play" type="button" data-a="play" aria-label="Alle stappen afspelen" title="Alle stappen na elkaar afspelen"><span class="pi">${ico.play}</span><span class="lbl lbl-play"><span>Afspelen</span><span>Pauze</span></span></button>
      </div>
      <input id="${id}" type="range" min="0" max="${n - 1}" value="0" aria-label="${o.label || 'Stap'}">
      <output for="${id}" class="player-count"></output>
    </div>`);
    parent.appendChild(node);
    const rng = $('input', node), out = $('output', node), playBtn = $('[data-a=play]', node);
    const bFirst = $('[data-a=first]', node), bPrev = $('[data-a=prev]', node), bNext = $('[data-a=next]', node);
    ui._rangeFx(rng);
    let i = 0, timer = null;
    const F = k => String(o.fmt ? o.fmt(k) : k);
    // Ronde 12: de teller heeft een vaste breedte, zodat de schuifbalk ernaast niet verspringt
    const fixW = () => out.style.setProperty('--pcw', `${Math.max(F(0).length, F(n - 1).length, 1)}ch`);
    /* Ronde 12: de speler schuift nooit naar boven. Wordt de inhoud erboven korter, dan houdt een
       marge de knoppen op hun plaats, zodat je kan blijven klikken zonder te mikken. */
    let maxTop = 0, hostW = 0, dock = null;
    const hold = () => {
      const h = node.closest('.demo-body, figure, .fig-plot') || node.parentElement;
      if (!h || !node.offsetParent) return; // ingeklapt: later
      if (h.clientWidth !== hostW) { hostW = h.clientWidth; maxTop = 0; }
      // meet de gewone plaats, niet de plaats waar de speler onderaan het scherm vastzit (sticky)
      const ps = dock ? dock.style.position : ''; if (dock) dock.style.position = 'static';
      node.style.marginTop = '';
      const top = node.getBoundingClientRect().top - h.getBoundingClientRect().top;
      if (top >= maxTop - 0.5) maxTop = Math.max(maxTop, top);
      else node.style.marginTop = `${(parseFloat(getComputedStyle(node).marginTop) || 0) + maxTop - top}px`;
      if (dock) dock.style.position = ps;
    };
    /* Ronde 13: aan het begin en op het einde zijn de knoppen die niets meer doen grijs. We gebruiken
       aria-disabled (geen disabled), zodat een knop met focus zijn focus houdt. */
    const off = (b, v) => b.setAttribute('aria-disabled', v ? 'true' : 'false');
    const show = k => {
      i = Math.max(0, Math.min(n - 1, k)); rng.value = i;
      out.innerHTML = `<span>${o.label || 'Stap'}</span> <span class="pc-i">${F(i)}</span><span class="of"> / ${F(n - 1)}</span>`;
      off(bFirst, i <= 0); off(bPrev, i <= 0); off(bNext, i >= n - 1);
      onShow(i);
      hold();
    };
    /* De eerste keer dat de speler in beeld komt, lopen we alle stappen één keer stil door
       (in één keer, dus onzichtbaar) om de hoogste stap te kennen. Daarna verspringt er niets meer. */
    const premeasure = () => {
      if (n > 60 || !node.isConnected || timer) return;
      const cur = i;
      for (let k = 0; k < n; k++) { try { onShow(k); hold(); } catch (e) { break; } }
      show(cur);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); premeasure(); } }, { rootMargin: '400px 0px' });
      requestAnimationFrame(() => node.isConnected && io.observe(node));
    }
    const stop = () => {
      clearInterval(timer); timer = null;
      playBtn.classList.remove('playing'); $('.pi', playBtn).innerHTML = ico.play;
      playBtn.setAttribute('aria-label', 'Alle stappen afspelen');
    };
    const play = () => {
      if (timer) return stop();
      if (i >= n - 1) show(0);
      playBtn.classList.add('playing'); $('.pi', playBtn).innerHTML = ico.pause;
      playBtn.setAttribute('aria-label', 'Pauzeren');
      timer = setInterval(() => { if (i >= n - 1 || !node.isConnected) stop(); else show(i + 1); }, o.speed || 900);
    };
    node.addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'first') { stop(); show(0); }
      if (a === 'prev') { stop(); show(i - 1); }
      if (a === 'next') { stop(); show(i + 1); }
      if (a === 'play') play();
    });
    /* Ronde 13: met de pijltjestoetsen stap je door de speler (en niet naar een andere les) */
    node.addEventListener('keydown', e => {
      if (e.target === rng || e.altKey || e.ctrlKey || e.metaKey) return; // de schuifbalk regelt zijn pijltjes zelf
      const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
      if (d || e.key === 'Home' || e.key === 'End') { e.preventDefault(); stop(); show(e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : i + d); }
    });
    rng.addEventListener('input', () => { stop(); show(+rng.value); });
    node.setMax = m => { n = m; rng.max = m - 1; rng._fx(); fixW(); if (i > m - 1) show(m - 1); };
    node.show = show;
    /* Ronde 13: is de figuur hoger dan het scherm, dan blijft de speler onderaan in beeld zolang je
       naar de figuur kijkt (CSS sticky). Zit de speler alleen in een eigen omhulsel, dan schuift dat mee. */
    dock = node;
    while (dock.parentElement && dock.parentElement.children.length === 1 && !dock.parentElement.matches('.demo-body, figure, .fig-plot, .controls, .lesson')) dock = dock.parentElement;
    dock.classList.add('dock');
    if (ui._dockIO) ui._dockIO.observe(dock);
    fixW();
    show(o.start || 0);
    return node;
  },

  /* Ronde 13: een schuifregelaar toont met een gevulde baan hoe ver hij staat en, als er weinig standen
     zijn, een streepje per stand. Ook als een demo de waarde zelf zet (input.value = …), volgt de baan. */
  _rangeFx(inp) {
    const paint = () => {
      const mn = +inp.min || 0, mx = inp.max === '' ? 100 : +inp.max, v = +inp.value;
      inp.style.setProperty('--p', (mx > mn ? Math.max(0, Math.min(1, (v - mn) / (mx - mn))) : 0).toFixed(4));
    };
    const ticks = () => {
      const st = inp.step === 'any' ? 0 : (+inp.step || 1), n = st ? Math.round(((inp.max === '' ? 100 : +inp.max) - (+inp.min || 0)) / st) : 0;
      const on = n >= 2 && n <= 12;
      inp.classList.toggle('ticks', on);
      if (on) inp.style.setProperty('--n', n); else inp.style.removeProperty('--n');
    };
    const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (d && d.set) Object.defineProperty(inp, 'value', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); paint(); } });
    inp.addEventListener('input', paint);
    inp._fx = () => { ticks(); paint(); };
    inp._fx();
  },

  /* Ronde 12: een demo wordt tijdens het gebruik nooit korter. Zo springt de tekst eronder niet op en
     neer terwijl je schuift of klikt. Verandert de breedte (gsm draaien, venster), dan meten we opnieuw.
     Een knop met data-a="reset" (opnieuw beginnen) mag de demo wel weer kort maken. */
  steady(root) {
    if (!window.ResizeObserver) return;
    const ro = ui._steadyRO || (ui._steadyRO = new ResizeObserver(es => es.forEach(e => {
      const u = e.target;
      if (!u.isConnected) { ro.unobserve(u); return; }
      const w = Math.round(e.contentRect.width); if (!w) return;
      if (w !== u._sw) { u._sw = w; u.style.minHeight = ''; }
      const h = u.getBoundingClientRect().height;
      if (h > (parseFloat(u.style.minHeight) || 0) + 0.5) u.style.minHeight = `${h}px`;
    })));
    const isCtl = c => !c.closest('.quiz, .demo-head, .ex-head, details.proof');
    $$('.demo-body, figure', root).filter(u => $$('input, select, button', u).some(isCtl)).forEach(u => ro.observe(u));
    /* brede schermen: de bediening blijft bovenaan staan terwijl je door een hoge demo scrolt (CSS sticky);
       een lijntje eronder verschijnt pas als ze echt vastzit */
    if ('IntersectionObserver' in window) {
      const io = ui._stickIO || (ui._stickIO = new IntersectionObserver(es => es.forEach(e =>
        e.target.classList.toggle('stuck', e.intersectionRatio < 1 && e.boundingClientRect.top < 110 && e.boundingClientRect.bottom > 92)),
        { rootMargin: '-92px 0px 0px 0px', threshold: [0, 0.25, 0.5, 0.75, 0.98, 1] }));
      $$('.demo-body > .controls, .fig-plot > .controls:first-child', root).forEach(c => io.observe(c));
      /* Ronde 13: een stappenspeler die onderaan het scherm vastzit, krijgt een schaduw erboven */
      const iob = ui._dockIO || (ui._dockIO = new IntersectionObserver(es => es.forEach(e => {
        const r = e.boundingClientRect;
        e.target.classList.toggle('stuck', e.intersectionRatio > 0 && e.intersectionRatio < 1 && r.bottom > innerHeight - 4 && r.top < innerHeight - 10);
      }), { rootMargin: '0px 0px -2px 0px', threshold: [0, 0.25, 0.5, 0.75, 0.98, 1] }));
      $$('.dock', root).forEach(d => iob.observe(d));
    }
    root.addEventListener('click', e => {
      const u = e.target.closest('[data-a=reset]')?.closest('.demo-body, figure');
      if (u) { u.style.minHeight = ''; u._sw = 0; }
    });
  },

  slider(parent, { label, min, max, step, value, fmt: f }, onInput) {
    const id = 'r' + Math.random().toString(36).slice(2, 8);
    const kort = String(label).replace(/<[^>]+>|\\[()]/g, '').trim().length <= 9; // korte naam: op gsm alles op één regel
    const node = el(`<label class="sl${kort ? ' sl-kort' : ''}" for="${id}"><span class="sl-t">${label}</span> <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output></output></label>`);
    parent.appendChild(node);
    const inp = $('input', node), out = $('output', node);
    const show = () => { out.textContent = f ? f(+inp.value) : inp.value; };
    const upd = () => { show(); onInput(+inp.value); };
    // Ronde 12: de waarde krijgt een vaste breedte (de langste waarde die kan voorkomen),
    // zodat de schuifbalk en wat ernaast staat niet verschuiven terwijl je schuift.
    const mn = +min, st = +step || 1, n = Math.max(1, Math.min(4000, Math.round((max - mn) / st))), jump = Math.max(1, Math.floor(n / 80));
    let w = 1;
    const len = v => String(f ? f(v) : +v.toFixed(10)).length;
    for (let k = 0; k <= n; k += jump) w = Math.max(w, len(+(mn + k * st).toFixed(10)));
    w = Math.max(w, len(+max), len(+value));
    out.style.minWidth = `${w + 0.3}ch`;
    ui._rangeFx(inp);
    show();
    inp.addEventListener('input', upd);
    node.init = upd;
    return node;
  },

  select(parent, label, options, onChange, value) {
    const id = 'q' + Math.random().toString(36).slice(2, 8);
    /* Ronde 13: weinig korte keuzes staan als knoppenrij naast elkaar. Je ziet meteen alle keuzes
       en kiest met één klik. Lange of veel keuzes blijven een keuzelijst. */
    const len = t => String(t).replace(/<[^>]+>/g, '').length;
    const est = options.reduce((a, o) => a + len(o.t) * 6.8 + 22, 6);
    if (options.length >= 2 && options.length <= 6 && est <= 320) {
      const cur = String(value !== undefined ? value : options[0].v);
      const has = options.some(o => String(o.v) === cur);
      const node = el(`<div class="sel seg-sel"><span class="sl-t" id="${id}">${label}</span><div class="seg" role="radiogroup" aria-labelledby="${id}">${options.map((o, k) => {
        const on = has ? String(o.v) === cur : k === 0;
        return `<button type="button" role="radio" data-v="${String(o.v).replace(/"/g, '&quot;')}" aria-checked="${on}" tabindex="${on ? 0 : -1}">${o.t}</button>`;
      }).join('')}</div></div>`);
      parent.appendChild(node);
      const bs = $$('.seg button', node);
      const pick = (b, focus) => {
        if (focus) b.focus();
        if (b.getAttribute('aria-checked') === 'true') return;
        bs.forEach(x => { const on = x === b; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
        onChange(b.dataset.v);
      };
      node.addEventListener('click', e => { const b = e.target.closest('.seg button'); if (b) pick(b); });
      node.addEventListener('keydown', e => {
        const k = bs.indexOf(document.activeElement); if (k < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); pick(bs[(k + d + bs.length) % bs.length], true); }
        else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); pick(bs[e.key === 'Home' ? 0 : bs.length - 1], true); }
      });
      return node;
    }
    const node = el(`<label class="sel" for="${id}"><span class="sl-t">${label}</span> <select id="${id}">${options.map(o => `<option value="${o.v}">${o.t}</option>`).join('')}</select></label>`);
    parent.appendChild(node);
    const s = $('select', node);
    if (value !== undefined) s.value = value;
    s.addEventListener('change', () => onChange(s.value));
    return node;
  },
};

function sup(n) { const m = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }; return String(n).split('').map(c => m[c] ?? c).join(''); }
function fmtTick(t) { const a = Math.abs(t); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return t.toExponential(0); return +t.toPrecision(6) + ''; }
function niceTicks(a, b, n) {
  const span = b - a, raw = span / n, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(f => f * mag).find(s => span / s <= n) || 10 * mag;
  const out = []; for (let t = Math.ceil(a / step - 1e-9) * step; t <= b + 1e-9; t += step) out.push(+t.toFixed(10));
  return out;
}
function niceLogTicks(a, b) {
  const lo = Math.ceil(a), hi = Math.floor(b), span = hi - lo, st = span > 12 ? 4 : span > 6 ? 2 : 1;
  const out = []; for (let t = lo; t <= hi; t += st) out.push(t); return out;
}

/* ---------------------------------------------------------------------
   Router, zijbalk en voortgang
   --------------------------------------------------------------------- */
const App = {
  done: store.get('done', {}),
  mark: store.get('mark', {}),  // { les-id: 'redo' }: zelf gemarkeerd om opnieuw te doen
  ans: store.get('ans', {}),    // { les-id: { vraagnr: [gekozen optie, juist 1/0] } }

  /* status van een stap: 'todo' (nog te doen), 'done' (gedaan) of 'redo' (opnieuw doen) */
  status(id) { return this.mark[id] === 'redo' ? 'redo' : this.done[id] ? 'done' : 'todo'; },
  setStatus(id, s) {
    if (s === 'done') this.done[id] = true; else delete this.done[id];
    if (s === 'redo') this.mark[id] = 'redo'; else delete this.mark[id];
    store.set('done', this.done); store.set('mark', this.mark);
  },
  saveAnswer(id, qi, opt, ok) { (this.ans[id] ||= {})[qi] = [opt, ok ? 1 : 0]; store.set('ans', this.ans); },
  /* een reeks stappen terug op nul: status en antwoorden (of enkel de antwoorden) */
  resetLessons(ids, onlyAnswers) {
    ids.forEach(id => { delete this.ans[id]; if (!onlyAnswers) { delete this.done[id]; delete this.mark[id]; } });
    store.set('done', this.done); store.set('mark', this.mark); store.set('ans', this.ans);
  },
  resetAll() {
    this.done = {}; this.mark = {}; this.ans = {};
    ['done', 'mark', 'ans', 'last', 'pos'].forEach(k => { try { localStorage.removeItem('nb:' + k); } catch { /* geen opslag */ } });
  },
  STATUS: [['todo', 'cirkel', 'Te doen'], ['done', 'gedaan', 'Gedaan'], ['redo', 'opnieuw', 'Opnieuw doen']],
  statusSeg(id, cls) {
    const s = this.status(id);
    return `<span class="seg ${cls}" role="group" aria-label="Status">${this.STATUS.map(([k, ic, t]) => `<button type="button" data-st="${k}" data-id="${id}" aria-pressed="${s === k}" title="${t}">${icoon(ic)}<span class="st-t">${t}</span></button>`).join('')}</span>`;
  },

  /* na een wijziging van de status buiten de les zelf (paneel, menu): alles wat hem toont bijwerken */
  toonStatus() {
    if ($('#content > .pg')) { if (!document.body.classList.contains('is-instel')) this.renderHome(); return; }
    this.renderSidebar(this._cur); this.refreshStatus?.();
  },
  /* contextmenu van een stap: openen, status, link */
  stapMenu(bij, id, metOpenen = true) {
    const s = this.status(id), adres = location.href.split('#')[0] + '#' + id;
    Fluent.menu(bij, [
      ...(metOpenen ? [{ t: 'Openen', ic: 'pijl', doe: () => { location.hash = id; } }, { t: 'Openen in een nieuw tabblad', ic: 'open', doe: () => window.open(adres, '_blank', 'noopener') }, '-'] : []),
      ...this.STATUS.map(([k, ic, t]) => ({ t, ic, aan: s === k, doe: () => { this.setStatus(id, k); this.toonStatus(); } })),
      '-', { t: 'Link kopiëren', ic: 'link', doe: () => Fluent.kopieer(adres, 'Link gekopieerd') },
    ], 'Stap');
  },
  hoofdstukMenu(bij, chId) {
    const ls = this.allLessons(chId), ids = ls.map(l => l.id);
    Fluent.menu(bij, [
      { t: 'Openen', ic: 'pijl', doe: () => { location.hash = ids[0]; } }, '-',
      { t: 'Alles gedaan', ic: 'gedaan', doe: () => { ids.forEach(id => this.setStatus(id, 'done')); this.toonStatus(); Fluent.melding('Hoofdstuk gemarkeerd als gedaan'); } },
      { t: 'Hoofdstuk resetten', ic: 'reset', gevaar: true, doe: () => this.vraagReset(chId) },
    ], 'Hoofdstuk');
  },
  vraagReset(chId, daarna) {
    const ch = CHAPTERS[chId], ids = ch.lessons.map(l => l.id);
    Fluent.dialoog({ titel: 'Hoofdstuk resetten?', tekst: `De status en je antwoorden van “${ch.title}” worden gewist.`, ja: 'Resetten',
      doe: () => { this.resetLessons(ids); if (ids.includes(this._cur)) $$('.lesson .quiz[data-qi]').forEach(q => q._reset?.()); this.refreshAnswers?.(); this.toonStatus(); daarna?.(); Fluent.melding('Hoofdstuk gereset'); } });
  },

  _open: new Set(), // opengeklapte hoofdstukken op het beginscherm

  allLessons(chId) { return CHAPTERS[chId]?.lessons || []; },

  findLesson(hash) {
    for (const id in CHAPTERS) {
      const ls = CHAPTERS[id].lessons, i = ls.findIndex(l => l.id === hash);
      if (i >= 0) return { ch: CHAPTERS[id], lesson: ls[i], index: i };
    }
    return null;
  },

  markDone(id) { this.setStatus(id, 'done'); },

  /* Navigatiepaneel: een boom met delen, hoofdstukken en stappen. Het hoofdstuk waarin je zit staat open. */
  _nav: new Set(), // opengeklapte hoofdstukken in het paneel
  renderSidebar(currentId) {
    const sb = $('#sidebar'), found = currentId ? this.findLesson(currentId) : null, oud = $('.nv-lijst', sb);
    const top = oud ? oud.scrollTop : 0, focus = sb.contains(document.activeElement) ? document.activeElement.dataset.nv : null;
    if (found && this._navCh !== found.ch.id) { this._nav.delete(this._navCh); this._nav.add(found.ch.id); }
    if (found) this._navCh = found.ch.id;
    const pg = found ? '' : location.hash.slice(1) === 'instellingen' ? 'instellingen' : 'overzicht';
    const vast = (id, href, ic, t) => `<div class="nv-rij${pg === id ? ' nu' : ''}"><a href="${href}" data-nv="${id}" title="${t}" ${pg === id ? 'aria-current="page"' : ''}>${icoon(ic)}<span class="nv-t">${t}</span></a></div>`;
    let h = vast('overzicht', '#', 'thuis', 'Overzicht');
    COURSE.parts.forEach(p => {
      h += `<div class="nv-deel">${p.title}</div>`;
      p.chapters.forEach(c => {
        const ch = c.id && CHAPTERS[c.id]; if (!ch) return;
        const ls = ch.lessons, nd = ls.filter(l => this.done[l.id]).length, open = this._nav.has(c.id), hier = found && found.ch === ch;
        h += `<div class="nv-ch${hier ? ' in' : ''}"><div class="nv-rij" data-ch="${c.id}"><a href="#${ls[0].id}" data-nv="${c.id}" title="${chapLabel(c.num)}: ${c.title}"><span class="nv-num">${c.num}</span><span class="nv-t">${c.title}</span>${nd ? `<span class="nv-tel" title="${nd} van ${ls.length} gedaan">${nd}/${ls.length}</span>` : ''}</a><button type="button" class="nv-klap" data-nv="k-${c.id}" aria-expanded="${open}" aria-label="Stappen van ${chapLabel(c.num)}">${icoon('neer')}</button></div>
          <ul class="nv-stappen" ${open ? '' : 'hidden'}>${open ? ls.map((l, i) => { const st = this.status(l.id), nu = l.id === currentId; return `<li class="nv-rij${nu ? ' nu' : ''}" data-les="${l.id}"><a href="#${l.id}" data-nv="${l.id}" ${nu ? 'aria-current="page"' : ''}><span class="nv-t">${titel(l.title)}</span>${st === 'todo' ? '' : `<span class="nv-st ${st}" title="${st === 'done' ? 'Gedaan' : 'Opnieuw doen'}">${icoon(st === 'done' ? 'vink' : 'opnieuw')}</span>`}</a></li>`; }).join('') : ''}</ul></div>`;
      });
    });
    sb.innerHTML = `<div class="nv-lijst">${h}</div><div class="nv-voet">${vast('instellingen', '#instellingen', 'instel', 'Instellingen')}</div>`;
    const lijst = $('.nv-lijst', sb); lijst.scrollTop = top;
    if (focus) $(`[data-nv="${focus}"]`, sb)?.focus({ preventScroll: true });
    const nu = $('.nv-stappen .nu', sb);
    if (nu) { const a = nu.getBoundingClientRect(), b = lijst.getBoundingClientRect(); if (a.height && (a.top < b.top + 8 || a.bottom > b.bottom - 8)) lijst.scrollTop += a.top - b.top - b.height / 3; }
  },
  /* klappen, contextmenu en pijltjestoetsen in het paneel (één keer gezet) */
  initNav() {
    const sb = $('#sidebar');
    const klap = (id, open) => { this._nav[open ? 'add' : 'delete'](id); this.renderSidebar(this._cur); };
    sb.addEventListener('click', e => { const k = e.target.closest('.nv-klap'); if (k) { const id = k.closest('[data-ch]').dataset.ch; klap(id, !this._nav.has(id)); } });
    sb.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const rijen = $$('.nv-rij > a', sb).filter(a => a.offsetParent), a = e.target.closest('.nv-rij')?.querySelector('a'), k = rijen.indexOf(a); if (k < 0) return;
      const ch = a.closest('[data-ch]')?.dataset.ch;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') (rijen[k + (e.key === 'ArrowDown' ? 1 : -1)] || a).focus();
      else if (e.key === 'Home' || e.key === 'End') rijen.at(e.key === 'Home' ? 0 : -1).focus();
      else if (e.key === 'ArrowRight') { if (ch && !this._nav.has(ch)) klap(ch, true); }
      else if (e.key === 'ArrowLeft') { if (ch && this._nav.has(ch)) klap(ch, false); else if (a.closest('.nv-stappen')) a.closest('.nv-ch').querySelector('a').focus(); }
      else return;
      e.preventDefault();
    });
    document.addEventListener('contextmenu', e => {
      const r = e.target.closest('[data-les], .nv-rij[data-ch], .hc-rij[data-ch]'); if (!r) return;
      e.preventDefault();
      const b = r.getBoundingClientRect(), bij = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: b.left + 24, y: b.bottom };
      if (r.dataset.les) this.stapMenu(bij, r.dataset.les); else this.hoofdstukMenu(bij, r.dataset.ch);
    });
    $('#statusBtn').addEventListener('click', e => { if (e.currentTarget.getAttribute('aria-expanded') === 'true') Fluent.sluitMenu(); else this.stapMenu(e.currentTarget, this._cur, false); });
  },

  /* pagina zonder les (beginscherm, instellingen): geen opdrachtbalk */
  _pagina(klasse) {
    document.body.classList.toggle('is-home', klasse === 'is-home'); document.body.classList.toggle('is-instel', klasse === 'is-instel');
    $('#cmdbar').hidden = true; $('#topnav').innerHTML = ''; window.removeEventListener('scroll', this._spy);
    this.refreshStatus = this.refreshAnswers = null; if (this._doneIO) this._doneIO.disconnect();
  },

  renderHome() {
    const main = $('#content');
    this._pagina('is-home');
    /* per deel een lijst met hoofdstukken. Elke rij toont nummer, titel, voortgang en één knop om te
       beginnen of verder te gaan. De stappen zelf klap je open. */
    let feat = '', total = 0, totalDone = 0, first = null; const redo = [];
    COURSE.parts.forEach(p => {
      let rows = '';
      p.chapters.forEach(c => {
        const ch = c.id && CHAPTERS[c.id];
        if (!ch) return;
        const ls = ch.lessons, nd = ls.filter(l => this.done[l.id]).length, nr = ls.filter(l => this.mark[l.id] === 'redo').length;
        const nxt = ls.find(l => this.mark[l.id] === 'redo') || ls.find(l => !this.done[l.id]) || ls[0];
        redo.push(...ls.filter(l => this.mark[l.id] === 'redo').map(l => ({ l, c })));
        total += ls.length; totalDone += nd; if (!first) first = ls[0];
        const all = nd === ls.length, sid = 'hs-' + c.id, open = this._open.has(sid);
        rows += `<li class="hc${all ? ' all' : ''}">
          <div class="hc-rij" data-ch="${c.id}"><a class="hc-main" href="#${nxt.id}">
            <span class="hc-num" aria-hidden="true">${all ? icoon('gedaan') : c.num}</span>
            <span class="hc-txt"><span class="vh">${chapLabel(c.num)}</span><span class="hc-ttl">${c.title}</span>
              <span class="hc-meta">${nd ? `${nd} van ${ls.length} gedaan` : `${ls.length} stappen`}${nr ? ` · <span class="hc-redo">${nr} opnieuw</span>` : ''}</span></span>
            <span class="hc-bar${nd ? '' : ' leeg'}" aria-hidden="true"><div style="width:${100 * nd / ls.length}%"></div></span>
            <span class="hc-go btn">${nr ? 'Herhaal' : all ? 'Herbekijk' : nd ? 'Verder' : 'Begin'}</span>
          </a>
          <button class="hc-tog ibtn" type="button" aria-expanded="${open}" aria-controls="${sid}" aria-label="Stappen van ${chapLabel(c.num)}" title="${open ? 'Verberg de stappen' : 'Toon de stappen'}">${icoon('neer')}</button></div>
          <div class="hc-panel" id="${sid}" data-ch="${c.id}" ${open ? '' : 'hidden'}>
            <ol class="hc-steps">${ls.map((l, i) => `<li class="${this.status(l.id)}" data-les="${l.id}"><span class="nr" aria-hidden="true">${i + 1}</span><a href="#${l.id}">${titel(l.title)}</a>${this.statusSeg(l.id, 'st-mini')}</li>`).join('')}</ol>
            <div class="hc-acts">${nd < ls.length || nr ? '<button type="button" class="btn" data-act="ch-done">Alles gedaan</button>' : ''}${nd || nr || ls.some(l => this.ans[l.id]) ? '<button type="button" class="btn gevaar" data-act="ch-reset">Hoofdstuk resetten</button>' : ''}</div>
          </div>
        </li>`;
      });
      if (rows) feat += `<section class="groep"><h2>${p.title}</h2><ul class="hlist">${rows}</ul></section>`;
    });
    // verder waar je was: de laatst geopende stap, en als het kan de sectie waar je zat
    const last = store.get('last', ''), pos = store.get('pos', null), rf = last && this.findLesson(last);
    const ps = rf && pos && pos.id === last ? pos : null;
    const redoList = redo.length ? `<section class="groep"><h2>Opnieuw doen</h2><ul class="redo-list">${redo.map(({ l, c }) => `<li data-les="${l.id}"><a href="#${l.id}">${icoon('opnieuw', 'rl-ic')}<span class="rl-t">${titel(l.title)}</span><span class="rl-c">${chapLabel(c.num)}</span></a><button type="button" class="btn" data-st="done" data-id="${l.id}" title="Markeer als gedaan">Gedaan</button></li>`).join('')}</ul></section>` : '';
    const resume = rf ? `<a class="resume" href="#${last}${ps && ps.sec ? '/' + ps.sec : ''}"><span class="resume-lbl">Ga verder waar je was</span><span class="resume-ttl">${titel(rf.lesson.title)}</span><span class="resume-sub">${chapLabel(rf.ch.num)} · stap ${rf.index + 1} van ${rf.ch.lessons.length}${ps && ps.h ? ` · bij “${ps.h}”` : ''}</span><span class="btn primary">Verder</span></a>`
      : `<a class="resume" href="#${first.id}"><span class="resume-lbl">${totalDone || redo.length ? 'Begin vooraan' : 'Nog niet begonnen'}</span><span class="resume-ttl">Begin bij hoofdstuk 1</span><span class="resume-sub">${titel(first.title)}</span><span class="btn primary">Begin</span></a>`;
    const O = 2 * Math.PI * 38, deel = totalDone / total;
    main.innerHTML = `<div class="pg"><header class="pg-kop"><h1>${COURSE.title}</h1></header>
      <div class="dash">${resume}<section class="stand" aria-label="Voortgang in de hele cursus">
        <div class="ring" role="progressbar" aria-label="voortgang in de hele cursus" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${totalDone}"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="38"/>${totalDone ? `<circle cx="42" cy="42" r="38" stroke-dasharray="${(O * deel).toFixed(1)} ${O.toFixed(1)}"/>` : ''}</svg><b>${totalDone && deel < 0.01 ? '<1' : Math.floor(100 * deel)}%</b></div>
        <dl><dt>${icoon('gedaan', 'ok')}<span>Gedaan</span></dt><dd>${totalDone}</dd><dt>${icoon('opnieuw', 'warm')}<span>Opnieuw doen</span></dt><dd>${redo.length}</dd><dt>${icoon('cirkel')}<span>Te doen</span></dt><dd>${total - totalDone - redo.length}</dd></dl></section></div>
      ${redoList}${feat}</div>`;
    this.renderSidebar(null);
    document.title = COURSE.short;
    const rs = $('.resume', main); if (rs) ui.typeset(rs);
    if (!main._hcTog) main._hcTog = main.addEventListener('click', e => {
      if (!document.body.classList.contains('is-home')) return;
      const t = e.target.closest('.hc-tog');
      if (t) {
        const open = t.getAttribute('aria-expanded') !== 'true', pn = $('#' + t.getAttribute('aria-controls'));
        t.setAttribute('aria-expanded', open); pn.hidden = !open; this._open[open ? 'add' : 'delete'](pn.id);
        t.title = open ? 'Verberg de stappen' : 'Toon de stappen';
        return;
      }
      // status van één stap, of een actie voor een heel hoofdstuk
      const again = sel => { this.renderHome(); const f = sel && $(sel, main); if (f) f.focus({ preventScroll: true }); };
      const sb = e.target.closest('[data-st]');
      if (sb) { this.setStatus(sb.dataset.id, sb.dataset.st); again(`.hc-steps [data-id="${sb.dataset.id}"][data-st="${sb.dataset.st}"]`); return; }
      const ab = e.target.closest('[data-act]'); if (!ab) return;
      const pn = ab.closest('.hc-panel');
      if (ab.dataset.act === 'ch-done') { this.allLessons(pn.dataset.ch).forEach(l => this.setStatus(l.id, 'done')); again(`#${pn.id} .hc-acts button`); }
      else if (ab.dataset.act === 'ch-reset') this.vraagReset(pn.dataset.ch, () => $(`#${pn.id} .hc-acts button`)?.focus({ preventScroll: true }));
    }) || true;
  },

  /* Instellingen: weergave, voortgang en sneltoetsen */
  renderInstellingen() {
    const main = $('#content'), root = document.documentElement;
    this._pagina('is-instel');
    main.innerHTML = `<div class="pg"><header class="pg-kop"><h1 tabindex="-1">Instellingen</h1></header>
      <section class="groep"><h2>Weergave</h2>
        <div class="ik" data-i="thema">${icoon('thema')}<div class="ik-t" id="ik-thema">Thema</div></div>
        <div class="ik" data-i="tekst">${icoon('tekst')}<div class="ik-t" id="ik-tekst">Tekstgrootte van de lessen</div></div>
        <label class="ik">${icoon('beweeg')}<span class="ik-t">Animaties in het venster</span><input type="checkbox" role="switch" ${root.dataset.beweging === 'uit' ? '' : 'checked'}></label></section>
      <section class="groep"><h2>Voortgang</h2>
        <div class="ik">${icoon('verwijder')}<div class="ik-t">Alle voortgang wissen<small>Status en antwoorden in alle hoofdstukken</small></div><button type="button" class="btn gevaar" data-act="all-reset">Wissen</button></div></section>
      <section class="groep"><h2>Sneltoetsen</h2><dl class="toetsen">${[['Zoeken', '/', 'Ctrl+K'], ['Vorige stap', '←'], ['Volgende stap', '→'], ['Menu van een stap of hoofdstuk', 'Shift+F10'], ['Sluiten', 'Esc']].map(([t, ...k]) => `<div><dt>${t}</dt><dd>${k.map(x => `<kbd>${x}</kbd>`).join('')}</dd></div>`).join('')}</dl></section></div>`;
    const rij = (id, opties, nu, zet) => {
      const seg = el(`<div class="seg" role="radiogroup" aria-labelledby="ik-${id}">${opties.map(([v, t]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${v === nu}" tabindex="${v === nu ? 0 : -1}">${t}</button>`).join('')}</div>`), bs = [...seg.children];
      const kies = b => { bs.forEach(x => { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; }); b.focus(); zet(b.dataset.v); };
      seg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) kies(b); });
      seg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); kies(bs[(bs.indexOf(e.target) + d + bs.length) % bs.length]); } });
      $(`[data-i="${id}"]`, main).appendChild(seg);
    };
    rij('thema', [['systeem', 'Systeem'], ['light', 'Licht'], ['dark', 'Donker']], root.dataset.theme || 'systeem', v => this.setTheme(v));
    rij('tekst', [['klein', 'Klein'], ['normaal', 'Standaard'], ['groot', 'Groot']], root.dataset.tekst || 'normaal', v => { root.dataset.tekst = v; store.set('tekst', v); });
    $('input', main).addEventListener('change', e => { const v = e.target.checked ? 'aan' : 'uit'; root.dataset.beweging = v; store.set('beweging', v); });
    $('[data-act="all-reset"]', main).addEventListener('click', () => Fluent.dialoog({ titel: 'Alle voortgang wissen?', tekst: 'De status en je antwoorden in alle hoofdstukken worden gewist. Je kan dit niet ongedaan maken.', ja: 'Alles wissen',
      doe: () => { this.resetAll(); this._open.clear(); this.renderSidebar(null); Fluent.melding('Alle voortgang gewist'); } }));
    this.renderSidebar(null);
    document.title = `Instellingen · ${COURSE.short}`;
    $('h1', main).focus({ preventScroll: true });
  },

  renderLesson(found) {
    const { ch, lesson, index } = found, ls = ch.lessons, main = $('#content');
    document.body.classList.remove('is-home', 'is-instel'); Fluent.sluitMenu();
    main.innerHTML = '';
    const head = el(`<header class="lesson-head">
      <h1>${titel(lesson.title)}</h1><span class="lh-redo"${this.status(lesson.id) === 'redo' ? '' : ' hidden'}>${icoon('opnieuw', 's')}Opnieuw doen</span>${lesson.lead ? `<p class="lead">${lesson.lead}</p>` : ''}</header>`);
    main.appendChild(head);
    const wrap = el('<div class="lesson-wrap"></div>');
    const body = el('<div class="lesson"></div>');
    wrap.appendChild(body); main.appendChild(wrap);
    ui._plotWatch();
    ui._qctx = { id: lesson.id, n: 0 };
    try { lesson.build(body); ui.studyBottom(body, lesson); ui._qctx = null; ui.promoteStatements(body); ui.labelSteps(body); ui.autoTerms(body); ui.folding(body); Fluent.werkvlakken(body); ui.steady(body); } catch (e) { body.appendChild(el(`<p class="box opmerking">Deze stap kon niet geladen worden: ${String(e.message || e)}</p>`)); console.error(e); }
    ui._qctx = null;
    // "Op deze pagina": inhoud van de stap, rechts op brede schermen.
    // Ronde 11: elke sectie heeft een eigen adres (#les/s2); het adres volgt mee terwijl je leest,
    // zodat herladen of later terugkomen je op dezelfde plaats zet.
    const h2s = $$(':scope > h2, :scope > .prose > h2', body);
    window.removeEventListener('scroll', this._spy);
    if (h2s.length >= 2) {
      h2s.forEach((x, i) => { x.id = `${lesson.id}-s${i + 1}`; });
      const toc = el(`<aside class="toc" aria-label="Op deze pagina"><div class="toc-title">Op deze pagina</div>${h2s.map((x, i) => `<a href="#${lesson.id}/s${i + 1}" data-target="${x.id}">${x.textContent}</a>`).join('')}</aside>`);
      // smallere schermen: dezelfde lijst, ingeklapt onder de titel
      const tocM = el(`<details class="toc-m"><summary>Op deze pagina<span class="toc-n">${h2s.length} delen</span></summary><nav aria-label="Op deze pagina">${$$('a', toc).map(a => a.outerHTML).join('')}</nav></details>`);
      head.appendChild(tocM);
      const jump = e => {
        const a = e.target.closest('a[data-target]'); if (!a) return; e.preventDefault(); tocM.open = false;
        history.replaceState(null, '', a.getAttribute('href'));
        document.getElementById(a.dataset.target).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      };
      toc.addEventListener('click', jump); tocM.addEventListener('click', jump);
      wrap.appendChild(toc);
      let last;
      const spy = () => {
        let cur = null; h2s.forEach(x => { if (x.getBoundingClientRect().top < 180) cur = x; });
        const nu = h2s.indexOf(cur || h2s[0]);
        $$('a', toc).forEach((a, i) => { a.classList.toggle('on', i === nu); a.classList.toggle('gelezen', i < nu); });
        if (cur === last) return; last = cur;
        const sec = cur ? cur.id.slice(lesson.id.length + 1) : '';
        if (location.hash.slice(1).split('/')[0] === lesson.id) history.replaceState(null, '', `#${lesson.id}${sec ? '/' + sec : ''}`);
        store.set('pos', { id: lesson.id, sec, h: cur ? cur.textContent : '' });
      };
      this._spy = spy; window.addEventListener('scroll', spy, { passive: true }); spy();
    } else store.set('pos', { id: lesson.id, sec: '', h: '' });
    // vorige/volgende, ook over de grens van een hoofdstuk: na de laatste stap volgt het volgende hoofdstuk
    const { prev, next } = this.neighbours(ch, index);
    const pvT = prev && (prev.ch ? 'Vorig hoofdstuk' : 'Vorige stap'), nxT = next && (next.ch ? 'Volgend hoofdstuk' : 'Volgende stap');
    const naam = x => x.ch ? `${chapLabel(x.ch.num)}: ${x.ch.title}` : titel(x.l.title);
    $('#topnav').innerHTML = `<a class="tnav ${prev ? '' : 'off'}" data-dir="prev" ${prev ? `href="#${prev.l.id}"` : 'aria-disabled="true"'} aria-label="${pvT || 'Vorige stap'}" title="${pvT || 'Vorige stap'} (←)">${icoon('links')}</a><span class="tcount">${index + 1} / ${ls.length}</span><a class="tnav ${next ? '' : 'off'}" data-dir="next" ${next ? `href="#${next.l.id}" data-done="${lesson.id}"` : 'aria-disabled="true"'} aria-label="${nxT || 'Volgende stap'}" title="${nxT || 'Volgende stap'} (→)">${icoon('rechts')}</a>`;
    $('#cmdbar').hidden = false;
    $('#kruimels').innerHTML = [`<a href="#">Overzicht</a>`, `<a href="#${ls[0].id}" title="${ch.title}">${/^[EO]$/.test(ch.num) ? '' : chapLabel(ch.num) + ' · '}${ch.title}</a>`, `<span class="k" aria-current="page">${titel(lesson.title)}</span>`].map((k, i) => `<li>${i ? icoon('rechts') : ''}${k}</li>`).join('');
    const pager = el(`<nav class="pager">${prev ? `<a href="#${prev.l.id}"><small>← ${pvT}</small>${naam(prev)}</a>` : '<span></span>'}${next ? `<a class="next${next.ch ? ' chap-next' : ''}" href="#${next.l.id}" data-done="${lesson.id}"><small>${nxT} →</small>${naam(next)}</a>` : `<a class="next" href="#" data-done="${lesson.id}"><small>Einde van de cursus →</small>Terug naar het overzicht</a>`}</nav>`);
    pager.addEventListener('click', e => { const a = e.target.closest('[data-done]'); if (a) this.markDone(a.dataset.done); });
    body.appendChild(this.statusPanel(lesson, body, head));
    body.appendChild(pager); // in de leeskolom, even breed als de tekst
    // wie tot onderaan gelezen heeft, heeft de stap afgerond (ook zonder op "Volgende" te klikken)
    if (this._doneIO) this._doneIO.disconnect();
    if ('IntersectionObserver' in window) {
      this._doneIO = new IntersectionObserver(es => {
        if (es.some(x => x.isIntersecting) && window.scrollY > 200 && this.status(lesson.id) === 'todo') {
          this.markDone(lesson.id); this.renderSidebar(lesson.id); this.refreshStatus?.();
        }
      });
      this._doneIO.observe(pager);
    }
    this.renderSidebar(lesson.id);
    document.title = `${lesson.title} · H${ch.num}`;
    const h1 = $('h1', head); h1.tabIndex = -1; h1.focus({ preventScroll: true }); // schermlezer en toetsenbord beginnen bij de titel
    return ui.typeset(main);
  },

  /* Onderaan elke stap: zelf de status zetten (te doen / gedaan / opnieuw doen) en,
     als de stap vragen heeft, je antwoorden wissen. */
  statusPanel(lesson, body, head) {
    const id = lesson.id, p = el(`<section class="st-panel" aria-label="Jouw voortgang"><div class="st-row"><span class="st-lbl">Deze stap</span><span class="st-slot"></span></div><div class="st-ans" hidden></div></section>`);
    const paint = () => {
      $('.st-slot', p).innerHTML = this.statusSeg(id, 'st-seg');
      $('.lh-redo', head).hidden = this.status(id) !== 'redo';
      const [, ic, t] = this.STATUS.find(x => x[0] === this.status(id)); $('#statusBtn').innerHTML = `${icoon(ic, 's')}<span>${t}</span>${icoon('neer', 's')}`;
    };
    const ansLine = () => {
      const qs = $$('.quiz[data-qi]', body), a = this.ans[id] || {}, n = Object.keys(a).length, ok = Object.values(a).filter(x => x[1]).length, box = $('.st-ans', p);
      box.hidden = !qs.length || !n;
      if (box.hidden) { box.innerHTML = ""; return; }
      box.innerHTML = `<span>${n} van ${qs.length} vragen beantwoord, ${ok} juist.</span><button type="button" class="lnk warn" data-act="ans-reset">Wis mijn antwoorden</button>`;
    };
    this.refreshStatus = () => { if (p.isConnected) { paint(); } };
    this.refreshAnswers = () => { if (p.isConnected) ansLine(); };
    paint(); setTimeout(ansLine);
    p.addEventListener('click', e => {
      const b = e.target.closest('[data-st]');
      if (b) { this.setStatus(id, b.dataset.st); paint(); this.renderSidebar(id); $(`[data-st="${b.dataset.st}"]`, p).focus(); return; }
      const r = e.target.closest('[data-act="ans-reset"]');
      if (r) Fluent.dialoog({ titel: 'Antwoorden wissen?', tekst: 'Je antwoorden op de vragen van deze stap worden gewist.', ja: 'Wissen', doe: () => {
        this.resetLessons([id], true); $$('.quiz[data-qi]', body).forEach(q => q._reset?.()); ansLine();
        $('.quiz[data-qi]', body)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } });
    });
    return p;
  },

  /* hoofdstukken in de volgorde van de cursus (enkel die met lessen) */
  chapterOrder() { return COURSE.parts.flatMap(p => p.chapters).map(c => c.id && CHAPTERS[c.id]).filter(Boolean); },

  /* vorige en volgende stap; aan de rand van een hoofdstuk het vorige of volgende hoofdstuk (met ch) */
  neighbours(ch, index) {
    const ls = ch.lessons, order = this.chapterOrder(), ci = order.indexOf(ch), pc = order[ci - 1], nc = order[ci + 1];
    return {
      prev: ls[index - 1] ? { l: ls[index - 1] } : pc ? { l: pc.lessons[pc.lessons.length - 1], ch: pc } : null,
      next: ls[index + 1] ? { l: ls[index + 1] } : nc ? { l: nc.lessons[0], ch: nc } : null,
    };
  },

  /* naar een genummerde formule (eq-2.4) of stelling (st-2.4.1) in de huidige les, en die even oplichten */
  goRef(sec, smooth) {
    const a = $(`.lesson [data-xt="${sec}"]`); if (!a) return false;
    const f = a.closest('.foldable.folded'); if (f) $('.fold-head', f).click();
    for (let d = a.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    let t = a;
    if (a.classList.contains('eq-anchor')) { // de formule zelf: het eerste element na het anker
      for (let n = a.nextSibling; n; n = n.nextSibling) if (n.nodeType === 1) { t = n; break; }
    }
    t.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
    if (t !== a || !a.classList.contains('eq-anchor')) {
      t.classList.remove('xflash'); void t.offsetWidth; t.classList.add('xflash');
      clearTimeout(this._xfT); this._xfT = setTimeout(() => t.classList.remove('xflash'), 2400);
    }
    return true;
  },

  /* naar sectie sN van de huidige les (zonder sectie: bovenaan) */
  goSection(id, sec, smooth) {
    if (sec && /^(eq|st)-/.test(sec)) return this.goRef(sec, smooth);
    const t = sec && document.getElementById(`${id}-${sec}`);
    if (t) t.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    else window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  },

  /* na een zoekopdracht: het gevonden blok opzoeken (via zijn vingerafdruk), openklappen als het
     ingeklapt zit, en het zoekwoord erin even markeren */
  flashHit() {
    const hit = this._hit; this._hit = null;
    const body = $('.lesson'); if (!hit || !body) return false;
    const REJ = 'mjx-container, svg, script, style, .tip, .fold-hint, .fold-btn, .info-btn, .demo-body, .quiz, .pager';
    const texts = root => { const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(REJ) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }); for (let n; (n = w.nextNode());) out.push(n); return out; };
    const sec = location.hash.slice(1).split('/')[1], start = sec && document.getElementById(`${this._cur}-${sec}`);
    const after = x => !start || start === x || start.contains(x) || (start.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING);
    const cands = $$(Zoek.BLOCK, body).filter(x => Zoek.fold(texts(x).map(n => n.nodeValue).join('').replace(/\s+/g, ' ')).includes(hit.fp));
    const target = cands.find(after) || cands[0]; // geen blok gevonden: dan het eerste voorkomen vanaf de sectie
    let m = null;
    for (const word of Zoek.words(hit.q)) {
      for (const n of target ? texts(target) : texts(body).filter(after)) {
        const { n: t, map } = Zoek.normMap(n.nodeValue), at = t.indexOf(word);
        if (at < 0) continue;
        const r = document.createRange(); r.setStart(n, map[at]); r.setEnd(n, map[at + word.length - 1] + 1);
        m = document.createElement('mark'); m.className = 'hit'; r.surroundContents(m); break;
      }
      if (m) break;
    }
    const show = m || target; if (!show) return false;
    const f = show.closest('.foldable.folded'); if (f) $('.fold-head', f).click();
    for (let d = show.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    if (!m) target.classList.add('hit-block');
    show.scrollIntoView({ block: 'center' });
    setTimeout(() => show.classList.add('fade'), 2200);
    setTimeout(() => {
      if (!m) { target.classList.remove('hit-block', 'fade'); return; }
      if (m.isConnected) { const t = m.parentNode; m.replaceWith(...m.childNodes); t.normalize(); }
    }, 4200);
    return true;
  },

  route() {
    const [id, sec] = location.hash.slice(1).split('/');
    const found = id ? this.findLesson(id) : null;
    if (this._menu) this._menu(false); else $('#sidebar').classList.remove('open');
    if (found && this._cur === id && $('.lesson')) { if (!this.flashHit()) this.goSection(id, sec, true); return; } // zelfde les: enkel scrollen
    window.scrollTo(0, 0);
    this._cur = found ? id : null;
    if (found) {
      const done = this.renderLesson(found);
      store.set('last', id);
      if (sec || this._hit) { if (!/^(eq|st)-/.test(sec || '')) this.goSection(id, sec); done.then(() => { if (!this.flashHit()) this.goSection(id, sec); }); }
    } else if (id === 'instellingen') this.renderInstellingen(); else this.renderHome();
  },

  /* Eén zwevende uitlegballon voor alle begrippen (.term); blijft binnen het scherm */
  initTooltips() {
    const tip = el('<div class="tooltip" role="tooltip" hidden></div>');
    document.body.appendChild(tip);
    let cur = null;
    let timer = 0;
    const place = t => {
      const r = t.getBoundingClientRect(), W = document.documentElement.clientWidth;
      const w = Math.min(340, W - 24); tip.style.width = w + 'px';
      const left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, W - w - 12));
      tip.style.left = left + 'px';
      const h = tip.offsetHeight, up = r.bottom + 12 + h > window.innerHeight - 8 && r.top - h - 12 > 8;
      tip.style.top = (up ? r.top - h - 10 : r.bottom + 10) + 'px';
      tip.classList.toggle('up', up);
      /* het pijltje wijst naar het midden van het begrip */
      tip.style.setProperty('--ax', Math.max(14, Math.min(r.left + r.width / 2 - left, w - 14)) + 'px');
    };
    const show = (t, delay = 0) => {
      clearTimeout(timer);
      const go = () => {
        cur = t; tip.innerHTML = $('.tip', t).innerHTML; tip.hidden = false; place(t);
        t.setAttribute('aria-expanded', 'true');
      };
      if (delay) timer = setTimeout(go, delay); else go();
    };
    const hide = () => { clearTimeout(timer); if (cur) cur.setAttribute('aria-expanded', 'false'); cur = null; tip.hidden = true; };
    document.addEventListener('mouseover', e => { const t = e.target.closest('.term, .info-btn'); if (t && t !== cur) show(t, 120); });
    document.addEventListener('mouseout', e => { const t = e.target.closest('.term, .info-btn'); if (t && !t.contains(e.relatedTarget)) hide(); });
    document.addEventListener('focusin', e => { const t = e.target.closest('.term, .info-btn'); if (t) show(t); });
    document.addEventListener('focusout', e => { if (e.target.closest('.term, .info-btn')) hide(); });
    document.addEventListener('click', e => { const t = e.target.closest('.term, .info-btn'); if (!t) hide(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', hide, { passive: true });
  },

  /* Voorvertoning van een verwijzing (a.xref, zie ui.xrefs): met de muis bij hover, op een
     aanraakscherm bij de eerste tik (een tweede tik volgt de link). Eén zwevend kaartje dat
     binnen het scherm blijft; formules worden één keer gezet en daarna bewaard. */
  initXref() {
    const pop = el('<div class="xpop" role="dialog" aria-live="polite" hidden><div class="xpop-head"></div><div class="xpop-body"></div><a class="xpop-go"></a></div>');
    document.body.appendChild(pop);
    const head = $('.xpop-head', pop), body = $('.xpop-body', pop), go = $('.xpop-go', pop), cache = new Map();
    let cur = null, tOpen = 0, tHide = 0, touch = false, seq = 0;
    const place = () => {
      if (!cur) return;
      const r = cur.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight;
      const w = Math.min(480, W - 24); pop.style.width = w + 'px';
      pop.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, W - w - 12)) + 'px';
      const h = pop.offsetHeight, below = r.bottom + 8;
      const up = below + h > H - 8 && r.top - h - 8 > 8;
      pop.style.top = (up ? r.top - h - 8 : Math.max(8, Math.min(below, H - h - 8))) + 'px';
      pop.classList.toggle('up', up);
    };
    const fill = a => {
      const [kind, key] = a.dataset.ref.split(':'), r = kind === 'eq' ? REFS.eq[key] : REFS.st[key];
      const f = this.findLesson(r.l), here = a.dataset.here === '1' || r.l === this._cur;
      const what = kind === 'eq' ? 'vergelijking' : r.k.toLowerCase();
      head.innerHTML = kind === 'eq' ? `<span class="xpop-k">Vergelijking (${key})</span>`
        : `<span class="xpop-k">${r.k} ${key}</span>${r.title ? `<span class="xpop-t">${r.title}</span>` : ''}`;
      go.href = a.getAttribute('href');
      go.innerHTML = here ? `Naar de ${what} in deze stap <span aria-hidden="true">↓</span>`
        : `<span class="xpop-where">${f ? `${chapLabel(f.ch.num)} · ${f.lesson.title}` : ''}</span><span class="xpop-arrow" aria-hidden="true">→</span>`;
      go.setAttribute('aria-label', here ? `Naar de ${what} in deze stap` : `Naar ${what} ${key}${f ? `, ${f.lesson.title}` : ''}`);
      const k = a.dataset.ref;
      if (cache.has(k)) { body.innerHTML = cache.get(k); return Promise.resolve(); }
      body.innerHTML = kind === 'eq' ? `$$${r.t}$$` : r.h;
      const n = ++seq;
      return ui.typeset(body).then(() => { if (n === seq && window.MathJax && MathJax.typesetPromise) cache.set(k, body.innerHTML); });
    };
    const show = a => {
      clearTimeout(tHide);
      if (cur === a && !pop.hidden) return;
      if (cur) cur.removeAttribute('aria-expanded');
      cur = a; a.setAttribute('aria-expanded', 'true');
      pop.hidden = false; pop.style.visibility = 'hidden';
      fill(a).then(() => { if (cur !== a) return; place(); pop.style.visibility = ''; });
    };
    const hide = () => { clearTimeout(tOpen); clearTimeout(tHide); if (cur) cur.removeAttribute('aria-expanded'); cur = null; pop.hidden = true; };
    const later = () => { clearTimeout(tOpen); clearTimeout(tHide); tHide = setTimeout(hide, 220); };
    document.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; }, true);
    document.addEventListener('mouseover', e => {
      if (touch) return;
      const a = e.target.closest('a.xref');
      if (a) { clearTimeout(tHide); if (a !== cur) { clearTimeout(tOpen); tOpen = setTimeout(() => show(a), cur ? 0 : 140); } }
      else if (e.target.closest('.xpop')) clearTimeout(tHide);
    });
    document.addEventListener('mouseout', e => {
      if (touch || !cur) return;
      const from = e.target.closest('a.xref, .xpop'), to = e.relatedTarget && e.relatedTarget.closest?.('a.xref, .xpop');
      if (from && from !== to) { if (to === cur || to === pop) return; later(); }
    });
    document.addEventListener('focusin', e => { const a = e.target.closest('a.xref'); if (a && !touch) show(a); });
    document.addEventListener('focusout', e => { if (e.target.closest('a.xref, .xpop') && !pop.contains(e.relatedTarget) && e.relatedTarget !== cur) later(); });
    document.addEventListener('click', e => {
      const a = e.target.closest('a.xref');
      if (a) {
        if (touch && cur !== a) { e.preventDefault(); show(a); return; } // eerste tik: enkel tonen
        const sec = a.getAttribute('href').split('/')[1];
        if (a.dataset.here === '1' && this.goRef(sec, true)) e.preventDefault();
        hide(); return;
      }
      if (e.target.closest('.xpop-go')) {
        const sec = go.getAttribute('href').split('/')[1];
        if (cur && cur.dataset.here === '1' && this.goRef(sec, true)) e.preventDefault();
        hide(); return;
      }
      if (!e.target.closest('.xpop')) hide();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) { const a = cur; hide(); if (document.activeElement === pop || pop.contains(document.activeElement)) a.focus(); } });
    window.addEventListener('scroll', () => { if (cur && !pop.contains(document.activeElement)) { if (touch) place(); else hide(); } }, { passive: true });
    window.addEventListener('resize', place);
    window.addEventListener('hashchange', hide);
  },

  /* licht of donker: volgt het toestel tot je zelf kiest; kies je weer hetzelfde als het toestel, dan volgt het opnieuw */
  initTheme() {
    const root = document.documentElement, btn = $('#themeBtn'), mq = matchMedia('(prefers-color-scheme: dark)');
    const dark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches);
    const paint = () => { const d = dark(), t = d ? 'Licht thema' : 'Donker thema'; btn.innerHTML = icoon(d ? 'zon' : 'maan'); btn.title = t; btn.setAttribute('aria-label', t); };
    btn.addEventListener('click', () => {
      const nu = dark() ? 'light' : 'dark', same = (nu === 'dark') === mq.matches;
      this.setTheme(same ? 'systeem' : nu);
    });
    this.setTheme = v => { // 'systeem', 'light' of 'dark'
      if (v === 'systeem') delete root.dataset.theme; else root.dataset.theme = v;
      store.set('theme', v === 'systeem' ? null : v); paint();
      if (document.body.classList.contains('is-instel')) $$('[data-i="thema"] [role="radio"]').forEach(b => { const on = b.dataset.v === v; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    };
    mq.addEventListener('change', paint); paint();
  },

  init() {
    this.initTheme();
    // geen gewone #-link: de hash is van de router
    $('#skipBtn').addEventListener('click', () => { const h = $('#content h1'); h.tabIndex = -1; h.focus(); });
    this.initNav();
    Fluent.initAflezen();
    this.initTooltips();
    this.initXref();
    window.addEventListener('hashchange', () => this.route());
    // gsm: inhoud schuift over de les; een donkere achtergrond erachter sluit hem bij een tik
    const scrim = el('<div class="scrim" hidden></div>'); document.body.appendChild(scrim);
    const menu = open => { $('#sidebar').classList.toggle('open', open); scrim.hidden = !open; if (!breed.matches) $('#menuBtn').setAttribute('aria-expanded', open); };
    this._menu = menu;
    // breed scherm: het paneel klapt in tot een smalle strook met de nummers (de keuze blijft bewaard)
    const breed = matchMedia('(min-width: 901px)'), mb = $('#menuBtn'); mb.innerHTML = icoon('menu');
    const smal = v => { document.body.classList.toggle('nav-smal', v); mknop(); };
    const mknop = () => { const t = !breed.matches ? 'Inhoud tonen' : document.body.classList.contains('nav-smal') ? 'Navigatiepaneel openen' : 'Navigatiepaneel inklappen'; mb.title = t; mb.setAttribute('aria-label', t); mb.setAttribute('aria-expanded', breed.matches ? !document.body.classList.contains('nav-smal') : $('#sidebar').classList.contains('open')); };
    smal(store.get('smal', false) === true); breed.addEventListener('change', () => { menu(false); mknop(); });
    mb.addEventListener('click', () => { if (breed.matches) { const v = !document.body.classList.contains('nav-smal'); smal(v); store.set('smal', v); } else menu(!$('#sidebar').classList.contains('open')); });
    scrim.addEventListener('click', () => menu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) menu(false); });
    $('#topnav').addEventListener('click', e => { const a = e.target.closest('[data-done]'); if (a) this.markDone(a.dataset.done); });
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; // de router zet de plaats zelf terug
    Zoek.init();
    // sneltoetsen: / of Ctrl+K zoeken, ← en → vorige en volgende stap
    document.addEventListener('keydown', e => {
      if (e.defaultPrevented) return;
      const typing = e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) { e.preventDefault(); Zoek.open(); return; }
      if (typing || Zoek.isOpen() || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // Ronde 13: staat de focus in een demo (knop, keuzerij, speler), dan horen de pijltjes bij die demo
      if (e.target.closest && e.target.closest('.demo, .fig-plot, figure, .controls, .player, .seg, .menu, dialog')) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const a = $(`#topnav a.tnav[data-dir="${e.key === 'ArrowLeft' ? 'prev' : 'next'}"]:not(.off)`);
        if (a) { e.preventDefault(); a.click(); }
      }
    });
    this.route();
  },
};


/* ---------------------------------------------------------------------
   Zoeken (Ronde 11): één venster over alle stappen van de cursus.
   De index wordt pas gemaakt als je het venster de eerste keer opent: elke les
   wordt dan los (buiten de pagina) opgebouwd en de tekst per kop, kader en
   alinea bewaard, met de sectie (#les/sN) waarin hij staat.
   --------------------------------------------------------------------- */
const Zoek = {
  idx: null, busy: false, cbs: [], q: '', act: 0,
  BLOCK: 'h2,h3,h4,p,li,figcaption,dt,dd,.th-head,.ex-head,.box-title,.nt-head,.demo-head,.lead',
  SKIP: 'svg,script,style,.demo-body,.quiz,.algo,table,.fold-hint,.fold-btn,.info-btn,summary,.tip',
  KADER: '.th-eyebrow,.th-sub,.ex-eyebrow,.ex-sub,.box-title .lbl,.box-title .sub,.nt-eyebrow,.nt-sub,.demo-head .tag,.demo-head .t',

  fold: s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(),
  /* genormaliseerde tekst met per teken de plaats in de oorspronkelijke tekst */
  normMap(s) { let n = ''; const map = []; for (let i = 0; i < s.length; i++) for (const c of Zoek.fold(s[i])) { n += c; map.push(i); } return { n, map }; },
  words(q) { return Zoek.fold(q).split(/[\s,;]+/).filter(w => w.length > 1); },
  esc: s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),

  indexLesson(ch, l) {
    const d = document.createElement('div'), ts = ui.typeset;
    ui.typeset = () => Promise.resolve(); // niets zetten in een les die niet op de pagina staat
    try { l.build(d); } catch { return []; } finally { ui.typeset = ts; }
    const h2s = $$(':scope > h2, :scope > .prose > h2', d), blocks = new Map();
    const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(this.SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n; (n = w.nextNode());) { const b = n.parentElement.closest(this.BLOCK) || n.parentElement; blocks.set(b, (blocks.get(b) || '') + n.nodeValue); }
    const out = [];
    blocks.forEach((txt, b) => {
      const kader = b.matches('.th-head,.ex-head,.box-title,.nt-head,.demo-head');
      const fp = Zoek.fold(txt.replace(/\s+/g, ' ').split(/\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$/).map(x => x.trim()).sort((a, c) => c.length - a.length)[0] || '').slice(0, 40);
      if (kader) txt = $$(this.KADER, b).map(x => x.textContent.trim()).filter(Boolean).join(' · ') || txt;
      txt = txt.replace(/\s+/g, ' ').trim(); if (!txt) return;
      const segs = txt.split(/(\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$)/); // even: tekst, oneven: formule
      const plain = segs.filter((_, i) => i % 2 === 0).join(' ');
      if (!/\p{L}{2}/u.test(plain)) return; // enkel een formule
      let sec = 0; h2s.forEach((h, i) => { if (h === b || h.contains(b) || (h.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)) sec = i + 1; });
      if (h2s.length < 2) sec = 0;
      out.push({ sec, kind: b.matches('h2,h3') ? 'kop' : kader ? 'kader' : 'tekst', segs, fp, f: Zoek.fold(plain), h: sec ? h2s[sec - 1].textContent.trim() : '' });
    });
    return out;
  },

  /* index in kleine stukjes opbouwen, zodat de pagina blijft reageren */
  ensure(cb) {
    if (this.idx) return cb();
    this.cbs.push(cb); if (this.busy) return; this.busy = true;
    const todo = [], acc = [];
    App.chapterOrder().forEach(ch => ch.lessons.forEach(l => todo.push([ch, l])));
    const step = () => {
      const end = performance.now() + 25;
      while (todo.length && performance.now() < end) {
        const [ch, l] = todo.shift();
        acc.push({ ch, l, ft: Zoek.fold(l.title.replace(/\\\(|\\\)/g, '')), blocks: this.indexLesson(ch, l) });
      }
      if (todo.length) return setTimeout(step, 0);
      this.idx = acc; this.busy = false; this.cbs.splice(0).forEach(f => f());
    };
    step();
  },

  find(q) {
    const ws = this.words(q); if (!ws.length) return [];
    const start = w => new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const res = [];
    this.idx.forEach(({ ch, l, ft, blocks }) => {
      const hits = [];
      if (ws.every(w => ft.includes(w))) hits.push({ score: 100, b: null });
      blocks.forEach(b => {
        if (!ws.every(w => b.f.includes(w))) return;
        hits.push({ score: (b.kind === 'kop' ? 60 : b.kind === 'kader' ? 45 : 10) + (ws.every(w => start(w).test(b.f)) ? 8 : 0), b });
      });
      if (!hits.length) return;
      hits.sort((a, b) => b.score - a.score);
      // per les hoogstens twee treffers, in verschillende secties
      const pick = []; hits.forEach(h => { if (pick.length < 2 && !(h.b && pick.some(p => p.b && p.b.sec === h.b.sec))) pick.push(h); });
      res.push({ ch, l, hits: pick, score: hits[0].score + Math.min(hits.length, 12) });
    });
    return res.sort((a, b) => b.score - a.score).slice(0, 15);
  },

  /* tekst escapen en de zoekwoorden markeren (accentongevoelig) */
  mark(s, ws) {
    const { n, map } = this.normMap(s), m = [];
    ws.forEach(w => { for (let p = n.indexOf(w); p >= 0; p = n.indexOf(w, p + w.length)) m.push([map[p], map[p + w.length - 1] + 1]); });
    m.sort((a, b) => a[0] - b[0]);
    let out = '', at = 0;
    m.forEach(([a, z]) => { if (a < at) return; out += this.esc(s.slice(at, a)) + '<mark>' + this.esc(s.slice(a, z)) + '</mark>'; at = z; });
    return out + this.esc(s.slice(at));
  },

  /* fragment rond de eerste treffer; formules blijven heel (MathJax zet ze) */
  snippet(b, ws) {
    const g = b.segs;
    let i = g.findIndex((x, k) => k % 2 === 0 && ws.some(w => this.fold(x).includes(w))); if (i < 0) i = 0;
    let lo = i, hi = i, len = g[i].length;
    while (len < 170 && (lo > 0 || hi < g.length - 1)) {
      if (hi < g.length - 1) len += g[++hi].length;
      if (len < 170 && lo > 0) len += g[--lo].length;
    }
    let html = lo > 0 ? '… ' : '';
    for (let k = lo; k <= hi; k++) {
      let x = g[k];
      if (k % 2) { html += this.esc(x); continue; }
      if (k === i && x.length > 230) {
        const at = Math.max(0, this.fold(x).indexOf(ws.find(w => this.fold(x).includes(w)) || ''));
        const a = Math.max(0, x.lastIndexOf(' ', Math.max(0, at - 80)) + 1), z = x.indexOf(' ', Math.min(x.length, at + 140));
        x = (a > 0 ? '… ' : '') + x.slice(a, z < 0 ? x.length : z) + (z > 0 ? ' …' : '');
      } else if (k !== i && x.length > 120) x = k < i ? '… ' + x.slice(x.indexOf(' ', x.length - 100) + 1) : x.slice(0, x.lastIndexOf(' ', 100)) + ' …';
      html += this.mark(x, ws);
    }
    return html + (hi < g.length - 1 ? ' …' : '');
  },

  render() {
    const list = this.list, q = this.inp.value.trim();
    if (q === this.q && list.dataset.ready) return; this.q = q; list.dataset.ready = '';
    if (Zoek.words(q).length === 0) { list.innerHTML = `<p class="sr-msg">Zoek in alle stappen van de cursus, bijvoorbeeld <b>Rayleigh</b>, <b>Householder</b> of <b>B-spline</b>.</p>`; list.dataset.ready = '1'; return; }
    if (!this.idx) { list.innerHTML = '<p class="sr-msg">Even alles doorzoekbaar maken…</p>'; this.ensure(() => { this.q = null; this.render(); }); return; }
    const ws = this.words(q), res = this.find(q);
    if (!res.length) { list.innerHTML = `<p class="sr-msg">Niets gevonden voor “${this.esc(q)}”.</p>`; list.dataset.ready = '1'; return; }
    list.innerHTML = res.map(({ ch, l, hits }) => `<div class="sr-group"><a class="sr-hit sr-les" href="#${l.id}"><span class="sr-ttl">${this.mark(l.title, ws)}</span><span class="sr-ch">${chapLabel(ch.num)}</span></a>${
      hits.filter(h => h.b).map(h => `<a class="sr-hit" href="#${l.id}${h.b.sec ? '/s' + h.b.sec : ''}" data-fp="${this.esc(h.b.fp)}">${h.b.h && h.b.kind !== 'kop' ? `<span class="sr-sec">${this.esc(h.b.h)}</span>` : ''}<span class="sr-snip">${this.snippet(h.b, ws)}</span></a>`).join('')}</div>`).join('');
    list.dataset.ready = '1'; this.act = 0; this.paint();
    ui.typeset(list);
  },

  paint() {
    const as = $$('.sr-hit', this.list);
    as.forEach((a, i) => a.classList.toggle('act', i === this.act));
    if (as[this.act]) as[this.act].scrollIntoView({ block: 'nearest' });
  },

  go(a) {
    const h = a.getAttribute('href'); this.close(); App._hit = a.dataset.fp ? { q: this.inp.value.trim(), fp: a.dataset.fp } : null;
    if (location.hash === h) App.route(); else location.hash = h;
  },

  isOpen() { return this.box && !this.box.hidden; },
  open() {
    if (!this.box) return;
    // zonder scrollbar-gutter (oudere Safari): breedte van de scrollbalk als padding, anders verspringt de inhoud
    if (!CSS.supports('scrollbar-gutter', 'stable')) document.body.style.setProperty('--sbw', (innerWidth - document.documentElement.clientWidth) + 'px');
    this.box.hidden = false; document.body.classList.add('sr-open');
    this.inp.focus(); this.inp.select(); this.q = null; this.render();
  },
  close() {
    if (!this.isOpen()) return;
    this.box.hidden = true; document.body.classList.remove('sr-open'); this.btn.focus({ preventScroll: true });
  },

  init() {
    const ico = icoon('zoek', 's');
    this.btn = el(`<button class="search-btn" type="button" aria-label="Zoeken" title="Zoeken (/ of Ctrl+K)">${ico}<span class="search-txt">Zoeken in de cursus</span><kbd>/</kbd></button>`);
    $('#zoekVak').appendChild(this.btn);
    this.box = el(`<div class="sr" hidden><div class="sr-panel" role="dialog" aria-modal="true" aria-label="Zoeken in de cursus">
      <div class="sr-field">${ico}<input type="search" placeholder="Zoek een begrip, stelling of voorbeeld" aria-label="Zoekterm" autocomplete="off" spellcheck="false"><button type="button" class="ibtn sr-close" aria-label="Sluiten" title="Sluiten (Esc)">${icoon('sluit')}</button></div>
      <div class="sr-list" role="listbox"></div>
      <div class="sr-foot"><span><kbd>↑</kbd><kbd>↓</kbd> kiezen</span><span><kbd>Enter</kbd> openen</span><span><kbd>Esc</kbd> sluiten</span></div></div></div>`);
    document.body.appendChild(this.box);
    this.inp = $('input', this.box); this.list = $('.sr-list', this.box);
    let t;
    this.btn.addEventListener('click', () => this.open());
    this.btn.addEventListener('pointerenter', () => this.ensure(() => {}), { once: true }); // alvast opbouwen
    $('.sr-close', this.box).addEventListener('click', () => this.close());
    this.box.addEventListener('click', e => { if (e.target === this.box) this.close(); });
    this.inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => this.render(), 120); });
    this.inp.addEventListener('keydown', e => {
      const n = $$('.sr-hit', this.list).length;
      if (e.key === 'ArrowDown' && n) { e.preventDefault(); this.act = (this.act + 1) % n; this.paint(); }
      else if (e.key === 'ArrowUp' && n) { e.preventDefault(); this.act = (this.act - 1 + n) % n; this.paint(); }
      else if (e.key === 'Enter') { e.preventDefault(); clearTimeout(t); this.render(); const a = $$('.sr-hit', this.list)[this.act]; if (a) this.go(a); }
    });
    this.box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(); } });
    this.list.addEventListener('click', e => { const a = e.target.closest('.sr-hit'); if (a) { e.preventDefault(); this.go(a); } });
    this.list.addEventListener('mousemove', e => { const a = e.target.closest('.sr-hit'); if (!a) return; const i = $$('.sr-hit', this.list).indexOf(a); if (i !== this.act) { this.act = i; this.paint(); } });
  },
};
