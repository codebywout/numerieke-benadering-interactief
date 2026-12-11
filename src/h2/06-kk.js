/* =====================================================================
   Hoofdstuk 2 · stap 6: Beste benadering, kleinste kwadraten (§2.4)
   ===================================================================== */
/* Beste benadering in ℝ³: b boven het vlak D, ŷ het voetpunt van de loodlijn, y een ander punt van D.
   Vaste figuur die je kan draaien door te slepen. D = het x₁x₂-vlak, opgespannen door a₁ en a₂. */
const kkBenaderingFig = (fig) => {
  const a1 = [2, 0, 0], a2 = [1, 1, 0], b = [1, 2, 3], yh = [1, 2, 0], y0 = [0, 0, 0];
  const f = (v) => "[" + v.join(" ").replace(/-/g, "−") + "]ᵀ";
  const col = { b: "var(--accent)", yh: "var(--ok)", r: "var(--hot)", y: "var(--muted)", a: "var(--warm)" };
  const row = (lbl, c, txt, note) => `<div style="display:flex;align-items:baseline;gap:8px;margin:7px 0;font-size:15px"><span style="min-width:3.2em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span><span style="font-variant-numeric:tabular-nums">${txt}</span>${note ? `<span style="color:var(--muted);font-size:13px">${note}</span>` : ""}</div>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 320px;max-width:460px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="Het punt b boven het vlak D, zijn orthogonale projectie ŷ op D, het verschil b − ŷ loodrecht op D en een ander punt y van D"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div>${row("b", col.b, f(b))}${row("ŷ", col.yh, f(yh), "beste benadering")}${row("b − ŷ", col.r, f([0, 0, 3]), "loodrecht op D")}${row("y", col.y, f(y0), "een ander punt van D")}
<div style="margin-top:8px;font-size:14px;color:var(--muted)">‖b − y‖² = 14 = 9 + 5 = ‖b − ŷ‖² + ‖y − ŷ‖²</div></div></div>`;
  const svg = fig.querySelector("svg");
  const S = 40, OX = 190, OY = 210, EXT = 3.4;
  let yaw = 0.9, pit = 0.6, drag = null;
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const ln = (p, q, st) => { const A = P(p), B = P(q); return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="${st}"/>`; };
  const dotp = (p, c, fill) => { const q = P(p); return `<circle cx="${q[0]}" cy="${q[1]}" r="6" style="${fill ? `fill:${c}` : `fill:var(--surface);stroke:${c};stroke-width:2.5`}"/>`; };
  const lbl = (p, t, c, dx = 11, dy = -8) => { const q = P(p); return `<text x="${q[0] + dx}" y="${q[1] + dy}" style="fill:${c};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const arrow = (p, c, w) => {
    const [px, py] = P(p), [ox, oy] = P([0, 0, 0]), g = Math.atan2(py - oy, px - ox), L = 11, h = 5;
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" style="stroke:${c};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${c}"/>`;
  };
  const draw = () => {
    let g = "";
    // het vlak D
    const L = 3.2;
    g += `<polygon points="${[[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]].map(pt).join(" ")}" style="fill:var(--accent);fill-opacity:.15;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    g += `<text x="${P([-L, L, 0])[0] + 4}" y="${P([-L, L, 0])[1] - 6}" style="fill:var(--accent);font-size:15px;font-weight:600;font-style:italic">D</text>`;
    // assen
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e]) => {
      const a = P(e.map((c) => -EXT * c)), z = P(e.map((c) => EXT * c)), tip = P(e.map((c) => (EXT + 0.4) * c));
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" style="stroke:var(--muted);stroke-width:1.4"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:var(--muted);font-size:15px;font-weight:600;font-style:italic">${nm}</text>`;
    });
    // a₁ en a₂ spannen D op
    g += arrow(a1, col.a, 2.4) + lbl(a1, "a₁", col.a, 6, 16) + arrow(a2, col.a, 2.4) + lbl(a2, "a₂", col.a, 6, -8);
    // Pythagoras: b–y, y–ŷ en b–ŷ
    g += ln(b, y0, `stroke:${col.y};stroke-width:1.6;stroke-dasharray:6 4`);
    g += ln(y0, yh, `stroke:${col.y};stroke-width:1.6;stroke-dasharray:6 4`);
    g += ln(b, yh, `stroke:${col.r};stroke-width:3`);
    // rechte hoek in ŷ
    const d1 = [0, 0, 0.45], d2 = [-1 / Math.sqrt(5) * 0.45, -2 / Math.sqrt(5) * 0.45, 0];
    g += `<polygon points="${[yh, yh.map((z, i) => z + d1[i]), yh.map((z, i) => z + d1[i] + d2[i]), yh.map((z, i) => z + d2[i])].map(pt).join(" ")}" style="fill:none;stroke:${col.r};stroke-width:1.4"/>`;
    g += dotp(y0, col.y, false) + lbl(y0, "y", col.y, -16, -8);
    g += dotp(yh, col.yh, true) + lbl(yh, "ŷ", col.yh, 10, 18);
    g += dotp(b, col.b, false) + lbl(b, "b", col.b);
    const O = P([0, 0, 0]);
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="3" style="fill:var(--ink)"/>`;
    svg.innerHTML = g;
  };
  svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag[0]) * 0.012;
    pit = Math.max(-1.3, Math.min(1.3, pit + (e.clientY - drag[1]) * 0.01));
    drag = [e.clientX, e.clientY];
    draw();
  });
  const end = () => { drag = null; svg.style.cursor = "grab"; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

lessons.push({
  id: 'h2-kk', title: 'Beste benadering en kleinste kwadraten',
  lead: 'Wat is de beste benadering van een vector in een deelruimte? De orthogonale projectie. Je vindt ze met het normaalstelsel, maar beter met een QR-factorisatie, want het normaalstelsel kwadrateert het conditiegetal.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je hebt een vector \(b\) en een deelruimte \(\mathcal D\). Welk punt van \(\mathcal D\) ligt het dichtst bij \(b\)? Laat een loodlijn vallen van \(b\) op \(\mathcal D\). Het voetpunt is de beste benadering. Het verschil tussen \(b\) en dat voetpunt staat loodrecht op \(\mathcal D\).</p>
<p>Uit die loodrechte stand volgt een stelsel, het normaalstelsel. Je kan het rechtstreeks oplossen, maar dan verlies je nauwkeurigheid. Het is beter om eerst een orthonormale basis van \(\mathcal D\) te maken met een QR-factorisatie. Dan blijft er enkel een driehoeksstelsel over.</p>

<h2>Het kleinste-kwadratenprobleem</h2>
<p>Bekijk een deelruimte \(\mathcal D\) in \(\mathbb{C}^m\), opgespannen door \(a_1,\ldots,a_n\).</p>
$$\mathcal D=\langle a_1,\ldots,a_n\rangle$$
<p>We veronderstellen \(m\gt n\) en stellen de vraag. Zoek de beste benadering van een vector \(b\in\mathbb{C}^m\) in \(\mathcal D\), volgens de 2-norm. Neem \(A=[a_1\ \ldots\ a_n]\). Omdat \(R(A)=\mathcal D\), kan je het probleem ook zo stellen. Bepaal \(\hat x\in\mathbb{C}^n\) zodat het minimum</p>
$$\min_{x\in\mathbb{C}^n}\|Ax-b\|_2 \tag{2.42}$$
<p>bereikt wordt voor \(x=\hat x\). De vector \(\hat y=A\hat x\) is dan een beste benadering van \(b\). Het zoeken naar \(\hat x\) heet het <b>kleinste-kwadratenprobleem</b>. Je komt het tegen bij het vereffenen van meetgegevens en bij wiskundige modellering.</p></div>`);
    kkBenaderingFig(add(root, '<figure class="fig-plot"></figure>'));
    add(root, tex`<div class="prose"><h2>Voorbeeld 2.10, meetgegevens vereffenen</h2>
<p>Stel dat je meetwaarden \((x_i,y_i)\) hebt, \(i=1,2,\ldots,m\). Je wil de functie erachter vinden of benaderen als een lineaire combinatie van gegeven basisfuncties \(g_1,\ldots,g_n\). Je zoekt dus coëfficiënten \(c_1,\ldots,c_n\) zodat</p>
$$f(x)\approx V(x):=c_1g_1(x)+c_2g_2(x)+\cdots+c_ng_n(x). \tag{2.43}$$
<p>Voor \(m\gt n\) is de interpolatie-eis \(V(x_i)=y_i\), \(i=1,\ldots,m\), te streng. Je zwakt ze af tot \(V(x_i)\approx y_i\). In matrixvorm is dat</p>
$$\underbrace{\begin{bmatrix}g_1(x_1)&g_2(x_1)&\cdots&g_n(x_1)\\g_1(x_2)&g_2(x_2)&\cdots&g_n(x_2)\\\vdots&\vdots&&\vdots\\g_1(x_m)&g_2(x_m)&\cdots&g_n(x_m)\end{bmatrix}}_{A\in\mathbb{R}^{m\times n}}\underbrace{\begin{bmatrix}c_1\\c_2\\\vdots\\c_n\end{bmatrix}}_{x}\approx\underbrace{\begin{bmatrix}y_1\\y_2\\\vdots\\y_m\end{bmatrix}}_{b}.$$
<p>Je kan het overgedetermineerde stelsel \(Ax=b\) benaderend oplossen door de \(x\in\mathbb{R}^n\) te zoeken die de doelfunctie in (2.42) minimaal maakt. Dat heeft een meetkundige betekenis, want</p>
$$\begin{aligned}\|Ax-b\|_2^2&=\sum_{i=1}^{m}\bigl(y_i-(c_1g_1(x_i)+\cdots+c_ng_n(x_i))\bigr)^2\\&=\sum_{i=1}^{m}\bigl(y_i-V(x_i)\bigr)^2.\end{aligned}$$
<p>Je minimaliseert dus de som van de kwadraten van de afwijkingen tussen de meetwaarden \(y_i\) en wat het model \(V\) voorspelt. Vandaar de naam kleinste kwadraten. De cursus laat de som hier lopen tot \(n\), maar er zijn \(m\) meetpunten, dus de som loopt tot \(m\).</p>

<h2>Karakterisering door het normaalstelsel</h2></div>`);
    add(root, B('stelling', ' 2.4.1', tex`<p>De vector \(\hat y\) is een beste benadering van \(b\) in de deelruimte \(\mathcal D\) als \(b-\hat y\) loodrecht staat op \(\mathcal D\).</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Vergelijk \(\hat y\) met een ander punt \(y\) van \(\mathcal D\). Van \(b\) naar \(y\) ga je via \(\hat y\), en die twee stukken staan loodrecht op elkaar. Pythagoras zegt dan dat de weg naar \(y\) langer is.</p>
<p>Neem een willekeurige \(y\in\mathcal D\). Omdat \(y-\hat y\) in \(\mathcal D\) ligt, staat het loodrecht op \(b-\hat y\). Volgens de stelling van Pythagoras is</p>
$$\|b-y\|_2^2=\|b-\hat y\|_2^2+\|y-\hat y\|_2^2\ge\|b-\hat y\|_2^2. \tag{2.44}$$
<p>Dus \(y\) benadert \(b\) niet beter dan \(\hat y\).</p>`));
    add(root, tex`<div class="prose"><p>Een klein voorbeeld. Neem \(b=[1\ 2\ 3]^T\) en \(\mathcal D=\{x\mid x_3=0\}\). Dan is \(\hat y=[1\ 2\ 0]^T\), want \(b-\hat y=[0\ 0\ 3]^T\) staat loodrecht op het vlak. Kies een ander punt, bijvoorbeeld \(y=[0\ 0\ 0]^T\). Dan is \(\|b-y\|^2=14\), en dat is \(\|b-\hat y\|^2+\|y-\hat y\|^2=9+5\), zoals (2.44) zegt.</p>
<p>Door het volgende resultaat mag je spreken van <em>de</em> beste benadering.</p></div>`);
    add(root, B('stelling', ' 2.4.2: orthogonale projectiestelling', tex`<p>De beste benadering van \(b\) in de deelruimte \(\mathcal D\) bestaat en is uniek. Ze is</p>
$$\hat y=P_{\mathcal D}b, \tag{2.45}$$
<p>met \(P_{\mathcal D}\) de orthogonale projector op \(\mathcal D\).</p>`));
    add(root, P(tex`<p>Zoals in les 2 kan je \(b\) ontbinden als</p>
$$b=\underbrace{P_{\mathcal D}b}_{\in R(P_{\mathcal D})}+\underbrace{(I-P_{\mathcal D})b}_{\in N(P_{\mathcal D})}.$$
<p>Daaruit volgt \(b-\hat y=b-P_{\mathcal D}b\in N(P_{\mathcal D})=R(P_{\mathcal D^\perp})\). Dat stuk staat loodrecht op \(\mathcal D\). Volgens Stelling 2.4.1 is \(\hat y\) dus een beste benadering. De uniciteit volgt uit (2.44). Is \(y\ne\hat y\), dan is \(\|y-\hat y\|_2\gt0\) en dus is \(y\) strikt slechter.</p>`));
    add(root, tex`<div class="prose"><p>Bepaal nu \(\hat x\). Die vector is de oplossing van een stelsel met als matrix de grammatrix \(G=A^*A\) van de basis \(a_1,\ldots,a_n\).</p></div>`);
    add(root, B('stelling', ' 2.4.3: normaalstelsel', tex`<p>De vector \(\hat x\) is een oplossing van (2.42) als en slechts als \(x=\hat x\) voldoet aan het <b>normaalstelsel</b></p>
$$A^*A\,x=A^*b. \tag{2.46}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> "Het residu staat loodrecht op \(\mathcal D\)" is hetzelfde als "het residu staat loodrecht op elke basisvector \(a_i\)". Die \(n\) voorwaarden onder elkaar vormen het normaalstelsel.</p>
<p><b>De voorwaarde is nodig.</b> Stel dat \(A\hat x=\hat y\), met \(\hat y\) zoals in (2.45). Je weet dat \((b-A\hat x)\perp\mathcal D=\langle a_1,\ldots,a_n\rangle\). Daaruit volgt</p>
$$(a_i,\,b-A\hat x)=0\iff a_i^*(b-A\hat x)=0,\qquad i=1,\ldots,n.$$
<p>In matrixvorm zegt dat precies dat \(\hat x\) voldoet aan (2.46).</p>
<p><b>De voorwaarde is voldoende.</b> Je kan (2.46) schrijven als \(A^*(A\hat x-b)=0\). Dan staat \(A\hat x-b\) loodrecht op \(\mathcal D\). Uit de vorige twee stellingen volgt dat \(A\hat x=\hat y\).</p>`));
    add(root, tex`<div class="prose"><p>Vormen \(a_1,\ldots,a_n\) een basis van \(\mathcal D\), of, wat hetzelfde is, heeft \(A\) volle kolomrang, dan is \(A^*A\) inverteerbaar. Dan kan je de oplossing van (2.46) expliciet schrijven als</p>
$$\hat x=(A^*A)^{-1}A^*b=A^+b, \tag{2.47}$$
<p>en dus</p>
$$\hat y=A\hat x=A(A^*A)^{-1}A^*b.$$
<p>Dat klopt met (2.45) en (2.13). Heeft \(A\) geen volle rang, dan heeft (2.46) oneindig veel oplossingen. Daar komen we op terug bij de singuliere-waardenontbinding verderop.</p>
<p>Een klein voorbeeld. Neem \(A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}\) en \(b=[1\ 2\ 3]^T\). Dan is \(A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) en \(A^Tb=[3\ 5]^T\). Het normaalstelsel geeft \(\hat x=\tfrac13[1\ 7]^T\) en \(\hat y=\tfrac13[1\ 8\ 7]^T\). Het residu \(b-\hat y=\tfrac13[2\ {-2}\ 2]^T\) staat loodrecht op beide kolommen van \(A\).</p>

<h2>Met een orthogonale basis</h2>
<p>Zijn de vectoren \(a_1,\ldots,a_n\) orthogonaal, dan is het normaalstelsel diagonaal. Dan is</p>
$$\hat x_j=\frac{a_j^*b}{a_j^*a_j},\qquad j=1,\ldots,n,$$
<p>en</p>
$$\hat y=\sum_{j=1}^{n}\frac{a_j^*b}{a_j^*a_j}\,a_j. \tag{2.48}$$
<p>Die formules zag je al in les 1. Daar lag \(v\) in \(\mathcal D\), en gaven ze een exacte ontbinding van \(v\). Nu eis je niet dat \(b\) in \(\mathcal D\) ligt. Dezelfde formules, toegepast op \(b\), geven dan de beste benadering van \(b\) in de 2-norm.</p>
<p>Orthogonale basissen hebben nog een belangrijk voordeel. Breid je de ruimte uit met een extra basisvector, dan moet je in (2.48) enkel een term toevoegen. De andere coëfficiënten blijven dezelfde. Bij een scheve basis is dat niet zo, zoals het volgende voorbeeld toont.</p>

<h2>Voorbeeld 2.11, de ruimte uitbreiden</h2>
<p>Neem opnieuw Voorbeeld 2.1 met \(\eta=0.1\), en breid de twee basissen uit tot</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad a_2=\begin{bmatrix}1\\0.1\\0.1\end{bmatrix},\quad a_3=\begin{bmatrix}1\\0.1\\0.3\end{bmatrix}$$
<p>en</p>
$$q_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad q_2=\begin{bmatrix}0\\1/\sqrt2\\1/\sqrt2\end{bmatrix},\quad q_3=\begin{bmatrix}0\\1/\sqrt2\\-1/\sqrt2\end{bmatrix}.$$
<p>Merk op dat \(\langle a_1\rangle=\langle q_1\rangle\), \(\langle a_1,a_2\rangle=\langle q_1,q_2\rangle\) en \(\langle a_1,a_2,a_3\rangle=\langle q_1,q_2,q_3\rangle\). De cursus schrijft in het laatste geval \(q_2\) twee keer, maar bedoeld is \(q_3\). De basis \(q_1,q_2,q_3\) is een orthonormale basis van \(\mathbb{C}^3\). De basis \(a_1,a_2,a_3\) is scheef. Bereken de beste benadering van \(b=[1\ 1\ 2]^T\) in de ruimte \(\langle a_1,\ldots,a_i\rangle\), en schrijf ze in beide bases.</p>
$$\begin{aligned}P_{\langle a_1,\ldots,a_i\rangle}b&=c_1^{(i)}a_1+\cdots+c_i^{(i)}a_i\\&=d_1^{(i)}q_1+\cdots+d_i^{(i)}q_i,\qquad i\in\{1,2,3\}\end{aligned}$$
<p>De tabel geeft de resultaten. Dat is Tabel 2.2 van de cursus.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="Tabel 2.2, ontbindingen in scheve en orthogonale basis" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left"></th><th scope="col">\(P_{\langle a_1,\ldots,a_i\rangle}b\)</th><th scope="col">scheve basis</th><th scope="col">orthogonale basis</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(i=1\)</td><td>\((1,\,0,\,0)\)</td><td>\(c_1=1\)</td><td>\(d_1=1\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(i=2\)</td><td>\((1,\,1.5,\,1.5)\)</td><td>\(c_1=-14,\ c_2=15\)</td><td>\(d_1=1,\ d_2=3/\sqrt2\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(i=3\)</td><td>\((1,\,1,\,2)\)</td><td>\(c_1=-9,\ c_2=5,\ c_3=5\)</td><td>\(d_1=1,\ d_2=3/\sqrt2,\ d_3=-1/\sqrt2\)</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>In de orthogonale basis komt er bij elke stap gewoon een coëfficiënt bij. De vorige blijven staan. In de scheve basis veranderen alle coëfficiënten bij elke uitbreiding, en ze worden groot met verschillende tekens. Reken \(i=2\) na. Met \(q_1\) en \(q_2\) is \(d_1=q_1^Tb=1\) en \(d_2=q_2^Tb=3/\sqrt2\), dus de projectie is \(q_1+\tfrac32(0,1,1)=(1,1.5,1.5)\). In de scheve basis moet \(c_1a_1+c_2a_2=(1,1.5,1.5)\). De tweede component geeft \(0.1\,c_2=1.5\), dus \(c_2=15\), en de eerste geeft \(c_1+15=1\), dus \(c_1=-14\).</p>

<h2>Oplossen via orthogonale transformaties</h2>
<p>Het normaalstelsel rechtstreeks oplossen vermijd je best, omdat \(\kappa(A^*A)=\kappa(A)^2\). Zie ook Tabel 2.1. Verderop kom je daarop terug. Eerst zie je andere methodes, met een unitaire transformatie.</p>
<p>Vertrek van de volledige QR-factorisatie \(A=QR\), met \(Q\in\mathbb{C}^{m\times m}\) unitair en \(R\in\mathbb{C}^{m\times n}\) een pseudo-driehoeksmatrix,</p>
$$R=\begin{bmatrix}\hat R\\0\end{bmatrix},$$
<p>met \(\hat R\) een \(n\times n\)-bovendriehoeksmatrix. Merk op dat \(\hat R\) inverteerbaar is als en slechts als \(A\) volle kolomrang heeft. Omdat een unitaire transformatie de 2-norm bewaart, is</p>
$$\begin{aligned}\|b-Ax\|_2&=\|b-QRx\|_2\\&=\|Q^*(b-QRx)\|_2=\|Q^*b-Rx\|_2.\end{aligned} \tag{2.49}$$
<p>Schrijf</p>
$$Q^*b=\begin{bmatrix}b_1\\b_2\end{bmatrix},$$
<p>met \(b_1\in\mathbb{C}^n\) en \(b_2\in\mathbb{C}^{m-n}\). Dan is</p>
$$\begin{aligned}\min_{x\in\mathbb{C}^n}\|b-Ax\|_2&=\min_{x\in\mathbb{C}^n}\left\|\begin{bmatrix}b_1\\b_2\end{bmatrix}-\begin{bmatrix}\hat R\\0\end{bmatrix}x\right\|_2\\&=\min_{x\in\mathbb{C}^n}\left\|\begin{bmatrix}b_1-\hat Rx\\b_2\end{bmatrix}\right\|_2.\end{aligned} \tag{2.50}$$
<p>Met de keuze van \(x\) kan je enkel de eerste \(n\) elementen van de laatste vector beïnvloeden. De laatste \(m-n\) liggen vast. Je vindt de kleinste-kwadratenoplossing \(\hat x\) dus door het driehoeksstelsel</p>
$$\hat Rx=b_1 \tag{2.51}$$
<p>op te lossen. Bovenop de QR-factorisatie van \(A\) kost dat \(\sim mn+O(n^2)\) elementaire bewerkingen. Het product \(Q^*b\) kost \(mn\), de terugsubstitutie \(O(n^2)\).</p>
<p><b>Opmerking 2.3.</b> In de afleiding, en vooral in (2.49), heb je de volledige QR-factorisatie gebruikt. Om \(b_1\) te berekenen, heb je wel enkel de eerste \(n\) kolommen van \(Q\) nodig. In een implementatie mag je dus een onvolledige QR-factorisatie \(A=\hat Q\hat R\) gebruiken.</p>
<p>Uit (2.50) volgt ook de kleinste fout, \(\min_x\|b-Ax\|_2=\|b_2\|_2\). In de toepassing van Voorbeeld 2.10 is \(\|b_2\|_2\) een maat voor de kwaliteit van de kleinste-kwadratenbenadering.</p>
<p><b>Opmerking 2.4.</b> Je kan de oplossing via QR en (2.51) ook zo lezen.</p>
<ol><li>Vervang de basis \(a_1,\ldots,a_n\) door een orthonormale basis \(q_1,\ldots,q_n\). Volgens (2.48) is de beste benadering van \(b\) dan \(\sum_{i=1}^{n}(q_i^*b)\,q_i\). Die coëfficiënten zijn coördinaten. Samen vormen ze de vector \(b_1\).</li>
<li>Reken die coördinaten terug om naar de basis \(a_1,\ldots,a_n\), door het stelsel (2.51) op te lossen.</li></ol>
<p>Een klein voorbeeld. Zoek de rechte \(a+bt\) door \((0,1)\), \((1,2)\) en \((2,2)\). Dan is \(A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}\) en \(b=[1\ 2\ 2]^T\). Gram-Schmidt geeft \(q_1=\tfrac1{\sqrt3}[1\ 1\ 1]^T\), \(r_{11}=\sqrt3\), \(r_{12}=\sqrt3\), \(q_2=\tfrac1{\sqrt2}[-1\ 0\ 1]^T\) en \(r_{22}=\sqrt2\). Dan is \(b_1=\hat Q^Tb=(5/\sqrt3,\,1/\sqrt2)\). Terugsubstitutie geeft eerst \(\sqrt2\,b=1/\sqrt2\), dus \(b=\tfrac12\), en dan \(\sqrt3\,a+\sqrt3\cdot\tfrac12=5/\sqrt3\), dus \(a=\tfrac76\). Het normaalstelsel \(\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}5\\6\end{bmatrix}\) geeft dezelfde rechte.</p>

<h2>Via de singuliere-waardenontbinding</h2>
<p>De QR-factorisatie bepaalt een orthogonale basis van de kolomruimte van \(A\). Is \(A\) zeer slecht geconditioneerd, dan kan het om stabiliteitsredenen beter zijn om de singuliere-waardenontbinding te gebruiken. Die geeft een orthogonale basis van zowel de kolomruimte als de rijruimte. Je betaalt daarvoor met veel meer rekenwerk. Vertrek van \(A=U\Sigma V^*\), met \(U\in\mathbb{C}^{m\times m}\) en \(V\in\mathbb{C}^{n\times n}\) unitair. Dan is</p>
$$\|Ax-b\|_2=\|(U\Sigma V^*)x-b\|_2=\|\Sigma V^*x-U^*b\|_2=\|\Sigma y-\hat b\|_2,$$
<p>met \(y=V^*x\) en \(\hat b=U^*b:=[\hat b_1\ \cdots\ \hat b_m]^T\). Heeft \(A\) volle kolomrang, dan is de kleinste-kwadratenoplossing</p>
$$\hat y_i=\frac{\hat b_i}{\sigma_i},\qquad i=1,\ldots,n.$$
<p>Daarna is \(\hat x=V\hat y\).</p>
<p><b>Opmerking 2.5.</b> Heeft \(A\) rang \(r\lt n\), dan zijn de laatste \(n-r\) singuliere waarden nul.</p>
$$\|\Sigma y-\hat b\|_2=\left\|\begin{bmatrix}\sigma_1&&&&\\&\ddots&&&\\&&\sigma_r&&\\&&&0&\\&&&&\ddots\end{bmatrix}\begin{bmatrix}y_1\\\vdots\\y_n\end{bmatrix}-\begin{bmatrix}\hat b_1\\\vdots\\\hat b_m\end{bmatrix}\right\|_2$$
<p>Nu zijn er oneindig veel oplossingen die \(\|Ax-b\|_2=\|\Sigma y-\hat b\|_2\) minimaal maken, namelijk</p>
$$y_1=\frac{\hat b_1}{\sigma_1},\ \ldots,\ y_r=\frac{\hat b_r}{\sigma_r},\qquad y_{r+1}\in\mathbb{C},\ \ldots,\ y_n\in\mathbb{C}.$$
<p>De oplossing met \(y_{r+1}=\cdots=y_n=0\) heeft de kleinste 2-norm. In de praktijk verschijnen door afrondingsfouten meestal toch kleine singuliere waarden die niet nul zijn. Interpreteer je die niet expliciet als verstoorde nullen, dan krijg je numerieke problemen, want \(1/\sigma_i\) is dan voor \(i\gt r\) zeer groot. Een drempelwaarde kiezen is niet evident. Ken je in een toepassing de rang van \(A\) vooraf, dan weet je wel welke singuliere waarden je als nul moet beschouwen.</p>

<h2>Conditie van het benaderingsprobleem</h2>
<p>Hoe sterk planten relatieve fouten op \(A\) en \(b\) zich voort naar de beste benadering \(\hat y\in\mathcal D\) en naar de kleinste-kwadratenoplossing \(\hat x\), gemeten in de 2-norm? Twee parameters zijn belangrijk.</p>
$$\theta=\arccos\Bigl(\frac{\|\hat y\|_2}{\|b\|_2}\Bigr),\qquad\eta=\frac{\|A\|_2\|\hat x\|_2}{\|A\hat x\|_2}$$
<p>In \(\mathbb{R}^n\) is \(\theta\) de hoek tussen \(b\) en zijn projectie \(\hat y\). Meer algemeen is het de hoek tussen \(b\) en de deelruimte \(\mathcal D\). De parameter \(\eta\in[1,\kappa(A)]\) zegt hoe klein \(\|A\hat x\|_2/\|\hat x\|_2\) is tegenover \(\|A\|_2=\max_x\|Ax\|_2/\|x\|_2\). Conditiegetallen noteren we met de letter \(K\). Het subscript is de invoer die je verstoort, het superscript de uitvoer die je bekijkt.</p>
<p>Verstoor eerst \(b\). Volgens (2.45) en uitdrukking (B.1) voor het conditiegetal van een matrix-vectorproduct is</p>
$$K_b^{\hat y}=\|P_{\mathcal D}\|_2\frac{\|b\|_2}{\|P_{\mathcal D}b\|_2}=\frac{\|b\|_2}{\|\hat y\|_2}=\frac1{\cos\theta}.$$
<p>Hier gebruik je \(\|P_{\mathcal D}\|_2=1\). Op dezelfde manier vind je uit (2.47)</p>
$$K_b^{\hat x}=\|A^+\|_2\frac{\|b\|_2}{\|\hat x\|_2}=\kappa(A)\frac{\|b\|_2}{\|A\|_2\|\hat x\|_2}=\frac{\kappa(A)}{\eta\cos\theta}.$$
<p>Voor een verstoring op \(A\) leidt Hoofdstuk 18 van [TB97] af dat</p>
$$K_A^{\hat y}\le\frac{\kappa(A)}{\cos\theta},\qquad K_A^{\hat x}\le\kappa(A)+\frac{\kappa(A)^2\tan\theta}{\eta}. \tag{2.52}$$
<p>Net als bij lineaire stelsels, waar \(m=n\), speelt het conditiegetal van \(A\) een belangrijke rol in de voortplanting van fouten. Staat \(b\) bijna loodrecht op de kolomruimte \(\mathcal D\), dan is de projectie \(\hat y=P_{\mathcal D}b\) bijna de nulvector. Relatieve fouten op \(b\) en op \(A\) worden dan sterk opgeblazen. Dat zie je aan de factoren die van \(\theta\) afhangen. Een voorbeeld. Neem \(b=[1\ 0\ 0]^T\) en \(\mathcal D=\langle[1\ 1\ 0]^T\rangle\). Dan is \(\hat y=\tfrac12[1\ 1\ 0]^T\), \(\cos\theta=1/\sqrt2\) en \(K_b^{\hat y}=\sqrt2\). Was \(b=[0\ 0\ 1]^T\), loodrecht op \(\mathcal D\), dan was \(\hat y=0\) en \(\cos\theta=0\). Tot slot, is \(\eta\) groot, dan is \(\hat x\) in zekere zin groot tegenover \(\hat y\). Dat heeft een gunstig effect op de relatieve fout.</p>

<h2>Stabiliteit, QR tegenover het normaalstelsel</h2>
<p>De algoritmes via QR en via de singuliere-waardenontbinding zijn achterwaarts stabiel, op voorwaarde dat je de factorisaties met een achterwaarts stabiel algoritme berekent. Dan geven de conditiegetallen hierboven, vermenigvuldigd met de machineprecisie \(\epsilon_{\text{mach}}\), een zeer goede indicatie van de fout die je mag verwachten op \(\hat x\) en \(\hat y\).</p>
<p>Vergelijk met een algoritme dat het normaalstelsel gebruikt. Je vormt eerst \(A^*A\) en lost dan (2.46) op. Neem voor die laatste stap een achterwaarts stabiel algoritme, bijvoorbeeld met de Cholesky-factorisatie. Dan is de berekende oplossing \(\tilde x\) de exacte oplossing van een verstoord probleem</p>
$$(A^*A+\delta A)\,\tilde x=A^*b+\delta b,$$
<p>met \(\|\delta A\|_2/\|A^*A\|_2=O(\epsilon_{\text{mach}})\) en \(\|\delta b\|_2/\|A^*b\|_2=O(\epsilon_{\text{mach}})\). Je verwacht dan een fout van grootte-orde</p>
$$\frac{\|\tilde x-\hat x\|_2}{\|\hat x\|_2}=O\bigl(\kappa(A^*A)\,\epsilon_{\text{mach}}\bigr), \tag{2.53}$$
<p>met \(\kappa(A^*A)=\kappa(A)^2\). Bovendien zitten er al fouten op de matrix van het stelsel, door het uitrekenen van \(A^*A\) in de eerste stap.</p>
<p>Vergelijk (2.53) met de conditiegetallen. Een algoritme met het normaalstelsel is niet achterwaarts stabiel. Enkel in speciale gevallen gaat het goed, als \(\kappa(A)\) klein is of als \(\tan\theta/\eta\) groot genoeg is. Bij het vereffenen van meetgegevens uit Voorbeeld 2.10 betekent een goede fit dat \(\theta\) klein is. Dan is de term met \(\kappa(A)^2\) in (2.52) meestal niet dominant, en verliest het normaalstelsel echt nauwkeurigheid tegenover QR. Een voorbeeld in getallen. Met \(\kappa(A)\approx10^8\) en \(\epsilon_{\text{mach}}\approx10^{-16}\) is de fout via QR typisch \(10^{-8}\), maar via het normaalstelsel typisch \(1\). Dan is er geen enkel juist cijfer meer over. De demo toont dat.</p></div>`);


    add(root, tex`<div class="prose"><h2>Demo, normaalstelsel tegen Householder-QR</h2>
<p><b>De vraag.</b> Fit een veelterm met \(n\) coëfficiënten door 50 punten in \([0,1]\), in de monomiale basis. Kies \(b=A[1\ \cdots\ 1]^T\), dan is \(\theta=0\) en is de exacte oplossing \(\hat x=[1\ \cdots\ 1]^T\) bekend. Vanaf welke \(n\) geeft het normaalstelsel minder dan twee juiste cijfers, een relatieve fout boven 1%? Hoeveel cijfers geeft QR daar nog?</p>
<p><b>Wat je ziet.</b> De relatieve fout op \(\hat x\) voor elke \(n\), met het normaalstelsel (rood) en met Householder-QR (blauw), op een logaritmische schaal. De stippellijnen zijn de voorspellingen \(\kappa(A)^2\epsilon\) uit (2.53) en \(\kappa(A)\epsilon\) uit (2.52). De stippen horen bij de gekozen \(n\).</p>
<p><b>Probeer dit.</b> Verhoog \(n\) en volg de rode stip. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const hhSolve = (A0, b0) => {
        const A = A0.map(r => r.slice()), b = b0.slice(), m = A.length, n = A[0].length;
        for (let j = 0; j < n; j++) {
          const x = A.slice(j).map(r => r[j]), nx = norm(x), sg = x[0] >= 0 ? 1 : -1, v = x.slice(); v[0] += sg * nx;
          const vv = dot(v, v); if (!vv) continue;
          const ap = w => { let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * w(i); return 2 * s / vv; };
          for (let k = j; k < n; k++) { const s = ap(i => A[j + i][k]); for (let i = 0; i < v.length; i++) A[j + i][k] -= s * v[i]; }
          const s = ap(i => b[j + i]); for (let i = 0; i < v.length; i++) b[j + i] -= s * v[i];
        }
        const x = new Array(n).fill(0), Rinv = LA.zeros(n, n);
        for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[i][k] * x[k]; x[i] = s / A[i][i]; }
        for (let cI = 0; cI < n; cI++) for (let i = n - 1; i >= 0; i--) { let s = i === cI ? 1 : 0; for (let k = i + 1; k < n; k++) s -= A[i][k] * Rinv[k][cI]; Rinv[i][cI] = s / A[i][i]; }
        return { x, Rinv };
      };
      const xs = linspace(0, 1, 50), nMax = 14, rows = [];
      for (let n = 2; n <= nMax; n++) {
        const A = xs.map(t => Array.from({ length: n }, (_, j) => Math.pow(t, j))), xt = new Array(n).fill(1), b = LA.matvec(A, xt);
        const err = x => { let s = 0; x.forEach((v, i) => s += (v - 1) ** 2); return Math.max(Math.sqrt(s / n), 1e-17); };
        const ne = LA.solve(matmul(T(A), A), LA.matvec(T(A), b)), hq = hhSolve(A, b);
        const lmax = M => { const ev = LA.eigSym(matmul(T(M), M)); return Math.sqrt(ev[ev.length - 1]); };
        rows.push({ n, kappa: lmax(A) * lmax(hq.Rinv), ne: err(ne), qr: err(hq.x) });
      }
      const eps = 2.2e-16, digits = e => Math.max(0, Math.min(16, Math.floor(-Math.log10(e))));
      const draw = n => {
        const r = rows[n - 2], ok = r.ne > 0.01 && rows[n - 3].ne <= 0.01;
        out.innerHTML = ui.plot({ x: [2, nMax], y: [1e-17, 1e3], ylog: true, xticks: [2, 4, 6, 8, 10, 12, 14], xlabel: 'aantal coëfficiënten n', ylabel: 'relatieve fout op x̂', height: 250, aria: 'relatieve fout per n',
          series: [
            { pts: rows.map(q => [q.n, q.kappa * q.kappa * eps]), color: 'var(--hot)', dash: '4 4', width: 1.4, label: 'κ(A)²·ε' },
            { pts: rows.map(q => [q.n, q.kappa * eps]), color: 'var(--accent)', dash: '4 4', width: 1.4, label: 'κ(A)·ε' },
            { pts: rows.map(q => [q.n, q.ne]), color: 'var(--hot)', marker: true, r: 2.5, label: 'normaalstelsel' },
            { pts: rows.map(q => [q.n, q.qr]), color: 'var(--accent)', marker: true, r: 2.5, label: 'Householder-QR' },
            { pts: [[n, r.ne]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--hot)' },
            { pts: [[n, r.qr]], noLine: true, marker: true, r: 6, color: 'var(--accent)' }] })
          + DEMO.note(ok
            ? `Gevonden. Bij n = ${n} is κ(A) ≈ ${fmt(r.kappa, 0, 'exp')}. Het normaalstelsel heeft een fout van ${nl(100 * r.ne, 0)}%, QR geeft nog ongeveer ${digits(r.qr)} juiste cijfers.`
            : `Bij n = ${n} is κ(A) ≈ ${fmt(r.kappa, 0, 'exp')}. Normaalstelsel ongeveer ${digits(r.ne)} juiste cijfers, QR ongeveer ${digits(r.qr)}.`, ok);
      };
      const sl = ui.slider(c, { label: 'n', min: 2, max: nMax, step: 1, value: 6, fmt: v => String(v) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 12));
      draw(6);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(n=12\). Daar is \(\kappa(A)\approx10^8\), dus \(\kappa(A)^2\epsilon\approx1\). Het normaalstelsel geeft dan geen bruikbaar cijfer meer, terwijl QR er nog negen geeft. Beide fouten volgen hun voorspelling. De fout van QR groeit met \(\kappa(A)\), die van het normaalstelsel met \(\kappa(A)^2\), zoals (2.52) en (2.53) zeggen. Het normaalstelsel verliest dus twee keer zoveel cijfers. Wie \(A^TA\) vormt, kwadrateert de conditie.</p></div>`);


    ui.quiz(root, { q: 'Je lost een kleinste-kwadratenprobleem op met \\(\\kappa(A)=10^6\\) en een goede fit (\\(\\theta\\approx0\\)). Hoeveel juiste cijfers mag je ongeveer verwachten via het normaalstelsel?',
      opts: ['Ongeveer 10', 'Ongeveer 4', 'Ongeveer 16'], correct: 1,
      why: 'Het normaalstelsel heeft \\(\\kappa(A^TA)=\\kappa(A)^2=10^{12}\\), dus de fout is van de orde \\(10^{12}\\cdot10^{-16}=10^{-4}\\). Dat zijn ongeveer vier juiste cijfers. Via QR is het \\(10^6\\cdot10^{-16}=10^{-10}\\), dus ongeveer tien.' });
  },
});
