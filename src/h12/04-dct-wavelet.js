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
  lead: 'Een andere basis maakt een beeld ijl: na een discrete cosinustransformatie of een wavelettransformatie zijn de meeste coëfficiënten klein. Wie enkel de grootste bewaart, comprimeert beter dan met een lage-rangbenadering. Dat is het idee achter JPEG en JPEG 2000.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Bij een lage-rangbenadering haal je de patronen uit de data zelf. Hier kies je de patronen vooraf. Het zijn vaste golfjes (bij de DCT) of vaste blokjes (bij wavelets). Elk beeld schrijf je als een gewogen som van die vaste patronen. De gewichten heten coëfficiënten.</p>
<p>Daarbij gaat niets verloren. Er zijn evenveel patronen als pixels, en ze vormen een orthonormale basis. Uit de coëfficiënten reken je het beeld dus exact terug.</p>
<p>De winst zit ergens anders. Bij een gewoon beeld zijn bijna alle coëfficiënten heel klein. Dat noemen we ijl. Enkele grote coëfficiënten dragen bijna alle informatie. Zet je de kleine op nul en reken je terug, dan lijkt het resultaat sterk op het origineel. Je hoeft enkel de grote coëfficiënten te bewaren.</p>
<p>Waarom zijn de meeste klein? Een foto verandert meestal geleidelijk van pixel tot pixel. Zo'n traag veranderend signaal lijkt sterk op een som van enkele trage golven. Snelle golven heb je vooral nodig bij scherpe randen.</p>
<p>Omdat de basis orthonormaal is, ken je de fout meteen. De fout in de Frobeniusnorm is gelijk aan de norm van de coëfficiënten die je weggooit. Daarom bewaar je de grootste.</p>
<h2>Eerst in één dimensie</h2>
<p>Neem een signaal \(a\in\mathbb R^n\), bijvoorbeeld één rij pixels. De DCT-matrix \(C_n\) heeft als rij \(k\) een bemonsterde cosinus met \(k\) halve golven:</p>
$$(C_n)_{ki}=c_k\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}n\Bigr),\qquad c_0=\tfrac1{\sqrt n},\ c_k=\sqrt{\tfrac2n}\ (k\ge1).$$
<p>De rijen zijn orthonormaal, dus \(C_n^TC_n=I\). De coëfficiënten en het signaal vind je uit elkaar met</p>
$$b=C_na,\qquad a=C_n^Tb.$$
<p>Het signaal is dus een som van de rijen van \(C_n\), gewogen met de coëfficiënten \(b_k\). Coëfficiënt \(b_0\) hoort bij de constante golf: hij meet het gemiddelde niveau. Hoe groter \(k\), hoe sneller de golf schommelt. Een ijle benadering \(\tilde a\) bewaart enkel de grootste \(b_k\). Omdat \(C_n\) orthogonaal is, geldt</p>
$$\|a-\tilde a\|_2^2=\sum_{k\ \text{weggelaten}}b_k^2.$$</div>`);
    const dC = ui.demo(root, 'DCT in 1D', 'Bewaar enkel de grootste coëfficiënten',
      tex`Een signaal van 16 waarden, zijn 16 DCT-coëfficiënten \(b=C_{16}a\), en de reconstructie \(\tilde a=C_{16}^T\tilde b\) waarin enkel de \(K\) grootste \(|b_k|\) bewaard zijn.`);
    openDemo(dC);
    add(dC, tex`<p>Kies een signaal en verlaag het aantal bewaarde coëfficiënten K. Bovenaan zie je het signaal (oranje) en de reconstructie (blauw). Onderaan zie je alle coëfficiënten: blauw is bewaard, grijs is op nul gezet. Vergelijk het gladde signaal met de sprong. Een glad signaal heeft maar een paar grote coëfficiënten, een sprong heeft er veel nodig.</p>`);
    const cC = add(dC, '<div class="controls"></div>'), oC = add(dC, '<div></div>');
    const C16 = dctMat(16), rC = rng(5), noise = Array.from({ length: 16 }, () => 0.5 * gauss(rC));
    const sigC = {
      glad: i => { const t = (i + 0.5) / 16; return 4 + 3 * Math.exp(-(((t - 0.35) / 0.2) ** 2)) + 1.5 * t; },
      helling: i => i + 1,
      sprong: i => (i < 7 ? 2 : 7),
      ruis: i => sigC.glad(i) + noise[i],
    };
    let kindC = 'glad', KC = 4;
    const drawC = () => {
      const a = [...Array(16).keys()].map(sigC[kindC]), b = C16.map(r => dotv(r, a));
      const order = b.map((v, k) => k).sort((p, q) => Math.abs(b[q]) - Math.abs(b[p])), keep = new Set(order.slice(0, KC));
      const bt = b.map((v, k) => (keep.has(k) ? v : 0)), at = a.map((_, i) => C16.reduce((q, r, k) => q + r[i] * bt[k], 0));
      const err = Math.hypot(...a.map((v, i) => v - at[i])), errB = Math.hypot(...b.filter((_, k) => !keep.has(k))), en = b.reduce((q, v) => q + v * v, 0);
      const lo = Math.floor(Math.min(...a, ...at) - 1), hi = Math.ceil(Math.max(...a, ...at) + 1);
      const W = 680, H = 210, ml = 40, mr = 10, mt = 22, mb = 42, bm = Math.max(...b.slice(1).map(Math.abs), 1e-9) * 1.15, X = k => ml + (k + 0.5) / 16 * (W - ml - mr), Y = v => mt + (H - mt - mb) * (1 - (v + bm) / (2 * bm)), bw = (W - ml - mr) / 16 * 0.62;
      let bars = `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="DCT-coëfficiënten"><line class="axis" x1="${ml}" x2="${W - mr}" y1="${Y(0)}" y2="${Y(0)}"/>`;
      b.forEach((v, k) => {
        const vc = Math.max(-bm, Math.min(bm, v)), y0 = Y(Math.max(vc, 0)), h = Math.abs(Y(vc) - Y(0)), kept = keep.has(k);
        bars += `<rect x="${(X(k) - bw / 2).toFixed(1)}" y="${y0.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 0.8).toFixed(1)}" style="fill:${kept ? 'var(--accent)' : 'var(--line)'}"/><text x="${X(k).toFixed(1)}" y="${H - 24}" text-anchor="middle">${k}</text>`;
        if (vc !== v) bars += `<text x="${(X(k) + bw / 2 + 3).toFixed(1)}" y="${(v > 0 ? mt + 10 : H - mb - 2).toFixed(1)}" style="font-size:12px;fill:var(--muted)">${nl(v, 1)} (afgekapt)</text>`;
      });
      bars += `<text x="${ml + (W - ml - mr) / 2}" y="${H - 4}" text-anchor="middle">k (aantal halve golven)</text></svg>`;
      oC.innerHTML = ui.plot({ x: [-0.5, 15.5], y: [lo, hi], xlabel: 'i', height: 230, xticks: [0, 3, 6, 9, 12, 15],
        series: [{ pts: a.map((v, i) => [i, v]), color: 'var(--warm)', marker: true, noLine: true, r: 4.5, label: 'signaal a' }, { pts: at.map((v, i) => [i, v]), color: 'var(--accent)', marker: true, r: 3, label: `reconstructie met ${KC} coëfficiënten` }] })
        + `<p class="caption" style="margin:4px 0 2px">DCT-coëfficiënten b_k (blauw = bewaard)</p>${bars}`
        + `<div class="readout"><span class="chip"><b>bewaard</b>${KC} van 16</span><span class="chip"><b>‖a − ã‖₂</b>${nl(err, 4)}</span><span class="chip"><b>√(som weggelaten b_k²)</b>${nl(errB, 4)}</span><span class="chip ${err / Math.sqrt(en) < 0.02 ? 'good' : ''}"><b>behouden energie</b>${nl(100 * (1 - (errB * errB) / en), 2)}%</span></div>`;
    };
    ui.select(cC, 'signaal', [{ v: 'glad', t: 'glad' }, { v: 'helling', t: 'helling 1, 2, …, 16' }, { v: 'sprong', t: 'sprong' }, { v: 'ruis', t: 'glad met ruis' }], v => { kindC = v; drawC(); }, kindC);
    ui.slider(cC, { label: 'bewaar K', min: 1, max: 16, step: 1, value: KC, fmt: v => v }, v => { KC = v; drawC(); });
    drawC();
    ui.info(dC, 'De twee foutgetallen zijn altijd gelijk: dat is de orthogonaliteit van C₁₆. Bij het gladde signaal en de helling geven enkele coëfficiënten al meer dan 99% van de energie. Bij de sprong blijven veel coëfficiënten groot, en bij weinig coëfficiënten zie je golfjes rond de sprong. Ruis verspreidt zich over alle coëfficiënten: door enkel de grootste te bewaren gooi je een deel van de ruis weg.');
    add(root, B('voorbeeld', ': DCT op twee samples', tex`<p><b>Gegeven.</b> Het signaal \(a=(3,1)\), de 1D-versie van (12.11) met \(n=2\).</p>
<h4>Basis</h4>
<p>\(\cos(\pi/4)=1/\sqrt2\) en \(\cos(3\pi/4)=-1/\sqrt2\), met \(d_1=\sqrt{2/2}=1\): \(u_0=(1,1)^T/\sqrt2\) (DC) en \(u_1=(1,-1)^T/\sqrt2\).</p>
<h4>Coëfficiënten</h4>
<p>\(\hat a_0=a^Tu_0=4/\sqrt2=2\sqrt2\) en \(\hat a_1=a^Tu_1=2/\sqrt2=\sqrt2\). Reconstructie: \(\hat a_0u_0+\hat a_1u_1=(2,2)+(1,-1)=a\).</p>
<h4>IJle benadering</h4>
<p>Zet \(\hat a_1=0\): je krijgt \((2,2)^T\), met fout \(\|(1,-1)^T\|_2=\sqrt2=|\hat a_1|\) (de basis is orthonormaal).</p>
<p><b>Besluit.</b> Lage frequenties dragen meestal het gros van de energie: hier \(8\) van de \(10\).</p>`));

    add(root, B('voorbeeld', ': DCT van een helling met vier waarden', tex`<p><b>Gegeven.</b> Het signaal \(a=(1,2,3,4)\), met \(n=4\).</p>
<h4>1. De DCT-matrix</h4>
<p>Met \(c_0=\tfrac12\), \(c_k=\sqrt{2/4}=1/\sqrt2\), \(\cos(\pi/8)\approx0.9239\) en \(\cos(3\pi/8)\approx0.3827\) wordt</p>
$$C_4\approx\begin{bmatrix}0.5&0.5&0.5&0.5\\0.653&0.271&-0.271&-0.653\\0.5&-0.5&-0.5&0.5\\0.271&-0.653&0.653&-0.271\end{bmatrix}.$$
<p>(In de berekening hieronder gebruiken we vier decimalen: 0.6533 en 0.2706.)</p>
<h4>2. De coëfficiënten</h4>
<p>\(b_0=0.5(1+2+3+4)=5\).</p>
<p>\(b_1=0.6533(1-4)+0.2706(2-3)\) \(\approx-2.2304\).</p>
<p>\(b_2=0.5(1-2-3+4)=0\).</p>
<p>\(b_3=0.2706(1-4)-0.6533(2-3)\) \(\approx-0.1585\).</p>
<p>Controle: \(\|b\|_2^2=25+4.9747+0+0.0251\) \(=30\), en ook \(\|a\|_2^2=1+4+9+16=30\).</p>
<h4>3. Twee coëfficiënten bewaren</h4>
<p>Hou \(b_0\) en \(b_1\), zet \(b_2=b_3=0\) en reken terug met \(\tilde a=C_4^T\tilde b\):</p>
$$\tilde a\approx(1.043,\ 1.896,\ 3.104,\ 3.957).$$
<p>De fout is \(\|a-\tilde a\|_2=|b_3|\approx0.1585\), precies de weggelaten coëfficiënt.</p>
<p><b>Besluit.</b> Met de helft van de getallen behoud je \(29.975/30\approx99.9\%\) van de energie. Een traag veranderend signaal heeft vooral lage frequenties nodig.</p>`));
    add(root, tex`<div class="prose"><h2>In twee dimensies: beelden</h2><p>Neem opnieuw een discrete functie op een rooster, voorgesteld door \(A\in\mathbb R^{m\times n}\), zoals een beeld. In plaats van een lage-rangbenadering zoeken we nu een basis waarin \(A\) weinig grote coëfficiënten heeft. Daarvoor pas je de 1D-DCT toe op elke kolom én op elke rij.</p>
<p>De tweedimensionale DCT ontbindt \(A\) in periodieke basisfuncties (indices starten hier bij nul):</p>
$$\begin{aligned}A_{ij}&=\sum_{k=0}^{m-1}\sum_{l=0}^{n-1}c_kd_lB_{kl}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le i\le m-1,\ 0\le j\le n-1,\end{aligned} \tag{12.11}$$
<p>met \(c_0=1/\sqrt m\), \(c_k=\sqrt{2/m}\) (\(k\ge1\)) en analoog \(d_0=1/\sqrt n\), \(d_l=\sqrt{2/n}\). De coëfficiënten volgen uit</p>
$$\begin{aligned}B_{kl}&=c_kd_l\sum_{i=0}^{m-1}\sum_{j=0}^{n-1}A_{ij}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le k\le m-1,\ 0\le l\le n-1.\end{aligned}$$
<p>In matrixvorm: met de orthogonale matrix \(C_m\), \((C_m)_{ki}=c_k\cos((i+\tfrac12)k\pi/m)\), is \(B=C_mAC_n^T\) en \(A=C_m^TBC_n\). \(B_{00}\) hoort bij de constante basisfunctie (de DC-component).</p>
<p>De overgang van \(A\) naar \(B\) brengt vaak <b>ijlheid</b> aan het licht: de meeste \(B_{kl}\) zijn zeer klein tegenover de dominante. De cursus houdt voor het \(512\times512\)-beeld van Voorbeeld 12.1 enkel de \(64\times64=4096\) grootste coëfficiënten en transformeert terug; voor beeldcompressie is de DCT duidelijk efficiënter dan lage rang. Zijn \(m\) en \(n\) machten van twee, dan rekent een FFT-algoritme de DCT en haar inverse snel uit. De oorspronkelijke <b>JPEG</b>-standaard past de DCT toe op blokken van \(8\times8\) pixels.</p></div>`);
    add(root, `<figure style="margin:0.6rem 0">${dctBasisImg()}<p class="caption">De 64 basisbeelden van de 8×8-DCT (JPEG). Linksboven de constante (k = l = 0); naar rechts stijgt l, naar onder k.</p></figure>`);
    add(root, B('zo lees je de coëfficiënten', ': laag en hoog in frequentie', tex`<p>De indices \(k\) en \(l\) tellen hoeveel oscillaties de basisfunctie in de verticale en horizontale richting maakt. Een coëfficiënt dicht bij \((0,0)\) beschrijft dus een langzaam veranderend patroon; verder van linksboven staan snellere veranderingen en fijne details. Bij een glad beeld zijn die snelle componenten vaak klein, waardoor een beperkte set coëfficiënten al een bruikbare reconstructie geeft.</p>
<p>Het is een andere soort eenvoud dan lage rang. SVD bewaart enkele globale patronen over het hele beeld; DCT bewaart enkele frequenties. Daarom kunnen ze bij hetzelfde aantal getallen anders presteren.</p>`));
    add(root, tex`<div class="prose"><h2>Wavelets</h2>
<p>Een <b>wavelettransformatie</b> ontbindt volgens resolutie. Alle basisfuncties zijn geschaalde en/of verschoven kopieën van één functie die enkel op een eindig interval niet nul is, de <b>mother wavelet</b>. De eenvoudigste is de <b>Haar</b>-wavelet. Neem \(m=n\), een macht van twee.</p>
<ul><li><b>Stap 1.</b> Middel de grijswaarden uit over blokken van \(2\times2\) pixels: \(\tfrac m2\times\tfrac m2\) coëfficiënten geven een beeld op halve resolutie. De andere \(3m^2/4\) coëfficiënten zijn verschillen (horizontaal, verticaal, diagonaal) waarmee je het origineel exact terugkrijgt.</li>
<li><b>Stap 2.</b> Doe hetzelfde op het \(\tfrac m2\times\tfrac m2\)-blok van gemiddelden: resolutie \(\tfrac m4\times\tfrac m4\).</li>
<li>Herhaal tot over alle pixels uitgemiddeld is. Eén reconstructiestap verdubbelt de resolutie.</li></ul>
<p>Stuur je eerst enkel de gemiddelden door, dan ziet de ontvanger meteen een grof beeld, dat met elke reeks details scherper wordt. De cursus toont het beeld van Voorbeeld 12.1 na drie stappen (Figuur 12.8). <b>JPEG 2000</b> gebruikt de Daubechies-wavelets.</p></div>`);
    add(root, B('voorbeeld', ': één Haar-stap op een 2×2-blok', tex`<p><b>Gegeven.</b> Het blok met rijen \((8,4)\) en \((6,2)\).</p>
<h4>Coëfficiënten</h4>
<p>Gemiddelde \((8+4+6+2)/4=5\).</p>
<p>Horizontaal detail (links min rechts): \(((8+6)-(4+2))/4=2\).</p>
<p>Verticaal detail (boven min onder): \(((8+4)-(6+2))/4=1\).</p>
<p>Diagonaal detail: \(((8+2)-(4+6))/4=0\).</p>
<h4>Reconstructie</h4>
<p>Linksboven \(5+2+1+0=8\), rechtsboven \(5-2+1-0=4\), linksonder \(5+2-1-0=6\), rechtsonder \(5-2-1+0=2\).</p>
<p><b>Besluit.</b> Met enkel het gemiddelde krijg je een constant blok 5; de drie details herstellen het origineel exact. Kleine details weglaten is compressie; een detail 0 kost niets.</p>`));

    add(root, B('voorbeeld', ': twee Haar-stappen op een 4×4-beeld', tex`<p><b>Gegeven.</b> Het beeld \(A\) met rijen \((9,7,4,4)\), \((8,8,5,3)\), \((6,6,2,2)\) en \((6,6,1,3)\).</p>
<h4>1. Eerste stap: vier blokken van 2×2</h4>
<p>Pas de regels van het vorige voorbeeld toe op elk blok apart.</p>
<p>Linksboven \((9,7;8,8)\): gemiddelde 8, horizontaal \(((9+8)-(7+8))/4=0.5\), verticaal \(((9+7)-(8+8))/4=0\), diagonaal \(((9+8)-(7+8))/4=0.5\).</p>
<p>Rechtsboven \((4,4;5,3)\): gemiddelde 4, details \(0.5\), \(0\) en \(-0.5\).</p>
<p>Linksonder \((6,6;6,6)\): gemiddelde 6, alle details 0.</p>
<p>Rechtsonder \((2,2;1,3)\): gemiddelde 2, details \(-0.5\), \(0\) en \(0.5\).</p>
<p>De gemiddelden vormen een beeld op halve resolutie, met rijen \((8,4)\) en \((6,2)\).</p>
<h4>2. Tweede stap: het 2×2-beeld van gemiddelden</h4>
<p>Dat is precies het blok uit het vorige voorbeeld: gemiddelde 5, details 2, 1 en 0.</p>
<h4>3. Tel de coëfficiënten</h4>
<p>Je hebt nog altijd 16 getallen: 1 gemiddelde, 3 details van stap 2 en 12 details van stap 1. Daarvan zijn er 9 gelijk aan nul. De 6 details van stap 1 die niet nul zijn, zijn allemaal \(\pm0.5\): klein.</p>
<h4>4. Kleine details weglaten</h4>
<p>Zet de 12 details van stap 1 op nul. Dan wordt elk 2×2-blok constant: rijen \((8,8,4,4)\), \((8,8,4,4)\), \((6,6,2,2)\), \((6,6,2,2)\). Elk weggelaten detail \(\pm0.5\) verandert 4 pixels met 0.5, dus draagt \(4\cdot0.25=1\) bij tot de kwadratensom van de fout. Zes zulke details geven</p>
$$\|A-\tilde A\|_F=\sqrt6\approx2.449,$$
<p>en omdat \(\|A\|_F^2=486\) is de relatieve fout</p>
$$\frac{\|A-\tilde A\|_F}{\|A\|_F}=\frac{\sqrt6}{\sqrt{486}}=\frac19\approx11\%.$$
<p><b>Besluit.</b> Met 4 van de 16 getallen krijg je het beeld op halve resolutie. De weggelaten details zijn klein, dus de fout ook. Grote details zitten enkel waar het beeld sterk verandert.</p>`));
    const dD = ui.demo(root, 'Haar stap voor stap', 'Gemiddelden en details van een 8×8-beeld',
      tex`Een klein beeld van 8×8 grijswaarden. Na \(L\) Haar-stappen staan linksboven de gemiddelden en daarrond de details (horizontaal rechtsboven, verticaal linksonder, diagonaal rechtsonder). Details met \(|d|\le\tau\) worden op nul gezet; daarna reken je terug.`);
    openDemo(dD);
    add(dD, tex`<p>Verhoog eerst het aantal stappen L en kijk hoe de gemiddelden linksboven samenkrimpen. De meeste details zijn nul, want binnen een blok zijn de pixels vaak gelijk. Enkel waar een rand door een blok loopt, verschijnt een detail. Verhoog daarna de drempel τ. Kleine details verdwijnen en de reconstructie wordt iets blokkeriger.</p>`);
    const cD = add(dD, '<div class="controls"></div>'), oD = add(dD, '<div></div>');
    const IMG8 = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => 2 + (i >= 2 && i <= 5 && j >= 1 && j <= 4 ? 6 : 0) + (j >= 6 ? 2 : 0) + (i === 6 && j === 2 ? 1 : 0) + (i === 1 && j === 6 ? -1 : 0)));
    /* één Haar-stap (gemiddelde en details gedeeld door 4) op het s×s-blok linksboven */
    const haarAvg = (M, s) => {
      const h = s / 2, T = M.map(r => r.slice());
      for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
        const a = M[2 * i][2 * j], b = M[2 * i][2 * j + 1], c = M[2 * i + 1][2 * j], d = M[2 * i + 1][2 * j + 1];
        T[i][j] = (a + b + c + d) / 4; T[i][h + j] = (a + c - b - d) / 4; T[h + i][j] = (a + b - c - d) / 4; T[h + i][h + j] = (a + d - b - c) / 4;
      }
      return T;
    };
    const ihaarAvg = (T, s) => {
      const h = s / 2, M = T.map(r => r.slice());
      for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
        const m = T[i][j], H = T[i][h + j], V = T[h + i][j], D = T[h + i][h + j];
        M[2 * i][2 * j] = m + H + V + D; M[2 * i][2 * j + 1] = m - H + V - D; M[2 * i + 1][2 * j] = m + H - V - D; M[2 * i + 1][2 * j + 1] = m - H - V + D;
      }
      return M;
    };
    const f2 = v => { const z = Math.abs(v) < 1e-12 ? 0 : v; return Number.isInteger(z) ? String(z) : String(+z.toFixed(3)); };
    const grid8 = (M, title, cls) => `<div style="min-width:0"><div class="caption" style="margin-bottom:4px">${title}</div><table aria-label="${title}" style="border-collapse:collapse;margin:0 auto">${M.map((r, i) => `<tr>${r.map((v, j) => { const c = cls(i, j, v); return `<td style="width:34px;height:28px;padding:0;text-align:center;border:1px solid var(--line);font:12px var(--font-mono);${c}">${c.includes('line-through') ? f2(v) : f2(v)}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
    const grey = v => { const g = Math.round(255 - 22 * Math.max(0, Math.min(10, v))); return `background:rgb(${g},${g},${g});color:${g < 140 ? '#fff' : '#111'}`; };
    let LD = 1, tauD = 0;
    const drawD = () => {
      let W = IMG8.map(r => r.slice());
      for (let l = 0; l < LD; l++) W = haarAvg(W, 8 >> l);
      const sMean = 8 >> LD, Wt = W.map((r, i) => r.map((v, j) => (i < sMean && j < sMean) || Math.abs(v) > tauD ? v : 0));
      let R = Wt.map(r => r.slice());
      for (let l = LD - 1; l >= 0; l--) R = ihaarAvg(R, 8 >> l);
      const nz = Wt.flat().filter(v => Math.abs(v) > 1e-12).length, dropped = W.flat().filter((v, q) => Math.abs(v) > 1e-12 && Math.abs(Wt.flat()[q]) < 1e-12).length;
      const err = fro(R.map((r, i) => r.map((v, j) => v - IMG8[i][j]))) / fro(IMG8);
      const coefCls = (i, j, v) => {
        if (i < sMean && j < sMean) return 'background:var(--accent-soft, #dbe8ff);font-weight:600';
        if (Math.abs(v) < 1e-12) return 'color:var(--muted)';
        if (Math.abs(v) <= tauD) return 'color:var(--muted);text-decoration:line-through';
        return 'background:var(--warm-soft);font-weight:600';
      };
      oD.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:14px;align-items:start">${grid8(IMG8, 'origineel A (8×8)', (i, j, v) => grey(v))}${grid8(W, LD ? `coëfficiënten na ${LD} ${LD === 1 ? 'stap' : 'stappen'}` : 'geen transformatie (L = 0)', LD ? coefCls : (i, j, v) => grey(v))}${grid8(R, 'reconstructie Ã', (i, j, v) => grey(v))}</div>`
        + `<p class="caption" style="margin:6px 0">blauw = gemiddelden (${sMean}×${sMean}), oranje = bewaard detail, doorstreept = detail onder de drempel</p>`
        + `<div class="readout"><span class="chip"><b>getallen ≠ 0</b>${nz} van 64</span><span class="chip ${dropped ? 'warn' : ''}"><b>weggelaten details</b>${dropped}</span><span class="chip ${err < 1e-12 ? 'good' : ''}"><b>‖A − Ã‖_F / ‖A‖_F</b>${nl(err, 4)}</span></div>`;
    };
    ui.slider(cD, { label: 'stappen L', min: 0, max: 3, step: 1, value: LD, fmt: v => v }, v => { LD = v; drawD(); });
    ui.slider(cD, { label: 'drempel τ', min: 0, max: 3, step: 0.25, value: tauD, fmt: v => nl(v, 2) }, v => { tauD = v; drawD(); });
    drawD();
    ui.info(dD, 'Zonder drempel is de reconstructie exact: de Haar-transformatie verliest niets, ze herschikt enkel de informatie. Het beeld heeft 64 pixels, maar na drie stappen zijn veel minder coëfficiënten verschillend van nul. Dat is de ijlheid die compressie uitbuit. De twee losse pixels (rij 1 en rij 6) geven kleine details die als eerste verdwijnen als je τ verhoogt.');
    const d = ui.demo(root, 'Compressie', 'DCT, Haar en SVD bij dezelfde opslag',
      tex`Een rang-\(k\) SVD kost \(k(2n+1)\) getallen. Bij evenveel getallen \(K=k(2n+1)\) houden we de \(K\) grootste DCT-coëfficiënten, of de \(K\) grootste Haar-coëfficiënten (vijf niveaus, orthonormaal), en transformeren terug.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let k = 4;
    const draw = () => {
      const F = h12Freq(), n = 96, K = k * (2 * n + 1), A = F.I.A, nA = F.I.nA;
      const Ad = clamp255(matMul(matMul(tr(F.C), keepLargest(F.Bd, K)), F.C));
      const Ah = clamp255(ihaar2(keepLargest(F.Hw, K), 5));
      const As = clamp255(lowRank(F.I.S, k));
      const er = X => fro(X.map((r, i) => r.map((v, j) => v - A[i][j]))) / nA;
      const ed = er(Ad), eh = er(Ah), es = er(As);
      const best = Math.min(ed, eh, es);
      const mag = F.Bd.map(r => r.map(v => 255 * Math.max(0, Math.min(1, 1 - (Math.log10(1 + Math.abs(v)) - 0.9) / 3.2))));
      out.innerHTML = `<div class="split"><div>${imgTag(Ad, 'DCT-benadering', 170)}<p class="caption">DCT, ${K} coëfficiënten</p></div><div>${imgTag(Ah, 'Haar-benadering', 170)}<p class="caption">Haar, ${K} coëfficiënten</p></div><div>${imgTag(As, 'SVD-benadering', 170)}<p class="caption">SVD, rang ${k}</p></div><div>${imgTag(mag, 'grootte van de DCT-coëfficiënten', 170)}<p class="caption">|B_kl| (log, donker = groot)</p></div></div>`
        + `<div class="readout"><span class="chip"><b>bewaard</b>${K} van ${n * n} (${nl(100 * K / (n * n), 1)}%)</span><span class="chip ${ed === best ? 'good' : ''}"><b>DCT: rel. fout F</b>${nl(ed, 4)}</span><span class="chip ${eh === best ? 'good' : ''}"><b>Haar</b>${nl(eh, 4)}</span><span class="chip ${es === best ? 'good' : ''}"><b>SVD</b>${nl(es, 4)}</span></div>`;
    };
    ui.slider(c, { label: 'rang k (K = 193k)', min: 1, max: 20, step: 1, value: k, fmt: v => v }, v => { k = v; draw(); });
    draw();
    ui.info(d, 'De coëfficiëntenkaart is linksboven donker: de lage frequenties zijn groot, de rest is klein. Daarom wint de DCT bij weinig opslag van de SVD, die enkel horizontale en verticale strepen kan combineren. Haar doet het goed bij scherpe randen (het bootje, de horizon) maar geeft blokjes. Eerlijkheidshalve: bij DCT en Haar moet je ook de posities van de bewaarde coëfficiënten opslaan; JPEG lost dat op met vaste 8×8-blokken en een vaste volgorde.');

    const d2 = ui.demo(root, 'Haar-niveaus', 'Een beeld op lagere resolutie',
      tex`Na \(L\) Haar-stappen bewaar je enkel het blok gemiddelden van \(96/2^L\times96/2^L\). Links het beeld dat je daaruit krijgt, rechts de getransformeerde matrix: linksboven de gemiddelden, daarrond de details per niveau (versterkt, grijs = 0).`);
    const c2 = add(d2, '<div class="controls"></div>'), out2 = add(d2, '<div></div>');
    let L = 3;
    const draw2 = () => {
      const F = h12Freq(), A = F.I.A, b = 2 ** L, Ab = blockAvg(A, b), W = haar2(A, L), s = 96 / b;
      const show = W.map((r, i) => r.map((v, j) => (i < s && j < s ? v / b : 128 + 1.2 * v)));
      out2.innerHTML = `<div class="split"><div>${imgTag(Ab, 'benadering op lagere resolutie', 200)}<p class="caption">${s}×${s} gemiddelden${L ? `, blokken van ${b}×${b}` : ' (origineel)'}</p></div><div>${imgTag(clamp255(show), 'Haar-coëfficiënten', 200)}<p class="caption">Haar-coëfficiënten na ${L} ${L === 1 ? 'stap' : 'stappen'}</p></div></div>`
        + `<div class="readout"><span class="chip"><b>coëfficiënten voor dit beeld</b>${s * s} van ${96 * 96}</span><span class="chip"><b>rel. fout F</b>${nl(fro(Ab.map((r, i) => r.map((v, j) => v - A[i][j]))) / F.I.nA, 4)}</span></div>`;
    };
    ui.slider(c2, { label: 'niveaus L', min: 0, max: 5, step: 1, value: L, fmt: v => v }, v => { L = v; draw2(); });
    draw2();
    ui.info(d2, 'Bij L = 3 (zoals Figuur 12.8 van de cursus) blijft van elk blok van 8×8 pixels enkel het gemiddelde over: 144 getallen in plaats van 9216, en het beeld is nog herkenbaar. In de coëfficiëntenkaart zijn de details meestal bijna grijs (klein, enkel ruis); enkel langs randen zijn ze groot. Die ijlheid buit wavelet-compressie uit.');

    ui.quiz(root, { q: 'Waarom kan je bij de DCT de fout van het weglaten van coëfficiënten rechtstreeks aflezen uit de weggelaten coëfficiënten?',
      opts: ['Omdat de DCT-basis orthonormaal is: ‖A − Ã‖_F² = som van de weggelaten B_kl²', 'Omdat de DCT lineair is', 'Omdat de coëfficiënten positief zijn', 'Omdat B_00 het gemiddelde is'], correct: 0,
      why: 'B = C A Cᵀ met C orthogonaal bewaart de Frobenius-norm. Dus is de fout in A even groot als de fout in B, en dat is de norm van wat je op nul zet. Daarom is "de K grootste bewaren" optimaal onder alle keuzes van K coëfficiënten in die basis.' });
  },
  kern: [
    tex`DCT (12.11): \(B=C_mAC_n^T\), \(A=C_m^TBC_n\), \(C\) orthogonaal; \(B_{00}\) is de DC-component.`,
    tex`IJlheid: na de transformatie zijn de meeste coëfficiënten klein; bewaar de grootste en transformeer terug (JPEG: 8×8-blokken).`,
    tex`Haar: per stap gemiddelden over \(2\times2\)-blokken plus drie detailcoëfficiënten; ontbinding naar resolutie (JPEG 2000: Daubechies).`,
    tex`Orthonormale basis: fout in F-norm = norm van de weggelaten coëfficiënten.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken de 1D-DCT-coëfficiënten van \(a=(5,1)\) en de fout als je enkel \(\hat a_0\) bewaart.</p>`,
      a: tex`<p>\(\hat a_0=6/\sqrt2=3\sqrt2\), \(\hat a_1=4/\sqrt2=2\sqrt2\). Enkel \(\hat a_0\): benadering \((3,3)\), fout \(\|(2,-2)\|=2\sqrt2=|\hat a_1|\).</p>` },
    { t: 'reken', q: tex`<p>Bereken de Haar-coëfficiënten (gemiddelde en drie details, gedeeld door 4) van het blok met rijen \((10,6)\) en \((4,0)\).</p>`,
      a: tex`<p>Gemiddelde \(20/4=5\); horizontaal \(((10+4)-(6+0))/4=2\); verticaal \(((10+6)-(4+0))/4=3\); diagonaal \(((10+0)-(6+4))/4=0\). Controle linksboven: \(5+2+3+0=10\).</p>` },
    { t: 'begrip', q: tex`<p>Hoeveel coëfficiënten beschrijven een \(512\times512\)-beeld na drie Haar-stappen op lage resolutie, en hoeveel details zijn er?</p>`,
      a: tex`<p>\(64\times64=4096\) gemiddelden; de overige \(512^2-4096=258048\) coëfficiënten zijn details (ruim drie vierde daarvan, \(196608\), van het fijnste niveau).</p>` },
    { t: 'begrip', q: tex`<p>Waarom comprimeert de DCT een foto doorgaans beter dan een lage-rangbenadering?</p>`,
      a: tex`<p>Een rang-\(k\)-benadering is een som van \(k\) uitwendige producten, dus van "strepenpatronen"; schuine randen en cirkels hebben veel termen nodig. Foto's zijn grotendeels glad, en gladde functies hebben snel dalende cosinuscoëfficiënten: met weinig DCT-coëfficiënten vang je bijna alle energie.</p>` },
    { t: 'examen', q: tex`<p>Leg uit hoe een wavelettransformatie een beeld volgens resolutie ontbindt, en hoe je daarmee een beeld progressief kan doorsturen.</p>`,
      a: tex`<p>Elke Haar-stap middelt over \(2\times2\)-blokken (halve resolutie) en bewaart drie verschilwaarden per blok. Herhaald op de gemiddelden krijg je een piramide van resoluties. Stuur eerst het kleinste blok gemiddelden (een grof beeld), dan per niveau de details: elke reeks verdubbelt de resolutie, en na de laatste is het beeld exact. Kleine details kan je weglaten (compressie).</p>` },
  ],
});
