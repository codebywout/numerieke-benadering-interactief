/* =====================================================================
   Hoofdstuk 2 · stap 6: Beste benadering en kleinste kwadraten (§2.4)
   ===================================================================== */
lessons.push({
  id: 'h2-kk', title: 'Beste benadering en kleinste kwadraten',
  lead: 'De beste benadering van b in een deelruimte is de orthogonale projectie. Bereken ze via QR, niet via het normaalstelsel: dat kwadrateert het conditiegetal.',
  build(root) {
    add(root, tex`<div class="prose">
<p>Neem een deelruimte \(\mathcal D=\langle a_1,\dots,a_n\rangle\subset\mathbb C^m\) met \(m\gt n\), en een vector \(b\in\mathbb C^m\). Zoek de beste benadering van \(b\) in \(\mathcal D\) in de 2-norm. Met \(A=[a_1\ \cdots\ a_n]\) en \(R(A)=\mathcal D\) wordt dat: zoek \(\hat x\in\mathbb C^n\) waarvoor</p>
$$\min_{x\in\mathbb C^n}\|Ax-b\|_2 \tag{2.42}$$
<p>bereikt wordt. Dan is \(\hat y=A\hat x\) de beste benadering. Dit is het <b>kleinste-kwadratenprobleem</b>.</p></div>`);
    add(root, B('voorbeeld', ': Voorbeeld 2.10, meetgegevens vereffenen', tex`<p><b>Gegeven.</b> Meetpunten \((x_i,y_i)\), \(i=1,\dots,m\), en basisfuncties \(g_1,\dots,g_n\). Zoek</p>
$$f(x)\approx V(x)=c_1g_1(x)+\dots+c_ng_n(x). \tag{2.43}$$
<h4>1. Overgedetermineerd stelsel</h4>
<p>Voor \(m\gt n\) is interpolatie \(V(x_i)=y_i\) te streng. Vraag \(V(x_i)\approx y_i\):</p>
$$\underbrace{\begin{bmatrix}g_1(x_1)&\cdots&g_n(x_1)\\\vdots&&\vdots\\g_1(x_m)&\cdots&g_n(x_m)\end{bmatrix}}_{A}\underbrace{\begin{bmatrix}c_1\\\vdots\\c_n\end{bmatrix}}_{x}\approx\underbrace{\begin{bmatrix}y_1\\\vdots\\y_m\end{bmatrix}}_{b}.$$
<h4>2. Waarom "kleinste kwadraten"</h4>
$$\|Ax-b\|_2^2=\sum_{i=1}^m\big(y_i-V(x_i)\big)^2 .$$
<p>Je minimaliseert de som van de kwadraten van de afwijkingen tussen meting en model. (In de cursus loopt de som tot \(n\); dat moet \(m\) zijn: er zijn \(m\) meetpunten.)</p>`));

    add(root, tex`<div class="prose"><h2>Karakterisering: loodrecht residu</h2>
<p><b>Stelling 2.4.1.</b> \(\hat y\in\mathcal D\) is een beste benadering van \(b\) als \(b-\hat y\perp\mathcal D\).</p></div>`);
    add(root, P(tex`<p>Neem een willekeurige \(y\in\mathcal D\). Dan ligt \(y-\hat y\) in \(\mathcal D\), dus loodrecht op \(b-\hat y\). Pythagoras geeft</p>
$$\|b-y\|_2^2=\|b-\hat y\|_2^2+\|y-\hat y\|_2^2\ge\|b-\hat y\|_2^2. \tag{2.44}$$
<p>Geen enkele \(y\) doet beter dan \(\hat y\).</p>`));
    add(root, B('voorbeeld', ': controle via Pythagoras', tex`<p><b>Gegeven.</b> \(b=[1\ 2\ 3]^T\), \(\mathcal D=\{x_3=0\}\), \(\hat y=[1\ 2\ 0]^T\), kandidaat \(y=0\).</p>
<h4>Uitwerking</h4>
<p>\(\|b-y\|_2^2=14\) en \(\|b-\hat y\|_2^2+\|y-\hat y\|_2^2=9+5=14\).</p>
<p><b>Besluit.</b> Elke andere kandidaat in het vlak maakt de tweede term strikt positief.</p>`));
    add(root, tex`<div class="prose"><p><b>Stelling 2.4.2 (orthogonale projectiestelling).</b> De beste benadering van \(b\) in \(\mathcal D\) bestaat en is uniek:</p>
$$\hat y=P_{\mathcal D}b, \tag{2.45}$$
<p>met \(P_{\mathcal D}\) de orthogonale projector op \(\mathcal D\).</p></div>`);
    add(root, P(tex`<p>Volgens (2.8) is \(b=P_{\mathcal D}b+(I-P_{\mathcal D})b\), dus \(b-\hat y=(I-P_{\mathcal D})b\in N(P_{\mathcal D})=\mathcal D^\perp\). Stelling 2.4.1 zegt dat \(\hat y\) een beste benadering is. Uniciteit: als ook \(y\) optimaal is, dan geeft (2.44) \(\|y-\hat y\|_2=0\).</p>`));
    add(root, tex`<div class="prose"><p><b>Stelling 2.4.3 (normaalstelsel).</b> \(\hat x\) lost (2.42) op als en slechts als</p>
$$A^*A\,x=A^*b. \tag{2.46}$$</div>`);
    add(root, P(tex`<p><b>Nodig.</b> Als \(A\hat x=\hat y\), dan \(b-A\hat x\perp\mathcal D\), dus \(a_i^*(b-A\hat x)=0\) voor \(i=1,\dots,n\). In matrixvorm is dat (2.46).</p>
<p><b>Voldoende.</b> (2.46) zegt \(A^*(A\hat x-b)=0\), dus \(A\hat x-b\perp\mathcal D\). Volgens de vorige stellingen is \(A\hat x=\hat y\).</p>`));
    add(root, tex`<div class="prose"><p>\(A^*A\) is de grammatrix \(G\) van de basis. Is \(A\) van volle kolomrang, dan is ze inverteerbaar en</p>
$$\hat x=(A^*A)^{-1}A^*b=A^+b, \tag{2.47}$$
<p>en \(\hat y=A(A^*A)^{-1}A^*b\): precies de projector (2.13). Is \(A\) niet van volle rang, dan heeft (2.46) oneindig veel oplossingen (zie Opmerking 2.5).</p></div>`);
    add(root, B('voorbeeld', ': de beste benadering berekenen', tex`<p><b>Gegeven.</b> \(A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}\), \(b=[1\ 2\ 3]^T\).</p>
<h4>1. Normaalstelsel</h4>
<p>\(A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix}\), \((A^TA)^{-1}=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}\), \(A^Tb=[3\ 5]^T\).</p>
<h4>2. Oplossing</h4>
$$\hat x=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}\begin{bmatrix}3\\5\end{bmatrix}=\tfrac13\begin{bmatrix}1\\7\end{bmatrix},$$
$$\hat y=A\hat x=\tfrac13[1\ 8\ 7]^T .$$
<h4>3. Controle</h4>
<p>Residu \(b-\hat y=\tfrac13[2\ \ {-2}\ \ 2]^T\): inproduct \(\tfrac13(2-2)=0\) met \(a_1\) en \(\tfrac13(-2+2)=0\) met \(a_2\). ✓</p>`));
    add(root, B('voorbeeld', ': rechte door drie punten', tex`<p><b>Gegeven.</b> Punten \((0,1)\), \((1,2)\), \((2,2)\), model \(a+bt\).</p>
<h4>Uitwerking</h4>
$$A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\qquad b=\begin{bmatrix}1\\2\\2\end{bmatrix},\qquad\begin{bmatrix}3&3\\3&5\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}5\\6\end{bmatrix}.$$
<p>Determinant \(15-9=6\), dus \(a=\tfrac{25-18}6=\tfrac76\) en \(b=\tfrac{18-15}6=\tfrac12\).</p>
<p><b>Besluit.</b> De rechte \(\tfrac76+\tfrac12t\). Verderop komt dezelfde rechte uit QR.</p>`));

    add(root, tex`<div class="prose"><h2>Met een orthogonale basis</h2>
<p>Zijn de \(a_j\) orthogonaal, dan is het normaalstelsel diagonaal:</p>
$$\hat x_j=\frac{a_j^*b}{a_j^*a_j},\qquad\hat y=\sum_{j=1}^n\frac{a_j^*b}{a_j^*a_j}\,a_j. \tag{2.48}$$
<p>Dit zijn de formules uit de eerste stap, maar nu hoeft \(b\) niet in \(\mathcal D\) te liggen: ze geven dan de beste benadering. En breid je de ruimte uit met één basisvector, dan komt er enkel een term bij; de andere coëfficiënten blijven. Bij een scheve basis is dat niet zo.</p></div>`);
    add(root, B('voorbeeld', ': Voorbeeld 2.11, de ruimte uitbreiden', tex`<p><b>Gegeven.</b> De basissen uit Voorbeeld 2.1 met \(\eta=0.1\), uitgebreid tot drie vectoren:</p>
$$a_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\ a_2=\begin{bmatrix}1\\0.1\\0.1\end{bmatrix},\ a_3=\begin{bmatrix}1\\0.1\\0.3\end{bmatrix};$$
$$q_1=\begin{bmatrix}1\\0\\0\end{bmatrix},\ q_2=\tfrac1{\sqrt2}\begin{bmatrix}0\\1\\1\end{bmatrix},\ q_3=\tfrac1{\sqrt2}\begin{bmatrix}0\\1\\-1\end{bmatrix}.$$
<p>De ruimten zijn genest gelijk: \(\langle a_1,\dots,a_i\rangle=\langle q_1,\dots,q_i\rangle\). (In de cursus staat \(\langle q_1,q_2,q_2\rangle\); dat moet \(\langle q_1,q_2,q_3\rangle\) zijn.) We benaderen \(b=[1\ 1\ 2]^T\) in \(\langle a_1,\dots,a_i\rangle\) voor \(i=1,2,3\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(i\)</th><th>\(P_{\langle a_1,\dots,a_i\rangle}b\)</th><th>scheve basis</th><th>orthonormale basis</th></tr></thead><tbody>
<tr><td>1</td><td>\([1\ 0\ 0]^T\)</td><td>\(c_1=1\)</td><td>\(d_1=1\)</td></tr>
<tr><td>2</td><td>\([1\ 1.5\ 1.5]^T\)</td><td>\(c_1=-14,\ c_2=15\)</td><td>\(d_1=1,\ d_2=3/\sqrt2\)</td></tr>
<tr><td>3</td><td>\([1\ 1\ 2]^T\)</td><td>\(c_1=-9,\ c_2=5,\ c_3=5\)</td><td>\(d_1=1,\ d_2=3/\sqrt2,\ d_3=-1/\sqrt2\)</td></tr></tbody></table></div>
<h4>Controle voor \(i=2\)</h4>
<p>\(c_1a_1+c_2a_2=[c_1+c_2\ \ 0.1c_2\ \ 0.1c_2]^T\) moet \([1\ 1.5\ 1.5]^T\) zijn; dat geeft \(c_2=15\), \(c_1=-14\). Orthonormaal: \(d_2=q_2^Tb=3/\sqrt2\).</p>
<p><b>Besluit.</b> In de orthonormale basis komt er telkens één coëfficiënt bij en blijven de vorige gelijk. In de scheve basis veranderen alle coëfficiënten, en ze zijn groot en van wisselend teken (Tabel 2.2).</p>`));

    add(root, tex`<div class="prose"><h2>Oplossen via QR</h2>
<p>Het normaalstelsel rechtstreeks oplossen vermijd je best, want \(\kappa(A^*A)=\kappa(A)^2\) (zie Tabel 2.1). Gebruik in de plaats de volledige QR-factorisatie \(A=QR\) met \(R=\left[\begin{smallmatrix}\hat R\\0\end{smallmatrix}\right]\). \(\hat R\) is inverteerbaar als en slechts als \(A\) van volle kolomrang is. Een unitaire transformatie bewaart de 2-norm:</p>
$$\|b-Ax\|_2=\|b-QRx\|_2=\|Q^*b-Rx\|_2. \tag{2.49}$$
<p>Splits \(Q^*b=\left[\begin{smallmatrix}b_1\\b_2\end{smallmatrix}\right]\) met \(b_1\in\mathbb C^n\), \(b_2\in\mathbb C^{m-n}\):</p>
$$\min_x\|b-Ax\|_2=\min_x\left\|\begin{bmatrix}b_1-\hat Rx\\b_2\end{bmatrix}\right\|_2. \tag{2.50}$$
<p>Enkel het bovenste stuk hangt van \(x\) af. Maak het nul:</p>
$$\hat Rx=b_1. \tag{2.51}$$
<p>Bovenop de QR-factorisatie kost dat \(\sim mn\) (voor \(b_1\)) plus \(O(n^2)\) (terugsubstitutie).</p></div>`);
    add(root, B('opmerking', ': Opmerking 2.3, onvolledige QR volstaat', tex`<p>Voor \(b_1=\hat Q^*b\) heb je enkel de eerste \(n\) kolommen van \(Q\) nodig: een onvolledige QR \(A=\hat Q\hat R\) volstaat. Uit (2.50) volgt ook de minimale fout:</p>
$$\min_x\|b-Ax\|_2=\|b_2\|_2 .$$
<p>In Voorbeeld 2.10 is \(\|b_2\|_2\) dus een maat voor de kwaliteit van de fit.</p>`));
    add(root, B('opmerking', ': Opmerking 2.4, twee stappen', tex`<ol><li>Vervang de basis \(a_1,\dots,a_n\) door een orthonormale \(q_1,\dots,q_n\). Volgens (2.48) is de beste benadering \(\sum_i(q_i^*b)q_i\); de coördinaten \(q_i^*b\) vormen samen \(b_1\).</li>
<li>Zet die coördinaten om naar de basis \(a_1,\dots,a_n\) door (2.51) op te lossen.</li></ol>`));
    add(root, B('voorbeeld', ': dezelfde rechte via QR', tex`<p><b>Gegeven.</b> \(A\) en \(b\) van de rechte door \((0,1)\), \((1,2)\), \((2,2)\).</p>
<h4>1. Gram-Schmidt</h4>
<p>\(a_1=[1\ 1\ 1]^T\): \(r_{11}=\sqrt3\), \(q_1=\tfrac1{\sqrt3}[1\ 1\ 1]^T\). \(r_{12}=q_1^T[0\ 1\ 2]^T=\sqrt3\).</p>
<p>Rest \([0\ 1\ 2]^T-[1\ 1\ 1]^T=[-1\ 0\ 1]^T\), dus \(r_{22}=\sqrt2\) en \(q_2=\tfrac1{\sqrt2}[-1\ 0\ 1]^T\).</p>
<h4>2. Rechterlid</h4>
$$b_1=\hat Q^Tb=\begin{bmatrix}5/\sqrt3\\1/\sqrt2\end{bmatrix}.$$
<h4>3. Terugsubstitutie</h4>
<p>\(\sqrt2\,b=\tfrac1{\sqrt2}\) geeft \(b=\tfrac12\). Dan \(\sqrt3\,a+\sqrt3\cdot\tfrac12=\tfrac5{\sqrt3}\) geeft \(a=\tfrac53-\tfrac12=\tfrac76\).</p>
<p><b>Besluit.</b> Dezelfde rechte als via het normaalstelsel. Maar \(\hat R\) heeft de conditie van \(A\), terwijl \(A^TA\) het kwadraat ervan heeft.</p>`));

    add(root, tex`<div class="prose"><h3>Via de singulierewaardenontbinding</h3>
<p>QR geeft een orthogonale basis van de kolomruimte. Bij een zeer slecht geconditioneerde \(A\) kan de SVD \(A=U\Sigma V^*\) stabieler zijn: die geeft orthogonale bases van kolom- én rijruimte, tegen meer rekenwerk. Met \(y=V^*x\) en \(\hat b=U^*b\):</p>
$$\|Ax-b\|_2=\|\Sigma V^*x-U^*b\|_2=\|\Sigma y-\hat b\|_2 .$$
<p>Bij volle kolomrang is \(\hat y_i=\hat b_i/\sigma_i\) (\(i=1,\dots,n\)) en \(\hat x=V\hat y\).</p></div>`);
    add(root, B('opmerking', ': Opmerking 2.5, rangdeficiënte A', tex`<p>Heeft \(A\) rang \(r\lt n\), dan zijn \(\sigma_{r+1}=\dots=\sigma_n=0\). Alle vectoren met</p>
$$y_i=\frac{\hat b_i}{\sigma_i}\ (i\le r),\qquad y_{r+1},\dots,y_n\ \text{willekeurig}$$
<p>minimaliseren \(\|Ax-b\|_2\). De keuze \(y_{r+1}=\dots=y_n=0\) geeft de oplossing met minimale norm.</p>
<p>In de praktijk maken afrondingsfouten van die nullen kleine, niet-nul \(\sigma_i\). Behandel je die niet als nul, dan worden \(1/\sigma_i\) en dus \(\hat x\) enorm groot. Een drempel kiezen is niet evident; ken je de rang op voorhand, dan weet je welke \(\sigma_i\) je moet negeren. (Hierop bouwt hoofdstuk 7 over regularisatie verder.)</p>`));

    add(root, tex`<div class="prose"><h2>Conditie en stabiliteit</h2>
<p>Twee parameters bepalen de gevoeligheid:</p>
$$\theta=\arccos\frac{\|\hat y\|_2}{\|b\|_2},\qquad\eta=\frac{\|A\|_2\|\hat x\|_2}{\|A\hat x\|_2}\in[1,\kappa(A)] .$$
<p>\(\theta\) is de hoek tussen \(b\) en \(\mathcal D\). \(\eta\) zegt hoe klein \(\|A\hat x\|/\|\hat x\|\) is tegenover het maximum \(\|A\|_2\). Voor fouten op \(b\) volgt uit (2.45), (2.47) en de conditie van een matrix-vectorproduct (Appendix B):</p>
$$K_b^{\hat y}=\frac{\|P_{\mathcal D}\|_2\|b\|_2}{\|P_{\mathcal D}b\|_2}=\frac1{\cos\theta},$$
$$K_b^{\hat x}=\frac{\|A^+\|_2\|b\|_2}{\|\hat x\|_2}=\frac{\kappa(A)}{\eta\cos\theta}.$$
<p>Voor fouten op \(A\) (Trefethen en Bau, hoofdstuk 18):</p>
$$K_A^{\hat y}\le\frac{\kappa(A)}{\cos\theta},\qquad K_A^{\hat x}\le\kappa(A)+\frac{\kappa(A)^2\tan\theta}{\eta}. \tag{2.52}$$
<ul><li>Ligt \(b\) bijna loodrecht op \(\mathcal D\) (\(\theta\to90^\circ\)), dan is \(\hat y\) bijna nul en worden relatieve fouten sterk opgeblazen.</li>
<li>Is \(\eta\) groot, dan is \(\hat x\) groot tegenover \(\hat y\), en dat helpt de relatieve fout.</li>
<li>Een goede fit betekent \(\theta\) klein, zodat de term met \(\kappa(A)^2\) meestal niet domineert.</li></ul></div>`);
    add(root, B('voorbeeld', ': de factor 1/cos θ in getallen', tex`<p><b>Gegeven.</b> \(b=[1\ 0\ 0]^T\), \(\mathcal D=\langle[1\ 1\ 0]^T\rangle\).</p>
<h4>Uitwerking</h4>
<p>\(\hat y=\dfrac{b^Ta}{a^Ta}a=\tfrac12[1\ 1\ 0]^T\), \(\cos\theta=\|\hat y\|_2/\|b\|_2=\tfrac1{\sqrt2}\), dus \(K_b^{\hat y}=\sqrt2\).</p>
<p>Was \(b=[0\ 0\ 1]^T\) (loodrecht op \(\mathcal D\)), dan \(\hat y=0\), \(\cos\theta=0\): de factor explodeert.</p>
<p><b>Besluit.</b> Hoe kleiner de hoek tussen \(b\) en \(\mathcal D\), hoe beter \(\hat y\) geconditioneerd is.</p>`));
    add(root, tex`<div class="prose"><h3>QR tegenover het normaalstelsel</h3>
<p>De QR-methodes zijn achterwaarts stabiel (als de factorisatie dat is). De conditiegetallen maal \(\epsilon_{\text{mach}}\) voorspellen dus goed de fout. Het normaalstelsel daarentegen, zelfs met een stabiele Cholesky-oplossing, levert de exacte oplossing van \((A^*A+\delta A)\tilde x=A^*b+\delta b\) met relatieve perturbaties \(O(\epsilon_{\text{mach}})\), dus</p>
$$\frac{\|\tilde x-\hat x\|_2}{\|\hat x\|_2}=O\big(\kappa(A^*A)\,\epsilon_{\text{mach}}\big)=O\big(\kappa(A)^2\epsilon_{\text{mach}}\big). \tag{2.53}$$
<p>En het vormen van \(A^*A\) zelf introduceert al fouten. Vergelijk met (2.52): het normaalstelsel is niet achterwaarts stabiel, behalve als \(\kappa(A)\) klein is of \(\tan\theta/\eta\) groot genoeg.</p></div>`);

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

    add(root, B('voorbeeld', ': QR tegenover het normaalstelsel, in getallen', tex`<p><b>Gegeven.</b> \(\kappa(A)\approx10^8\), dubbele precisie met \(\epsilon_{\text{mach}}\approx10^{-16}\).</p>
<h4>Uitwerking</h4>
<p>Via QR is de fout op \(\hat x\) typisch \(\kappa(A)\epsilon_{\text{mach}}\approx10^{-8}\). Via het normaalstelsel typisch \(\kappa(A)^2\epsilon_{\text{mach}}\approx1\).</p>
<p><b>Besluit.</b> Het normaalstelsel geeft dan geen enkel juist cijfer meer. Het experiment hierboven toont precies dat bij \(n=12\).</p>`));
    ui.quiz(root, { q: 'Je lost een kleinste-kwadratenprobleem op met κ(A) = 10⁶ en een goede fit (θ ≈ 0). Hoeveel juiste cijfers mag je ongeveer verwachten via het normaalstelsel?',
      opts: ['Ongeveer 10', 'Ongeveer 4', 'Ongeveer 16'], correct: 1,
      why: 'κ(AᵀA) = κ(A)² = 10¹², dus de fout is van de orde 10¹²·10⁻¹⁶ = 10⁻⁴: ongeveer vier juiste cijfers. Via QR is het 10⁶·10⁻¹⁶ = 10⁻¹⁰, dus ongeveer tien.' });
  },
  kern: [
    tex`Kleinste kwadraten: \(\min_x\|Ax-b\|_2\) (2.42); \(\hat y=A\hat x\) is de beste benadering van \(b\) in \(R(A)\).`,
    tex`\(\hat y\) is optimaal als \(b-\hat y\perp\mathcal D\) (Stelling 2.4.1, Pythagoras (2.44)); de beste benadering bestaat, is uniek en is \(P_{\mathcal D}b\) (2.45).`,
    tex`Normaalstelsel \(A^*Ax=A^*b\) (2.46); bij volle rang \(\hat x=(A^*A)^{-1}A^*b=A^+b\) (2.47). Orthogonale basis: \(\hat x_j=a_j^*b/a_j^*a_j\), en uitbreiden verandert de oude coëfficiënten niet (2.48).`,
    tex`Via QR: \(\|b-Ax\|_2=\|Q^*b-Rx\|_2\); los \(\hat Rx=b_1\) op (2.51), en \(\|b_2\|_2\) is de minimale fout. Rangdeficiënt of zeer slecht geconditioneerd: SVD, met \(y_i=\hat b_i/\sigma_i\) en de minimale-normoplossing.`,
    tex`Conditie: \(K_b^{\hat y}=1/\cos\theta\), \(K_A^{\hat x}\le\kappa(A)+\kappa(A)^2\tan\theta/\eta\) (2.52). QR is achterwaarts stabiel; het normaalstelsel geeft fout \(O(\kappa(A)^2\epsilon_{\text{mach}})\) (2.53).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Fit een constante \(c\) aan de metingen \(y=[1\ 2\ 6]^T\) in de kleinste-kwadratenzin. Wat is het residu, en staat het loodrecht op de kolomruimte?</p>`,
      a: tex`<p>\(A=[1\ 1\ 1]^T\), \(A^TA=3\), \(A^Ty=9\), dus \(c=3\) (het gemiddelde). Residu \(y-3A=[-2\ \ {-1}\ \ 3]^T\), en \(A^T(y-3A)=0\). ✓</p>` },
    { t: 'reken', q: tex`<p>Los het probleem met \(A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}\) en \(b=[1\ 2\ 3]^T\) op via QR en controleer dat je \(\hat x=\tfrac13[1\ 7]^T\) vindt. Wat is de minimale fout?</p>`,
      a: tex`<p>\(q_1=\tfrac1{\sqrt2}[1\ 1\ 0]^T\), \(r_{11}=\sqrt2\), \(r_{12}=\tfrac1{\sqrt2}\). Rest \([-\tfrac12\ \tfrac12\ 1]^T\), \(r_{22}=\sqrt{3/2}\), \(q_2=\tfrac1{\sqrt6}[-1\ 1\ 2]^T\).</p>
<p>\(b_1=[\tfrac3{\sqrt2}\ \ \tfrac7{\sqrt6}]^T\). Dan \(x_2=\tfrac7{\sqrt6}/\sqrt{3/2}=\tfrac73\) en \(\sqrt2x_1=\tfrac3{\sqrt2}-\tfrac1{\sqrt2}\cdot\tfrac73\), dus \(x_1=\tfrac13\). ✓</p>
<p>Minimale fout \(\|b-\hat y\|_2=\tfrac13\|[2\ \ {-2}\ \ 2]^T\|_2=\tfrac2{\sqrt3}\).</p>` },
    { t: 'begrip', q: tex`<p>Waarom blijven bij een orthogonale basis de coëfficiënten gelijk als je de ruimte uitbreidt, en bij een scheve basis niet? Gebruik Tabel 2.2.</p>`,
      a: tex`<p>Bij een orthogonale basis is het normaalstelsel diagonaal: \(\hat x_j=a_j^*b/a_j^*a_j\) hangt enkel van \(a_j\) af. Een extra basisvector voegt een extra vergelijking toe zonder de andere te koppelen. Bij een scheve basis is \(A^*A\) vol; een extra kolom verandert alle vergelijkingen. In Tabel 2.2 springt \(c_1\) van \(1\) naar \(-14\) naar \(-9\), terwijl \(d_1=1\) blijft.</p>` },
    { t: 'examen', q: tex`<p>Leid de oplossing van het kleinste-kwadratenprobleem via QR af. Leg uit waarom deze methode de voorkeur heeft boven het normaalstelsel, en wanneer het normaalstelsel toch aanvaardbaar is.</p>`,
      a: tex`<p>Met \(A=QR\) en \(Q\) unitair:</p>
$$\|b-Ax\|_2=\|Q^*b-Rx\|_2=\left\|\begin{bmatrix}b_1-\hat Rx\\b_2\end{bmatrix}\right\|_2 .$$
<p>Enkel \(b_1-\hat Rx\) hangt van \(x\) af, dus \(\hat Rx=b_1\), met minimale fout \(\|b_2\|_2\).</p>
<p>QR is achterwaarts stabiel: de fout is van de orde van het conditiegetal (2.52) maal \(\epsilon_{\text{mach}}\), met een \(\kappa(A)^2\)-term enkel via \(\tan\theta/\eta\). Het normaalstelsel geeft altijd \(O(\kappa(A)^2\epsilon_{\text{mach}})\) (2.53), en het vormen van \(A^*A\) verliest al informatie.</p>
<p>Aanvaardbaar als \(\kappa(A)\) klein is (bijvoorbeeld een orthogonale of bijna-orthogonale basis), of als \(\tan\theta/\eta\) groot is, zodat ook het probleem zelf al \(\kappa(A)^2\)-gevoelig is.</p>` },
  ],
});
