/* =====================================================================
   Hoofdstuk 12 · stap 4: Fourier- en wavelet-benaderingen (§12.4)
   ===================================================================== */
/* DCT-matrix: (C)_{k,i} = c_k cos((i+½)kπ/n), orthogonaal */
const dctMat = n => Array.from({ length: n }, (_, k) => Array.from({ length: n }, (_, i) => (k ? Math.sqrt(2 / n) : 1 / Math.sqrt(n)) * Math.cos((i + 0.5) * k * Math.PI / n)));
const matMul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, v, l) => s + v * Y[l][j], 0)));
const tr = X => X[0].map((_, j) => X.map(r => r[j]));
/* orthonormale Haar-transformatie in 2D, `lev` niveaus */
function haar2(A, lev) {
  const M = A.map(r => r.slice()); let s = M.length;
  for (let L = 0; L < lev; L++, s /= 2) {
    const h = s / 2, T = M.slice(0, s).map(r => r.slice(0, s));
    for (let i = 0; i < s; i++) for (let j = 0; j < h; j++) { const a = T[i][2 * j], b = T[i][2 * j + 1]; M[i][j] = (a + b) / Math.SQRT2; M[i][h + j] = (a - b) / Math.SQRT2; }
    for (let j = 0; j < s; j++) { const col = M.slice(0, s).map(r => r[j]); for (let i = 0; i < h; i++) { M[i][j] = (col[2 * i] + col[2 * i + 1]) / Math.SQRT2; M[h + i][j] = (col[2 * i] - col[2 * i + 1]) / Math.SQRT2; } }
  }
  return M;
}
function ihaar2(W, lev) {
  const M = W.map(r => r.slice()), n = M.length;
  for (let L = lev - 1; L >= 0; L--) {
    const s = n / 2 ** L, h = s / 2;
    for (let j = 0; j < s; j++) { const col = M.slice(0, s).map(r => r[j]); for (let i = 0; i < h; i++) { M[2 * i][j] = (col[i] + col[h + i]) / Math.SQRT2; M[2 * i + 1][j] = (col[i] - col[h + i]) / Math.SQRT2; } }
    for (let i = 0; i < s; i++) { const row = M[i].slice(0, s); for (let j = 0; j < h; j++) { M[i][2 * j] = (row[j] + row[h + j]) / Math.SQRT2; M[i][2 * j + 1] = (row[j] - row[h + j]) / Math.SQRT2; } }
  }
  return M;
}
/* hou de K grootste (in absolute waarde), zet de rest op nul */
function keepLargest(M, K) {
  const v = M.flat().map(Math.abs).sort((a, b) => b - a), t = v[Math.min(K, v.length) - 1];
  let kept = 0;
  return M.map(r => r.map(x => (Math.abs(x) >= t && kept++ < K ? x : 0)));
}
/* gemiddelde over blokken van b×b, terug opgeblazen tot volle grootte */
const blockAvg = (A, b) => A.map((r, i) => r.map((_, j) => { const i0 = i - i % b, j0 = j - j % b; let s = 0; for (let p = 0; p < b; p++) for (let q = 0; q < b; q++) s += A[i0 + p][j0 + q]; return s / (b * b); }));
let H12F = null;
function h12Freq() {
  if (H12F) return H12F;
  const I = h12Image(), C = dctMat(96), Bd = matMul(matMul(C, I.A), tr(C)), Hw = haar2(I.A, 5);
  H12F = { I, C, Bd, Hw };
  return H12F;
}
/* de 64 basisbeelden van de 8×8-DCT, met een witte rand ertussen */
function dctBasisImg() {
  const C = dctMat(8), N = 8 * 9 + 1, M = Array.from({ length: N }, () => new Array(N).fill(255));
  for (let k = 0; k < 8; k++) for (let l = 0; l < 8; l++) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) M[1 + 9 * k + i][1 + 9 * l + j] = 128 + 127 * C[k][i] * C[l][j] / (k || l ? 0.25 : 0.125);
  return imgTag(M, '64 basisbeelden van de 8×8-DCT', 220);
}


lessons.push({
  id: 'h12-dct', title: 'Fourier en wavelets',
  lead: 'Kan een andere basis een beeld ijl maken? Ja. Na een discrete cosinustransformatie of een wavelettransformatie zijn de meeste coëfficiënten klein. Wie enkel de grootste bewaart, comprimeert vaak beter dan met lage rang. Dat is het idee achter JPEG en JPEG 2000.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Bij een lage-rangbenadering haal je de patronen uit de data zelf. Hier kies je de patronen vooraf. Bij de discrete cosinustransformatie (DCT) zijn het vaste golven. Bij wavelets zijn het vaste blokjes op verschillende schalen. Elk beeld schrijf je als een gewogen som van die patronen. De gewichten heten coëfficiënten.</p>
<p>Daarbij gaat niets verloren. Er zijn evenveel patronen als pixels, en ze vormen een orthonormale basis. Uit de coëfficiënten reken je het beeld exact terug.</p>
<p>De winst zit ergens anders. Bij een gewoon beeld zijn bijna alle coëfficiënten heel klein. Dat noemen we <b>ijl</b>. Enkele grote coëfficiënten dragen bijna alle informatie. Zet je de kleine op nul en reken je terug, dan lijkt het resultaat sterk op het origineel.</p>
<p>Waarom zijn de meeste klein? Een foto verandert meestal geleidelijk van pixel tot pixel. Zo'n traag veranderend signaal lijkt sterk op een som van enkele trage golven. Snelle golven heb je vooral nodig bij scherpe randen.</p>
<p>Omdat de basis orthonormaal is, ken je de fout meteen. Ze is gelijk aan de norm van de coëfficiënten die je weggooit. Daarom bewaar je de grootste.</p>

<h2>Eerst in één dimensie</h2>
<p>Neem een signaal \(a\in\mathbb R^n\), bijvoorbeeld één rij pixels. Nummer de elementen vanaf nul, dus \(a=(a_0,\dots,a_{n-1})\). De DCT-matrix \(C_n\) heeft in rij \(k\) een bemonsterde cosinus.</p>
$$(C_n)_{ki}=c_k\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}n\Bigr),\qquad c_0=\tfrac1{\sqrt n},\quad c_k=\sqrt{\tfrac2n}\ \ (k\ge1).$$
<p>Rij \(k\) maakt \(k\) halve golven over het signaal. Rij 0 is constant. De factoren \(c_k\) zorgen dat de rijen orthonormaal zijn, dus \(C_n^TC_n=I\). De coëfficiënten en het signaal volgen uit elkaar met</p>
$$b=C_na,\qquad a=C_n^Tb.$$
<p>Het signaal is dus een som van de rijen van \(C_n\), gewogen met de \(b_k\). Coëfficiënt \(b_0\) hoort bij de constante golf en meet het gemiddelde niveau. Hoe groter \(k\), hoe sneller de golf schommelt.</p>
<p>Een ijle benadering \(\tilde a\) bewaart enkel de grootste \(b_k\) en zet de rest op nul. Omdat \(C_n\) orthogonaal is, bewaart ze lengtes. De fout is dus</p>
$$\|a-\tilde a\|_2^2=\sum_{k\ \text{weggelaten}}b_k^2.$$

<h2>Een rekenvoorbeeld met twee waarden</h2>
<p>Neem \(a=(3,1)\), dus \(n=2\). Met \(c_0=1/\sqrt2\), \(c_1=\sqrt{2/2}=1\) en \(\cos(\pi/4)=-\cos(3\pi/4)=1/\sqrt2\) vind je de twee basisvectoren \(u_0=(1,1)^T/\sqrt2\) en \(u_1=(1,-1)^T/\sqrt2\). De coëfficiënten zijn \(b_0=a^Tu_0=4/\sqrt2=2\sqrt2\) en \(b_1=a^Tu_1=2/\sqrt2=\sqrt2\). Terugrekenen geeft \(b_0u_0+b_1u_1=(2,2)+(1,-1)=(3,1)\).</p>
<p>Zet nu \(b_1=0\). Dan blijft \((2,2)\) over, het gemiddelde. De fout is \(\|(1,-1)\|_2=\sqrt2=|b_1|\). Van de energie \(\|a\|^2=10\) zit 8 in \(b_0\).</p>

<h2>Een rekenvoorbeeld met vier waarden</h2>
<p>Neem de helling \(a=(1,2,3,4)\), dus \(n=4\). Met \(c_0=\tfrac12\), \(c_k=1/\sqrt2\), \(\cos(\pi/8)\approx0.9239\) en \(\cos(3\pi/8)\approx0.3827\) is</p>
$$C_4\approx\begin{bmatrix}0.5&0.5&0.5&0.5\\0.653&0.271&-0.271&-0.653\\0.5&-0.5&-0.5&0.5\\0.271&-0.653&0.653&-0.271\end{bmatrix}.$$
<p>In de berekening gebruiken we vier decimalen, 0.6533 en 0.2706. De coëfficiënten zijn</p>
$$\begin{aligned}b_0&=0.5\,(1+2+3+4)=5,\\b_1&=0.6533\,(1-4)+0.2706\,(2-3)\approx-2.2304,\\b_2&=0.5\,(1-2-3+4)=0,\\b_3&=0.2706\,(1-4)-0.6533\,(2-3)\approx-0.1585.\end{aligned}$$
<p>Controle. \(\|b\|_2^2=25+4.9747+0+0.0251=30\), en ook \(\|a\|_2^2=1+4+9+16=30\). Hou nu enkel \(b_0\) en \(b_1\) en reken terug met \(\tilde a=C_4^T\tilde b\).</p>
$$\tilde a\approx(1.043,\ 1.896,\ 3.104,\ 3.957).$$
<p>De fout is \(\|a-\tilde a\|_2=|b_3|\approx0.1585\), precies de weggelaten coëfficiënt. Met de helft van de getallen behoud je \(29.975/30\approx99.9\%\) van de energie. Een traag veranderend signaal heeft vooral lage frequenties nodig.</p>

<h2>Demo, bewaar de grootste coëfficiënten</h2>
<p>Een signaal van 16 waarden en zijn 16 DCT-coëfficiënten. Kies een signaal en het aantal bewaarde coëfficiënten \(K\). Bovenaan zie je het signaal (oranje) en de reconstructie (blauw). Onderaan zie je alle coëfficiënten. Blauw is bewaard, grijs is op nul gezet.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const C16 = dctMat(16), rC = rng(5), noise = Array.from({ length: 16 }, () => 0.5 * gauss(rC));
      const sig = {
        glad: i => { const t = (i + 0.5) / 16; return 4 + 3 * Math.exp(-(((t - 0.35) / 0.2) ** 2)) + 1.5 * t; },
        helling: i => i + 1,
        sprong: i => (i < 7 ? 2 : 7),
        ruis: i => sig.glad(i) + noise[i],
      };
      let kind = 'glad', K = 4;
      const draw = () => {
        const a = [...Array(16).keys()].map(sig[kind]), b = C16.map(r => dotv(r, a));
        const keep = new Set(b.map((v, k) => k).sort((p, q) => Math.abs(b[q]) - Math.abs(b[p])).slice(0, K));
        const bt = b.map((v, k) => (keep.has(k) ? v : 0)), at = a.map((_, i) => C16.reduce((q, r, k) => q + r[i] * bt[k], 0));
        const err = Math.hypot(...a.map((v, i) => v - at[i])), en = b.reduce((q, v) => q + v * v, 0);
        const lo = Math.floor(Math.min(...a, ...at) - 1), hi = Math.ceil(Math.max(...a, ...at) + 1);
        const W = 680, H = 210, ml = 40, mr = 10, mt = 22, mb = 42, bm = Math.max(...b.slice(1).map(Math.abs), 1e-9) * 1.15;
        const X = k => ml + (k + 0.5) / 16 * (W - ml - mr), Y = v => mt + (H - mt - mb) * (1 - (v + bm) / (2 * bm)), bw = (W - ml - mr) / 16 * 0.62;
        let bars = `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="DCT-coëfficiënten"><line class="axis" x1="${ml}" x2="${W - mr}" y1="${Y(0)}" y2="${Y(0)}"/>`;
        b.forEach((v, k) => {
          const vc = Math.max(-bm, Math.min(bm, v)), y0 = Y(Math.max(vc, 0)), h = Math.abs(Y(vc) - Y(0));
          bars += `<rect x="${(X(k) - bw / 2).toFixed(1)}" y="${y0.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 0.8).toFixed(1)}" style="fill:${keep.has(k) ? 'var(--accent)' : 'var(--line)'}"/><text x="${X(k).toFixed(1)}" y="${H - 24}" text-anchor="middle">${k}</text>`;
          if (vc !== v) bars += `<text x="${(X(k) + bw / 2 + 3).toFixed(1)}" y="${(v > 0 ? mt + 10 : H - mb - 2).toFixed(1)}" style="font-size:12px;fill:var(--muted)">${nl(v, 1)} (afgekapt)</text>`;
        });
        bars += `<text x="${ml + (W - ml - mr) / 2}" y="${H - 4}" text-anchor="middle">k, het aantal halve golven</text></svg>`;
        out.innerHTML = ui.plot({ x: [-0.5, 15.5], y: [lo, hi], xlabel: 'i', height: 230, xticks: [0, 3, 6, 9, 12, 15],
          series: [{ pts: a.map((v, i) => [i, v]), color: 'var(--warm)', marker: true, noLine: true, r: 4.5, label: 'signaal a' }, { pts: at.map((v, i) => [i, v]), color: 'var(--accent)', marker: true, r: 3, label: `reconstructie met ${K} coëfficiënten` }] })
          + `<p class="caption" style="margin:6px 0 0">DCT-coëfficiënten bₖ (blauw is bewaard)</p>${bars}`
          + `<div class="readout"><span class="chip"><b>bewaard</b>${K} van 16</span><span class="chip"><b>fout ‖a − ã‖₂</b>${nl(err, 4)}</span><span class="chip ${err * err / en < 1e-3 ? 'good' : ''}"><b>behouden energie</b>${nl(100 * (1 - err * err / en), 2)}%</span></div>`;
      };
      ui.select(c, 'signaal', [{ v: 'glad', t: 'glad' }, { v: 'helling', t: 'helling 1, 2, …, 16' }, { v: 'sprong', t: 'sprong' }, { v: 'ruis', t: 'glad met ruis' }], v => { kind = v; draw(); }, kind);
      ui.slider(c, { label: 'bewaar K', min: 1, max: 16, step: 1, value: K, fmt: v => v }, v => { K = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>Bij het gladde signaal en de helling geven vier coëfficiënten al meer dan 99,9% van de energie. Bij de sprong blijven veel coëfficiënten groot. Met weinig coëfficiënten zie je dan golfjes rond de sprong. Ruis verspreidt zich over alle coëfficiënten. Door enkel de grootste te bewaren, gooi je een deel van de ruis weg.</p>

<h2>In twee dimensies, beelden</h2>
<p>Neem opnieuw een discrete functie op een rooster, voorgesteld door \(A\in\mathbb R^{m\times n}\), zoals een beeld. Pas de 1D-DCT toe op elke kolom én op elke rij. In formules ontbindt de tweedimensionale DCT \(A\) zo in periodieke basisfuncties.</p>
$$\begin{aligned}A_{ij}&=\sum_{k=0}^{m-1}\sum_{l=0}^{n-1}c_kd_lB_{kl}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le i\le m-1,\ 0\le j\le n-1.\end{aligned} \tag{12.11}$$
<p>Hier is \(c_0=1/\sqrt m\), \(c_k=\sqrt{2/m}\) voor \(k\ge1\), en analoog \(d_0=1/\sqrt n\), \(d_l=\sqrt{2/n}\). De coëfficiënten volgen uit</p>
$$\begin{aligned}B_{kl}&=c_kd_l\sum_{i=0}^{m-1}\sum_{j=0}^{n-1}A_{ij}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr).\end{aligned}$$
<p>In matrixvorm is dat \(B=C_mAC_n^T\) en \(A=C_m^TBC_n\). Het element \(B_{00}\) hoort bij de constante basisfunctie. De indices \(k\) en \(l\) tellen hoeveel halve golven een basisbeeld verticaal en horizontaal maakt. Dicht bij \((0,0)\) staan trage patronen. Verder weg staan snelle patronen en fijne details. De figuur toont de 64 basisbeelden voor een blok van \(8\times8\) pixels.</p></div>`);
    add(root, `<figure class="fig-plot">${dctBasisImg()}<figcaption>De 64 basisbeelden van de 8×8-DCT. Linksboven het constante beeld (k = l = 0). Naar rechts stijgt l, naar onder stijgt k.</figcaption></figure>`);
    add(root, tex`<div class="prose"><p>De overgang van \(A\) naar \(B\) brengt vaak ijlheid aan het licht. De meeste \(B_{kl}\) zijn heel klein tegenover de grootste. De cursus neemt het beeld van \(512\times512\) pixels uit Voorbeeld 12.1. Ze houdt enkel de \(64\times64=4096\) grootste coëfficiënten, zet de rest op nul, en rekent terug met (12.11). Het resultaat is duidelijk beter dan een lage-rangbenadering met evenveel getallen. Een rang-\(k\)-benadering kan enkel strepen combineren. De DCT kan elke trage golf in elke richting gebruiken.</p>
<p>Zijn \(m\) en \(n\) machten van twee, dan rekent een algoritme gebaseerd op de Fast Fourier Transform (FFT) de DCT en haar inverse snel uit. De oorspronkelijke <b>JPEG</b>-standaard past de DCT toe op blokken van \(8\times8\) pixels.</p>

<h2>Wavelets</h2>
<p>Een <b>wavelettransformatie</b> ontbindt een beeld volgens resolutie. Alle basisfuncties zijn geschaalde en verschoven kopieën van één functie die enkel op een eindig interval verschilt van nul. Die functie heet de <b>mother wavelet</b>. De eenvoudigste is de <b>Haar</b>-wavelet. Neem \(m=n\) een macht van twee.</p>
<p>In een eerste stap neem je het gemiddelde van de grijswaarden over elk blok van \(2\times2\) pixels. Die \(\tfrac m2\times\tfrac m2\) gemiddelden vormen samen een beeld op halve resolutie. Per blok bewaar je daarnaast drie verschillen, horizontaal, verticaal en diagonaal. Met die \(3m^2/4\) detailcoëfficiënten krijg je het origineel exact terug.</p>
<p>In een tweede stap doe je hetzelfde op het beeld van gemiddelden. Dat geeft een beeld van \(\tfrac m4\times\tfrac m4\) pixels en nieuwe details. Zo ga je verder tot over alle pixels uitgemiddeld is. Elke stap terug verdubbelt de resolutie.</p>
<p>Dat is handig bij het doorsturen van een beeld. Stuur eerst de gemiddelden. De ontvanger ziet meteen een grof beeld. Elke volgende reeks details maakt het scherper. De cursus toont het beeld van Voorbeeld 12.1 na drie stappen. De <b>JPEG 2000</b>-standaard gebruikt de Daubechies-wavelets.</p>

<h2>Een Haar-stap op één blok</h2>
<p>Neem het blok met rijen \((8,4)\) en \((6,2)\). We delen telkens door 4.</p>
$$\begin{aligned}\text{gemiddelde}&=(8+4+6+2)/4=5,\\\text{horizontaal}&=\bigl((8+6)-(4+2)\bigr)/4=2,\\\text{verticaal}&=\bigl((8+4)-(6+2)\bigr)/4=1,\\\text{diagonaal}&=\bigl((8+2)-(4+6)\bigr)/4=0.\end{aligned}$$
<p>Het horizontale detail is links min rechts. Het verticale is boven min onder. Het diagonale vergelijkt de twee diagonalen. Terugrekenen gaat met plus- en mintekens. Linksboven is \(5+2+1+0=8\), rechtsboven \(5-2+1-0=4\), linksonder \(5+2-1-0=6\) en rechtsonder \(5-2-1+0=2\).</p>
<p>Met enkel het gemiddelde krijg je een constant blok met waarde 5. De drie details herstellen het origineel. Een detail dat nul is, kost niets.</p>

<h2>Twee Haar-stappen op een beeld van 4×4 pixels</h2>
<p>Neem het beeld met rijen \((9,7,4,4)\), \((8,8,5,3)\), \((6,6,2,2)\) en \((6,6,1,3)\). De eerste stap werkt op vier blokken van \(2\times2\).</p>
<ul><li>Linksboven, \((9,7;8,8)\). Gemiddelde 8, details 0.5, 0 en 0.5.</li>
<li>Rechtsboven, \((4,4;5,3)\). Gemiddelde 4, details 0.5, 0 en −0.5.</li>
<li>Linksonder, \((6,6;6,6)\). Gemiddelde 6, alle details 0.</li>
<li>Rechtsonder, \((2,2;1,3)\). Gemiddelde 2, details −0.5, 0 en 0.5.</li></ul>
<p>De gemiddelden vormen het beeld op halve resolutie, met rijen \((8,4)\) en \((6,2)\). Dat is precies het blok van daarnet. De tweede stap geeft dus gemiddelde 5 en details 2, 1 en 0.</p>
<p>Je hebt nog altijd 16 getallen. Eén gemiddelde, drie details van stap 2 en twaalf details van stap 1. Negen ervan zijn nul. De zes andere details van stap 1 zijn allemaal \(\pm0.5\), dus klein.</p>
<p>Zet de twaalf details van stap 1 op nul. Elk blok van \(2\times2\) wordt dan constant, met rijen \((8,8,4,4)\), \((8,8,4,4)\), \((6,6,2,2)\) en \((6,6,2,2)\). Elk weggelaten detail \(\pm0.5\) verandert vier pixels met 0.5. Het draagt dus \(4\cdot0.25=1\) bij tot de kwadratensom van de fout. Zes zulke details geven \(\|A-\tilde A\|_F=\sqrt6\approx2.449\). Met \(\|A\|_F^2=486\) is de relatieve fout \(\sqrt6/\sqrt{486}=1/9\approx11\%\).</p>

<h2>Demo, Haar stap voor stap</h2>
<p>Een klein beeld van \(8\times8\) grijswaarden. Kies het aantal stappen \(L\). In de middelste tabel staan linksboven de gemiddelden (blauw). Daarrond staan de details, horizontaal rechtsboven, verticaal linksonder en diagonaal rechtsonder. Met de drempel \(\tau\) zet je details met \(|d|\le\tau\) op nul. Rechts zie je wat je daarmee terugrekent.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const IMG8 = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => 2 + (i >= 2 && i <= 5 && j >= 1 && j <= 4 ? 6 : 0) + (j >= 6 ? 2 : 0) + (i === 6 && j === 2 ? 1 : 0) + (i === 1 && j === 6 ? -1 : 0)));
      const step = (M, s) => {
        const h = s / 2, T = M.map(r => r.slice());
        for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
          const a = M[2 * i][2 * j], b = M[2 * i][2 * j + 1], cc = M[2 * i + 1][2 * j], d = M[2 * i + 1][2 * j + 1];
          T[i][j] = (a + b + cc + d) / 4; T[i][h + j] = (a + cc - b - d) / 4; T[h + i][j] = (a + b - cc - d) / 4; T[h + i][h + j] = (a + d - b - cc) / 4;
        }
        return T;
      };
      const back = (T, s) => {
        const h = s / 2, M = T.map(r => r.slice());
        for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
          const m = T[i][j], Hd = T[i][h + j], Vd = T[h + i][j], D = T[h + i][h + j];
          M[2 * i][2 * j] = m + Hd + Vd + D; M[2 * i][2 * j + 1] = m - Hd + Vd - D; M[2 * i + 1][2 * j] = m + Hd - Vd - D; M[2 * i + 1][2 * j + 1] = m - Hd - Vd + D;
        }
        return M;
      };
      const f2 = v => { const z = Math.abs(v) < 1e-12 ? 0 : v; return Number.isInteger(z) ? String(z) : String(+z.toFixed(3)); };
      const grid = (M, title, cls) => `<div style="min-width:0"><div class="caption" style="margin-bottom:4px;text-align:center">${title}</div><table aria-label="${title}" style="border-collapse:collapse;margin:0 auto">${M.map((r, i) => `<tr>${r.map((v, j) => `<td style="width:34px;height:28px;padding:0;text-align:center;border:1px solid var(--line);font:12px var(--font-mono);${cls(i, j, v)}">${f2(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;
      const grey = v => { const g = Math.round(255 - 22 * Math.max(0, Math.min(10, v))); return `background:rgb(${g},${g},${g});color:${g < 140 ? '#fff' : '#111'}`; };
      let L = 1, tau = 0;
      const draw = () => {
        let W = IMG8.map(r => r.slice());
        for (let l = 0; l < L; l++) W = step(W, 8 >> l);
        const sm = 8 >> L, Wt = W.map((r, i) => r.map((v, j) => ((i < sm && j < sm) || Math.abs(v) > tau ? v : 0)));
        let R = Wt.map(r => r.slice());
        for (let l = L - 1; l >= 0; l--) R = back(R, 8 >> l);
        const flat = W.flat(), flatT = Wt.flat();
        const nz = flatT.filter(v => Math.abs(v) > 1e-12).length, dropped = flat.filter((v, q) => Math.abs(v) > 1e-12 && Math.abs(flatT[q]) < 1e-12).length;
        const err = fro(R.map((r, i) => r.map((v, j) => v - IMG8[i][j]))) / fro(IMG8);
        const coef = (i, j, v) => (i < sm && j < sm ? 'background:var(--accent-soft);font-weight:600' : Math.abs(v) < 1e-12 ? 'color:var(--muted)' : Math.abs(v) <= tau ? 'color:var(--muted);text-decoration:line-through' : 'background:var(--warm-soft);font-weight:600');
        out.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:14px;align-items:start">${grid(IMG8, 'origineel', grey)}${grid(W, L ? `coëfficiënten na ${L} ${L === 1 ? 'stap' : 'stappen'}` : 'geen stap', L ? coef : grey)}${grid(R, 'teruggerekend', grey)}</div>`
          + `<p class="caption" style="margin:8px 0;text-align:center">blauw zijn gemiddelden (${sm}×${sm}), oranje zijn bewaarde details, doorstreept zijn details onder de drempel</p>`
          + `<div class="readout"><span class="chip"><b>getallen verschillend van nul</b>${nz} van 64</span><span class="chip ${dropped ? 'warn' : ''}"><b>weggelaten details</b>${dropped}</span><span class="chip ${err < 1e-12 ? 'good' : ''}"><b>relatieve fout</b>${nl(err, 4)}</span></div>`;
      };
      ui.slider(c, { label: 'stappen L', min: 0, max: 3, step: 1, value: L, fmt: v => v }, v => { L = v; draw(); });
      ui.slider(c, { label: 'drempel τ', min: 0, max: 3, step: 0.25, value: tau, fmt: v => nl(v, 2) }, v => { tau = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>Zonder drempel is de reconstructie exact. De transformatie verliest niets, ze herschikt enkel de informatie. Toch zijn na de stappen veel coëfficiënten nul. Binnen een blok zijn de pixels vaak gelijk, en dan zijn alle details nul. Enkel waar een rand door een blok loopt, verschijnt een detail. De twee losse pixels in rij 1 en rij 6 geven kleine details. Die verdwijnen als eerste als je de drempel verhoogt.</p>

<h2>Demo, resolutie per stap</h2>
<p>Hetzelfde idee op een beeld van \(96\times96\) pixels. Na \(L\) stappen bewaar je enkel de gemiddelden. Links het beeld dat je daaruit krijgt. Rechts de volledige matrix van coëfficiënten. Linksboven staan de gemiddelden, daarrond de details per stap, versterkt weergegeven. Grijs betekent nul.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      let L = 3;
      const draw = () => {
        const F = h12Freq(), A = F.I.A, b = 2 ** L, Ab = blockAvg(A, b), W = haar2(A, L), s = 96 / b;
        const show = W.map((r, i) => r.map((v, j) => (i < s && j < s ? v / b : 128 + 1.2 * v)));
        out.innerHTML = `<div class="split"><div>${imgTag(Ab, 'beeld op lagere resolutie', 220)}<p class="caption" style="text-align:center">${L ? `${s}×${s} gemiddelden, blokken van ${b}×${b}` : 'origineel'}</p></div><div>${imgTag(clamp255(show), 'Haar-coëfficiënten', 220)}<p class="caption" style="text-align:center">coëfficiënten na ${L} ${L === 1 ? 'stap' : 'stappen'}</p></div></div>`
          + `<div class="readout"><span class="chip"><b>gemiddelden</b>${s * s} van ${96 * 96}</span><span class="chip"><b>relatieve fout</b>${nl(fro(Ab.map((r, i) => r.map((v, j) => v - A[i][j]))) / F.I.nA, 4)}</span></div>`;
      };
      ui.slider(c, { label: 'stappen L', min: 0, max: 5, step: 1, value: L, fmt: v => v }, v => { L = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>Bij drie stappen, zoals in de cursus, blijft van elk blok van \(8\times8\) pixels enkel het gemiddelde over. Dat zijn 144 getallen in plaats van 9216, en het beeld is nog herkenbaar. In de rechterfiguur zijn de details bijna overal grijs. Enkel langs randen, zoals de horizon en het bootje, zijn ze groot.</p>

<h2>Demo, drie methodes met evenveel getallen</h2>
<p>Een benadering van rang \(k\) kost \(k(2n+1)\) getallen. Bewaar evenveel DCT-coëfficiënten of Haar-coëfficiënten, telkens de grootste, en reken terug. Zo vergelijk je de drie methodes eerlijk. Rechts zie je hoe groot de DCT-coëfficiënten zijn. Donker is groot.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      let k = 4;
      const draw = () => {
        const F = h12Freq(), n = 96, K = k * (2 * n + 1), A = F.I.A, nA = F.I.nA;
        const Ad = clamp255(matMul(matMul(tr(F.C), keepLargest(F.Bd, K)), F.C)), Ah = clamp255(ihaar2(keepLargest(F.Hw, K), 5)), As = clamp255(lowRank(F.I.S, k));
        const er = X => fro(X.map((r, i) => r.map((v, j) => v - A[i][j]))) / nA;
        const ed = er(Ad), eh = er(Ah), es = er(As), best = Math.min(ed, eh, es);
        const mag = F.Bd.map(r => r.map(v => 255 * Math.max(0, Math.min(1, 1 - (Math.log10(1 + Math.abs(v)) - 0.9) / 3.2))));
        out.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;align-items:start">${[[Ad, `DCT, ${K} coëfficiënten`], [Ah, `Haar, ${K} coëfficiënten`], [As, `SVD, rang ${k}`], [mag, 'grootte van de DCT-coëfficiënten']].map(([M, t]) => `<div>${imgTag(M, t, 170)}<p class="caption" style="text-align:center">${t}</p></div>`).join('')}</div>`
          + `<div class="readout"><span class="chip"><b>bewaard</b>${K} van ${n * n} getallen</span><span class="chip ${ed === best ? 'good' : ''}"><b>fout DCT</b>${nl(ed, 4)}</span><span class="chip ${eh === best ? 'good' : ''}"><b>fout Haar</b>${nl(eh, 4)}</span><span class="chip ${es === best ? 'good' : ''}"><b>fout SVD</b>${nl(es, 4)}</span></div>`;
      };
      ui.slider(c, { label: 'rang k', min: 1, max: 20, step: 1, value: k, fmt: v => `${v} (${v * 193} getallen)` }, v => { k = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>De fouten zijn relatief, in de Frobeniusnorm. De kaart van de DCT-coëfficiënten is linksboven donker. De trage golven zijn groot, de rest is klein. Daarom wint de DCT bij weinig opslag van de SVD. Haar doet het goed bij scherpe randen, maar geeft zichtbare blokjes. Eén kanttekening. Bij DCT en Haar moet je ook bijhouden welke coëfficiënten je bewaart. JPEG lost dat op met vaste blokken van \(8\times8\) en een vaste volgorde.</p></div>`);
    ui.quiz(root, { q: 'Waarom is de fout van een ijle DCT-benadering gelijk aan de norm van de weggelaten coëfficiënten?',
      opts: ['Omdat de DCT-basis orthonormaal is', 'Omdat de DCT lineair is', 'Omdat de coëfficiënten positief zijn', 'Omdat B₀₀ het gemiddelde is'], correct: 0,
      why: 'B = C A Cᵀ met C orthogonaal bewaart de Frobeniusnorm. De fout in A is dus even groot als de fout in B, en dat is de norm van wat je op nul zet. Daarom is het bewaren van de K grootste de beste keuze van K coëfficiënten in die basis.' });
  },
});
