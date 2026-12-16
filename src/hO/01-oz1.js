/* =====================================================================
   Oefenzitting 1 · Benadering van vectoren (hoofdstuk 2)
   ===================================================================== */

/* Patroon van R zonder kolom k (Hessenberg vanaf kolom k): rood = element dat weg moet */
function oz1Patroon(m, n, k) {
  const M = Array.from({ length: m }, (_, i) => Array.from({ length: n - 1 }, (_, j) => { const jj = j < k - 1 ? j : j + 1; return i <= jj ? 1 : 0; }));
  return ui.matrix(M, { symbolic: true, cls: (i, j) => i === j + 1 && j >= k - 1 ? 'bulge' : '' });
}

/* Opgave 7: de twee basissen op de abscissen 1.01..1.07 */
function oz1Basis() {
  const ts = range(1.01, 1.07, 7), tt = range(1, 1.08, 50);
  return fig(ui.plot({
    x: [1, 1.08], y: [-1.2, 1.2], width: 520, height: 210, xticks: [1, 1.02, 1.04, 1.06, 1.08], yticks: [-1, 0, 1],
    aria: 'de basisfuncties t en 30(t − 1,04) op de meetpunten',
    series: [
      { pts: tt.map(t => [t, 1]), color: 'var(--muted)', width: 1.6, dash: '5 4', label: 'φ₁ = 1' },
      { pts: tt.map(t => [t, t]), color: 'var(--hot)', width: 2, label: 'φ₂ = t' },
      { pts: tt.map(t => [t, 30 * (t - 1.04)]), color: 'var(--accent)', width: 2, label: 'ψ₂ = 30(t − 1,04)' },
      { pts: ts.map(t => [t, t]), noLine: true, marker: true, color: 'var(--hot)' },
      { pts: ts.map(t => [t, 30 * (t - 1.04)]), noLine: true, marker: true, color: 'var(--accent)' },
    ],
  }), tex`Op de zeven meetpunten is \(t\) bijna constant, tussen 1.01 en 1.07. De kolom \((t_i)\) lijkt dan sterk op de kolom met enen. \(30(t-1.04)\) loopt van \(-0.9\) tot \(0.9\) en staat loodrecht op de constante.`);
}

ozLes({
  id: 'hO-oz1',
  title: 'Oefenzitting 1 · Benadering van vectoren',
  lead: 'Projectoren, een QR-factorisatie bijwerken met Givens-rotaties, Gram-Schmidt en Householder in MATLAB, en het conditiegetal van een kleinstekwadratenprobleem.',
  intro: tex`<p>We werken hier met reële matrices. Dan wordt de complex toegevoegde getransponeerde \(A^*\) gewoon \(A^T\). In MATLAB geeft <code>A'</code> voor een reële matrix de getransponeerde.</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · Een projector die paren uitmiddelt',
      stem: tex`<p>Neem \(m\) even. Zij \(F\) de \(m\times m\)-matrix die in \(Fx\) het eerste element van \(x\) met het tweede verwisselt, het derde met het vierde, enzovoort. Definieer \(Px=\tfrac12(x+Fx)\).</p>`,
      les: [['h2-projectoren', 'Projectoren']],
      delen: [
        {
          q: tex`Is \(P\) een projectiematrix? Is de projectie orthogonaal of schuin? Schrijf \(P\) en \(Px\) expliciet.`,
          a: tex`<p>Twee keer verwisselen geeft de oorspronkelijke vector terug, dus \(F^2=I\). Dan is</p>
$$P^2=\tfrac14(I+F)^2=\tfrac14(I+2F+F^2)=\tfrac14(2I+2F)=\tfrac12(I+F)=P.$$
<p>\(P\) is dus een projector.</p>
<p>\(F\) is een permutatiematrix met blokken \(\begin{bmatrix}0&1\\1&0\end{bmatrix}\) op de diagonaal. Zo'n blok is symmetrisch, dus \(F^T=F\) en ook \(P^T=\tfrac12(I+F^T)=P\). Een projector die symmetrisch is, is een orthogonale projector.</p>
<p>\(P\) is blokdiagonaal met \(m/2\) gelijke blokken,</p>
$$P=\begin{bmatrix}B&&\\&\ddots&\\&&B\end{bmatrix},\qquad B=\begin{bmatrix}\tfrac12&\tfrac12\\\tfrac12&\tfrac12\end{bmatrix}.$$
<p>Elk paar wordt vervangen door zijn gemiddelde,</p>
$$Px=\Bigl(\tfrac{x_1+x_2}2,\ \tfrac{x_1+x_2}2,\ \tfrac{x_3+x_4}2,\ \tfrac{x_3+x_4}2,\ \ldots,\ \tfrac{x_{m-1}+x_m}2,\ \tfrac{x_{m-1}+x_m}2\Bigr)^T.$$
<p>Neem bijvoorbeeld \(x=(4,2,1,5)\). Dan is \(Px=(3,3,3,3)\). Het beeld van \(P\) zijn de vectoren met gelijke paren. Wat overblijft, \(x-Px=(1,-1,-2,2)\), heeft tegengestelde paren en staat daar loodrecht op.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Een QR-factorisatie bijwerken',
      stem: tex`<p>Gegeven is de volledige QR-factorisatie \(A=QR\) van \(A=[a_1\ \cdots\ a_n]\in\mathbb R^{m\times n}\) met \(m>n\). Hoe vind je de QR-factorisatie van een licht gewijzigde matrix \(\tilde A\) zonder alles opnieuw te berekenen? Gebruik Givens-rotaties.</p>`,
      les: [['h2-givens', 'Givens-rotaties'], ['h9-hessenberg', 'Hessenberg-vorm']],
      delen: [
        {
          q: tex`De \(k\)-de kolom wordt verwijderd: \(\tilde A=[a_1\ \cdots\ a_{k-1}\ a_{k+1}\ \cdots\ a_n]\).`,
          a: () => tex`<p>Een kolom van \(A\) weglaten is dezelfde kolom van \(R\) weglaten. Noem het resultaat \(H\). Dan is \(\tilde A=QH\). Vanaf kolom \(k\) heeft \(H\) één element onder de diagonaal, het is een Hessenberg-matrix. Hieronder \(m=7\), \(n=6\) en \(k=3\). Rood zijn de elementen die weg moeten.</p>
${oz1Patroon(7, 6, 3)}
<p>Maak die elementen één voor één nul met een Givens-rotatie op twee opeenvolgende rijen, van links naar rechts: eerst \(G_k\) op rijen \(k,k+1\), dan \(G_{k+1}\), tot \(G_{n-1}\). Die volgorde is nodig. Een rotatie op rijen \(j,j+1\) mengt alleen die twee rijen. In de kolommen links van \(j\) staan in beide rijen al nullen, dus daar verandert niets. Begin je rechts, dan maak je eerder gemaakte nullen weer kapot.</p>
$$G_{n-1}\cdots G_kH=\tilde R\quad\Longrightarrow\quad\tilde A=\underbrace{QG_k^T\cdots G_{n-1}^T}_{\tilde Q}\tilde R.$$
<p>\(\tilde Q\) is orthogonaal als product van orthogonale matrices. Het kost \(n-k\) rotaties in plaats van een volledige factorisatie.</p>`,
        },
        {
          q: tex`Een kolom \(z\) wordt tussengevoegd na kolom \(k\): \(\tilde A=[a_1\ \cdots\ a_k\ z\ a_{k+1}\ \cdots\ a_n]\).`,
          a: tex`<p>Schrijf \(z=Qw\), dus \(w=Q^Tz\). Dan is \(\tilde A=QH\), waarbij \(H\) gelijk is aan \(R\) met \(w\) als nieuwe kolom \(k+1\). Die kolom is volledig gevuld, dus de elementen \(w_{k+2},\ldots,w_m\) staan te veel. De kolommen rechts ervan zijn de oude kolommen \(k+1,\ldots,n\) van \(R\), één plaats opgeschoven. Ze zijn nog bovendriehoeks, maar met een nul op de diagonaal.</p>
<p>Maak de overtollige elementen nul met Givens-rotaties van onder naar boven: eerst op rijen \(m-1,m\) om \(w_m\) weg te werken, dan op rijen \(m-2,m-1\), tot rijen \(k+1,k+2\). Noem die rotaties \(G_m,\ldots,G_{k+2}\). Een rotatie op rijen \(j-1,j\) maakt in de kolom rechts van de nieuwe kolom het element \((j,j)\) niet nul. Dat ligt op de diagonaal, dus de driehoeksvorm blijft behouden. Na deze ene reeks is de matrix bovendriehoeks.</p>
$$G_{k+2}\cdots G_mH=\tilde R\quad\Longrightarrow\quad\tilde A=\underbrace{Q\,G_m^T\cdots G_{k+2}^T}_{\tilde Q}\ \tilde R.$$
<p>Dat zijn \(m-k-1\) rotaties. De nullen op de diagonaal zijn daarna gewone, niet-nul diagonaalelementen geworden.</p>`,
        },
        {
          q: tex`Een rij \(w^T\) wordt bovenaan toegevoegd: \(\tilde A=\begin{bmatrix}w^T\\A\end{bmatrix}\in\mathbb R^{(m+1)\times n}\).`,
          a: tex`$$\tilde A=\begin{bmatrix}w^T\\QR\end{bmatrix}=\begin{bmatrix}1&0\\0&Q\end{bmatrix}\underbrace{\begin{bmatrix}w^T\\R\end{bmatrix}}_{H}.$$
<p>\(H\) is opnieuw Hessenberg: de volle rij \(w^T\) staat bovenaan, daaronder de bovendriehoeksmatrix \(R\) die één rij is opgeschoven. Werk de subdiagonaal weg met \(n\) Givens-rotaties van links naar rechts, \(G_n\cdots G_1H=\tilde R\). Dan is</p>
$$\tilde A=\underbrace{\begin{bmatrix}1&0\\0&Q\end{bmatrix}G_1^T\cdots G_n^T}_{\tilde Q}\tilde R.$$`,
        },
        {
          q: tex`Een rang-1-aanpassing van een bovendriehoeksmatrix: \(A=R\) en \(\tilde A=R+uv^T\).`,
          a: tex`<p>Werk in twee stappen.</p>
<ol><li>Maak \(u\) een veelvoud van \(e_1\) met \(m-1\) Givens-rotaties van onder naar boven: \(G_2\cdots G_mu=\pm\|u\|_2e_1\). Pas dezelfde rotaties toe op \(\tilde A\):
$$G_2\cdots G_m\tilde A=\underbrace{G_2\cdots G_mR}_{\text{Hessenberg}}\pm\|u\|_2e_1v^T=\tilde H.$$
Elke rotatie op rijen \(j-1,j\) zet in \(R\) één element onder de diagonaal, dus \(G_2\cdots G_mR\) is Hessenberg. De term \(e_1v^T\) zit alleen in de eerste rij en verandert daar niets aan.</li>
<li>Maak \(\tilde H\) bovendriehoeks met \(n\) rotaties van links naar rechts: \(\tilde G_n\cdots\tilde G_1\tilde H=\tilde R\).</li></ol>
$$\tilde A=\underbrace{G_m^T\cdots G_2^T\,\tilde G_1^T\cdots\tilde G_n^T}_{\tilde Q}\tilde R.$$
<p>Dat kost \(O(mn)\) bewerkingen in plaats van \(O(mn^2)\) voor een nieuwe factorisatie.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 en 4 · Een matrix met een gekozen conditiegetal',
      stem: tex`<p>Bekijk eerst <code>help qr</code>. Bedenk daarna hoe je een matrix \(A\in\mathbb R^{m\times n}\) maakt met een gekozen conditiegetal \(\kappa\), en schrijf <code>A = MatrixMetConditiegetal(kappa, m, n)</code>. Test met <code>cond</code>.</p>`,
      les: [['hB-conditie', 'Conditie'], ['h12-svd', 'Singuliere waarden']],
      delen: [
        {
          a: tex`<p>Het conditiegetal in de 2-norm is \(\kappa(A)=\sigma_{\max}/\sigma_{\min}\). Kies dus zelf de singuliere waarden, bijvoorbeeld gelijk verdeeld tussen 1 en \(\kappa\), en zet ze in een SVD \(A=U\Sigma V^T\) met willekeurige orthogonale \(U\) en \(V\). <code>orth(randn(m))</code> geeft zo'n orthogonale matrix.</p>
${code(`
function A = MatrixMetConditiegetal(kappa, m, n)
    assert(m >= n)
    Sigma = [diag(linspace(1, kappa, n)); zeros(m-n, n)];
    U  = orth(randn(m, m));
    Vt = orth(randn(n, n));
    A  = U * Sigma * Vt;
end
`)}
${code(`
for K = [1 10 100 1000]
    A = MatrixMetConditiegetal(K, 100, 30);
    assert(abs(cond(A) - K) < 1e-5)
end
disp("test geslaagd")
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Gram-Schmidt en Householder in MATLAB',
      stem: tex`<p>Gegeven \(A\in\mathbb R^{m\times n}\) met \(m\ge n\).</p>`,
      les: [['h2-gram-schmidt', 'Gram-Schmidt'], ['h2-householder', 'Householder'], ['h2-kk', 'Kleinstekwadratenproblemen']],
      delen: [
        {
          q: tex`Implementeer het gewijzigde Gram-Schmidt-algoritme, <code>[Q,R] = mgs(A)</code>, voor de onvolledige QR-factorisatie.`,
          a: tex`<p>Dit is Algoritme 2 uit de cursus. Zodra \(q_i\) bekend is, trek je zijn component meteen af van alle volgende kolommen.</p>
${code(`
function [Q, R] = mgs(A)
    [m, n] = size(A);
    Q = zeros(m, n);
    R = zeros(n, n);
    for i = 1:n
        R(i,i) = norm(A(:,i));
        Q(:,i) = A(:,i) / R(i,i);
        R(i,i+1:n) = Q(:,i)' * A(:,i+1:n);
        A(:,i+1:n) = A(:,i+1:n) - Q(:,i) * R(i,i+1:n);
    end
end
`)}`,
        },
        {
          q: tex`Gebruik <code>mgs</code> om de kleinstekwadratenoplossing van \(Ax=b\) te berekenen.`,
          a: tex`<p>Met \(A=QR\) wordt het normaalstelsel \(R^TQ^TQRx=R^TQ^Tb\), en omdat \(Q^TQ=I\) en \(R\) inverteerbaar is, blijft \(Rx=Q^Tb\) over. Dat los je op met achterwaartse substitutie.</p>
${code(`
m = 100; n = 30;
A = randn(m, n);
[Q, R] = mgs(A);
fprintf('fout op de ontbinding %6.4e\\n', norm(Q*R - A))

b = randn(m, 1);
x_kk  = R \\ (Q' * b);
x_ref = (A' * A) \\ (A' * b);    % controle via het normaalstelsel
norm(x_kk - x_ref)
`)}
<p>Neem je \(b=Ax\) voor een gekozen \(x\), dan ligt \(b\) in de kolomruimte en moet je exact \(x\) terugvinden. Dat is een goede eerste test, maar een zwakke, want het residu is dan nul.</p>`,
        },
        {
          q: tex`Kan je met <code>mgs</code> ook een vierkant stelsel \(Ax=b\) oplossen? Varieer de dimensie en het conditiegetal en bekijk de fout op \(x\).`,
          a: tex`<p>Ja. Voor een vierkante, inverteerbare \(A\) is \(Q\) vierkant en orthogonaal, en \(x=R^{-1}Q^Tb\).</p>
${code(`
for n = [10 100 500]
    for kappa = 10.^[0 2 4]
        A = MatrixMetConditiegetal(kappa, n, n);
        x_orig = randn(n, 1);  b = A * x_orig;
        [Q, R] = mgs(A);
        x = R \\ (Q' * b);
        fprintf('n=%3d  kappa=%g  relatieve fout %.1e\\n', n, kappa, norm(x - x_orig)/norm(x_orig));
    end
end
`)}
<p>De fout hangt nauwelijks af van \(n\) maar sterk van \(\kappa\). In de tabel staat het gemiddelde over 10 matrices van \(100\times100\). Ter vergelijking staat Householder uit deelvraag e er al bij.</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(\kappa(A)\)</th><th>MGS</th><th>Householder</th></tr></thead><tbody>
<tr><td>\(1\)</td><td>7.0e-16</td><td>9.0e-16</td></tr>
<tr><td>\(10^2\)</td><td>9.9e-14</td><td>5.7e-15</td></tr>
<tr><td>\(10^4\)</td><td>6.1e-10</td><td>3.2e-13</td></tr>
<tr><td>\(10^6\)</td><td>1.1e-05</td><td>3.2e-11</td></tr>
<tr><td>\(10^8\)</td><td>1.3e-01</td><td>3.8e-09</td></tr></tbody></table></div>
<p>Bij Householder groeit de fout ongeveer als \(\kappa\cdot\varepsilon_{\text{mach}}\), zoals je verwacht voor een stabiel algoritme. Bij MGS groeit ze sneller. De kolommen van \(Q\) zijn bij een slecht geconditioneerde \(A\) niet meer orthogonaal, en dan is \(Q^Tb\) niet meer de goede rechterkant.</p>`,
        },
        {
          q: tex`Schrijf <code>[L,R] = householder(A)</code>. Kolom \(j\) van \(L\) is de genormeerde spiegelrichting \(v_j/\|v_j\|_2\) met \(v_j=a_{j:m,j}+\operatorname{sign}(a_{jj})\|a_{j:m,j}\|_2e_1\).`,
          a: tex`<p>Volg Algoritme 4 uit de cursus. Het teken in \(v_j\) is zo gekozen dat er geen twee bijna gelijke getallen van elkaar afgetrokken worden (zie opgave 6).</p>
${code(`
function [L, R] = householder(A)
    [m, n] = size(A);
    R = A;
    L = eye(m, n);
    for j = 1:n
        x = R(j:m, j);
        v = x + sign(x(1)) * norm(x) * eye(m-j+1, 1);
        v = v / norm(v);
        R(j:m, j:n) = R(j:m, j:n) - 2 * v * (v' * R(j:m, j:n));
        R(j+1:m, j) = 0;
        L(j:m, j) = v;
    end
    R(n+1:m, :) = [];
end
`)}`,
        },
        {
          q: tex`Hoe gebruik je <code>householder</code> voor de kleinstekwadratenoplossing van \(Ax=b\)? Gebruik <code>applyQ</code> om \(Q^Ty\) te berekenen.`,
          a: tex`<p>Je hebt \(Q\) niet nodig, enkel \(Q^Tb\). Dat is precies dezelfde reeks spiegelingen \(H_n\cdots H_1\) toegepast op \(b\), en dat doet <code>applyQ</code> met de vectoren in \(L\). Neem daarvan de eerste \(n\) elementen en los \(Rx=(Q^Tb)_{1:n}\) op.</p>
${code(`
[L, R] = householder(A);
y = applyQ(L, b);          % y = Q' * b
x = R \\ y(1:n);
`)}
<p>De fouten voor het vierkante stelsel staan in de tabel bij deelvraag c.</p>`,
        },
        {
          q: tex`Vorm \(Q\) expliciet met <code>formQ</code>. Vergelijk de orthogonaliteit van \(Q\) met die van <code>mgs</code> als het conditiegetal van \(A\) groeit.`,
          a: tex`${code(`
for kappa = 10.^[0 4 8]
    A = MatrixMetConditiegetal(kappa, 100, 80);
    [L, ~] = householder(A);   Qh = formQ(L);
    [Qm, ~] = mgs(A);
    fprintf('kappa=%g  H: %.1e  MGS: %.1e\\n', kappa, ...
            norm(eye(80) - Qh'*Qh), norm(eye(80) - Qm'*Qm));
end
`)}
<div class="scroll-x"><table class="data"><thead><tr><th>\(\kappa(A)\)</th><th>\(\|I-Q^TQ\|_2\), Householder</th><th>\(\|I-Q^TQ\|_2\), MGS</th></tr></thead><tbody>
<tr><td>\(1\)</td><td>3.7e-15</td><td>1.2e-15</td></tr>
<tr><td>\(10^4\)</td><td>3.7e-15</td><td>1.8e-12</td></tr>
<tr><td>\(10^8\)</td><td>4.0e-15</td><td>1.7e-08</td></tr></tbody></table></div>
<p>Householder geeft een \(Q\) die op machineprecisie orthogonaal is, onafhankelijk van \(\kappa\). Bij MGS groeit het verlies aan orthogonaliteit ongeveer als \(\kappa\cdot\varepsilon_{\text{mach}}\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 6 · Het teken in een Householder-spiegeling',
      stem: tex`<p>Stel op:</p>
${code(`
X = rand(5,2);
X(2:5,1) = X(2:5,1)*1.e-8;
u1 = X(:,1) + norm(X(:,1))*eye(5,1);
u2 = X(:,1) - norm(X(:,1))*eye(5,1);
`)}
<p>Bereken \(H_kX\) met \(H_k=I-2u_ku_k^T/(u_k^Tu_k)\) voor \(k=1,2\). Wat zie je? Waarom?</p>`,
      les: [['h2-householder', 'Householder'], ['hB-stabiliteit', 'Stabiliteit']],
      delen: [
        {
          a: tex`<p>Je hoeft \(H_k\) niet te vormen: \(H_kX=X-\tfrac{2}{u_k^Tu_k}u_k(u_k^TX)\). Met <code>format short e</code> zie je de eerste kolom van het resultaat, bijvoorbeeld</p>
<div class="scroll-x"><table class="data"><thead><tr><th></th><th>rij 1</th><th>rij 2</th><th>rij 3</th><th>rij 4</th><th>rij 5</th></tr></thead><tbody>
<tr><td>\(H_1X\)</td><td>-5.5e-01</td><td>-2.5e-24</td><td>-8.3e-25</td><td>-2.5e-24</td><td>-3.3e-24</td></tr>
<tr><td>\(H_2X\)</td><td>5.5e-01</td><td>-1.8e-09</td><td>-7.5e-10</td><td>-1.3e-09</td><td>-2.3e-09</td></tr></tbody></table></div>
<p>Beide spiegelingen moeten de elementen 2 tot 5 nul maken. Bij \(H_1\) lukt dat tot ver onder de machineprecisie. Bij \(H_2\) blijft er een fout van ongeveer \(10^{-9}\) over. Dat is groot, want die elementen waren zelf maar \(10^{-8}\).</p>
<p>De oorzaak zit in het eerste element van \(u_2\). Omdat de andere elementen zo klein zijn, is \(\|X(:,1)\|_2\) bijna gelijk aan \(X(1,1)\). Hun verschil verliest bijna alle beduidende cijfers. Bij \(u_1\) tel je twee positieve getallen op, en dat is veilig. Daarom kiest Householder het teken van \(\operatorname{sign}(x_1)\).</p>
<p>Wil je toch \(u_2\), reken het eerste element dan om zonder aftrekking:</p>
$$u_2(1)=X_{11}-\|X_{:,1}\|=\frac{X_{11}^2-\|X_{:,1}\|^2}{X_{11}+\|X_{:,1}\|}=\frac{-\|X_{2:5,1}\|^2}{X_{11}+\|X_{:,1}\|}.$$
${code(`
uu2 = [-sum(X(2:5,1).^2) / u1(1); X(2:5,1)];
HH2X = X - 2/(uu2'*uu2) * uu2 * (uu2'*X)
`)}`,
        },
      ],
    },
    {
      titel: 'Opgave 7 · Een goed gekozen basis',
      stem: tex`<p>Je benadert een functie door een eerstegraadsveelterm in de abscissen \(t_i=1.01,\ 1.02,\ \ldots,\ 1.07\). Vergelijk de basis \(\varphi_1=1\), \(\varphi_2=t\) met de basis \(\psi_1=1\), \(\psi_2=30(t-1.04)\). Wat zijn de conditiegetallen van de coëfficiëntenmatrices \(A\) en \(\tilde A\)? Waarom is de ene beter?</p>`,
      les: [['hB-conditie', 'Conditie'], ['h4-orthogonaal', 'Orthogonale veeltermen']],
      delen: [
        {
          a: () => tex`${code(`
t = (1.01:0.01:1.07)';
A      = [ones(7,1), t];
Atilde = [ones(7,1), 30*(t - 1.04)];
cond(A)        % 104.09
cond(Atilde)   % 1.6667
`)}
<p>\(\kappa(A)\approx104\) en \(\kappa(\tilde A)\approx1.67\).</p>
${oz1Basis()}
<p>De kolommen van \(A\) zijn bijna evenwijdig. \(t\) varieert maar met 6% over de meetpunten, dus de tweede kolom is bijna \(1.04\) keer de eerste. Een kleine verstoring van de data verschuift dan sterk hoe het werk verdeeld wordt over de twee coëfficiënten.</p>
<p>In \(\tilde A\) is de tweede kolom gecentreerd. Haar som is nul, dus ze staat loodrecht op de kolom met enen. Door de factor 30 heeft ze ook een lengte van dezelfde grootte. Dan is \(\tilde A^T\tilde A=\operatorname{diag}(7,\ 2.52)\), want \(900\cdot2\,(0.03^2+0.02^2+0.01^2)=2.52\), en \(\kappa(\tilde A)=\sqrt{7/2.52}\approx1.67\). Beide bases spannen dezelfde ruimte op en geven dezelfde benaderende rechte. Je kiest dus best een basis die op de meetpunten (bijna) orthogonaal is.</p>`,
        },
      ],
    },
  ],
});
