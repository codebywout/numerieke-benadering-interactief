/* =====================================================================
   Hoofdstuk 4 · stap 3: Drietermsrecursie en nulpunten (§4.2.2–4.2.3)
   ===================================================================== */
/* ---------- kleine figuren bij §4.2 ---------- */
const h4Tekst = (x, y, t, kl, anker) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" style="fill:' + kl + ';font-size:13px;font-weight:700">' + t + '</text>';
const h4Lijn = (x1, y1, x2, y2, stijl) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + stijl + '"/>';
const h4Svg = (h, aria, inhoud) => '<svg viewBox="0 0 480 ' + h + '" role="img" aria-label="' + aria + '" style="display:block;width:100%;max-width:520px;height:auto;margin:10px auto 16px">' + inhoud + '</svg>';

/* (4.10): elke veelterm volgt uit de twee vorige */
function h4RecursieFiguur() {
  const vak = (x, y, t, kl) => '<rect x="' + x + '" y="' + y + '" width="84" height="36" rx="9" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>' + h4Tekst(x + 42, y + 23, t, kl);
  const pijl = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => (x2 - 10 * Math.cos(a + d)) + ',' + (y2 - 10 * Math.sin(a + d));
    return h4Lijn(x1, y1, x2, y2, 'stroke:var(--muted);stroke-width:2') + '<polygon points="' + x2 + ',' + y2 + ' ' + p(0.4) + ' ' + p(-0.4) + '" style="fill:var(--muted)"/>';
  };
  return h4Svg(138, 'phi k volgt uit phi k min 1 maal x min alfa k, min beta k maal phi k min 2',
    vak(50, 12, 'φₖ₋₂', 'var(--warm)') + vak(50, 84, 'φₖ₋₁', 'var(--accent)') + vak(346, 48, 'φₖ', 'var(--hot)')
    + pijl(136, 30, 342, 60) + pijl(136, 102, 342, 72) + h4Tekst(240, 32, '· (−λₖβₖ)', 'var(--warm)') + h4Tekst(240, 112, '· λₖ(x − αₖ)', 'var(--accent)'));
}

/* Voorbeeld 4.2: de monische Legendre-veeltermen P0 tot P5 met hun nulpunten */
function h4LegendreFiguur() {
  const P = [() => 1, x => x, x => x * x - 1 / 3, x => x ** 3 - 0.6 * x, x => x ** 4 - 6 / 7 * x * x + 3 / 35, x => x ** 5 - 10 / 9 * x ** 3 + 5 / 21 * x];
  const nul = [[], [0], [-0.57735, 0.57735], [-0.7746, 0, 0.7746], [-0.86114, -0.33998, 0.33998, 0.86114], [-0.90618, -0.53847, 0, 0.53847, 0.90618]];
  const h = P.map((p, k) => {
    const x0 = (k % 3) * 160, y0 = Math.floor(k / 3) * 110, top = Math.max(...linspace(-1, 1, 101).map(x => Math.abs(p(x))));
    const X = x => x0 + 80 + x * 62, Y = v => y0 + 64 - v / top * 34;
    return h4Tekst(x0 + 80, y0 + 16, 'P' + '₀₁₂₃₄₅'[k], 'currentColor')
      + h4Lijn(X(-1), y0 + 64, X(1), y0 + 64, 'stroke:var(--line);stroke-width:1.5')
      + '<polyline points="' + linspace(-1, 1, 101).map(x => X(x).toFixed(1) + ',' + Y(p(x)).toFixed(1)).join(' ') + '" style="fill:none;stroke:var(--accent);stroke-width:2.5"/>'
      + nul[k].map(z => '<circle cx="' + X(z) + '" cy="' + (y0 + 64) + '" r="4" style="fill:var(--hot)"/>').join('');
  }).join('');
  return h4Svg(236, 'de monische Legendre-veeltermen van graad 0 tot 5; P k heeft k nulpunten in het interval van min 1 tot 1',
    h + h4Tekst(240, 232, 'Pₖ heeft k nulpunten (rood) in (−1, 1)', 'var(--muted)'));
}

/* (4.19): de tridiagonale matrix A */
function h4MatrixFiguur() {
  let h = '';
  for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) {
    const d = k - r, x = 150 + k * 36, y = 8 + r * 36;
    const kl = d === 0 ? 'var(--accent)' : d === 1 ? 'var(--warm)' : d === -1 ? 'var(--ok)' : '';
    h += '<rect x="' + x + '" y="' + y + '" width="33" height="33" rx="5" style="fill:' + (kl || 'none') + ';fill-opacity:.25;stroke:' + (kl || 'var(--line)') + ';stroke-width:1.5"/>'
      + h4Tekst(x + 16, y + 21, d === 0 ? 'α' : d === 1 ? 'μ' : d === -1 ? 'ν' : '0', kl || 'var(--muted)');
  }
  return h4Svg(206, 'de matrix A is tridiagonaal: alfa op de diagonaal, mu erboven, nu eronder, de rest is nul',
    h + h4Tekst(240, 202, 'enkel drie diagonalen: de drie termen van de recursie', 'var(--muted)'));
}

lessons.push({
  id: 'h4-recursie', title: 'Drietermsrecursie en nulpunten',
  lead: 'Moet je voor elke orthogonale veelterm opnieuw tegen alle vorige projecteren? Nee. Elke nieuwe veelterm volgt uit de twee vorige. En de nulpunten zijn de eigenwaarden van een kleine tridiagonale matrix.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Een fundamentele recursiebetrekking</h2>
<p>Je kan de rij orthogonale veeltermen van opeenvolgende graad opstellen met de orthogonalisatieprocedures die je al kent. Je vertrekt van de niet-orthogonale veeltermen \(x^k\) en past klassiek Gram-Schmidt (Algoritme 5) of gewijzigd Gram-Schmidt toe. Beide kosten ongeveer evenveel werk. Het aantal scalaire producten is van orde \(O(n^2)\), met \(n\) het aantal veeltermen.</p>
<p>Orthogonale veeltermen van opeenvolgende graad voldoen echter aan een zeer eenvoudige recursiebetrekking. Daarmee stel je de orthogonale basis veel efficiënter op, met een rekenwerk van orde \(O(n)\) scalaire producten.</p></div>`);
    add(root, B('stelling', ' 4.2.3', tex`<p>De orthogonale veeltermen voldoen aan een drietermsrecursiebetrekking</p>
$$\begin{aligned}\varphi_0(x)&=\lambda_0,\\\varphi_1(x)&=\lambda_1\Bigl(x-\frac{(x,1)}{(1,1)}\Bigr)\varphi_0(x),\\\varphi_k(x)&=\lambda_k\bigl((x-\alpha_k)\varphi_{k-1}(x)\\&\qquad\quad-\beta_k\varphi_{k-2}(x)\bigr),\quad k\ge2,\end{aligned} \tag{4.10}$$
<p>met</p>
$$\alpha_k=\frac{(x\varphi_{k-1},\varphi_{k-1})}{(\varphi_{k-1},\varphi_{k-1})},\qquad\beta_k=\frac{(x\varphi_{k-1},\varphi_{k-2})}{(\varphi_{k-2},\varphi_{k-2})}, \tag{4.11}$$
<p>en \(\lambda_k\) volgend uit de gekozen normalisatievoorwaarde.</p>`));
    add(root, P(tex`<p>Je krijgt \(\varphi_0(x)\) en \(\varphi_1(x)\) door \(1\) en \(x\) met Gram-Schmidt te orthogonaliseren. De waarden van \(\lambda_0\) en \(\lambda_1\) volgen uit de normalisatie. Neem nu \(k\ge2\). De veelterm \(x\varphi_{k-1}(x)\) heeft graad \(k\). Volgens Stelling 4.2.1 is het een lineaire combinatie van \(\varphi_0(x),\dots,\varphi_k(x)\). Formule (4.7) geeft de coëfficiënten.</p>
$$x\varphi_{k-1}(x)=b_0\varphi_0(x)+b_1\varphi_1(x)+\dots+b_k\varphi_k(x), \tag{4.12}$$
$$b_l=\frac{(x\varphi_{k-1},\varphi_l)}{(\varphi_l,\varphi_l)}=\frac{(\varphi_{k-1},x\varphi_l)}{(\varphi_l,\varphi_l)}\quad\text{voor }l\le k.$$
<p>De tweede vorm volgt uit (4.2), want \(\int w\,(x\varphi_{k-1})\,\varphi_l\,\mathrm dx=\int w\,\varphi_{k-1}\,(x\varphi_l)\,\mathrm dx\). De veelterm \(x\varphi_l(x)\) heeft graad \(l+1\). Volgens Stelling 4.2.2 is \(b_l=0\) als \(k-1\gt l+1\), dus als \(l\lt k-2\). In (4.12) blijven slechts drie termen over.</p>
$$x\varphi_{k-1}(x)=b_{k-2}\varphi_{k-2}(x)+b_{k-1}\varphi_{k-1}(x)+b_k\varphi_k(x). \tag{4.13}$$
<p>De coëfficiënt \(b_k\) is niet nul, want \(x^k\) komt in het linkerlid voor en rechts enkel in \(\varphi_k\). Herschrijf (4.13) als</p>
$$\varphi_k(x)=\frac1{b_k}\bigl((x-b_{k-1})\varphi_{k-1}(x)-b_{k-2}\varphi_{k-2}(x)\bigr). \tag{4.14}$$
<p>Vergelijk met (4.10). Dan is \(\lambda_k=1/b_k\), \(\alpha_k=b_{k-1}\) en \(\beta_k=b_{k-2}\), en dat zijn precies de formules (4.11).</p>`));
    add(root, tex`<div class="prose">${h4RecursieFiguur()}<p>Drie opmerkingen.</p>
<ul><li>Formule (4.10) drukt \(\varphi_k(x)\) uit als een combinatie van de twee vorige veeltermen \(\varphi_{k-1}(x)\) en \(\varphi_{k-2}(x)\). Daarom spreekt men van een <b>drietermsrecursie</b> of een recursie van tweede orde. Die twee veeltermen komen lineair voor, dus de recursie heet <b>lineair</b>.</li>
<li>De formules gelden voor elk scalair product op een reële vectorruimte. Met het continue scalair product voor een gewicht \(w(x)\) op \([a,b]\) zijn de coëfficiënten voluit
$$\begin{aligned}\alpha_k&=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)^2\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-1}(x)^2\,\mathrm dx},\\[4pt]\beta_k&=\frac{\int_a^bw(x)\,x\,\varphi_{k-1}(x)\,\varphi_{k-2}(x)\,\mathrm dx}{\int_a^bw(x)\,\varphi_{k-2}(x)^2\,\mathrm dx}.\end{aligned} \tag{4.15}$$</li>
<li>Om te starten bepaal je \(\lambda_0\) uit de normalisatie van de veelterm van graad nul, en \(\varphi_1(x)\) met Gram-Schmidt. Je kan ook starten met de formele veelterm \(\varphi_{-1}(x)\equiv0\) en \(\varphi_0(x)\equiv\lambda_0\), en de recursie gebruiken vanaf \(k=1\). Dat geeft dezelfde rij.</li></ul>
<p>Per nieuwe veelterm heb je dus een vast aantal scalaire producten nodig, voor \(\alpha_k\), \(\beta_k\) en de norm. In totaal is dat \(O(n)\). Bij monische veeltermen kan je \(\beta_k\) nog eenvoudiger schrijven. Dan is \(x\varphi_{k-2}=\varphi_{k-1}+(\text{lagere graad})\), dus \((x\varphi_{k-1},\varphi_{k-2})=(\varphi_{k-1},x\varphi_{k-2})=(\varphi_{k-1},\varphi_{k-1})\). Daaruit volgt</p>
$$\beta_k=\frac{\|\varphi_{k-1}\|^2}{\|\varphi_{k-2}\|^2}\gt0.$$
<p>Wat doet de term met \(\beta_k\)? Laat je hem weg op \([-1,1]\) met \(w\equiv1\), dan krijg je \(xP_1=x^2\), en \((x^2,1)=\tfrac23\ne0\). De term \(\beta_kP_{k-2}\) zorgt dus voor de orthogonaliteit op \(P_{k-2}\), de term met \(\alpha_k\) voor die op \(P_{k-1}\).</p>

<h2>Voorbeeld 4.2, Legendre tot graad 5</h2>
<p>Neem opnieuw het gewicht \(w(x)\equiv1\) op \([-1,1]\). Het scalair product is dan \((f,g)=\int_{-1}^1f(x)\,g(x)\,\mathrm dx\). De veeltermen noemen we nu \(P_k\) in plaats van \(\varphi_k\), zoals gebruikelijk. We kiezen ze monisch.</p>
<p><b>De recursie vereenvoudigen.</b> Twee dingen maken het rekenwerk hier kort.</p>
<ul><li>Monisch betekent dat \(\lambda_k=1\).</li>
<li>\(\alpha_k=0\) voor elke \(k\). In de teller van \(\alpha_k\) staat \(\int_{-1}^1x\,P_{k-1}(x)^2\,\mathrm dx\). Elke \(P_{k-1}\) is hier even of oneven, dus \(P_{k-1}^2\) is even en \(x\,P_{k-1}^2\) is oneven. De integraal van een oneven functie over \([-1,1]\) is nul.</li></ul>
<p>Er blijft over</p>
$$P_k(x)=x\,P_{k-1}(x)-\beta_kP_{k-2}(x),\qquad\beta_k=\frac{\|P_{k-1}\|^2}{\|P_{k-2}\|^2}.$$
<p>Elke stap is dus: bereken de norm van de vorige veelterm, deel door de norm daarvoor, en vul \(\beta_k\) in.</p>
<p><b>Handig voor de normen.</b> \(P_k-x^k\) heeft een graad lager dan \(k\) en staat dus loodrecht op \(P_k\). Daarom is \(\|P_k\|^2=(P_k,x^k)\), en dat rekent sneller dan het kwadraat uitwerken.</p>
<p><b>Start.</b> \(P_0(x)=1\) en \(P_1(x)=x\), met</p>
$$\|P_0\|^2=\int_{-1}^11\,\mathrm dx=2,\qquad\|P_1\|^2=\int_{-1}^1x^2\,\mathrm dx=\tfrac23.$$
<p><b>Graad twee.</b></p>
$$\beta_2=\frac{\|P_1\|^2}{\|P_0\|^2}=\frac{2/3}{2}=\frac13,$$
$$P_2(x)=x\,P_1(x)-\tfrac13P_0(x)=x^2-\tfrac13.$$
<p><b>Graad drie.</b> Eerst de norm van \(P_2\).</p>
$$\|P_2\|^2=\int_{-1}^1\bigl(x^2-\tfrac13\bigr)x^2\,\mathrm dx=\tfrac25-\tfrac29=\tfrac8{45},$$
$$\beta_3=\frac{\|P_2\|^2}{\|P_1\|^2}=\frac{8/45}{2/3}=\frac4{15},$$
$$\begin{aligned}P_3(x)&=x\,P_2(x)-\tfrac4{15}P_1(x)\\&=x^3-\tfrac13x-\tfrac4{15}x\\&=x^3-\tfrac35x.\end{aligned}$$
<p><b>Graad vier.</b></p>
$$\|P_3\|^2=\int_{-1}^1\bigl(x^3-\tfrac35x\bigr)x^3\,\mathrm dx=\tfrac27-\tfrac6{25}=\tfrac8{175},$$
$$\beta_4=\frac{\|P_3\|^2}{\|P_2\|^2}=\frac{8/175}{8/45}=\frac9{35},$$
$$\begin{aligned}P_4(x)&=x\,P_3(x)-\tfrac9{35}P_2(x)\\&=x^4-\tfrac35x^2-\tfrac9{35}x^2+\tfrac3{35}\\&=x^4-\tfrac67x^2+\tfrac3{35}.\end{aligned} \tag{4.16}$$
<p><b>Graad vijf.</b></p>
$$\begin{aligned}\|P_4\|^2&=\int_{-1}^1\bigl(x^4-\tfrac67x^2+\tfrac3{35}\bigr)x^4\,\mathrm dx\\&=\tfrac29-\tfrac{12}{49}+\tfrac6{175}=\tfrac{128}{11025},\end{aligned}$$
$$\beta_5=\frac{\|P_4\|^2}{\|P_3\|^2}=\frac{128/11025}{8/175}=\frac{16}{63},$$
$$\begin{aligned}P_5(x)&=x\,P_4(x)-\tfrac{16}{63}P_3(x)\\&=x^5-\tfrac67x^3+\tfrac3{35}x-\tfrac{16}{63}x^3+\tfrac{16}{105}x\\&=x^5-\tfrac{10}9x^3+\tfrac5{21}x.\end{aligned} \tag{4.17}$$
${h4LegendreFiguur()}
<p><b>Vergelijk met wat je al kende.</b> In Voorbeeld 3.2 vond je met Gram-Schmidt de veeltermen tot graad drie. Dat zijn dezelfde als \(P_0,\dots,P_3\) hier, op een constante factor na. Alleen de normalisatie verschilt: daar was de norm \(1\), hier is de leidende coëfficiënt \(1\). De veeltermen \(P_0,\dots,P_5\) zijn op een constante factor na ook de <b>Legendre-veeltermen</b>.</p>

<h2>De nulpunten van orthogonale veeltermen</h2></div>`);
    add(root, B('stelling', ' 4.2.4', tex`<p>De veelterm \(\varphi_k(x)\) uit een stel veeltermen dat orthogonaal is over een interval \([a,b]\), heeft \(k\) enkelvoudige reële nulpunten, gelegen in het open interval \((a,b)\).</p>`));
    add(root, P(tex`<p>Voor \(k=0\) is de stelling triviaal. Neem \(k\gt0\). Een veelterm van graad \(k\) heeft hoogstens \(k\) reële nulpunten. Hij kan dus hoogstens \(k\) keer van teken veranderen in \((a,b)\), en enkel als alle nulpunten reëel en enkelvoudig zijn. Het volstaat dus te bewijzen dat \(\varphi_k(x)\) \(k\) keer van teken verandert in \((a,b)\).</p>
<p>Stel dat \(\varphi_k(x)\) maar \(m\) keer van teken verandert, met \(m\lt k\), in de punten \(x_1,x_2,\dots,x_m\). Bekijk de veelterm</p>
$$\psi(x)=\varphi_k(x)(x-x_1)(x-x_2)\cdots(x-x_m).$$
<p>Telkens \(\varphi_k(x)\) van teken wisselt, bijvoorbeeld in \(x_i\), wisselt ook de factor \((x-x_i)\) van teken. Die twee wissels heffen elkaar op. De functie \(\psi(x)\) verandert dus nergens van teken in \((a,b)\). Door de continuïteit is ze overal positief of overal negatief, op de nulpunten na. De integraal</p>
$$\int_a^bw(x)\,\varphi_k(x)\,(x-x_1)\cdots(x-x_m)\,\mathrm dx$$
<p>is dus niet nul. Maar \((x-x_1)\cdots(x-x_m)\) is een veelterm van graad \(m\lt k\), en dus orthogonaal op \(\varphi_k(x)\). De integraal moet dus wel nul zijn. De aanname \(m\lt k\) is fout.</p>`));
    add(root, tex`<div class="prose"><p>Twee opmerkingen volgen.</p>
<ul><li>Orthogonale veeltermen hebben een sterk oscillerend verloop in \([a,b]\). Daarbuiten stijgen of dalen ze monotoon.</li>
<li>De randpunten van \([a,b]\) zijn nooit nulpunten. De normalisatie \(\varphi_k(a)=1\) of \(\varphi_k(b)=1\) is dus zinvol. Door de veelterm te schalen kan je er altijd aan voldoen.</li></ul>
<p><b>Voorbeeld.</b> De Legendre-veelterm van graad drie heeft drie nulpunten in \((-1,1)\).</p>
$$P_3(x)=x\bigl(x^2-\tfrac35\bigr)=0\iff x=0\ \text{of}\ x=\pm\sqrt{\tfrac35}\approx\pm0.775.$$
<figure class="fig-plot">${ui.plot({ x: [-1.15, 1.15], y: [-0.8, 0.8], xlabel: 'x', height: 260, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'De veelterm P₃ met haar drie nulpunten tussen −1 en 1', series: [
  { pts: [[-1, -0.8], [-1, 0.8]], color: 'var(--muted)', width: 1, dash: '4 4' },
  { pts: [[1, -0.8], [1, 0.8]], color: 'var(--muted)', width: 1, dash: '4 4' },
  { pts: linspace(-1.12, 1.12, 301).map(x => [x, x * x * x - 0.6 * x]), color: 'var(--accent)', width: 2.8, label: 'P₃(x)' },
  { pts: [-Math.sqrt(0.6), 0, Math.sqrt(0.6)].map(x => [x, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 5, label: 'nulpunten' },
  { pts: [[-1, -0.4], [1, 0.4]], color: 'var(--ok)', marker: true, noLine: true, r: 5, label: 'waarde in de randpunten' }] })}</figure>
<p>In veel numerieke toepassingen moet je de nulpunten van een orthogonale veelterm nauwkeurig kennen. Denk aan het oplossen van partiële differentiaalvergelijkingen met de Gauss-collocatiemethode, aan het berekenen van integralen met Gauss-kwadratuurformules, en aan optimale interpolatiemethoden. De orthogonale veelterm ligt volledig vast door de waarden van \(\alpha_k\), \(\beta_k\) en \(\lambda_k\). Dus ook de nulpunten liggen daarmee vast. Om ze te berekenen gebruik je de volgende eigenschap.</p></div>`);
    add(root, B('stelling', ' 4.2.5', tex`<p>De nulpunten van de veelterm \(\varphi_n(x)\) zijn de eigenwaarden van de \(n\times n\) tridiagonale matrix \(\operatorname{tridiag}(\nu_{k-1};\alpha_k;\mu_k)\), met \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\). Hier volgen \(\alpha_k\), \(\beta_k\) en \(\lambda_k\) uit (4.11) en de normalisatievoorwaarde.</p>`));
    add(root, P(tex`<p>Herschrijf de fundamentele recursie als</p>
$$\beta_k\varphi_{k-2}(x)+\alpha_k\varphi_{k-1}(x)+\frac1{\lambda_k}\varphi_k(x)=x\varphi_{k-1}(x).$$
<p>Met \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\) wordt dat</p>
$$\nu_{k-1}\varphi_{k-2}(x)+\alpha_k\varphi_{k-1}(x)+\mu_k\varphi_k(x)=x\varphi_{k-1}(x). \tag{4.18}$$
<p>Neem de matrix en de vector</p>
$$A=\begin{bmatrix}\alpha_1&\mu_1\\\nu_1&\alpha_2&\mu_2\\&\ddots&\ddots&\ddots\\&&\nu_{n-1}&\alpha_n\end{bmatrix},\qquad\Phi(x)=\begin{bmatrix}\varphi_0(x)\\\varphi_1(x)\\\vdots\\\varphi_{n-1}(x)\end{bmatrix}. \tag{4.19}$$
${h4MatrixFiguur()}
<p>Rij \(k\) van \(A\Phi(x)\) is \(\nu_{k-1}\varphi_{k-2}+\alpha_k\varphi_{k-1}+\mu_k\varphi_k\), met \(\varphi_{-1}=0\). Volgens (4.18) is dat \(x\varphi_{k-1}\). In de laatste rij ontbreekt de term \(\mu_n\varphi_n(x)\), want \(\varphi_n\) zit niet in \(\Phi\). Dus</p>
$$A\Phi(x)=x\Phi(x)-\mu_n\Psi(x), \tag{4.20}$$
<p>met \(\Psi(x)\) een vector die overal nul is, behalve in de laatste component, die gelijk is aan \(\varphi_n(x)\). Evalueer dit in een nulpunt \(x_k\) van \(\varphi_n(x)\). Dan is \(\Psi(x_k)=0\) en</p>
$$A\Phi(x_k)=x_k\Phi(x_k). \tag{4.21}$$
<p>De vector \(\Phi(x_k)\) is niet nul, want de eerste component is \(\varphi_0=\lambda_0\ne0\). Dus is \(x_k\) een eigenwaarde van \(A\), met eigenvector \(\Phi(x_k)\). Dat geldt voor alle nulpunten \(x_1,\dots,x_n\) van \(\varphi_n(x)\), en volgens Stelling 4.2.4 zijn die verschillend. Een \(n\times n\)-matrix heeft hoogstens \(n\) verschillende eigenwaarden. Alle eigenwaarden zijn dus nulpunten, en omgekeerd.</p>`));
    add(root, tex`<div class="prose"><p>Voor monische veeltermen is \(\mu_k=1\) en \(\nu_k=\beta_{k+1}\gt0\). Met een diagonale gelijkvormigheidstransformatie maak je \(A\) dan symmetrisch, met \(\alpha_k\) op de diagonaal en \(\sqrt{\beta_{k+1}}\) ernaast. Dat is de Jacobi-matrix. Voor een symmetrische matrix bestaan zeer nauwkeurige eigenwaardealgoritmen (hoofdstuk 9).</p>
<p>Een klein voorbeeld. Voor \(n=2\) op \([-1,1]\) is \(A=\begin{bmatrix}0&1\\1/3&0\end{bmatrix}\). De karakteristieke vergelijking \(\lambda^2-\tfrac13=0\) geeft \(\pm1/\sqrt3\), de nulpunten van \(x^2-\tfrac13\). Voor \(n=3\) is \(\det(A-\lambda I)=-\lambda\bigl(\lambda^2-\tfrac13-\tfrac4{15}\bigr)=-\lambda\bigl(\lambda^2-\tfrac35\bigr)\), met de nulpunten van \(P_3\).</p>
<h2>Voorbeeld 4.3, de nulpunten van \(P_5\)</h2>
<p>We zoeken de nulpunten van \(P_5\) met Stelling 4.2.5.</p>
<p><b>Stap 1: de parameters.</b> Uit Voorbeeld 4.2 volgt de tabel. De veeltermen zijn monisch, dus \(\lambda_k=1\).</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Parameters van de recursie voor Legendre"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(\lambda_k\)</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\alpha_k\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(\beta_k\)</td><td>–</td><td>1/3</td><td>4/15</td><td>9/35</td><td>16/63</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p><b>Stap 2: de matrix.</b> Op de diagonaal staan de \(\alpha_k\), erboven de \(\mu_k=1/\lambda_k=1\) en eronder de \(\nu_k=\beta_{k+1}\).</p>
$$A=\begin{bmatrix}0&1&0&0&0\\1/3&0&1&0&0\\0&4/15&0&1&0\\0&0&9/35&0&1\\0&0&0&16/63&0\end{bmatrix}.$$
<p><b>Stap 3: de eigenwaarden.</b> De computer vindt</p>
$$0,\qquad\pm0.53846931010568,\qquad\pm0.90617984593866.$$
<p>Dat zijn de vijf nulpunten van \(P_5\).</p>
<p><b>Controle met de hand.</b> Breng \(x\) buiten.</p>
$$P_5(x)=x\bigl(x^4-\tfrac{10}9x^2+\tfrac5{21}\bigr).$$
<p>Eén nulpunt is dus \(x=0\). Voor de andere vier stel je \(u=x^2\). Dan krijg je de vierkantsvergelijking \(u^2-\tfrac{10}9u+\tfrac5{21}=0\), met oplossingen</p>
$$u=\tfrac59\pm\sqrt{\tfrac{25}{81}-\tfrac5{21}}\approx0.5556\pm0.2656.$$
<p>Uit \(x=\pm\sqrt u\) volgt dan</p>
$$x\approx\pm\sqrt{0.8212}\approx\pm0.9062,\qquad x\approx\pm\sqrt{0.2899}\approx\pm0.5385.$$
<figure class="fig-plot">${ui.plot({ x: [-1, 1], y: [-0.15, 0.15], xlabel: 'x', height: 250, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'De veelterm P₅ met haar vijf nulpunten', series: [
  { pts: linspace(-1, 1, 401).map(x => [x, x ** 5 - 10 / 9 * x ** 3 + 5 / 21 * x]), color: 'var(--accent)', width: 2.8, label: 'P₅(x)' },
  { pts: legendreZeros(5).map(x => [x, 0]), color: 'var(--hot)', marker: true, noLine: true, r: 5, label: 'nulpunten' }] })}</figure>
<p>De nulpunten liggen dichter bij elkaar naar de randen toe. De randen zelf zijn geen nulpunten: \(P_5(\pm1)=\pm\tfrac8{63}\).</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, waar vallen de nulpunten?</h2>
<p>Kies een gewicht en een graad \(n\). Je ziet het gewicht, de veelterm \(\varphi_n\) met haar nulpunten en de coëfficiënten \(\alpha_k\) en \(\beta_k\). Bij welk gewicht op \([-1,1]\) zijn de \(\alpha_k\) niet nul, en wat doen de nulpunten dan?</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let key = 'leg', n = 5;
      const quads = {};
      const draw = () => {
        const q = quads[key] || (quads[key] = makeQuad(key)), W = WEIGHTS[key], st = stieltjes(q, 10);
        const J = LA.zeros(n, n);
        for (let k = 0; k < n; k++) { J[k][k] = st.alpha[k + 1]; if (k + 1 < n) J[k][k + 1] = J[k + 1][k] = Math.sqrt(st.beta[k + 2]); }
        const z = LA.eigSym(J).slice().sort((u, v) => u - v);
        const xs = linspace(q.a, q.b, 301), ys = xs.map(x => evalOrtho(st, n, x)[n]), M = Math.max(...ys.map(Math.abs));
        /* gewicht, afgekapt op 4 (Chebyshev is onbegrensd in de randpunten) */
        const wx = x => W.cheb ? Math.min(4, 1 / Math.sqrt(Math.max(1e-9, 1 - x * x))) : W.w(x);
        const nul = v => Math.abs(v) < 5e-10 ? 0 : v;
        const alpha = st.alpha.slice(1, n + 1).map(nul);
        let tbl = '<div class="scroll-x"><table class="data" aria-label="recursiecoëfficiënten"><tr><th>k</th>';
        for (let k = 1; k <= n; k++) tbl += `<th>${k}</th>`;
        tbl += '</tr><tr><td>αₖ</td>' + alpha.map(v => `<td>${nl(v, 4)}</td>`).join('') + '</tr><tr><td>βₖ</td>' + st.beta.slice(1, n + 1).map((v, i) => `<td>${i === 0 ? '–' : nl(v, 4)}</td>`).join('') + '</tr></table></div>';
        out.innerHTML = ui.plot({ x: [q.a, q.b], y: [0, 4.2], height: 130, aria: 'de gewichtsfunctie',
          series: [{ pts: xs.map(x => [x, wx(x)]), color: 'var(--muted)', width: 2, label: 'gewicht w(x)' }] })
          + ui.plot({ x: [q.a, q.b], y: [-1.1, 1.1], xlabel: 'x', height: 230, aria: 'orthogonale veelterm en haar nulpunten',
          series: [{ pts: xs.map((x, i) => [x, ys[i] / M]), color: 'var(--accent)', width: 2.4, label: `φ${SUB(n)}(x), herschaald` },
            { pts: z.map(x => [x, 0]), color: 'var(--hot)', marker: true, r: 4.5, noLine: true, label: 'nulpunten' }] })
          + tbl;
      };
      ui.select(c, 'gewicht', Object.keys(WEIGHTS).map(k => ({ v: k, t: WEIGHTS[k].s })), v => { key = v; draw(); }, 'leg');
      ui.slider(c, { label: 'graad n', min: 1, max: 9, step: 1, value: 5, fmt: v => String(v) }, v => { n = v; draw(); });
      draw();
    }
    ui.quiz(root, { q: 'Hoeveel nieuwe scalaire producten kost φₖ met de drietermsrecursie?',
      opts: ['Eén', 'Twee (voor αₖ en βₖ), plus de norm', 'k, één per vorige veelterm'], correct: 1,
      why: 'Je hebt αₖ en βₖ uit (4.11) nodig, en de norm (φₖ₋₁, φₖ₋₁). Dat is een vast aantal per stap, dus O(n) in totaal. Gram-Schmidt heeft er k nodig, dus O(n²) in totaal.' });
  },
});
