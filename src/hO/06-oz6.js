/* =====================================================================
   Oefenzitting 6 · Eigenwaardenalgoritmes (hoofdstuk 9)
   ===================================================================== */

/* Methode van de machten op A = X^{-1} D X met gekende eigenwaarden: fout op het Rayleigh-quotiënt */
function oz6Machten() {
  const lam = [3, -2.4, 1.5, -1, 0.6, 0.2], n = lam.length, rn = randn(11);
  const X = Array.from({ length: n }, () => Array.from({ length: n }, rn));
  const DX = X.map((r, i) => r.map(v => lam[i] * v));
  const A = LA.T(LA.T(DX).map(col => LA.solve(X, col))); // A = X \ (D X), kolom per kolom
  let v = Array.from({ length: n }, rn); const err = [];
  for (let k = 0; k <= 40; k++) {
    const nv = Math.hypot(...v); v = v.map(x => x / nv);
    const rq = LA.dot(v, LA.matvec(A, v));
    err.push([k, Math.abs(rq - lam[0])]);
    v = LA.matvec(A, v);
  }
  return fig(ui.plot({
    x: [0, 40], y: [1e-5, 10], ylog: true, width: 540, height: 230, xticks: [0, 10, 20, 30, 40], yticks: [-4, -2, 0],
    xlabel: 'iteratie k', ylabel: 'fout', aria: 'fout op de dominante eigenwaarde bij de methode van de machten',
    series: [
      { pts: err, color: 'var(--accent)', width: 2, marker: true, r: 2.5, label: '|λ⁽ᵏ⁾ − λ₁|' },
      { pts: err.map(([k]) => [k, 0.8 ** k]), color: 'var(--warm)', width: 2, dash: '6 4', label: '(|λ₂|/|λ₁|)ᵏ = 0,8ᵏ' },
    ],
  }), tex`Een niet-symmetrische \(6\times6\)-matrix met eigenwaarden \(3,-2.4,1.5,-1,0.6,0.2\). Na een aanloop daalt de fout op het Rayleigh-quotiënt lineair, met dezelfde helling als \(0.8^k\).`);
}

/* Gerschgorin-schijven van de matrix uit opgave 6b, met de echte eigenwaarden */
function oz6Gersch() {
  const X = re => 40 + (re + 5) * 60, cy = 140, sc = 60;
  const disc = (c, r, kl, dash) => `<circle cx="${X(c)}" cy="${cy}" r="${r * sc}" fill="${dash ? 'none' : kl}" fill-opacity="${dash ? 0 : 0.12}" stroke="${kl}" stroke-width="2"${dash ? ' stroke-dasharray="4 3"' : ''}/>`;
  const lbl = (x, y, s, kl) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="${kl}">${s}</text>`;
  let s = `<svg viewBox="0 0 560 300" width="560" style="max-width:100%;display:block;margin:auto" role="img" aria-label="drie Gerschgorin-schijven op de reële as met de drie eigenwaarden">`;
  s += disc(1, 2, 'var(--accent)') + disc(-3, 0.6, 'var(--warm)') + disc(-4, 0.2, 'var(--hot)') + disc(1, 0.1, 'var(--ink)', true);
  s += `<line x1="20" x2="550" y1="${cy}" y2="${cy}" stroke="var(--muted)" stroke-width="1"/><line x1="${X(0)}" x2="${X(0)}" y1="12" y2="268" stroke="var(--muted)" stroke-width="1"/>`;
  for (let t = -4; t <= 3; t++) s += `<line x1="${X(t)}" x2="${X(t)}" y1="${cy - 4}" y2="${cy + 4}" stroke="var(--muted)"/>` + lbl(X(t), 290, String(t).replace('-', '−'), 'var(--muted)');
  [-4.0898, -2.9362, 1.026].forEach(e => { s += `<circle cx="${X(e)}" cy="${cy}" r="4.5" fill="var(--ink)"/>`; });
  s += lbl(X(-4), 112, 'D₂', 'var(--hot)') + lbl(X(-3), 88, 'D₁', 'var(--warm)') + lbl(X(1) + 100, 40, 'D₃', 'var(--accent)');
  s += lbl(X(1) + 52, 128, 'schijf van Aᵀ', 'var(--ink)');
  return `<figure class="fig-plot">${s}</svg><figcaption>De schijven van \\(A\\) in het complexe vlak, met de eigenwaarden \\(-4.090\\), \\(-2.936\\) en \\(1.026\\) als zwarte punten. Ze zijn disjunct, dus elke schijf bevat er één. De kleine gestippelde schijf \\(D(1,\\,0.1)\\) komt van de derde kolom, dus van \\(A^T\\).</figcaption></figure>`;
}

ozLes({
  id: 'hO-oz6',
  title: 'Oefenzitting 6 · Eigenwaardenalgoritmes',
  lead: 'De methode van de machten, deelruimte-iteratie voor singuliere waarden, de methode van Arnoldi, een impliciet verschoven QR-algoritme en de stelling van Gerschgorin.',
  vragen: [
    {
      titel: 'Opgave 1 · De methode van de machten',
      stem: tex`<p>Vul <code>[v,lambda] = methode_machten(A,x,it)</code> aan: <code>it</code> iteraties met startvector \(x\). De functie geeft \(v\) terug en een vector <code>lambda</code> met de opeenvolgende Rayleigh-quotiënten.</p>`,
      les: [['h9-machten', 'De methode van de machten'], ['h9-convergentie', 'Convergentie']],
      delen: [
        {
          q: tex`Implementeer de methode. Wat stellen de Rayleigh-quotiënten voor? Naar welke vector convergeert \(v\)?`,
          a: tex`${code(`
function [v, lambda] = methode_machten(A, x, it)
    v = x / norm(x);
    lambda = zeros(it+1, 1);
    lambda(1) = v' * A * v;
    for i = 1:it
        v = A * v;
        v = v / norm(v);
        lambda(i+1) = v' * A * v;
    end
end
`)}
<h4>1. Waar \(v\) naartoe gaat</h4>
<p>\(v\) convergeert naar de eigenvector bij de eigenwaarde met de grootste modulus, \(\lambda_1\). Is \(\lambda_1\) negatief, dan wisselt \(v\) elke stap van teken, maar de richting convergeert.</p>
<h4>2. Wat de Rayleigh-quotiënten schatten</h4>
<p>De Rayleigh-quotiënten \(v^TAv\) zijn schattingen van \(\lambda_1\). Dat vraagt wel dat \(|\lambda_1|\gt|\lambda_2|\) en dat de startvector een component volgens die eigenvector heeft.</p>`,
        },
        {
          q: tex`We maken een willekeurige matrix: <code>D = diag(randn(1,10)); X = randn(10); A = X&#92;(D*X);</code>. Wat zijn de eigenwaarden en eigenvectoren van \(A\)?`,
          a: tex`<p>\(A=X^{-1}DX\), dus \(AX^{-1}=X^{-1}D\). De eigenwaarden staan op de diagonaal van \(D\), de eigenvectoren zijn de kolommen van \(X^{-1}\).</p>`,
        },
        {
          q: tex`Pas de methode toe. Maak een figuur van de convergentie van de grootste eigenwaarde. Wat is de experimentele convergentiefactor, en wat verwacht je uit de theorie?`,
          a: () => tex`${code(`
lambdas = randn(1, 10);
A = X \\ (diag(lambdas) * X);
[~, lt] = methode_machten(A, randn(10,1), 30);
fout = abs(abs(lt) - max(abs(lambdas)));
a = sort(abs(lambdas));  rho = a(end-1) / a(end);
semilogy(0:30, fout, 'o-', 0:30, rho.^(0:30))
`)}
${oz6Machten()}
<p><b>Besluit.</b> De convergentie is lineair met factor \(|\lambda_2|/|\lambda_1|\). De fout op de eigenvector daalt zo, en voor een niet-symmetrische matrix ook de fout op het Rayleigh-quotiënt. Voor een symmetrische matrix zou het Rayleigh-quotiënt twee keer zo snel gaan, met factor \((|\lambda_2|/|\lambda_1|)^2\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Deelruimte-iteratie en singuliere waarden',
      stem: tex`<p>De eigenwaarden van \(M=\begin{bmatrix}0&A^T\\A&0\end{bmatrix}\) zijn \(\pm\) de singuliere waarden van \(A\). Neem een \(1000\times1000\)-matrix \(A\) met één singuliere waarde 1 en de andere normaal verdeeld met gemiddelde \(10^{-2}\) en standaardafwijking \(10^{-3}\) (zie <code>genereer_andere_matrix.m</code>).</p>`,
      les: [['h9-deelruimte', 'Deelruimte-iteratie'], ['h12-svd', 'Singuliere waarden']],
      delen: [
        {
          q: tex`Gebruik de methode van de machten op \(M\). Krijg je het verwachte resultaat?`,
          a: tex`<p><b>Antwoord.</b> Nee. De twee grootste eigenwaarden van \(M\) zijn \(1\) en \(-1\), met dezelfde modulus. Dan is \(|\lambda_2|/|\lambda_1|=1\) en convergeert de methode niet.</p>
<p>Na enkele stappen blijft \(v=\alpha x_+\pm\beta x_-\) over, met \(x_\pm\) de eigenvectoren bij \(\pm1\). Het teken wisselt elke stap, dus \(v\) springt tussen twee richtingen.</p>
<p>Het Rayleigh-quotiënt springt niet mee. \(M\) is symmetrisch, dus \(x_+\perp x_-\) en het blijft staan op \(\frac{\alpha^2-\beta^2}{\alpha^2+\beta^2}\). Die waarde hangt af van de startvector en ligt tussen \(-1\) en \(1\). Het lijkt dus geconvergeerd, maar naar een verkeerde waarde.</p>`,
        },
        {
          q: tex`Implementeer <code>e = deelruimte_iteratie(A,m,it)</code>, met \(m\) de dimensie van de deelruimte. Tip: <code>qr(A,0)</code>.`,
          a: tex`${code(`
function e = deelruimte_iteratie(A, m, it)
    Q = orth(randn(length(A), m));    % willekeurige start
    for i = 1:it
        [Q, ~] = qr(A * Q, 0);
    end
    e = eig(Q' * (A * Q));
end
`)}
<p>Start willekeurig. Met <code>eye(length(A),m)</code> liggen alle startvectoren voor \(M\) in het bovenste blok, en dan houden enkel afrondingsfouten de iteratie op weg naar \(\pm1\).</p>
<p>Na de iteraties bevat \(Q\) een orthonormale basis voor de deelruimte van de \(m\) dominante eigenvectoren. De eigenwaarden van de kleine matrix \(Q^TAQ\) zijn dan benaderingen van de \(m\) grootste eigenwaarden.</p>`,
        },
        {
          q: tex`Hoe vind je met deelruimte-iteratie de grootste singuliere waarde van \(A\)?`,
          a: tex`<p>Neem \(m=2\). De deelruimte bevat dan beide eigenvectoren bij \(\pm1\), en die zijn goed gescheiden van de rest, die rond \(10^{-2}\) ligt. De convergentiefactor is \(|\lambda_3|/|\lambda_2|\approx10^{-2}\), dus het gaat heel snel. <code>deelruimte_iteratie(M,2,100)</code> geeft \(\pm1\), en \(\sigma_1=1\).</p>`,
        },
        {
          q: tex`Bedenk een efficiënt algoritme voor de kleinste singuliere waarde. Vergelijk met deelruimte-iteratie op <code>inv(M)</code>. Tip: een QR- of LU-factorisatie vooraf.`,
          a: tex`<h4>1. Itereer met de inverse</h4>
<p>Pas deelruimte-iteratie toe op \(M^{-1}\). Die heeft dezelfde eigenvectoren als \(M\), met eigenwaarden \(1/\lambda_i\). De kleinste eigenwaarden van \(M\) in modulus worden de grootste van \(M^{-1}\). Je vormt \(M^{-1}\) niet. Je lost in elke stap \(MP=Q\) op, met een factorisatie die je één keer vooraf berekent.</p>
${code(`
function e = deelruimte_iteratie_inv(A, m, it)
    Q = orth(randn(length(A), m));
    [Qf, Rf] = qr(A);                 % een keer, O(n^3)
    for i = 1:it
        P = Rf \\ (Qf' * Q);           % P = A^{-1} Q, O(n^2) per stap
        [Q, ~] = qr(P, 0);
    end
    e = eig(Q' * (A * Q));            % Rayleigh-quotient met A zelf
end
`)}
<h4>2. Lees de eigenwaarden af</h4>
<p>De eigenwaarden reken je uit met \(Q^TAQ\), niet met \(M^{-1}\), dan krijg je meteen de kleinste eigenwaarden van \(M\).</p>
<h4>3. Convergentie</h4>
<p>De kleine singuliere waarden liggen dicht bij elkaar, rond \(10^{-2}\) met spreiding \(10^{-3}\). De verhouding tussen de grootste en de volgende eigenwaarde van \(M^{-1}\) ligt dan dicht bij 1 en je hebt veel iteraties nodig (de oplossing gebruikt er 5000).</p>
<h4>4. Vergelijk met <code>inv(M)</code></h4>
<p>Een expliciete inverse is in het algemeen minder stabiel dan een factorisatie, en de fout in <code>inv(M)</code> gaat in elke stap mee. Hier is \(M\) goed geconditioneerd (\(\kappa\) van orde \(10^2\)). In een eigen controle met een \(200\times200\)-matrix gaven beide versies dan ook dezelfde waarde. Bij een slecht geconditioneerde \(M\) is de factorisatie de veilige keuze.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 · De methode van Arnoldi',
      stem: tex`<p>Laad <code>Bwedge.mat</code>. Gebruik de methode van Arnoldi om eigenwaarden van \(B\) te berekenen.</p>`,
      les: [['h9-krylov', 'Krylov-deelruimtes'], ['h9-ritz', 'Ritz-waarden']],
      delen: [
        {
          q: tex`Plot de eigenwaarden. Naar welke eigenwaarden zal Arnoldi eerst convergeren? Waarom?`,
          a: tex`${code(`
load('Bwedge.mat')
scatter(real(B_eigvals), imag(B_eigvals))
`)}
<p><b>Antwoord.</b> Naar de eigenwaarden aan de buitenkant van het spectrum die goed afgescheiden liggen van de rest.</p>
<p>De Ritz-waarden komen van een veelterm in \(B\) die klein moet zijn op het spectrum. Een eigenwaarde die alleen ligt, kan zo'n veelterm met lage graad al uitzonderen. Bij een dichte wolk lukt dat pas bij hoge graad.</p>`,
        },
        {
          q: tex`Implementeer <code>[Q,H] = arnoldi(A,b,it)</code>.`,
          a: tex`${code(`
function [Q, H] = arnoldi(A, b, it)
    Q = b / norm(b);
    H = zeros(it+1, it);
    for j = 1:it
        v = A * Q(:,j);
        for i = 1:j                       % gewijzigde Gram-Schmidt
            H(i,j) = Q(:,i)' * v;
            v = v - H(i,j) * Q(:,i);
        end
        H(j+1,j) = norm(v);
        Q = [Q, v / H(j+1,j)];
    end
    Q = Q(:, 1:it);
    H = H(1:it, 1:it);
end
`)}
<p>Is \(H(j+1,j)\) nul, dan is de Krylov-deelruimte invariant en zijn de eigenwaarden van \(H\) exact. In die (zeldzame) situatie moet je stoppen in plaats van door nul te delen.</p>`,
        },
        {
          q: tex`Doe 20 iteraties met een willekeurige startvector, bereken de Ritz-waarden met <code>eig(H)</code> en zet ze op de figuur.`,
          a: tex`${code(`
[Q, H] = arnoldi(B, randn(1001,1), 20);
hold on; scatter(real(eig(H)), imag(eig(H)), 'r*')
`)}
<p>De Ritz-waarden liggen op de afgescheiden eigenwaarden aan de rand. In de dichte wolk liggen ze niet op eigenwaarden, eerder verspreid over de wolk.</p>`,
        },
        {
          q: tex`Maak een figuur van de fout op de eerste vier eigenwaarden over 30 iteraties. Wat merk je?`,
          a: tex`${code(`
for it = 1:30
    [~, H] = arnoldi(B, randn(1001,1), it);
    mu = eig(H);
    for i = 1:4
        fout(it,i) = min(abs(mu - B_eigvals(i)));
    end
end
semilogy(1:30, fout)
`)}
<p>De eigenwaarde die het verst van de wolk ligt, convergeert eerst, tot op machineprecisie. Daarna volgen twee andere afgescheiden eigenwaarden, aan ongeveer hetzelfde tempo. Hoe verder een eigenwaarde van de rest ligt, hoe sneller ze convergeert.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 4 · Naar Hessenberg-vorm',
      stem: tex`<p>Implementeer <code>H = hessenberg(A)</code> met Householder-reflecties. Vergelijk met <code>hess</code>. Extra: doe het ook met Givens-rotaties.</p>`,
      les: [['h9-hessenberg', 'Hessenberg-vorm']],
      delen: [
        {
          a: tex`<h4>1. Spiegel links en rechts</h4>
<p>In stap \(j\) maak je de elementen onder de subdiagonaal in kolom \(j\) nul met een spiegeling op rijen \(j+1,\ldots,m\). Om de eigenwaarden te behouden, pas je dezelfde spiegeling ook rechts toe, op kolommen \(j+1,\ldots,m\). Dat laat kolom \(j\) ongemoeid, dus de nullen blijven staan.</p>
${code(`
function H = hessenberg(A)
    H = A;
    m = size(A, 1);
    for j = 1:m-2
        x = H(j+1:m, j);
        v = x + sign(x(1)) * norm(x) * eye(length(x), 1);
        v = v / norm(v);
        H(j+1:m, j:m) = H(j+1:m, j:m) - 2 * v * (v' * H(j+1:m, j:m));   % links
        H(1:m, j+1:m) = H(1:m, j+1:m) - 2 * (H(1:m, j+1:m) * v) * v';   % rechts
        H(j+2:m, j) = 0;
    end
end
`)}
<h4>2. Controleer</h4>
<p>Vergelijk met <code>hess(A)</code>. De tekens van rijen en kolommen kunnen verschillen, want een Householder-vector is maar bepaald op een teken na. De eigenwaarden van \(H\) moeten wel gelijk zijn aan die van \(A\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · Een impliciet verschoven QR-algoritme',
      stem: tex`<p>Vul <code>implicitqr(A)</code> aan, een vereenvoudigde versie met één verschuiving per stap (\(\ell=1\)):</p>
<ol><li>Een \(1\times1\)-matrix: de eigenwaarde is \(a_{11}\). Een \(2\times2\)-matrix: gebruik <code>eig</code>.</li>
<li>Breng \(A\) in Hessenberg-vorm \(H\).</li>
<li>Kies een verschuiving \(\sigma\), bijvoorbeeld het element rechtsonder.</li>
<li>Stel \(Q_1\) op uit de eerste kolom van \(H-\sigma I\) en pas toe: <code>H = Q1'*H*Q1</code>.</li>
<li>Werk de bobbel op positie \((3,1)\) weg met <code>hess</code>.</li>
<li>Is een subdiagonaalelement bijna nul, splits dan \(H\) in twee blokken en pas <code>implicitqr</code> op elk toe. Zo niet, herhaal vanaf stap 3.</li></ol>`,
      les: [['h9-qr-stap', 'Een QR-stap'], ['h9-verschuivingen', 'Verschuivingen'], ['h9-afsplitsen', 'Afsplitsen']],
      delen: [
        {
          a: tex`<h4>1. De code</h4>
<p>De officiële oplossing werkt dit niet uit. Deze versie is getest op de matrix uit <code>implicit_qr_toepassing.m</code> en vindt de eigenwaarden \(1,2,\ldots,10\).</p>
${code(`
function c = implicitqr(A)
    m = size(A, 1);
    if m == 1
        c = A(1,1);                                % stap 1a
    elseif m == 2
        c = eig(A);                                % stap 1b
    else
        H = hess(A);                               % stap 2
        while true
            sigma = H(m,m);                        % stap 3
            x = [H(1,1) - sigma; H(2,1)];          % stap 4: eerste kolom van H - sigma*I
            [G, ~] = planerot(x);                  % givensrotatie met G*x = [norm(x); 0]
            H(1:2, :) = G * H(1:2, :);
            H(:, 1:2) = H(:, 1:2) * G';
            H = hess(H);                           % stap 5
            k = find(abs(diag(H, -1)) < 1e-12 * norm(H, 1), 1);   % stap 6a
            if ~isempty(k)                         % stap 6b
                c = [implicitqr(H(1:k, 1:k)); implicitqr(H(k+1:m, k+1:m))];
                return
            end
        end
    end
end
`)}
<h4>2. Waarom dit werkt</h4>
<p>\(Q_1\) is de eerste stap van een QR-factorisatie van \(H-\sigma I\). Na het herstellen van de Hessenberg-vorm heb je dezelfde matrix als na een volledige verschoven QR-stap (de impliciete-\(Q\)-stelling). Dat is een stap deelruimte-iteratie met \(H-\sigma I\). De eigenwaarde die het dichtst bij \(\sigma\) ligt, wordt de kleinste van \(H-\sigma I\) en schuift naar rechtsonder. Het element \(h_{m,m-1}\) gaat dan snel naar nul.</p>
<h4>3. Beperkingen</h4>
<p>Twee beperkingen. Met één reële verschuiving vind je geen complexe eigenwaarden; daarvoor heb je dubbele verschuivingen nodig (\(\ell=2\)). En als \(\sigma\) toevallig precies een eigenwaarde is, kan de iteratie stilvallen; een uitzonderlijke verschuiving lost dat op.</p>
<h4>4. De extra's</h4>
<p>Voor de extra's: een \(2\times2\)-blok los je op met de karakteristieke veelterm \(\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0\). In stap 5 maak je de bobbel weg met Givens-rotaties die hem langs de subdiagonaal naar beneden duwen, wat \(O(m)\) per rotatie kost in plaats van \(O(m^3)\) voor <code>hess</code>.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 6 · De stelling van Gerschgorin',
      stem: tex`<p>Zij \(A\) een \(m\times m\)-matrix en \(D_i\) de gesloten schijf met middelpunt \(a_{ii}\) en straal \(r_i=\sum_{j\neq i}|a_{ij}|\). Dan liggen alle eigenwaarden in \(\bigcup_iD_i\). Vormen \(k\) schijven samen een gebied dat disjunct is van de andere, dan liggen er precies \(k\) eigenwaarden in.</p>`,
      les: [['hA-eigen', 'Eigenwaarden']],
      delen: [
        {
          q: tex`Bewijs het eerste deel. Tip: neem een eigenvector \(x\) genormaliseerd in de \(\infty\)-norm.`,
          a: tex`<h4>1. Kies de grootste component</h4>
<p>Neem \(Ax=\lambda x\) met \(\|x\|_\infty=1\). Kies \(i\) zodat \(|x_i|=1\). Rij \(i\) van \(Ax=\lambda x\) zegt</p>
$$\sum_ja_{ij}x_j=\lambda x_i\quad\Longrightarrow\quad(\lambda-a_{ii})x_i=\sum_{j\neq i}a_{ij}x_j.$$
<h4>2. Neem de modulus</h4>
<p>Neem de modulus, met \(|x_i|=1\) en \(|x_j|\le1\):</p>
$$|\lambda-a_{ii}|\le\sum_{j\neq i}|a_{ij}||x_j|\le\sum_{j\neq i}|a_{ij}|=r_i.$$
<p><b>Besluit.</b> Dus \(\lambda\in D_i\).</p>`,
        },
        {
          q: tex`Wat zegt de stelling over de eigenwaarden van \(A=\begin{bmatrix}-3&0.5&0.1\\0.2&-4&0\\1&1&1\end{bmatrix}\)?`,
          a: () => tex`<h4>1. De schijven van \(A\)</h4>
<p>De schijven zijn \(D_1(-3,\ 0.6)\), \(D_2(-4,\ 0.2)\) en \(D_3(1,\ 2)\). Ze zijn disjunct, dus elke schijf bevat precies één eigenwaarde.</p>
<p>\(A\) is reëel, dus complexe eigenwaarden komen in paren \(\lambda,\bar\lambda\). Lag er een complexe \(\lambda\) in een schijf, dan lag \(\bar\lambda\) er ook in, want de schijf ligt symmetrisch rond de reële as. Dat zijn twee eigenwaarden in een schijf met maar één. Alle eigenwaarden zijn dus reëel:</p>
<ul><li>één in \([-3.6,\ -2.4]\),</li><li>één in \([-4.2,\ -3.8]\),</li><li>één in \([-1,\ 3]\).</li></ul>
<h4>2. Scherper met \(A^T\)</h4>
<p>\(A^T\) heeft dezelfde eigenwaarden. Haar schijven gebruiken de kolomsommen. Voor de derde kolom is dat \(D(1,\ 0.1)\), en die is ook disjunct van de andere twee (\(D(-3,\ 1.2)\) en \(D(-4,\ 1.5)\)). De derde eigenwaarde ligt dus in \([0.9,\ 1.1]\). MATLAB geeft \(-4.090\), \(-2.936\) en \(1.026\).</p>
${oz6Gersch()}`,
        },
        {
          q: tex`Een matrix is strikt diagonaaldominant als \(|a_{ii}|\gt\sum_{j\neq i}|a_{ij}|\) voor alle \(i\). Toon aan dat zo'n matrix niet singulier is.`,
          a: tex`<p>Voor elke schijf geldt \(r_i\lt|a_{ii}|\), dus de afstand van het middelpunt \(a_{ii}\) tot 0 is groter dan de straal. Geen enkele schijf bevat 0. Volgens Gerschgorin is dan geen enkele eigenwaarde nul, en een matrix zonder eigenwaarde 0 is niet singulier.</p>`,
        },
      ],
    },
  ],
});
