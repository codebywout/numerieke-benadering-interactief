/* =====================================================================
   Oefenzitting 1 · Benadering van vectoren (hoofdstuk 2)
   ===================================================================== */

/* Twee patronen naast elkaar: vóór (rood = moet weg) en na de rotaties (groen = nieuwe nul,
   blauw = element dat door de rotaties niet nul is geworden). nz(i,j) zegt of (i,j) voor de rotaties
   niet nul is, rood(i,j) welke elementen weg moeten, vul(i,j) welke na afloop nieuw gevuld zijn. */
function oz1Voor(m, n, nz, rood, vul, links, rechts) {
  const voor = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => nz(i, j) ? 1 : 0));
  const na = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => (nz(i, j) || vul(i, j)) && !rood(i, j) ? 1 : 0));
  return `<div class="oz-mats">${ui.matrix(voor, { symbolic: true, label: links, cls: (i, j) => rood(i, j) ? 'bulge' : '' })}<span class="oz-pijl" aria-hidden="true">→</span>${ui.matrix(na, { symbolic: true, label: rechts, cls: (i, j) => rood(i, j) ? 'newzero' : vul(i, j) && !nz(i, j) ? 'chg' : '' })}</div>`;
}

/* Opgave 1: één paar (x₁, x₂) in het vlak. P projecteert loodrecht op de diagonaal x₁ = x₂. */
function oz1Projectie() {
  return `<div style="max-width:360px;margin:0 auto">` + fig(ui.plot({
    x: [0, 5], y: [0, 5], equal: true, width: 260, height: 240, xticks: [0, 1, 2, 3, 4, 5], yticks: [0, 1, 2, 3, 4, 5],
    xlabel: 'x₁', ylabel: 'x₂', aria: 'het punt (4,2) en zijn loodrechte projectie (3,3) op de diagonaal',
    series: [
      { pts: [[0, 0], [5, 5]], color: 'var(--muted)', width: 1.6, label: 'beeld van P: x₁ = x₂' },
      { pts: [[4, 2], [3, 3]], color: 'var(--warm)', width: 2, dash: '5 4', label: 'x − Px' },
      { pts: [[4, 2]], noLine: true, marker: true, color: 'var(--accent)', r: 5, label: 'x = (4, 2)' },
      { pts: [[3, 3]], noLine: true, marker: true, color: 'var(--hot)', r: 5, label: 'Px = (3, 3)' },
    ],
  }), tex`Voor één paar: \(Px\) is het punt op de diagonaal dat het dichtst bij \(x\) ligt. Het verschil \((1,-1)\) staat loodrecht op de diagonaal.`) + '</div>';
}

/* Opgave 5: fout op x voor het vierkante stelsel (gemiddelde van 10 matrices van 100×100) */
function oz1Fout() {
  const k = [0, 2, 4, 6, 8];
  const mgs = [7.0e-16, 9.9e-14, 6.1e-10, 1.1e-05, 1.3e-01], hh = [9.0e-16, 5.7e-15, 3.2e-13, 3.2e-11, 3.8e-09];
  return fig(ui.plot({
    x: [-0.3, 8.3], y: [1e-17, 1], ylog: true, width: 520, height: 230, xticks: k, yticks: [-16, -12, -8, -4, 0],
    xlabel: 'log₁₀ κ(A)', ylabel: 'relatieve fout op x', aria: 'relatieve fout van MGS en Householder als functie van het conditiegetal',
    series: [
      { pts: k.map(e => [e, 1.1e-16 * 10 ** e]), color: 'var(--muted)', width: 1.4, dash: '5 4', label: 'κ · ε_mach' },
      { pts: k.map((e, i) => [e, mgs[i]]), color: 'var(--hot)', marker: true, label: 'MGS' },
      { pts: k.map((e, i) => [e, hh[i]]), color: 'var(--accent)', marker: true, label: 'Householder' },
    ],
  }), tex`Householder volgt de stippellijn \(\kappa\,\varepsilon_{\text{mach}}\): meer mag je van geen enkel algoritme verwachten. MGS zit er al bij \(\kappa=10^2\) boven en verliest per factor 100 in \(\kappa\) ongeveer een factor \(10^4\): de fout groeit met \(\kappa^2\).`);
}

/* Opgave 7: de twee basissen op de abscissen 1.01..1.07 */
function oz1Basis() {
  const ts = range(1.01, 1.07, 7), tt = range(1, 1.08, 50);
  return fig(ui.plot({
    x: [1, 1.08], y: [-1.2, 1.2], width: 520, height: 210, xticks: [1, 1.02, 1.04, 1.06, 1.08], yticks: [-1, 0, 1],
    aria: 'de basisfuncties t en 30(t − 1,04) op de meetpunten',
    series: [
      { pts: tt.map(t => [t, 1]), color: 'var(--muted)', width: 1.6, dash: '5 4', label: 'φ₁ = ψ₁ = 1' },
      { pts: tt.map(t => [t, t]), color: 'var(--hot)', width: 2, label: 'φ₂ = t' },
      { pts: tt.map(t => [t, 30 * (t - 1.04)]), color: 'var(--accent)', width: 2, label: 'ψ₂ = 30(t − 1.04)' },
      { pts: ts.map(t => [t, t]), noLine: true, marker: true, color: 'var(--hot)' },
      { pts: ts.map(t => [t, 30 * (t - 1.04)]), noLine: true, marker: true, color: 'var(--accent)' },
    ],
  }), tex`Op de meetpunten ligt \(t\) tussen 1.01 en 1.07: de rode kolom lijkt bijna op de kolom met enen. De blauwe kolom loopt van \(-0.9\) tot \(0.9\), heeft som nul en staat dus loodrecht op de enen.`);
}

ozLes({
  id: 'hO-oz1',
  title: 'Oefenzitting 1 · Benadering van vectoren',
  lead: 'Projectoren, een QR-factorisatie bijwerken met Givens-rotaties, Gram-Schmidt en Householder in MATLAB, en het conditiegetal van een kleinstekwadratenprobleem.',
  intro: tex`<p>We werken met reële matrices, dus \(A^*=A^T\). In MATLAB is <code>A'</code> dan de getransponeerde.</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · Een projector die paren uitmiddelt',
      stem: tex`<p>Neem \(m\) even. Zij \(F\) de \(m\times m\)-matrix die in \(Fx\) het eerste element van \(x\) met het tweede verwisselt, het derde met het vierde, enzovoort. Definieer \(Px=\tfrac12(x+Fx)\).</p>`,
      les: [['h2-projectoren', 'Projectoren']],
      delen: [
        {
          q: tex`Is \(P\) een projectiematrix? Is de projectie orthogonaal of schuin? Schrijf \(P\) en \(Px\) expliciet.`,
          a: () => tex`<p><strong>Antwoord.</strong> Ja, \(P\) is een orthogonale projector. Er zijn twee dingen na te gaan: \(P^2=P\) (projector) en \(P^T=P\) (orthogonaal).</p>
<p><strong>Stap 1, de matrix \(F\).</strong> Voor \(m=4\) is</p>
$$F=\begin{bmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{bmatrix},\qquad P=\tfrac12(I+F)=\begin{bmatrix}\tfrac12&\tfrac12&0&0\\\tfrac12&\tfrac12&0&0\\0&0&\tfrac12&\tfrac12\\0&0&\tfrac12&\tfrac12\end{bmatrix}.$$
<p>Voor algemene \(m\) staan er \(m/2\) zulke blokken op de diagonaal: \(P=\operatorname{diag}(B,\ldots,B)\) met \(B=\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}\).</p>
<p><strong>Stap 2, \(P^2=P\).</strong> Twee keer dezelfde paren verwisselen geeft \(x\) terug, dus \(F^2=I\). Dan is</p>
$$P^2=\tfrac14(I+2F+F^2)=\tfrac14(2I+2F)=\tfrac12(I+F)=P.$$
<p><strong>Stap 3, \(P^T=P\).</strong> Elk blok \(\begin{bmatrix}0&1\\1&0\end{bmatrix}\) is symmetrisch, dus \(F^T=F\) en \(P^T=P\). Een symmetrische projector is orthogonaal: \(x-Px\) staat loodrecht op het beeld van \(P\).</p>
<p><strong>Stap 4, wat doet \(P\)?</strong> Elk paar wordt vervangen door zijn gemiddelde:</p>
$$Px=\Bigl(\tfrac{x_1+x_2}2,\ \tfrac{x_1+x_2}2,\ \ldots,\ \tfrac{x_{m-1}+x_m}2,\ \tfrac{x_{m-1}+x_m}2\Bigr)^T.$$
<p>Voorbeeld: \(x=(4,2,1,5)\) geeft \(Px=(3,3,3,3)\) en \(x-Px=(1,-1,-2,2)\). Het inproduct van die twee is \(3-3-6+6=0\).</p>
${oz1Projectie()}`,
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
          a: () => tex`<p>Alle vier de deelvragen volgen hetzelfde recept:</p>
<ol><li>Schrijf \(\tilde A=\hat Q H\) met \(\hat Q\) orthogonaal en \(H\) bijna bovendriehoeks.</li>
<li>Maak \(H\) bovendriehoeks met Givens-rotaties: \(G\,H=\tilde R\).</li>
<li>Dan is \(\tilde A=(\hat Q G^T)\tilde R\), en \(\tilde Q=\hat QG^T\) is orthogonaal.</li></ol>
<p>Een Givens-rotatie op twee rijen kost \(O(n)\) voor \(H\) en \(O(m)\) voor \(Q\). Met \(O(n)\) rotaties is dat veel goedkoper dan een nieuwe factorisatie, die \(O(mn^2)\) kost.</p>
<p><strong>Stap 1.</strong> Kolom \(k\) van \(A\) weglaten is kolom \(k\) van \(R\) weglaten, dus \(\tilde A=QH\). Vanaf kolom \(k\) schuiven de kolommen van \(R\) één plaats naar links. Elk van die kolommen heeft dan één element onder de diagonaal: \(H\) is Hessenberg vanaf kolom \(k\).</p>
<p><strong>Stap 2.</strong> Maak de subdiagonaal nul met \(G_k\) op rijen \(k,k+1\), dan \(G_{k+1}\) op rijen \(k+1,k+2\), tot \(G_{n-1}\). Dat is van links naar rechts. In die volgorde blijven eerder gemaakte nullen staan: links van kolom \(j\) bevatten rijen \(j\) en \(j+1\) al enkel nullen.</p>
${oz1Voor(6, 4, (i, j) => i <= (j < 1 ? j : j + 1), (i, j) => j >= 1 && i === j + 1, () => false, 'H', 'R̃')}
<p class="caption">\(m=6\), \(n=5\), \(k=2\). Rood moet weg, groen is na de rotaties nul.</p>
<p><strong>Stap 3.</strong></p>
$$G_{n-1}\cdots G_kH=\tilde R,\qquad\tilde A=\underbrace{QG_k^T\cdots G_{n-1}^T}_{\tilde Q}\tilde R.$$
<p>Dat kost \(n-k\) rotaties.</p>`,
        },
        {
          q: tex`Een kolom \(z\) wordt tussengevoegd na kolom \(k\): \(\tilde A=[a_1\ \cdots\ a_k\ z\ a_{k+1}\ \cdots\ a_n]\).`,
          a: () => tex`<p><strong>Stap 1.</strong> Schrijf \(z=Qw\) met \(w=Q^Tz\). Dan is \(\tilde A=QH\), met \(H\) gelijk aan \(R\) waarin \(w\) als kolom \(k+1\) is tussengevoegd. Kolom \(w\) is vol, dus \(w_{k+2},\ldots,w_m\) moeten weg. De kolommen rechts ervan zijn bovendriehoeks, maar hun diagonaalelement is nul.</p>
<p><strong>Stap 2.</strong> Werk \(w\) van onder naar boven weg. \(G_m\) op rijen \(m-1,m\) maakt \(w_m\) nul, \(G_{m-1}\) op rijen \(m-2,m-1\) maakt \(w_{m-1}\) nul, enzovoort tot \(G_{k+2}\). Van onder naar boven moet: elke rotatie gebruikt het element erboven om het onderste weg te werken.</p>
<p>Een rotatie op rijen \(j-1,j\) vult in de kolom rechts van \(w\) ook het element \((j,j)\). Dat ligt op de diagonaal, dus de bovendriehoeksvorm blijft. Na deze ene reeks rotaties is de matrix bovendriehoeks.</p>
${oz1Voor(6, 5, (i, j) => j === 1 || (j < 1 ? i <= j : i <= j - 1), (i, j) => j === 1 && i >= 2, (i, j) => j >= 2 && i === j, 'H', 'R̃')}
<p class="caption">\(m=6\), \(n=4\), \(k=1\). Rood moet weg, groen is na de rotaties nul, blauw is een diagonaalelement dat de rotaties gevuld hebben.</p>
<p><strong>Stap 3.</strong></p>
$$G_{k+2}\cdots G_mH=\tilde R,\qquad\tilde A=\underbrace{Q\,G_m^T\cdots G_{k+2}^T}_{\tilde Q}\tilde R.$$
<p>Dat kost \(m-k-1\) rotaties.</p>`,
        },
        {
          q: tex`Een rij \(w^T\) wordt bovenaan toegevoegd: \(\tilde A=\begin{bmatrix}w^T\\A\end{bmatrix}\in\mathbb R^{(m+1)\times n}\).`,
          a: () => tex`<p><strong>Stap 1.</strong> Haal \(Q\) naar buiten met een blok 1 bovenaan:</p>
$$\tilde A=\begin{bmatrix}w^T\\QR\end{bmatrix}=\begin{bmatrix}1&0\\0&Q\end{bmatrix}\underbrace{\begin{bmatrix}w^T\\R\end{bmatrix}}_{H}.$$
<p>\(H\) heeft de volle rij \(w^T\) bovenaan en daaronder \(R\), één rij naar beneden geschoven. Dat is een Hessenberg-matrix.</p>
<p><strong>Stap 2.</strong> Maak de subdiagonaal nul van links naar rechts: \(G_1\) op rijen 1 en 2, \(G_2\) op rijen 2 en 3, tot \(G_n\).</p>
${oz1Voor(6, 4, (i, j) => i <= j + 1, (i, j) => i === j + 1, () => false, 'H', 'R̃')}
<p class="caption">\(m=5\), \(n=4\). De bovenste rij is \(w^T\).</p>
<p><strong>Stap 3.</strong></p>
$$G_n\cdots G_1H=\tilde R,\qquad\tilde A=\underbrace{\begin{bmatrix}1&0\\0&Q\end{bmatrix}G_1^T\cdots G_n^T}_{\tilde Q}\tilde R.$$
<p>Dat kost \(n\) rotaties.</p>`,
        },
        {
          q: tex`Een rang-1-aanpassing van een bovendriehoeksmatrix: \(A=R\) en \(\tilde A=R+uv^T\).`,
          a: () => tex`<p>Het idee: maak eerst \(u\) een veelvoud van \(e_1\). Dan zit de aanpassing \(uv^T\) volledig in de eerste rij.</p>
<p><strong>Stap 1.</strong> Werk \(u\) van onder naar boven weg met \(G_m,\ldots,G_2\), waarbij \(G_j\) op rijen \(j-1,j\) werkt. Na \(m-1\) rotaties is \(G_2\cdots G_mu=\pm\|u\|_2e_1\). Pas dezelfde rotaties toe op \(\tilde A\):</p>
$$G_2\cdots G_m\tilde A=G_2\cdots G_mR\ \pm\ \|u\|_2\,e_1v^T=H.$$
<p>Elke rotatie op rijen \(j-1,j\) vult in \(R\) het element \((j,j-1)\), net onder de diagonaal. \(G_2\cdots G_mR\) is dus Hessenberg. De term \(e_1v^T\) wijzigt enkel de eerste rij, dus ook \(H\) is Hessenberg.</p>
${oz1Voor(6, 4, (i, j) => i <= j, () => false, (i, j) => i === j + 1, 'R', 'G₂⋯GₘR')}
<p class="caption">\(m=6\), \(n=4\). Blauw zijn de elementen die de rotaties onder de diagonaal vullen.</p>
<p><strong>Stap 2.</strong> Maak \(H\) bovendriehoeks met \(n\) rotaties van links naar rechts, net als in deelvraag c: \(\tilde G_n\cdots\tilde G_1H=\tilde R\).</p>
<p><strong>Stap 3.</strong></p>
$$\tilde A=\underbrace{G_m^T\cdots G_2^T\,\tilde G_1^T\cdots\tilde G_n^T}_{\tilde Q}\tilde R.$$
<p>Dat zijn \(m-1+n\) rotaties, samen \(O(mn)\) bewerkingen.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 en 4 · Een matrix met een gekozen conditiegetal',
      stem: tex`<p>Bekijk eerst <code>help qr</code>. Bedenk daarna hoe je een matrix \(A\in\mathbb R^{m\times n}\) maakt met een gekozen conditiegetal \(\kappa\), en schrijf <code>A = MatrixMetConditiegetal(kappa, m, n)</code>. Test met <code>cond</code>.</p>`,
      les: [['hB-conditie', 'Conditie'], ['h12-svd', 'Singuliere waarden']],
      delen: [
        {
          a: tex`<p><strong>Idee.</strong> In de 2-norm is \(\kappa(A)=\sigma_{\max}/\sigma_{\min}\). Bouw \(A\) dus op uit een SVD, \(A=U\Sigma V^T\), en kies de singuliere waarden zelf. Neem ze gelijk verdeeld tussen 1 en \(\kappa\). Dan is \(\sigma_{\max}/\sigma_{\min}=\kappa/1\).</p>
<p>Voor \(U\) en \(V\) heb je willekeurige orthogonale matrices nodig. <code>orth(randn(m))</code> geeft een orthonormale basis voor de kolomruimte van een toevalsmatrix. Zo'n matrix is bijna zeker inverteerbaar, dus dat is een orthogonale \(m\times m\)-matrix.</p>
${code(`
function A = MatrixMetConditiegetal(kappa, m, n)
    assert(m >= n)
    Sigma = [diag(linspace(1, kappa, n)); zeros(m-n, n)];   % m x n
    U = orth(randn(m, m));
    V = orth(randn(n, n));
    A = U * Sigma * V';
end
`)}
<p><strong>Test.</strong> <code>cond</code> rekent zelf met de SVD, dus het resultaat moet op afrondingsfouten na \(\kappa\) zijn.</p>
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
          a: tex`<p>Dit is Algoritme 2 uit de cursus. In stap \(i\) normeer je kolom \(i\) tot \(q_i\). Daarna trek je de component langs \(q_i\) meteen af van alle volgende kolommen. Dat laatste maakt het verschil met de klassieke versie: je projecteert op de al bijgewerkte kolommen, niet op de oorspronkelijke.</p>
${code(`
function [Q, R] = mgs(A)
    [m, n] = size(A);
    Q = zeros(m, n);
    R = zeros(n, n);
    for i = 1:n
        R(i,i) = norm(A(:,i));
        Q(:,i) = A(:,i) / R(i,i);
        R(i,i+1:n) = Q(:,i)' * A(:,i+1:n);                % componenten langs q_i
        A(:,i+1:n) = A(:,i+1:n) - Q(:,i) * R(i,i+1:n);    % en meteen aftrekken
    end
end
`)}`,
        },
        {
          q: tex`Gebruik <code>mgs</code> om de kleinstekwadratenoplossing van \(Ax=b\) te berekenen.`,
          a: tex`<p><strong>Afleiding.</strong> Vul \(A=QR\) in het normaalstelsel \(A^TAx=A^Tb\) in:</p>
$$R^T\underbrace{Q^TQ}_{I}Rx=R^TQ^Tb\quad\Longrightarrow\quad Rx=Q^Tb.$$
<p>Je mag \(R^T\) schrappen omdat \(R\) inverteerbaar is als \(A\) volle kolomrang heeft. \(Rx=Q^Tb\) los je op met achterwaartse substitutie.</p>
${code(`
m = 100; n = 30;
A = randn(m, n);  b = randn(m, 1);
[Q, R] = mgs(A);
fprintf('fout op de ontbinding %6.4e\\n', norm(Q*R - A))

x     = R \\ (Q' * b);
x_ref = A \\ b;                 % MATLAB lost zelf het KK-probleem op
norm(x - x_ref)
`)}
<p><strong>Test.</strong> Neem ook eens \(b=Ax_0\) voor een gekozen \(x_0\). Dan ligt \(b\) in de kolomruimte, en moet je \(x_0\) exact terugvinden.</p>`,
        },
        {
          q: tex`Kan je met <code>mgs</code> ook een vierkant stelsel \(Ax=b\) oplossen? Varieer de dimensie en het conditiegetal en bekijk de fout op \(x\).`,
          a: () => tex`<p><strong>Antwoord.</strong> Ja. Voor een vierkante, inverteerbare \(A\) is \(Q\) vierkant en orthogonaal, en \(x=R^{-1}Q^Tb\). Het werkt goed zolang \(A\) goed geconditioneerd is.</p>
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
<p><strong>Resultaat.</strong> De fout hangt nauwelijks af van \(n\), maar sterk van \(\kappa\). De tabel geeft het gemiddelde over 10 matrices van \(100\times100\). Householder uit deelvraag e staat er ter vergelijking al bij.</p>
<div class="scroll-x"><table class="data"><thead><tr><th>\(\kappa(A)\)</th><th>MGS</th><th>Householder</th></tr></thead><tbody>
<tr><td>\(1\)</td><td>7.0e-16</td><td>9.0e-16</td></tr>
<tr><td>\(10^2\)</td><td>9.9e-14</td><td>5.7e-15</td></tr>
<tr><td>\(10^4\)</td><td>6.1e-10</td><td>3.2e-13</td></tr>
<tr><td>\(10^6\)</td><td>1.1e-05</td><td>3.2e-11</td></tr>
<tr><td>\(10^8\)</td><td>1.3e-01</td><td>3.8e-09</td></tr></tbody></table></div>
${oz1Fout()}
<p><strong>Verklaring.</strong> Een fout van \(\kappa\,\varepsilon_{\text{mach}}\) is onvermijdelijk: zo gevoelig is het probleem zelf. MGS doet slechter, omdat de berekende \(Q\) niet meer orthogonaal is als \(A\) slecht geconditioneerd is (zie deelvraag f). Dan is \(Rx=Q^Tb\) niet meer equivalent met \(Ax=b\). De fout van orde \(\kappa\,\varepsilon_{\text{mach}}\) in \(Q\) wordt bij het oplossen nog eens met \(\kappa\) versterkt.</p>`,
        },
        {
          q: tex`Schrijf <code>[L,R] = householder(A)</code>. Kolom \(j\) van \(L\) is de genormeerde spiegelrichting \(v_j/\|v_j\|_2\) met \(v_j=a_{j:m,j}+\operatorname{sign}(a_{jj})\|a_{j:m,j}\|_2e_1\).`,
          a: tex`<p>Dit is Algoritme 4 uit de cursus. In stap \(j\) kies je de spiegeling die \(x=R(j{:}m,j)\) op een veelvoud van \(e_1\) afbeeldt, en pas je ze toe op het blok \(R(j{:}m,j{:}n)\). Met \(\|v\|_2=1\) is de spiegeling \(I-2vv^T\). Je vormt die matrix nooit: \((I-2vv^T)B=B-2v(v^TB)\) kost \(O(mn)\) in plaats van \(O(m^2n)\).</p>
<p>Het teken \(+\operatorname{sign}(x_1)\) voorkomt een aftrekking van twee bijna gelijke getallen in \(v_1\) (zie opgave 6).</p>
${code(`
function [L, R] = householder(A)
    [m, n] = size(A);
    R = A;
    L = zeros(m, n);
    for j = 1:n
        x = R(j:m, j);
        v = x + sign(x(1)) * norm(x) * eye(m-j+1, 1);
        v = v / norm(v);
        R(j:m, j:n) = R(j:m, j:n) - 2 * v * (v' * R(j:m, j:n));
        R(j+1:m, j) = 0;                 % zijn op afronding na al nul
        L(j:m, j) = v;
    end
    R(n+1:m, :) = [];                    % onvolledige R, n x n
end
`)}
<p>Let op: <code>sign(0)</code> is 0 in MATLAB. Is \(x_1=0\), neem dan het teken \(+\).</p>`,
        },
        {
          q: tex`Hoe gebruik je <code>householder</code> voor de kleinstekwadratenoplossing van \(Ax=b\)? Gebruik <code>applyQ</code> om \(Q^Ty\) te berekenen.`,
          a: tex`<p><strong>Idee.</strong> Net als bij MGS los je \(Rx=(Q^Tb)_{1:n}\) op. Je hebt \(Q\) zelf niet nodig, enkel \(Q^Tb\). Omdat \(Q^T=H_n\cdots H_1\), pas je gewoon dezelfde spiegelingen toe op \(b\). Dat doet <code>applyQ</code> met de vectoren in \(L\), in \(O(mn)\) bewerkingen.</p>
${code(`
[L, R] = householder(A);
y = applyQ(L, b);       % y = Q' * b, zonder Q te vormen
x = R \\ y(1:n);         % de laatste m-n elementen van y vormen het residu
`)}
<p>De norm van <code>y(n+1:m)</code> is meteen de norm van het residu \(\|b-Ax\|_2\). De fouten voor het vierkante stelsel staan in de tabel en de figuur bij deelvraag c.</p>`,
        },
        {
          q: tex`Vorm \(Q\) expliciet met <code>formQ</code>. Vergelijk de orthogonaliteit van \(Q\) met die van <code>mgs</code> als het conditiegetal van \(A\) groeit.`,
          a: tex`<p><strong>Maat.</strong> Voor een orthogonale \(Q\) is \(Q^TQ=I\). Meet het verlies aan orthogonaliteit dus met \(\|I-Q^TQ\|_2\).</p>
${code(`
for kappa = 10.^[0 4 8]
    A = MatrixMetConditiegetal(kappa, 100, 80);
    [L, ~] = householder(A);   Qh = formQ(L);
    [Qm, ~] = mgs(A);
    fprintf('kappa=%g  H: %.1e  MGS: %.1e\\n', kappa, ...
            norm(eye(80) - Qh'*Qh), norm(eye(80) - Qm'*Qm));
end
`)}
<div class="scroll-x"><table class="data"><thead><tr><th>\(\kappa(A)\)</th><th>Householder</th><th>MGS</th></tr></thead><tbody>
<tr><td>\(1\)</td><td>3.7e-15</td><td>1.2e-15</td></tr>
<tr><td>\(10^4\)</td><td>3.7e-15</td><td>1.8e-12</td></tr>
<tr><td>\(10^8\)</td><td>4.0e-15</td><td>1.7e-08</td></tr></tbody></table></div>
<p><strong>Besluit.</strong> Householder geeft een \(Q\) die op machineprecisie orthogonaal is, welke \(\kappa\) je ook neemt. Elke spiegeling is immers exact orthogonaal, en een product daarvan ook. Bij MGS groeit \(\|I-Q^TQ\|_2\) ongeveer als \(\kappa\,\varepsilon_{\text{mach}}\). MGS maakt \(q_i\) orthogonaal door projecties af te trekken. Als \(A\) bijna afhankelijke kolommen heeft, blijft daarna een kleine rest over, en de afrondingsfout daarop is relatief groot.</p>`,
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
          a: tex`<p><strong>Berekening.</strong> Vorm \(H_k\) niet, maar reken \(H_kX=X-\tfrac{2}{u_k^Tu_k}u_k(u_k^TX)\). Met <code>rng(3)</code> en <code>format short e</code> is de eerste kolom van het resultaat:</p>
<div class="scroll-x"><table class="data"><thead><tr><th></th><th>rij 1</th><th>rij 2</th><th>rij 3</th><th>rij 4</th><th>rij 5</th></tr></thead><tbody>
<tr><td>\(X_{:,1}\)</td><td>5.5e-01</td><td>7.1e-09</td><td>2.9e-09</td><td>5.1e-09</td><td>8.9e-09</td></tr>
<tr><td>\(H_1X_{:,1}\)</td><td>-5.5e-01</td><td>-2.5e-24</td><td>-8.3e-25</td><td>-2.5e-24</td><td>-3.3e-24</td></tr>
<tr><td>\(H_2X_{:,1}\)</td><td>5.5e-01</td><td>-1.8e-09</td><td>-7.5e-10</td><td>-1.3e-09</td><td>-2.3e-09</td></tr></tbody></table></div>
<p><strong>Wat je ziet.</strong> Beide spiegelingen moeten rijen 2 tot 5 nul maken. \(H_1\) doet dat tot \(10^{-24}\). Bij \(H_2\) blijft een kwart van de oorspronkelijke elementen staan. Dat is geen afrondingsfout meer, dat is een fout resultaat.</p>
<p><strong>Waarom.</strong> Noem \(x=X_{:,1}\) en \(y=x_{2:5}\), met \(\|y\|_2\approx1.3\cdot10^{-8}\).</p>
<ul><li>Bij \(u_2\) is het eerste element \(x_1-\|x\|_2\). Omdat \(y\) zo klein is, is \(\|x\|_2=\sqrt{x_1^2+\|y\|^2}\approx x_1+\|y\|^2/(2x_1)\). Het exacte verschil is \(-1.49\cdot10^{-16}\). Dat is net zo groot als de afstand tussen twee naburige machinegetallen rond 0.55, namelijk \(1.1\cdot10^{-16}\). MATLAB geeft \(-1.11\cdot10^{-16}\) in plaats van \(-1.49\cdot10^{-16}\): geen enkel correct cijfer.</li>
<li>Die fout heeft een groot effect. Een correcte spiegeling geeft \(H_2x=x-\alpha u_2\) met \(\alpha=2u_2^Tx/(u_2^Tu_2)\) exact 1, zodat \(y-\alpha y=0\). Met de foute \(u_2(1)\) wordt \(\alpha=1.256\). Dan blijft er \(y-1.256\,y=-0.256\,y\) over, precies de rij \(H_2X\) in de tabel.</li>
<li>Bij \(u_1\) tel je twee positieve getallen op: \(x_1+\|x\|_2\approx1.1\). Daar gaat niets verloren. Daarom kiest Householder het teken van \(x_1\).</li></ul>
<p><strong>Oplossing.</strong> Wil je toch \(u_2\), schrijf het eerste element dan zonder aftrekking:</p>
$$x_1-\|x\|_2=\frac{x_1^2-\|x\|_2^2}{x_1+\|x\|_2}=\frac{-\|y\|_2^2}{x_1+\|x\|_2}.$$
${code(`
uu2  = [-sum(X(2:5,1).^2) / (X(1,1) + norm(X(:,1))); X(2:5,1)];
HH2X = X - 2/(uu2'*uu2) * uu2 * (uu2'*X)     % rijen 2-5 van kolom 1 nu ~1e-24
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
<p><strong>Antwoord.</strong> \(\kappa(A)\approx104\) en \(\kappa(\tilde A)\approx1.67\). De tweede basis is veel beter geconditioneerd.</p>
${oz1Basis()}
<p><strong>Waarom \(A\) slecht is.</strong> Over de meetpunten varieert \(t\) maar 6%. De tweede kolom van \(A\) is dus bijna \(1.04\) keer de eerste: de kolommen zijn bijna evenwijdig. Dat zie je ook aan</p>
$$A^TA=\begin{bmatrix}7&7.28\\7.28&7.574\end{bmatrix},\qquad\det(A^TA)=0.0196.$$
<p>Die matrix is bijna singulier, met \(\kappa(A^TA)=\kappa(A)^2\approx1.1\cdot10^4\). Een kleine verstoring van de data verschuift dan sterk hoe de benadering over de twee coëfficiënten verdeeld wordt.</p>
<p><strong>Waarom \(\tilde A\) goed is.</strong> De tweede kolom \(30(t_i-1.04)=(-0.9,-0.6,\ldots,0.9)\) heeft som nul en staat dus loodrecht op de kolom met enen. Dan is \(\tilde A^T\tilde A\) diagonaal:</p>
$$\tilde A^T\tilde A=\begin{bmatrix}7&0\\0&2.52\end{bmatrix},\qquad 2.52=2\,(0.9^2+0.6^2+0.3^2),\qquad\kappa(\tilde A)=\sqrt{7/2.52}\approx1.67.$$
<p><strong>Besluit.</strong> Beide bases spannen dezelfde ruimte op en geven dezelfde rechte. Het verschil zit enkel in de numerieke conditie. Kies dus een basis die op de meetpunten (bijna) orthogonaal is: centreer en schaal de variabele.</p>`,
        },
      ],
    },
  ],
});
