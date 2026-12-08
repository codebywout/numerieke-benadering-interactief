/* =====================================================================
   Hoofdstuk 9 · stap 9: Afbreken van de iteratie (§9.1.3.3)
   ===================================================================== */

lessons.push({
  id: "h9-afbreken",
  title: "Afbreken van de iteratie",
  lead: "Wat als \\(h_{k+1,k}=0\\) en Arnoldi niet verder kan? Dan is de Krylov-ruimte invariant, en zijn de Ritz-waarden exacte eigenwaarden.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Soms is de nieuwe vector bij Arnoldi nul, en kan het algoritme niet verder. Dat is goed nieuws. Het betekent dat \(A\) de Krylov-ruimte in zichzelf afbeeldt. Dan zijn de Ritz-waarden exacte eigenwaarden van \(A\).</p>
<h2>Prematuur afbreken</h2>
<p>Stel dat bij Algoritme 6 blijkt dat</p>
$$h_{21}\neq0,\quad h_{32}\neq0,\quad\dots,\quad h_{k,k-1}\neq0,\quad h_{k+1,k}=0,$$
<p>met \(k\lt m\). Dan kan je in regel 9 niet delen, en kan de iteratie niet verder. Dat heet <b>prematuur afbreken</b> van de Arnoldi-iteratie. De laatste term van (9.8) valt weg, zodat \(AQ_k=Q_kH_k\). Voluit is dat</p>
$$\begin{aligned}Aq_1&=h_{11}q_1+h_{21}q_2,\\&\ \ \vdots\\Aq_{k-1}&=h_{1,k-1}q_1+h_{2,k-1}q_2+\dots+h_{k,k-1}q_k,\\Aq_k&=h_{1k}q_1+h_{2k}q_2+\dots+h_{kk}q_k .\end{aligned}$$
<p>Elke \(Aq_j\) ligt dus opnieuw in \(\langle q_1,\dots,q_k\rangle\). De ruimte \(\mathcal K_k(A,b)\) is daarom een \(A\)-invariante deelruimte van \(\mathbb C^m\). Een deelruimte \(\mathcal D\) heet <b>\(A\)-invariant</b> als \(A\mathcal D\subseteq\mathcal D\).</p>
<h2>Wat je dan weet</h2>
<p>Men kan aantonen dat elke \(A\)-invariante deelruimte opgespannen wordt door eigenvectoren en eventueel hoofdvectoren van \(A\). We veronderstellen dat \(A\) diagonaliseerbaar is. Prematuur afbreken betekent dan dat</p>
$$\mathcal K_k(A,b)=\langle v_1,\dots,v_k\rangle , \tag{9.9}$$
<p>met \(v_1,\dots,v_k\) eigenvectoren van \(A\). Je kan nagaan dat de bijhorende eigenwaarden samenvallen met de Ritz-waarden. Afbreken is dus goed nieuws, want de Ritz-waarden zijn op dat moment exact.</p>
<p>Uit (9.9), en omdat \(q_1\) een veelvoud is van \(b\), volgt</p>
$$b=\sum_{i=1}^kd_iv_i,\qquad d_i\in\mathbb C .$$
<p>Prematuur afbreken kan dus enkel als de startvector \(b\) maar componenten heeft volgens een beperkt aantal eigenvectoren van \(A\). Bij een willekeurig gekozen startvector is de kans daarop nul.</p>
<h2>Een voorbeeld</h2>
<p>Neem opnieuw \(A=\operatorname{diag}(1,2,3,4)\), maar nu met \(b=[1\ 1\ 0\ 0]^T\). De laatste twee elementen van \(b\) zijn nul.</p>
<p><b>Wat verwacht je?</b> Een diagonaalmatrix vermenigvuldigt elk element apart. Een nul blijft dus nul. Ook \(Ab=[1\ 2\ 0\ 0]^T\), \(A^2b=[1\ 4\ 0\ 0]^T\) enzovoort hebben nullen op plaats 3 en 4. Alle Krylov-vectoren liggen dus in het vlak van \(e_1\) en \(e_2\). Dat vlak heeft dimensie 2, dus Arnoldi vindt er hoogstens twee basisvectoren. Een derde basisvector berekenen moet dus mislukken.</p>
<p><b>Start.</b> Normaliseer \(b\).</p>
$$q_1=\tfrac1{\sqrt2}[1\ \ 1\ \ 0\ \ 0]^T$$
<p><b>Stap 1.</b> Vermenigvuldig met \(A\) en trek de component volgens \(q_1\) af.</p>
$$Aq_1=\tfrac1{\sqrt2}[1\ \ 2\ \ 0\ \ 0]^T,\qquad h_{11}=q_1^TAq_1=\tfrac12(1+2)=1.5$$
$$Aq_1-1.5\,q_1=\tfrac1{\sqrt2}[-0.5\ \ 0.5\ \ 0\ \ 0]^T$$
<p>Die vector heeft lengte \(h_{21}=0.5\). Normaliseren geeft de tweede basisvector.</p>
$$q_2=\tfrac1{\sqrt2}[-1\ \ 1\ \ 0\ \ 0]^T$$
<p><b>Stap 2.</b> Vermenigvuldig \(q_2\) met \(A\) en trek de componenten volgens \(q_1\) en \(q_2\) af.</p>
$$Aq_2=\tfrac1{\sqrt2}[-1\ \ 2\ \ 0\ \ 0]^T,\qquad h_{12}=0.5,\qquad h_{22}=1.5$$
$$\begin{aligned}Aq_2-0.5\,q_1-1.5\,q_2&=\tfrac1{\sqrt2}\big[-1-0.5+1.5\ \ \ \ 2-0.5-1.5\ \ \ \ 0\ \ \ \ 0\big]^T\\&=0\end{aligned}$$
<p>Er blijft niets over, dus \(h_{32}=0\). Je kunt niet door nul delen, en de iteratie breekt af. Dat is precies wat we verwachtten. \(Aq_2\) ligt al in het vlak van \(q_1\) en \(q_2\), en dat is het vlak van \(e_1\) en \(e_2\).</p>
<p><b>Resultaat.</b> De Ritz-waarden zijn de eigenwaarden van</p>
$$H_2=\begin{bmatrix}1.5&0.5\\0.5&1.5\end{bmatrix},\qquad\theta=1.5\pm0.5=1\ \text{ en }\ 2 .$$
<p>Dat zijn exact de eigenwaarden \(1\) en \(2\) van \(A\), en geen benaderingen. Het residu van een Ritz-paar heeft immers een stuk \(h_{32}\,y_2\,q_3\) uit de Krylov-ruimte, en dat is nu nul. De ruimte \(\mathcal K_2=\langle e_1,e_2\rangle\) is \(A\)-invariant, want \(A\) stuurt ze naar zichzelf.</p>
<p>De eigenwaarden \(3\) en \(4\) vindt Arnoldi met deze startvector nooit. Hun eigenvectoren \(e_3\) en \(e_4\) komen in \(b\) niet voor, en dus ook in geen enkele Krylov-vector. In de les over Arnoldi zie je hetzelfde in drie dimensies, met de laatste speler, voor \(A=\operatorname{diag}(1,2,3)\) en \(b=[1\ 1\ 0]^T\).</p></div>`,
    );
    ui.quiz(root, {
      q: "Arnoldi breekt af na 3 stappen bij een \\(1000\\times1000\\) matrix. Wat weet je dan?",
      opts: [
        "Het algoritme is mislukt en je moet herstarten met een andere \\(b\\)",
        "De 3 Ritz-waarden zijn exacte eigenwaarden van \\(A\\), en \\(b\\) ligt in de ruimte van 3 eigenvectoren",
        "De matrix heeft maar 3 verschillende eigenwaarden",
      ],
      correct: 1,
      why: "\\(\\mathcal K_3\\) is dan \\(A\\)-invariant en wordt opgespannen door 3 eigenvectoren, zoals in (9.9).",
    });
  },
});
