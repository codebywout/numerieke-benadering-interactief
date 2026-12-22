/* =====================================================================
   Oefenzitting 8 · Optimalisatie-algoritmes (hoofdstuk 11)
   Er is geen officiële oplossing: deze uitwerking is zelf gemaakt en
   nagerekend in MATLAB.
   ===================================================================== */

/* steilste helling en toegevoegde gradiënten op een 50x50-matrix met eigenwaarden in (1;1,5) en (399;400) */
function oz8SdCg() {
  const n = 50, rn = randn(5), ur = rand01(8);
  const lam = Array.from({ length: n }, (_, i) => i < 25 ? 1 + 0.5 * ur() : 399 + ur());
  const { Q: V } = LA.qr(Array.from({ length: n }, () => Array.from({ length: n }, rn)));
  const A = V.map(ri => V.map(rj => ri.reduce((s, v, k) => s + v * lam[k] * rj[k], 0)));
  const xo = Array.from({ length: n }, rn), b = LA.matvec(A, xo), nb = Math.hypot(...b);
  const sd = [], cg = [];
  let x = new Array(n).fill(0), r = b.slice();
  for (let k = 0; k <= 900; k++) {
    sd.push([k, Math.hypot(...r) / nb]); if (sd[k][1] < 1e-10) break;
    const Ar = LA.matvec(A, r), al = LA.dot(r, r) / LA.dot(r, Ar);
    x = x.map((v, i) => v + al * r[i]); r = r.map((v, i) => v - al * Ar[i]);
  }
  x = new Array(n).fill(0); r = b.slice(); let p = r.slice(), rr = LA.dot(r, r);
  for (let k = 0; k <= 60; k++) {
    cg.push([k, Math.sqrt(rr) / nb]); if (cg[k][1] < 1e-10) break;
    const Ap = LA.matvec(A, p), al = rr / LA.dot(p, Ap);
    x = x.map((v, i) => v + al * p[i]); r = r.map((v, i) => v - al * Ap[i]);
    const rn2 = LA.dot(r, r); p = r.map((v, i) => v + rn2 / rr * p[i]); rr = rn2;
  }
  return fig(ui.plot({
    x: [0, Math.ceil(sd.length / 100) * 100], y: [1e-11, 10], ylog: true, width: 560, height: 240, yticks: [-10, -8, -6, -4, -2, 0],
    xlabel: 'iteratie k', ylabel: '‖r⁽ᵏ⁾‖ / ‖b‖', aria: 'relatief residu van steilste helling en toegevoegde gradiënten',
    series: [
      { pts: sd.filter(([k]) => k % 2 === 0), color: 'var(--warm)', width: 2, label: `steilste helling (${sd.length - 1} stappen)` },
      { pts: cg, color: 'var(--accent)', width: 2, marker: true, r: 2.5, label: `toegevoegde gradiënten (${cg.length - 1} stappen)` },
    ],
  }), tex`De derde matrix, met \(\kappa\approx380\). De steilste helling wint per stap maar weinig (enkel de even stappen staan getekend, want het residu zigzagt van stap tot stap). Toegevoegde gradiënten is klaar in ongeveer twintig stappen, omdat de eigenwaarden in twee smalle groepen liggen.`);
}

ozLes({
  id: 'hO-oz8',
  title: 'Oefenzitting 8 · Steilste helling en toegevoegde gradiënten',
  lead: 'De steilste helling met Armijo-backtracking op de functie van Rosenbrock, de steilste helling en toegevoegde gradiënten voor lineaire stelsels, en de SIAM-uitdaging van Trefethen.',
  intro: tex`<p>Bij deze oefenzitting is er geen officiële oplossing. Deze uitwerking is zelf gemaakt en de getallen zijn nagerekend in MATLAB. Bij opgaves met willekeurige matrices kunnen je aantallen iteraties wat verschillen.</p>`,
  vragen: [
    {
      titel: 'Opgave 1 · Steilste helling met backtracking',
      stem: tex`<p>De functie van Rosenbrock is \(f(x,y)=(1-x)^2+100(y-x^2)^2\), met globaal minimum \(f=0\) in \((1,1)\).</p>`,
      les: [['h11-steilste', 'Steilste helling'], ['h11-basis', 'Optimalisatie']],
      delen: [
        {
          q: tex`Bereken de gradiënt.`,
          a: tex`$$\nabla f(x,y)=\begin{bmatrix}-2(1-x)-400x(y-x^2)\\200(y-x^2)\end{bmatrix}.$$
<p>In \((1,1)\) zijn beide componenten nul, zoals het moet.</p>`,
        },
        {
          q: tex`Implementeer <code>[x,res,x_it,f_it] = steilstehelling_NL_backtracking(f,grad,max_it,tol,x)</code> met \(\gamma=\tfrac12\) en \(q=0.9\). Start in \((2,2)\). Wordt het minimum bereikt, en na hoeveel iteraties?`,
          a: tex`<h4>1. Het algoritme</h4>
<p>De zoekrichting is \(p=-\nabla f(x)\). Backtracking start met \(\alpha=1\) en vermenigvuldigt met \(q\) tot de Armijo-voorwaarde geldt:</p>
$$f(x+\alpha p)\le f(x)+\gamma\,\alpha\,\nabla f(x)^Tp.$$
${code(`
function [x, res, x_it, f_it] = steilstehelling_NL_backtracking(f, grad, max_it, tol, x)
    gamma = 1/2;  q = 0.9;
    x_it = x;  f_it = f(x);  res = norm(grad(x));
    for k = 1:max_it
        g = grad(x);
        p = -g;
        alpha = 1;
        while f(x + alpha*p) > f(x) + gamma*alpha*(g'*p)     % Armijo
            alpha = q * alpha;
        end
        x = x + alpha*p;
        x_it = [x_it, x];  f_it = [f_it, f(x)];  res = [res, norm(grad(x))];
        if res(end) < tol
            break
        end
    end
end
`)}
${code(`
f    = @(z) (1 - z(1))^2 + 100*(z(2) - z(1)^2)^2;
grad = @(z) [-2*(1 - z(1)) - 400*z(1)*(z(2) - z(1)^2); 200*(z(2) - z(1)^2)];
[x, res, x_it, f_it] = steilstehelling_NL_backtracking(f, grad, 1e5, 1e-6, [2; 2]);
`)}
<h4>2. Resultaat</h4>
<p>Het minimum wordt bereikt, maar traag. Met als stopcriterium \(\|\nabla f\|\lt10^{-3}\) zijn er 975 iteraties nodig, met \(10^{-6}\) zijn het er 2389. Dan is \(x=(1.0000011,\ 1.0000022)\).</p>
<h4>3. Waarom zo traag?</h4>
<p>De eerste stappen zijn groot: van \((2,2)\) naar \((1.568,\ 2.108)\) en \((1.467,\ 2.140)\). Daarna kom je in de smalle, gebogen vallei rond de parabool \(y=x^2\). De gradiënt staat daar bijna loodrecht op de vallei, dus de methode zigzagt heen en weer en schuift maar langzaam op naar \((1,1)\). Het script <code>maak_figuren_backtracking.m</code> toont dat op de niveaukrommen.</p>`,
        },
        {
          q: tex`Extra: doe hetzelfde voor \(f(x)=g^Tx+\tfrac12x^TBx\) met \(g=(1,2)^T\) en \(B=\begin{bmatrix}0.2&0.05\\0.01&5\end{bmatrix}\).`,
          a: tex`<h4>1. De gradiënt</h4>
<p>\(B\) is niet symmetrisch. Alleen het symmetrische deel telt, want \(x^TBx=x^T\tfrac12(B+B^T)x\). De gradiënt is dus</p>
$$\nabla f(x)=g+\tfrac12(B+B^T)\,x.$$
${code(`
g = [1; 2];  B = [0.2 0.05; 0.01 5];
f    = @(x) g'*x + 0.5*x'*B*x;
grad = @(x) g + (B + B')/2 * x;
[x, res] = steilstehelling_NL_backtracking(f, grad, 1e5, 1e-6, [2; 2]);
`)}
<p><b>Besluit.</b> Het minimum is \(x^*=-\bigl(\tfrac12(B+B^T)\bigr)^{-1}g\approx(-4.944,\ -0.370)\). Met \(\|\nabla f\|\lt10^{-6}\) zijn er 131 iteraties nodig. De eigenwaarden van het symmetrische deel zijn ongeveer 0.2 en 5, dus de niveaukrommen zijn langgerekte ellipsen (\(\kappa\approx25\)) en de methode zigzagt ook hier.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 2 · Steilste helling voor \\(Ax=b\\), op papier',
      stem: tex`<p>Zij \(A\) symmetrisch positief definiet en \(f(x)=\tfrac12x^TAx-b^Tx\). Het minimum van \(f\) is de oplossing van \(Ax=b\).</p>`,
      les: [['h11-steilste', 'Steilste helling']],
      delen: [
        {
          q: tex`Toon aan dat \(\nabla f(x)=-r\), met \(r=b-Ax\).`,
          a: tex`<p>Schrijf uit: \(f(x)=\tfrac12\sum_{i,j}a_{ij}x_ix_j-\sum_ib_ix_i\). Afleiden naar \(x_k\) geeft</p>
$$\frac{\partial f}{\partial x_k}=\tfrac12\sum_ja_{kj}x_j+\tfrac12\sum_ia_{ik}x_i-b_k=(Ax)_k-b_k,$$
<p>omdat \(A\) symmetrisch is. Dus \(\nabla f(x)=Ax-b=-r\). De richting van de steilste daling is \(-\nabla f=r\), het residu.</p>`,
        },
        {
          q: tex`Bepaal de staplengte \(\alpha^{(k)}\) bij exacte lijnzoek.`,
          a: tex`<p>Minimaliseer \(\phi(\alpha)=f(x+\alpha r)\). Met \(\nabla f(x+\alpha r)=-r+\alpha Ar\):</p>
$$\phi'(\alpha)=r^T\nabla f(x+\alpha r)=-r^Tr+\alpha\,r^TAr=0\quad\Longrightarrow\quad\alpha^{(k)}=\frac{r^{(k)T}r^{(k)}}{r^{(k)T}Ar^{(k)}}.$$
<p>\(\phi''=r^TAr\gt0\), dus dat is een minimum.</p>`,
        },
        {
          q: tex`Toon aan dat de methode met deze \(\alpha^{(k)}\) convergeert naar het minimum.`,
          a: tex`<h4>1. Schrijf de fout in de \(A\)-norm</h4>
<p>Zij \(x^*\) de oplossing en \(e=x-x^*\) de fout. Omdat \(r=b-Ax=-Ae\), is</p>
$$f(x)-f(x^*)=\tfrac12e^TAe=\tfrac12\|e\|_A^2.$$
<h4>2. Neem één stap</h4>
<p>Vul de optimale \(\alpha\) in \(f(x+\alpha r)\) in:</p>
$$f(x^{(k+1)})=f(x^{(k)})-\frac12\frac{(r^Tr)^2}{r^TAr}.$$
<p>Trek \(f(x^*)\) af en gebruik \(\|e\|_A^2=e^TAe=r^TA^{-1}r\):</p>
$$\|e^{(k+1)}\|_A^2=\|e^{(k)}\|_A^2\Bigl(1-\frac{(r^Tr)^2}{(r^TAr)(r^TA^{-1}r)}\Bigr).$$
<h4>3. Begrens de breuk</h4>
<p>Voor elke \(r\neq0\) is \(r^TAr\le\lambda_{\max}r^Tr\) en \(r^TA^{-1}r\le r^Tr/\lambda_{\min}\). De breuk is dus minstens \(\lambda_{\min}/\lambda_{\max}=1/\kappa\), en</p>
$$\|e^{(k+1)}\|_A^2\le\Bigl(1-\frac1\kappa\Bigr)\|e^{(k)}\|_A^2.$$
<p><b>Besluit.</b> De fout in de \(A\)-norm daalt elke stap met een vaste factor kleiner dan 1, dus \(x^{(k)}\to x^*\). Met de ongelijkheid van Kantorovich krijg je de scherpere factor uit de cursus, \(\|e^{(k+1)}\|_A\le\frac{\kappa-1}{\kappa+1}\|e^{(k)}\|_A\).</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 3 en 4 · Steilste helling tegenover toegevoegde gradiënten',
      stem: tex`<p>Implementeer <code>[x,res,x_it] = steilstehelling(A,b,x0,max_it,tol)</code> en <code>[x,rvec,x_it] = toegevoegde_gradienten(A,b,max_it,tol)</code>. Test ze op drie symmetrisch positief definiete \(50\times50\)-matrices (<code>kies_matrix.m</code>): eigenwaarden in \((9,11)\); 25 in \((3,4)\) en 25 in \((7,8)\); 25 in \((1,1.5)\) en 25 in \((399,400)\). Plot het residu, \(\|x^{(k)}-x\|\) en \(\|x^{(k)}-x\|_A\). Welke methode werkt het best?</p>`,
      les: [['h11-steilste', 'Steilste helling'], ['h11-cg', 'Toegevoegde gradiënten'], ['h11-cg-convergentie', 'Convergentie van CG']],
      delen: [
        {
          q: tex`Implementeer beide methodes.`,
          a: tex`<p>Bij de steilste helling update je het residu met \(r\leftarrow r-\alpha Ar\), zo heb je maar één matrix-vectorproduct per stap nodig.</p>
${code(`
function [x, res, x_it] = steilstehelling(A, b, x, max_it, tol)
    r = b - A*x;  res = norm(r);  x_it = x;
    for k = 1:max_it
        Ar = A*r;
        alpha = (r'*r) / (r'*Ar);
        x = x + alpha*r;
        r = r - alpha*Ar;
        res = [res, norm(r)];  x_it = [x_it, x];
        if res(end) < tol, break; end
    end
end

function [x, rvec, x_it] = toegevoegde_gradienten(A, b, max_it, tol)
    x = zeros(size(b));  r = b;  p = r;  rr = r'*r;
    rvec = sqrt(rr);  x_it = x;
    for k = 1:max_it
        Ap = A*p;
        alpha = rr / (p'*Ap);
        x = x + alpha*p;
        r = r - alpha*Ap;
        rr_nieuw = r'*r;
        rvec = [rvec, sqrt(rr_nieuw)];  x_it = [x_it, x];
        if sqrt(rr_nieuw) < tol, break; end
        p = r + (rr_nieuw/rr) * p;        % nieuwe richting, A-orthogonaal op de vorige
        rr = rr_nieuw;
    end
end
`)}`,
        },
        {
          q: tex`Voer de experimenten uit en vergelijk.`,
          a: () => tex`${code(`
[A, b, n, x_opt] = kies_matrix(3);
[x1, r1, X1] = steilstehelling(A, b, zeros(n,1), 5000, 1e-10);
[x2, r2, X2] = toegevoegde_gradienten(A, b, 5000, 1e-10);
fout_A = sqrt(sum((X1 - x_opt) .* (A*(X1 - x_opt))));      % ||x_k - x||_A per kolom
semilogy(0:length(r1)-1, r1, 0:length(r2)-1, r2)
`)}
<h4>1. Tel de iteraties</h4>
<p>Aantal iteraties tot \(\|r\|\lt10^{-10}\), in één run:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>matrix</th><th>\(\kappa\)</th><th>\(\frac{\kappa-1}{\kappa+1}\)</th><th>steilste helling</th><th>toegevoegde gradiënten</th></tr></thead><tbody>
<tr><td>1: eigenwaarden in \((9,11)\)</td><td>1.22</td><td>0.10</td><td>12</td><td>10</td></tr>
<tr><td>2: in \((3,4)\) en \((7,8)\)</td><td>2.63</td><td>0.45</td><td>27</td><td>16</td></tr>
<tr><td>3: in \((1,1.5)\) en \((399,400)\)</td><td>377</td><td>0.995</td><td>813</td><td>22</td></tr></tbody></table></div>
${oz8SdCg()}
<h4>2. Steilste helling</h4>
<p>Voor de steilste helling zegt de theorie dat de fout in de \(A\)-norm per stap minstens met \(\frac{\kappa-1}{\kappa+1}\) daalt. Bij matrix 1 en 2 klopt het aantal stappen goed met die factor. Bij matrix 3 is de factor 0.995, en dan voorspelt de grens duizenden stappen. In de praktijk waren het er 813: de grens is een slechtst mogelijk geval. Het blijven er wel veel meer dan bij toegevoegde gradiënten.</p>
<h4>3. Toegevoegde gradiënten</h4>
<p>Toegevoegde gradiënten is voor alle drie beter, en bij matrix 3 veel beter. Het zoekt in elke stap de beste benadering in een Krylov-ruimte. Die is zo goed als de beste veelterm \(p\) met \(p(0)=1\) die klein is op alle eigenwaarden. Liggen de eigenwaarden in twee smalle groepen, dan volstaat een veelterm met een paar nulpunten in elke groep, ongeacht hoe ver de groepen uit elkaar liggen. Het conditiegetal alleen vertelt dus niet alles: ook de ligging van de eigenwaarden telt.</p>`,
        },
      ],
    },
    {
      titel: 'Opgave 5 · De SIAM-uitdaging van 100 dollar en 100 cijfers',
      stem: tex`<p>Uit de uitdaging van Nick Trefethen: “Let \(A\) be the \(20000\times20000\) matrix whose entries are zero everywhere except for the primes \(2,3,5,\ldots,224737\) along the main diagonal and the number 1 in all the positions \(a_{ij}\) with \(|i-j|=1,2,4,8,\ldots,16384\). What is the \((1,1)\) entry of \(A^{-1}\)?” Gebruik toegevoegde gradiënten. <code>siam_challenge.m</code> stelt \(A\) op als ijle matrix.</p>`,
      les: [['h11-cg', 'Toegevoegde gradiënten'], ['h11-cg-convergentie', 'Convergentie van CG']],
      delen: [
        {
          q: tex`Hoe los je dit op?`,
          a: tex`<h4>1. Los één stelsel op</h4>
<p>Je hebt alleen \((A^{-1})_{11}=e_1^TA^{-1}e_1\) nodig. Los dus \(Ax=e_1\) op en neem \(x_1\). \(A^{-1}\) zelf berekenen zou onhaalbaar zijn: dat is een volle matrix met \(4\cdot10^8\) elementen.</p>
<h4>2. Waarom toegevoegde gradiënten mag</h4>
<p>\(A\) is symmetrisch, want als \(|i-j|=2^k\) dan ook \(|j-i|\). Ze is ook positief definiet, met kleinste eigenwaarde ongeveer 1.12. Toegevoegde gradiënten mag dus. \(A\) heeft ongeveer \(5.5\cdot10^5\) niet-nullen, dus een matrix-vectorproduct is goedkoop.</p>
${code(`
b = zeros(n, 1);  b(1) = 1;
[x, rvec] = toegevoegde_gradienten(A, b, 5000, 1e-15);
fprintf('%.16f\\n', x(1))       % 0.7250783462684...
`)}
<p><b>Besluit.</b> Het antwoord is \((A^{-1})_{11}=0.725078346268401\ldots\)</p>`,
        },
        {
          q: tex`Hoeveel iteraties heb je nodig voor een residu van \(10^{-15}\)?`,
          a: tex`<p>Ongeveer 2000. Met de functie hierboven waren het er 2139. MATLAB's <code>pcg</code> stopt na 1782 iteraties met de melding dat het stagneert: \(10^{-15}\) ligt al heel dicht bij de machineprecisie.</p>
<p>De eigenwaarden van \(A\) gaan van ongeveer 1 tot ongeveer \(2.2\cdot10^5\), dus \(\kappa\approx2\cdot10^5\). Ze liggen verspreid, net als de priemgetallen op de diagonaal. Dat verklaart het grote aantal iteraties.</p>`,
        },
        {
          q: tex`Gebruik een diagonaalmatrix als preconditioner. Hoeveel iteraties heb je nu nodig? Hoe komt dat?`,
          a: tex`<h4>1. Schaal symmetrisch</h4>
<p>Neem \(D=\operatorname{diag}(A)\). Om de symmetrie te behouden schaal je links en rechts met \(D^{-1/2}\): los \(\hat A y=D^{-1/2}b\) op met \(\hat A=D^{-1/2}AD^{-1/2}\), en dan is \(x=D^{-1/2}y\).</p>
${code(`
d  = full(diag(A));
s  = 1 ./ sqrt(d);
Ah = spdiags(s, 0, n, n) * A * spdiags(s, 0, n, n);   % D^(-1/2) A D^(-1/2)
[y, rvec2] = toegevoegde_gradienten(Ah, s .* b, 5000, 1e-15);
x1 = s(1) * y(1)                                      % 0.7250783462684...
`)}
<h4>2. Resultaat</h4>
<p>Nu volstaan 16 iteraties. Met <code>pcg(A, b, 1e-15, 5000, spdiags(d,0,n,n))</code> zijn het er 17.</p>
<h4>3. Waarom</h4>
<p>\(\hat A\) heeft enen op de diagonaal. Elke rij van \(A\) heeft hoogstens 29 enen naast de diagonaal, en die worden gedeeld door \(\sqrt{p_ip_j}\). Voor bijna alle rijen is dat heel klein, omdat de priemgetallen snel groot worden. \(\hat A\) is dus een kleine verstoring van \(I\). De eigenwaarden liggen dicht bij 1 en \(\kappa(\hat A)\) is klein. Daarom convergeert toegevoegde gradiënten zo snel.</p>`,
        },
      ],
    },
  ],
});
