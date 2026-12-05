/* =====================================================================
   Hoofdstuk 12 · stap 2: Lage-rangbenaderingen (§12.2)
   ===================================================================== */
/* QR met kolomverwisselingen, met na elke stap de fout van de rang-k benadering:
   de restkolommen vormen precies A P − Q_k R_k */
function qrErrorCurve(A, K) {
  const m = A.length, n = A[0].length, C = Array.from({ length: n }, (_, j) => A.map(r => r[j])), rdiag = [], fro2 = [], two = [];
  for (let j = 0; j < K; j++) {
    let best = j, bn = -1;
    for (let l = j; l < n; l++) { const v = dotv(C[l], C[l]); if (v > bn) { bn = v; best = l; } }
    [C[j], C[best]] = [C[best], C[j]];
    const r = Math.sqrt(bn); rdiag.push(r); const q = C[j].map(v => (r > 0 ? v / r : 0));
    for (let l = j + 1; l < n; l++) { const h = dotv(q, C[l]); for (let i = 0; i < m; i++) C[l][i] -= h * q[i]; }
    let f = 0; for (let l = j + 1; l < n; l++) f += dotv(C[l], C[l]);
    fro2.push(Math.sqrt(f));
    const E = Array.from({ length: m }, (_, i) => C.slice(j + 1).map(c => c[i]));
    two.push(E[0].length ? norm2(E, 30) : 0);
  }
  return { rdiag, fro: fro2, two };
}
let H12IMG = null;
function h12Image() {
  if (H12IMG) return H12IMG;
  const A = makeImage(96), S = svdJacobi(A), F = qrPivot(A, 40), Q = qrErrorCurve(A, 40), nA = fro(A), n2 = S.s[0];
  const sfro = S.s.map((_, k) => Math.sqrt(S.s.slice(k + 1).reduce((t, v) => t + v * v, 0)));
  H12IMG = { A, S, F, Q, nA, n2, sfro };
  return H12IMG;
}
function h12MatrixView(M, title) {
  const cells = M.map(row => row.map(v => {
    const z = Math.abs(v) < 1e-10 ? 0 : v;
    return `<td style="min-width:52px;padding:8px 10px;text-align:center;border:1px solid var(--line);font:600 16px var(--font-mono);font-variant-numeric:tabular-nums">${z.toFixed(2)}</td>`;
  }).join('')).map(row => `<tr>${row}</tr>`).join('');
  return `<div style="min-width:0"><div style="font:600 13px var(--font-body);color:var(--muted);margin-bottom:5px">${title}</div><table aria-label="${title}" style="border-collapse:collapse;margin:0 auto"><tbody>${cells}</tbody></table></div>`;
}

lessons.push({
  id: 'h12-lagerang', title: 'Lage-rangbenaderingen',
  lead: 'Veel matrices bevatten minder onafhankelijke patronen dan hun aantal rijen en kolommen doet vermoeden. Lage-rangbenadering bewaart de belangrijkste patronen en laat de kleine details weg. Je leert hier hoe je de fout meet en wanneer je QR of de SVD gebruikt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Eerst het idee: minder getallen, bijna dezelfde informatie</h2>
<p>Een matrix kan duizenden of miljoenen getallen bevatten. Toch verandert een beeld vaak geleidelijk: buurpixels lijken op elkaar, en veel kolommen lijken op combinaties van een paar basispatronen. Dan is het niet nodig om elk getal afzonderlijk op te slaan. We zoeken een eenvoudigere matrix die dicht bij de oorspronkelijke ligt.</p>
<p><b>Rang</b> telt hoeveel onafhankelijke richtingen of patronen een matrix nodig heeft. Rang 1 is het eenvoudigste niet-nul geval: alle kolommen zijn veelvouden van één vector. Rang 2 gebruikt hoogstens twee patronen, enzovoort.</p>
<p>Kijk naar deze matrix:</p>
$$A=\begin{bmatrix}1&2\\2&4\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}.$$
<p>De tweede kolom is precies tweemaal de eerste. Eén patroon volstaat, dus de rang van A is 1, hoewel A twee rijen en twee kolommen heeft. Dit is <b>exact</b> een lage-rangbeschrijving: er gaat geen informatie verloren.</p>
<p>Bij echte data zijn kolommen zelden perfecte veelvouden. Dan kiezen we een kleine rang k en zoeken we de beste benadering met hoogstens k patronen. Dat is lage-rangbenadering.</p></div>`);

    const intro = ui.demo(root, 'Kijk en probeer', 'Wat verandert als we de rang verhogen?',
      'Dit kleine voorbeeld is bewust exact uit te rekenen. De matrix heeft singuliere waarden 7 en 1. De beste rang-1-benadering bewaart de grote component en laat de kleine weg.');
    const introSection = intro.closest('.demo');
    introSection.classList.remove('folded');
    introSection.querySelector('.demo-head').setAttribute('aria-expanded', 'true');
    introSection.querySelector('.fold-txt').textContent = 'Inklappen';
    const introControls = add(intro, '<div class="controls"></div>'), introOut = add(intro, '<div></div>');
    const Aintro = [[4, 3], [3, 4]], Sintro = svdJacobi(Aintro);
    let kIntro = 1;
    const drawIntro = () => {
      const Ak = lowRank(Sintro, kIntro), E = Aintro.map((row, i) => row.map((v, j) => v - Ak[i][j]));
      const errF = fro(E), err2 = Sintro.s[kIntro] || 0, energy = Sintro.s.slice(0, kIntro).reduce((s, v) => s + v * v, 0) / 50;
      const note = kIntro === 0
        ? 'Rang 0 bewaart niets: de benadering is de nulmatrix.'
        : kIntro === 1
          ? 'Rang 1 bewaart het dominante patroon. De matrix is niet exact gelijk, maar de afwijking is klein.'
          : 'Rang 2 bewaart beide patronen: voor deze 2×2-matrix is de reconstructie exact.';
      introOut.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:16px;align-items:start">${h12MatrixView(Aintro, 'gegeven matrix A')}${h12MatrixView(Ak, `benadering van rang ${kIntro}`)}${h12MatrixView(E, 'restfout A − benadering')}</div><p style="margin:8px 0 0">${note}</p><div class="readout"><span class="chip"><b>singuliere waarden</b>7 en 1</span><span class="chip"><b>fout in 2-norm</b>${nl(err2, 3)}</span><span class="chip"><b>Frobeniusfout</b>${nl(errF, 3)}</span><span class="chip"><b>behouden energie</b>${nl(100 * energy, 0)}%</span></div>`;
    };
    ui.slider(introControls, { label: 'rang k', min: 0, max: 2, step: 1, value: kIntro, fmt: v => v }, v => { kIntro = v; drawIntro(); });
    drawIntro();

    add(root, tex`<div class="prose"><h2>Wat betekent “beste” hier?</h2>
<p>De fout is het verschil tussen de oorspronkelijke matrix en een kandidaat. Net zoals bij een vector meten we dat verschil met een norm. De Frobeniusnorm telt de kwadraten van alle matrixelementen op en neemt daarvan de wortel: ze meet de totale fout over alle pixels of meetwaarden.</p>
$$\|A-B\|_F=\sqrt{\sum_{i,j}|a_{ij}-b_{ij}|^2}.$$
<p>De 2-norm vraagt naar de grootste versterking van een vector door de foutmatrix E=A-B:</p>
$$\|E\|_2=\max_{\|x\|_2=1}\|Ex\|_2.$$
<p>Ze meet dus de grootste fout in één richting. De twee normen beantwoorden verschillende vragen; vermeld daarom altijd welke norm je gebruikt.</p></div>`);

    add(root, tex`<div class="prose"><h2>Het probleem in het algemeen</h2>
<p>Gegeven \(A\in\mathbb C^{m\times n}\) van rang \(r\). Zoek een benadering in</p>
$$\mathcal M_k(m,n):=\{B\in\mathbb C^{m\times n}:\operatorname{rang}(B)\le k\},\qquad k\lt r,$$
<p>Kies dus een matrix B uit deze verzameling waarvoor de afstand tot A zo klein mogelijk is. In gewone woorden: houd hoogstens k patronen over en maak de reconstructiefout zo klein mogelijk.</p>
<p>Elke rang-k-matrix kan je schrijven als een product van twee dunne matrices:</p>
$$B=XY^*,$$
<p>X heeft m rijen en k kolommen; Y heeft n rijen en k kolommen. Elke kolom van B is dus een combinatie van slechts k basispatronen uit X. De twee factoren vragen samen ongeveer k maal (m+n) getallen in plaats van m maal n. Bij een 512-bij-512-beeld en k=20 zijn dat ongeveer 20.500 getallen in plaats van 262.144. De besparing ontstaat wanneer k veel kleiner is dan beide afmetingen.</p></div>`);
    add(root, B('voorbeeld', ': 𝓜₁ is niet gesloten onder optelling', tex`<p>\(B_1=e_1e_1^T\) (enkel een 1 linksboven) en \(B_2=e_2e_2^T\) (enkel een 1 rechtsonder) hebben rang 1, dus liggen in \(\mathcal M_1(2,2)\). Maar \(B_1+B_2=I_2\) heeft rang 2.</p>
<p><b>Waarom is dit belangrijk?</b> De projectiemethode uit eerdere hoofdstukken werkt wanneer de toegelaten benaderingen een deelruimte vormen. Hier faalt dat: twee rang-1-matrices kunnen samen rang 2 hebben. Dus kan je niet zomaar de bekende projectie op een deelruimte gebruiken; we moeten aantonen welke rang-k-matrix de fout echt minimaliseert.</p>`));

    add(root, tex`<div class="prose"><h2>Via QR met kolomverwisselingen</h2>
<p><b>Het idee zonder symbolen.</b> Neem eerst de kolom met de grootste lengte als eerste patroon. Trek uit de andere kolommen het deel in die richting af. Wat overblijft, is informatie die het eerste patroon nog niet verklaart. Kies daarvan opnieuw de grootste restkolom en herhaal. De kolomverwisselingen zorgen ervoor dat je telkens het sterkste nog niet verklaarde patroon kiest.</p>
<p>Gram–Schmidt maakt de gekozen patronen loodrecht op elkaar. In de QR-factorisatie heten die richtingen de kolommen van Q; de coëfficiënten die aangeven hoeveel van elk patroon nodig is, staan in R. De verwisselingen worden samen bijgehouden in P:</p>
$$AP=QR,\quad\text{of}\quad A=QRP^T, \tag{12.4}$$
<p>De kolommen van Q zijn orthonormaal en R is bovendriehoeks. Door na k gekozen patronen te stoppen, krijg je</p>
$$A_k^{\mathrm{qr}}=Q_kR_kP^T,$$
<p>een matrix van rang hoogstens k. De niet-gekozen restkolommen vormen precies wat de benadering nog niet verklaart. Met pivotering zijn de diagonaalelementen van R in grootte dalend:</p>
$$\begin{aligned}&|r_{11}|\ge|r_{22}|\ge\dots\ge|r_{nn}|,\\&|r_{ii}|\ge|r_{ij}|,\quad i\le j.\end{aligned} \tag{12.5}$$
<p>Hierbij zijn Q_k de eerste k kolommen van Q en R_k de eerste k rijen van R. In een implementatie hoef je P niet als volledige matrix op te slaan; de lijst van kolomverwisselingen volstaat.</p></div>`);
    root.appendChild(ui.algo('QR met kolomverwisselingen (Gram–Schmidt-vorm)', [
      'c_l := a_l,  l = 1..n',
      'voor j = 1..k',
      '   p := argmax_{l ≥ j} ‖c_l‖₂ ;  verwissel c_j ↔ c_p  (en noteer in P)',
      '   r_jj := ‖c_j‖₂ ;  q_j := c_j / r_jj',
      '   voor l = j+1..n:  r_jl := q_jᵀ c_l ;  c_l := c_l − r_jl q_j',
      'A P − Q_k R_k = [0 … 0  c_{k+1} … c_n]  (de restkolommen)',
    ]));

    const dQ = ui.demo(root, 'Stap voor stap', 'QR met kolomverwisselingen op een 4×3-matrix',
      tex`De kolommen zijn \(a_1=(3,0,4,0)^T\), \(a_2=(1,1,1,1)^T\) en \(a_3=(2,1,2,1)^T\). Per stap zie je de restkolommen \(c_l\) met hun norm, welke kolom gekozen wordt, en de matrix \(R\) die ontstaat.`);
    add(dQ, tex`<p>Volg de normen onderaan de tabel. In elke stap wint de grootste restkolom. Let op stap 2: daar wint a₃ en niet a₂, dus wisselen die twee kolommen van plaats. Wat na k stappen overblijft, is precies de fout van de rang-k-benadering.</p>`);
    const oQ = add(dQ, '<div></div>');
    const AQ = [[3, 1, 2], [0, 1, 1], [4, 1, 2], [0, 1, 1]];
    const histQ = (() => {
      const C = [0, 1, 2].map(j => AQ.map(r => r[j])), lab = ['a₁', 'a₂', 'a₃'], R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], snaps = [];
      for (let j = 0; j < 3; j++) {
        let best = j; for (let l = j; l < 3; l++) if (Math.hypot(...C[l]) > Math.hypot(...C[best])) best = l;
        snaps.push({ C: C.map(c => c.slice()), lab: lab.slice(), j, best, R: R.map(r => r.slice()) });
        [C[j], C[best]] = [C[best], C[j]]; [lab[j], lab[best]] = [lab[best], lab[j]];
        for (let i = 0; i < j; i++) [R[i][j], R[i][best]] = [R[i][best], R[i][j]];
        const r = Math.hypot(...C[j]); R[j][j] = r; C[j] = C[j].map(v => v / r);
        for (let l = j + 1; l < 3; l++) { const h = dotv(C[j], C[l]); R[j][l] = h; C[l] = C[l].map((v, i) => v - h * C[j][i]); }
      }
      snaps.push({ C: C.map(c => c.slice()), lab: lab.slice(), j: 3, best: -1, R: R.map(r => r.slice()) });
      return snaps;
    })();
    const sQ = svdJacobi(AQ).s;
    const tdQ = 'padding:6px 8px;text-align:center;border:1px solid var(--line);font:13px var(--font-mono);font-variant-numeric:tabular-nums';
    const txtQ = [
      'Begin. Geen enkele kolom is al verwerkt. De normen zijn 5, 2 en √10 ≈ 3.162. Kolom a₁ is de langste en wordt gekozen: r₁₁ = 5 en q₁ = a₁/5.',
      'Na stap 1. q₁ staat vast (blauw). Van a₂ en a₃ is het deel langs q₁ afgetrokken: r₁₂ = q₁ᵀa₂ = 1.4 en r₁₃ = q₁ᵀa₃ = 2.8. De rest van a₃ (1.470) is langer dan die van a₂ (1.428). Daarom wisselen kolom 2 en 3: P zet a₃ op de tweede plaats.',
      'Na stap 2. Ook q₂ staat vast. Van a₂ blijft nog een restkolom met norm 0.1925 over. Die wordt r₃₃.',
      'Klaar: AP = QR met P die de volgorde a₁, a₃, a₂ geeft. De diagonaal van R daalt: 5 ≥ 1.470 ≥ 0.1925, zoals (12.5) belooft.',
    ];
    ui.stepper(dQ, 4, s => {
      const H = histQ[s], done = s;
      let t = `<div class="scroll-x"><table aria-label="restkolommen" style="border-collapse:collapse;margin:8px auto"><tr>${H.lab.map((l, c) => `<th style="${tdQ};font-weight:600">${c < done ? 'q' + '₁₂₃'[c] + ' (uit ' + l + ')' : 'rest van ' + l}</th>`).join('')}</tr>`;
      for (let i = 0; i < 4; i++) t += `<tr>${H.C.map((col, c) => `<td style="${tdQ};${c < done ? 'background:var(--accent-soft)' : c === H.best ? 'background:var(--warm-soft);font-weight:600' : ''}">${nl(col[i], 3)}</td>`).join('')}</tr>`;
      t += `<tr>${H.C.map((col, c) => `<td style="${tdQ};color:var(--muted)">${c < done ? '' : 'norm ' + nl(Math.hypot(...col), 4)}</td>`).join('')}</tr></table></div>`;
      const Rv = H.R.map((r, i) => r.map((v, j) => (i < done ? v : 0)));
      const errK = k => Math.sqrt(histQ[k].C.slice(k).reduce((q, c) => q + dotv(c, c), 0));
      oQ.innerHTML = t + `<p style="margin:6px 0">${txtQ[s]}</p><div class="split"><div>${h12MatrixView(Rv, done ? 'R (eerste ' + done + ' rijen)' : 'R (nog leeg)')}</div><div class="readout" style="align-content:start">`
        + (s === 3 ? `<span class="chip"><b>rang 1: fout QR (F)</b>${nl(errK(1), 4)}</span><span class="chip good"><b>rang 1: fout SVD (F)</b>${nl(Math.hypot(sQ[1], sQ[2]), 4)}</span><span class="chip"><b>rang 2: fout QR</b>${nl(errK(2), 4)}</span><span class="chip good"><b>rang 2: fout SVD = σ₃</b>${nl(sQ[2], 4)}</span>`
          : `<span class="chip"><b>fout van de rang-${s} benadering (F)</b>${nl(errK(s), 4)}</span>`) + '</div></div>';
    }, { label: 'Stap', speed: 2200 });
    ui.info(dQ, 'De restkolommen na k stappen vormen samen A P − Q_k R_k, dus hun Frobeniusnorm is de fout van de QR-benadering van rang k. In de laatste stap zie je dat de SVD voor dezelfde rang een kleinere fout geeft (Eckart–Young), maar QR komt in de buurt en is goedkoper.');
    add(root, tex`<div class="prose"><h2>Via de SVD: behoud de sterkste patronen</h2>
<p>De SVD schrijft A als een som van loodrechte patronen. Hun sterkte staat in de geordende singuliere waarden σ₁ ≥ σ₂ ≥ ⋯. De eerste term draagt het meeste bij, de volgende term het op één na meeste, enzovoort. De rang-k-benadering houdt de eerste k termen en gooit de rest weg:</p>
$$\begin{aligned}A_k^{\mathrm{swo}}&=U\operatorname{diag}(\sigma_1,\dots,\sigma_k,0,\dots,0)V^*\\&=\sum_{i=1}^k\sigma_iu_iv_i^*.\end{aligned} \tag{12.6}$$
<p>De fout bestaat precies uit de patronen die je hebt weggelaten. Omdat die patronen loodrecht op elkaar staan, kan je de fout rechtstreeks uit de overblijvende singuliere waarden berekenen:</p>
$$\begin{aligned}\|A_k^{\mathrm{swo}}-A\|_2&=\sigma_{k+1},\\\|A_k^{\mathrm{swo}}-A\|_F&=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}.\end{aligned} \tag{12.7}$$</div>`);
    const dL = ui.demo(root, 'Laag per laag', 'Een beeld als som van rang-1-lagen',
      tex`Een klein beeld van \(24\times24\) pixels. Elke laag is één term \(\sigma_iu_iv_i^T\) uit (12.6). Links de laag zelf, in het midden de som van de eerste \(k\) lagen \(A_k^{\mathrm{swo}}\), rechts het origineel.`);
    openDemo(dL);
    add(dL, tex`<p>Loop met de speler door de lagen. Elke laag is een uitwendig product van een kolom u en een rij v. Daarom bestaat een laag altijd uit horizontale en verticale strepen (grijs is nul, licht is positief, donker is negatief). De eerste lagen zijn sterk en geven de grote vormen. Latere lagen zijn zwakker en voegen enkel nog details toe.</p>`);
    const oL = add(dL, '<div></div>');
    const IMGL = Array.from({ length: 24 }, (_, i) => Array.from({ length: 24 }, (_, j) => {
      let v = 40;
      if (Math.hypot(i - 11.5, j - 9.5) < 7.5) v = 210;
      if (i >= 17 && i <= 20 && j >= 3) v = 130;
      if (Math.hypot(i - 9, j - 7) < 1.6 || Math.hypot(i - 9, j - 12) < 1.6) v = 60;
      return v;
    }));
    const SL = svdJacobi(IMGL), totL = SL.s.reduce((q, v) => q + v * v, 0);
    const layer = k => SL.U.map(u => SL.V.map(v => u[k] * SL.s[k] * v[k]));
    const subL = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
    ui.stepper(dL, 12, i => {
      const k = i + 1, ks = subL(k), k1 = subL(k + 1), Lk = layer(i), mx = Math.max(...Lk.flat().map(Math.abs)) || 1;
      const showL = Lk.map(r => r.map(v => 128 + 127 * v / mx)), Ak = clamp255(lowRank(SL, k));
      const kept = SL.s.slice(0, k).reduce((q, v) => q + v * v, 0) / totL;
      oL.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start;margin-top:8px"><div>${imgTag(showL, 'laag ' + k, 170)}<p class="caption" style="text-align:center">laag ${k}: σ${ks}u${ks}v${ks}ᵀ</p></div><div>${imgTag(Ak, 'som van ' + k + ' lagen', 170)}<p class="caption" style="text-align:center">som van ${k} ${k === 1 ? 'laag' : 'lagen'}</p></div><div>${imgTag(IMGL, 'origineel', 170)}<p class="caption" style="text-align:center">origineel</p></div></div>`
        + `<div class="readout"><span class="chip"><b>σ${ks}</b>${nl(SL.s[i], 1)}</span><span class="chip"><b>σ${ks}/σ₁</b>${nl(SL.s[i] / SL.s[0], 3)}</span><span class="chip ${kept > 0.99 ? 'good' : ''}"><b>energie in ${k} ${k === 1 ? 'laag' : 'lagen'}</b>${nl(100 * kept, 2)}%</span><span class="chip"><b>fout ‖A − A${ks}‖₂ = σ${k1}</b>${nl(SL.s[k] || 0, 1)}</span></div>`;
    }, { label: 'Laag', fmt: i => i + 1, speed: 1200 });
    ui.info(dL, 'De lagen zijn gesorteerd op σᵢ, dus de eerste laag draagt het meeste bij. Een rang-1-laag kan enkel rechthoekige strepen maken; een cirkel heeft daarom veel lagen nodig, terwijl de horizontale balk onderaan al in één laag past. De fout na k lagen is in de 2-norm precies σ_{k+1}, de sterkte van de eerste laag die je weglaat.');
    add(root, B('stelling', ' 12.2.1 (Eckart–Young–Mirsky)', tex`<p>De afgeknotte SVD is niet alleen een redelijke keuze. Van <em>alle</em> matrices met rang hoogstens k heeft zij de kleinste fout, zowel in de 2-norm als in de Frobeniusnorm:</p>
$$\begin{aligned}\|A-A_k^{\mathrm{swo}}\|_2&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_2,\\\|A-A_k^{\mathrm{swo}}\|_F&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_F.\end{aligned}$$`));
    add(root, P(tex`<p><b>Spectrale norm.</b> Neem \(B=XY^*\in\mathcal M_k\), met \(Y\in\mathbb C^{n\times k}\). De ruimte \(\langle v_1,\dots,v_{k+1}\rangle\) heeft dimensie \(k+1\), de nulruimte \(\mathcal N(Y^*)\) minstens \(n-k\); samen meer dan \(n\), dus er is een \(w\) met \(\|w\|_2=1\) in beide. Schrijf \(w=\sum_{i=1}^{k+1}c_iv_i\), met \(\sum|c_i|^2=1\). Omdat \(Y^*w=0\) is \((B-A)w=-Aw\), en</p>
$$\begin{aligned}\|B-A\|_2&\ge\|Aw\|_2=\Bigl\|\sum_{i=1}^{k+1}c_i\sigma_iu_i\Bigr\|_2\\&\ge\sigma_{k+1}\Bigl\|\sum_{i=1}^{k+1}c_iu_i\Bigr\|_2=\sigma_{k+1},\end{aligned}$$
<p>door de orthonormaliteit van de \(u_i\). Met (12.7): \(B\) is niet beter dan \(A_k^{\mathrm{swo}}\).</p>
<p><b>Frobenius-norm.</b> Noteer \(\sigma_i(\cdot)\) voor de \(i\)-de singuliere waarde en \((\cdot)_\ell^{\mathrm{swo}}\) voor de afgeknotte SVD van rang \(\ell\). Pas het spectrale resultaat toe op \(A-B\): voor \(i\ge2\) is</p>
$$\begin{aligned}\sigma_i(B-A)&=\bigl\|(A-B)-(A-B)_{i-1}^{\mathrm{swo}}\bigr\|_2\\&=\bigl\|A-\underbrace{\bigl(B+(A-B)_{i-1}^{\mathrm{swo}}\bigr)}_{\text{rang}\le i+k-1}\bigr\|_2\\&\ge\sigma_{k+i}(A),\end{aligned}$$
<p>en ook \(\sigma_1(B-A)=\|B-A\|_2\ge\sigma_{k+1}(A)\). Met \(p=\min(m,n)\):</p>
$$\begin{aligned}\|B-A\|_F^2&=\sum_{i=1}^p\sigma_i(B-A)^2\ge\sum_{i=1}^{p-k}\sigma_i(B-A)^2\\&\ge\sum_{i=1}^{p-k}\sigma_{k+i}(A)^2=\|A_k^{\mathrm{swo}}-A\|_F^2.\end{aligned}$$`));
    add(root, B('welke methode kies je?', ': nauwkeurigheid tegenover rekentijd', tex`<ul><li><b>SVD:</b> kies deze als je de best mogelijke benadering nodig hebt of de fout nauwkeurig wil kunnen bepalen. De afgeknotte SVD is optimaal voor beide besproken normen.</li>
<li><b>QR met kolomverwisselingen:</b> kies deze als snelheid belangrijk is en een goede, maar niet noodzakelijk optimale benadering volstaat. Je kan de factorisatie vroeg stoppen en hoeft niet alle singuliere vectoren te berekenen.</li></ul>
<p>Voor dezelfde k is de SVD-fout nooit groter dan de QR-fout. De QR-benadering is meestal goedkoper om te berekenen; de precieze tijd hangt af van de matrix en de implementatie.</p>`));

    add(root, B('voorbeeld', ': afkappen en de twee foutnormen', tex`<p><b>Gegeven.</b> Singuliere waarden \(5,3,1\).</p>
<h4>Fouten volgens (12.7)</h4>
<p>\(k=1\): \(\|A-A_1\|_2=3\) en \(\|A-A_1\|_F=\sqrt{9+1}=\sqrt{10}\).</p>
<p>\(k=2\): \(\|A-A_2\|_2=1=\|A-A_2\|_F\).</p>
<h4>Energie</h4>
<p>\(\|A\|_F^2=25+9+1=35\). Rang 1 bewaart \(25/35=5/7\approx71\%\), rang 2 \(34/35\approx97\%\).</p>
<p>De 2-norm kijkt enkel naar de grootste weggelaten bijdrage. De Frobeniusnorm telt de energie van alle weggelaten bijdragen samen. Vermeld dus altijd welke norm je bedoelt.</p>
<p><b>Besluit.</b> Wil je minstens 95% van de Frobenius-energie, dan kies je \(k=2\). Geen enkele matrix van rang hoogstens \(k\) doet beter.</p>`));
    add(root, B('voorbeeld', ': QR met kolomverwisselingen tegenover SVD', tex`<p><b>Gegeven.</b> Een \(3\times2\)-matrix met kolommen \(a_1=(1,0,0)^T\) en \(a_2=(1,10^{-2},0)^T\).</p>
<h4>QR met kolomverwisselingen, k = 1</h4>
<p>\(\|a_2\|>\|a_1\|\), dus \(a_2\) komt vooraan: \(q_1=a_2/\|a_2\|\). De rest van \(a_1\) na projectie is \(a_1-(q_1^Ta_1)q_1\), met kwadraat \(1-1/1.0001\), dus norm \(\approx0.0100\). Dat is de fout van \(A_1^{\mathrm{qr}}\) (één restkolom: 2-norm = Frobenius-norm).</p>
<h4>SVD, k = 1</h4>
<p>\(A^TA\) heeft rijen \((1,1)\) en \((1,1.0001)\): \(\sigma_1^2+\sigma_2^2=2.0001\) en \(\sigma_1^2\sigma_2^2=\det=10^{-4}\). Dus \(\sigma_2^2\approx10^{-4}/2.0001\), \(\sigma_2\approx0.00707\), en \(\|A-A_1^{\mathrm{swo}}\|=\sigma_2\).</p>
<p><b>Besluit.</b> De QR-fout is een factor \(\sqrt2\) groter. QR met pivotering kiest één bestaande kolom als richting; de SVD kiest de beste richting, hier tussen de twee bijna evenwijdige kolommen in. SVD is optimaal, QR is goedkoper en vaak goed genoeg.</p>`));
    add(root, B('voorbeeld', ': geheugenwinst', tex`<p><b>Gegeven.</b> \(A\in\mathbb R^{512\times512}\), benaderd door \(U_k\Sigma_kV_k^T\) met \(k=20\).</p>
<p>Volledig: \(512^2=262144\) getallen. Factoren: \(512\cdot20+20+20\cdot512=20500\) getallen, een factor \(\approx12.8\) minder.</p>
<p><b>Besluit.</b> In het algemeen \(k(m+n+1)\) in plaats van \(mn\).</p>`));

    add(root, B('werkwijze', ': kies de rang vanuit de fout die je toelaat', tex`<p>De singuliere waarden geven vooraf een principiële manier om \(k\) te kiezen. Voor een absolute tolerantie \(\varepsilon\) in de 2-norm moet</p>
$$\sigma_{k+1}\le\varepsilon.$$
<p>Voor de Frobenius-norm moet de <em>staartenergie</em> klein genoeg zijn:</p>
$$\sum_{i=k+1}^r\sigma_i^2\le\varepsilon^2.$$
<p>Voor een relatieve fout deel je deze fouten door respectievelijk \(\sigma_1\) of \(\|A\|_F\). Zo koppel je de rangkeuze aan een meetbare fout, in plaats van \(k\) zomaar te raden.</p>`));

    add(root, tex`<div class="prose"><h2>Voorbeeld 12.1: een grijswaardenbeeld</h2>
<p>Een beeld van \(512\times512\) pixels is een matrix \(A\) met elementen tussen 0 (zwart) en 255 (wit), elk één byte. De cursus berekent een QR met kolomverwisselingen en een SVD, en vergelijkt de relatieve fouten</p>
$$\begin{aligned}&\frac{\|\tilde A_k^{\mathrm{qr}}-A\|}{\|A\|},\quad\frac{\|\tilde A_k^{\mathrm{swo}}-A\|}{\|A\|},\\&\|\cdot\|=\|\cdot\|_F\text{ en }\|\cdot\|_2,\end{aligned} \tag{12.8}$$
<p>waarbij de tilde betekent dat elk element afgerond is naar een geheel getal tussen 0 en 255. Zowel \(|r_{ii}|\) als \(\sigma_i\) dalen sterk: dat is het compressiepotentieel. Voor dezelfde rang is de SVD-fout kleiner, zoals de stelling voorspelt; met \(k=20\) is het beeld al goed herkenbaar. De demo doet hetzelfde met een eigen beeld van \(96\times96\) pixels.</p></div>`);

    const d = ui.demo(root, 'Voorbeeld 12.1', 'Een beeld comprimeren met SVD en met QR',
      tex`Kies de rang \(k\). Je ziet het origineel, \(\tilde A_k^{\mathrm{swo}}\) en \(\tilde A_k^{\mathrm{qr}}\) (afgerond op 0..255), en de relatieve fouten (12.8) als functie van \(k\), zonder afronding.`);
    openDemo(d);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let k = 10;
    const draw = () => {
      const I = h12Image(), n = 96;
      const As = clamp255(lowRank(I.S, k)), Aq = clamp255(qrApprox(I.F, k, n, n));
      const diff = (X) => fro(X.map((r, i) => r.map((v, j) => v - I.A[i][j]))) / I.nA;
      const ks = [...Array(40).keys()].map(i => i + 1);
      out.innerHTML = `<div class="split"><div>${imgTag(I.A, 'origineel', 170)}<p class="caption">origineel (96×96)</p></div><div>${imgTag(As, 'SVD-benadering', 170)}<p class="caption">SVD, rang ${k}</p></div><div>${imgTag(Aq, 'QR-benadering', 170)}<p class="caption">QR met pivot, rang ${k}</p></div></div>`
        + `<div class="split"><div>${ui.plot({ x: [1, 40], y: [1e-3, 1], ylog: true, xlabel: 'k', ylabel: 'relatieve fout', height: 210,
          series: [{ pts: ks.map(j => [j, Math.max(1e-3, I.Q.fro[j - 1] / I.nA)]), color: 'var(--hot)', width: 2, label: 'QR, Frobenius' },
            { pts: ks.map(j => [j, Math.max(1e-3, I.Q.two[j - 1] / I.n2)]), color: 'var(--warm)', dash: '4 3', label: 'QR, 2-norm' },
            { pts: ks.map(j => [j, Math.max(1e-3, I.sfro[j - 1] / I.nA)]), color: 'var(--accent)', width: 2, label: 'SVD, Frobenius' },
            { pts: ks.map(j => [j, Math.max(1e-3, I.S.s[j] / I.n2)]), color: 'var(--ok)', dash: '4 3', label: 'SVD, 2-norm' },
            { pts: [[k, 1e-3], [k, 1]], color: 'var(--muted)', width: 1 }] })}</div>`
        + `<div>${ui.plot({ x: [1, 96], y: [1e-1, 1e5], ylog: true, xlabel: 'i', height: 210,
          series: [{ pts: I.S.s.map((s, i) => [i + 1, Math.max(0.1, s)]), color: 'var(--accent)', width: 2, label: 'σᵢ' },
            { pts: I.Q.rdiag.map((r, i) => [i + 1, Math.max(0.1, r)]), color: 'var(--hot)', marker: true, r: 2, label: '|rᵢᵢ| (eerste 40)' }] })}</div></div>`
        + `<div class="readout"><span class="chip good"><b>SVD: ‖Ã−A‖_F/‖A‖_F</b>${nl(diff(As), 4)}</span><span class="chip"><b>QR: ‖Ã−A‖_F/‖A‖_F</b>${nl(diff(Aq), 4)}</span><span class="chip"><b>σ_{k+1}/σ₁</b>${nl(I.S.s[k] / I.n2, 4)}</span><span class="chip"><b>opslag</b>${k * (2 * n + 1)} i.p.v. ${n * n} (${nl(n * n / (k * (2 * n + 1)), 1)}×)</span></div>`;
    };
    ui.slider(c, { label: 'rang k', min: 1, max: 40, step: 1, value: k, fmt: v => v }, v => { k = v; draw(); });
    draw();
    ui.info(d, 'De gestippelde 2-norm-curve van de SVD is precies σ_{k+1}/σ₁ (12.7); geen enkele rang-k matrix doet beter (Eckart–Young). De QR-curves liggen er steeds boven, maar volgen hetzelfde verloop: |rᵢᵢ| daalt ongeveer zoals σᵢ. Bij rang 1 zie je enkel horizontale en verticale strepen: een uitwendig product u vᵀ. De opslagwinst k(m+n+1) tegenover mn is pas groot als k klein is.');

    ui.quiz(root, { q: 'Een matrix heeft singuliere waarden 6, 2, 2, 1. Wat is ‖A − A₂‖_F voor de beste rang-2 benadering?',
      opts: ['√5', '2', '3', '√45'], correct: 0,
      why: 'Volgens (12.7) is ‖A − A₂‖_F = √(σ₃² + σ₄²) = √(4 + 1) = √5, en ‖A − A₂‖₂ = σ₃ = 2.' });
  },
  kern: [
    tex`\(\mathcal M_k=\{B:\operatorname{rang}B\le k\}\) is geen deelruimte; rang-\(k\) betekent \(B=XY^*\), opslag \(k(m+n)\).`,
    tex`QR met kolomverwisselingen: \(AP=QR\) (12.4) met \(|r_{11}|\ge|r_{22}|\ge\dots\) (12.5); \(A_k^{\mathrm{qr}}=Q_kR_kP^T\).`,
    tex`Afgeknotte SVD \(A_k^{\mathrm{swo}}=\sum_{i\le k}\sigma_iu_iv_i^*\) (12.6): fout \(\sigma_{k+1}\) in 2-norm, \(\sqrt{\sum_{i>k}\sigma_i^2}\) in F-norm (12.7).`,
    tex`Eckart–Young–Mirsky: \(A_k^{\mathrm{swo}}\) is optimaal in beide normen; QR is goedkoper maar niet optimaal.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Een matrix heeft singuliere waarden \(4,2,2,1\). Bereken \(\|A-A_2\|_2\), \(\|A-A_2\|_F\) en het aandeel energie van rang 2.</p>`,
      a: tex`<p>\(\|A-A_2\|_2=\sigma_3=2\), \(\|A-A_2\|_F=\sqrt{4+1}=\sqrt5\). Energie \(\|A\|_F^2=16+4+4+1=25\); rang 2 bewaart \(20/25=80\%\).</p>` },
    { t: 'reken', q: tex`<p>Hoeveel getallen kost een rang-10-benadering van een \(1000\times200\)-matrix, en hoeveel de volledige matrix?</p>`,
      a: tex`<p>\(k(m+n+1)=10\cdot1201=12010\) tegenover \(mn=200000\): ongeveer 16.7 keer minder.</p>` },
    { t: 'begrip', q: tex`<p>Toon met een voorbeeld aan dat \(\mathcal M_1(2,2)\) geen deelruimte is. Waarom is dat belangrijk?</p>`,
      a: tex`<p>\(e_1e_1^T+e_2e_2^T=I_2\) heeft rang 2. Omdat het geen deelruimte is, kan je de beste benadering niet vinden met de orthogonale projectie en normaalvergelijkingen van hoofdstuk 3; Eckart–Young heeft een eigen bewijs nodig.</p>` },
    { t: 'begrip', q: tex`<p>Waarom geldt bij QR met kolomverwisselingen \(|r_{11}|\ge|r_{22}|\)?</p>`,
      a: tex`<p>\(|r_{22}|\) is de norm van de grootste restkolom na stap 1. Die restkolommen zijn projecties van de oorspronkelijke kolommen, dus hun norm is hoogstens de oorspronkelijke norm, en die is hoogstens de norm van de gekozen eerste kolom, \(|r_{11}|\).</p>` },
    { t: 'examen', q: tex`<p>Formuleer en bewijs de stelling van Eckart–Young–Mirsky voor de spectrale norm.</p>`,
      a: tex`<p>Zie de stelling en het bewijs hierboven: kies \(w\in\langle v_1..v_{k+1}\rangle\cap\mathcal N(Y^*)\) van norm 1 (de dimensies tellen op tot meer dan \(n\)); dan is \(\|B-A\|_2\ge\|Aw\|_2\ge\sigma_{k+1}\) \(=\|A_k^{\mathrm{swo}}-A\|_2\).</p>` },
  ],
});
