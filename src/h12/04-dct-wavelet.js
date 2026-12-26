/* =====================================================================
   Hoofdstuk 12 · stap 4: Fourier- en wavelet-benaderingen (§12.4)
   ===================================================================== */
/* DCT-matrix: (C)_{k,i} = c_k cos((i+½)kπ/n), orthogonaal */
const dctMat = n => Array.from({ length: n }, (_, k) => Array.from({ length: n }, (_, i) => (k ? Math.sqrt(2 / n) : 1 / Math.sqrt(n)) * Math.cos((i + 0.5) * k * Math.PI / n)));
const matMul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, v, l) => s + v * Y[l][j], 0)));
const tr = X => X[0].map((_, j) => X.map(r => r[j]));
/* hou de K grootste (in absolute waarde), zet de rest op nul */
function keepLargest(M, K) {
  const v = M.flat().map(Math.abs).sort((a, b) => b - a), t = v[Math.min(K, v.length) - 1];
  let kept = 0;
  return M.map(r => r.map(x => (Math.abs(x) >= t && kept++ < K ? x : 0)));
}
/* gemiddelde over blokken van b×b, terug opgeblazen tot volle grootte */
const blockAvg = (A, b) => A.map((r, i) => r.map((_, j) => { const i0 = i - i % b, j0 = j - j % b; let s = 0; for (let p = 0; p < b; p++) for (let q = 0; q < b; q++) s += A[i0 + p][j0 + q]; return s / (b * b); }));
/* de 64 basisbeelden van de 8×8-DCT, met een witte rand ertussen */
function dctBasisImg() {
  const C = dctMat(8), N = 8 * 9 + 1, M = Array.from({ length: N }, () => new Array(N).fill(255));
  for (let k = 0; k < 8; k++) for (let l = 0; l < 8; l++) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) M[1 + 9 * k + i][1 + 9 * l + j] = 128 + 127 * C[k][i] * C[l][j] / (k && l ? 0.25 : k || l ? 0.1768 : 0.25);
  return imgTag(M, '64 basisbeelden van de 8×8-DCT', 240);
}

lessons.push({
  id: 'h12-dct', title: 'Fourier en wavelets',
  lead: 'Schrijf een beeld als een som van vaste patronen. Bij een gewoon beeld tellen maar enkele patronen echt mee, dus je bewaart enkel die. Zo werken JPEG en JPEG 2000.',
  build(root) {
    const D = h12Image();
    const T = (x, y, t, kl, an = 'middle', fs = 14) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:${fs}px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
    const tegels = L => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:14px 12px">${L.map(([M, t, o]) => `<div style="text-align:center;font-size:14px;line-height:1.45">${imgTag(M, t, 185)}<b style="display:block;margin-top:6px">${t}</b>${o}</div>`).join('')}</div>`;

    /* de vier golven voor n = 4, met de coëfficiënten van (1,2,3,4) */
    const golven = () => `<svg viewBox="0 0 540 136" style="width:100%;max-width:580px;display:block;margin:0 auto" role="img" aria-label="vier golven met hun coëfficiënten 5, −2.23, 0 en −0.16">${['5', '−2.23', '0', '−0.16'].map((b, k) => {
      const x0 = 20 + 134 * k, W = 98, y = u => (56 - 26 * Math.cos(k * Math.PI * u)).toFixed(1), kl = k < 2 ? 'var(--accent)' : 'var(--muted)';
      return `<line x1="${x0}" x2="${x0 + W}" y1="56" y2="56" style="stroke:var(--line);stroke-width:1.2"/><polyline points="${linspace(0, 1, 61).map(u => `${(x0 + W * u).toFixed(1)},${y(u)}`).join(' ')}" style="fill:none;stroke:${kl};stroke-width:2.2"/>`
        + [0, 1, 2, 3].map(i => `<circle cx="${x0 + W * (i + 0.5) / 4}" cy="${y((i + 0.5) / 4)}" r="4" style="fill:${kl}"/>`).join('') + T(x0 + W / 2, 16, 'golf ' + k, 'var(--muted)', 'middle', 13) + T(x0 + W / 2, 118, b, kl, 'middle', 18);
    }).join('')}</svg>`;

    /* SVD en DCT met evenveel getallen */
    const vergelijk = () => {
      const k = 5, K = 193 * k, C = dctMat(96), Bk = matMul(matMul(C, D.A), tr(C)), R = matMul(matMul(tr(C), keepLargest(Bk, K)), C), Z = lowRank(D.S, k);
      const fout = M => `fout ${nl(100 * fro(M.map((r, i) => r.map((v, j) => v - D.A[i][j]))) / D.nA, 1)}%`;
      return tegels([[D.A, 'origineel', '9216 getallen'], [clamp255(Z), 'SVD, rang 5', fout(Z)], [clamp255(R), 'DCT', fout(R)]]);
    };

    /* de Haar-functie en twee kopieën */
    const moeder = () => `<svg viewBox="0 0 540 108" style="width:100%;max-width:580px;display:block;margin:0 auto" role="img" aria-label="de Haar-functie, een smallere kopie en een verschoven kopie">${[['mother wavelet', 0, 1], ['geschaald', 0, 0.5], ['geschaald en verschoven', 0.5, 0.5]].map(([t, a, w], i) => {
      const x0 = 20 + 184 * i, W = 132, X = u => x0 + 12 + (W - 24) * u;
      return `<path d="M${x0},46H${X(a)}V18H${X(a + w / 2)}V74H${X(a + w)}V46H${x0 + W}" style="fill:none;stroke:var(--accent);stroke-width:2.4"/>` + T(x0 + W / 2, 100, t, 'var(--muted)', 'middle', 13);
    }).join('')}</svg>`;

    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>Bij de SVD haal je de patronen uit het beeld zelf. Hier liggen de patronen <b>vooraf vast</b>. Je bewaart enkel hoeveel je van elk patroon nodig hebt. Die getallen heten <b>coëfficiënten</b>.</p>
<p>Bij een gewoon beeld zijn de meeste coëfficiënten bijna nul. Zet die op nul en je houdt een <b>ijle</b> voorstelling over.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th>methode</th><th>patronen</th><th>gebruikt in</th></tr></thead><tbody>
<tr><td>discrete cosinustransformatie (DCT)</td><td>golven</td><td>JPEG</td></tr>
<tr><td>wavelets</td><td>blokjes van verschillende grootte</td><td>JPEG 2000</td></tr></tbody></table></div>
<h2>De DCT op een rij getallen</h2>
<p>Neem vier getallen, bijvoorbeeld een rij pixels: \(a=(1,2,3,4)^T\). Schrijf ze als een som van vier golven. Onder elke golf staat haar coëfficiënt:</p><figure class="fig-plot">${golven()}</figure>
<p>Golf 0 is vlak, golf 1 is de traagste, golf 3 de snelste. <b>De eerste twee doen bijna al het werk</b>, want \(a\) verandert geleidelijk. De min bij golf 1 draait haar om, zodat ze stijgt.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> De vector \(a=(1,2,3,4)^T\). Rij \(k\) van \(C_4\) bevat de vier punten op golf \(k\), geschaald tot lengte 1.</p>
<h4>1. Bereken de coëfficiënten</h4>
$$b=C_4a\approx\begin{bmatrix}0.50&0.50&0.50&0.50\\0.65&0.27&-0.27&-0.65\\0.50&-0.50&-0.50&0.50\\0.27&-0.65&0.65&-0.27\end{bmatrix}\begin{bmatrix}1\\2\\3\\4\end{bmatrix}\approx\begin{bmatrix}5\\-2.23\\0\\-0.16\end{bmatrix}$$
<h4>2. Bewaar enkel de twee grootste en reken terug</h4>
$$\tilde a=C_4^T\begin{bmatrix}5\\-2.23\\0\\0\end{bmatrix}\approx\begin{bmatrix}1.04\\1.90\\3.10\\3.96\end{bmatrix}$$
<p><b>Besluit.</b> Met twee getallen in plaats van vier krijg je \((1,2,3,4)\) bijna terug. De fout \(\|a-\tilde a\|_2\approx0.16\) is precies de weggelaten coëfficiënt.</p></div><div class="prose">
<p>In het algemeen, voor \(n\) getallen \(a_0,\dots,a_{n-1}\) (tel vanaf nul):</p>
$$(C_n)_{ki}=c_k\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}n\Bigr),\qquad c_k=\begin{cases}\sqrt{1/n},&k=0\\\sqrt{2/n},&\text{anders}\end{cases}$$
<p>Hier is \(k\) het nummer van de golf en \(i\) de plaats. De factor \(c_k\) geeft elke rij lengte 1. De rijen staan ook loodrecht op elkaar, dus \(C_n\) is orthogonaal. Daarom reken je terug met \(C_n^T\), en verandert de lengte van een fout niet.</p>
<h2>De DCT op een beeld</h2>
<p>Een beeld is een matrix \(A\in\mathbb R^{m\times n}\). Doe de DCT op elke kolom én op elke rij: \(B=C_mAC_n^T\). Voor een blokje van \(2\times2\):</p>
$$B=\underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{C_2}\underbrace{\begin{bmatrix}8&4\\6&2\end{bmatrix}}_{A}\underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{C_2^T}=\begin{bmatrix}10&4\\2&0\end{bmatrix}$$
<p>Terugrekenen doe je met \(A=C_m^TBC_n\). Schrijf je dat uit, dan staat er een som van patronen, elk met zijn coëfficiënt \(B_{kl}\):</p>
$$\begin{aligned}A_{ij}&=\sum_{k=0}^{m-1}\sum_{l=0}^{n-1}c_kd_lB_{kl}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le i\le m-1,\ 0\le j\le n-1\end{aligned} \tag{12.11}$$
<p>Hier is \(c_k\) de factor van daarnet met \(m\) in plaats van \(n\), en \(d_l\) dezelfde factor met \(n\). De coëfficiënten zijn</p>
$$\begin{aligned}B_{kl}&=c_kd_l\sum_{i=0}^{m-1}\sum_{j=0}^{n-1}A_{ij}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr).\end{aligned}$$
<p>Bij \(8\times8\) pixels zijn er 64 patronen. Linksboven staat het effen patroon. Zijn coëfficiënt \(B_{00}\) heet de <b>DC-component</b>. Naar rechts en naar onder worden de patronen fijner:</p><figure class="fig-plot">${dctBasisImg()}</figure>
<h3>Beter dan lage rang</h3>
<p>Bewaar enkel de grootste coëfficiënten, zet de rest op nul en reken terug. Hier krijgen de SVD en de DCT elk 965 getallen (de plaatsen van de coëfficiënten niet meegeteld):</p><figure class="fig-plot">${vergelijk()}</figure>
<p><b>Voor beelden is de DCT duidelijk efficiënter dan lage rang.</b> De cursus doet hetzelfde met de vissersboot uit Voorbeeld 12.1 en houdt \(64\times64=4096\) coëfficiënten over.</p>
<h3>In de praktijk</h3>
<ul><li>Zijn \(m\) en \(n\) machten van twee, dan reken je de DCT en haar inverse uit met een algoritme gebaseerd op de Fast Fourier Transform (FFT).</li>
<li>De oorspronkelijke <b>JPEG</b>-standaard verdeelt het beeld in blokken van \(8\times8\) pixels en past de DCT toe op elk blok.</li></ul>
<h2>Wavelets</h2>
<p>Een <b>wavelettransformatie</b> splitst een beeld op volgens resolutie: eerst het grove beeld, dan steeds fijnere details.</p>
<p>Alle patronen zijn kopieën van één functie, de <b>mother wavelet</b>. Die is enkel op een eindig stuk verschillend van nul. De eenvoudigste is die van <b>Haar</b>:</p><figure class="fig-plot">${moeder()}</figure>
<h3>Eén stap op een blokje</h3>
<p>Vervang vier pixels door hun <b>gemiddelde</b> en drie <b>verschillen</b>:</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een blok van \(2\times2\) pixels.</p>
$$\begin{bmatrix}8&4\\6&2\end{bmatrix}$$
<h4>1. Bereken de vier getallen</h4>
$$\begin{aligned}\text{gemiddelde}&=\tfrac14\,(8+4+6+2)=5\\\text{links min rechts}&=\tfrac14\bigl((8+6)-(4+2)\bigr)=2\\\text{boven min onder}&=\tfrac14\bigl((8+4)-(6+2)\bigr)=1\\\text{de twee diagonalen}&=\tfrac14\bigl((8+2)-(4+6)\bigr)=0\end{aligned}$$
<h4>2. Reken terug</h4>
$$5\begin{bmatrix}1&1\\1&1\end{bmatrix}+2\begin{bmatrix}1&-1\\1&-1\end{bmatrix}+1\begin{bmatrix}1&1\\-1&-1\end{bmatrix}+0\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}8&4\\6&2\end{bmatrix}$$
<p><b>Besluit.</b> Er gaat niets verloren. Zijn de pixels in een blok bijna gelijk, dan zijn de verschillen bijna nul.</p></div><div class="prose">
<h3>Herhalen op een beeld</h3>
<p>Neem een vierkant beeld van \(m\times m\) pixels, met \(m\) een macht van twee.</p>
<ol><li>Doe de stap op elk blok van \(2\times2\). De gemiddelden vormen een kleiner beeld van \(\tfrac m2\times\tfrac m2\). De andere \(3m^2/4\) getallen zijn verschillen.</li>
<li>Doe hetzelfde met het kleinere beeld.</li>
<li>Herhaal, eventueel tot er één gemiddelde overblijft.</li></ol></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een beeld van \(4\times4\) pixels, verdeeld in vier blokken.</p>
$$A=\left[\begin{array}{cc|cc}9&7&4&4\\8&8&5&3\\\hline6&6&2&2\\6&6&1&3\end{array}\right]$$
<h4>1. Eerste stap</h4>
<p>Zet de vier gemiddelden linksboven, en de verschillen errond (links min rechts, boven min onder, diagonalen):</p>
$$\left[\begin{array}{cc|cc}\mathbf8&\mathbf4&0.5&0.5\\\mathbf6&\mathbf2&0&-0.5\\\hline0&0&0.5&-0.5\\0&0&0&0.5\end{array}\right]$$
<h4>2. Tweede stap, enkel op de gemiddelden</h4>
<p>Linksboven staat het blok uit het vorige voorbeeld. Het wordt \(5\), \(2\), \(1\) en \(0\):</p>
$$\left[\begin{array}{cc|cc}\mathbf5&2&0.5&0.5\\1&0&0&-0.5\\\hline0&0&0.5&-0.5\\0&0&0&0.5\end{array}\right]$$
<h4>3. Laat de kleine verschillen weg</h4>
<p>Zet elke \(\pm0.5\) op nul en reken terug:</p>
$$\tilde A=\begin{bmatrix}8&8&4&4\\8&8&4&4\\6&6&2&2\\6&6&2&2\end{bmatrix}$$
<p><b>Besluit.</b> Drie getallen (5, 2 en 1) in plaats van 16 geven al een goed beeld. Geen enkele pixel zit er meer dan 1 naast.</p></div><div class="prose">
<h3>Wat zie je na elke stap?</h3>
<p>Bewaar enkel de gemiddelden, dan zakt de resolutie per stap met een factor 2 in elke richting:</p><figure class="fig-plot">${tegels([[D.A, 'origineel', '96 × 96'], ...[1, 2, 3].map(s => [blockAvg(D.A, 2 ** s), s === 1 ? '1 stap' : s + ' stappen', `${96 / 2 ** s} × ${96 / 2 ** s}`])])}</figure>
<p>Dat is handig om een beeld door te sturen. Stuur eerst het grove beeld. Met elke reeks verschillen verdubbelt de ontvanger de resolutie, tot het origineel er staat.</p>
<p>In de cursus wordt de vissersboot van \(512\times512\) na drie stappen een beeld van \(64\times64\). De <b>JPEG 2000</b>-standaard gebruikt de Daubechies-wavelets.</p></div>`);
    ui.quiz(root, { q: 'Waarom is de fout van een ijle DCT-benadering gelijk aan de norm van de weggelaten coëfficiënten?',
      opts: ['Omdat de DCT-basis orthonormaal is', 'Omdat de DCT lineair is', 'Omdat de coëfficiënten positief zijn', 'Omdat B₀₀ het gemiddelde is'], correct: 0,
      why: 'B = C A Cᵀ met C orthogonaal bewaart de Frobeniusnorm. De fout in A is dus even groot als de fout in B, en dat is de norm van wat je op nul zet. Daarom bewaar je best de grootste coëfficiënten.' });
  },
});
