/* =====================================================================
   Hoofdstuk 7 · stap 3: LASSO en regularisatie als beperking (§7.6–7.7)
   ===================================================================== */
/* kleine hulpmiddelen voor de figuren bij LASSO */
const lasTekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
const lasLijn = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--line);stroke-width:2"/>';
const lasKromme = (g, a, b, X, Y, stijl) => '<polyline points="' + linspace(a, b, 201).map(x => X(x).toFixed(1) + ',' + Y(g(x)).toFixed(1)).join(' ') + '" style="fill:none;' + stijl + '"/>';
const lasSvg = (h, aria, inhoud) => '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + inhoud + '</svg>';

/* het voorbeeld ĉ = (1, 2) met budget 1: ridge op de schijf, LASSO in de hoek van de diamant */
function balFiguur() {
  let h = '';
  [['ridge', 'c* ≈ (0.45, 0.89)', [1 / Math.sqrt(5), 2 / Math.sqrt(5)]], ['LASSO', 'c* = (0, 1)', [0, 1]]].forEach(([naam, waarde, sol], p) => {
    const X = a => 100 + p * 240 + a * 44, Y = b => 170 - b * 44;
    const r = Math.hypot(1 - sol[0], 2 - sol[1]) * 44;
    const cirkel = (straal, stijl) => '<circle cx="' + X(1) + '" cy="' + Y(2) + '" r="' + straal + '" style="fill:none;' + stijl + '"/>';
    const stip = (a, b, kl) => '<circle cx="' + X(a) + '" cy="' + Y(b) + '" r="5.5" style="fill:' + kl + '"/>';
    const bal = p === 0
      ? '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="44"'
      : '<polygon points="' + [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => X(a) + ',' + Y(b)).join(' ') + '"';
    h += bal + ' style="fill:var(--accent);fill-opacity:0.18;stroke:var(--accent);stroke-width:2"/>'
      + lasLijn(X(-1.5), Y(0), X(2.6), Y(0)) + lasLijn(X(0), Y(-1.3), X(0), Y(3.6))
      + lasTekst(X(2.6), Y(0) - 7, 'c₁', 'var(--muted)') + lasTekst(X(0) - 14, Y(3.4), 'c₂', 'var(--muted)')
      + cirkel(r / 2, 'stroke:var(--muted);stroke-dasharray:4 4') + cirkel(r.toFixed(1), 'stroke:var(--hot);stroke-width:2')
      + stip(1, 2, 'var(--warm)') + lasTekst(X(1) + 12, Y(2) - 6, 'ĉ', 'var(--warm)')
      + stip(sol[0].toFixed(3), sol[1].toFixed(3), 'var(--hot)')
      + lasTekst(X(0.5), 248, naam + ':  ' + waarde, p === 0 ? 'var(--accent)' : 'var(--warm)');
  });
  return lasSvg(258, 'de kleinste cirkel rond c-dak die de bal raakt: bij de schijf van ridge tussen de assen, bij de diamant van LASSO in de hoek (0, 1)', h);
}

/* de twee straffen: bij kleine c ligt |c| boven c² */
function straffenFiguur() {
  const X = c => 240 + c * 100, Y = v => 130 - v * 28;
  return lasSvg(154, 'de straf absolute waarde van c ligt voor kleine c boven c kwadraat, voor grote c eronder',
    lasLijn(X(-2), Y(0), X(2), Y(0))
    + [-2, -1, 0, 1, 2].map(c => lasTekst(X(c), Y(0) + 18, c, 'var(--muted)')).join('')
    + lasKromme(c => c * c, -2, 2, X, Y, 'stroke:var(--accent);stroke-width:2.8')
    + lasKromme(Math.abs, -2, 2, X, Y, 'stroke:var(--warm);stroke-width:2.8')
    + lasTekst(X(2) + 10, Y(4) + 4, 'c²', 'var(--accent)', 'start') + lasTekst(X(2) + 10, Y(2) + 4, '|c|', 'var(--warm)', 'start'));
}

/* g(c) = (c − ĉ)² + |c| voor ĉ = 1.5 (minimum in c = 1) en ĉ = 0.2 (minimum in de knik) */
function knikFiguur() {
  let h = '';
  [[1.5, 1], [0.2, 0]].forEach(([chat, min], p) => {
    const X = c => 80 + p * 240 + c * 62, Y = v => 130 - v * 24, g = c => (c - chat) ** 2 + Math.abs(c);
    const begin = chat > 1 ? -0.45 : -0.9, eind = chat > 1 ? 2.4 : 2;
    h += lasLijn(X(-1), Y(0), X(2.4), Y(0))
      + [0, 1, 2].map(c => lasTekst(X(c), Y(0) + 18, c, 'var(--muted)')).join('')
      + lasKromme(g, begin, eind, X, Y, 'stroke:var(--accent);stroke-width:2.8')
      + '<circle cx="' + X(min) + '" cy="' + Y(g(min)) + '" r="6" style="fill:var(--warm)"/>'
      + lasTekst(X(0.7), 170, 'minimum in c = ' + min, 'var(--warm)');
  });
  return lasSvg(178, 'links ligt het minimum in c = 1, rechts in de knik c = 0', h);
}

/* de oplossing c* als functie van ĉ, met λ = 1 */
function drempelFiguur() {
  const X = c => 190 + c * 80, Y = v => 100 - v * 42;
  const zacht = c => Math.sign(c) * Math.max(Math.abs(c) - 0.5, 0);
  return lasSvg(196, 'LASSO maakt kleine oplossingen exact nul, ridge verkleint ze alleen',
    lasLijn(X(-2), Y(0), X(2), Y(0)) + lasLijn(X(0), Y(-2.1), X(0), Y(2.1))
    + lasKromme(c => c, -2, 2, X, Y, 'stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4')
    + lasKromme(c => c / 2, -2, 2, X, Y, 'stroke:var(--accent);stroke-width:2.8')
    + lasKromme(zacht, -2, 2, X, Y, 'stroke:var(--warm);stroke-width:2.8')
    + lasTekst(X(2) + 10, Y(2) + 4, 'zonder straf', 'var(--muted)', 'start')
    + lasTekst(X(2) + 10, Y(1.5) + 4, 'LASSO', 'var(--warm)', 'start')
    + lasTekst(X(2) + 10, Y(1) + 4, 'ridge', 'var(--accent)', 'start')
    + lasTekst(X(2) + 12, Y(0) + 4, 'ĉ', 'var(--muted)', 'start') + lasTekst(X(0) - 14, Y(2), 'c*', 'var(--muted)'));
}

lessons.push({
  id: 'h7-lasso', title: 'LASSO en regularisatie als beperking',
  lead: 'Hoe krijg je overbodige coëfficiënten exact nul? Met de 1-norm als straf, dat is LASSO. Waarom dat werkt, zie je door regularisatie te schrijven als minimaliseren binnen een bal.',
  build(root) {
    add(root, tex`<div class="prose">
<h2>LASSO-regularisatie of \(L_1\)-regularisatie</h2>
<p>Ridge regression vermindert overfitting, maar doet niet wat je in §7.4 wilde: overbodige coëfficiënten op nul zetten. De kwadratische straf bestraft grote coëfficiënten zwaar en kleine bijna niet. Een coëfficiënt \(0.1\) kost maar \(0.1^2=0.01\). Ze houdt dus alle coëfficiënten klein, maar maakt er zelden een exact nul.</p>
<p>LASSO gebruikt daarom de 1-norm als straf. Dan kost \(0.1\) ook echt \(0.1\).</p>
${straffenFiguur()}
<p>De doelfunctie wordt</p>
$$\begin{aligned}E_{\text{reg},\ell_1}&=\|D(Ac-f)\|_2^2+\lambda\|c\|_1\\&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\sum_{k=0}^n|c_k|.\end{aligned} \tag{7.16}$$
<p>\(|c_k|\) is niet afleidbaar in \(0\). De optimaliteitsvoorwaarden vormen dus geen lineair stelsel meer, en je hebt andere methodes nodig. Een veelgebruikte methode is coördinaatafdaling: je optimaliseert telkens één coëfficiënt.</p>
<h3>Waarom er nullen ontstaan</h3>
<p>Neem één coëfficiënt en minimaliseer \(g(c)=(c-\hat c)^2+\lambda|c|\), met \(\hat c\gt0\) de oplossing zonder straf.</p>
<ul><li>Voor \(c\gt0\) is \(g'(c)=2(c-\hat c)+\lambda\). Dat is nul in \(c=\hat c-\tfrac\lambda2\), als dat positief is.</li>
<li>Voor \(c\lt0\) is \(g'(c)=2(c-\hat c)-\lambda\lt0\), dus daar daalt \(g\).</li>
<li>Is \(\hat c\le\tfrac\lambda2\), dan daalt \(g\) links van \(0\) en stijgt \(g\) rechts van \(0\). Het minimum ligt in de knik \(c=0\).</li></ul>
<p>Hieronder met \(\lambda=1\). Links is \(\hat c=1.5\), rechts \(\hat c=0.2\).</p>
${knikFiguur()}
<p>Samen is</p>
$$c^*=\max\bigl(\hat c-\tfrac\lambda2,\,0\bigr).$$
<p>LASSO schuift elke coëfficiënt \(\tfrac\lambda2\) naar nul, en wie die grens niet haalt, wordt nul. Ridge, met straf \(\lambda c^2\), geeft \(c^*=\hat c/(1+\lambda)\). Dat verkleint alleen en is nooit nul.</p>
${drempelFiguur()}
<p>Dit geldt ook per coëfficiënt als de kolommen van \(DA\) orthonormaal zijn. Met \(\hat c=(1.5,\ 0.2)\) en \(\lambda=1\) geeft LASSO \((1,\ 0)\) en ridge \((0.75,\ 0.1)\).</p>
<h2>Regularisatie als optimalisatie met beperkingen</h2>
<p>Om te zien hoe LASSO verschilt van Tikhonov, maak je een omweg langs optimalisatieproblemen met ongelijkheidsbeperkingen. Stel dat je een probleem met een beperking hebt van deze vorm.</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.17}$$
$$\text{s.t.}\quad F(c)\le K. \tag{7.18}$$
<p>Hier is s.t. de afkorting van subject to, wat zoveel betekent als onderhevig aan. De tweede lijn is de beperking. De oplossing \(c^*\) minimaliseert de doelfunctie binnen de toegelaten coëfficiënten.</p>
<p>Bekijk eerst de beste benadering \(c^*_{\text{kkb}}\), de oplossing zonder beperking. Die is ook de oplossing met beperking als \(K\) groot genoeg is, namelijk \(K\gt F(c^*_{\text{kkb}})\). Pas als de beste benadering niet meer toegelaten is, speelt de beperking een rol. Ga er daarom van uit dat de beperking een gelijkheid \(F(c)=K\) geworden is. Men zegt dat de beperking actief is. Dan vind je de oplossing door de beperking met een Lagrangevermenigvuldiger aan de doelfunctie toe te voegen. Je lost het probleem zonder beperkingen op.</p>
$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\bigl(F(c)-K\bigr). \tag{7.19}$$
<p>Op de constante \(-\lambda K\) na is dat precies het regularisatieprobleem (7.8). Er is wel een belangrijk verschil. In (7.8) ligt \(\lambda\) vast. In (7.17) bepaal je de Lagrangevermenigvuldiger \(\lambda\) bij het oplossen, en hangt hij af van \(K\). De oplossing van (7.8) voor een gekozen \(\lambda\) is dus de oplossing van (7.17) voor een passende \(K\), die volgt uit die \(\lambda\).</p>
<p>Een voorbeeld. Minimaliseer \((c-2)^2\) onder \(c^2\le1\). Zonder beperking is \(c=2\), maar \(2^2=4\gt1\). De beperking is dus actief, en de oplossing is \(c^*=1\). Met Lagrange minimaliseer je \((c-2)^2+\lambda(c^2-1)\). Dat geeft \(c=\tfrac{2}{1+\lambda}\). De voorwaarde \(c=1\) geeft \(\lambda=1\). De beperking \(K=1\) en de keuze \(\lambda=1\) geven dus dezelfde oplossing.</p>
<p>De oplossingen van het regularisatieprobleem en van het probleem met beperking zijn dus dezelfde. Zo krijg je meetkundig inzicht in waarom LASSO vaker coëfficiënten exact nul maakt. Figuur 7.3 van de cursus toont dat. Ze toont een eenheidsbol voor de parameters en niveaukrommen van de kleinste-kwadratendoelfunctie. Links staat ridge regression, rechts LASSO. De parameters \(c\) heten op de figuur \(\theta\).</p>
<p>De niveaukrommen van \(E(c)\) zijn ellipsen rond \(c^*_{\text{kkb}}\). De oplossing is het punt waar de kleinste ellips de bal \(F(c)\le K\) raakt. De bal van ridge is rond. Het raakpunt ligt dus meestal ergens tussen de assen, en alle coëfficiënten zijn verschillend van nul. De bal van LASSO is een ruit met hoeken op de assen. Een ellips raakt die vaak precies in een hoek. Daar zijn alle coëfficiënten op één na nul.</p>
<p>Neem bijvoorbeeld \(\hat c=(1,2)\) met cirkels als niveaukrommen en budget 1. Ridge geeft het punt van de eenheidsschijf in de richting van \(\hat c\), namelijk \((1,2)/\sqrt5\approx(0.447,\ 0.894)\). LASSO met \(|c_1|+|c_2|\le1\) geeft de hoek \((0,1)\). Bij budget 2 geeft LASSO \((0.5,\ 1.5)\), zonder nul. Enkel een klein genoeg budget duwt de oplossing in een hoek.</p>
${balFiguur()}</div>`);
    ui.quiz(root, { q: 'Een KK-coëfficiënt in een orthonormale basis is ĉₖ = 0.3. Bij welke λ wordt hij nul met LASSO (7.16)?',
      opts: ['λ ≥ 0.3', 'λ ≥ 0.6', 'Nooit, hij krimpt enkel', 'λ ≥ 0.15'], correct: 1,
      why: 'Soft-thresholding met τ = λ/2: de coëfficiënt is nul zodra |ĉₖ| ≤ λ/2, dus λ ≥ 0.6. "Nooit" is het antwoord voor ridge.' });
  },
});
