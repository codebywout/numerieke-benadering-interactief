/* =====================================================================
   Hoofdstuk 12 · stap 3: Principal component analysis (§12.3)
   ===================================================================== */
/* symmetrische 2×2 eigenontbinding [[a,b],[b,c]] → λ1 ≥ λ2, v1 */
function eig2sym(a, b, c) {
  const t = (a + c) / 2, dd = Math.hypot((a - c) / 2, b), l1 = t + dd, l2 = t - dd;
  let v = Math.abs(b) > 1e-14 ? [b, l1 - a] : (a >= c ? [1, 0] : [0, 1]);
  const nv = Math.hypot(...v); v = v.map(x => x / nv);
  return { l1, l2, v1: v, v2: [-v[1], v[0]] };
}

lessons.push({
  id: 'h12-pca', title: 'Principal component analysis',
  lead: 'Hoe vat je een tabel met veel kolommen samen in weinig getallen? Zoek de richtingen waarin de rijen het meest van elkaar verschillen, en laat de andere weg.',
  build(root) {
    const T = (x, y, t, kl, an = 'middle', fs = 14) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:${fs}px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
    const stip = (x, y, kl, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${kl}"/>`;
    const lijn = (x1, y1, x2, y2, kl, w = 1.4, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${kl};stroke-width:${w}${dash ? ';stroke-dasharray:' + dash : ''}"/>`;
    const pijl = (x1, y1, x2, y2, kl) => { const l = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / l, b = (y2 - y1) / l; return lijn(x1, y1, x2 - 7 * a, y2 - 7 * b, kl, 3) + `<polygon points="${x2},${y2} ${x2 - 11 * a - 5 * b},${y2 - 11 * b + 5 * a} ${x2 - 11 * a + 5 * b},${y2 - 11 * b - 5 * a}" style="fill:${kl}"/>`; };
    const svg = (h, label, inh, mb = 580) => `<svg viewBox="0 0 540 ${h}" style="width:100%;max-width:${mb}px;display:block;margin:0 auto" role="img" aria-label="${label}">${inh}</svg>`;
    const PT = [[-4, -2], [0, -2], [2, 0], [2, 4]], NM = ['A', 'B', 'C', 'D'];

    /* de vier studenten voor en na centreren, op dezelfde schaal */
    const centreren = () => {
      const u = 12, ruw = (x, y) => [40 + u * x, 210 - u * y], cen = (x, y) => [420 + u * x, 114 - u * y];
      const punten = (f, dx, dy) => PT.map(([a, b], i) => { const [x, y] = f(a + dx, b + dy); return stip(x, y, 'var(--warm)') + T(x + (i === 0 ? -13 : 13), y + 5, NM[i], 'var(--warm)'); }).join('');
      const [mx, my] = ruw(12, 11);
      return svg(240, 'vier punten voor en na centreren', T(140, 16, 'scores', 'var(--ink)') + lijn(40, 210, 240, 210, 'var(--line)') + lijn(40, 210, 40, 30, 'var(--line)') + T(140, 232, 'toets 1', 'var(--muted)', 'middle', 13) + T(48, 38, 'toets 2', 'var(--muted)', 'start', 13)
        + `<path d="M${mx - 6},${my}h12M${mx},${my - 6}v12" style="stroke:var(--accent);stroke-width:2.6"/>` + T(mx - 10, my + 1, 'gemiddelde', 'var(--accent)', 'end', 13) + punten(ruw, 12, 11)
        + T(420, 16, 'na centreren', 'var(--ink)') + lijn(330, 114, 510, 114, 'var(--line)') + lijn(420, 30, 420, 204, 'var(--line)') + `<path d="M414,114h12M420,108v12" style="stroke:var(--accent);stroke-width:2.6"/>` + T(411, 105, '0', 'var(--accent)', 'end', 13) + punten(cen, 0, 0));
    };

    /* dezelfde vier punten, geprojecteerd op drie richtingen */
    const richtingen = () => {
      const q = Math.SQRT1_2, u = 15;
      return svg(212, 'spreiding 8, 24 en 40 langs drie richtingen', [[[-q, q], '8', 'var(--muted)'], [[1, 0], '24', 'var(--muted)'], [[q, q], '40, de grootste', 'var(--accent)']].map(([r, som, kl], i) => {
        const cx = 90 + 180 * i, cy = 98, X = x => (cx + u * x).toFixed(1), Y = y => (cy - u * y).toFixed(1);
        return lijn(X(-5.3 * r[0]), Y(-5.3 * r[1]), X(5.3 * r[0]), Y(5.3 * r[1]), 'var(--accent)', 1.6)
          + PT.map(p => { const c = p[0] * r[0] + p[1] * r[1]; return lijn(X(p[0]), Y(p[1]), X(c * r[0]), Y(c * r[1]), 'var(--muted)', 1.3, '3 3') + stip(X(p[0]), Y(p[1]), 'var(--warm)', 4.5) + stip(X(c * r[0]), Y(c * r[1]), 'var(--accent)', 4.5); }).join('')
          + T(cx, 204, 'spreiding ' + som, kl);
      }).join(''));
    };

    /* elk punt als één getal op de rechte langs v1 */
    const getallenlijn = () => svg(74, 'de vier studenten als één getal langs v1', lijn(50, 40, 490, 40, 'var(--accent)', 1.6) + T(506, 45, 'v₁', 'var(--accent)')
      + [-3, -1, 1, 3].map((p, i) => { const x = 270 + p * 58; return stip(x, 40, 'var(--accent)', 6) + T(x, 24, NM[i], 'var(--warm)') + T(x, 64, nl(p * Math.SQRT2, 2).replace('-', '−'), 'var(--ink)', 'middle', 13); }).join(''), 520);

    /* v1 met en zonder centreren, op een wolk die ver van de oorsprong ligt */
    const vergeten = () => {
      const r = rng(7), th = -60 * Math.PI / 180, ct = Math.cos(th), st = Math.sin(th);
      const pts = Array.from({ length: 60 }, () => { const a = 0.95 * gauss(r), b = 0.32 * gauss(r); return [3.6 + ct * a - st * b, 2.4 + st * a + ct * b]; });
      const mu = [0, 1].map(j => pts.reduce((t, p) => t + p[j], 0) / 60);
      const v = o => { const s = [0, 0, 0]; pts.forEach(p => { const x = p[0] - o[0], y = p[1] - o[1]; s[0] += x * x; s[1] += x * y; s[2] += y * y; }); return eig2sym(...s).v1; };
      const v0 = v([0, 0]).map((x, _, w) => x * Math.sign(w[0])), v1 = v(mu).map((x, _, w) => x * Math.sign(w[0]));
      const X = x => +(90 + 52 * x).toFixed(1), Y = y => +(236 - 48 * y).toFixed(1), S = 50, P2 = (o, d, l) => { const X0 = X(o[0]), Y0 = Y(o[1]); return [X0, Y0, +(X0 + l * d[0] * 52 / S).toFixed(1), +(Y0 - l * d[1] * 48 / S).toFixed(1)]; };
      const a = P2([0, 0], v0, 165), b = P2(mu, v1, 105);
      return svg(256, 'zonder centreren wijst v1 naar de wolk, met centreren langs de wolk', pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.4" style="fill:var(--warm);fill-opacity:.6"/>`).join('') + stip(X(0), Y(0), 'var(--muted)', 4) + T(X(0) - 9, Y(0) + 5, 'oorsprong', 'var(--muted)', 'end', 13)
        + pijl(...a, 'var(--hot)') + pijl(...b, 'var(--accent)') + T(150, 128, 'zonder centreren', 'var(--hot)') + T(b[2] + 12, b[3] + 4, 'met centreren', 'var(--accent)', 'start'));
    };

    /* Voorbeelden 12.2 en 12.3: een wolk van 200 punten met 3, 2 en 1 hoofdrichting(en) */
    const XB = (() => {
      const r = rng(21), nrm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
      const d1 = nrm([1, 0.6, 0.45]), t = [-0.5, 1, 0.1], p = dotv(t, d1), d2 = nrm(t.map((x, i) => x - p * d1[i]));
      const d3 = [d1[1] * d2[2] - d1[2] * d2[1], d1[2] * d2[0] - d1[0] * d2[2], d1[0] * d2[1] - d1[1] * d2[0]];
      const raw = Array.from({ length: 200 }, () => { const a = 2.2 * gauss(r), b = 0.9 * gauss(r), c = 0.25 * gauss(r); return [0, 1, 2].map(i => a * d1[i] + b * d2[i] + c * d3[i]); });
      const mu = [0, 1, 2].map(j => raw.reduce((q, x) => q + x[j], 0) / 200);
      return raw.map(x => x.map((v, j) => v - mu[j]));
    })();
    const SB = svdJacobi(XB), tot = SB.s.reduce((q, v) => q + v * v, 0), deel = k => nl(100 * SB.s.slice(0, k).reduce((q, v) => q + v * v, 0) / tot, 0);
    const wolken = () => {
      const f = 75 * Math.PI / 180, el = 25 * Math.PI / 180, KL = ['var(--accent)', 'var(--ok)', 'var(--hot)'];
      const P3 = (x, cx) => { const a = Math.cos(f) * x[0] + Math.sin(f) * x[1], b = -Math.sin(f) * x[0] + Math.cos(f) * x[1]; return [+(cx + 14 * a).toFixed(1), +(98 - 14 * (x[2] * Math.cos(el) - b * Math.sin(el))).toFixed(1)]; };
      return svg(222, 'een puntenwolk in de ruimte, in een vlak en op een rechte', [[3, 'X'], [2, 'X₂, een vlak'], [1, 'X₁, een rechte']].map(([k, naam], i) => {
        const cx = 90 + 180 * i, M = lowRank(SB, k);
        const hoek = (a, b) => P3([0, 1, 2].map(q => a * SB.V[q][0] + b * SB.V[q][1]), cx).join();
        return (k === 2 ? `<polygon points="${hoek(-6, -2.8)} ${hoek(6, -2.8)} ${hoek(6, 2.8)} ${hoek(-6, 2.8)}" style="fill:var(--accent);fill-opacity:.12;stroke:var(--accent);stroke-opacity:.5"/>` : '') + M.map(x => { const [a, b] = P3(x, cx); return `<circle cx="${a}" cy="${b}" r="2" style="fill:var(--warm);fill-opacity:.7"/>`; }).join('')
          + [0, 1, 2].slice(0, k).map(j => { const s = j === 0 ? Math.sign(SB.V[0][0]) : Math.sign(SB.V[j === 1 ? 1 : 2][j]), L = [6.6, 3.4, 2.6][j], o = P3([0, 0, 0], cx), e = P3([0, 1, 2].map(q => s * L * SB.V[q][j]), cx), l = Math.hypot(e[0] - o[0], e[1] - o[1]); return pijl(...o, ...e, KL[j]) + T((e[0] + 13 * (e[0] - o[0]) / l).toFixed(1), (e[1] + 13 * (e[1] - o[1]) / l + 5).toFixed(1), 'v' + '₁₂₃'[j], KL[j]); }).join('')
          + T(cx, 194, naam, 'var(--ink)') + T(cx, 214, `${deel(k)}% behouden`, 'var(--muted)', 'middle', 13);
      }).join(''));
    };

    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>Vier studenten maken twee toetsen. Wie goed scoort op de ene, scoort meestal ook goed op de andere. De twee scores zeggen dus deels hetzelfde.</p>
<p><b>Principal component analysis</b> (PCA) zoekt één nieuw getal per student dat zo veel mogelijk van de verschillen bewaart.</p>
<h2>De data klaarzetten</h2>
<p>Zet de scores in een datamatrix. Elke rij is een student, elke kolom een toets. Trek dan van elke kolom haar gemiddelde af, hier \(12\) en \(11\). Dat heet <b>centreren</b>:</p>
$$\begin{matrix}A\\B\\C\\D\end{matrix}\begin{bmatrix}8&9\\12&9\\14&11\\14&15\end{bmatrix}\quad\longrightarrow\quad X=\begin{bmatrix}-4&-2\\0&-2\\2&0\\2&4\end{bmatrix}$$
<figure class="fig-plot">${centreren()}</figure>
<p>De punten verschuiven samen. Hun onderlinge ligging verandert niet.</p>
<p>In het algemeen heb je \(m\) experimenten (rijen) en \(n\) metingen per experiment (kolommen), met \(m\ge n\):</p>
$$X=\begin{bmatrix}x_1^{(1)}&x_2^{(1)}&\cdots&x_n^{(1)}\\x_1^{(2)}&x_2^{(2)}&\cdots&x_n^{(2)}\\\vdots&\vdots&&\vdots\\x_1^{(m)}&x_2^{(m)}&\cdots&x_n^{(m)}\end{bmatrix}$$
<p>Rij \(i\) schrijf je als kolomvector \(x^{(i)}\). Dat is één punt in \(\mathbb R^n\). Alle rijen samen vormen een puntenwolk.</p>
<p><b>Veronderstelling 12.1.</b> Het (sample)gemiddelde van elke kolom van \(X\) is nul.</p>
<h2>Welke richting is de beste?</h2>
<p>Kies een richting \(r\) met lengte 1. Projecteer elk punt loodrecht op de rechte in die richting. De plaats van punt \(i\) op die rechte is het getal \(r^Tx^{(i)}\).</p>
<p>Hoe verder de projecties (blauw) uit elkaar liggen, hoe meer je van de verschillen bewaart:</p><figure class="fig-plot">${richtingen()}</figure>
<p>De spreiding meet je met de som van de kwadraten. Voor de schuine richting rechts, \(r=\frac1{\sqrt2}(1,1)^T\):</p>
$$Xr=\begin{bmatrix}-4&-2\\0&-2\\2&0\\2&4\end{bmatrix}\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}=\frac1{\sqrt2}\begin{bmatrix}-6\\-2\\2\\6\end{bmatrix}$$
$$\|Xr\|_2^2=\tfrac12(36+4+4+36)=40$$
<p>In het algemeen is de spreiding</p>
$$\sum_{i=1}^m\bigl(r^Tx^{(i)}\bigr)^2=\|Xr\|_2^2=r^TX^TXr.$$
<p>Omdat het gemiddelde nul is, is dit op een vaste factor na de (sample)variantie.</p>
<h2>De hoofdrichtingen</h2>
<p>De <b>eerste hoofdrichting</b> \(r_1\), of principal component, is de richting met de grootste spreiding:</p>
$$r_1=\operatorname*{argmax}_{\|r\|_2=1}\|Xr\|_2^2=\operatorname*{argmax}_{\|r\|_2=1}r^TX^TXr$$
<p>Je hoeft niet te zoeken. <b>Het is \(v_1\), de eerste rechter singuliere vector van \(X\)</b>, en de spreiding is \(\sigma_1^2\).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> De gecentreerde scores \(X\). Zoek de hoofdrichtingen.</p>
<h4>1. Bereken \(X^TX\)</h4>
$$\begin{bmatrix}-4&0&2&2\\-2&-2&0&4\end{bmatrix}\begin{bmatrix}-4&-2\\0&-2\\2&0\\2&4\end{bmatrix}=\begin{bmatrix}24&16\\16&24\end{bmatrix}$$
<h4>2. Zoek de eigenwaarden en eigenvectoren</h4>
$$\begin{bmatrix}24&16\\16&24\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=40\begin{bmatrix}1\\1\end{bmatrix},\qquad\begin{bmatrix}24&16\\16&24\end{bmatrix}\begin{bmatrix}-1\\1\end{bmatrix}=8\begin{bmatrix}-1\\1\end{bmatrix}$$
<p>Dus \(\sigma_1^2=40\) en \(\sigma_2^2=8\). Geef de vectoren lengte 1:</p>
$$v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad v_2=\frac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix}$$
<p><b>Besluit.</b> Langs \(v_1\) is de spreiding 40, langs \(v_2\) nog 8. Dat zijn de richtingen rechts en links in de figuur.</p></div><div class="prose">
<h3>Waarom is het \(v_1\)?</h3>
<p>Schrijf \(r\) in de basis van de rechter singuliere vectoren: \(r=Vy\). Met \(X=U\Sigma V^T\) wordt de spreiding</p>
$$r^TX^TXr=y^T\Sigma^T\Sigma y=\sigma_1^2y_1^2+\sigma_2^2y_2^2+\dots+\sigma_n^2y_n^2.$$
<p>In het voorbeeld is dat \(40y_1^2+8y_2^2\). Omdat \(V\) orthogonaal is, heeft \(y\) ook lengte 1, dus \(y_1^2+y_2^2=1\). Je verdeelt dus een gewicht van 1 over 40 en 8. Het meeste krijg je met <b>alles op 40</b>:</p>
$$\hat y=\begin{bmatrix}1&0&\cdots&0\end{bmatrix}^T\quad\Rightarrow\quad r_1=V\hat y=v_1$$
<h3>De volgende richtingen</h3>
<p>De <b>tweede hoofdrichting</b> \(r_2\) heeft de grootste spreiding van alle richtingen loodrecht op \(v_1\):</p>
$$r_2=\operatorname*{argmax}_{\|r\|_2=1,\ r^Tv_1=0}r^TX^TXr$$
<p>Loodrecht op \(v_1\) betekent \(y_1=0\). Leg dan alles op \(\sigma_2^2\): \(\tilde y=(0,1,0,\dots,0)^T\), dus \(r_2=v_2\). Een gelijkaardig probleem zag je bij graafpartitionering.</p>
<p>Zo ga je verder. De hoofdrichtingen zijn, van meest naar minst belangrijk, \(v_1,v_2,v_3,\dots\)</p>
<h3>Waarom eerst centreren?</h3>
<p>Zonder centreren meet \(\|Xr\|_2^2\) vooral hoe ver de wolk van de oorsprong ligt. De eerste richting wijst dan ongeveer <b>naar</b> de wolk, in plaats van <b>langs</b> de wolk:</p><figure class="fig-plot">${vergeten()}</figure>
<h2>Minder getallen per punt</h2>
<p>Gebruik nu de hoofdrichtingen als nieuwe assen. Student A heeft langs \(v_1\) en \(v_2\) de coördinaten</p>
$$v_1^Tx^{(1)}=\frac{-4-2}{\sqrt2}\approx-4.24,\qquad v_2^Tx^{(1)}=\frac{4-2}{\sqrt2}\approx1.41.$$
<p><b>Laat de tweede weg.</b> Elke student krijgt dan nog één getal, de plaats langs \(v_1\):</p><figure class="fig-plot">${getallenlijn()}</figure>
<p>Dat getal is een <b>virtuele feature</b>. Het staat in geen enkele kolom, maar is een combinatie van de twee toetsen. Hier zegt het hoe sterk de student over beide toetsen samen is.</p>
<p>Wil je terug naar twee scores, vermenigvuldig dan met \(v_1^T\):</p>
$$X_1^{\mathrm{swo}}=Xv_1v_1^T=\frac1{\sqrt2}\begin{bmatrix}-6\\-2\\2\\6\end{bmatrix}\frac1{\sqrt2}\begin{bmatrix}1&1\end{bmatrix}=\begin{bmatrix}-3&-3\\-1&-1\\1&1\\3&3\end{bmatrix}$$
<p>Vergelijk met \(X\): elke score zit er 1 naast. Je bewaart \(\frac{40}{40+8}\approx83\%\) van de spreiding.</p>
<h3>In het algemeen</h3>
<p>De coördinaten staan al in de SVD. Uit \(X=U\Sigma V^T\) volgt</p>
$$\begin{bmatrix}x^{(1)}&\cdots&x^{(m)}\end{bmatrix}=X^T=\sum_{i=1}^nv_i\sigma_iu_i^T. \tag{12.9}$$
<p>Kolom \(j\) daarvan is punt \(j\):</p>
$$\begin{aligned}x^{(j)}&=(\sigma_1u_{1j})v_1+(\sigma_2u_{2j})v_2+\dots\\&\quad+(\sigma_nu_{nj})v_n,\qquad j=1,\dots,m\end{aligned} \tag{12.10}$$
<p>Hier is \(u_{ij}\) het \(j\)-de element van \(u_i\). De coördinaat van punt \(j\) langs \(v_i\) is dus \(\sigma_iu_{ij}\). Elke \(u_i\) heeft lengte 1, dus \(\sigma_i\) zegt hoe belangrijk richting \(v_i\) is.</p>
<p>Hou enkel de eerste \(k\) termen, met \(k\lt n\). Elk punt heeft dan \(k\) getallen in plaats van \(n\). Dat is precies de <b>afgeknotte SVD</b> uit de vorige les: \(X\approx X_k^{\mathrm{swo}}\).</p>
<h2>Voorbeelden 12.2 en 12.3, een wolk in de ruimte</h2>
<p>De cursus neemt 200 punten met elk 3 getallen, dus \(X\in\mathbb R^{200\times3}\). Hieronder een eigen wolk van dezelfde grootte. Je houdt eerst alle richtingen, dan twee, dan één:</p><figure class="fig-plot">${wolken()}</figure>
<p>Zonder \(v_3\) liggen alle punten in het vlak \(\langle v_1,v_2\rangle\), en je verliest bijna niets. Met enkel \(v_1\) liggen ze op een rechte.</p>
<h2>Waarom is dat nuttig?</h2>
<p>Je wil een grootheid \(y\) voorspellen uit \(n\) metingen, dus je zoekt een functie \(y=f(x_1,\dots,x_n)\). Hoe meer veranderlijken, hoe meer trainingsdata je nodig hebt, soms exponentieel veel.</p>
<p>Vaak hangen de metingen samen. Dan volstaan enkele hoofdrichtingen. Met één richting zoek je nog maar een functie van één veranderlijke: \(y=F(w)\), met \(w=v_1^Tx\).</p></div>`);
    ui.quiz(root, { q: 'Een gecentreerde datamatrix heeft singuliere waarden 4, 2 en 1. Welk deel van de spreiding behoudt PCA met twee richtingen?',
      opts: ['20/21', '6/7', '2/3', '16/21'], correct: 0,
      why: 'De spreiding langs vᵢ is σᵢ². Twee richtingen behouden (16 + 4)/(16 + 4 + 1) = 20/21, ongeveer 95%.' });
  },
});
