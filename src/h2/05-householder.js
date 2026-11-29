/* =====================================================================
   Hoofdstuk 2 · stap 5: QR met Householder-transformaties (§2.3.4)
   ===================================================================== */
lessons.push({
  id: 'h2-householder', title: 'QR met Householder-spiegelingen',
  lead: 'Een spiegeling maakt in één klap alle elementen onder de diagonaal van een kolom nul. Dat is goedkoper dan Givens, en de standaardmethode voor volle matrices.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Naast rotaties is er een tweede soort orthogonale transformatie: de <b>spiegeling</b>. (In \(\mathbb R^n\) is elke orthogonale transformatie een samenstelling van rotaties en spiegelingen.) Ook een spiegeling kan nullen maken, en zelfs meerdere tegelijk.</p></div>`);
    add(root, B('voorbeeld', ': Voorbeeld 2.8, spiegelen in plaats van draaien', tex`<p>Ook</p>
$$F=\begin{bmatrix}0&1\\1&0\end{bmatrix}$$
<p>beeldt \(x=[0\ 1]^T\) af op \([1\ 0]^T\), net als de rotatie uit Voorbeeld 2.6. \(F\) heeft eigenwaarde \(1\) met eigenvector \(v_1=[1\ 1]^T\) en eigenwaarde \(-1\) met eigenvector \(v_2=[1\ \ {-1}]^T\). \(v_1\) is de spiegelas; \(v_2\) is de richting waarin gespiegeld wordt.</p>`));

    add(root, tex`<div class="prose"><h2>De reflector</h2>
<p>De orthogonale projector op het complement van \(\langle v\rangle\) is (2.14): \(P_{\langle v\rangle^\perp}=I-\dfrac{vv^*}{v^*v}\). In \(\mathbb R^3\) is dat de projectie op het vlak met normaal \(v\). Spiegelen is twee keer zo ver gaan: \(x\mapsto x+2(P_{\langle v\rangle^\perp}x-x)\), dus</p>
$$R_{\langle v\rangle^\perp}=I-2\frac{vv^*}{v^*v}. \tag{2.36}$$
<p>Deze matrix is Hermitisch en unitair: \(R^*R=R^2=I\) (twee keer spiegelen brengt je terug).</p>
<h3>Een kolom naar \(e_1\) spiegelen</h3>
<p>Zoek een reflector die de laatste \(m-1\) componenten van \(x\in\mathbb C^m\) nul maakt. Normen blijven bewaard, dus</p>
$$R_{\langle v\rangle^\perp}x=\pm\|x\|_2e_1. \tag{2.37}$$
<p>De spiegelrichting is \(x-R_{\langle v\rangle^\perp}x\):</p>
$$v=x\mp\|x\|_2e_1. \tag{2.38}$$
<p>Beide tekens werken. Kies het teken dat \(\|v\|_2\) zo groot mogelijk maakt: dan is de eerste component \(x_1+\mathrm{sign}(x_1)\|x\|_2\) een <em>som</em> van twee getallen met hetzelfde teken, en vermijd je een gevaarlijke aftrekking. Met \(\mathrm{sign}(x)=1\) voor \(x\ge0\) en \(-1\) voor \(x\lt0\) geeft dat de <b>Householder-transformatie</b></p>
$$F_m=I_m-2\frac{vv^*}{v^*v},\qquad v=x+\mathrm{sign}(x_1)\,\|x\|_2\,e_1. \tag{2.39}$$
<p>Dan is \(F_mx=-\mathrm{sign}(x_1)\|x\|_2e_1\), en \(F_m=F_m^*=F_m^{-1}\).</p></div>`);

    const d0 = ui.demo(root, 'Experiment', 'Waarom het teken in (2.39) ertoe doet',
      tex`Neem \(x=[1\ \ \delta]^T\) met kleine \(\delta\). We berekenen \(Fx\) in dubbele precisie met beide keuzes voor \(v\) en meten hoe ver de tweede component van \(0\) ligt.`);
    const o0 = add(d0, '<div></div>');
    const hh = (d, sg) => { const nx = Math.hypot(1, d), v = [1 + sg * nx, d], vv = v[0] * v[0] + v[1] * v[1], vx = v[0] + v[1] * d; return vv === 0 ? d : Math.abs(d - 2 * vx / vv * v[1]); };
    const good = [], bad = [];
    for (let e = -1; e >= -14; e -= 0.25) { const d = Math.pow(10, e); good.push([-e, Math.max(hh(d, 1), 1e-18)]); bad.push([-e, Math.max(hh(d, -1), 1e-18)]); }
    o0.innerHTML = ui.plot({ x: [1, 14], y: [1e-18, 1], ylog: true, xlabel: '−log₁₀ δ', ylabel: '|(Fx)₂|', height: 230,
      series: [{ pts: bad, color: 'var(--hot)', label: 'v = x − ‖x‖e₁ (aftrekking)' }, { pts: good, color: 'var(--accent)', label: 'v = x + sign(x₁)‖x‖e₁, zoals (2.39)' }, { pts: [[1, 2.2e-16], [14, 2.2e-16]], color: 'var(--muted)', dash: '3 4', label: 'machineprecisie' }] });
    ui.info(d0, 'Met de verkeerde keuze is v₁ = 1 − √(1+δ²) ≈ −δ²/2: een gevaarlijke aftrekking. Voor δ ≈ 10⁻⁸ is v₁ zelfs exact 0, en "nul" wordt dan −δ. Met de keuze uit (2.39) blijft het resultaat op machineprecisie (de getekende 0-waarden liggen op de ondergrens).');

    add(root, B('voorbeeld', ': Householder in ℝ², de tekenkeuze', tex`<p><b>Gegeven.</b> \(x=[3\ 4]^T\), \(\|x\|_2=5\).</p>
<h4>1. Keuze volgens (2.39)</h4>
<p>\(v=x+\mathrm{sign}(3)\cdot5\,e_1=[8\ 4]^T\), \(v^Tv=80\), \(v^Tx=40\). Dus</p>
$$Fx=x-2\frac{v^Tx}{v^Tv}v=x-v=[-5\ \ 0]^T .$$
<h4>2. De andere keuze</h4>
<p>\(v=x-5e_1=[-2\ 4]^T\) met \(v^Tv=20\): kleiner, omdat \(3\) en \(5\) van elkaar afgetrokken worden. Hier gaat dat nog goed, maar voor \(x\) bijna evenwijdig met \(e_1\) verlies je zo cijfers.</p>
<p><b>Besluit.</b> De tekenregel maximaliseert \(\|v\|_2\) en vermijdt gevaarlijke aftrekking.</p>`));
    add(root, B('voorbeeld', ': Householder op [1 2 2]ᵀ', tex`<p><b>Gegeven.</b> \(x=[1\ 2\ 2]^T\), \(\|x\|_2=3\).</p>
<h4>Uitwerking</h4>
<p>\(v=x+3e_1=[4\ 2\ 2]^T\), \(v^Tv=24\), dus voor elke \(q\):</p>
$$Fq=q-\frac{v^Tq}{12}\,v .$$
<p>Op \(x\) zelf: \(v^Tx=12\), dus \(Fx=x-v=[-3\ 0\ 0]^T\).</p>
<p><b>Besluit.</b> Twee nullen in één stap, lengte 3 bewaard. \(F\) zelf hoef je niet als volle matrix te vormen.</p>`));

    add(root, tex`<div class="prose"><h2>Van spiegeling naar QR</h2>
<p>Maak kolom per kolom de nullen onder de diagonaal, met transformaties die de vorige rijen met rust laten:</p>
$$Q_{1,m}^*=F_m,\qquad Q_{k,m}^*=\begin{bmatrix}I_{k-1}&0\\0&F_{m-k+1}\end{bmatrix}.$$
<p>Hier bouw je \(F_{m-k+1}\) uit de onderste \(m-k+1\) elementen van kolom \(k\) van de huidige matrix. Voor een \(4\times3\)-matrix:</p>
$$\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}\xrightarrow{Q_{1,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}$$
$$\xrightarrow{Q_{2,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\xrightarrow{Q_{3,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}$$
$$Q_{3,4}^*Q_{2,4}^*Q_{1,4}^*A=R\quad\Longrightarrow\quad A=(Q_{1,4}Q_{2,4}Q_{3,4})R=QR.$$
<p>Drie spiegelingen in plaats van zes rotaties.</p></div>`);

    const snaps = householderSnapshots(A233);
    const d = ui.demo(root, 'Voorbeeld 2.9, stap voor stap', 'Householder-QR van de matrix (2.33)',
      tex`Elke stap is één spiegeling. Het gekleurde blok verandert; de nieuwe nullen in de kolom zijn groen.`);
    const out = add(d, '<div></div>');
    ui.stepper(d, snaps.length, i => {
      const s = snaps[i], j = s.col;
      out.innerHTML = `<p class="caption">${s.txt}</p>` + ui.matrix(s.R, { d: 4, label: i ? 'R =' : 'A =',
        cls: (r, k) => j === undefined ? '' : (k === j && r > j ? 'newzero' : (r >= j && k >= j ? 'chg' : '')) });
    }, { label: 'Spiegeling' });
    ui.info(d, 'Eindresultaat: diagonaal −3.8730, 5.4711, −6.0220. Vergeleken met Givens (2.34) hebben rij 1 en rij 3 van R een ander teken (en de overeenkomstige kolommen van Q). Dat volgt uit de tekenkeuze in (2.39): de QR-factorisatie is maar uniek op tekens na.');

    add(root, tex`<div class="prose"><h2>Efficiënt rekenen: nooit \(F\) vormen</h2>
<p>Het product met een vector vraagt enkel \(v\):</p>
$$F_mq=q-2\frac{v^*q}{v^*v}\,v. \tag{2.40}$$
<p>Dat kost \(O(m)\) in plaats van \(O(m^2)\). Ook \(Q\) hoef je niet te vormen: \(Qw=Q_{1,m}\cdots Q_{n,m}w\) reken je van rechts naar links uit met (2.40). Wil je \(Q\) toch expliciet, reken dan \(Qe_i\) uit voor \(i=1,\dots,m\).</p></div>`);
    const alg = ui.algo('Algoritme 4 · QR met Householder-transformaties', ['R = A', 'for j = 1 to n do', '    x = R_{j:m, j}', '    vⱼ = x + sign(x₁) ‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    rⱼⱼ = −sign(x₁) ‖x‖₂,   R_{j+1:m, j} = 0', '    for k = j + 1 to n do', '        R_{j:m, k} = R_{j:m, k} − 2 (vⱼ* R_{j:m, k}) vⱼ', '    end for', 'end for', 'for i = 1 to m do', '    w = eᵢ', '    for k = n downto 1 do', '        w_{k:m} = w_{k:m} − 2 (vₖ* w_{k:m}) vₖ', '    end for', '    Q_{1:m, i} = w', 'end for']);
    alg.highlight([4, 8]); root.appendChild(alg);
    add(root, tex`<div class="prose"><h3>Kosten</h3>
<p>Enkel \(R\) (regels 1–10): \(\sim2mn^2-\tfrac23n^3\). Met \(Q\):</p>
$$\sim4m^2n-\tfrac23n^3. \tag{2.41}$$
<p>Vergelijk met (2.35): veel nullen tegelijk maken is fors goedkoper dan Givens. Daarom is Householder de standaard voor volle matrices zonder structuur. (Bij \(w=e_1\) hoeft de lus 13–15 zelfs enkel voor \(k=1\); dat is in (2.41) nog niet benut.)</p>
<div class="scroll-x"><table class="data"><thead><tr><th>methode</th><th>enkel \(R\) of \(\hat Q\)</th><th>met volle \(Q\)</th><th>orthogonaliteit</th></tr></thead><tbody>
<tr><td>Gram-Schmidt (CGS/MGS)</td><td>\(2mn^2\)</td><td>n.v.t.</td><td>gaat verloren</td></tr>
<tr><td>Givens</td><td>\(3mn^2-n^3\)</td><td>\(6m^2n-n^3\)</td><td>machineprecisie</td></tr>
<tr><td>Householder</td><td>\(2mn^2-\tfrac23n^3\)</td><td>\(4m^2n-\tfrac23n^3\)</td><td>machineprecisie</td></tr></tbody></table></div></div>`);
    add(root, B('opmerking', ': Opmerking 2.2, rijen of kolommen', tex`<p>Givens en Householder vermenigvuldigen \(A\) <b>links</b> met unitaire matrices: bewerkingen op rijen. Je bouwt \(Q^*\) op zodat \(Q^*A=R\).</p>
<p>Gram-Schmidt werkt op <b>kolommen</b>, wat neerkomt op rechts vermenigvuldigen. Impliciet bouw je \(\hat R\) zodat \(A\hat R^{-1}=\hat Q\). Dat verklaart de problemen als \(A\) numeriek niet van volle kolomrang is: \(\hat R^{-1}\) is dan slecht geconditioneerd.</p>`));
    ui.quiz(root, { q: 'Je wil de QR-factorisatie van een volle 1000 × 50-matrix, en je hebt enkel R nodig. Welke methode kies je?',
      opts: ['Givens, want die maakt elke nul afzonderlijk', 'Householder: stabiel en het goedkoopst voor een volle matrix', 'Klassiek Gram-Schmidt, want die is lineair in m'], correct: 1,
      why: 'Householder kost ∼2mn² − ⅔n³ en is stabiel. Givens kost ∼3mn² − n³. CGS kost ∼2mn², maar verliest orthogonaliteit; dat is pas een goede keuze met herorthogonalisatie, of als de kolommen één voor één binnenkomen.' });
  },
  kern: [
    tex`Reflector \(I-2vv^*/v^*v\) (2.36): Hermitisch, unitair, zijn eigen inverse. Spiegelt in de richting \(v\) ten opzichte van \(\langle v\rangle^\perp\).`,
    tex`Householder (2.39): \(v=x+\mathrm{sign}(x_1)\|x\|_2e_1\) geeft \(F_mx=-\mathrm{sign}(x_1)\|x\|_2e_1\). Het teken maximaliseert \(\|v\|_2\) en vermijdt een gevaarlijke aftrekking.`,
    tex`QR: per kolom \(j\) één spiegeling \(\mathrm{diag}(I_{j-1},F_{m-j+1})\). Vorm \(F\) nooit: \(Fq=q-2\frac{v^*q}{v^*v}v\) (2.40).`,
    tex`Kost \(\sim2mn^2-\tfrac23n^3\) voor \(R\), \(\sim4m^2n-\tfrac23n^3\) met \(Q\) (2.41): goedkoper dan Givens; standaard voor volle matrices.`,
    tex`Givens/Householder: links vermenigvuldigen (rijen), \(Q^*A=R\). Gram-Schmidt: rechts (kolommen), \(A\hat R^{-1}=\hat Q\) (Opmerking 2.2).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bepaal de Householder-vector voor \(x=[-2\ 1\ 2]^T\) volgens (2.39), en bereken \(Fx\).</p>`,
      a: tex`<p>\(\|x\|_2=3\), \(\mathrm{sign}(-2)=-1\), dus \(v=x-3e_1=[-5\ 1\ 2]^T\), \(v^Tv=30\), \(v^Tx=10+1+4=15\).</p>
<p>\(Fx=x-2\cdot\tfrac{15}{30}v=x-v\) \(=[3\ 0\ 0]^T=-\mathrm{sign}(x_1)\|x\|_2e_1\). ✓</p>` },
    { t: 'begrip', q: tex`<p>Toon aan dat \(F=I-2\dfrac{vv^*}{v^*v}\) Hermitisch en unitair is, en dat \(Fv=-v\) en \(Fw=w\) als \(w\perp v\).</p>`,
      a: tex`<p>\((vv^*)^*=vv^*\), dus \(F^*=F\). \(F^2=I-4\frac{vv^*}{v^*v}+4\frac{v(v^*v)v^*}{(v^*v)^2}=I\), dus \(F^*F=I\).</p>
<p>\(Fv=v-2v=-v\); voor \(w\perp v\) is \(v^*w=0\), dus \(Fw=w\). Eigenwaarden: \(-1\) (één keer) en \(1\) (\(m-1\) keer).</p>` },
    { t: 'reken', q: tex`<p>Bereken met Householder de QR-factorisatie van \(A=\begin{bmatrix}3&1\\4&2\end{bmatrix}\). Vergelijk met de Givens-uitkomst \(R=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix}\).</p>`,
      a: tex`<p>\(v=[8\ 4]^T\), \(v^Tv=80\). Kolom 1: \(Fa_1=[-5\ 0]^T\). Kolom 2: \(v^Ta_2=16\), \(Fa_2=a_2-\tfrac{32}{80}v\) \(=[1-3.2\ \ 2-1.6]^T=[-\tfrac{11}5\ \ \tfrac25]^T\).</p>
<p>\(R=\begin{bmatrix}-5&-11/5\\0&2/5\end{bmatrix}\), \(Q=F=\tfrac15\begin{bmatrix}-3&-4\\-4&3\end{bmatrix}\). De eerste rij van \(R\) en de eerste kolom van \(Q\) hebben een ander teken dan bij Givens; het product is hetzelfde.</p>` },
    { t: 'examen', q: tex`<p>Vergelijk Gram-Schmidt, Givens en Householder voor de QR-factorisatie: kost, stabiliteit en typisch gebruik. Wanneer kies je welke?</p>`,
      a: tex`<p><b>Gram-Schmidt</b>: \(\sim2mn^2\), levert \(\hat Q\) rechtstreeks, maar verliest orthogonaliteit (CGS sterk, MGS minder); met herorthogonalisatie bruikbaar. Kies het als \(m\gg n\), als de kolommen één voor één komen (Arnoldi), of als je enkel \(\hat Q\) wil.</p>
<p><b>Givens</b>: \(\sim3mn^2-n^3\) voor \(R\), stabiel. Kies het als er weinig nullen te maken zijn (Hessenberg, bijna-driehoekige of ijle matrices), of om een QR bij te werken na een kleine wijziging.</p>
<p><b>Householder</b>: \(\sim2mn^2-\tfrac23n^3\) voor \(R\), stabiel. Standaard voor volle matrices.</p>` },
  ],
});
