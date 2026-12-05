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
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een datamatrix is een tabel. Elke rij is één meting, bijvoorbeeld één patiënt. Elke kolom is één gemeten grootheid, bijvoorbeeld lengte of gewicht. Een rij is dus een punt in een ruimte met evenveel dimensies als er kolommen zijn. Alle rijen samen vormen een puntenwolk.</p>
<p>Zo'n wolk is zelden een ronde bol. Meestal is hij langgerekt, want gemeten grootheden hangen vaak samen. Lange mensen zijn bijvoorbeeld meestal ook zwaarder. In één richting liggen de punten dan ver uit elkaar, in een andere richting nauwelijks.</p>
<p>PCA zoekt die richtingen. De eerste hoofdrichting is de richting waarin de punten het meest van elkaar verschillen. De tweede staat daar loodrecht op en vangt de grootste spreiding die nog overblijft. Zo ga je verder tot je een volledige nieuwe basis hebt.</p>
<p>Is de spreiding in de laatste richtingen klein, dan laat je die richtingen weg. Elk punt beschrijf je dan met minder getallen. Dat heet dimensiereductie. Je hebt er niets nieuws voor nodig. De hoofdrichtingen zijn de rechter singuliere vectoren uit les 1, en weglaten is de afgeknotte SVD uit les 2.</p>
<p>Eén voorwaarde is belangrijk. Trek eerst van elke kolom haar gemiddelde af. Anders meet je niet hoe de punten onderling verschillen, maar hoe ver ze van de oorsprong liggen.</p></div>`);
    add(root, tex`<div class="prose"><h2>Opzet</h2>
<p>Een <b>datamatrix</b> \(X\in\mathbb R^{m\times n}\), \(m\ge n\), heeft per rij een experiment (individu, patiënt, sample) en per kolom een gemeten grootheid (sensor, feature). Rij \(i\) is \(x^{(i)}=(x_1^{(i)},\dots,x_n^{(i)})^T\): een punt in \(\mathbb R^n\). De \(m\) rijen vormen een puntenwolk.</p></div>`);
    add(root, B('definitie', ': veronderstelling 12.1', tex`<p>Het (sample)gemiddelde van elke kolom van \(X\) is nul.</p><p>Daaraan voldoe je altijd door van elke kolom haar gemiddelde af te trekken (centreren).</p>`));
    add(root, B('praktijk', ': centreren is niet hetzelfde als schalen', tex`<p>PCA is gevoelig voor de eenheden van de features. Als de ene kolom bijvoorbeeld in millimeters en de andere in meters staat, kan de eerste door haar grotere getallen de hoofdrichting overheersen. Als de schaal van de features inhoudelijk niet vergelijkbaar is, standaardiseer je vaak elke gecentreerde kolom ook door haar standaardafwijking te delen.</p>
<p>Dat verandert de vraag die PCA beantwoordt: op de gestandaardiseerde data zoek je richtingen met grote spreiding in <em>standaardafwijkingen</em>, niet in de oorspronkelijke eenheden. Schalen is dus een modelkeuze; het volgt niet automatisch uit de definitie van PCA in dit hoofdstuk.</p>`));
    add(root, tex`<div class="prose"><h2>Spreiding meten langs één richting</h2>
<p>Kies een richting r, een vector met lengte 1. Projecteer elk punt loodrecht op de rechte door de oorsprong in die richting. Het getal \(r^Tx^{(i)}\) zegt waar punt i op die rechte terechtkomt. Liggen die getallen ver uit elkaar, dan is de spreiding langs r groot. Omdat de data gecentreerd zijn, is het gemiddelde van die getallen nul. De spreiding meet je dus met hun kwadratensom.</p>
$$\sum_{i=1}^m\bigl(r^Tx^{(i)}\bigr)^2=\|Xr\|_2^2.$$
<p>PCA vraagt nu eenvoudig: voor welke richting is dit getal het grootst? Probeer het eerst zelf in de demo hieronder.</p></div>`);
    const dA = ui.demo(root, 'Zoek zelf', 'Draai de richting tot de spreiding maximaal is',
      tex`Twaalf gecentreerde punten. De blauwe rechte is \(\langle r\rangle\) met \(r=(\cos\theta,\sin\theta)\). Elk punt wordt loodrecht geprojecteerd; de grafiek toont \(\|Xr\|_2^2\) als functie van \(\theta\).`);
    openDemo(dA);
    add(dA, tex`<p>Draai de hoek θ. Kijk hoe ver de geprojecteerde punten (blauw) op de rechte uit elkaar liggen. In de grafiek eronder zie je de kwadratensom van hun posities. Zoek de top van de grafiek. Die hoek is de eerste hoofdrichting v₁. Het dal ligt precies 90° verder: dat is v₂.</p>`);
    const cA = add(dA, '<div class="controls"></div>'), oA = add(dA, '<div></div>');
    const ptsA = (() => {
      const r = rng(3), th = 30 * Math.PI / 180, raw = Array.from({ length: 12 }, () => { const a = 1.6 * gauss(r), b = 0.55 * gauss(r); return [Math.cos(th) * a - Math.sin(th) * b, Math.sin(th) * a + Math.cos(th) * b]; });
      const mx = raw.reduce((t, p) => t + p[0], 0) / 12, my = raw.reduce((t, p) => t + p[1], 0) / 12;
      return raw.map(p => [p[0] - mx, p[1] - my]);
    })();
    const sA = ptsA.reduce((t, p) => [t[0] + p[0] * p[0], t[1] + p[0] * p[1], t[2] + p[1] * p[1]], [0, 0, 0]);
    const EA = eig2sym(sA[0], sA[1], sA[2]);
    const fA = deg => { const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return sA[0] * c * c + 2 * sA[1] * c * s + sA[2] * s * s; };
    const thMax = ((Math.atan2(EA.v1[1], EA.v1[0]) * 180 / Math.PI) + 360) % 180;
    let thA = 120;
    const drawA = () => {
      const t = thA * Math.PI / 180, r = [Math.cos(t), Math.sin(t)], S = 300, R = 4.2, X = x => S / 2 + x / R * (S / 2), Y = y => S / 2 - y / R * (S / 2);
      let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:320px;display:block;margin:0 auto" role="img" aria-label="punten met hun projectie op de gekozen richting">`
        + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
        + `<line x1="${X(-9 * r[0])}" y1="${Y(-9 * r[1])}" x2="${X(9 * r[0])}" y2="${Y(9 * r[1])}" style="stroke:var(--accent);stroke-width:1.6"/>`;
      ptsA.forEach(p => {
        const c = r[0] * p[0] + r[1] * p[1], q = [c * r[0], c * r[1]];
        svg += `<line x1="${X(p[0]).toFixed(1)}" y1="${Y(p[1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}" style="stroke:var(--muted);stroke-dasharray:3 2"/>`
          + `<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="3.4" style="fill:var(--accent)"/>`
          + `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" style="fill:var(--warm)"/>`;
      });
      svg += `<text x="${(X(3.6 * r[0]) + 4).toFixed(1)}" y="${(Y(3.6 * r[1]) - 4).toFixed(1)}" style="font-size:12px;fill:var(--accent)">r</text></svg>`;
      const curve = [...Array(181).keys()].map(d => [d, fA(d)]);
      const val = fA(thA), dist = Math.min(Math.abs(thA - thMax), 180 - Math.abs(thA - thMax));
      const note = dist <= 2.5 ? 'Je zit op de top: dit is de eerste hoofdrichting v₁. Geen enkele andere richting geeft meer spreiding.'
        : Math.abs(dist - 90) <= 2.5 ? 'Je zit in het dal: dit is v₂, loodrecht op v₁. Hier liggen de projecties het dichtst bij elkaar.'
          : `Nog ${nl(dist, 0)}° van de top. Draai verder tot de grafiek maximaal is.`;
      oA.innerHTML = `<div class="split"><div>${svg}<p class="caption">oranje = datapunt, blauw = projectie op ⟨r⟩</p></div><div>${ui.plot({ x: [0, 180], y: [0, 1.1 * EA.l1], xlabel: 'θ (graden)', ylabel: '‖Xr‖²', width: 420, height: 300, xticks: [0, 30, 60, 90, 120, 150, 180],
        series: [{ pts: curve, color: 'var(--accent)', width: 2, label: '‖Xr‖² = som van (rᵀx⁽ⁱ⁾)²' }, { pts: [[thMax, 0], [thMax, 1.1 * EA.l1]], color: 'var(--ok)', dash: '4 3', label: 'richting v₁' }, { pts: [[thA, val]], color: 'var(--warm)', marker: true, r: 6, noLine: true }] })}</div></div>`
        + `<p style="margin:6px 0">${note}</p><div class="readout"><span class="chip"><b>θ</b>${thA}°</span><span class="chip"><b>‖Xr‖²</b>${nl(val, 2)}</span><span class="chip good"><b>top = σ₁²</b>${nl(EA.l1, 2)} bij ${nl(thMax, 1)}°</span><span class="chip"><b>dal = σ₂²</b>${nl(EA.l2, 2)}</span></div>`;
    };
    ui.slider(cA, { label: 'hoek θ (°)', min: 0, max: 180, step: 1, value: thA, fmt: v => v + '°' }, v => { thA = v; drawA(); });
    drawA();
    ui.info(dA, 'De grafiek is rᵀ(XᵀX)r met r = (cos θ, sin θ). Haar maximum is de grootste eigenwaarde van XᵀX, dus σ₁², en wordt bereikt bij de eigenvector v₁. Het minimum σ₂² ligt bij v₂, 90° verder. Dat is precies wat de afleiding hieronder met de SVD bewijst.');
    add(root, tex`<div class="prose"><h2>De hoofdrichtingen gevonden met de SVD</h2>
<p>De demo toont het antwoord in twee dimensies. Nu bewijzen we het voor elke dimensie. Een richting is een \(r\in\mathbb R^n\) met \(\|r\|_2=1\). De projectie van punt \(i\) op \(\langle r\rangle\) is \((r^Tx^{(i)})r\), op afstand \(r^Tx^{(i)}\) van de oorsprong.</p>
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
    add(root, B('voorbeeld', ': scores, formule (12.10) en reconstructie', tex`<p><b>Gegeven.</b> Dezelfde \(X_c\) met rijen \((-1,1)\), \((0,-1)\), \((1,0)\), en \(v_1=(1,-1)^T/\sqrt2\), \(v_2=(1,1)^T/\sqrt2\), \(\sigma_1=\sqrt3\), \(\sigma_2=1\).</p>
<h4>1. Scores</h4>
<p>De <b>scores</b> zijn de coördinaten van de punten in de nieuwe basis \(\{v_1,v_2\}\). Je vindt ze door elk punt op \(v_1\) en \(v_2\) te projecteren:</p>
$$X_cv_1=\tfrac1{\sqrt2}(-2,1,1)^T,$$
$$X_cv_2=\tfrac1{\sqrt2}(0,-1,1)^T.$$
<p>Controle: \(\|X_cv_1\|^2=6/2=3=\sigma_1^2\) en \(\|X_cv_2\|^2=2/2=1=\sigma_2^2\).</p>
<h4>2. De linker singuliere vectoren</h4>
<p>Uit \(X_cv_i=\sigma_iu_i\) (12.2) volgt \(u_1=\tfrac1{\sqrt6}(-2,1,1)^T\) en \(u_2=\tfrac1{\sqrt2}(0,-1,1)^T\). De scores zijn dus precies \(\sigma_iu_i\): de kolommen van \(U\Sigma\).</p>
<h4>3. Formule (12.10) voor het eerste punt</h4>
<p>Het eerste punt heeft coördinaten \(\sigma_1(u_1)_1=\sqrt3\cdot(-2/\sqrt6)=-\sqrt2\) en \(\sigma_2(u_2)_1=0\). Dus</p>
$$\begin{aligned}x^{(1)}&=-\sqrt2\,v_1+0\cdot v_2\\&=-\sqrt2\cdot\tfrac1{\sqrt2}(1,-1)=(-1,1).\end{aligned}$$
<p>Dat is inderdaad de eerste rij van \(X_c\).</p>
<h4>4. Eén component bewaren</h4>
<p>Laat de term met \(v_2\) weg. Dan is \(X_1^{\mathrm{swo}}=X_cv_1v_1^T\), met rijen \((-1,1)\), \((\tfrac12,-\tfrac12)\), \((\tfrac12,-\tfrac12)\). Alle punten liggen nu op de rechte \(\langle v_1\rangle\). De fout is \(\|X_c-X_1^{\mathrm{swo}}\|_F=\sigma_2=1\), en je behoudt \(3/4\) van de variantie.</p>
<p><b>Besluit.</b> PCA is de SVD van de gecentreerde datamatrix. Elk punt heeft nu twee coördinaten in plaats van twee oorspronkelijke metingen; na afkappen nog maar één.</p>`));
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
</div>`);
    const dB = ui.demo(root, 'Voorbeelden 12.2 en 12.3', 'Een puntenwolk in 3D platdrukken',
      tex`200 punten in \(\mathbb R^3\), gecentreerd. De pijlen zijn de hoofdrichtingen \(v_1,v_2,v_3\), met lengte \(2\sigma_i/\sqrt m\). Kies \(k\) om \(X_2^{\mathrm{swo}}\) (alles in het vlak \(\langle v_1,v_2\rangle\)) of \(X_1^{\mathrm{swo}}\) (alles op de rechte \(\langle v_1\rangle\)) te zien.`);
    openDemo(dB);
    add(dB, tex`<p>Draai de wolk met de schuifregelaar om haar vorm te zien. De wolk is een platte, langgerekte schijf. Rond 300° kijk je op de rand en zie je hoe dun ze is. Zet daarna k op 2: elk punt schuift loodrecht naar het vlak van v₁ en v₂, en je ziet bijna geen verschil. Zet k op 1: elk punt schuift naar de rechte van v₁. De lichte punten tonen de oorspronkelijke data.</p>`);
    const cB = add(dB, '<div class="controls"></div>'), oB = add(dB, '<div></div>');
    const XB = (() => {
      const r = rng(21), nrm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
      const d1 = nrm([1, 0.6, 0.45]), t = [-0.5, 1, 0.1], p = dotv(t, d1), d2 = nrm(t.map((x, i) => x - p * d1[i]));
      const d3 = [d1[1] * d2[2] - d1[2] * d2[1], d1[2] * d2[0] - d1[0] * d2[2], d1[0] * d2[1] - d1[1] * d2[0]];
      const raw = Array.from({ length: 200 }, () => { const a = 2.2 * gauss(r), b = 0.9 * gauss(r), c = 0.25 * gauss(r); return [0, 1, 2].map(i => a * d1[i] + b * d2[i] + c * d3[i]); });
      const mu = [0, 1, 2].map(j => raw.reduce((q, x) => q + x[j], 0) / 200);
      return raw.map(x => x.map((v, j) => v - mu[j]));
    })();
    const SB = svdJacobi(XB), mB = XB.length, totB = SB.s.reduce((q, v) => q + v * v, 0);
    const projB = k => XB.map(x => { const out = [0, 0, 0]; for (let i = 0; i < k; i++) { const c = SB.V[0][i] * x[0] + SB.V[1][i] * x[1] + SB.V[2][i] * x[2]; for (let j = 0; j < 3; j++) out[j] += c * SB.V[j][i]; } return out; });
    let azB = 60, kB = 3;
    const drawB = () => {
      const f = azB * Math.PI / 180, el = 25 * Math.PI / 180, S = 320, R = 5.5;
      const P = x => { const a = Math.cos(f) * x[0] + Math.sin(f) * x[1], b = -Math.sin(f) * x[0] + Math.cos(f) * x[1]; return [S / 2 + a / R * (S / 2), S / 2 - (x[2] * Math.cos(el) - b * Math.sin(el)) / R * (S / 2)]; };
      let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="puntenwolk in drie dimensies"><defs><marker id="h12p3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`;
      [[1, 0, 0, 'x₁'], [0, 1, 0, 'x₂'], [0, 0, 1, 'x₃']].forEach(([a, b, c, t]) => { const o = P([0, 0, 0]), e = P([5 * a, 5 * b, 5 * c]); svg += `<line x1="${o[0]}" y1="${o[1]}" x2="${e[0].toFixed(1)}" y2="${e[1].toFixed(1)}" style="stroke:var(--line)"/><text x="${(e[0] + 3).toFixed(1)}" y="${(e[1] + 4).toFixed(1)}" style="font-size:10px;fill:var(--muted)">${t}</text>`; });
      if (kB < 3) XB.forEach(x => { const q = P(x); svg += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2" style="fill:var(--muted);fill-opacity:0.25"/>`; });
      projB(kB).forEach(x => { const q = P(x); svg += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.3" style="fill:var(--warm);fill-opacity:0.85"/>`; });
      const cols = ['var(--accent)', 'var(--ok)', 'var(--hot)'];
      for (let i = 0; i < 3; i++) { const L = 2 * SB.s[i] / Math.sqrt(mB), o = P([0, 0, 0]), e = P([0, 1, 2].map(j => L * SB.V[j][i])); svg += `<line x1="${o[0]}" y1="${o[1]}" x2="${e[0].toFixed(1)}" y2="${e[1].toFixed(1)}" style="stroke:${cols[i]};stroke-width:2.6" marker-end="url(#h12p3)"/><text x="${(e[0] + 4).toFixed(1)}" y="${(e[1] - 3).toFixed(1)}" style="font-size:12px;fill:${cols[i]};font-weight:600">v${'₁₂₃'[i]}</text>`; }
      svg += '</svg>';
      const kept = SB.s.slice(0, kB).reduce((q, v) => q + v * v, 0) / totB, lost = Math.sqrt(SB.s.slice(kB).reduce((q, v) => q + v * v, 0));
      oB.innerHTML = svg + `<p class="caption">${kB === 3 ? 'de oorspronkelijke dataset X' : kB === 2 ? 'X₂: elk punt geprojecteerd op het vlak ⟨v₁, v₂⟩' : 'X₁: elk punt geprojecteerd op de rechte ⟨v₁⟩'}</p>`
        + `<div class="readout"><span class="chip"><b>σ₁², σ₂², σ₃² (aandeel)</b>${SB.s.map(v => nl(100 * v * v / totB, 1) + '%').join(', ')}</span><span class="chip ${kept > 0.95 ? 'good' : 'warn'}"><b>behouden variantie</b>${nl(100 * kept, 1)}%</span><span class="chip"><b>‖X − Xₖ‖_F</b>${nl(lost, 2)}</span><span class="chip"><b>getallen per punt</b>${kB} i.p.v. 3</span></div>`;
    };
    ui.slider(cB, { label: 'draai de wolk', min: 0, max: 360, step: 5, value: azB, fmt: v => v + '°' }, v => { azB = v; drawB(); });
    ui.select(cB, 'bewaar k =', [{ v: 3, t: '3 (alles)' }, { v: 2, t: '2 (vlak)' }, { v: 1, t: '1 (rechte)' }], v => { kB = +v; drawB(); }, kB);
    drawB();
    ui.info(dB, 'Elk punt is x = σ₁(u₁)ⱼ v₁ + σ₂(u₂)ⱼ v₂ + σ₃(u₃)ⱼ v₃ (12.10). Met k = 2 schrap je de laatste term: dat is de afgeknotte SVD X₂, met fout ‖X − X₂‖_F = σ₃. Omdat de wolk bijna plat is, is σ₃ klein en verlies je maar ongeveer 1% van de variantie. Met k = 1 verlies je ook de spreiding langs v₂.');
    add(root, tex`<div class="prose"><p><b>Toepassing.</b> Wil je een grootheid \(y=f(x_1,\dots,x_n)\) voorspellen, dan groeit de benodigde hoeveelheid trainingsdata snel (soms exponentieel) met \(n\). Liggen de metingen bij benadering in een laag-dimensionale deelruimte, dan volstaat een functie \(y=F(w)\) van de weinige componenten \(w=v_1^Tx,\dots\); in Voorbeeld 12.3 (rechts) een functie van één veranderlijke.</p></div>`);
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
