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
  lead: 'Hoe beschrijf je een grote matrix met veel minder getallen? Je zoekt een matrix van lage rang die er dicht bij ligt. De afgeknotte SVD geeft de best mogelijke, QR met kolomverwisselingen een goedkopere.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een matrix kan duizenden of miljoenen getallen bevatten. Toch zit er vaak weinig echte informatie in. In een foto lijken buurpixels op elkaar. Veel kolommen zijn dan bijna combinaties van een paar vaste patronen. Het is zonde om elk getal apart op te slaan.</p>
<p>De <b>rang</b> telt hoeveel onafhankelijke patronen een matrix nodig heeft. Bij rang 1 is elke kolom een veelvoud van één vector. Bij rang 2 is elke kolom een combinatie van twee vectoren, enzovoort.</p>
<p>Kijk naar deze matrix.</p>
$$A=\begin{bmatrix}1&2\\2&4\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}.$$
<p>De tweede kolom is twee keer de eerste. Eén patroon volstaat, dus de rang is 1. Je kan \(A\) dus exact opslaan met de twee vectoren \((1,2)\) en \((1,2)\). Bij deze kleine matrix is dat nog geen winst, want ook dat zijn vier getallen. Een \(n\times n\)-matrix van rang 1 vraagt zo \(2n\) getallen in plaats van \(n^2\). Bij grote matrices wordt die winst enorm.</p>
<p>Bij echte data zijn kolommen zelden exacte veelvouden. Dan kies je een kleine rang \(k\) en zoek je de matrix van rang hoogstens \(k\) die het dichtst bij \(A\) ligt. Dat is een <b>lage-rangbenadering</b>. Deze les beantwoordt drie vragen. Hoe meet je hoe dicht een benadering ligt? Hoe vind je een goede benadering? En wat is de beste?</p>

<h2>Demo, een eerste benadering</h2>
<p><b>Het idee.</b> De matrix \(A\) hieronder heeft singuliere waarden 7 en 1. Uit les 1 weet je dat \(A\) dan een som is van twee lagen van rang 1, namelijk \(\sigma_1u_1v_1^T\) en \(\sigma_2u_2v_2^T\). De eerste laag is sterk, de tweede zwak. Een benadering van rang \(k\) houdt de eerste \(k\) lagen en laat de rest weg.</p>
<p><b>Wat je ziet.</b> Bovenaan staat \(A\) als som van haar twee lagen. Elke laag heeft rang 1, want haar twee kolommen zijn veelvouden van elkaar. Een blauwe rand betekent bewaard, een rode stippelrand betekent weggelaten. Onderaan staan de benadering, de som van de bewaarde lagen, en de fout, de som van de weggelaten lagen. De kleur van een element toont zijn grootte.</p>
<p><b>Probeer dit.</b> Zet \(k\) op 0, 1 en 2. Kijk telkens welke laag waar terechtkomt.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      const A = [[4, 3], [3, 4]], S = svdJacobi(A);
      const layer = i => S.U.map(u => S.V.map(v => S.s[i] * u[i] * v[i]));
      const Ls = [layer(0), layer(1)];
      // kleine matrix met kleur per element: blauw positief, oranje negatief
      const mat = (M, title, sub, state) => {
        const bd = state === 'kept' ? 'var(--accent)' : state === 'drop' ? 'var(--hot)' : 'var(--line)';
        const cells = M.map(r => `<tr>${r.map(v => { const z = Math.abs(v) < 1e-10 ? 0 : v, al = Math.min(1, Math.abs(z) / 4) * 0.55; return `<td style="width:clamp(31px,8.6vw,48px);height:clamp(30px,8vw,38px);padding:0;text-align:center;border:1px solid var(--line);font:600 clamp(12px,3.4vw,15px) var(--font-mono);background:color-mix(in srgb, ${z >= 0 ? 'var(--accent)' : 'var(--warm)'} ${Math.round(100 * al)}%, transparent)">${nl(z, 1)}</td>`; }).join('')}</tr>`).join('');
        return `<div style="text-align:center;opacity:${state === 'drop' ? 0.75 : 1}"><div style="font:600 13px var(--font-body);color:var(--muted);margin-bottom:4px">${title}</div><table aria-label="${title}" style="border-collapse:collapse;margin:0 auto;outline:2.5px ${state === 'drop' ? 'dashed' : 'solid'} ${bd};outline-offset:3px">${cells}</table><div style="font:600 12px var(--font-body);margin-top:8px;color:${state === 'kept' ? 'var(--accent)' : state === 'drop' ? 'var(--hot)' : 'var(--muted)'}">${sub}</div></div>`;
      };
      const op = t => `<div style="align-self:center;font:600 20px var(--font-body);color:var(--muted)">${t}</div>`;
      let k = 1;
      const draw = () => {
        const Ak = lowRank(S, k), E = A.map((row, i) => row.map((v, j) => v - Ak[i][j]));
        const st = i => (i < k ? 'kept' : 'drop'), lab = i => (i < k ? 'bewaard' : 'weggelaten');
        const note = k === 0 ? 'Rang 0 bewaart geen enkele laag. De benadering is de nulmatrix en de fout is A zelf.'
          : k === 1 ? 'Rang 1 bewaart de sterke laag met σ₁ = 7. Alle elementen worden 3.5, het gemiddelde patroon. De zwakke laag met σ₂ = 1 is weggelaten. Zij is precies de fout.'
            : 'Rang 2 bewaart beide lagen. Voor een 2×2-matrix is de benadering dan exact en de fout nul.';
        out.innerHTML = `<div class="scroll-x"><div style="display:flex;gap:clamp(4px,1.5vw,10px);justify-content:center;align-items:flex-start;min-width:max-content;padding:6px 4px">`
          + mat(A, 'A', 'gegeven', '') + op('=') + mat(Ls[0], 'laag 1, σ₁ = 7', lab(0), st(0)) + op('+') + mat(Ls[1], 'laag 2, σ₂ = 1', lab(1), st(1)) + `</div></div>`
          + `<div class="split" style="margin-top:12px"><div>${mat(Ak, `benadering van rang ${k}`, 'som van de bewaarde lagen', '')}</div><div>${mat(E, 'fout A − Aₖ', 'som van de weggelaten lagen', '')}</div></div>`
          + `<p style="margin:10px 0 6px;font-weight:600">${note}</p><div class="readout"><span class="chip"><b>fout in 2-norm</b>${nl(S.s[k] || 0, 3)}</span><span class="chip"><b>fout in Frobeniusnorm</b>${nl(fro(E), 3)}</span><span class="chip ${k ? 'good' : ''}"><b>behouden energie</b>${nl(100 * S.s.slice(0, k).reduce((q, v) => q + v * v, 0) / 50, 0)}%</span></div>`;
      };
      ui.slider(c, { label: 'rang k', min: 0, max: 2, step: 1, value: k, fmt: v => v }, v => { k = v; draw(); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij rang 1 is de benadering de matrix met alle elementen 3.5. Dat is het gemeenschappelijke patroon van \(A\). De fout is precies de weggelaten laag, met elementen \(\pm0.5\). Haar 2-norm is 1, de weggelaten \(\sigma_2\). De behouden energie is \(\sigma_1^2/(\sigma_1^2+\sigma_2^2)=49/50=98\%\). Met twee getallen per vector, dus vier getallen, beschrijf je \(A\) al bijna volledig. Wat die foutmaten precies betekenen, zie je hieronder.</p>

<h2>Hoe meet je de fout?</h2>
<p>De fout van een benadering \(B\) is de matrix \(E=A-B\). Net zoals bij vectoren meet je haar grootte met een norm. Twee normen komen telkens terug.</p>
<p>De <b>Frobeniusnorm</b> telt de kwadraten van alle elementen op en neemt de wortel. Ze meet de totale fout over alle pixels of meetwaarden samen.</p>
$$\|E\|_F=\sqrt{\sum_{i,j}|e_{ij}|^2}.$$
<p>De <b>2-norm</b> meet hoe sterk \(E\) een vector met lengte 1 hoogstens uitrekt. Ze meet dus de grootste fout in één richting.</p>
$$\|E\|_2=\max_{\|x\|_2=1}\|Ex\|_2.$$
<p>Uit de vorige les weet je dat \(\|E\|_2\) de grootste singuliere waarde van \(E\) is, en \(\|E\|_F^2\) de som van alle gekwadrateerde singuliere waarden. De <b>energie</b> van een matrix is \(\|A\|_F^2\). Het aandeel energie dat een benadering behoudt, is een handige maat in procent.</p>

<h2>Het probleem</h2>
<p>Gegeven is \(A\in\mathbb C^{m\times n}\) van rang \(r\). Gezocht is een goede benadering in de verzameling</p>
$$\mathcal M_k(m,n):=\{B\in\mathbb C^{m\times n}:\operatorname{rang}(B)\le k\},\qquad k\lt r.$$
<p>Elke matrix van rang hoogstens \(k\) kan je schrijven als</p>
$$B=XY^*,\qquad X\in\mathbb C^{m\times k},\ Y\in\mathbb C^{n\times k}.$$
<p>Elke kolom van \(B\) is dus een combinatie van de \(k\) kolommen van \(X\). Die twee smalle factoren bevatten samen \(k(m+n)\) getallen in plaats van \(mn\). Bij een beeld van \(512\times512\) pixels en \(k=20\) zijn dat 20480 getallen in plaats van 262144, ongeveer dertien keer minder.</p>
<p>De kwaliteit van een benadering \(B\in\mathcal M_k(m,n)\) meet je met \(\|B-A\|\), voor een matrixnorm \(\|\cdot\|\). Meestal is dat de 2-norm of de Frobeniusnorm van hierboven.</p>
<p>Lage-rangbenaderingen komen op veel plaatsen voor. Bij signaal- en beeldverwerking, bij datacompressie en bij het voorspellen van ontbrekende data, zoals in aanbevelingssystemen. Ook algoritmen voor partiële differentiaalvergelijkingen gebruiken ze, omdat ze een (benaderende) oplossing compact voorstellen. Daar zijn twee redenen voor. Ten eerste besparen de factoren \(X\) en \(Y\) veel geheugen en rekenwerk als \(k\) veel kleiner is dan \(m\) en \(n\). Ten tweede zijn veel fysische systemen en processen achter data van nature laagdimensionaal. Een kleine \(k\) geeft dan al een goede benadering.</p>
<p>Let op. \(\mathcal M_k(m,n)\) is geen deelruimte. Neem \(B_1=e_1e_1^T\) en \(B_2=e_2e_2^T\). Beide hebben rang 1, maar \(B_1+B_2=I_2\) heeft rang 2. De som verlaat de verzameling. Daarom kan je hier niet de orthogonale projectie op een deelruimte gebruiken, zoals bij kleinste kwadraten. De beste benadering vraagt een eigen redenering.</p>

<h2>Via QR met kolomverwisselingen</h2>
<p>Het idee is eenvoudig. Kies de langste kolom als eerste patroon. Trek van alle andere kolommen hun deel langs dat patroon af. Wat overblijft, verklaart het eerste patroon nog niet. Kies daaruit opnieuw de langste restkolom, en herhaal. Zo pak je telkens het sterkste patroon dat nog ontbreekt.</p>
<p>Dat is een QR-factorisatie uit hoofdstuk 2, met één aanpassing. Die werkt zowel met Gram–Schmidt als met Householder-spiegelingen. Vóór stap \(j\) bereken je de 2-norm van alle kolommen die nog niet verwerkt zijn. Bij Householder zijn dat de kolommen \(j\) tot \(n\) van \(R\), beperkt tot de rijen \(j\) tot \(m\). Bij Gram–Schmidt zijn het de restkolommen. De langste kolom verwissel je met kolom \(j\). Pas dan voer je de gewone stap uit. Een verwisseling van kolommen is een vermenigvuldiging rechts met een permutatiematrix. Noem het product van al die permutaties \(P\). Het resultaat is</p>
$$AP=QR,\qquad\text{of}\qquad A=QRP^T, \tag{12.4}$$
<p>met \(Q\) orthonormale kolommen en \(R\) bovendriehoeks. Door de keuze van de langste kolom dalen de diagonaalelementen van \(R\) in grootte.</p>
<p>Waarom? In stap 1 staat de langste kolom van \(A\) vooraan. Een orthogonale transformatie verandert geen lengtes. Dus is \(|r_{11}|\) de norm van de langste kolom van \(A\). Kolom \(j\) van \(R\) heeft dezelfde norm als kolom \(j\) van \(AP\), en die is hoogstens \(|r_{11}|\). Een element van die kolom is nooit groter dan de hele kolom, dus \(|r_{11}|\ge|r_{1j}|\). In stap 2 herhaal je dat op de deelmatrix zonder de eerste rij en kolom. Dan is \(|r_{22}|\) de norm van haar langste kolom. Elke kolom van die deelmatrix is een stuk van een kolom die in stap 1 niet langer was dan \(|r_{11}|\). Dus \(|r_{11}|\ge|r_{22}|\). Om dezelfde reden is \(|r_{22}|\ge|r_{2j}|\). Zo ga je door tot \(j=n\).</p>
$$\begin{aligned}&|r_{11}|\ge|r_{22}|\ge\dots\ge|r_{nn}|,\\&|r_{ii}|\ge|r_{ij}|,\quad i\le j.\end{aligned} \tag{12.5}$$
<p>Stop je na \(k\) stappen, dan heb je de benadering \(A_k^{\mathrm{qr}}=Q_kR_kP^T\) van rang hoogstens \(k\). Hier zijn \(Q_k\) de eerste \(k\) kolommen van \(Q\) en \(R_k\) de eerste \(k\) rijen van \(R\). Volgens (12.5) dragen de eerste rijen van \(R\) het meest bij tot \(A\). Daarom hou je die. De restkolommen die dan overblijven, vormen precies de fout \(AP-Q_kR_k\). De matrix \(P\) hoef je niet als matrix op te slaan. Het volstaat te noteren welke kolommen van plaats gewisseld zijn.</p></div>`);
    root.appendChild(ui.algo('QR met kolomverwisselingen (Gram–Schmidt-vorm)', [
      'c_l := a_l,  l = 1..n',
      'voor j = 1..k',
      '   p := argmax_{l ≥ j} ‖c_l‖₂ ;  verwissel c_j ↔ c_p  (en noteer in P)',
      '   r_jj := ‖c_j‖₂ ;  q_j := c_j / r_jj',
      '   voor l = j+1..n:  r_jl := q_jᵀ c_l ;  c_l := c_l − r_jl q_j',
      'A P − Q_k R_k = [0 … 0  c_{k+1} … c_n]  (de restkolommen)',
    ]));
    add(root, tex`<div class="prose"><h2>Een voorbeeld stap voor stap</h2>
<p>Neem de \(4\times3\)-matrix met kolommen \(a_1=(3,0,4,0)^T\), \(a_2=(1,1,1,1)^T\) en \(a_3=(2,1,2,1)^T\). We voeren het algoritme hierboven uit met \(k=3\).</p>
<p><b>Wat je ziet.</b> De tabel toont de restkolommen na elke stap. Onder elke restkolom staat een staafje met haar norm. De langste restkolom is oranje. Die wordt in de volgende stap gekozen. Blauwe kolommen zijn de vectoren \(q_j\) die al vastliggen. Daaronder groeit \(R\) rij per rij. Rechts staat de fout als je na deze stap zou stoppen.</p>
<p><b>Probeer dit.</b> Druk op Volgende. Let bij elke stap op twee dingen. Welke kolom is het langst? En hoeveel krimpen de andere restkolommen als het deel langs de nieuwe \(q_j\) eraf gaat?</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const out = add(box, '<div></div>'), ctl = add(box, '<div></div>');
      const AQ = [[3, 1, 2], [0, 1, 1], [4, 1, 2], [0, 1, 1]];
      const hist = (() => {
        const C = [0, 1, 2].map(j => AQ.map(r => r[j])), lab = ['a₁', 'a₂', 'a₃'], R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], snaps = [];
        for (let j = 0; j < 3; j++) {
          let best = j; for (let l = j; l < 3; l++) if (Math.hypot(...C[l]) > Math.hypot(...C[best])) best = l;
          snaps.push({ C: C.map(c => c.slice()), lab: lab.slice(), best, R: R.map(r => r.slice()) });
          [C[j], C[best]] = [C[best], C[j]]; [lab[j], lab[best]] = [lab[best], lab[j]];
          for (let i = 0; i < j; i++) [R[i][j], R[i][best]] = [R[i][best], R[i][j]];
          const r = Math.hypot(...C[j]); R[j][j] = r; C[j] = C[j].map(v => v / r);
          for (let l = j + 1; l < 3; l++) { const h = dotv(C[j], C[l]); R[j][l] = h; C[l] = C[l].map((v, i) => v - h * C[j][i]); }
        }
        snaps.push({ C: C.map(c => c.slice()), lab: lab.slice(), best: -1, R: R.map(r => r.slice()) });
        return snaps;
      })();
      const sQ = svdJacobi(AQ).s;
      const td = 'padding:6px 8px;text-align:center;border:1px solid var(--line);font:13px var(--font-mono);font-variant-numeric:tabular-nums';
      const txt = [
        'Begin. De normen zijn 5, 2 en √10 ≈ 3.162. Kolom a₁ is de langste en wordt gekozen. Dus r₁₁ = 5 en q₁ = a₁/5.',
        'Na stap 1. Van a₂ en a₃ is het deel langs q₁ afgetrokken, met r₁₂ = q₁ᵀa₂ = 1.4 en r₁₃ = q₁ᵀa₃ = 2.8. De rest van a₃ (norm 1.470) is langer dan die van a₂ (norm 1.428). Daarom wisselen kolom 2 en 3 van plaats.',
        'Na stap 2. Nu liggen q₁ en q₂ vast. Van a₂ blijft nog een restkolom met norm 0.1925 over. Die wordt r₃₃.',
        'Klaar. AP = QR, waarbij P de volgorde a₁, a₃, a₂ geeft. De diagonaal van R daalt, 5 ≥ 1.470 ≥ 0.1925, zoals (12.5) zegt.',
      ];
      const errK = k => Math.sqrt(hist[k].C.slice(k).reduce((q, c) => q + dotv(c, c), 0));
      ui.stepper(ctl, 4, s => {
        const H = hist[s];
        let t = `<div class="scroll-x"><table aria-label="restkolommen" style="border-collapse:collapse;margin:4px auto"><tr>${H.lab.map((l, c) => `<th style="${td};font-weight:600">${c < s ? 'q' + '₁₂₃'[c] + ' (uit ' + l + ')' : 'rest van ' + l}</th>`).join('')}</tr>`;
        for (let i = 0; i < 4; i++) t += `<tr>${H.C.map((col, c) => `<td style="${td};${c < s ? 'background:var(--accent-soft)' : c === H.best ? 'background:var(--warm-soft);font-weight:600' : ''}">${nl(col[i], 3)}</td>`).join('')}</tr>`;
        t += `<tr>${H.C.map((col, c) => { const nn = Math.hypot(...col); return `<td style="${td};color:var(--muted);vertical-align:bottom">${c < s ? 'vast' : `<div style="height:${Math.max(2, 46 * nn / 5).toFixed(0)}px;width:26px;margin:0 auto 4px;border-radius:3px;background:${c === H.best ? 'var(--warm)' : 'var(--muted)'}"></div>norm ${nl(nn, 4)}`}</td>`; }).join('')}</tr></table></div>`;
        const Rv = H.R.map((r, i) => r.map(v => (i < s ? v : 0)));
        out.innerHTML = t + `<p style="margin:8px 0">${txt[s]}</p><div class="split"><div>${h12MatrixView(Rv, s ? 'R, eerste ' + s + (s === 1 ? ' rij' : ' rijen') : 'R, nog leeg')}</div><div class="readout" style="align-content:start">`
          + (s === 3 ? `<span class="chip"><b>rang 1, fout QR</b>${nl(errK(1), 4)}</span><span class="chip good"><b>rang 1, fout SVD</b>${nl(Math.hypot(sQ[1], sQ[2]), 4)}</span><span class="chip"><b>rang 2, fout QR</b>${nl(errK(2), 4)}</span><span class="chip good"><b>rang 2, fout SVD</b>${nl(sQ[2], 4)}</span>`
            : `<span class="chip"><b>fout van rang ${s} (Frobenius)</b>${nl(errK(s), 4)}</span>`) + '</div></div>';
      }, { label: 'Stap', speed: 2400 });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij de start is \(a_1\) de langste kolom, met norm 5. Na stap 1 zijn de restkolommen van \(a_2\) en \(a_3\) veel korter. Het grootste deel van \(a_3\) lag immers langs \(q_1\), en dat deel is nu verklaard. Elke stap haalt zo het sterkste patroon weg dat nog ontbreekt. Wat overblijft wordt telkens kleiner, en dat zie je aan de dalende diagonaal van \(R\). De fout van rang \(k\) is de Frobeniusnorm van de restkolommen die nog niet gekozen zijn. De laatste stap vergelijkt met de SVD. Voor rang 2 is de QR-fout 0.1925 en de SVD-fout 0.1359. QR komt dus in de buurt, maar is niet optimaal. Waarom de SVD altijd minstens even goed is, zie je hierna.</p>

<h2>Via de SVD</h2>
<p>De SVD schrijft \(A\) als een som van rang-1-lagen \(\sigma_iu_iv_i^*\). De lagen staan loodrecht op elkaar en zijn gesorteerd op sterkte \(\sigma_i\). Hou de eerste \(k\) lagen en laat de rest weg.</p>
$$\begin{aligned}A_k^{\mathrm{swo}}&=U\operatorname{diag}(\sigma_1,\dots,\sigma_k,0,\dots,0)V^*\\&=\sum_{i=1}^k\sigma_iu_iv_i^*.\end{aligned} \tag{12.6}$$
<p>De fout bestaat precies uit de weggelaten lagen. Hun singuliere waarden zijn \(\sigma_{k+1},\dots,\sigma_r\). Dus</p>
$$\begin{aligned}\|A_k^{\mathrm{swo}}-A\|_2&=\sigma_{k+1},\\\|A_k^{\mathrm{swo}}-A\|_F&=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}.\end{aligned} \tag{12.7}$$
<p>Een voorbeeld. Een matrix heeft singuliere waarden 5, 3 en 1. Hou je één laag, dan is de fout 3 in de 2-norm en \(\sqrt{9+1}=\sqrt{10}\) in de Frobeniusnorm. Hou je twee lagen, dan is de fout 1 in beide normen. De energie is \(25+9+1=35\). Rang 1 behoudt \(25/35\approx71\%\), rang 2 behoudt \(34/35\approx97\%\). De 2-norm kijkt enkel naar de grootste weggelaten laag. De Frobeniusnorm telt alle weggelaten lagen samen.</p>

<h2>Demo, laag per laag</h2>
<p><b>Het idee.</b> Formule (12.6) bouwt de benadering laag per laag op. Hier zie je dat gebeuren op een klein beeld van \(24\times24\) pixels, een gezicht met twee ogen boven een balk.</p>
<p><b>Wat je ziet.</b> Links staat de laag \(\sigma_ku_kv_k^T\) zelf. Grijs is nul, licht is positief, donker is negatief. In het midden staat de som van de eerste \(k\) lagen, dus \(A_k^{\mathrm{swo}}\). Rechts staat het origineel. De staafjes eronder tonen de sterkte \(\sigma_i/\sigma_1\) van elke laag. Blauwe staafjes zitten al in de som. De oranje rand duidt de huidige laag aan.</p>
<p><b>Probeer dit.</b> Druk op Volgende tot laag 3 en kijk telkens naar het middelste beeld. Wanneer herken je het gezicht? Ga daarna verder tot laag 12 en let op hoe weinig de latere lagen nog veranderen.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const out = add(box, '<div></div>'), ctl = add(box, '<div></div>');
      const IMG = Array.from({ length: 24 }, (_, i) => Array.from({ length: 24 }, (_, j) => {
        let v = 40;
        if (Math.hypot(i - 11.5, j - 9.5) < 7.5) v = 210;
        if (i >= 17 && i <= 20 && j >= 3) v = 130;
        if (Math.hypot(i - 9, j - 7) < 1.6 || Math.hypot(i - 9, j - 12) < 1.6) v = 60;
        return v;
      }));
      const S = svdJacobi(IMG), tot = S.s.reduce((q, v) => q + v * v, 0);
      const sub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
      ui.stepper(ctl, 12, i => {
        const k = i + 1, ks = sub(k), L = S.U.map(u => S.V.map(v => u[i] * S.s[i] * v[i])), mx = Math.max(...L.flat().map(Math.abs)) || 1;
        const kept = S.s.slice(0, k).reduce((q, v) => q + v * v, 0) / tot;
        out.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:start">${[[L.map(r => r.map(v => 128 + 127 * v / mx)), `laag ${k}`], [clamp255(lowRank(S, k)), `som van ${k} ${k === 1 ? 'laag' : 'lagen'}`], [IMG, 'origineel']].map(([M, t]) => `<div>${imgTag(M, t, 170)}<p class="caption" style="text-align:center">${t}</p></div>`).join('')}</div>`
          + `<div style="margin:10px 0 4px;font:600 13px var(--font-body);color:var(--muted)">sterkte σᵢ/σ₁ van de eerste 12 lagen (blauw zit in de som)</div><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;height:70px">${S.s.slice(0, 12).map((v, q) => `<div title="σ${sub(q + 1)}" style="height:${Math.max(2, 64 * v / S.s[0]).toFixed(0)}px;border-radius:3px 3px 0 0;background:${q < k ? 'var(--accent)' : 'var(--line)'};${q === i ? 'outline:2px solid var(--warm);outline-offset:1px' : ''}"></div>`).join('')}</div><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;text-align:center;font:11px var(--font-mono);color:var(--muted)">${S.s.slice(0, 12).map((_, q) => `<span>${q + 1}</span>`).join('')}</div>`
          + `<div class="readout"><span class="chip"><b>σ${ks}/σ₁</b>${nl(S.s[i] / S.s[0], 3)}</span><span class="chip ${kept > 0.99 ? 'good' : ''}"><b>behouden energie</b>${nl(100 * kept, 2)}%</span><span class="chip"><b>fout in 2-norm = σ${sub(k + 1)}/σ₁</b>${nl((S.s[k] || 0) / S.s[0], 3)}</span></div>`;
      }, { label: 'Laag', fmt: i => i + 1, speed: 1300 });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Elke laag is een kolom \(u_k\) maal een rij \(v_k^T\). Daarom bestaat ze uit horizontale en verticale strepen. Rechthoekige vormen zoals de balk onderaan passen goed in zo'n streeppatroon. De cirkel heeft veel lagen nodig, want een ronde rand is geen streep. Na drie lagen zit er al meer dan 98% van de energie in. De latere lagen zijn zwak en voegen alleen nog randjes toe.</p>

<h2>De afgeknotte SVD is de beste</h2>
<p>De afgeknotte SVD is niet zomaar een goede keuze. Geen enkele andere matrix van rang hoogstens \(k\) ligt dichter bij \(A\), zowel in de 2-norm als in de Frobeniusnorm. Dat is de volgende stelling.</p></div>`);
    add(root, B('stelling', ' 12.2.1 (Eckart–Young–Mirsky)', tex`<p>Voor elke \(k\lt r\) geldt</p>
$$\begin{aligned}\|A-A_k^{\mathrm{swo}}\|_2&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_2,\\\|A-A_k^{\mathrm{swo}}\|_F&=\min_{B\in\mathcal M_k(m,n)}\|A-B\|_F.\end{aligned}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Een matrix \(B\) van rang \(k\) stuurt een hele deelruimte van dimensie \(n-k\) naar nul. Die deelruimte moet de ruimte \(\langle v_1,\dots,v_{k+1}\rangle\) snijden, want samen hebben ze te veel dimensies. Op een vector \(w\) in die doorsnede doet \(B\) niets. \(A\) rekt \(w\) daar minstens met \(\sigma_{k+1}\) uit. Het verschil \(B-A\) is daar dus minstens \(\sigma_{k+1}\). Voor de Frobeniusnorm pas je dat resultaat toe op elke singuliere waarde van \(B-A\) apart.</p>
<p><b>Spectrale norm.</b> Neem \(B=XY^*\in\mathcal M_k\), met \(Y\in\mathbb C^{n\times k}\). De ruimte \(\langle v_1,\dots,v_{k+1}\rangle\) heeft dimensie \(k+1\). De nulruimte \(\mathcal N(Y^*)\) heeft dimensie minstens \(n-k\). Samen is dat meer dan \(n\), dus de twee ruimtes hebben een vector \(w\) met \(\|w\|_2=1\) gemeen. Schrijf \(w=\sum_{i=1}^{k+1}c_iv_i\), met \(\sum|c_i|^2=1\). Omdat \(Y^*w=0\), is \((B-A)w=-Aw\), en</p>
$$\begin{aligned}\|B-A\|_2&\ge\|Aw\|_2=\Bigl\|\sum_{i=1}^{k+1}c_i\sigma_iu_i\Bigr\|_2\\&\ge\sigma_{k+1}\Bigl\|\sum_{i=1}^{k+1}c_iu_i\Bigr\|_2=\sigma_{k+1}.\end{aligned}$$
<p>De ongelijkheid in de eerste regel volgt uit de definitie van de 2-norm, \(\|M\|_2\ge\|Mw\|_2\) als \(\|w\|_2=1\). De tweede ongelijkheid gebruikt \(\sigma_i\ge\sigma_{k+1}\) voor \(i\le k+1\). Omdat de \(u_i\) orthonormaal zijn, is \(\|\sum c_i\sigma_iu_i\|_2^2=\sum|c_i|^2\sigma_i^2\ge\sigma_{k+1}^2\sum|c_i|^2=\sigma_{k+1}^2\). Met (12.7) is \(B\) dus niet beter dan \(A_k^{\mathrm{swo}}\).</p>
<p><b>Frobeniusnorm.</b> Schrijf \(\sigma_i(\cdot)\) voor de \(i\)-de singuliere waarde en \((\cdot)_\ell^{\mathrm{swo}}\) voor de afgeknotte SVD van rang \(\ell\). Pas het resultaat voor de 2-norm toe op \(A-B\). Voor \(i\ge2\) is</p>
$$\begin{aligned}\sigma_i(B-A)&=\bigl\|(A-B)-(A-B)_{i-1}^{\mathrm{swo}}\bigr\|_2\\&=\bigl\|A-\underbrace{\bigl(B+(A-B)_{i-1}^{\mathrm{swo}}\bigr)}_{\text{rang}\le i+k-1}\bigr\|_2\\&\ge\sigma_{k+i}(A),\end{aligned}$$
<p>Lees die drie regels zo. De eerste is (12.7) toegepast op de matrix \(A-B\). Haar \(i\)-de singuliere waarde is de 2-normfout van haar beste benadering van rang \(i-1\). De tweede herschikt de termen. De matrix tussen de haakjes heeft rang hoogstens \(k+(i-1)\), want \(B\) heeft rang hoogstens \(k\) en de afgeknotte SVD rang hoogstens \(i-1\). De derde regel is het resultaat voor de 2-norm, nu met rang \(k+i-1\) in plaats van \(k\). Geen matrix van die rang benadert \(A\) beter dan \(\sigma_{k+i}(A)\).</p>
<p>Voor \(i=1\) geldt ook \(\sigma_1(B-A)=\|B-A\|_2\ge\sigma_{k+1}(A)\), door het eerste deel. Kwadrateer en tel op, met \(p=\min(m,n)\). Je laat eerst de laatste \(k\) termen weg, die positief zijn.</p>
$$\begin{aligned}\|B-A\|_F^2&=\sum_{i=1}^p\sigma_i(B-A)^2\ge\sum_{i=1}^{p-k}\sigma_i(B-A)^2\\&\ge\sum_{i=1}^{p-k}\sigma_{k+i}(A)^2=\|A_k^{\mathrm{swo}}-A\|_F^2.\end{aligned}$$`));
    add(root, tex`<div class="prose"><h2>QR of SVD?</h2>
<p>Een gevolg van de stelling is dat voor elke \(k\)</p>
$$\|A_k^{\mathrm{swo}}-A\|\le\|A_k^{\mathrm{qr}}-A\|,$$
<p>zowel in de 2-norm als in de Frobeniusnorm. Voor dezelfde rang is de fout van de SVD dus nooit groter dan die van QR. QR met kolomverwisselingen is wel goedkoper. Je kan na \(k\) stappen stoppen, en je hoeft geen singuliere vectoren uit te rekenen. Wil je de best mogelijke benadering, of wil je de fout precies kennen, kies dan de SVD. Volstaat een goede benadering en telt de rekentijd, kies dan QR.</p>

<h2>De rang kiezen</h2>
<p>Met (12.7) kies je \(k\) op basis van de fout die je toelaat. Wil je in de 2-norm een fout van hoogstens \(\varepsilon\), neem dan de kleinste \(k\) met \(\sigma_{k+1}\le\varepsilon\). In de Frobeniusnorm moet de energie van de weggelaten lagen klein genoeg zijn.</p>
$$\sum_{i=k+1}^r\sigma_i^2\le\varepsilon^2.$$
<p>Voor een relatieve fout deel je door \(\sigma_1\) of door \(\|A\|_F\). Bij de singuliere waarden 5, 3 en 1 behoudt \(k=2\) al 97% van de energie.</p>
<p>De opslag van \(A_k^{\mathrm{swo}}\) kost \(k\) kolommen \(u_i\), \(k\) getallen \(\sigma_i\) en \(k\) kolommen \(v_i\). Dat zijn \(k(m+n+1)\) getallen in plaats van \(mn\).</p>

<h2>Voorbeeld 12.1, een grijswaardenbeeld</h2>
<p>Een beeld van \(512\times512\) pixels is een matrix \(A\). Elk element ligt tussen 0 (zwart) en 255 (wit) en past in één byte. De cursus berekent een QR met kolomverwisselingen en een SVD. Het beeld in de cursus is de zogenaamde 'Fishing boat'-benchmark uit de USC-SIPI Image Database van de University of Southern California. Dan vergelijkt ze de relatieve fouten</p>
$$\begin{aligned}&\frac{\|\tilde A_k^{\mathrm{qr}}-A\|}{\|A\|},\quad\frac{\|\tilde A_k^{\mathrm{swo}}-A\|}{\|A\|},\\&\|\cdot\|=\|\cdot\|_F\text{ en }\|\cdot\|_2.\end{aligned} \tag{12.8}$$
<p>De tilde betekent dat elk element afgerond is naar een geheel getal tussen 0 en 255. Zowel \(|r_{ii}|\) als \(\sigma_i\) dalen sterk. Dat is wat compressie mogelijk maakt. Voor dezelfde rang is de SVD-fout kleiner, zoals de stelling voorspelt. Met \(k=20\) is het beeld al goed herkenbaar. Het origineel bestaat uit \(512\cdot512=262144\) getallen. De drie factoren van \(A_{20}^{\mathrm{swo}}\) kosten \(512\cdot20+20+20\cdot512=20500\) getallen, minder dan 8%.</p>
<p>De demo doet hetzelfde met een eigen beeld van \(96\times96\) pixels, een zeilbootje met een zon en heuvels.</p>
<p><b>Wat je ziet.</b> Bovenaan staan vier beelden. Het origineel, de SVD-benadering van rang \(k\), het foutbeeld en de QR-benadering van rang \(k\). Het foutbeeld toont \(A-A_k^{\mathrm{swo}}\). Middelgrijs is nul, licht en donker zijn fouten. De balk eronder toont hoeveel getallen de SVD-benadering kost, \(k(2n+1)\) van de \(n^2\). De linkse grafiek toont alle \(\sigma_i\). Blauw bewaar je, grijs laat je weg. De rode lijn is de grens bij \(k\). De rechtse grafiek toont de relatieve fouten (12.8) voor elke \(k\). De grijze verticale lijn staat bij de gekozen \(k\).</p>
<p><b>Probeer dit.</b> Druk op \(k=1\), dan \(k=5\), dan \(k=20\). Kijk telkens eerst naar het SVD-beeld en dan naar het foutbeeld. Vergelijk ten slotte het SVD-beeld met het QR-beeld.</p></div>`);
    {
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'), out = add(box, '<div></div>');
      let k = 5;
      const I = () => h12Image();
      const draw = () => {
        const D = I(), n = 96;
        const As = clamp255(lowRank(D.S, k)), Aq = clamp255(qrApprox(D.F, k, n, n));
        const Es = D.A.map((r, i) => r.map((v, j) => v - As[i][j]));
        const showE = Es.map(r => r.map(v => 128 + 2 * v));
        const rel = X => fro(X.map((r, i) => r.map((v, j) => v - D.A[i][j]))) / D.nA;
        const es = rel(As), eq = rel(Aq), store = k * (2 * n + 1), frac = store / (n * n);
        const ks = [...Array(40).keys()].map(i => i + 1);
        const tile = (M, t, sub) => `<div>${imgTag(M, t, 200)}<p class="caption" style="text-align:center;margin:4px 0 0"><b>${t}</b>${sub ? '<br>' + sub : ''}</p></div>`;
        out.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;align-items:start">`
          + tile(D.A, 'origineel', '9216 getallen')
          + tile(As, `SVD, rang ${k}`, `fout ${nl(100 * es, 1)}%`)
          + tile(clamp255(showE), 'wat de SVD mist', 'A − A' + String(k).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('') + ', grijs is nul')
          + tile(Aq, `QR, rang ${k}`, `fout ${nl(100 * eq, 1)}%`)
          + `</div>`
          + `<div style="margin:12px 0 4px"><div class="caption">opslag: ${store} van ${n * n} getallen (${nl(100 * frac, 1)}%)</div><div style="height:12px;border-radius:6px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden"><div style="height:100%;width:${Math.min(100, 100 * frac).toFixed(1)}%;background:var(--accent)"></div></div></div>`
          + `<div class="split"><div>${ui.plot({ x: [1, 96], y: [1e-1, 1e5], ylog: true, xlabel: 'i', ylabel: 'σᵢ', width: 420, height: 260,
            series: [{ pts: D.S.s.slice(0, k).map((s, i) => [i + 1, Math.max(0.1, s)]), color: 'var(--accent)', marker: true, noLine: true, r: 3, label: `bewaard (${k})` },
              { pts: D.S.s.slice(k).map((s, i) => [i + k + 1, Math.max(0.1, s)]), color: 'var(--muted)', marker: true, noLine: true, r: 2.2, label: 'weggelaten, dat is de fout' },
              { pts: [[k + 0.5, 1e-1], [k + 0.5, 1e5]], color: 'var(--hot)', width: 1.5, dash: '4 3' }] })}</div>`
          + `<div>${ui.plot({ x: [1, 40], y: [1e-3, 1], ylog: true, xlabel: 'rang k', ylabel: 'relatieve fout', width: 420, height: 260,
            series: [{ pts: ks.map(j => [j, Math.max(1e-3, D.Q.fro[j - 1] / D.nA)]), color: 'var(--hot)', width: 2, label: 'QR, Frobenius' },
              { pts: ks.map(j => [j, Math.max(1e-3, D.sfro[j - 1] / D.nA)]), color: 'var(--accent)', width: 2, label: 'SVD, Frobenius' },
              { pts: ks.map(j => [j, Math.max(1e-3, D.Q.two[j - 1] / D.n2)]), color: 'var(--warm)', dash: '5 3', label: 'QR, 2-norm' },
              { pts: ks.map(j => [j, Math.max(1e-3, D.S.s[j] / D.n2)]), color: 'var(--ok)', dash: '5 3', label: 'SVD, 2-norm' },
              { pts: [[k, 1e-3], [k, 1]], color: 'var(--muted)', width: 1 }] })}</div></div>`;
      };
      ui.slider(c, { label: 'rang k', min: 1, max: 40, step: 1, value: k, fmt: v => v }, v => { k = v; draw(); });
      [1, 5, 20].forEach(v => { const b = add(c, `<button type="button" class="pbtn" style="padding:4px 10px">k = ${v}</button>`); b.addEventListener('click', () => { k = v; const inp = c.querySelector('input'); inp.value = v; c.querySelector('output').textContent = v; draw(); }); });
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Bij \(k=1\) bestaat het beeld enkel uit horizontale en verticale strepen, één laag \(\sigma_1u_1v_1^T\). Bij \(k=5\) herken je de lucht, de heuvels en de zon. Het foutbeeld toont wat nog ontbreekt, vooral de randen van het bootje en de textuur. Bij \(k=20\) is het beeld goed herkenbaar en is het foutbeeld bijna overal grijs, terwijl je maar ongeveer 40% van de getallen bewaart.</p>
<p>De linkse grafiek toont alle singuliere waarden. De blauwe bewaar je, de grijze laat je weg. Volgens (12.7) bepalen precies die grijze punten de fout. Ze dalen snel, en daarom werkt de compressie. In de rechtse grafiek is de gestreepte groene lijn \(\sigma_{k+1}/\sigma_1\), de 2-normfout van de SVD. De QR-lijnen liggen telkens boven de SVD-lijnen, zoals de stelling voorspelt, maar volgen hetzelfde verloop.</p></div>`);
    ui.quiz(root, { q: 'Een matrix heeft singuliere waarden 6, 2, 2 en 1. Wat is ‖A − A₂‖_F voor de beste benadering van rang 2?',
      opts: ['√5', '2', '3', '√45'], correct: 0,
      why: 'Volgens (12.7) is ‖A − A₂‖_F = √(σ₃² + σ₄²) = √(4 + 1) = √5. In de 2-norm is de fout σ₃ = 2.' });
  },
});
