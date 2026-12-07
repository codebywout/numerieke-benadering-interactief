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
};

const CHAPTERS = {};
function registerChapter(ch) { CHAPTERS[ch.id] = ch; }
const chapLabel = n => (/^[A-Z]$/.test(String(n)) ? 'Bijlage ' : 'Hoofdstuk ') + n;

/* ---------------------------------------------------------------------
   Kleine hulpfuncties
   --------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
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
    if (window.MathJax && MathJax.typesetPromise) {
      return MathJax.typesetPromise([node]).then(() => ui.fitMath(node)).catch(() => {});
    }
    return Promise.resolve();
  },
  /* Te brede displayformules (op gsm) kleiner zetten zodat ze passen; tot 60 %, daaronder scrollen.
     Een ResizeObserver herberekent dit zodra een ingeklapt blok zichtbaar wordt of de breedte wijzigt. */
  fitMath(node) {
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
    /* de MathJax-lettertypen laden asynchroon: breedtes veranderen nog even na het zetten */
    [250, 1200, 3000].forEach(t => setTimeout(() => ms.forEach(m => m.isConnected && fit(m)), t));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ms.forEach(m => m.isConnected && fit(m)));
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
    const ico = {
      stelling: '<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',
      definitie: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
      opmerking: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.01"/>',
    };
    const svg = t => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ico[t]}</svg>`;
    if (type === 'eigenschap') return `<div class="box stelling th"><div class="th-head"><span class="th-ico" aria-hidden="true">${svg('stelling')}</span><span class="th-ttl"><span class="th-eyebrow">${head}</span>${sub ? `<span class="th-sub">${cap(sub)}</span>` : ''}</span></div><div class="th-body">${body}</div></div>`;
    if (type === 'stelling' || type === 'definitie') // kaart: kop met icoon, label en titel; een volgend bewijs schuift erin (ui.folding)
      return `<div class="box ${type} th"><div class="th-head"><span class="th-ico" aria-hidden="true">${svg(type)}</span><span class="th-ttl"><span class="th-eyebrow">${head}</span>${sub ? `<span class="th-sub">${cap(sub)}</span>` : ''}</span></div><div class="th-body">${body}</div></div>`;
    if (type === 'opmerking') // notitie: icoon links, label en tekst rechts
      return `<div class="box ${type} nt"><span class="nt-ico" aria-hidden="true">${svg(type)}</span><div class="nt-main"><div class="nt-head"><span class="nt-eyebrow">${head}</span>${sub ? `<span class="nt-sub">${cap(sub)}</span>` : ''}</div>${body}</div></div>`;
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
  autoTerms(root) {
    const used = new Set($$('.term', root).map(t => t.dataset.key));
    const skip = 'h1,h2,h3,.demo,.quiz,.algo,.box-title,.th-head,.nt-head,a,button,summary,.term,table.data,mjx-container,code,.pager';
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
          used.add(key); done = true; break;
        }
      }
    }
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

  /* SVG-lijngrafiek. series: [{pts:[[x,y]], color:'var(--accent)', dash, marker, width, label}] */
  plot(o) {
    const W = o.width || 680, Hh = o.height || 260, ml = 58, mr = 16, mt = 12, mb = 40;
    const pw = W - ml - mr, ph = Hh - mt - mb;
    const ylog = !!o.ylog;
    const tr = v => ylog ? Math.log10(Math.max(v, 1e-300)) : v;
    const [x0, x1] = o.x, [y0r, y1r] = o.y, y0 = tr(y0r), y1 = tr(y1r);
    const X = x => ml + (x - x0) / (x1 - x0) * pw;
    const Y = y => mt + ph - (Math.min(Math.max(tr(y), y0 - 5), y1 + 5) - y0) / (y1 - y0) * ph;
    const clipId = 'c' + Math.random().toString(36).slice(2, 8);
    let s = `<svg class="plot" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${o.aria || 'grafiek'}"><defs><clipPath id="${clipId}"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>`;
    // raster + ticks y
    const yt = o.yticks || (ylog ? niceLogTicks(y0, y1) : niceTicks(y0, y1, 5));
    yt.forEach(t => {
      const yy = mt + ph - (t - y0) / (y1 - y0) * ph;
      s += `<line class="grid" x1="${ml}" x2="${ml + pw}" y1="${yy}" y2="${yy}"/>`;
      s += `<text x="${ml - 8}" y="${yy + 4}" text-anchor="end">${ylog ? '10' + sup(t) : fmtTick(t)}</text>`;
    });
    const xt = o.xticks || niceTicks(x0, x1, 7);
    xt.forEach(t => {
      const xx = X(t);
      s += `<line class="grid" x1="${xx}" x2="${xx}" y1="${mt}" y2="${mt + ph}"/>`;
      s += `<text x="${xx}" y="${mt + ph + 18}" text-anchor="middle">${fmtTick(t)}</text>`;
    });
    if (!ylog && y0 < 0 && y1 > 0) s += `<line class="axis" x1="${ml}" x2="${ml + pw}" y1="${Y(0)}" y2="${Y(0)}"/>`;
    s += `<line class="axis" x1="${ml}" x2="${ml}" y1="${mt}" y2="${mt + ph}"/><line class="axis" x1="${ml}" x2="${ml + pw}" y1="${mt + ph}" y2="${mt + ph}"/>`;
    if (o.xlabel) s += `<text x="${ml + pw / 2}" y="${Hh - 4}" text-anchor="middle">${o.xlabel}</text>`;
    if (o.ylabel) s += `<text x="14" y="${mt + ph / 2}" text-anchor="middle" transform="rotate(-90 14 ${mt + ph / 2})">${o.ylabel}</text>`;
    s += `<g clip-path="url(#${clipId})">`;
    (o.series || []).forEach(se => {
      const pts = se.pts.filter(p => Number.isFinite(p[1]) && (!ylog || p[1] > 0));
      const col = se.color || 'var(--accent)';
      if (!se.noLine && pts.length > 1) {
        const dpath = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
        s += `<path d="${dpath}" style="fill:none;stroke:${col};stroke-width:${se.width || 2};${se.dash ? 'stroke-dasharray:' + se.dash : ''}"/>`;
      }
      if (se.marker) pts.forEach(p => {
        s += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${se.r || 3.5}" style="fill:${se.fill || col};stroke:var(--surface);stroke-width:1.2"/>`;
      });
    });
    s += '</g></svg>';
    const leg = (o.series || []).filter(se => se.label).map(se => `<span><i style="background:${se.color || 'var(--accent)'}"></i>${se.label}</span>`).join('');
    return `<div>${s}${leg ? `<div class="legend">${leg}</div>` : ''}</div>`;
  },

  /* Getallenas met markeringen: groups: [{vals:[x], color, r, label, shape:'tick'|'dot'}] */
  numberLine(o) {
    const W = o.width || 680, Hh = o.height || 86, ml = 20, mr = 20, pw = W - ml - mr, yAxis = 46;
    const [x0, x1] = o.x, X = x => ml + (x - x0) / (x1 - x0) * pw;
    let s = `<svg class="plot" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${o.aria || 'getallenas'}">`;
    s += `<line class="axis" x1="${ml}" x2="${ml + pw}" y1="${yAxis}" y2="${yAxis}"/>`;
    (o.ticks || niceTicks(x0, x1, 8)).forEach(t => {
      s += `<line class="axis" x1="${X(t)}" x2="${X(t)}" y1="${yAxis}" y2="${yAxis + 5}"/><text x="${X(t)}" y="${yAxis + 20}" text-anchor="middle">${fmtTick(t)}</text>`;
    });
    (o.groups || []).forEach(g => g.vals.forEach(v => {
      if (v < x0 || v > x1) return;
      if (g.shape === 'tick') s += `<line x1="${X(v)}" x2="${X(v)}" y1="${yAxis - 12}" y2="${yAxis}" style="stroke:${g.color};stroke-width:1.2"/>`;
      else s += `<circle cx="${X(v)}" cy="${yAxis - (g.dy ?? 16)}" r="${g.r || 5}" style="fill:${g.color};stroke:var(--surface);stroke-width:1.5"/>`;
    }));
    (o.labels || []).forEach(l => { s += `<text x="${X(l.x)}" y="${yAxis - (l.dy ?? 26)}" text-anchor="middle" style="fill:${l.color || 'var(--muted)'};font-weight:600">${l.text}</text>`; });
    s += '</svg>';
    const leg = (o.groups || []).filter(g => g.label).map(g => `<span><i style="background:${g.color}"></i>${g.label}</span>`).join('');
    return `<div>${s}${leg ? `<div class="legend">${leg}</div>` : ''}</div>`;
  },

  /* Algoritme-listing met oplichtende regel. lines: array strings (mag LaTeX bevatten met \( \)) */
  algo(title, lines) {
    const node = el(`<div class="algo"><div class="ttl">${title}</div>${lines.map((l, i) => `<div class="ln" data-n="${i + 1}"><span class="n">${i + 1}</span><span>${l}</span></div>`).join('')}</div>`);
    node.highlight = n => $$('.ln', node).forEach(x => x.classList.toggle('on', +x.dataset.n === n || (Array.isArray(n) && n.includes(+x.dataset.n))));
    return node;
  },

  /* Meerkeuzevraag met uitleg */
  quiz(parent, { q, opts, correct, why }) {
    const node = el(`<div class="quiz"><div class="q-tag">Snelle check</div><div class="q">${q}</div><div class="opts"></div><div class="why" hidden></div></div>`);
    const box = $('.opts', node), w = $('.why', node);
    opts.forEach((o, i) => {
      const b = el(`<button class="opt" type="button">${o}</button>`);
      b.addEventListener('click', () => {
        $$('button', box).forEach((x, k) => { x.disabled = true; if (k === correct) x.classList.add('right'); });
        if (i !== correct) b.classList.add('wrong');
        w.innerHTML = `<b>${i === correct ? 'Juist.' : 'Niet helemaal.'}</b> ${why}`;
        w.hidden = false; ui.typeset(w);
      });
      box.appendChild(b);
    });
    parent.appendChild(node);
    return node;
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
    $$('.voorbeeld > .fold-body', root).forEach(b => ui.shapeExample(b));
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
    const heads = $$(':scope > h4', body);
    if (!heads.length) return;
    const steps = el('<div class="ex-steps"></div>');
    heads[0].before(steps);
    let n = 0;
    heads.forEach(h => {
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
    root.insertAdjacentHTML('beforeend', `<h2>Test jezelf</h2><p class="prose oef-intro">Probeer elke vraag eerst zelf op papier. Open daarna de uitgewerkte oplossing.</p>
      <ol class="oefen">${lesson.oefen.map((o, i) => `<li class="oef"><div class="oef-head"><span class="oef-nr">${i + 1}</span><span class="oef-tag ${o.t}">${tags[o.t] || o.t}</span></div><div class="oef-q">${o.q}</div><details class="oef-a"><summary><span class="chev" aria-hidden="true"></span>Toon oplossing</summary><div>${o.a}</div></details></li>`).join('')}</ol>`);
  },

  /* Stappenspeler: knoppen ◀ ▶, schuifbalk, afspelen. onShow(i) tekent stap i. */
  stepper(parent, n, onShow, o = {}) {
    const id = 's' + Math.random().toString(36).slice(2, 8);
    const ico = {
      first: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3v10M13 3L6 8l7 5z"/></svg>',
      prev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11 3L4 8l7 5z"/></svg>',
      next: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l7 5-7 5z"/></svg>',
      play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5l9 5.5-9 5.5z"/></svg>',
      pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>',
    };
    const node = el(`<div class="player">
      <div class="player-btns">
        <button class="pbtn" type="button" data-a="first" aria-label="Naar het begin" title="Naar het begin">${ico.first}</button>
        <button class="pbtn" type="button" data-a="prev" aria-label="Vorige stap" title="Vorige stap">${ico.prev}</button>
        <button class="pbtn play" type="button" data-a="play" aria-label="Afspelen" title="Afspelen">${ico.play}</button>
        <button class="pbtn primary" type="button" data-a="next" aria-label="Volgende stap" title="Volgende stap">Volgende ${ico.next}</button>
      </div>
      <input id="${id}" type="range" min="0" max="${n - 1}" value="0" aria-label="${o.label || 'Stap'}">
      <output for="${id}" class="player-count"></output>
    </div>`);
    parent.appendChild(node);
    const rng = $('input', node), out = $('output', node), playBtn = $('[data-a=play]', node);
    let i = 0, timer = null;
    const show = k => {
      i = Math.max(0, Math.min(n - 1, k)); rng.value = i;
      out.innerHTML = `<span>${o.label || 'Stap'}</span> ${o.fmt ? o.fmt(i) : i}<span class="of"> / ${o.fmt ? o.fmt(n - 1) : n - 1}</span>`;
      rng.style.setProperty('--fill', `${n > 1 ? 100 * i / (n - 1) : 0}%`);
      onShow(i);
    };
    const stop = () => { clearInterval(timer); timer = null; playBtn.innerHTML = ico.play; playBtn.setAttribute('aria-label', 'Afspelen'); };
    node.addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'first') { stop(); show(0); }
      if (a === 'prev') { stop(); show(i - 1); }
      if (a === 'next') { stop(); show(i + 1); }
      if (a === 'play') {
        if (timer) return stop();
        if (i >= n - 1) show(0);
        playBtn.innerHTML = ico.pause; playBtn.setAttribute('aria-label', 'Pauzeren');
        timer = setInterval(() => { if (i >= n - 1) stop(); else show(i + 1); }, o.speed || 900);
      }
    });
    rng.addEventListener('input', () => { stop(); show(+rng.value); });
    node.setMax = m => { n = m; rng.max = m - 1; if (i > m - 1) show(m - 1); };
    node.show = show;
    show(o.start || 0);
    return node;
  },

  slider(parent, { label, min, max, step, value, fmt: f }, onInput) {
    const id = 'r' + Math.random().toString(36).slice(2, 8);
    const node = el(`<label for="${id}">${label} <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output></output></label>`);
    parent.appendChild(node);
    const inp = $('input', node), out = $('output', node);
    const show = () => { out.textContent = f ? f(+inp.value) : inp.value; };
    const upd = () => { show(); onInput(+inp.value); };
    show();
    inp.addEventListener('input', upd);
    node.init = upd;
    return node;
  },

  select(parent, label, options, onChange, value) {
    const id = 'q' + Math.random().toString(36).slice(2, 8);
    const node = el(`<label for="${id}">${label} <select id="${id}">${options.map(o => `<option value="${o.v}">${o.t}</option>`).join('')}</select></label>`);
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

  allLessons(chId) { return CHAPTERS[chId]?.lessons || []; },

  findLesson(hash) {
    for (const id in CHAPTERS) {
      const ls = CHAPTERS[id].lessons, i = ls.findIndex(l => l.id === hash);
      if (i >= 0) return { ch: CHAPTERS[id], lesson: ls[i], index: i };
    }
    return null;
  },

  markDone(id) { this.done[id] = true; store.set('done', this.done); },

  renderSidebar(currentId) {
    const sb = $('#sidebar'); let h = '';
    const found = currentId ? this.findLesson(currentId) : null;
    if (found) {
      const ch = found.ch, ls = ch.lessons, nd = ls.filter(l => this.done[l.id]).length;
      h += `<div class="sb-chap"><div class="sb-eyebrow">${chapLabel(ch.num)}</div><div class="sb-title">${ch.title}</div></div>
        <ol class="steps">${ls.map((l, i) => `<li><a href="#${l.id}" class="${l.id === currentId ? 'current' : ''} ${this.done[l.id] ? 'done' : ''}" ${l.id === currentId ? 'aria-current="page"' : ''}><span class="stepnum">${this.done[l.id] && l.id !== currentId ? '✓' : i + 1}</span><span class="steptitle">${l.title}</span></a></li>`).join('')}</ol>`;
    }
    let all = '';
    COURSE.parts.forEach(p => {
      all += `<div class="part-title">${p.title}</div>`;
      p.chapters.forEach(c => {
        const ch = c.id && CHAPTERS[c.id];
        if (!ch) { all += `<div class="chap soon" title="Nog niet beschikbaar"><span><span class="num">${c.num}</span>${c.title}</span></div>`; return; }
        const nd = ch.lessons.filter(l => this.done[l.id]).length;
        all += `<div class="chap ${found && found.ch === ch ? 'open' : ''}"><a href="#${ch.lessons[0].id}"><span class="num">${c.num}</span>${c.title}<span class="cnt">${nd}/${ch.lessons.length}</span></a></div>`;
      });
    });
    h += found ? `<details class="sb-all"><summary>Alle hoofdstukken</summary>${all}</details>` : all;
    sb.innerHTML = h;
    $('.steps a.current', sb)?.scrollIntoView({ block: 'nearest' });
  },

  renderHome() {
    const main = $('#content');
    document.body.classList.add('is-home'); // de kaarten zijn de inhoudstafel: geen tweede lijst links
    // beschikbare hoofdstukken groot, de rest compact per deel
    let feat = '', parts = '';
    COURSE.parts.forEach(p => {
      let items = '', cards = '';
      p.chapters.forEach(c => {
        const ch = c.id && CHAPTERS[c.id];
        if (ch) {
          const ls = ch.lessons, nd = ls.filter(l => this.done[l.id]).length;
          const nxt = ls.find(l => !this.done[l.id]) || ls[0];
          cards += `<a class="feat" href="#${nxt.id}">
            <div class="feat-top"><span class="feat-num">${chapLabel(c.num)}</span>${nd === ls.length ? '<span class="feat-badge done">afgerond</span>' : ''}</div>
            <div class="feat-ttl">${c.title}</div>
            <div class="feat-desc">${ls.map(l => l.title).join(' · ')}</div>
            <div class="sb-prog"><div style="width:${100 * nd / ls.length}%"></div></div>
            <div class="feat-foot"><span>${nd} van ${ls.length} afgerond</span><span class="feat-go">${nd ? 'Verder met stap ' + (ls.indexOf(nxt) + 1) : 'Begin'} →</span></div></a>`;
          items += `<li class="avail"><span class="num">${c.num}</span><a href="#${nxt.id}">${c.title}</a></li>`;
        } else items += `<li><span class="num">${c.num}</span><span>${c.title}</span></li>`;
      });
      parts += `<div class="toc-part"><div class="part-title">${p.title}</div><ul>${items}</ul></div>`;
      if (cards) feat += `<h2 class="home-part">${p.title}</h2><div class="feats">${cards}</div>`;
    });
    main.innerHTML = `<div class="hero"><div class="eyebrow">Interactieve cursus</div><h1>${COURSE.title}</h1>
      <p class="lead">De cursustekst, stap voor stap uitgelegd, met demo's die je zelf bedient. De algoritmes rekenen live in je browser, op de voorbeelden uit de cursus.</p></div>
      ${feat}
      <p class="muted small" style="margin-top:28px">Je voortgang wordt bewaard in deze browser. De nummering van stellingen, voorbeelden en algoritmes volgt de cursustekst 2026–2027.</p>`;
    this.renderSidebar(null);
    $('#topnav').innerHTML = '';
    window.removeEventListener('scroll', this._spy);
    document.title = COURSE.short;
  },

  renderLesson(found) {
    const { ch, lesson, index } = found, ls = ch.lessons, main = $('#content');
    document.body.classList.remove('is-home');
    main.innerHTML = '';
    const head = el(`<header class="lesson-head"><div class="eyebrow">${chapLabel(ch.num)} · Stap ${index + 1} van ${ls.length}</div>
      <h1>${lesson.title}</h1>${lesson.lead ? `<p class="lead">${lesson.lead}</p>` : ''}</header>`);
    main.appendChild(head);
    const wrap = el('<div class="lesson-wrap"></div>');
    const body = el('<div class="lesson"></div>');
    wrap.appendChild(body); main.appendChild(wrap);
    try { lesson.build(body); ui.studyBottom(body, lesson); ui.promoteStatements(body); ui.labelSteps(body); ui.autoTerms(body); ui.folding(body); } catch (e) { body.appendChild(el(`<p class="box opmerking">Deze stap kon niet geladen worden: ${String(e.message || e)}</p>`)); console.error(e); }
    // "Op deze pagina": inhoud van de stap, rechts op brede schermen
    const h2s = $$(':scope > h2, :scope > .prose > h2', body);
    if (h2s.length >= 2) {
      h2s.forEach((x, i) => { x.id = `${lesson.id}-s${i + 1}`; });
      const toc = el(`<aside class="toc" aria-label="Op deze pagina"><div class="toc-title">Op deze pagina</div>${h2s.map(x => `<a href="#${lesson.id}" data-target="${x.id}">${x.textContent}</a>`).join('')}</aside>`);
      toc.addEventListener('click', e => { const a = e.target.closest('a[data-target]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      wrap.appendChild(toc);
      const spy = () => {
        let cur = h2s[0]; h2s.forEach(x => { if (x.getBoundingClientRect().top < 140) cur = x; });
        $$('a', toc).forEach(a => a.classList.toggle('on', a.dataset.target === cur.id));
      };
      window.removeEventListener('scroll', this._spy); this._spy = spy; window.addEventListener('scroll', spy, { passive: true }); spy();
    }
    // vorige/volgende in de kopbalk
    const pv = ls[index - 1], nx = ls[index + 1];
    $('#topnav').innerHTML = `<a class="tnav ${pv ? '' : 'off'}" ${pv ? `href="#${pv.id}"` : 'aria-disabled="true"'} aria-label="Vorige stap" title="Vorige stap">‹</a><span class="tcount">${index + 1} / ${ls.length}</span><a class="tnav ${nx ? '' : 'off'}" ${nx ? `href="#${nx.id}" data-done="${lesson.id}"` : 'aria-disabled="true"'} aria-label="Volgende stap" title="Volgende stap">›</a>`;
    const prev = ls[index - 1], next = ls[index + 1];
    const pager = el(`<nav class="pager">${prev ? `<a href="#${prev.id}"><small>← Vorige stap</small>${prev.title}</a>` : '<span></span>'}${next ? `<a class="next" href="#${next.id}" data-done="${lesson.id}"><small>Volgende stap →</small>${next.title}</a>` : `<a class="next" href="#" data-done="${lesson.id}"><small>Hoofdstuk afgerond →</small>Terug naar het overzicht</a>`}</nav>`);
    pager.addEventListener('click', e => { const a = e.target.closest('[data-done]'); if (a) this.markDone(a.dataset.done); });
    body.appendChild(pager); // in de leeskolom, even breed als de tekst
    // wie tot onderaan gelezen heeft, heeft de stap afgerond (ook zonder op "Volgende" te klikken)
    if (this._doneIO) this._doneIO.disconnect();
    if ('IntersectionObserver' in window) {
      this._doneIO = new IntersectionObserver(es => {
        if (es.some(x => x.isIntersecting) && window.scrollY > 200 && !this.done[lesson.id]) {
          this.markDone(lesson.id); this.renderSidebar(lesson.id);
        }
      });
      this._doneIO.observe(pager);
    }
    this.renderSidebar(lesson.id);
    document.title = `${lesson.title} · H${ch.num}`;
    ui.typeset(main);
  },

  route() {
    const h = location.hash.slice(1);
    const found = h ? this.findLesson(h) : null;
    if (found) this.renderLesson(found); else this.renderHome();
    if (this._menu) this._menu(false); else $('#sidebar').classList.remove('open');
    window.scrollTo(0, 0);
    store.set('last', h);
  },

  /* Eén zwevende uitlegballon voor alle begrippen (.term); blijft binnen het scherm */
  initTooltips() {
    const tip = el('<div class="tooltip" role="tooltip" hidden></div>');
    document.body.appendChild(tip);
    let cur = null;
    const show = t => {
      cur = t; tip.innerHTML = $('.tip', t).innerHTML; tip.hidden = false;
      const r = t.getBoundingClientRect(), W = document.documentElement.clientWidth;
      const w = Math.min(320, W - 24); tip.style.width = w + 'px';
      tip.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, W - w - 12)) + 'px';
      const below = r.bottom + 8, h = tip.offsetHeight;
      tip.style.top = (below + h > window.innerHeight - 8 ? r.top - h - 8 : below) + 'px';
      t.setAttribute('aria-expanded', 'true');
    };
    const hide = () => { if (cur) cur.setAttribute('aria-expanded', 'false'); cur = null; tip.hidden = true; };
    document.addEventListener('mouseover', e => { const t = e.target.closest('.term, .info-btn'); if (t && t !== cur) show(t); });
    document.addEventListener('mouseout', e => { const t = e.target.closest('.term, .info-btn'); if (t && !t.contains(e.relatedTarget)) hide(); });
    document.addEventListener('focusin', e => { const t = e.target.closest('.term, .info-btn'); if (t) show(t); });
    document.addEventListener('focusout', e => { if (e.target.closest('.term, .info-btn')) hide(); });
    document.addEventListener('click', e => { const t = e.target.closest('.term, .info-btn'); if (!t) hide(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', hide, { passive: true });
  },

  init() {
    this.initTooltips();
    window.addEventListener('hashchange', () => this.route());
    // gsm: inhoud schuift over de les; een donkere achtergrond erachter sluit hem bij een tik
    const scrim = el('<div class="scrim" hidden></div>'); document.body.appendChild(scrim);
    const menu = open => { $('#sidebar').classList.toggle('open', open); scrim.hidden = !open; $('#menuBtn').setAttribute('aria-expanded', open); };
    this._menu = menu;
    $('#menuBtn').addEventListener('click', () => menu(!$('#sidebar').classList.contains('open')));
    scrim.addEventListener('click', () => menu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) menu(false); });
    $('#topnav').addEventListener('click', e => { const a = e.target.closest('[data-done]'); if (a) this.markDone(a.dataset.done); });
    this.route();
  },
};
