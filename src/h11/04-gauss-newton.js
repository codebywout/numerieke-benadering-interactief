/* =====================================================================
   Hoofdstuk 11 · stap 4: De methode van Gauss-Newton (§11.4)
   ===================================================================== */
lessons.push({
  id: 'h11-gauss-newton', title: 'Gauss-Newton',
  lead: 'Hangt een model niet-lineair af van zijn parameters, dan is de kleinste-kwadratenfit geen lineair stelsel meer. Gauss-Newton lineariseert het model rond de huidige schatting en lost telkens een gewoon KK-probleem op.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Niet-lineaire kleinste kwadraten</h2>
<p>In Voorbeeld 2.10 was het model een lineaire combinatie van basisfuncties: een overgedetermineerd stelsel \(Ax=b\). Hangt de voorspelling \(g(t_i,c_1,\dots,c_n)\) van \(y_i\) niet-lineair af van de parameters, dan minimaliseer je nog altijd</p>
$$\min_{c_1,\dots,c_n}\sum_{i=1}^m\bigl(y_i-g(t_i,c_1,\dots,c_n)\bigr)^2,$$
<p>een speciaal geval van</p>
$$\min_c\|F(c)\|_2^2, \tag{11.20}$$
<p>met \(F:\mathbb R^n\to\mathbb R^m\), \(m>n\), en hier \(F_i(c)=y_i-g(t_i,c)\).</p>
<h2>De methode</h2>
<p>Linearizeer \(F\) rond de huidige benadering \(c^{(k-1)}\): \(F(c)\approx F(c^{(k-1)})+J_F(c^{(k-1)})(c-c^{(k-1)})\), met \(J_F\) de Jacobiaan. Los dan met \(p=c-c^{(k-1)}\) het lineaire KK-probleem op:</p>
$$\min_p\bigl\|F(c^{(k-1)})+J_F(c^{(k-1)})\,p\bigr\|_2^2. \tag{11.21}$$
<p>Met de oplossing \(p^{(k)}\) is \(c^{(k)}=c^{(k-1)}+p^{(k)}\). Dat is een gewoon KK-probleem met \(A=J_F(c^{(k-1)})\) en \(b=-F(c^{(k-1)})\), op te lossen met QR (§2.4.2). Convergeert de iteratie, dan is de limiet een (lokaal) minimum van (11.20). De convergentieanalyse valt buiten de cursus [NW06].</p></div>`);
    add(root, B('opmerking', ': waarom geen Newton?', tex`<p>Met \(\phi(c)=\tfrac12\|F(c)\|^2\) is \(\nabla\phi=J_F^TF\) en \(\nabla^2\phi=J_F^TJ_F+\sum_iF_i\nabla^2F_i\). Newton heeft die tweede afgeleiden van elke \(F_i\) nodig. Gauss-Newton laat de som weg en gebruikt enkel \(J_F^TJ_F\), want het normaalstelsel van (11.21) is \(J_F^TJ_Fp=-J_F^TF\). Dat is een goede benadering als de residuen \(F_i\) in het minimum klein zijn, of als \(F\) bijna lineair is. Bovendien is \(-J_F^TF\) de steilste-afdalingsrichting van \(\phi\), en is \(p\) een daalrichting zolang \(J_F\) volle rang heeft.</p>`));
    add(root, B('voorbeeld', ': één Gauss-Newton-stap', tex`<p><b>Gegeven.</b> Minimaliseer \(\tfrac12\|r\|^2\) met \(r(c)=(c_1^2-c_2,\ c_1-1)^T\), start \(c=(\tfrac12,0)^T\).</p>
<h4>1. Residu en Jacobiaan</h4>
<p>\(r=(\tfrac14,-\tfrac12)\); \(J_r\) heeft rijen \((2c_1,-1)=(1,-1)\) en \((1,0)\).</p>
<h4>2. Stap</h4>
<p>\(J_r\) is vierkant en inverteerbaar, dus (11.21) is \(J_rp=-r\): uit rij 2 \(p_1=\tfrac12\), uit rij 1 \(p_1-p_2=-\tfrac14\), dus \(p_2=\tfrac34\). Nieuw punt \((1,\tfrac34)\).</p>
<h4>3. Effect</h4>
<p>Daar is \(r=(\tfrac14,0)\): \(\|r\|\) daalt van \(\tfrac{\sqrt5}4\approx0.56\) naar \(0.25\). Het minimum is \((1,1)\) met \(r=0\).</p>
<p><b>Besluit.</b> De stap lost het gelineariseerde probleem op en verkleint het residu, maar landt nog niet in het minimum.</p>`));
    add(root, B('voorbeeld', ': de tweede stap', tex`<p><b>Gegeven.</b> \(c=(1,\tfrac34)\), \(r=(\tfrac14,0)\), \(J_r\) met rijen \((2,-1)\) en \((1,0)\).</p>
<p>\(J_rp=-r\): rij 2 geeft \(p_1=0\), rij 1 geeft \(-p_2=-\tfrac14\), dus \(p_2=\tfrac14\). Nieuw punt \((1,1)\), waar \(r=0\).</p>
<p><b>Besluit.</b> Na twee stappen exact. Is \(F\) vierkant (\(m=n\)), dan is Gauss-Newton gewoon Newton voor \(F(c)=0\), met kwadratische convergentie nabij een nulpunt.</p>`));

    const d = ui.demo(root, 'Gauss-Newton', 'Een exponentieel model fitten',
      tex`Model \(g(t,c)=c_1e^{c_2t}\) op 12 ruizige metingen. Links de hoogtelijnen van \(\log_{10}\|F(c)\|^2\) in het \((c_1,c_2)\)-vlak met het pad van Gauss-Newton, rechts de data en het model na \(k\) stappen. Kies het startpunt.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let s1 = 0.5, s2 = 0.5, K = 3;
    const ts = linspace(0, 2, 12), rr = rng(11), ys = ts.map(t => 2 * Math.exp(-1.2 * t) + 0.04 * gauss(rr));
    const Fv = (a, b) => ts.map((t, i) => ys[i] - a * Math.exp(b * t)), cost = (a, b) => Fv(a, b).reduce((q, v) => q + v * v, 0);
    const draw = () => {
      let cc = [s1, s2]; const path = [cc], hist = [cost(...cc)];
      for (let k = 1; k <= 12; k++) {
        const F = Fv(...cc), J = ts.map(t => [-Math.exp(cc[1] * t), -cc[0] * t * Math.exp(cc[1] * t)]);
        const p = LA.lstsq(J, F.map(v => -v)); cc = [cc[0] + p[0], cc[1] + p[1]];
        if (!cc.every(Number.isFinite) || Math.abs(cc[1]) > 50) break;
        path.push(cc); hist.push(cost(...cc));
      }
      const ck = path[Math.min(K, path.length - 1)], tt = linspace(0, 2, 121);
      out.innerHTML = `<div class="split"><div>${contourSVG({ f: (a, b) => Math.log10(cost(a, b) + 1e-12), x: [-0.5, 4], yc: -0.6, levels: [-2.4, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5], xl: 'c₁', yl: 'c₂',
          paths: [{ pts: path.slice(0, K + 1), color: 'var(--hot)', width: 2 }], points: [{ at: [s1, s2], color: 'var(--warm)' }], aria: 'hoogtelijnen van de kost met het Gauss-Newton-pad' })}</div>`
        + `<div>${ui.plot({ x: [0, 2], y: [-0.5, 3], xlabel: 't', height: 200, series: [{ pts: ts.map((t, i) => [t, ys[i]]), color: 'var(--warm)', marker: true, r: 3.5, noLine: true, label: 'metingen' }, { pts: tt.map(t => [t, Math.max(-0.5, Math.min(3, ck[0] * Math.exp(ck[1] * t)))]), color: 'var(--accent)', width: 2.2, label: `model na ${Math.min(K, path.length - 1)} stappen` }] })}</div></div>`
        + `<div class="readout"><span class="chip"><b>c na ${Math.min(K, path.length - 1)} stappen</b>(${nl(ck[0], 4)}, ${nl(ck[1], 4)})</span><span class="chip"><b>‖F‖²</b>${hist.slice(0, Math.min(K, path.length - 1) + 1).map(v => fmt(v, 2, 'exp')).join(' → ')}</span>${path.length < 13 ? '<span class="chip warn"><b>gestopt</b>iteratie divergeert</span>' : ''}</div>`;
    };
    ui.slider(c, { label: 'start c₁', min: -0.4, max: 3.9, step: 0.1, value: 0.5, fmt: v => nl(v, 1) }, v => { s1 = v; draw(); });
    ui.slider(c, { label: 'start c₂', min: -2.5, max: 1.2, step: 0.1, value: 0.5, fmt: v => nl(v, 1) }, v => { s2 = v; draw(); });
    ui.slider(c, { label: 'stappen k', min: 0, max: 12, step: 1, value: 3 }, v => { K = v; draw(); });
    draw();
    ui.info(d, 'Vanuit een redelijk startpunt convergeert Gauss-Newton in een handvol stappen naar ongeveer (2, −1.2): het aantal correcte cijfers groeit snel, omdat de residuen in het minimum klein zijn. Start met c₂ groot en positief (bijvoorbeeld c₂ = 1.2): het lineaire model is dan een slechte benadering, de eerste stap schiet ver door, en de methode kan zelfs divergeren. In de praktijk voegt men daarom een lijnzoek of demping toe (Levenberg-Marquardt).');
    ui.quiz(root, { q: 'Welk lineair KK-probleem los je op in één Gauss-Newton-stap?',
      opts: ['min ‖J_F p − F‖', 'min ‖J_F p + F‖', 'min ‖F p + J_F‖', 'J_Fᵀ J_F p = F'], correct: 1,
      why: 'Je lineariseert F(c + p) ≈ F(c) + J_F p en minimaliseert de norm daarvan: A = J_F, b = −F (11.21).' });
  },
  kern: [
    tex`Niet-lineaire KK: \(\min_c\|F(c)\|_2^2\) (11.20) met \(F_i=y_i-g(t_i,c)\).`,
    tex`Gauss-Newton: los \(\min_p\|F(c^{(k-1)})+J_Fp\|^2\) (11.21) op met QR, \(c^{(k)}=c^{(k-1)}+p\).`,
    tex`Benadert de Hessiaan door \(J_F^TJ_F\); goed bij kleine residuen, maar zonder lijnzoek kan het divergeren.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Doe één Gauss-Newton-stap voor \(r(c)=(c_1c_2-1,\ c_1-c_2)^T\) in \(c=(2,\tfrac12)^T\).</p>`,
      a: tex`<p>\(r=(0,\tfrac32)\); \(J_r\) heeft rijen \((c_2,c_1)=(\tfrac12,2)\) en \((1,-1)\). \(J_rp=-r\): \(\tfrac12p_1+2p_2=0\) en \(p_1-p_2=-\tfrac32\), dus \(p_1=-4p_2\), \(-5p_2=-\tfrac32\), \(p_2=\tfrac3{10}\), \(p_1=-\tfrac65\). Nieuw punt \((0.8,\ 0.8)\) met \(r=(-0.36,\ 0)\); het minimum is \((1,1)\).</p>` },
    { t: 'reken', q: tex`<p>Model \(g(t,c)=c_1e^{c_2t}\), metingen \((0,2)\), \((1,1)\). Schrijf \(F\) en \(J_F\) op.</p>`,
      a: tex`<p>\(F(c)=(2-c_1,\ 1-c_1e^{c_2})\). \(J_F\) heeft rijen \((-1,\ 0)\) en \((-e^{c_2},\ -c_1e^{c_2})\).</p>` },
    { t: 'begrip', q: tex`<p>Wanneer is Gauss-Newton exact gelijk aan het oplossen van één lineair KK-probleem?</p>`,
      a: tex`<p>Als \(F\) affien is in \(c\) (een lineair model): dan is de linearisatie exact, en de eerste stap geeft meteen de KK-oplossing.</p>` },
    { t: 'examen', q: tex`<p>Leg de methode van Gauss-Newton uit voor het fitten van een niet-lineair model, en vergelijk met de methode van Newton.</p>`,
      a: tex`<p>Kost \(\|F(c)\|^2\) met \(F_i=y_i-g(t_i,c)\). Per stap: linearizeer \(F\) rond \(c^{(k-1)}\), los het lineaire KK-probleem (11.21) met \(A=J_F\), \(b=-F\) op, en tel \(p\) erbij. Newton op \(\tfrac12\|F\|^2\) zou \(J^TJ+\sum F_i\nabla^2F_i\) nodig hebben; Gauss-Newton laat de tweede afgeleiden weg. Dat is goedkoop en goed bij kleine residuen, maar niet globaal convergent.</p>` },
  ],
});
