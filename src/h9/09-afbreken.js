/* =====================================================================
   Hoofdstuk 9 · stap 9: Afbreken van de iteratie (§9.1.3.3)
   ===================================================================== */

/* links blijft er een rest over na aftrekken, rechts ligt Aq_k al in de Krylov-ruimte */
function afbreekFiguur() {
  let h = "";
  [["rest ≠ 0: ga verder", true], ["rest = 0: stop", false]].forEach(([titel, rest], p) => {
    const x = p * 240, O = [x + 50, 128], V = [x + 160, 128], D = [x + 160, rest ? 48 : 128];
    const pijl = (a, b, kl) => {
      const t = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (u) => (b[0] - 11 * Math.cos(t + u)).toFixed(1) + "," + (b[1] - 11 * Math.sin(t + u)).toFixed(1);
      return cvLijn(a[0], a[1], b[0] - 7 * Math.cos(t), b[1] - 7 * Math.sin(t), "stroke:" + kl + ";stroke-width:2.6") + '<polygon points="' + b[0] + "," + b[1] + " " + q(0.45) + " " + q(-0.45) + '" style="fill:' + kl + '"/>';
    };
    h += '<polygon points="' + [[14, 152], [186, 152], [222, 104], [50, 104]].map(([a, b]) => x + a + "," + b).join(" ") + '" style="fill:var(--accent);fill-opacity:0.12;stroke:var(--accent)"/>';
    if (rest) h += cvLijn(O[0], O[1], V[0], V[1], "stroke:var(--accent);stroke-dasharray:5 4") + pijl(V, D, "var(--hot)") + cvTekst(x + 170, 80, "rest v", "var(--hot)", "start");
    h += pijl(O, D, "var(--warm)") + (rest ? cvTekst(x + 92, 78, "Aqₖ", "var(--warm)") : cvTekst(x + 105, 120, "Aqₖ", "var(--warm)"));
    h += cvTekst(x + 118, 20, titel, "var(--muted)") + cvTekst(x + 100, 172, "⟨q₁, …, qₖ⟩", "var(--accent)");
  });
  return cvSvg(182, "links steekt A maal q k uit de Krylov-ruimte en is er een nieuwe richting, rechts ligt hij er al in", h);
}

lessons.push({
  id: "h9-afbreken",
  title: "Afbreken van de iteratie",
  lead: "Wat als \\(h_{k+1,k}=0\\) en Arnoldi niet verder kan? Dan is de Krylov-ruimte invariant, en zijn de Ritz-waarden exacte eigenwaarden.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Prematuur afbreken</h2>
<p>In stap \(k\) zoekt Algoritme 6 een nieuwe basisvector \(q_{k+1}\). Dat gaat zo.</p>
<ol>
<li>Bereken \(Aq_k\).</li>
<li>Trek alles af wat al in de richtingen \(q_1,\dots,q_k\) ligt. Wat overblijft, noemen we de rest \(v\).</li>
<li>Regel 8: \(h_{k+1,k}=\|v\|_2\), de <b>lengte van de rest</b>.</li>
<li>Regel 9: \(q_{k+1}=v/h_{k+1,k}\), zodat de nieuwe vector lengte 1 heeft.</li>
</ol>
<p>Is \(h_{k+1,k}=0\), dan is er geen rest: \(Aq_k\) lag al volledig in de ruimte die je had. Er is geen nieuwe richting, en in regel 9 zou je door nul delen.</p>
${afbreekFiguur()}
<p>Gebeurt dat voor het eerst in een stap \(k\lt m\), dan stopt de iteratie vroeger dan de \(m\) stappen die normaal mogelijk zijn. Dat heet <b>prematuur afbreken</b>. In symbolen:</p>
$$h_{21}\neq0,\quad h_{32}\neq0,\quad\dots,\quad h_{k,k-1}\neq0,\quad h_{k+1,k}=0 .$$
<p>Het klinkt als een mislukking, maar het is goed nieuws: je Ritz-waarden zijn dan exact. Hieronder zie je waarom.</p>
<h2>De Krylov-ruimte is invariant</h2>
<p>De laatste term van (9.8) valt weg.</p>
$$AQ_k=Q_kH_k$$
<p>Elke \(Aq_j\) is dus een combinatie van \(q_1,\dots,q_k\). Met andere woorden, \(\mathcal K_k(A,b)\) is een <b>\(A\)-invariante</b> deelruimte. Zo heet een deelruimte \(\mathcal D\) met \(A\mathcal D\subseteq\mathcal D\).</p>
<h2>Wat je dan weet</h2>
<p>Men kan aantonen dat elke \(A\)-invariante deelruimte opgespannen wordt door eigenvectoren en eventueel hoofdvectoren van \(A\). We veronderstellen dat \(A\) diagonaliseerbaar is, dus</p>
$$\mathcal K_k(A,b)=\langle v_1,\dots,v_k\rangle , \tag{9.9}$$
<p>met \(v_1,\dots,v_k\) eigenvectoren van \(A\). Daaruit volgen twee dingen.</p>
<ul>
<li><b>De Ritz-waarden zijn exact.</b> Ze vallen samen met de eigenwaarden bij \(v_1,\dots,v_k\).</li>
<li><b>De startvector is bijzonder.</b> \(q_1\) is een veelvoud van \(b\), dus \(b=\sum_{i=1}^kd_iv_i\). Afbreken kan enkel als \(b\) maar componenten heeft volgens een beperkt aantal eigenvectoren. Bij een willekeurig gekozen startvector is de kans daarop nul.</li>
</ul>
<h2>Een voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 0\ 0]^T\), een combinatie van enkel \(e_1\) en \(e_2\).</p>
<h4>1. De eerste basisvector</h4>
$$q_1=\tfrac1{\sqrt2}[1\ \ 1\ \ 0\ \ 0]^T$$
<h4>2. Stap \(j=1\)</h4>
$$Aq_1=\tfrac1{\sqrt2}[1\ \ 2\ \ 0\ \ 0]^T,\qquad h_{11}=q_1^TAq_1=1.5$$
$$Aq_1-1.5\,q_1=\tfrac1{\sqrt2}[-0.5\ \ 0.5\ \ 0\ \ 0]^T$$
<p>De lengte is \(h_{21}=0.5\). Normaliseer.</p>
$$q_2=\tfrac1{\sqrt2}[-1\ \ 1\ \ 0\ \ 0]^T$$
<h4>3. Stap \(j=2\)</h4>
$$Aq_2=\tfrac1{\sqrt2}[-1\ \ 2\ \ 0\ \ 0]^T,\qquad h_{12}=0.5,\qquad h_{22}=1.5$$
$$Aq_2-0.5\,q_1-1.5\,q_2=0$$
<p>Er blijft niets over, dus \(h_{32}=0\) en de iteratie breekt af.</p>
<h4>4. De Ritz-waarden</h4>
$$H_2=\begin{bmatrix}1.5&0.5\\0.5&1.5\end{bmatrix},\qquad\lambda=1.5\pm0.5=1\ \text{ en }\ 2$$
<p><b>Besluit.</b> Je vindt exact de eigenwaarden \(1\) en \(2\) van \(A\). De eigenwaarden \(3\) en \(4\) vind je met deze \(b\) nooit, want \(e_3\) en \(e_4\) zitten niet in \(b\).</p>`),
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
