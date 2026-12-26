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
      + lasTekst(X(0.7), 170, 'ĉ = ' + chat + ': minimum in c = ' + min, 'var(--warm)');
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
<p>Ridge houdt alle coëfficiënten klein, maar maakt er zelden een exact nul. Een coëfficiënt \(0.1\) kost immers maar \(0.1^2=0.01\). Je wilde in §7.4 net overbodige coëfficiënten op nul zetten.</p>
<p>LASSO gebruikt daarom de 1-norm als straf. Dan kost \(0.1\) ook echt \(0.1\).</p>${straffenFiguur()}
<p>De doelfunctie wordt</p>
$$\begin{aligned}E_{\text{reg},\ell_1}&=\|D(Ac-f)\|_2^2+\lambda\|c\|_1\\&=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\sum_{k=0}^n|c_k|.\end{aligned} \tag{7.16}$$
<p>\(|c_k|\) is niet afleidbaar in \(0\), dus je krijgt geen lineair stelsel meer. Een veelgebruikte methode is <b>coördinaatafdaling</b>: je optimaliseert telkens één coëfficiënt.</p>
<h3>Waarom er nullen ontstaan</h3>
<p>Neem één coëfficiënt. Zonder straf is de beste waarde \(\hat c\), hier positief. Met straf minimaliseer je</p>
$$g(c)=\underbrace{(c-\hat c)^2}_{\text{wil naar }\hat c}+\underbrace{\lambda|c|}_{\text{wil naar }0}.$$
<p>De vraag is: loont het om vanuit \(c=0\) een klein stapje \(h\gt0\) naar rechts te zetten?</p>
<ul><li>De fout \((c-\hat c)^2\) <b>daalt</b> dan met ongeveer \(2\hat c\,h\).</li>
<li>De straf \(\lambda|c|\) <b>stijgt</b> met \(\lambda h\).</li></ul>
<p>Je vertrekt dus enkel uit nul als de winst groter is dan de kost: \(2\hat c\gt\lambda\), of \(\hat c\gt\tfrac\lambda2\). Anders blijft het minimum in \(c=0\). Een stap naar links loont nooit, want dan worden fout en straf allebei groter.</p>
<p>Met \(\lambda=1\):</p>
<div class="scroll-x"><table class="data" aria-label="Winst en kost van een stapje weg van nul"><thead><tr><th>\(\hat c\)</th><th>winst \(2\hat c\)</th><th>kost \(\lambda\)</th><th>besluit</th></tr></thead><tbody>
<tr><td>1.5</td><td>3</td><td>1</td><td>vertrek uit nul</td></tr>
<tr><td>0.2</td><td>0.4</td><td>1</td><td>blijf in nul</td></tr></tbody></table></div>
${knikFiguur()}
<p>Vertrek je uit nul, dan ligt het minimum waar de helling nul is: \(2(c-\hat c)+\lambda=0\), dus \(c=\hat c-\tfrac\lambda2\). Voor \(\hat c=1.5\) is dat \(c=1\). Beide gevallen samen:</p>
$$c^*=\max\bigl(\hat c-\tfrac\lambda2,\,0\bigr).$$
<ul><li><b>LASSO</b> schuift elke coëfficiënt \(\tfrac\lambda2\) naar nul. Wie die grens niet haalt, wordt nul.</li>
<li><b>Ridge</b>, met straf \(\lambda c^2\), geeft \(c^*=\hat c/(1+\lambda)\). Een stapje \(h\) kost hier maar \(\lambda h^2\), bijna niets. De winst \(2\hat c\,h\) is altijd groter, dus \(c^*\) is nooit nul als \(\hat c\ne0\).</li></ul>
<p>Voor negatieve \(\hat c\) gaat alles gespiegeld, zoals de figuur toont.</p>${drempelFiguur()}
<p>Dit geldt ook per coëfficiënt als de kolommen van \(DA\) orthonormaal zijn.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(\hat c=(1.5,\ 0.2)\) en \(\lambda=1\), met orthonormale kolommen.</p>
<div class="scroll-x"><table class="data" aria-label="LASSO en ridge op twee coëfficiënten"><thead><tr><th></th><th>formule</th><th>\(c_1^*\)</th><th>\(c_2^*\)</th></tr></thead><tbody>
<tr><td>LASSO</td><td>\(\max(\hat c-\tfrac12,\,0)\)</td><td>1</td><td><b>0</b></td></tr>
<tr><td>ridge</td><td>\(\hat c/2\)</td><td>0.75</td><td>0.1</td></tr></tbody></table></div>
<p><b>Besluit.</b> Enkel LASSO maakt de kleine coëfficiënt exact nul.</p></div><div class="prose"><h2>Regularisatie als optimalisatie met beperkingen</h2>
<p>Je kan regularisatie ook zien als minimaliseren met een beperking op de coëfficiënten.</p>$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2, \tag{7.17}$$
$$\text{s.t.}\quad F(c)\le K. \tag{7.18}$$
<p>(s.t. staat voor <i>subject to</i>, onderhevig aan.) Zij \(c^*_{\text{kkb}}\) de beste benadering zonder beperking.</p>
<ul><li><b>Grote \(K\):</b> is \(K\gt F(c^*_{\text{kkb}})\), dan is \(c^*_{\text{kkb}}\) toegelaten en speelt de beperking geen rol.</li>
<li><b>Kleinere \(K\):</b> de beperking is <b>actief</b>, en \(F(c)=K\).</li></ul>
<p>In het tweede geval voeg je de beperking met een Lagrangevermenigvuldiger toe aan de doelfunctie:</p>$$\min_cE(c)=\sum_{i=1}^Nw_i\bigl(f_i-y_n(x_i)\bigr)^2+\lambda\bigl(F(c)-K\bigr). \tag{7.19}$$
<p>Op de constante \(-\lambda K\) na is dat precies het regularisatieprobleem (7.8). In (7.8) kies je \(\lambda\), hier kies je \(K\) en volgt \(\lambda\) daaruit. Bij elke gekozen \(\lambda\) hoort dus een passende \(K\) met dezelfde oplossing.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Minimaliseer \((c-2)^2\) onder \(c^2\le1\).</p>
<h4>1. Is de beperking actief?</h4>
<p>Zonder beperking is \(c=2\), maar \(2^2=4\gt1\). Ja dus, en de oplossing is \(c^*=1\).</p>
<h4>2. Met Lagrange</h4>
<p>Minimaliseer \((c-2)^2+\lambda(c^2-1)\). Dat geeft \(c=\tfrac{2}{1+\lambda}\), en \(c=1\) geeft \(\lambda=1\).</p>
<p><b>Besluit.</b> De beperking \(K=1\) en de straf \(\lambda=1\) geven dezelfde oplossing.</p></div><div class="prose">
<h3>Waarom LASSO nullen geeft, meetkundig</h3><p>De niveaukrommen van \(E(c)\) zijn ellipsen rond \(c^*_{\text{kkb}}\). De oplossing ligt waar de kleinste ellips de bal \(F(c)\le K\) raakt. Figuur 7.3 van de cursus toont dat, links voor ridge en rechts voor LASSO (de parameters \(c\) heten er \(\theta\)).</p>
<ul><li><b>Ridge:</b> de bal is rond. Het raakpunt ligt meestal tussen de assen, en geen enkele coëfficiënt is nul.</li>
<li><b>LASSO:</b> de bal is een ruit met hoeken op de assen. Een ellips raakt die vaak in een hoek, en daar zijn alle coëfficiënten op één na nul.</li></ul></div><div class="voorbeeld vb"><p><b>Gegeven.</b> \(\hat c=(1,2)\), met cirkels als niveaukrommen.</p>
<div class="scroll-x"><table class="data" aria-label="Ridge en LASSO met een budget"><thead><tr><th></th><th>budget</th><th>\(c^*\)</th></tr></thead><tbody>
<tr><td>ridge</td><td>1</td><td>\((1,2)/\sqrt5\approx(0.447,\ 0.894)\)</td></tr>
<tr><td>LASSO</td><td>1</td><td>\((0,\ 1)\), een hoek</td></tr>
<tr><td>LASSO</td><td>2</td><td>\((0.5,\ 1.5)\)</td></tr></tbody></table></div>${balFiguur()}
<p><b>Besluit.</b> Enkel een klein genoeg budget duwt de LASSO-oplossing in een hoek.</p></div>`);
    ui.quiz(root, { q: 'Een KK-coëfficiënt in een orthonormale basis is ĉₖ = 0.3. Bij welke λ wordt hij nul met LASSO (7.16)?',
      opts: ['λ ≥ 0.3', 'λ ≥ 0.6', 'Nooit, hij krimpt enkel', 'λ ≥ 0.15'], correct: 1,
      why: 'Soft-thresholding met τ = λ/2: de coëfficiënt is nul zodra |ĉₖ| ≤ λ/2, dus λ ≥ 0.6. "Nooit" is het antwoord voor ridge.' });
  },
});
