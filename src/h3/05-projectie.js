/* =====================================================================
   Hoofdstuk 3 · stap 5: Benaderen in een unitaire ruimte (§3.4)
   ===================================================================== */
/* v = Pv + (I − P)v: P projecteert op R(P) volgens de richting van N(P). */
const projectorOntbindingFig = () => {
  const O = [90, 170], Pv = [290, 170], Q = [150, 50], v = [350, 50];
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const pijl = (p, q, c) => {
    const h = Math.atan2(q[1] - p[1], q[0] - p[0]), punt = (d) => (q[0] - 12 * Math.cos(h + d)).toFixed(1) + " " + (q[1] - 12 * Math.sin(h + d)).toFixed(1);
    return L(p, q, "stroke:" + c + ";stroke-width:3.2;stroke-linecap:round") + '<path d="M' + q.join(" ") + "L" + punt(0.42) + "L" + punt(-0.42) + 'Z" style="fill:' + c + '"/>';
  };
  const T = (x, y, t, c, anker = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:' + c + ';font-size:15px;font-weight:700">' + t + "</text>";
  const as = "stroke:var(--muted);stroke-width:1.5", hulp = "stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4";
  return '<svg viewBox="0 0 430 210" width="100%" style="display:block;max-width:440px;margin:10px auto 16px" role="img" aria-label="de vector v is de som van Pv in R(P) en (I min P)v in N(P)">'
    // de twee deelruimten door de oorsprong
    + L([20, 170], [405, 170], as) + L([72, 206], [170, 10], as) + T(405, 190, "R(P)", "var(--muted)", "end") + T(182, 18, "N(P)", "var(--muted)", "start")
    + L(Pv, v, hulp) + L(Q, v, hulp)
    + pijl(O, v, "var(--ink)") + pijl(O, Pv, "var(--ok)") + pijl(O, Q, "var(--hot)")
    + T(v[0] + 12, v[1] - 6, "v", "var(--ink)") + T(Pv[0], Pv[1] + 20, "Pv", "var(--ok)") + T(Q[0] - 14, Q[1] + 4, "(I − P)v", "var(--hot)", "end")
    + '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="4" style="fill:var(--ink)"/>' + T(O[0] - 14, O[1] - 7, "0", "var(--ink)")
    + "</svg>";
};

/* v = v₁ + v₂ met v₁ in D en v₂ loodrecht op D. */
const deelruimteFig = () => {
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const pijl = (p, q, c) => {
    const h = Math.atan2(q[1] - p[1], q[0] - p[0]), punt = (d) => (q[0] - 12 * Math.cos(h + d)).toFixed(1) + " " + (q[1] - 12 * Math.sin(h + d)).toFixed(1);
    return L(p, q, "stroke:" + c + ";stroke-width:3.2;stroke-linecap:round") + '<path d="M' + q.join(" ") + "L" + punt(0.42) + "L" + punt(-0.42) + 'Z" style="fill:' + c + '"/>';
  };
  const T = (x, y, t, c, anker = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:' + c + ';font-size:15px;font-weight:700">' + t + "</text>";
  const O = [110, 160], v1 = [265, 148], v = [265, 36];
  return '<svg viewBox="0 0 380 200" width="100%" style="display:block;max-width:400px;margin:10px auto 14px" role="img" aria-label="v is de som van v1 in het vlak D en v2 loodrecht op D">'
    + '<path d="M20 188L270 188L365 116L115 116Z" style="fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.6"/>'
    + pijl(O, v, "var(--ink)") + pijl(O, v1, "var(--ok)") + pijl(v1, v, "var(--hot)")
    + '<path d="M250 149L250 134L265 133" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>'
    + T(v[0] + 12, v[1] - 4, "v", "var(--ink)") + T(v1[0] - 36, v1[1] + 22, "v₁ = P<tspan dy=\"3\" font-size=\"11\">D</tspan><tspan dy=\"-3\">v</tspan>", "var(--ok)")
    + T(v1[0] + 12, 92, "v₂ = v − v₁", "var(--hot)", "start") + T(335, 133, "D", "var(--accent)")
    + "</svg>";
};

/* Drie functies met hun beste benadering op [−1, 1]. */
const projectieVbFig = () => {
  const paneel = (titel, f, g, lo, hi) => {
    const X = (x) => 20 + 80 * (x + 1), Y = (y) => 150 - (130 * (y - lo)) / (hi - lo);
    const pad = (h) => "M" + Array.from({ length: 81 }, (_, i) => -1 + i / 40).map((x) => X(x).toFixed(1) + " " + Y(h(x)).toFixed(1)).join("L");
    const as = "stroke:var(--muted);stroke-width:1.2";
    const L = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + as + '"/>';
    const kromme = (h, c) => '<path d="' + pad(h) + '" style="fill:none;stroke:' + c + ';stroke-width:2.8"/>';
    return '<div style="flex:1 1 170px;max-width:220px;text-align:center"><svg viewBox="0 0 200 165" width="100%" style="display:block" role="img" aria-label="' + titel + '">'
      + L(14, Y(0), 188, Y(0)) + L(X(0), 12, X(0), 158) + kromme(f, "var(--accent)") + kromme(g, "var(--hot)")
      + '</svg><div style="font-size:14px;font-weight:700">' + titel + "</div></div>";
  };
  const sleutel = (c, t) => '<span style="display:inline-flex;align-items:center;gap:6px;margin:0 10px"><span style="width:18px;height:3px;background:' + c + '"></span>' + t + "</span>";
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:12px 0 4px">'
    + paneel("x² ≈ ⅓", (x) => x * x, () => 1 / 3, -0.25, 1.1)
    + paneel("x³ ≈ ⅗x", (x) => x ** 3, (x) => 0.6 * x, -1.1, 1.1)
    + paneel("eˣ ≈ 1.175 + 1.104x", Math.exp, (x) => Math.sinh(1) + (3 / Math.E) * x, -0.3, 2.9)
    + '</div><div style="text-align:center;font-size:13px;margin-bottom:12px">' + sleutel("var(--accent)", "f") + sleutel("var(--hot)", "beste benadering") + "</div>";
};

// speler naast Algoritme 5, zoals in hoofdstuk 2: de regel licht op, de figuur volgt
function gramSchmidtSpeler(root) {
  const fig = el('<figure class="fig-plot" style="margin-left:0"><div style="display:flex;flex-wrap:wrap;gap:12px 20px;align-items:flex-start"></div></figure>');
  root.appendChild(fig);
  const row = fig.firstElementChild;
  const alg = ui.algo('Algoritme 5 · Klassiek Gram-Schmidt in een unitaire ruimte V', ['for j = 1 to n do', '    vⱼ = aⱼ', '    for i = 1 to j − 1 do', '        rᵢⱼ = (qᵢ, aⱼ)', '        vⱼ = vⱼ − rᵢⱼ qᵢ', '    end for', '    rⱼⱼ = ‖vⱼ‖', '    qⱼ = vⱼ / rⱼⱼ', 'end for']);
  alg.classList.add('geel');
  alg.style.cssText = 'flex:1 1 250px;max-width:330px;margin:0';
  row.appendChild(alg);
  const box = el('<div style="flex:1 1 300px;min-width:0;max-width:440px"><svg viewBox="0 0 340 215" width="100%" style="display:block" role="img" aria-label="Gram-Schmidt op twee vectoren in het vlak"></svg><p aria-live="polite" style="margin:8px 0 0;min-height:4.6em"></p></div>');
  row.appendChild(box);
  const [svg, msg] = box.children;
  const X = x => 70 + 70 * x, Y = y => 180 - 70 * y;
  const pijl = (van, naar, kleur, w = 3, streep = '') => {
    const x1 = X(van[0]), y1 = Y(van[1]), x2 = X(naar[0]), y2 = Y(naar[1]), h = Math.atan2(y2 - y1, x2 - x1);
    const punt = d => (x2 - 11 * Math.cos(h + d)) + ',' + (y2 - 11 * Math.sin(h + d));
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 7 * Math.cos(h)) + '" y2="' + (y2 - 7 * Math.sin(h)) + '" stroke="' + kleur + '" stroke-width="' + w + '" stroke-dasharray="' + streep + '"/>'
      + '<polygon points="' + x2 + ',' + y2 + ' ' + punt(0.42) + ' ' + punt(-0.42) + '" fill="' + kleur + '"/>';
  };
  const t = (x, y, tekst, kleur) => '<text x="' + X(x) + '" y="' + Y(y) + '" text-anchor="middle" fill="' + kleur + '" font-size="15" font-weight="600">' + tekst + '</text>';
  const S = [
    { ln: 2, t: '\\(j=1\\). Start met \\(v_1=a_1\\). De binnenste lus is leeg.' },
    { ln: 7, t: 'Meet de lengte: \\(r_{11}=\\|v_1\\|=3\\).' },
    { ln: 8, t: 'Deel door die lengte: \\(q_1=v_1/r_{11}\\) heeft norm 1.' },
    { ln: 2, t: '\\(j=2\\). Start met \\(v_2=a_2\\).' },
    { ln: 4, t: 'Hoeveel van \\(a_2\\) ligt langs \\(q_1\\)? \\(r_{12}=(q_1,a_2)=2\\).' },
    { ln: 5, t: 'Trek dat stuk af: \\(v_2=a_2-r_{12}q_1\\) staat loodrecht op \\(q_1\\).' },
    { ln: 7, t: 'Meet de rest: \\(r_{22}=\\|v_2\\|=2\\).' },
    { ln: 8, t: 'Normaliseer: \\(q_2=v_2/r_{22}\\).' },
    { ln: 9, t: 'Klaar. \\(a_1=3q_1\\) en \\(a_2=2q_1+2q_2\\).' },
  ];
  const draw = k => {
    const grijs = 'color-mix(in srgb, var(--ink) 35%, transparent)', o = [0, 0];
    // kwart van de eenheidscirkel
    let u = '<path d="M' + X(1) + ' ' + Y(0) + 'A70 70 0 0 0 ' + X(0) + ' ' + Y(1) + '" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>';
    // a1 = v1, daarna q1
    u += pijl(o, [3, 0], k < 2 ? 'var(--hot)' : grijs, k < 2 ? 3 : 2) + t(2.9, 0.12, k < 2 ? 'a₁ = v₁' : 'a₁', k < 2 ? 'var(--hot)' : 'var(--muted)');
    if (k >= 2) u += pijl(o, [1, 0], 'var(--accent)') + t(0.7, -0.25, 'q₁', 'var(--accent)');
    if (k === 1) u += t(1.5, -0.25, 'r₁₁ = 3', 'var(--hot)');
    if (k >= 3) u += pijl(o, [2, 2], k === 3 || k === 4 ? 'var(--ink)' : grijs, 2.4) + t(2.14, 2.06, k === 3 ? 'a₂ = v₂' : 'a₂', 'var(--ink)');
    if (k === 4 || k === 5) u += pijl(o, [2, 0], 'var(--warm)', 4) + t(1.6, -0.25, 'r₁₂q₁', 'var(--warm)')
      + '<line x1="' + X(2) + '" y1="' + Y(0) + '" x2="' + X(2) + '" y2="' + Y(2) + '" stroke="var(--muted)" stroke-dasharray="5 4"/>';
    if (k === 5) u += pijl([2, 0], [2, 2], 'var(--hot)') + t(2.22, 0.9, 'v₂', 'var(--hot)');
    if (k >= 6) u += pijl(o, [0, 2], 'var(--hot)') + t(-0.22, 1.85, 'v₂', 'var(--hot)');
    if (k === 6) u += t(-0.45, 1.2, 'r₂₂ = 2', 'var(--hot)');
    if (k >= 7) u += pijl(o, [0, 1], 'var(--ok)', 4) + t(-0.22, 0.8, 'q₂', 'var(--ok)');
    if (k >= 5) { const x = k === 5 ? X(2) - 11 : X(0), y = Y(0); u += '<path d="M' + x + ' ' + (y - 11) + 'h11v11" fill="none" stroke="var(--muted)"/>'; }
    svg.innerHTML = u;
    msg.innerHTML = S[k].t;
    ui.typeset(msg);
    alg.highlight(S[k].ln);
  };
  ui.stepper(fig, S.length, draw, { fmt: k => k + 1, speed: 2200 });
}

lessons.push({
  id: 'h3-projectie', title: 'Projecteren op functieruimten',
  lead: 'Hoe vind je de beste benadering in een unitaire ruimte? Door orthogonaal te projecteren, net als in hoofdstuk 2. Grammatrix, normaalstelsel, projector en Gram-Schmidt keren terug, met een integraal als scalair product.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In hoofdstuk 2 vond je de beste benadering van een vector door <b>loodrecht te projecteren</b>: de fout staat loodrecht op de deelruimte. Dat werkt in elke unitaire ruimte, dus ook voor functies. Loodrecht betekent dan dat een integraal nul is.</p>
<p><b>Voorbeeld.</b> Benader \(e^x\) door een rechte \(y=a+bx\). Je kiest \(a\) en \(b\) zo dat de fout \(e^x-y\) loodrecht staat op \(1\) en op \(x\):</p>
$$\int(e^x-y)\cdot1\,\mathrm dx=0\qquad\text{en}\qquad\int(e^x-y)\cdot x\,\mathrm dx=0.$$
<p>Dat zijn twee vergelijkingen voor de twee onbekenden \(a\) en \(b\).</p>
<p><b>Wat verandert er tegenover hoofdstuk 2?</b></p>
<ul><li>De matrix \(A^*A\) heet nu de <b>grammatrix</b>. Het <b>normaalstelsel</b> houdt zijn naam.</li>
<li><b>Gram-Schmidt</b> werkt nog, met integralen als scalair product.</li>
<li><b>Householder en Givens</b> werken niet meer.</li>
<li>Een <b>orthonormale basis</b> blijft veel beter dan het normaalstelsel. Met de gewone machten \(1,x,x^2,\dots\) is de grammatrix slecht geconditioneerd.</li></ul>
<h2>De grammatrix van een stel vectoren</h2></div>`);
    add(root, B('definitie', ' 3.4.10: grammatrix', tex`<p>De <b>grammatrix</b> van een stel vectoren \(\{\mathbf a_1,\mathbf a_2,\dots,\mathbf a_n\}\) is de matrix</p>
$$G=\begin{bmatrix}(\mathbf a_1,\mathbf a_1)&\cdots&(\mathbf a_1,\mathbf a_n)\\\vdots&\ddots&\vdots\\(\mathbf a_n,\mathbf a_1)&\cdots&(\mathbf a_n,\mathbf a_n)\end{bmatrix}. \tag{3.43}$$`));
    add(root, tex`<div class="prose"><p>Met deze matrix kan je nagaan of de vectoren \(\mathbf a_1,\dots,\mathbf a_n\) lineair onafhankelijk zijn.</p></div>`);
    add(root, B('stelling', ' 3.4.8', tex`<p>De grammatrix (3.43) is Hermitisch positief definiet als en slechts als de vectoren \(\{\mathbf a_1,\mathbf a_2,\dots,\mathbf a_n\}\) lineair onafhankelijk zijn.</p>`));
    add(root, P(tex`<p>Uit de derde voorwaarde voor een scalair product in (3.31) volgt dat \(G=G^*\), dus \(G\) is een Hermitische matrix. Zij \(\upsilon=[v_1\ \cdots\ v_n]^T\) een willekeurige vector in \(\mathbb C^n\). Steunend op de lineariteit van het scalair product kunnen we \(\upsilon^*G\upsilon\) herschrijven als</p>
$$\upsilon^*G\upsilon=\begin{bmatrix}\bar v_1&\cdots&\bar v_n\end{bmatrix}\begin{bmatrix}(\mathbf a_1,\mathbf a_1)&\cdots&(\mathbf a_1,\mathbf a_n)\\\vdots&\ddots&\vdots\\(\mathbf a_n,\mathbf a_1)&\cdots&(\mathbf a_n,\mathbf a_n)\end{bmatrix}\begin{bmatrix}v_1\\\vdots\\v_n\end{bmatrix}$$
$$=\begin{bmatrix}\bar v_1&\cdots&\bar v_n\end{bmatrix}\begin{bmatrix}(\mathbf a_1,\,v_1\mathbf a_1+v_2\mathbf a_2+\dots+v_n\mathbf a_n)\\\vdots\\(\mathbf a_n,\,v_1\mathbf a_1+v_2\mathbf a_2+\dots+v_n\mathbf a_n)\end{bmatrix}$$
$$\begin{aligned}&=(v_1\mathbf a_1+\dots+v_n\mathbf a_n,\,v_1\mathbf a_1+\dots+v_n\mathbf a_n)\\&=\|v_1\mathbf a_1+v_2\mathbf a_2+\dots+v_n\mathbf a_n\|^2.\end{aligned}$$
<p>Als \(\{\mathbf a_1,\mathbf a_2,\dots,\mathbf a_n\}\) <b>lineair onafhankelijk</b> zijn, dan geldt voor \(\upsilon\ne0\) dat \(v_1\mathbf a_1+v_2\mathbf a_2+\dots+v_n\mathbf a_n\ne\mathbf 0\), en bijgevolg \(\upsilon^*G\upsilon\gt0\). Dit bewijst dat \(G\) positief definiet is.</p>
<p>Als de \(n\) vectoren \(\{\mathbf a_1,\dots,\mathbf a_n\}\) <b>lineair afhankelijk</b> zijn, dan bestaat er \(\hat\upsilon=(\hat v_1,\dots,\hat v_n)\ne0\) zodat</p>
$$\hat v_1\mathbf a_1+\hat v_2\mathbf a_2+\dots+\hat v_n\mathbf a_n=\mathbf 0.$$
<p>Bijgevolg is \(\hat\upsilon^*G\hat\upsilon=0\), wat \(G\hat\upsilon=0\) impliceert. De matrix \(G\) is dus singulier en niet Hermitisch positief definiet.</p>`));
    add(root, tex`<div class="prose"><p><b>Gevolg.</b> De grammatrix (3.43) is inverteerbaar als en slechts als de vectoren \(\{\mathbf a_1,\dots,\mathbf a_n\}\) lineair onafhankelijk zijn. In \(\mathbb C^m\) wordt de grammatrix \(G=A^*A\), met de basisvectoren als kolommen van \(A\), zoals in (2.3).</p>

<h2>De orthogonale projector</h2></div>`);
    add(root, B('definitie', ' 3.4.11: projector', tex`<p>Een <b>projector</b> is een lineaire operator \(P:V\to V\) die idempotent is, dat wil zeggen \(P(P\mathbf v)=P\mathbf v\).</p>`));
    add(root, tex`<div class="prose"><p>Een operator beeldt een element van een ruimte af op een element van een (eventueel andere) ruimte. Een lineaire operator veralgemeent een matrix. Het beeld van \(\mathbf v\) noteren we \(P\mathbf v\). Elke vector \(\mathbf v\in V\) kan je ontbinden als</p>
$$\mathbf v=P\mathbf v+(I-P)\mathbf v,$$
<p>met \(I\) de identiteitsoperator. Zoals in hoofdstuk 2 ga je eenvoudig na dat \(P\mathbf v\in R(P)\) en \((I-P)\mathbf v\in N(P)\). Hier is \(R(P)=\{P\mathbf x:\mathbf x\in V\}\) en \(N(P)=\{\mathbf x\in V:P\mathbf x=\mathbf 0\}\). Bovendien is \(R(P)\cap N(P)=\{\mathbf 0\}\), is de ontbinding uniek en is \(N(P)=R(I-P)\). De operator \(P\) projecteert dus op \(R(P)\) volgens de richting van \(N(P)\).</p>
${projectorOntbindingFig()}</div>`);
    add(root, B('definitie', ' 3.4.12: orthogonale projector', tex`<p>Een projector \(P\) is <b>orthogonaal</b> als \(R(P)\) en \(N(P)\) onderling orthogonale ruimten zijn.</p>`));
    add(root, tex`<div class="prose"><p>Eigenschap 2.1 zei dat een projector \(P\in\mathbb C^{m\times m}\) orthogonaal is als en slechts als \(P=P^*\). Dat veralgemeent zo.</p></div>`);
    add(root, B('eigenschap', ' 3.1', tex`<p>Een projector \(P\) is orthogonaal als en slechts als</p>
$$(P\mathbf w,\mathbf v)=(\mathbf w,P\mathbf v),\qquad\forall\mathbf v,\mathbf w\in V. \tag{3.44}$$`));
    add(root, P(tex`<p><b>Nodig.</b> Als \(R(P)\perp N(P)\), dan is voor alle \(\mathbf v,\mathbf w\in V\)</p>
$$(P\mathbf w,(I-P)\mathbf v)=0=((I-P)\mathbf w,P\mathbf v).$$
<p>Dus \((P\mathbf w,\mathbf v)=(P\mathbf w,P\mathbf v)=(\mathbf w,P\mathbf v)\).</p>
<p><b>Voldoende.</b> Neem \(\mathbf x=P\mathbf u\in R(P)\) en \(\mathbf y\in N(P)\). Met (3.44) is</p>
$$(\mathbf x,\mathbf y)=(P\mathbf u,\mathbf y)=(\mathbf u,P\mathbf y)=(\mathbf u,\mathbf 0)=0.$$`));
    add(root, tex`<div class="prose"><h3>De projector op een deelruimte</h3>
<p>Zij \(D=\langle\mathbf a_1,\dots,\mathbf a_n\rangle\) een \(n\)-dimensionale deelruimte van \(V\). We zoeken de projector \(P_D\) die orthogonaal op \(D\) projecteert. Daarvoor splitsen we elke \(\mathbf v\in V\) in een stuk in \(D\) en een stuk loodrecht op \(D\):</p>
$$\mathbf v=\mathbf v_1+\mathbf v_2\quad\text{met }\mathbf v_1\in D\text{ en }\mathbf v_2\perp D. \tag{3.45}$$
${deelruimteFig()}
<p>Die ontbinding is uniek, en \(\mathbf v\mapsto\mathbf v_1\) is lineair. Daarom schrijven we \(\mathbf v_1=P_D\mathbf v\).</p>
<h3>Hoe bereken je \(\mathbf v_1\)?</h3>
<p><b>Stap 1.</b> \(\mathbf v_1\) ligt in \(D\), dus is het een combinatie van de basisvectoren:</p>
$$\mathbf v_1=c_1\mathbf a_1+c_2\mathbf a_2+\dots+c_n\mathbf a_n. \tag{3.46}$$
<p><b>Stap 2.</b> De rest \(\mathbf v-\mathbf v_1\) staat loodrecht op elke basisvector:</p>
$$(\mathbf a_k,\mathbf v-\mathbf v_1)=0,\qquad k=1,\dots,n.$$
<p><b>Stap 3.</b> Vul (3.46) in. Door de lineariteit krijg je \(n\) vergelijkingen met \(n\) onbekenden, het <b>normaalstelsel</b>:</p>
$$\begin{aligned}c_1(\mathbf a_1,\mathbf a_1)+\dots+c_n(\mathbf a_1,\mathbf a_n)&=(\mathbf a_1,\mathbf v),\\&\ \ \vdots\\c_1(\mathbf a_n,\mathbf a_1)+\dots+c_n(\mathbf a_n,\mathbf a_n)&=(\mathbf a_n,\mathbf v).\end{aligned} \tag{3.47}$$
<p>De matrix is de grammatrix \(G\). De \(\mathbf a_i\) zijn lineair onafhankelijk, dus is \(G\) inverteerbaar (Stelling 3.4.8). De oplossing is uniek:</p>
$$\begin{bmatrix}c_1\\\vdots\\c_n\end{bmatrix}=G^{-1}\begin{bmatrix}(\mathbf a_1,\mathbf v)\\\vdots\\(\mathbf a_n,\mathbf v)\end{bmatrix}. \tag{3.48}$$
<p>De orthogonale projector op \(D\) is dus</p>
$$P_D\mathbf v=\sum_{i=1}^nc_i\mathbf a_i,\qquad\mathbf v\in V, \tag{3.49}$$
<p>met de \(c_i\) uit (3.48).</p>
<h3>Vergelijking met hoofdstuk 2</h3>
<p>Daar was de projectie (2.13):</p>
$$P_D\mathbf v=A(A^*A)^{-1}(A^*\mathbf v),\qquad\mathbf v\in\mathbb C^m. \tag{3.50}$$
<ul><li>\(A^*A\) wordt de grammatrix \(G\).</li>
<li>\(A^*\mathbf v\) wordt de kolom met de scalaire producten \((\mathbf a_i,\mathbf v)\).</li>
<li>Vermenigvuldigen met \(A\) wordt de lineaire combinatie (3.49).</li></ul>
<h3>Met een orthogonale basis is het eenvoudig</h3>
<p>Dan is \(G\) diagonaal en valt het stelsel uiteen in losse delingen:</p>
$$c_i=\frac{(\mathbf a_i,\mathbf v)}{\|\mathbf a_i\|^2},\qquad i=1,\dots,n,$$
$$P_D\mathbf v=\sum_{i=1}^n\frac{(\mathbf a_i,\mathbf v)}{\|\mathbf a_i\|^2}\,\mathbf a_i,\qquad\mathbf v\in V. \tag{3.51}$$
<p>Is de basis bovendien orthonormaal, dan vallen ook de noemers weg, zoals in (2.16):</p>
$$P_D\mathbf v=\sum_{i=1}^n(\mathbf a_i,\mathbf v)\,\mathbf a_i,\qquad\mathbf v\in V. \tag{3.52}$$
<h3>Voorbeelden</h3>
<p>Benader \(f\) door een rechte in \(L^2[-1,1]\), dus \(D=\langle1,x\rangle\) en \(w\equiv1\). De basis is orthogonaal met \((1,1)=2\) en \((x,x)=\tfrac23\). Met (3.51):</p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:8px auto 10px">
<tr><th style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(f\)</th><th style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\((1,f)\)</th><th style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\((x,f)\)</th><th style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(P_Df=\dfrac{(1,f)}{2}+\dfrac{(x,f)}{2/3}\,x\)</th></tr>
<tr><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(x^2\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(2/3\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(0\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(\tfrac13\)</td></tr>
<tr><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(x^3\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(0\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(2/5\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(\tfrac35x\)</td></tr>
<tr><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(e^x\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(e-e^{-1}\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(2/e\)</td><td style="padding:8px 12px;border-bottom:1px solid var(--line);text-align:center">\(1{,}175+1{,}104\,x\)</td></tr>
</table></div>
${projectieVbFig()}

<h2>Orthogonalisatieprocedures</h2>
<p>Vertrek van een basis \(\{\mathbf a_1,\dots,\mathbf a_n\}\) van een \(n\)-dimensionale deelruimte \(D\) van \(V\). Je wil die vervangen door een geneste orthonormale basis \(\{\mathbf q_1,\dots,\mathbf q_n\}\), zoals in (2.17). Dat betekent</p>
$$\begin{aligned}\mathbf a_1&=r_{11}\mathbf q_1,\\\mathbf a_2&=r_{12}\mathbf q_1+r_{22}\mathbf q_2,\\\mathbf a_3&=r_{13}\mathbf q_1+r_{23}\mathbf q_2+r_{33}\mathbf q_3,\\&\ \ \vdots\\\mathbf a_n&=r_{1n}\mathbf q_1+r_{2n}\mathbf q_2+\dots+r_{nn}\mathbf q_n,\end{aligned} \tag{3.53}$$
<p>met \(r_{ij}\in\mathbb C\), of \(r_{ij}\in\mathbb R\) bij een vectorruimte over \(\mathbb R\). Zo'n ontbinding veralgemeent de onvolledige QR-factorisatie van een matrix. Je berekent de basis en de coëfficiënten rechtstreeks uit de eis dat de nieuwe basis orthonormaal is.</p>
<p>Algoritme 5 doet dat kolom per kolom. Het is de veralgemening van klassiek Gram-Schmidt. Ten opzichte van Algoritme 1 zijn de inproducten in \(\mathbb C^m\) vervangen door scalaire producten in \(V\). De Euclidische norm is vervangen door de natuurlijke norm \(\|\cdot\|=\sqrt{(\cdot,\cdot)}\).</p></div>`);
    gramSchmidtSpeler(root);
    add(root, tex`<div class="prose"><p>Ook de meetkundige uitleg uit hoofdstuk 2 blijft geldig. In de \(j\)-de stap bouwt Algoritme 5 de vector</p>
$$\begin{aligned}\mathbf v_j&=\mathbf a_j-r_{1j}\mathbf q_1-\dots-r_{j-1,j}\mathbf q_{j-1}\\&=\mathbf a_j-(\mathbf q_1,\mathbf a_j)\mathbf q_1-\dots-(\mathbf q_{j-1},\mathbf a_j)\mathbf q_{j-1}\\&=\mathbf a_j-P_{\langle\mathbf q_1,\dots,\mathbf q_{j-1}\rangle}\mathbf a_j.\end{aligned}$$
<p>De laatste stap volgt uit (3.52). Je begrijpt de procedure dus zo.</p>
<ul><li>Je krijgt \(\mathbf q_1\) door \(\mathbf a_1\) te normaliseren.</li>
<li>Voor \(\mathbf q_2\) projecteer je \(\mathbf a_2\) orthogonaal op \(\langle\mathbf q_1\rangle\). Trek die projectie af van \(\mathbf a_2\). De vector \(\mathbf v_2\) die overblijft staat loodrecht op \(\mathbf q_1\). Normaliseer hem tot \(\mathbf q_2\).</li>
<li>Stel dat je \(\mathbf q_1,\dots,\mathbf q_{j-1}\) al hebt. Projecteer \(\mathbf a_j\) loodrecht op \(\langle\mathbf q_1,\dots,\mathbf q_{j-1}\rangle\) en trek die projectie af. De vector \(\mathbf v_j\) staat dan loodrecht op die ruimte. Na normaliseren heb je \(\mathbf q_j\).</li></ul>
<p>Hoeveel rekenwerk vraagt dat? In een functieruimte is elk scalair product een integraal, en dat is het duurste deel. Tel dus de scalaire producten. In stap \(j\) bereken je \(j-1\) coëfficiënten \(r_{ij}\), en één norm \(r_{jj}=\sqrt{(\mathbf v_j,\mathbf v_j)}\). Dat zijn \(j\) scalaire producten. Over alle \(n\) stappen samen is dat</p>
$$\sum_{j=1}^nj=\frac{n(n+1)}2=O(n^2).$$
<p>Voor veeltermen kan het goedkoper. In hoofdstuk 4 zie je dat orthogonale veeltermen voldoen aan een drietermsrecursie, met een vast aantal scalaire producten per nieuwe veelterm.</p>

<h2>Voorbeeld 3.2, de Legendre-veeltermen</h2>
<p>Neem \(L^2[-1,1]\) met het scalair product (3.41) en \(w(x)\equiv1\). Het stel \(\{1,x,x^2,x^3\}\) is lineair onafhankelijk. Het is een basis van \(\mathcal P_3[-1,1]\). We stellen met Gram-Schmidt een orthonormale basis op, met basisvectoren \(P_0(x)\), \(P_1(x)\), \(P_2(x)\) en \(P_3(x)\).</p>
<p><b>Eerste stap.</b></p>
$$r_{11}=\sqrt{\int_{-1}^11\,\mathrm dt}=\sqrt2,\qquad P_0(x)=\frac1{\sqrt2}.$$
<p><b>Tweede stap.</b> Het scalair product \(r_{12}=(P_0,x)=\int_{-1}^1\frac t{\sqrt2}\,\mathrm dt\) is nul, want de functie is oneven. Dus is \(v_2=x\).</p>
$$r_{22}=\sqrt{\int_{-1}^1t^2\,\mathrm dt}=\sqrt{\tfrac23},\qquad P_1(x)=\sqrt{\tfrac32}\,x.$$
<p><b>Derde stap.</b></p>
$$\begin{aligned}r_{13}&=(P_0,x^2)=\int_{-1}^1\frac{t^2}{\sqrt2}\,\mathrm dt=\frac{\sqrt2}3,\qquad r_{23}=(P_1,x^2)=0,\\v_3&=x^2-\frac{\sqrt2}3\cdot\frac1{\sqrt2}=x^2-\frac13.\end{aligned}$$
$$r_{33}=\sqrt{\int_{-1}^1\Bigl(t^2-\frac13\Bigr)^2\mathrm dt}=\frac{2\sqrt2}{3\sqrt5},\qquad P_2(x)=\sqrt{\tfrac52}\Bigl(\tfrac32x^2-\tfrac12\Bigr).$$
<p>Reken \(r_{33}\) na. De integraal is \(\int_{-1}^1(t^4-\tfrac23t^2+\tfrac19)\,\mathrm dt=\tfrac25-\tfrac49+\tfrac29=\tfrac8{45}\), en \(\sqrt{8/45}=\frac{2\sqrt2}{3\sqrt5}\).</p>
<p><b>Vierde stap.</b> Hier zijn \(r_{14}=0\) en \(r_{34}=0\), want de functies zijn oneven.</p>
$$\begin{aligned}r_{24}&=(P_1,x^3)=\int_{-1}^1\sqrt{\tfrac32}\,t^4\,\mathrm dt=\frac{\sqrt6}5,\\v_4&=x^3-\frac{\sqrt6}5\sqrt{\tfrac32}\,x=x^3-\frac35x.\end{aligned}$$
$$r_{44}=\sqrt{\int_{-1}^1\Bigl(t^3-\frac35t\Bigr)^2\mathrm dt}=\frac{2\sqrt2}{5\sqrt7},\qquad P_3(x)=\sqrt{\tfrac72}\Bigl(\tfrac52x^3-\tfrac32x\Bigr).$$
<p>De coëfficiënten \(r_{ij}\) vormen de matrix</p>
$$\widehat R=\begin{bmatrix}\sqrt2&0&\frac{\sqrt2}3&0\\0&\sqrt{\frac23}&0&\frac{\sqrt6}5\\0&0&\frac{2\sqrt2}{3\sqrt5}&0\\0&0&0&\frac{2\sqrt2}{5\sqrt7}\end{bmatrix}. \tag{3.54}$$
<p>Op een factor na zijn dit de klassieke Legendre-veeltermen \(1\), \(x\), \(\tfrac12(3x^2-1)\) en \(\tfrac12(5x^3-3x)\). De nullen in \(\widehat R\) komen van de symmetrie. Even en oneven machten staan op \([-1,1]\) loodrecht op elkaar.</p></div>`);
    {
      const xs = linspace(-1, 1, 201), L = (n, x) => { let a = 1, b = x; if (n === 0) return 1; for (let k = 2; k <= n; k++) [a, b] = [b, ((2 * k - 1) * x * b - (k - 1) * a) / k]; return b; };
      const COL = ['var(--accent)', 'var(--warm)', 'var(--ok)', 'var(--hot)'], NM = ['1', 'x', 'x²', 'x³'];
      const left = [0, 1, 2, 3].map(k => ({ pts: xs.map(x => [x, Math.pow(x, k)]), color: COL[k], width: 2.2, label: NM[k] }));
      const right = [0, 1, 2, 3].map(k => ({ pts: xs.map(x => [x, Math.sqrt((2 * k + 1) / 2) * L(k, x)]), color: COL[k], width: 2.2, label: `P${'₀₁₂₃'[k]}` }));
      add(root, tex`<figure class="fig-plot"><div class="split"><div><p style="margin:2px 0 0;text-align:center;font-weight:600">schuine basis 1, x, x², x³</p>${ui.plot({ x: [-1, 1], y: [-1.1, 1.1], height: 220, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'monomen op [-1, 1]', series: left })}</div><div><p style="margin:2px 0 0;text-align:center;font-weight:600">orthonormale basis P₀, …, P₃</p>${ui.plot({ x: [-1, 1], y: [-2, 2], height: 220, xticks: [-1, -0.5, 0, 0.5, 1], aria: 'orthonormale Legendre-veeltermen', series: right })}</div></div><figcaption>Links de schuine basis \(\{1,x,x^2,x^3\}\), rechts de orthonormale basis uit de Gram-Schmidt-stappen hierboven, zoals Figuur 3.9 van de cursus. Links lijken \(x\) en \(x^3\) (en \(1\) en \(x^2\)) sterk op elkaar. Rechts heeft elke functie een eigen vorm, met één nulpunt meer dan de vorige.</figcaption></figure>`);
    }
    add(root, tex`<div class="prose">
<p>Ook het gewijzigde Gram-Schmidt-algoritme (Algoritme 2) en herorthogonalisatie blijven bruikbaar. De aanpassingen zijn dezelfde als bij Algoritme 1.</p>
<p><b>Opmerking 3.1.</b> De orthogonalisatie met unitaire transformaties uit §2.3.4 (Givens en Householder) kan je niet veralgemenen naar abstracte unitaire ruimten. De reden staat in Opmerking 2.2. Gram-Schmidt vormt \(A\) om tot \(\widehat Q\) met orthonormale kolommen door lineaire combinaties van kolommen te nemen. Dat veralgemeent vanzelf naar lineaire combinaties van basisvectoren, in het voorbeeld van functies. De methodes uit §2.3.4 vormen \(A\) om tot \(R\) door lineaire combinaties van rijen te nemen. In de abstracte setting zijn de kolommen van \(A\) bijvoorbeeld functies, terwijl \(\widehat R\) een gewone matrix van getallen \(r_{ij}\) blijft, zoals in (3.54). Dat is al een probleem van compatibiliteit.</p>

<h2>Beste benadering in een deelruimte</h2>
<p>Stelling 3.2.3 toonde al aan dat de beste benadering van \(\mathbf v\in V\) in een \(n\)-dimensionale deelruimte \(D=\langle\mathbf a_1,\dots,\mathbf a_n\rangle\) bestaat en uniek is. Anders dan in het bewijs van Stelling 2.4.1 was daarvoor geen scalair product of orthogonaliteit nodig. Enkel een strikte norm was nodig, en de natuurlijke norm van een unitaire ruimte is strikt (Stelling 3.3.6). In een unitaire ruimte kan je een stap verder gaan.</p></div>`);
    add(root, B('stelling', ' 3.4.9: orthogonale projectiestelling', tex`<p>De beste benadering van een vector \(\mathbf v\) in een deelruimte \(D\) van een unitaire ruimte \(V\), voor de natuurlijke norm, is</p>
$$\widehat{\mathbf y}=P_D\mathbf v,$$
<p>met \(P_D\) de orthogonale projector op \(D\). Die wordt gegeven door (3.48)-(3.49) in het algemeen, door (3.51) voor een orthogonale basis en door (3.52) voor een orthonormale basis.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> De cursus geeft geen apart bewijs. Het argument is dat van Stelling 2.4.1, met Pythagoras. De fout \(\mathbf v-P_D\mathbf v\) staat loodrecht op \(D\). Elke andere kandidaat ligt verder weg.</p>
<p>Neem een willekeurige \(\mathbf y\in D\). Dan is \(\mathbf v-\mathbf y=(\mathbf v-P_D\mathbf v)+(P_D\mathbf v-\mathbf y)\). Het eerste stuk staat loodrecht op \(D\), en het tweede ligt in \(D\). Pythagoras (Stelling 3.3.7) geeft</p>
$$\|\mathbf v-\mathbf y\|^2=\|\mathbf v-P_D\mathbf v\|^2+\|P_D\mathbf v-\mathbf y\|^2\ge\|\mathbf v-P_D\mathbf v\|^2,$$
<p>met gelijkheid enkel als \(\mathbf y=P_D\mathbf v\).</p>`));
    add(root, tex`<div class="prose"><h2>Waarom niet gewoon het normaalstelsel?</h2>
<p>Zoals in §2.1 en §2.4 hebben orthogonale basissen veel voordelen. Het normaalstelsel rechtstreeks oplossen vermijd je best. Het volgende voorbeeld sluit aan bij Voorbeeld 3.2.</p>
<p><b>Voorbeeld 3.3.</b> Neem \(L^2[-1,1]\) met het scalair product (3.41) en \(w(x)\equiv1\). Bekijk de deelruimte \(\mathcal P_n[-1,1]\), met als basisvector \(\mathbf a_i\) de functie \(x^{i-1}\), voor \(i=1,\dots,n+1\). Tabel 3.1 toont het conditiegetal van de grammatrix \(G_n(\mathbf a_1,\dots,\mathbf a_{n+1})\) als functie van \(n\).</p></div>`);
    add(root, tex`<figure class="fig-plot"><div class="scroll-x"><table class="data" aria-label="Tabel 3.1, conditiegetal van de grammatrix"><thead><tr><th style="text-align:left;font-family:inherit">\(n\)</th><th>3</th><th>6</th><th>9</th><th>12</th><th>15</th><th>18</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(\kappa(G_n)\)</td><td>\(6.760\cdot10^{1}\)</td><td>\(1.023\cdot10^{4}\)</td><td>\(1.685\cdot10^{6}\)</td><td>\(2.960\cdot10^{8}\)</td><td>\(5.285\cdot10^{10}\)</td><td>\(9.676\cdot10^{12}\)</td></tr></tbody></table></div>
<figcaption>Tabel 3.1. Conditiegetal van de grammatrix voor de monomiale basis \(1,x,\dots,x^n\) op \([-1,1]\).</figcaption></figure>`);
    add(root, tex`<div class="prose"><p>Het conditiegetal groeit sterk, ongeveer met een factor 6 per extra graad. Bij \(n=18\) verlies je zo rond 13 van de 16 beduidende cijfers als je het normaalstelsel oplost.</p>
<p>Vertrek je van een niet-orthogonale basis \(\{\mathbf a_1,\dots,\mathbf a_n\}\), dan is dit het aangewezen algoritme.</p>
<ul><li>Vervang de basis door een orthonormale basis \(\{\mathbf q_1,\dots,\mathbf q_n\}\). Die vind je met Algoritme 5, eventueel met herorthogonalisatie. De beste benadering van \(\mathbf v\) is dan \(\widehat{\mathbf y}=\sum_{i=1}^nd_i\mathbf q_i\), met \(d_i=(\mathbf q_i,\mathbf v)\).</li>
<li>Enkel als je de coördinaten \(c=[c_1\ \cdots\ c_n]^T\) in de oorspronkelijke basis nodig hebt, dus \(\widehat{\mathbf y}=\sum_{i=1}^nc_i\mathbf a_i\), los je het bovendriehoekige stelsel \(\widehat Rc=d\) op, met \(d=[d_1\ \cdots\ d_n]^T\).</li></ul>
<p>Waarom klopt die tweede stap? Uit (3.53) volgt \(\sum_jc_j\mathbf a_j=\sum_j c_j\sum_{i\le j}r_{ij}\mathbf q_i=\sum_i\bigl(\sum_jr_{ij}c_j\bigr)\mathbf q_i\). De coëfficiënt van \(\mathbf q_i\) moet \(d_i\) zijn, dus \(\widehat Rc=d\). Het idee is hetzelfde als bij het oplossen van het kleinste-kwadratenprobleem in §2.4.2 (Opmerking 2.4).</p>
<p><b>Voorbeeld 3.4.</b> We gaan verder met Voorbeeld 3.2. De beste benadering \(g\) van een functie \(f\) door een veelterm van graad drie is</p>
$$g(x)=\sum_{i=1}^4d_iP_{i-1}(x),\qquad d_i=(P_{i-1},f)=\int_{-1}^1P_{i-1}(x)\,f(x)\,\mathrm dx.$$
<p>In de oorspronkelijke basis is</p>
$$g(x)=\sum_{i=1}^4c_ix^{i-1},$$
<p>met \(c=\widehat R^{-1}d\) en \(\widehat R\) uit (3.54). De demo rekent de \(d_k\) uit voor enkele functies.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, beste \(L^2\)-benadering met Legendre-veeltermen</h2>
<p>De beste benadering van graad \(n\) is \(g=\sum_{k=0}^nd_kP_k\) met \(d_k=(P_k,f)\). Verhoog de graad tot er minder dan 1% verloren gaat, dus tot \(\|f-g\|_2^2\le0.01\,\|f\|_2^2\).</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const fs = { abs: [x => Math.abs(x), '|x|'], exp: [x => Math.exp(x), 'eˣ'], runge: [x => 1 / (1 + 25 * x * x), '1/(1 + 25x²)'], sign: [x => (x < 0 ? -1 : x > 0 ? 1 : 0), 'sign(x)'] };
      let fk = 'abs', n = 0;
      const cache = {};
      const info = k => {
        if (cache[k]) return cache[k];
        const dk = Array.from({ length: 16 }, (_, j) => simpson(x => legendreOrtho(j, x) * fs[k][0](x), -1, 1, 4000)), nf = simpson(x => fs[k][0](x) ** 2, -1, 1, 4000);
        const kept = []; let acc = 0; dk.forEach(v => { acc += v * v; kept.push(Math.min(acc, nf)); });
        const need = kept.findIndex(v => v >= 0.99 * nf);
        return (cache[k] = { dk, nf, kept, need });
      };
      const draw = () => {
        const f = fs[fk][0], { dk, nf, kept, need } = info(fk), g = x => { let s = 0; for (let j = 0; j <= n; j++) s += dk[j] * legendreOrtho(j, x); return s; };
        const xs = linspace(-1, 1, 401), ys = xs.map(f), gs = xs.map(g);
        const lo = Math.min(...ys, ...gs), hi = Math.max(...ys, ...gs), pad = 0.1 * (hi - lo || 1);
        const lost = k => Math.max(0, 1 - kept[k] / nf), pct = v => (v < 0.001 ? '< 0.1' : nl(100 * v, v < 0.1 ? 2 : 0)) + '%';
        const W = 560, H = 150, L = 46, T = 10, B = 24, step = (W - L - 6) / 16;
        const py = v => T + (H - T - B) * Math.min(3, -Math.log10(Math.max(v, 1e-3))) / 3;
        let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin:4px auto 0" role="img" aria-label="verloren deel per graad" font-size="11" fill="var(--muted)">`;
        [1, 0.1, 0.01, 0.001].forEach(v => {
          svg += `<line x1="${L}" x2="${W - 6}" y1="${py(v)}" y2="${py(v)}" stroke="${v === 0.01 ? 'var(--ok)' : 'var(--line)'}" stroke-width="${v === 0.01 ? 1.5 : 1}" ${v === 0.01 ? 'stroke-dasharray="5 4"' : ''}/><text x="${L - 6}" y="${py(v) + 4}" text-anchor="end">${100 * v}%</text>`;
        });
        for (let k = 0; k < 16; k++) {
          const x = L + k * step;
          if (k <= n) svg += `<rect x="${x + 4}" y="${py(lost(k))}" width="${step - 8}" height="${Math.max(1, H - B - py(lost(k)))}" rx="2" fill="${lost(k) <= 0.01 ? 'var(--ok)' : 'var(--hot)'}" opacity="${k === n ? 1 : 0.45}"/>`;
          svg += `<text x="${x + step / 2}" y="${H - 8}" text-anchor="middle"${k === n ? ' font-weight="700" fill="var(--ink)"' : ''}>${k}</text>`;
        }
        svg += '</svg>';
        const ok = n === need;
        out.innerHTML = ui.plot({ x: [-1, 1], y: [lo - pad, hi + pad], xlabel: 'x', ylabel: 'y', height: 220, aria: 'f en de beste benadering',
          series: [{ pts: xs.map((x, i) => [x, ys[i]]), color: 'var(--ink)', width: 2, label: 'f(x) = ' + fs[fk][1] }, { pts: xs.map((x, i) => [x, gs[i]]), color: 'var(--accent)', width: 2, label: `g, graad ${n}` }] })
          + `<p class="caption" style="margin:12px 0 0">verloren deel ‖f − g‖² / ‖f‖² per graad</p>` + svg
          + DEMO.note(`Graad ${n}: ${pct(lost(n))} verloren.` + (ok ? ' Dit is de kleinste graad onder 1%.'
            : need >= 0 && n > need ? ` Graad ${need} was al genoeg.`
            : n > 0 && Math.abs(dk[n]) < 5e-12 ? ` Niets gewonnen, want d${n} = 0.`
            : need < 0 && n === 15 ? ' Zelfs graad 15 is niet genoeg.' : ''), ok);
      };
      ui.select(c, 'f', Object.entries(fs).map(([v, [, t]]) => ({ v, t })), v => { fk = v; draw(); }, 'abs');
      const sl = ui.slider(c, { label: 'graad n', min: 0, max: 15, step: 1, value: 0, fmt: v => String(v) }, v => { n = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => { const k = info(fk).need; DEMO.setSlider(sl, k < 0 ? 15 : k); });
      draw();
    }
    add(root, tex`<div class="prose"><ul>
<li><b>\(|x|\):</b> graad 4 volstaat. \(|x|\) is even, dus alle oneven \(d_k\) zijn nul.</li>
<li><b>Graad verhogen</b> voegt enkel een term \(d_{n+1}P_{n+1}\) toe. De vorige \(d_k\) veranderen niet, want de basis is orthonormaal. Het verlies kan dus nooit stijgen.</li>
<li><b>\(\operatorname{sign}(x)\):</b> de sprong maakt de convergentie traag. De \(L^2\)-fout daalt, maar de maximumfout blijft ongeveer 1.</li>
</ul></div>`);
    add(root, tex`<div class="prose"><p>Onthoud ook dat de beste benadering van de norm afhangt. De \(L^2\)-beste constante voor \(x^2\) op \([0,1]\) is \(\tfrac13\), terwijl de maximumnorm \(\tfrac12\) geeft. Kies dus één criterium en hou het vast.</p></div>`);
    ui.quiz(root, { q: String.raw`Je benadert \(f(x)=x^4\) in \(L^2[-1,1]\) met Legendre-veeltermen tot graad 5. Welke coëfficiënten \(d_k\) zijn nul?`,
      opts: [String.raw`\(d_0\), \(d_2\) en \(d_4\)`, String.raw`\(d_1\), \(d_3\) en \(d_5\)`, 'Geen enkele'], correct: 1,
      why: String.raw`\(x^4\) is even en \(P_1\), \(P_3\) en \(P_5\) zijn oneven. Dus is \((P_k,x^4)=\int_{-1}^1P_k(x)\,x^4\,\mathrm dx=0\) voor oneven \(k\). Bovendien ligt \(x^4\) in \(\mathcal P_4\), dus \(g=x^4\) exact.` });
  },
});
