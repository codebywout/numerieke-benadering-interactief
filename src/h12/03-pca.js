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
  lead: 'Hoe vat je een tabel met veel kolommen samen in weinig getallen? Je zoekt de richtingen waarin de rijen het meest van elkaar verschillen. Na centreren zijn dat de rechter singuliere vectoren, en afknotten van de SVD is dimensiereductie.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een datamatrix is een tabel. Elke rij is één meting, bijvoorbeeld één patiënt. Elke kolom is één gemeten grootheid, bijvoorbeeld lengte of gewicht. Een rij is dus een punt in een ruimte met evenveel dimensies als er kolommen zijn. Alle rijen samen vormen een puntenwolk.</p>
<p>Zo'n wolk is zelden een ronde bol. Meestal is hij langgerekt, want gemeten grootheden hangen vaak samen. Lange mensen zijn bijvoorbeeld meestal ook zwaarder. In één richting liggen de punten dan ver uit elkaar, in een andere richting nauwelijks.</p>
<p>Principal component analysis (PCA) zoekt die richtingen. De eerste hoofdrichting is de richting waarin de punten het meest van elkaar verschillen. De tweede staat daar loodrecht op en vangt de grootste spreiding die nog overblijft. Zo ga je verder tot je een volledige nieuwe basis hebt.</p>
<p>Is de spreiding in de laatste richtingen klein, dan laat je die richtingen weg. Elk punt beschrijf je dan met minder getallen. Dat heet dimensiereductie. Je hebt er niets nieuws voor nodig. De hoofdrichtingen zijn de rechter singuliere vectoren uit les 1, en weglaten is de afgeknotte SVD uit les 2.</p>

<h2>De datamatrix</h2>
<p>We vertrekken van een datamatrix \(X\in\mathbb R^{m\times n}\) met \(m\ge n\).</p>
$$X=\begin{bmatrix}x_1^{(1)}&x_2^{(1)}&\cdots&x_n^{(1)}\\x_1^{(2)}&x_2^{(2)}&\cdots&x_n^{(2)}\\\vdots&\vdots&&\vdots\\x_1^{(m)}&x_2^{(m)}&\cdots&x_n^{(m)}\end{bmatrix}.$$
<p>Rij \(i\) bevat alle metingen van experiment \(i\). We noteren ze als de kolomvector \(x^{(i)}=(x_1^{(i)},\dots,x_n^{(i)})^T\). Elk experiment is zo een punt in \(\mathbb R^n\).</p>
<p><b>Veronderstelling 12.1.</b> Het (sample)gemiddelde van elke kolom van \(X\) is nul.</p>
<p>Daaraan voldoe je altijd. Trek van elke kolom haar gemiddelde af. Dat heet centreren. De wolk schuift dan zo dat haar zwaartepunt in de oorsprong ligt. Verderop zie je waarom die stap nodig is.</p>

<h2>Spreiding langs één richting</h2>
<p>Een richting is een vector \(r\in\mathbb R^n\) met \(\|r\|_2=1\). De loodrechte projectie van punt \(i\) op de rechte \(\langle r\rangle\) is \((r^Tx^{(i)})\,r\). Het getal \(r^Tx^{(i)}\) zegt waar het punt op die rechte terechtkomt. Liggen die getallen ver uit elkaar, dan is de spreiding langs \(r\) groot. Omdat de data gecentreerd zijn, is hun gemiddelde nul. Hun kwadratensom meet dus de (sample)variantie, op een factor na.</p>
$$\sum_{i=1}^m\bigl(r^Tx^{(i)}\bigr)^2=\|Xr\|_2^2=r^TX^TXr.$$

<h2>Demo, zoek zelf de beste richting</h2>
<p>Twaalf gecentreerde punten in het vlak. De blauwe rechte heeft richting \(r=(\cos\theta,\sin\theta)\). Draai \(\theta\) en kijk hoe ver de projecties (blauw) uit elkaar liggen. De grafiek toont \(\|Xr\|_2^2\) voor elke hoek. Zoek de top.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const pts = (() => {
        const r = rng(3), th = 30 * Math.PI / 180, raw = Array.from({ length: 12 }, () => { const a = 1.6 * gauss(r), b = 0.55 * gauss(r); return [Math.cos(th) * a - Math.sin(th) * b, Math.sin(th) * a + Math.cos(th) * b]; });
        const mx = raw.reduce((t, p) => t + p[0], 0) / 12, my = raw.reduce((t, p) => t + p[1], 0) / 12;
        return raw.map(p => [p[0] - mx, p[1] - my]);
      })();
      const sA = pts.reduce((t, p) => [t[0] + p[0] * p[0], t[1] + p[0] * p[1], t[2] + p[1] * p[1]], [0, 0, 0]);
      const E = eig2sym(sA[0], sA[1], sA[2]);
      const f = deg => { const t = deg * Math.PI / 180, cs = Math.cos(t), sn = Math.sin(t); return sA[0] * cs * cs + 2 * sA[1] * cs * sn + sA[2] * sn * sn; };
      const thMax = ((Math.atan2(E.v1[1], E.v1[0]) * 180 / Math.PI) + 360) % 180;
      let th = 120;
      const draw = () => {
        const t = th * Math.PI / 180, r = [Math.cos(t), Math.sin(t)], S = 300, R = 4.2, X = x => S / 2 + x / R * (S / 2), Y = y => S / 2 - y / R * (S / 2);
        let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:320px;display:block;margin:0 auto" role="img" aria-label="punten en hun projectie op de gekozen richting">`
          + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/>`
          + `<line x1="${X(-9 * r[0])}" y1="${Y(-9 * r[1])}" x2="${X(9 * r[0])}" y2="${Y(9 * r[1])}" style="stroke:var(--accent);stroke-width:1.6"/>`;
        pts.forEach(p => {
          const cc = r[0] * p[0] + r[1] * p[1], q = [cc * r[0], cc * r[1]];
          svg += `<line x1="${X(p[0]).toFixed(1)}" y1="${Y(p[1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}" style="stroke:var(--muted);stroke-dasharray:3 2"/><circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="3.4" style="fill:var(--accent)"/><circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" style="fill:var(--warm)"/>`;
        });
        svg += '</svg>';
        const val = f(th), dist = Math.min(Math.abs(th - thMax), 180 - Math.abs(th - thMax));
        const note = dist <= 2.5 ? 'Je zit op de top. Dit is de eerste hoofdrichting v₁. Geen andere richting geeft meer spreiding.'
          : Math.abs(dist - 90) <= 2.5 ? 'Je zit in het dal. Dit is v₂, loodrecht op v₁. Hier liggen de projecties het dichtst bij elkaar.'
            : `Je zit nog ${nl(dist, 0)}° van de top.`;
        out.innerHTML = `<div class="split"><div>${svg}<p class="caption" style="text-align:center">oranje is een datapunt, blauw zijn projectie op ⟨r⟩</p></div><div>${ui.plot({ x: [0, 180], y: [0, 1.1 * E.l1], xlabel: 'θ in graden', ylabel: '‖Xr‖²', width: 420, height: 300, xticks: [0, 30, 60, 90, 120, 150, 180],
          series: [{ pts: [...Array(181).keys()].map(d => [d, f(d)]), color: 'var(--accent)', width: 2, label: '‖Xr‖²' }, { pts: [[thMax, 0], [thMax, 1.1 * E.l1]], color: 'var(--ok)', dash: '4 3', label: 'richting v₁' }, { pts: [[th, val]], color: 'var(--warm)', marker: true, r: 6, noLine: true }] })}</div></div>`
          + `<p style="margin:6px 0">${note}</p><div class="readout"><span class="chip"><b>‖Xr‖²</b>${nl(val, 2)}</span><span class="chip good"><b>top σ₁²</b>${nl(E.l1, 2)} bij ${nl(thMax, 1)}°</span><span class="chip"><b>dal σ₂²</b>${nl(E.l2, 2)}</span></div>`;
      };
      ui.slider(c, { label: 'hoek θ', min: 0, max: 180, step: 1, value: th, fmt: v => v + '°' }, v => { th = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p>De grafiek is een golf. Haar top \(\sigma_1^2\) ligt bij de eerste hoofdrichting \(v_1\). Haar dal \(\sigma_2^2\) ligt precies 90° verder, bij \(v_2\). Dat de top en het dal de singuliere waarden in het kwadraat zijn, volgt uit de afleiding hieronder.</p>

<h2>De hoofdrichtingen zijn de rechter singuliere vectoren</h2>
<p>De <b>eerste hoofdrichting</b> \(r_1\), of principal component, is de richting met de grootste variantie.</p>
$$\begin{aligned}r_1&=\operatorname*{argmax}_{\|r\|_2=1}\sum_{i=1}^m\bigl(r^Tx^{(i)}\bigr)^2\\&=\operatorname*{argmax}_{\|r\|_2=1}\|Xr\|_2^2=\operatorname*{argmax}_{\|r\|_2=1}r^TX^TXr.\end{aligned}$$
<p>Gebruik de SVD \(X=U\Sigma V^T\) en stel \(r=Vy\). Omdat \(V\) orthogonaal is, is \(\|y\|_2=\|r\|_2=1\). Het probleem wordt</p>
$$\hat y=\operatorname*{argmax}_{\|y\|_2=1}y^T\Sigma^T\Sigma y=\operatorname*{argmax}_{\|y\|_2=1}\sum_i\sigma_i^2y_i^2.$$
<p>De som is een gewogen gemiddelde van de \(\sigma_i^2\), met gewichten \(y_i^2\) die optellen tot 1. Ze is maximaal als al het gewicht op de grootste \(\sigma_1^2\) ligt. Dus \(\hat y=e_1\) en \(r_1=Ve_1=v_1\). De getallen \(v_1^Tx^{(i)}\) kan je zien als de waarden van een <b>virtuele feature</b>. Dat is de lineaire combinatie \(r^Tx\) van de oorspronkelijke features, met \(\|r\|_2=1\), die het meest varieert.</p>
<p>De <b>tweede hoofdrichting</b> \(r_2\) heeft de grootste variantie loodrecht op \(r_1\).</p>
$$r_2=\operatorname*{argmax}_{\|r\|_2=1,\ r^Tv_1=0}r^TX^TXr.$$
<p>Met \(r=Vy\) wordt de nevenvoorwaarde \(y_1=0\). Het gewicht mag dus niet meer op \(\sigma_1^2\) liggen, en het beste is \(\tilde y=e_2\). Dus \(r_2=v_2\). Een gelijkaardig probleem kwam al voor bij graafpartitionering in §8.3. Zo ga je verder. De derde richting staat loodrecht op \(\langle v_1,v_2\rangle\) en is \(v_3\), enzovoort.</p>
<p>De hoofdrichtingen zijn dus, in afnemend belang, \(v_1,v_2,v_3,\dots\). De kwadratensom langs \(v_i\) is \(\sigma_i^2\). Het aandeel van de totale spreiding langs \(v_i\) is \(\sigma_i^2/(\sigma_1^2+\dots+\sigma_n^2)\).</p>

<h2>Een rekenvoorbeeld</h2>
<p>Neem drie punten in het vlak, de rijen van</p>
$$X=\begin{bmatrix}1&3\\2&1\\3&2\end{bmatrix}.$$
<p><b>Centreren.</b> De kolomgemiddelden zijn 2 en 2. Na aftrekken heeft \(X_c\) de rijen \((-1,1)\), \((0,-1)\) en \((1,0)\).</p>
<p><b>Hoofdrichtingen.</b> Er geldt</p>
$$X_c^TX_c=\begin{bmatrix}2&-1\\-1&2\end{bmatrix},$$
<p>met eigenwaarden \(\sigma_1^2=3\) en \(\sigma_2^2=1\). De eigenvectoren zijn \(v_1=(1,-1)^T/\sqrt2\) en \(v_2=(1,1)^T/\sqrt2\). De punten liggen dus vooral langs de richting \((1,-1)\). Die richting vangt \(3/(3+1)=75\%\) van de spreiding.</p>
<p><b>Coördinaten in de nieuwe basis.</b> Projecteer elk punt op \(v_1\) en \(v_2\).</p>
$$X_cv_1=\tfrac1{\sqrt2}(-2,1,1)^T,$$
$$X_cv_2=\tfrac1{\sqrt2}(0,-1,1)^T.$$
<p>Controleer \(\|X_cv_1\|^2=6/2=3=\sigma_1^2\) en \(\|X_cv_2\|^2=2/2=1=\sigma_2^2\). Uit (12.2) volgt \(u_i=X_cv_i/\sigma_i\). Dus \(u_1=(-2,1,1)^T/\sqrt6\) en \(u_2=(0,-1,1)^T/\sqrt2\). De coördinaten van de punten zijn precies \(\sigma_iu_i\).</p>
<p><b>Eén richting bewaren.</b> Laat \(v_2\) weg. Elk punt wordt dan vervangen door zijn projectie op \(\langle v_1\rangle\). Dat geeft \(X_cv_1v_1^T\), met rijen \((-1,1)\), \((\tfrac12,-\tfrac12)\) en \((\tfrac12,-\tfrac12)\). De fout is \(\sigma_2=1\), en je behoudt 75% van de spreiding. Elk punt heeft nu nog één coördinaat in plaats van twee.</p></div>`);
    add(root, B('letop', ': eerst centreren', tex`<p>Voor de ruwe \(X\) hierboven is \(X^TX\) gelijk aan \(\begin{bmatrix}14&11\\11&14\end{bmatrix}\). De eigenwaarden zijn 25 en 3, en de eerste eigenvector is \((1,1)^T/\sqrt2\). Dat is de richting van het gemiddelde \((2,2)\). De grote waarde 25 meet vooral hoe ver de punten van de oorsprong liggen, niet hoe ze onderling verschillen. Na centreren was de hoofdrichting \((1,-1)^T/\sqrt2\), loodrecht daarop. Zonder Veronderstelling 12.1 vind je dus de verkeerde richting.</p>`));
    add(root, tex`<div class="prose"><h2>Demo, met en zonder centreren</h2>
<p>Een wolk van 60 punten met gemiddelde \((3,2)\). Draai en rek de wolk. De pijlen zijn de hoofdrichtingen, met lengte twee standaardafwijkingen. Zet centreren uit en kijk waar \(v_1\) dan naartoe wijst. Zet de projectie aan om elk punt vervangen te zien door zijn component langs \(v_1\).</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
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
        let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:340px;display:block;margin:0 auto" role="img" aria-label="puntenwolk met hoofdrichtingen"><defs><clipPath id="h12pc"><rect width="${S}" height="${S}"/></clipPath><marker id="h12pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs><g clip-path="url(#h12pc)">`
          + `<line x1="0" x2="${S}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--line)"/><line y1="0" y2="${S}" x1="${X(0)}" x2="${X(0)}" style="stroke:var(--line)"/><text x="${X(0) + 3}" y="${Y(0) + 12}" style="font-size:10px;fill:var(--muted)">0</text>`;
        Xc.forEach((p, i) => {
          const sc = p[0] * E.v1[0] + p[1] * E.v1[1], q = [o[0] + sc * E.v1[0], o[1] + sc * E.v1[1]];
          if (proj === 'ja') svg += `<line x1="${X(pts[i][0]).toFixed(1)}" y1="${Y(pts[i][1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}" style="stroke:var(--muted);stroke-opacity:0.5"/><circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.6" style="fill:var(--accent)"/>`;
          svg += `<circle cx="${X(pts[i][0]).toFixed(1)}" cy="${Y(pts[i][1]).toFixed(1)}" r="2.6" style="fill:var(--warm);fill-opacity:${proj === 'ja' ? 0.45 : 0.9}"/>`;
        });
        const arr = (v, s, col, t) => `<line x1="${X(o[0])}" y1="${Y(o[1])}" x2="${X(o[0] + s * v[0]).toFixed(1)}" y2="${Y(o[1] + s * v[1]).toFixed(1)}" style="stroke:${col};stroke-width:2.6" marker-end="url(#h12pa)"/><text x="${(X(o[0] + 1.15 * s * v[0]) + 3).toFixed(1)}" y="${(Y(o[1] + 1.15 * s * v[1]) + 4).toFixed(1)}" style="font-size:12px;font-weight:600;fill:${col}">${t}</text>`;
        svg += arr(E.v1, 2 * s1, 'var(--accent)', 'v₁') + arr(E.v2, Math.max(2 * s2, 0.25), 'var(--hot)', 'v₂');
        svg += `<circle cx="${X(mu[0])}" cy="${Y(mu[1])}" r="4" style="fill:none;stroke:var(--ink);stroke-width:1.5"/></g></svg>`;
        const share = E.l1 / (E.l1 + E.l2), cosang = Math.abs(E.v1[0] * ct + E.v1[1] * st);
        out.innerHTML = svg + `<p class="caption" style="text-align:center">Het open bolletje is het gemiddelde. ${cen === 'ja' ? 'De pijlen vertrekken in het gemiddelde.' : 'Zonder centreren vertrekken de pijlen in de oorsprong.'}</p>`
          + `<div class="readout"><span class="chip"><b>aandeel langs v₁</b>${nl(100 * share, 1)}%</span><span class="chip ${cosang < 0.95 ? 'warn' : 'good'}"><b>hoek tussen v₁ en de lange as</b>${nl(Math.acos(Math.min(1, cosang)) * 180 / Math.PI, 1)}°</span></div>`;
      };
      ui.slider(c, { label: 'draai', min: -90, max: 90, step: 5, value: ang, fmt: v => v + '°' }, v => { ang = v; draw(); });
      ui.slider(c, { label: 'uitrekking', min: 1, max: 5, step: 0.25, value: ratio, fmt: v => nl(v, 2) }, v => { ratio = v; draw(); });
      ui.select(c, 'centreren', [{ v: 'ja', t: 'aan' }, { v: 'nee', t: 'uit' }], v => { cen = v; draw(); }, cen);
      ui.select(c, 'projectie op v₁', [{ v: 'nee', t: 'uit' }, { v: 'ja', t: 'aan' }], v => { proj = v; draw(); }, proj);
      draw();
    }
    add(root, tex`<div class="prose"><p>Met centreren volgt \(v_1\) de lange as van de wolk. Zet centreren uit en draai naar \(-60^\circ\). Dan wijst \(v_1\) grotendeels naar het gemiddelde \((3,2)\), en de hoek met de lange as wordt groot. Zet de uitrekking op 1. De wolk is dan rond, \(\sigma_1\approx\sigma_2\), en de richting van \(v_1\) is toevallig.</p>

<h2>Coördinaten en dimensiereductie</h2>
<p>In Voorbeeld 12.2 van de cursus is \(X\in\mathbb R^{200\times3}\), een puntenwolk in de ruimte met drie hoofdrichtingen. Uit de SVD van \(X\) volgt</p>
$$\bigl[x^{(1)}\ \cdots\ x^{(m)}\bigr]=X^T=\sum_{i=1}^nv_i\sigma_iu_i^T. \tag{12.9}$$
<p>Neem daarvan kolom \(j\). Dan krijg je voor elk datapunt</p>
$$\begin{aligned}x^{(j)}&=(\sigma_1u_{1j})v_1+(\sigma_2u_{2j})v_2+\dots\\&\quad+(\sigma_nu_{nj})v_n,\qquad j=1,\dots,m.\end{aligned} \tag{12.10}$$
<p>Hier is \(u_{ij}\) het \(j\)-de element van \(u_i\). De linker singuliere vectoren, gewogen met de singuliere waarden, geven dus de coördinaten van de punten in de basis \(\{v_1,\dots,v_n\}\). In het rekenvoorbeeld had het eerste punt de coördinaten \(\sigma_1u_{11}=\sqrt3\cdot(-2/\sqrt6)\) \(=-\sqrt2\) en \(\sigma_2u_{21}=0\). Inderdaad is \(-\sqrt2\,v_1=(-1,1)\), de eerste rij van \(X_c\). Omdat elke \(u_i\) lengte 1 heeft, zegt \(\sigma_i\) hoe groot de coördinaten langs \(v_i\) samen zijn. Dat past bij de betekenis van hoofdrichtingen.</p>
<p>Om de dimensie te verkleinen, hou je in (12.9) en (12.10) enkel de eerste \(k\lt n\) termen. Dat is precies de afgeknotte SVD, \(X\approx X_k^{\mathrm{swo}}\). Voorbeeld 12.3 toont \(X_2^{\mathrm{swo}}\), met alle punten in het vlak \(\langle v_1,v_2\rangle\), en \(X_1^{\mathrm{swo}}\), met alle punten op de rechte \(\langle v_1\rangle\).</p>

<h2>Demo, Voorbeelden 12.2 en 12.3</h2>
<p>200 gecentreerde punten in de ruimte. De pijlen zijn \(v_1\), \(v_2\) en \(v_3\), met lengte twee standaardafwijkingen. Draai de wolk om haar vorm te zien. Rond 300° kijk je op de rand en zie je hoe dun ze is. Kies daarna hoeveel richtingen je bewaart. De lichte punten tonen dan de oorspronkelijke data.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const XB = (() => {
        const r = rng(21), nrm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
        const d1 = nrm([1, 0.6, 0.45]), t = [-0.5, 1, 0.1], p = dotv(t, d1), d2 = nrm(t.map((x, i) => x - p * d1[i]));
        const d3 = [d1[1] * d2[2] - d1[2] * d2[1], d1[2] * d2[0] - d1[0] * d2[2], d1[0] * d2[1] - d1[1] * d2[0]];
        const raw = Array.from({ length: 200 }, () => { const a = 2.2 * gauss(r), b = 0.9 * gauss(r), cc = 0.25 * gauss(r); return [0, 1, 2].map(i => a * d1[i] + b * d2[i] + cc * d3[i]); });
        const mu = [0, 1, 2].map(j => raw.reduce((q, x) => q + x[j], 0) / 200);
        return raw.map(x => x.map((v, j) => v - mu[j]));
      })();
      const SB = svdJacobi(XB), m = XB.length, tot = SB.s.reduce((q, v) => q + v * v, 0);
      const proj = k => XB.map(x => { const o = [0, 0, 0]; for (let i = 0; i < k; i++) { const cc = SB.V[0][i] * x[0] + SB.V[1][i] * x[1] + SB.V[2][i] * x[2]; for (let j = 0; j < 3; j++) o[j] += cc * SB.V[j][i]; } return o; });
      let az = 60, k = 3;
      const draw = () => {
        const f = az * Math.PI / 180, el = 25 * Math.PI / 180, S = 320, R = 5.5;
        const P = x => { const a = Math.cos(f) * x[0] + Math.sin(f) * x[1], b = -Math.sin(f) * x[0] + Math.cos(f) * x[1]; return [S / 2 + a / R * (S / 2), S / 2 - (x[2] * Math.cos(el) - b * Math.sin(el)) / R * (S / 2)]; };
        let svg = `<svg viewBox="0 0 ${S} ${S}" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="puntenwolk in drie dimensies"><defs><marker id="h12p3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`;
        [[1, 0, 0, 'x₁'], [0, 1, 0, 'x₂'], [0, 0, 1, 'x₃']].forEach(([a, b, cc, t]) => { const o = P([0, 0, 0]), e = P([5 * a, 5 * b, 5 * cc]); svg += `<line x1="${o[0]}" y1="${o[1]}" x2="${e[0].toFixed(1)}" y2="${e[1].toFixed(1)}" style="stroke:var(--line)"/><text x="${(e[0] + 3).toFixed(1)}" y="${(e[1] + 4).toFixed(1)}" style="font-size:10px;fill:var(--muted)">${t}</text>`; });
        if (k < 3) XB.forEach(x => { const q = P(x); svg += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2" style="fill:var(--muted);fill-opacity:0.25"/>`; });
        proj(k).forEach(x => { const q = P(x); svg += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.3" style="fill:var(--warm);fill-opacity:0.85"/>`; });
        const cols = ['var(--accent)', 'var(--ok)', 'var(--hot)'];
        for (let i = 0; i < 3; i++) { const L = 2 * SB.s[i] / Math.sqrt(m), o = P([0, 0, 0]), e = P([0, 1, 2].map(j => L * SB.V[j][i])); svg += `<line x1="${o[0]}" y1="${o[1]}" x2="${e[0].toFixed(1)}" y2="${e[1].toFixed(1)}" style="stroke:${cols[i]};stroke-width:2.6" marker-end="url(#h12p3)"/><text x="${(e[0] + 4).toFixed(1)}" y="${(e[1] - 3).toFixed(1)}" style="font-size:12px;fill:${cols[i]};font-weight:600">v${'₁₂₃'[i]}</text>`; }
        svg += '</svg>';
        const kept = SB.s.slice(0, k).reduce((q, v) => q + v * v, 0) / tot;
        out.innerHTML = svg + `<p class="caption" style="text-align:center">${k === 3 ? 'de oorspronkelijke dataset X' : k === 2 ? 'X₂, elk punt geprojecteerd op het vlak ⟨v₁, v₂⟩' : 'X₁, elk punt geprojecteerd op de rechte ⟨v₁⟩'}</p>`
          + `<div class="readout"><span class="chip"><b>aandeel langs v₁, v₂, v₃</b>${SB.s.map(v => nl(100 * v * v / tot, 1) + '%').join(', ')}</span><span class="chip ${kept > 0.95 ? 'good' : 'warn'}"><b>behouden spreiding</b>${nl(100 * kept, 1)}%</span><span class="chip"><b>getallen per punt</b>${k} in plaats van 3</span></div>`;
      };
      ui.slider(c, { label: 'draai de wolk', min: 0, max: 360, step: 5, value: az, fmt: v => v + '°' }, v => { az = v; draw(); });
      ui.select(c, 'bewaar', [{ v: 3, t: '3 richtingen' }, { v: 2, t: '2 richtingen (vlak)' }, { v: 1, t: '1 richting (rechte)' }], v => { k = +v; draw(); }, k);
      draw();
    }
    add(root, tex`<div class="prose"><p>De wolk is een platte, langgerekte schijf. Bewaar je twee richtingen, dan schuift elk punt loodrecht naar het vlak van \(v_1\) en \(v_2\). Je ziet bijna geen verschil, want langs \(v_3\) zit maar ongeveer 1% van de spreiding. Bewaar je één richting, dan ligt alles op een rechte en verlies je ook de spreiding langs \(v_2\).</p>

<h2>Waarom dat nuttig is</h2>
<p>Vaak wil je uit metingen \(x_1,\dots,x_n\) een grootheid \(y\) voorspellen. Je schat dan een onbekende functie \(y=f(x_1,\dots,x_n)\). Hoe meer veranderlijken, hoe moeilijker dat is en hoe meer trainingsdata je nodig hebt. Soms groeit die hoeveelheid exponentieel met \(n\). In de praktijk hangen de metingen echter vaak bij benadering van elkaar af. Dan liggen ze dicht bij een deelruimte van lage dimensie, en maakt PCA een goede reductie. Voor de dataset van \(X_1^{\mathrm{swo}}\) moet je bijvoorbeeld enkel een functie van één veranderlijke bepalen, \(y=F(w)\), met \(w=v_1^Tx\) de component langs \(v_1\).</p></div>`);
    ui.quiz(root, { q: 'Een gecentreerde datamatrix heeft singuliere waarden 4, 2 en 1. Welk deel van de spreiding behoudt PCA met twee richtingen?',
      opts: ['20/21', '6/7', '2/3', '16/21'], correct: 0,
      why: 'De spreiding langs vᵢ is σᵢ². Twee richtingen behouden (16 + 4)/(16 + 4 + 1) = 20/21, ongeveer 95%.' });
  },
});
