/* =====================================================================
   Hoofdstuk 5 · stap 5: Samenvallende knooppunten en periodieke splines (§5.4)
   ===================================================================== */
/* de tabel voor f[a,a,a,b,b]: rood is een afgeleide (alle punten gelijk), groen de gewone breuk uit links en linksboven */
function abTabel() {
  const rijen = [['f(a)'], ['f(a)', 'f′(a)'], ['f(a)', 'f′(a)', 'f″(a)/2'], ['f(b)', 'f[a,b]', 'f[a,a,b]', 'f[a,a,a,b]'], ['f(b)', 'f′(b)', 'f[a,b,b]', 'f[a,a,b,b]', 'f[a,a,a,b,b]']];
  const punten = ['a', 'a', 'a', 'b', 'b'], X = k => 36 + k * 106, Y = r => 6 + r * 56, B = 90, H = 34;
  let pijlen = '', vakken = '';
  rijen.forEach((rij, r) => {
    vakken += '<text x="10" y="' + (Y(r) + 23) + '" text-anchor="middle" style="fill:var(--muted);font-size:16px;font-weight:700">' + punten[r] + '</text>';
    rij.forEach((t, k) => {
      const gelijk = punten[r - k] === punten[r], kl = !k ? 'var(--muted)' : gelijk ? 'var(--hot)' : 'var(--ok)';
      vakken += '<rect x="' + X(k) + '" y="' + Y(r) + '" width="' + B + '" height="' + H + '" rx="8" style="fill:none;stroke:' + kl + ';stroke-width:2"/>'
        + '<text x="' + (X(k) + B / 2) + '" y="' + (Y(r) + 22) + '" text-anchor="middle" style="fill:' + (k ? kl : 'currentColor') + ';font-size:14px;font-weight:700">' + t + '</text>';
      if (k && !gelijk) [r, r - 1].forEach(q => {
        pijlen += '<line x1="' + (X(k - 1) + B) + '" y1="' + (Y(q) + H / 2) + '" x2="' + X(k) + '" y2="' + (Y(r) + H / 2) + '" style="stroke:var(--ok);stroke-width:1.6"/>';
      });
    });
  });
  return '<svg viewBox="0 0 552 270" role="img" aria-label="de tabel van gedeelde differenties voor a, a, a, b, b" style="display:block;width:100%;max-width:552px;height:auto;margin:10px 0 16px">' + pijlen + vakken + '</svg>';
}

/* eigenschap 1 voor f = x³ in de punten 0, 0, 1: p = x² raakt f in het dubbele punt en snijdt f in het enkele */
function interpolatieFiguur() {
  const X = x => 130 + x * 230, Y = y => 190 - y * 130;
  const kromme = (g, stijl) => '<polyline points="' + linspace(-0.45, 1.12, 90).map(x => X(x) + ',' + Y(g(x))).join(' ') + '" style="fill:none;' + stijl + '"/>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:14px;font-weight:700">' + t + '</text>';
  const stip = x => '<circle cx="' + X(x) + '" cy="' + Y(x * x * x) + '" r="6" style="fill:var(--hot)"/>';
  return '<svg viewBox="0 0 480 270" role="img" aria-label="f en p raken elkaar in het dubbele punt 0 en snijden elkaar in het enkele punt 1" style="display:block;width:100%;max-width:480px;height:auto;margin:10px auto">'
    + '<line x1="20" y1="' + Y(0) + '" x2="440" y2="' + Y(0) + '" style="stroke:var(--line);stroke-width:2"/>'
    + kromme(x => x * x * x, 'stroke:var(--accent);stroke-width:3.5') + kromme(x => x * x, 'stroke:var(--ok);stroke-width:3;stroke-dasharray:8 5')
    + stip(0) + stip(1)
    + tekst(X(1.12) + 22, Y(1.4) + 8, 'f', 'var(--accent)') + tekst(X(1.12) + 22, Y(1.25) + 16, 'p', 'var(--ok)')
    + tekst(X(0), Y(0) + 26, 'dubbel punt 0', 'var(--hot)') + tekst(X(0), Y(0) + 45, 'zelfde waarde en helling', 'var(--muted)')
    + tekst(X(1) - 62, Y(1) - 30, 'enkel punt 1', 'var(--hot)') + tekst(X(1) - 62, Y(1) - 11, 'zelfde waarde', 'var(--muted)') + '</svg>';
}

/* eigenschap 2 voor de punten 0, 0, 1: f[0,0,1] = −f(0) − f′(0) + f(1) */
function samenstellingFiguur() {
  const vak = (x, y, b, t, kl) => '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="36" rx="8" style="fill:none;stroke:' + kl + ';stroke-width:2"/>'
    + '<text x="' + (x + b / 2) + '" y="' + (y + 23) + '" text-anchor="middle" style="fill:' + kl + ';font-size:15px;font-weight:700">' + t + '</text>';
  const tekst = (x, y, t, kl) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
  const bron = [[20, 'f(0)', '−1', 'var(--hot)'], [130, 'f′(0)', '−1', 'var(--hot)'], [340, 'f(1)', '+1', 'var(--ok)']];
  return '<svg viewBox="0 0 450 175" role="img" aria-label="de gedeelde differentie in 0, 0, 1 is een som van f(0), f accent (0) en f(1) met gewichten" style="display:block;width:100%;max-width:450px;height:auto;margin:10px auto">'
    + tekst(120, 14, 'dubbel punt 0', 'var(--muted)') + tekst(385, 14, 'enkel punt 1', 'var(--muted)')
    + bron.map(([x, t, w, kl]) => '<line x1="' + (x + 45) + '" y1="60" x2="235" y2="130" style="stroke:' + kl + ';stroke-width:2"/>'
      + vak(x, 24, 90, t, kl) + tekst(x + 45 + (190 - x) * 0.4 + (x < 190 ? -18 : 18), 92, w, kl)).join('')
    + vak(175, 130, 120, 'f[0,0,1]', 'var(--accent)') + '</svg>';
}

/* het voorbeeld f = x³ in 0, 0, 1: de tabel, en de diagonaal levert de termen van p */
function voorbeeldTabel() {
  const X = k => 46 + k * 90, Y = r => 34 + r * 54, B = 66, H = 34, N = 'var(--hot)';
  const vak = (r, k, t, kl, dik) => '<rect x="' + X(k) + '" y="' + Y(r) + '" width="' + B + '" height="' + H + '" rx="8" style="fill:none;stroke:' + kl + ';stroke-width:' + (dik ? 3.5 : 1.5) + '"/>'
    + '<text x="' + (X(k) + B / 2) + '" y="' + (Y(r) + 22) + '" text-anchor="middle" style="fill:' + (dik ? N : 'currentColor') + ';font-size:15px;font-weight:700">' + t + '</text>';
  const tekst = (x, y, t, kl, maat) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:' + (maat || 14) + 'px;font-weight:700">' + t + '</text>';
  let h = tekst(20, 18, 'x', 'var(--muted)', 13) + ['f', '1e', '2e'].map((t, k) => tekst(X(k) + B / 2, 18, t, 'var(--muted)', 13)).join('');
  [['0'], ['0', '0'], ['1', '1', '1']].forEach((rij, r) => {
    h += tekst(20, Y(r) + 22, ['0', '0', '1'][r], 'var(--muted)', 15);
    rij.forEach((t, k) => { h += vak(r, k, t, r === k ? N : 'var(--muted)', r === k); });
  });
  /* van de diagonaal naar de termen */
  ['0', '+ 0 · x', '+ 1 · x · x'].forEach((t, r) => {
    h += '<line x1="' + (X(r) + B + 6) + '" y1="' + (Y(r) + H / 2) + '" x2="342" y2="' + (Y(r) + H / 2) + '" style="stroke:' + N + ';stroke-width:1.5;stroke-dasharray:4 4"/>'
      + tekst(400, Y(r) + 22, t, N, 15);
  });
  h += tekst(400, 18, 'termen van p', 'var(--muted)', 13) + tekst(240, 212, 'p(x) = x²', 'var(--ok)', 17);
  return '<svg viewBox="0 0 460 222" role="img" aria-label="de tabel voor 0, 0, 1; de diagonaal geeft de coëfficiënten van p" style="display:block;width:100%;max-width:460px;height:auto;margin:10px 0 16px">' + h + '</svg>';
}

/* eigenschap 1 in beeld: hoe meer kopieën van een knooppunt, hoe meer p daar van f overneemt */
function meervoudFiguur() {
  const paneel = (x0, titel, onder, g) => {
    const X = u => x0 + 75 + u * 60, Y = v => 80 - v * 36;
    const kromme = (h, stijl) => '<polyline points="' + linspace(-1.1, 1.1, 40).map(u => X(u) + ',' + Y(h(u))).join(' ') + '" style="fill:none;' + stijl + '"/>';
    const tekst = (y, t, kl) => '<text x="' + (x0 + 75) + '" y="' + y + '" text-anchor="middle" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
    const f = u => 0.5 * u - 0.35 * u * u + 0.2 * u * u * u;
    return tekst(16, titel, 'var(--hot)') + kromme(f, 'stroke:var(--accent);stroke-width:3.5') + kromme(g, 'stroke:var(--ok);stroke-width:2.5;stroke-dasharray:7 5')
      + '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="6" style="fill:var(--hot)"/>' + tekst(158, onder, 'var(--muted)');
  };
  return '<svg viewBox="0 0 480 168" role="img" aria-label="bij een enkel punt snijdt p de functie, bij een dubbel punt raakt p ze, bij een drievoudig punt volgt p ook de kromming" style="display:block;width:100%;max-width:560px;height:auto;margin:12px auto 4px">'
    + paneel(5, 'enkel', 'zelfde waarde', u => -0.55 * u)
    + paneel(165, 'dubbel', '+ zelfde helling', u => 0.5 * u)
    + paneel(325, 'drievoudig', '+ zelfde kromming', u => 0.5 * u - 0.35 * u * u) + '</svg>';
}

lessons.push({
  id: 'h5-uitbreidingen', title: 'Samenvallende knooppunten en periodieke splines',
  lead: 'Wat gebeurt er als knooppunten samenvallen of als een spline periodiek moet zijn? Samenvallende knooppunten verlagen de gladheid, tot een knik of een sprong. Periodieke knooppunten geven gesloten krommen.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Splinefuncties met samenvallende knooppunten</h2>
<p>Splinefuncties kan je ook definiëren als meerdere knooppunten samenvallen. Daarvoor pas je eerst de definitie van gedeelde differenties (5.11) aan. Neem de \(x_i\) gerangschikt volgens toenemende grootte. De nieuwe definitie luidt als volgt.</p>
<p>Is \(x_i\lt x_j\), dan blijft het de gewone breuk.</p>
$$f[x_i,\ldots,x_j]=\frac{f[x_{i+1},\ldots,x_j]-f[x_i,\ldots,x_{j-1}]}{x_j-x_i}. \tag{5.38}$$
<p>Is \(x_i=\cdots=x_j\), dan gebruik je een afgeleide.</p>
$$f[x_i,\ldots,x_j]=\frac{f^{(j-i)}(x_i)}{(j-i)!}.$$
<p>Waarom die afgeleide? Schuif twee punten naar elkaar toe. Dan gaat \(f[x_i,x_{i+1}]\) naar \(f'(x_i)\). Zo gaat in het algemeen \(f[x_i,\ldots,x_j]\) naar \(f^{(j-i)}(x_i)/(j-i)!\). De nieuwe definitie is dus de natuurlijke limiet.</p>
<p>Als voorbeeld de tabel voor \(f[a,a,a,b,b]\). In de eerste drie rijen staan enkel gelijke punten. De rode vakjes zijn dus afgeleiden. De groene zijn de gewone breuk, uit de vakjes links en linksboven.</p>
${abTabel()}
<p>Twee eigenschappen uit §5.3.1 gelden nu ook in dit algemenere geval. De cursus geeft ze zonder bewijs. De eerste verklaart waarom de aangepaste definitie (5.38) de juiste keuze is. De tweede heb je nodig voor de gladheid van splines met samenvallende knooppunten.</p></div>`);
    add(root, B('eigenschap', ' 1: interpolatie-eigenschap', tex`<p>Zij \(a_k=f[x_i,x_{i+1},\ldots,x_{i+k}]\). Bekijk de veelterm</p>
$$\begin{aligned}p_{j-i}(x)&=a_0+a_1(x-x_i)+a_2(x-x_i)(x-x_{i+1})+\cdots\\&\qquad\cdots+a_{j-i}(x-x_i)(x-x_{i+1})\cdots(x-x_{j-1}).\end{aligned}$$
<p>Heeft het knooppunt \(x_s\) meervoudigheid \(l+1\), dus \(x_s=x_{s+1}=\cdots=x_{s+l}\), dan geldt</p>
$$p_{j-i}^{(r)}(x_s)=f^{(r)}(x_s)\quad\text{voor}\quad r=0,\ldots,l.$$
${meervoudFiguur()}`));
    add(root, B('eigenschap', ' 2: lineaire-samenstellingseigenschap', tex`<p>De gedeelde differentie \(f[x_i,\ldots,x_j]\) is een lineaire combinatie van de functiewaarden \(f(x_s)\) in de enkelvoudige knooppunten. In een \((l+1)\)-voudig knooppunt \(x_s\) doen ook de afgeleiden mee. Daar gaat het om \(f^{(r)}(x_s)\) met \(r=0,\ldots,l\).</p>
<p>Voor de punten \(0,0,1\) is \(f[0,0,1]=f(1)-f(0)-f'(0)\).</p>
${samenstellingFiguur()}`));
    add(root, tex`<div class="prose"><h2>Een klein voorbeeld van de interpolatie-eigenschap</h2>
<p>Neem \(f(x)=x^3\) in de punten \(0,0,1\). Het punt \(0\) is dubbel. De tabel geeft \(f[0]=0\) en \(f[0,0]=f'(0)=0\). Verder is \(f[0,1]=1\). Dan volgt</p>
$$f[0,0,1]=\frac{f[0,1]-f[0,0]}{1-0}=1.$$
${voorbeeldTabel()}
<p>De Newton-veelterm is dus \(p(x)=0+0\cdot x+1\cdot x\cdot x=x^2\). Controleer. \(p(0)=0=f(0)\) en \(p(1)=1=f(1)\). Ook \(p'(0)=0=f'(0)\). Het dubbele punt laat de veelterm dus ook de afgeleide overnemen, zoals eigenschap 1 zegt.</p>
${interpolatieFiguur()}
<h2>B-splines met samenvallende knooppunten</h2>
<p>Een B-spline definieer je zoals vroeger.</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,t_{i+1},\ldots,t_{i+k+1})(t-x)_+^k.$$
<p>Alleen gebruik je nu de veralgemeende definitie (5.38). Neem aan dat \(t_s\) een \((l+1)\)-voudig knooppunt is. Uit eigenschap 2 volgt dan dat \(M_{i,k+1}(x)\) een lineaire combinatie is van termen van de vorm \((t_s-x)_+^{k-r}\), met \(r=0,\ldots,l\). Dat zijn afgeknotte machten van lagere graad. Die zijn in \(t_s\) minder glad.</p>
<p>Een splinefunctie definieer je het makkelijkst als een lineaire combinatie van zulke B-splines. Uit de gladheid van de afgeknotte machten volgt de gladheid van de spline zelf.</p>
<ul><li>In een enkelvoudig knooppunt is de spline continu, en ook zijn afgeleiden tot en met orde \(k-1\).</li>
<li>In een \(l\)-voudig knooppunt met \(l\le k\) zijn de afgeleiden continu tot en met orde \(k-l\).</li>
<li>In een \((k+1)\)-voudig knooppunt is de spline mogelijk discontinu.</li>
<li>Heeft een knooppunt meervoudigheid \(k+2\) of meer, dan hoort er een B-spline bij die overal nul is. Dat geval sluiten we verder uit.</li></ul>
<p>Waarom \(k-l\)? Een \(l\)-voudig knooppunt geeft termen tot \((t_s-x)_+^{k-l+1}\). Die macht heeft continue afgeleiden tot en met orde \(k-l\). Bij \(l=k+1\) krijg je \((t_s-x)_+^0\). Dat is een sprongfunctie.</p>
<p>Figuur 5.6 van de cursus toont kwadratische B-splines \(N_{-2,3}(x)\) met knooppunten \(0,1,2,3\), telkens met een andere meervoudigheid. Figuur 5.7 doet hetzelfde voor kubische B-splines \(N_{-3,4}(x)\) met knooppunten \(0,1,2,3,4\). De demo hieronder toont zulke B-splines.</p>
<h2>Een dubbel knooppunt geeft een knik</h2>
<p>Neem \(k=2\) en de knooppunten \(0,1,1,2\). Het knooppunt \(1\) is dubbel. Bereken \(N_{0,3}\) met de recursie. Een term met noemer \(0\) laat je weg, want de bijbehorende B-spline is dan toch nul. Over \(0,1,1\) is \(N_{0,2}(x)=x\) op \([0,1)\). Over \(1,1,2\) is \(N_{1,2}(x)=2-x\) op \([1,2)\). Dan is</p>
$$N_{0,3}(x)=\frac{x-0}{1-0}N_{0,2}(x)+\frac{2-x}{2-1}N_{1,2}(x)=\begin{cases}x^2, & 0\le x\lt 1,\\(2-x)^2, & 1\le x\lt 2.\end{cases}$$
<p>In \(x=1\) is de waarde aan beide kanten \(1\). De afgeleide is links \(2\) en rechts \(-2\). De spline is daar dus enkel \(C^{k-2}=C^0\). Je ziet een knik.</p>
<h2>Een (k+1)-voudig knooppunt geeft een sprong</h2>
<p>Neem \(k=1\) en de knooppunten \(0,0,1\). De eerste term van de recursie valt weg, want \(N_{0,1}\) leeft op het lege interval \([0,0)\). Dus \(N_{0,2}(x)=1-x\) op \([0,1)\) en \(0\) links van \(0\). In \(x=0\) springt \(N_{0,2}\) van \(0\) naar \(1\). In een \((k+1)\)-voudig knooppunt mag de spline dus springen. Daarom neemt men in de praktijk vaak \((k+1)\)-voudige randknooppunten. Dan begint de spline aan de rand met een willekeurige waarde.</p>
<h2>Evalueren</h2>
<p>Je evalueert zulke splines met de methodes van vroeger. Hun afleiding blijft geldig met de veralgemeende gedeelde differenties. Voor een punt \(x\) zoek je eerst een knooppuntinterval met \(x\in[t_j,t_{j+1})\). Daarna pas je bijvoorbeeld het schema van de Boor toe. Figuur 5.8 van de cursus toont enkele kubische splines met samenvallende knooppunten, telkens met de knooppuntenrij \(t\) en de coëfficiënten \(c\). Zulke splines laten toe functies en krommen te modelleren met sprongen in de functiewaarde of in de afgeleiden.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, hoe meervoudigheid de gladheid verlaagt</h2>
<p>De knooppunten (stippen) schuiven één voor één naar \(x=2\). Elke extra kopie kost de kubische spline (dik) één orde gladheid. De dunne lijnen zijn de B-splines.</p></div>`);
    const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--muted)', 'var(--ink)'];
    {
      const { c, out } = DEMO.fig(root);
      // t loopt van 0 tot 3: in elke stap schuift één knooppunt naar 2
      const draw1 = t => {
        const schuif = (van, i) => { const q = Math.max(0, Math.min(1, t - i)); return q >= 1 ? 2 : van + (2 - van) * q; };
        const inw = [schuif(0.7, 2), schuif(1.35, 0), 2, schuif(3, 1)].sort((p, q) => p - q);
        const T = [-3, -2, -1, 0, ...inw, 4, 5, 6, 7], k = 3, nb = T.length - k - 1;
        const xs = [...linspace(0, 3.999, 300), 2 - 1e-9, 2].sort((p, q) => p - q);
        const ser = [];
        // bij een sprong tekenen we links en rechts van 2 apart
        const lijn = (pts, color, width) => (t >= 3 ? [pts.filter(p => p[0] < 2), pts.filter(p => p[0] >= 2)] : [pts])
          .forEach(deel => ser.push({ pts: deel, color, width }));
        const N = Array.from({ length: nb }, (_, j) => xs.map(z => Nrec(T, j, k + 1, z)));
        N.forEach((v, j) => lijn(xs.map((z, i) => [z, v[i]]), cols[j % cols.length], 1.3));
        lijn(xs.map((z, i) => [z, N.reduce((som, v, j) => som + (j % 2 ? 0.25 : 1) * v[i], 0)]), 'var(--ink)', 3.2);
        // samenvallende knooppunten stapelen we, zodat je de meervoudigheid ziet
        const stip = [0, ...inw, 4].map((z, i, all) => [z, 0.05 * all.slice(0, i).filter(p => Math.abs(p - z) < 0.04).length]);
        ser.push({ pts: stip, color: 'var(--hot)', marker: true, r: 4, noLine: true });
        const m = inw.filter(p => p === 2).length;
        const word = ['C²: vloeiend', 'C¹: enkel de eerste afgeleide blijft continu', 'C⁰: een knik', 'discontinu: een sprong'][m - 1];
        out.innerHTML = ui.plot({ x: [0, 4], y: [-0.03, 1.05], xlabel: 'x', height: 250, aria: 'knooppunten die samenvallen in x = 2', series: ser })
          + '<div style="text-align:center;font-weight:600;margin:0 0 4px">meervoud ' + m + ' in x = 2 → ' + word + '</div>';
      };
      const sl = ui.slider(c, { label: 'verloop', min: 0, max: 3, step: 0.01, value: 0, fmt: () => '' }, draw1);
      const inp = sl.querySelector('input');
      const knop = el('<button class="pbtn" type="button">Pauze</button>');
      c.appendChild(knop);
      let speelt = !matchMedia('(prefers-reduced-motion: reduce)').matches, zichtbaar = false, klok = 0, vorige = 0;
      const SCHUIF = 2.5, STIL = 1.5, CYCLUS = 3 * (STIL + SCHUIF) + 2.5;
      const naarT = u => { const i = Math.floor(u / (STIL + SCHUIF)); return i >= 3 ? 3 : i + Math.max(0, u - i * (STIL + SCHUIF) - STIL) / SCHUIF; };
      const vanT = v => (v >= 3 ? 3 * (STIL + SCHUIF) : Math.floor(v) * (STIL + SCHUIF) + (v % 1 ? STIL + (v % 1) * SCHUIF : 0));
      const zet = v => { speelt = v; knop.textContent = v ? 'Pauze' : 'Afspelen'; if (v) klok = vanT(+inp.value); };
      knop.onclick = () => zet(!speelt);
      inp.addEventListener('input', () => zet(false));
      const tik = nu => {
        if (!c.isConnected) return;
        const dt = Math.min(0.1, (nu - vorige) / 1000);
        if (dt >= 0.03) {
          vorige = nu;
          if (speelt && zichtbaar) {
            klok = (klok + dt) % CYCLUS;
            const t = Math.round(naarT(klok) * 100) / 100;
            if (t !== +inp.value) { inp.value = t; draw1(t); }
          }
        }
        requestAnimationFrame(tik);
      };
      new IntersectionObserver(es => { zichtbaar = es[es.length - 1].isIntersecting; }).observe(out);
      zet(speelt);
      draw1(0);
      requestAnimationFrame(tik);
    }
    add(root, tex`<div class="prose"><h2>Periodieke splinefuncties</h2>
<p>Periodieke splines gebruik je om gesloten krommen en gesloten oppervlakken te benaderen en te modelleren. In §5.2.1 (Definitie 5.2.3) zag je ze als splines op \([a,b]\) die aan de randen voldoen aan</p>
$$s^{(j)}(a)=s^{(j)}(b)\quad\text{voor}\quad j=0,\ldots,k-1.$$
<p>Dat zijn \(k\) extra voorwaarden. Ze verlagen de dimensie van de splineruimte van graad \(k\) van \(n+k\) naar \(n\). Neem verder aan dat \(n\ge k\). Dan is elke B-spline in hoogstens één van beide randpunten verschillend van nul.</p>
<p>Twee kleine gevallen. Met \(n=6\) en \(k=3\) heeft de gewone ruimte dimensie \(9\). Periodiek komen er drie voorwaarden bij, voor \(s\), \(s'\) en \(s''\). Er blijft dimensie \(6\) over. Met \(n=4\) en \(k=2\) gaat de dimensie van \(6\) naar \(4\).</p>
<h3>Een basis</h3>
<p>Voor een basis neem je links en rechts van \([a,b]\) telkens \(k\) extra knooppunten. Die moeten voldoen aan</p>
$$\begin{aligned}&t_{-i}=t_{n-i}-(b-a)\quad\text{en}\quad t_{n+i}=t_i+(b-a),\\&i=1,\ldots,k.\end{aligned} \tag{5.39}$$
<p>De ligging van de extra knooppunten volgt dus uit de ligging van de inwendige knooppunten. Je mag ze niet vrij kiezen. Uit (5.39) volgt</p>
$$N_{-i,k+1}(x)=N_{n-i,k+1}(x+b-a),\qquad i=1,\ldots,k. \tag{5.40}$$
<p>Beide B-splines hebben precies dezelfde vorm. Ze zijn enkel verschoven over de lengte van het interval. Ze hebben dus dezelfde waarde en afgeleiden in \(a\) en in \(b\).</p>
$$N_{-i,k+1}^{(j)}(a)=N_{n-i,k+1}^{(j)}(b),\qquad i=1,\ldots,k,\quad j=0,\ldots,k-1.$$
<p>Een basis van \(n\) splinefuncties vind je nu als volgt.</p>
$$B_{i,k+1}(x)=\begin{cases}N_{i,k+1}(x),\\\quad i=0,\ldots,n-k-1,\\N_{i,k+1}(x)+N_{i-n,k+1}(x),\\\quad i=n-k,\ldots,n-1.\end{cases} \tag{5.41}$$
<p>De functies worden telkens beperkt tot het interval \([a,b]\). Elke \(B_{i,k+1}\) voldoet aan de periodiciteitsvoorwaarden. De eerste soort is nul in \(a\) en in \(b\), met al zijn afgeleiden tot orde \(k-1\). Bij de tweede soort is \(N_{i,k+1}\) nul in \(a\) en \(N_{i-n,k+1}\) nul in \(b\). Door (5.40) neemt de som dan in \(a\) en in \(b\) dezelfde waarden en afgeleiden aan. Samen vormen ze een basis van de ruimte. Figuur 5.9 van de cursus toont zo een basis voor kubische periodieke splines met de knooppunten \(0,1,2,3,4,5,6\).</p>
<p>Een spline \(s(x)\) is periodiek als je hem kan schrijven als</p>
$$s(x)=\sum_{i=0}^{n-1}c_iB_{i,k+1}(x). \tag{5.42}$$
<p>Je kan hem ook schrijven met de gewone B-splines.</p>
$$\begin{aligned}&s(x)=\sum_{i=-k}^{n-1}d_iN_{i,k+1}(x)\quad\text{met}\\&\begin{cases}d_i=c_i, & i=0,\ldots,n-k-1,\\d_i=d_{i-n}=c_i, & i=n-k,\ldots,n-1.\end{cases}\end{aligned} \tag{5.43}$$
<p>De eerste \(k\) coëfficiënten herhalen dus de laatste \(k\). Van de \(n+k\) coëfficiënten kan je er maar \(n\) vrij kiezen. Bij \(n=4\) en \(k=2\) is bijvoorbeeld \(d_{-2}=c_2\) en \(d_{-1}=c_3\). De vrije coëfficiënten zijn \(c_0,\ldots,c_3\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, een gesloten kromme met periodieke splines</h2>
<p><b>De vraag.</b> Twee kubische splines \(x(u)\) en \(y(u)\) op de knooppunten \(0,1,\dots,n\) tekenen een kromme, zoals in Figuur 5.9. De coëfficiënten \(c_0,\dots,c_{n-1}\) liggen rond een cirkel. Wat moet je met de eerste drie coëfficiënten \(d_{-3},d_{-2},d_{-1}\) doen opdat de kromme glad sluit?</p>
<p><b>Wat je ziet.</b> Links de coëfficiënten (grijs) en de kromme (blauw). De rode stip is het begin \(u=0\), de groene het einde \(u=n\). Rechts de basisfuncties. Kies je de eerste drie coëfficiënten vrij, dan nemen we ze gelijk aan \(c_0\).</p>
<p><b>Probeer dit.</b> Wissel tussen "vrij" en "herhaald" en kijk naar het begin en het einde van de kromme. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let n2 = 10, sh = 'ster', per = 'vrij';
      const shapes = { cirkel: () => 1, ster: j => (j % 2 ? 0.35 : 1), golf: j => 1 + 0.35 * Math.sin(3 * j) };
      const draw2 = () => {
        const k = 3, T = Array.from({ length: n2 + 2 * k + 1 }, (_, i) => i - k);
        const cx = [], cy = [];
        for (let j = 0; j < n2; j++) { const r = shapes[sh](j), a = 2 * Math.PI * j / n2; cx.push(r * Math.cos(a)); cy.push(r * Math.sin(a)); }
        const ok = per === 'ja';
        const dx = ok ? [...cx.slice(n2 - k), ...cx] : [cx[0], cx[0], cx[0], ...cx], dy = ok ? [...cy.slice(n2 - k), ...cy] : [cy[0], cy[0], cy[0], ...cy];
        const us = linspace(0, n2 - 1e-9, 400), pts = us.map(u => { const v = Nall(T, k, u); return [v.reduce((s, q, j) => s + dx[j] * q, 0), v.reduce((s, q, j) => s + dy[j] * q, 0)]; });
        const gap = Math.hypot(pts[0][0] - pts[399][0], pts[0][1] - pts[399][1]);
        const basis = [];
        for (let i = 0; i < n2 + (ok ? 0 : k); i++) basis.push({ pts: us.map(u => { const v = Nall(T, k, u); return [u, ok ? v[i + k] + (i >= n2 - k ? v[i + k - n2] : 0) : v[i]]; }), color: cols[i % cols.length], width: 1.5 });
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [-1.3, 1.3], y: [-1.3, 1.3], equal: true, width: 300, height: 300, aria: 'kromme met periodieke splines',
          series: [{ pts: [...cx.map((x, j) => [x, cy[j]]), [cx[0], cy[0]]], color: 'var(--muted)', dash: '4 3', marker: true, r: 3, width: 1.2, label: 'coëfficiënten' }, { pts, color: 'var(--accent)', width: 2.5, label: 'kromme' },
            { pts: [pts[0]], noLine: true, marker: true, r: 5.5, color: 'var(--hot)' }, { pts: [pts[399]], noLine: true, marker: true, r: 5.5, color: 'var(--ok)' }] })}</div><div>${ui.plot({ x: [0, n2], y: [0, 1.05], xlabel: 'u', height: 260, aria: 'basisfuncties', series: basis })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met d₋₃, d₋₂, d₋₁ gelijk aan c${SUB(n2 - 3)}, c${SUB(n2 - 2)}, c${SUB(n2 - 1)} sluit de kromme glad. Er zijn ${n2} vrije coëfficiënten in plaats van ${n2 + 3}.`
            : `Met vrije beginwaarden sluit de kromme niet. Begin en einde liggen ${nl(gap, 2)} uit elkaar, en de richtingen passen niet.`, ok);
      };
      ui.select(c, 'vorm', [{ v: 'cirkel', t: 'cirkel' }, { v: 'ster', t: 'ster' }, { v: 'golf', t: 'golvend' }], v => { sh = v; draw2(); }, 'ster');
      const selP = ui.select(c, 'eerste drie d', [{ v: 'vrij', t: 'vrij' }, { v: 'ja', t: 'herhaald' }], v => { per = v; draw2(); }, 'vrij');
      ui.slider(c, { label: 'n', min: 4, max: 12, step: 1, value: 10, fmt: v => String(v) }, v => { n2 = v; draw2(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(selP, 'ja'));
      draw2();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De eerste drie coëfficiënten moeten de laatste drie herhalen, \(d_{i-n}=c_i\) voor \(i=n-3,\dots,n-1\). Met de periodieke knooppunten (5.39) zijn de B-splines aan beide kanten verschoven kopieën. Dan zijn \(s\), \(s'\) en \(s''\) in \(u=0\) en \(u=n\) gelijk, en sluit de kromme zonder knik. Rechts zie je dan de periodieke basis (5.41). De laatste drie basisfuncties lopen over de rand heen en komen links terug. Die drie voorwaarden verlagen de dimensie van \(n+3\) naar \(n\).</p></div>`);
    ui.quiz(root, { q: 'Een kubische spline heeft in x = 2 een drievoudig knooppunt. Wat is daar zeker continu?',
      opts: ['s, s′ en s″', 's alleen', 'niets'], correct: 1, why: 'Bij een l-voudig knooppunt is s continu tot orde k − l = 3 − 3 = 0. Dat is enkel s zelf. Pas bij een viervoudig knooppunt, dus k + 1, mag s springen.' });
  },
});
