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
  lead: 'PCA zoekt in een puntenwolk de richtingen met de grootste spreiding. Na centreren zijn dat de rechter singuliere vectoren van de datamatrix; afkappen van de SVD is dimensiereductie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Opzet</h2>
<p>Een <b>datamatrix</b> \(X\in\mathbb R^{m\times n}\), \(m\ge n\), heeft per rij een experiment (individu, patiënt, sample) en per kolom een gemeten grootheid (sensor, feature). Rij \(i\) is \(x^{(i)}=(x_1^{(i)},\dots,x_n^{(i)})^T\): een punt in \(\mathbb R^n\). De \(m\) rijen vormen een puntenwolk.</p></div>`);
    add(root, B('definitie', ': veronderstelling 12.1', tex`<p>Het (sample)gemiddelde van elke kolom van \(X\) is nul.</p><p>Daaraan voldoe je altijd door van elke kolom haar gemiddelde af te trekken (centreren).</p>`));
    add(root, B('praktijk', ': centreren is niet hetzelfde als schalen', tex`<p>PCA is gevoelig voor de eenheden van de features. Als de ene kolom bijvoorbeeld in millimeters en de andere in meters staat, kan de eerste door haar grotere getallen de hoofdrichting overheersen. Als de schaal van de features inhoudelijk niet vergelijkbaar is, standaardiseer je vaak elke gecentreerde kolom ook door haar standaardafwijking te delen.</p>
<p>Dat verandert de vraag die PCA beantwoordt: op de gestandaardiseerde data zoek je richtingen met grote spreiding in <em>standaardafwijkingen</em>, niet in de oorspronkelijke eenheden. Schalen is dus een modelkeuze; het volgt niet automatisch uit de definitie van PCA in dit hoofdstuk.</p>`));
    add(root, tex`<div class="prose"><h2>De hoofdrichtingen</h2>
<p>Een richting is een \(r\in\mathbb R^n\) met \(\|r\|_2=1\). De projectie van punt \(i\) op \(\langle r\rangle\) is \((r^Tx^{(i)})r\), op afstand \(r^Tx^{(i)}\) van de oorsprong.</p>
<p><b>Eerste richting.</b> De richting met maximale (sample)variantie:</p>
$$\begin{aligned}r_1&=\operatorname*{argmax}_{\|r\|_2=1}\sum_{i=1}^m(r^Tx^{(i)})^2\\&=\operatorname*{argmax}_{\|r\|_2=1}\|Xr\|_2^2=\operatorname*{argmax}_{\|r\|_2=1}r^TX^TXr.\end{aligned}$$
<p>Met \(X=U\Sigma V^T\) en \(r=Vy\) (dan \(\|y\|_2=\|r\|_2=1\)) wordt dat</p>
$$\hat y=\operatorname*{argmax}_{\|y\|_2=1}y^T\Sigma^T\Sigma y=\operatorname*{argmax}_{\|y\|_2=1}\sum_i\sigma_i^2y_i^2,$$
<p>met oplossing \(\hat y=e_1\), dus \(r_1=v_1\). De getallen \(v_1^Tx^{(i)}\) zijn de waarden van een <b>virtuele feature</b>: de lineaire combinatie van de oorspronkelijke features met de grootste variantie.</p>
<p><b>Tweede richting.</b> Maximale variantie loodrecht op \(r_1\):</p>
$$r_2=\operatorname*{argmax}_{\|r\|_2=1,\ r^Tv_1=0}r^TX^TXr.$$
<p>Met \(r=Vy\) wordt de nevenvoorwaarde \(y_1=0\), dus \(\tilde y=e_2\) en \(r_2=v_2\). (Hetzelfde soort probleem als bij graafpartitionering in §8.3.) Zo verder: de <b>principal components</b> zijn, in afnemend belang, \(v_1,v_2,v_3,\dots\), en de variantie langs \(v_i\) is \(\sigma_i^2\) (gedeeld door \(m\) of \(m-1\) voor de sample-variantie).</p></div>`);
    add(root, B('voorbeeld', ': PCA, eerst centreren', tex`<p><b>Gegeven.</b> \(X\) met rijen \((1,3)\), \((2,1)\), \((3,2)\).</p>
<h4>1. Centreren</h4>
<p>De kolomgemiddelden zijn \((2,2)\), dus \(X_c\) heeft rijen \((-1,1)\), \((0,-1)\), \((1,0)\).</p>
<h4>2. Xcᵀ Xc</h4>
<p>\(X_c^TX_c\) heeft rijen \((2,-1)\) en \((-1,2)\): eigenwaarden \(\sigma_1^2=3\) en \(\sigma_2^2=1\), met \(v_1=(1,-1)^T/\sqrt2\) en \(v_2=(1,1)^T/\sqrt2\).</p>
<h4>3. Aandeel</h4>
<p>De eerste component vangt \(3/(3+1)=75\%\) van \(\|X_c\|_F^2=4\).</p>
<p><b>Besluit.</b> De punten liggen vooral langs de richting \((1,-1)\).</p>`));
    add(root, B('voorbeeld', ': scores en reconstructie', tex`<p><b>Gegeven.</b> Dezelfde \(X_c\).</p>
<p>De <b>scores</b>, de coördinaten in de basis \(\{v_1,v_2\}\), zijn de kolommen van \(X_c[v_1\ v_2]\):</p>
$$X_cv_1=\tfrac1{\sqrt2}(-2,1,1)^T,\qquad X_cv_2=\tfrac1{\sqrt2}(0,-1,1)^T.$$
<p>Controle: \(\|X_cv_1\|^2=6/2=3=\sigma_1^2\) en \(\|X_cv_2\|^2=2/2=1=\sigma_2^2\). Projectie op enkel \(v_1\) geeft \(X_cv_1v_1^T\), met rijen \((-1,1)\), \((\tfrac12,-\tfrac12)\), \((\tfrac12,-\tfrac12)\); dat behoudt 75% van de variantie.</p>
<p><b>Besluit.</b> PCA is de SVD van de gecentreerde datamatrix; afkappen is dimensiereductie.</p>`));
    add(root, B('letop', ': zonder centreren', tex`<p>Voor de ruwe \(X\) hierboven heeft \(X^TX\) rijen \((14,11)\) en \((11,14)\): eigenwaarden 25 en 3, met \(v_1=(1,1)^T/\sqrt2\). Dat is de richting van het gemiddelde \((2,2)\): de "variantie" 25 meet vooral de afstand tot de oorsprong, niet de spreiding tussen de rijen. Na centreren was de hoofdrichting \((1,-1)^T/\sqrt2\), loodrecht daarop. Veronderstelling 12.1 is essentieel.</p>`));

    const d = ui.demo(root, 'PCA', 'Hoofdrichtingen van een puntenwolk',
      tex`Een wolk van 60 punten met gemiddelde \((3,2)\). Draai en rek de wolk, en vergelijk PCA met en zonder centreren. De pijlen zijn \(2\sigma_iv_i/\sqrt m\) (twee standaardafwijkingen); met "projectie" zie je \(X_1^{\mathrm{swo}}\): elk punt vervangen door zijn component langs \(v_1\).`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let ang = 30, ratio = 3, cen = 'ja', proj = 'nee';
    const base = (() => { const r = rng(7); return Array.from({ length: 60 }, () => [gauss(r), gauss(r)]); })();
    const draw = () => {
      const th = ang * Math.PI / 180, ct = Math.cos(th), st = Math.sin(th), m = base.length;
      const pts = base.map(([a, b]) => [3 + ct * ratio * 0.5 * a - st * 0.5 * b, 2 + st * ratio * 0.5 * a + ct * 0.5 * b]);
      const mu = [pts.reduce((s, p) => s + p[0], 0) / m, pts.reduce((s, p) => s + p[1], 0) / m];
      const o = cen === 'ja' ? mu : [0, 0], Xc = pts.map(p => [p[0] - o[0], p[1] - o[1]]);
      const E = eig2sym(Xc.reduce((s, p) => s + p[0] * p[0], 0), Xc.reduce((s, p) => s + p[0] * p[1], 0), Xc.reduce((s, p) => s + p[1] * p[1], 0));
      const s1 = Math.sqrt(E.l1 / m), s2 = Math.sqrt(Math.max(E.l2, 0) / m);
      const S = 300, R = 4.6, X = x => S / 2 + (x - 2.4) / R * (S / 2), Y = y => S / 2 - (y - 1.7) / R * (S / 2);
      let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="puntenwolk met hoofdrichtingen"><defs><clipPath id="h12pc"><rect width="${S}" height="${S}"/></clipPath></defs><g clip-path="url(#h12pc)">`
        + `<defs><marker id="h12pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`
        + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
        + `<text x="${X(0) + 3}" y="${Y(0) + 12}" style="font-size:10px;fill:var(--muted)">0</text>`;
      const L = 12;
      svg += `<line x1="${X(o[0] - L * E.v1[0])}" y1="${Y(o[1] - L * E.v1[1])}" x2="${X(o[0] + L * E.v1[0])}" y2="${Y(o[1] + L * E.v1[1])}" style="stroke:var(--accent);stroke-opacity:0.35;stroke-dasharray:4 3"/>`;
      Xc.forEach((p, i) => {
        const sc = p[0] * E.v1[0] + p[1] * E.v1[1], q = [o[0] + sc * E.v1[0], o[1] + sc * E.v1[1]];
        if (proj === 'ja') svg += `<line x1="${X(pts[i][0]).toFixed(1)}" y1="${Y(pts[i][1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}" style="stroke:var(--muted);stroke-opacity:0.5"/><circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.6" style="fill:var(--accent)"/>`;
        svg += `<circle cx="${X(pts[i][0]).toFixed(1)}" cy="${Y(pts[i][1]).toFixed(1)}" r="2.6" style="fill:var(--warm);fill-opacity:${proj === 'ja' ? 0.45 : 0.9}"/>`;
      });
      const arr = (v, s, col, t) => `<line x1="${X(o[0])}" y1="${Y(o[1])}" x2="${X(o[0] + s * v[0]).toFixed(1)}" y2="${Y(o[1] + s * v[1]).toFixed(1)}" style="stroke:${col};stroke-width:2.6" marker-end="url(#h12pa)"/><text x="${(X(o[0] + 1.15 * s * v[0]) + 3).toFixed(1)}" y="${(Y(o[1] + 1.15 * s * v[1]) + 4).toFixed(1)}" style="font-size:12px;fill:${col}">${t}</text>`;
      svg += arr(E.v1, 2 * s1, 'var(--accent)', 'v₁') + arr(E.v2, Math.max(2 * s2, 0.25), 'var(--hot)', 'v₂');
      svg += `<circle cx="${X(mu[0])}" cy="${Y(mu[1])}" r="4" style="fill:none;stroke:var(--ink);stroke-width:1.5"/></g></svg>`;
      const share = E.l1 / (E.l1 + E.l2), truth = [ct, st], cosang = Math.abs(E.v1[0] * truth[0] + E.v1[1] * truth[1]);
      out.innerHTML = svg + `<p class="caption">○ = gemiddelde; ${cen === 'ja' ? 'pijlen vanuit het gemiddelde (gecentreerd)' : 'pijlen vanuit de oorsprong (niet gecentreerd)'}</p>`
        + `<div class="readout"><span class="chip"><b>σ₁², σ₂²</b>${nl(E.l1, 1)}, ${nl(E.l2, 1)}</span><span class="chip ${share > 0.9 ? 'good' : ''}"><b>aandeel v₁</b>${nl(100 * share, 1)}%</span><span class="chip"><b>v₁</b>(${nl(E.v1[0], 3)}, ${nl(E.v1[1], 3)})</span><span class="chip ${cosang < 0.95 ? 'warn' : 'good'}"><b>hoek met de echte lange as</b>${nl(Math.acos(Math.min(1, cosang)) * 180 / Math.PI, 1)}°</span></div>`;
    };
    ui.slider(c, { label: 'hoek (°)', min: -90, max: 90, step: 5, value: ang, fmt: v => v }, v => { ang = v; draw(); });
    ui.slider(c, { label: 'uitrekking', min: 1, max: 5, step: 0.25, value: ratio, fmt: v => nl(v, 2) }, v => { ratio = v; draw(); });
    ui.select(c, 'centreren', [{ v: 'ja', t: 'ja (veronderstelling 12.1)' }, { v: 'nee', t: 'nee' }], v => { cen = v; draw(); }, cen);
    ui.select(c, 'projectie k = 1', [{ v: 'nee', t: 'uit' }, { v: 'ja', t: 'aan' }], v => { proj = v; draw(); }, proj);
    draw();
    ui.info(d, 'Gecentreerd volgt v₁ de lange as van de wolk. Zet centreren uit en draai de wolk naar −60°: v₁ wijst dan grotendeels naar het gemiddelde (3, 2) en niet langs de spreiding; het "aandeel" lijkt groot, maar meet vooral de afstand tot de oorsprong. Met uitrekking 1 is de wolk rond en is v₁ toevallig: σ₁ ≈ σ₂ en de richting is slecht bepaald.');

    add(root, tex`<div class="prose"><h2>Coördinaten en dimensiereductie</h2>
<p>In Voorbeeld 12.2 van de cursus is \(X\in\mathbb R^{200\times3}\), een puntenwolk in 3D met drie hoofdrichtingen. Uit de SVD van \(X\) volgt</p>
$$[x^{(1)}\ \cdots\ x^{(m)}]=X^T=\sum_{i=1}^nv_i\sigma_iu_i^T, \tag{12.9}$$
<p>dus voor elk datapunt</p>
$$\begin{aligned}x^{(j)}&=\sigma_1(u_1)_jv_1+\sigma_2(u_2)_jv_2+\dots\\&\quad+\sigma_n(u_n)_jv_n,\qquad j=1,\dots,m.\end{aligned} \tag{12.10}$$
<p>De linker singuliere vectoren, gewogen met de singuliere waarden, geven de coördinaten van de punten in de basis \(\{v_1,\dots,v_n\}\). (De cursus schrijft \(u_{ij}\) voor het \(j\)-de element van \(u_i\).) Omdat \(\|u_i\|_2=1\), meet \(\sigma_i\) hoe groot de coördinaten langs \(v_i\) gemiddeld zijn.</p>
<p>Dimensiereductie: hou enkel de eerste \(k\lt n\) termen in (12.9)–(12.10). Dat is precies de afgeknotte SVD \(X\approx X_k^{\mathrm{swo}}\). Voorbeeld 12.3 toont \(X_2^{\mathrm{swo}}\) (punten in het vlak \(\langle v_1,v_2\rangle\)) en \(X_1^{\mathrm{swo}}\) (punten op de rechte \(\langle v_1\rangle\)).</p>
<p><b>Toepassing.</b> Wil je een grootheid \(y=f(x_1,\dots,x_n)\) voorspellen, dan groeit de benodigde hoeveelheid trainingsdata snel (soms exponentieel) met \(n\). Liggen de metingen bij benadering in een laag-dimensionale deelruimte, dan volstaat een functie \(y=F(w)\) van de weinige componenten \(w=v_1^Tx,\dots\); in Voorbeeld 12.3 (rechts) een functie van één veranderlijke.</p></div>`);
    ui.quiz(root, { q: 'Een gecentreerde datamatrix heeft singuliere waarden 4, 2, 1. Welk deel van de totale variantie behoudt PCA met k = 2?',
      opts: ['20/21', '6/7', '2/3', '16/21'], correct: 0,
      why: 'De variantie langs vᵢ is evenredig met σᵢ²: (16 + 4)/(16 + 4 + 1) = 20/21 ≈ 95%.' });
  },
  kern: [
    tex`Centreer eerst (veronderstelling 12.1); daarna zijn de hoofdrichtingen de rechter singuliere vectoren \(v_1,v_2,\dots\) van \(X\).`,
    tex`\(r_1=\operatorname{argmax}_{\|r\|=1}\|Xr\|_2^2=v_1\); \(r_2\) idem met \(r\perp v_1\), enz.; variantie langs \(v_i\) evenredig met \(\sigma_i^2\).`,
    tex`Coördinaten: \(x^{(j)}=\sum_i\sigma_i(u_i)_jv_i\) (12.10); scores \(=XV=U\Sigma\).`,
    tex`Dimensiereductie = afgeknotte SVD \(X_k^{\mathrm{swo}}\); aandeel variantie \(\sum_{i\le k}\sigma_i^2/\sum_i\sigma_i^2\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Centreer \(X\) met rijen \((0,2)\), \((2,0)\), \((4,4)\) en bepaal het percentage variantie van de eerste principal component.</p>`,
      a: tex`<p>Gemiddelde \((2,2)\); \(X_c\) heeft rijen \((-2,0)\), \((0,-2)\), \((2,2)\). \(X_c^TX_c\) heeft rijen \((8,4)\) en \((4,8)\): eigenwaarden 12 en 4. Eerste PC \(v_1=(1,1)^T/\sqrt2\) met \(12/16=75\%\).</p>` },
    { t: 'reken', q: tex`<p>Geef voor dezelfde \(X_c\) de scores langs \(v_1\) en de rang-1-reconstructie van het derde punt.</p>`,
      a: tex`<p>\(X_cv_1=\tfrac1{\sqrt2}(-2,-2,4)^T\); kwadraatsom \(24/2=12=\sigma_1^2\). Derde punt: \(\tfrac4{\sqrt2}v_1=(2,2)\), plus het gemiddelde \((2,2)\) geeft \((4,4)\): exact, want \((2,2)\) ligt langs \(v_1\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom is \(r_1=v_1\)? Gebruik de SVD.</p>`,
      a: tex`<p>\(\|Xr\|^2=\|U\Sigma V^Tr\|^2\) \(=\|\Sigma y\|^2=\sum\sigma_i^2y_i^2\) met \(y=V^Tr\), \(\|y\|=1\). Dit is maximaal als al het gewicht op de grootste \(\sigma_1\) ligt: \(y=e_1\), \(r=Ve_1=v_1\).</p>` },
    { t: 'begrip', q: tex`<p>Wat loopt er mis als je de kolommen niet centreert?</p>`,
      a: tex`<p>Dan meet \(\|Xr\|^2\) ook de afstand van de punten tot de oorsprong. Ligt het gemiddelde ver van de oorsprong, dan wijst \(v_1\) vooral naar het gemiddelde, en niet langs de spreiding tussen de punten (zie het voorbeeld met eigenwaarden 25 en 3).</p>` },
    { t: 'examen', q: tex`<p>Leid (12.9) en (12.10) af uit de SVD en leg uit hoe je ermee de dimensie van een dataset reduceert.</p>`,
      a: tex`<p>\(X=U\Sigma V^T=\sum\sigma_iu_iv_i^T\), dus \(X^T=\sum v_i\sigma_iu_i^T\); kolom \(j\) daarvan is \(x^{(j)}=\sum_i\sigma_i(u_i)_jv_i\). Hou enkel \(i\le k\): elk punt wordt beschreven door \(k\) coördinaten \(\sigma_i(u_i)_j\) in plaats van \(n\), en de fout is die van de afgeknotte SVD, \(\sqrt{\sum_{i>k}\sigma_i^2}\) in Frobenius-norm.</p>` },
  ],
});
