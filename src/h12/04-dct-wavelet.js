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
    add(root, tex`<div class="prose"><p>Neem opnieuw een discrete functie op een rooster, voorgesteld door \(A\in\mathbb R^{m\times n}\), zoals een beeld. In plaats van een lage-rangbenadering zoeken we nu een basis waarin \(A\) weinig grote coëfficiënten heeft.</p>
<h2>De discrete cosinustransformatie</h2>
<p>De tweedimensionale DCT ontbindt \(A\) in periodieke basisfuncties (indices starten hier bij nul):</p>
$$\begin{aligned}A_{ij}&=\sum_{k=0}^{m-1}\sum_{l=0}^{n-1}c_kd_lB_{kl}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le i\le m-1,\ 0\le j\le n-1,\end{aligned} \tag{12.11}$$
<p>met \(c_0=1/\sqrt m\), \(c_k=\sqrt{2/m}\) (\(k\ge1\)) en analoog \(d_0=1/\sqrt n\), \(d_l=\sqrt{2/n}\). De coëfficiënten volgen uit</p>
$$\begin{aligned}B_{kl}&=c_kd_l\sum_{i=0}^{m-1}\sum_{j=0}^{n-1}A_{ij}\\&\qquad\cdot\cos\Bigl(\bigl(i+\tfrac12\bigr)\frac{k\pi}m\Bigr)\cos\Bigl(\bigl(j+\tfrac12\bigr)\frac{l\pi}n\Bigr),\\&\qquad0\le k\le m-1,\ 0\le l\le n-1.\end{aligned}$$
<p>In matrixvorm: met de orthogonale matrix \(C_m\), \((C_m)_{ki}=c_k\cos((i+\tfrac12)k\pi/m)\), is \(B=C_mAC_n^T\) en \(A=C_m^TBC_n\). \(B_{00}\) hoort bij de constante basisfunctie (de DC-component).</p>
<p>De overgang van \(A\) naar \(B\) brengt vaak <b>ijlheid</b> aan het licht: de meeste \(B_{kl}\) zijn zeer klein tegenover de dominante. De cursus houdt voor het \(512\times512\)-beeld van Voorbeeld 12.1 enkel de \(64\times64=4096\) grootste coëfficiënten en transformeert terug; voor beeldcompressie is de DCT duidelijk efficiënter dan lage rang. Zijn \(m\) en \(n\) machten van twee, dan rekent een FFT-algoritme de DCT en haar inverse snel uit. De oorspronkelijke <b>JPEG</b>-standaard past de DCT toe op blokken van \(8\times8\) pixels.</p></div>`);
    add(root, `<figure style="margin:0.6rem 0">${dctBasisImg()}<p class="caption">De 64 basisbeelden van de 8×8-DCT (JPEG). Linksboven de constante (k = l = 0); naar rechts stijgt l, naar onder k.</p></figure>`);
    add(root, B('zo lees je de coëfficiënten', ': laag en hoog in frequentie', tex`<p>De indices \(k\) en \(l\) tellen hoeveel oscillaties de basisfunctie in de verticale en horizontale richting maakt. Een coëfficiënt dicht bij \((0,0)\) beschrijft dus een langzaam veranderend patroon; verder van linksboven staan snellere veranderingen en fijne details. Bij een glad beeld zijn die snelle componenten vaak klein, waardoor een beperkte set coëfficiënten al een bruikbare reconstructie geeft.</p>
<p>Het is een andere soort eenvoud dan lage rang. SVD bewaart enkele globale patronen over het hele beeld; DCT bewaart enkele frequenties. Daarom kunnen ze bij hetzelfde aantal getallen anders presteren.</p>`));
    add(root, B('voorbeeld', ': DCT op twee samples', tex`<p><b>Gegeven.</b> Het signaal \(a=(3,1)\), de 1D-versie van (12.11) met \(n=2\).</p>
<h4>Basis</h4>
<p>\(\cos(\pi/4)=1/\sqrt2\) en \(\cos(3\pi/4)=-1/\sqrt2\), met \(d_1=\sqrt{2/2}=1\): \(u_0=(1,1)^T/\sqrt2\) (DC) en \(u_1=(1,-1)^T/\sqrt2\).</p>
<h4>Coëfficiënten</h4>
<p>\(\hat a_0=a^Tu_0=4/\sqrt2=2\sqrt2\) en \(\hat a_1=a^Tu_1=2/\sqrt2=\sqrt2\). Reconstructie: \(\hat a_0u_0+\hat a_1u_1=(2,2)+(1,-1)=a\).</p>
<h4>IJle benadering</h4>
<p>Zet \(\hat a_1=0\): je krijgt \((2,2)^T\), met fout \(\|(1,-1)^T\|_2=\sqrt2=|\hat a_1|\) (de basis is orthonormaal).</p>
<p><b>Besluit.</b> Lage frequenties dragen meestal het gros van de energie: hier \(8\) van de \(10\).</p>`));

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
