/* =====================================================================
   Hoofdstuk 9 · stap 6: Krylov-ruimte en Arnoldi (§9.1.3, §9.1.3.1)
   ===================================================================== */

lessons.push({
  id: "h9-krylov",
  title: "Krylov-ruimte en het algoritme van Arnoldi",
  lead: "Waarom enkel de laatste vector van de methode van de machten gebruiken? Arnoldi zoekt in de hele ruimte die alle tussenresultaten opspannen, en bouwt daarvoor een orthonormale basis op.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>De Krylov-ruimte</h2>
<p>Start je de methode van de machten met \(x^{(0)}=b\), dan berekent ze op schaalfactoren na de vectoren \(b,Ab,A^2b,\dots\) Enkel de laatste vector wordt gebruikt om de dominante eigenwaarde te schatten. De methode van Arnoldi zoekt in de \(k\)-de iteratie benaderende eigenvectoren in de hele ruimte</p>
$$\mathcal K_k(A,b)=\langle b,Ab,A^2b,\dots,A^{k-1}b\rangle . \tag{9.7}$$
<p>Zo gebruik je de beschikbare informatie beter. In de \(k\)-de stap vind je bovendien \(k\) benaderingen van eigenwaarden. Meer iteraties maken een benadering dus niet alleen nauwkeuriger, ze geven ook benaderingen van meer eigenwaarden. Zo tast je het spectrum af.</p></div>`,
    );
    add(
      root,
      B(
        "definitie",
        "9.1.1",
        tex`<p>De deelruimte (9.7) van \(\mathbb C^m\) heet de <b>Krylov-ruimte</b> van dimensie \(k\), gegenereerd door de matrix \(A\) en de startvector \(b\).</p>`,
        "Krylov-ruimte",
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Een orthonormale basis</h2>
<p>Om in de Krylov-ruimte robuust naar eigenvectoren te zoeken, heb je een goede basis nodig. De vectoren \(b,Ab,\dots,A^{k-1}b\) zijn daar verre van geschikt. Volgens de methode van de machten is \(\lim_{k\to\infty}\langle A^kb\rangle=\langle x_1\rangle\). Opeenvolgende vectoren zijn dus allemaal benaderingen van de dominante eigenvector, en die benadering wordt beter naarmate \(k\) groeit. In Voorbeeld 2.2 zag je al dat zo'n basis verre van orthogonaal is, ook als je elke vector normaliseert.</p>
<p>De oplossing is een geneste orthonormale basis \(q_1,\dots,q_k\) van \(\mathcal K_k(A,b)\). De matrix is groot, we zoeken maar enkele eigenwaarden zodat \(k\ll m\), en we willen de basis bij stijgende \(k\) gaandeweg uitbreiden. Een algoritme op basis van Gram-Schmidt ligt dan voor de hand. Dat is Algoritme 6.</p></div>`,
    );
    /* speler: Algoritme 6 regel per regel op A = diag(1, 2, 3, 4), b = [1 1 1 1]ᵀ */
    {
      const A = [
          [1, 0, 0, 0],
          [0, 2, 0, 0],
          [0, 0, 3, 0],
          [0, 0, 0, 4],
        ],
        b = [1, 1, 1, 1],
        K = 3,
        trace = [],
        Hm = LA.zeros(K + 1, K),
        Qc = [b.map((t) => t / LA.norm(b))];
      const snap = (line, note, v, hl) =>
        trace.push({
          line,
          note,
          H: LA.clone(Hm),
          Q: Qc.map((q) => q.slice()),
          v: v ? v.slice() : null,
          hl,
        });
      snap(
        1,
        "Regel 1. De eerste basisvector q₁ is b, genormaliseerd.",
        null,
        null,
      );
      for (let j = 0; j < K; j++) {
        let v = LA.matvec(A, Qc[j]);
        snap(
          3,
          `Regel 3. Vermenigvuldig q${j + 1} met A. Dat geeft de kandidaat v${j + 1}.`,
          v,
          null,
        );
        for (let i = 0; i <= j; i++) {
          const h = LA.dot(Qc[i], v);
          Hm[i][j] = h;
          snap(
            5,
            `Regel 5. h${i + 1}${j + 1} is de component van v${j + 1} volgens q${i + 1}.`,
            v,
            [i, j],
          );
          v = LA.axpy(-h, Qc[i], v);
          snap(
            6,
            `Regel 6. Trek die component af. Nu staat v${j + 1} loodrecht op q${i + 1}.`,
            v,
            null,
          );
        }
        const h = LA.norm(v);
        Hm[j + 1][j] = h;
        snap(
          8,
          `Regel 8. h${j + 2}${j + 1} is de lengte van wat overblijft.`,
          v,
          [j + 1, j],
        );
        Qc.push(v.map((t) => t / h));
        snap(
          9,
          `Regel 9. Normaliseer. De nieuwe vector q${j + 2} breidt de basis uit.`,
          null,
          null,
        );
      }
      const box = add(
        root,
        tex`<figure class="fig-plot arn-play"><figcaption style="margin:0 0 8px">Algoritme 6 stap voor stap voor \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). Klik op ▶ om af te spelen, of op Volgende voor één stap.</figcaption></figure>`,
      );
      const algo = ui.algo(
        "Algoritme 6 · Arnoldi, orthonormale basis van Krylov-ruimte",
        [
          "q₁ = b / ‖b‖₂",
          "for j = 1, 2, 3, … do",
          "    vⱼ = A qⱼ",
          "    for i = 1 to j do",
          "        hᵢⱼ = qᵢ* vⱼ",
          "        vⱼ = vⱼ − hᵢⱼ qᵢ",
          "    end for",
          "    hⱼ₊₁,ⱼ = ‖vⱼ‖₂",
          "    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ",
          "end for",
        ],
      );
      const grid = add(box, '<div class="split"></div>');
      grid.appendChild(algo);
      const right = add(grid, "<div></div>");
      ui.stepper(
        box,
        trace.length,
        (i) => {
          const t = trace[i];
          algo.highlight(t.line);
          right.innerHTML = `<p style="margin-top:0;font-size:15px;line-height:1.45">${t.note}</p>
        ${ui.matrix(t.H, { d: 4, label: "H =", cls: (r, c) => (t.hl && r === t.hl[0] && c === t.hl[1] ? "chg" : r > c + 1 ? "zero dim" : "") })}
        <div style="margin-top:8px">${ui.matrix(LA.T(t.Q), { d: 4, label: "Q =" })}</div>
        ${
          t.v
            ? `<div style="margin-top:8px">${ui.matrix(
                t.v.map((x) => [x]),
                { d: 4, label: "v =" },
              )}</div>`
            : ""
        }`;
        },
        { speed: 1400 },
      );
    }
    add(
      root,
      tex`<div class="prose"><p>Meetkundig gaat het zo. De eerste basisvector \(q_1\) is evenredig met \(b\). Daarna bereken je \(v_1=Aq_1\). Zoals bij Gram-Schmidt verwijder je de component volgens \(q_1\), en wat overblijft normaliseer je tot \(q_2\). In de \(j\)-de stap bereken je \(Aq_j\) en verwijder je de componenten volgens \(q_1,\dots,q_j\). Wat overblijft, staat loodrecht op die vectoren en wordt genormaliseerd tot \(q_{j+1}\).</p>
<p>Numeriek is \(v_j=Aq_j\) een veel betere kandidaat om de basis uit te breiden dan \(A^jb\). Voor grote \(j\) benadert \(A^jb\) de eigenvector \(x_1\) goed, en die ligt op zijn beurt al bijna in \(\langle q_1,\dots,q_j\rangle\). Bij het aftrekken zouden dan gevaarlijke aftrekkingen optreden. Het enige grote verschil met Algoritme 1 is dat de te orthogonaliseren vectoren niet op voorhand vastliggen.</p>
<p>We veronderstellen hier dat \(h_{j+1,j}\) uit regel 8 telkens verschillend is van nul. Het geval \(h_{j+1,j}=0\) komt aan bod bij het afbreken van de iteratie (Opmerking 9.1). In een praktisch algoritme gebeurt na regels 4 tot 7 nog een herorthogonalisatie, omwille van de numerieke stabiliteit (Opmerking 9.2).</p>
<h2>De recursiebetrekking</h2>
<p>Voor \(j=1\) geeft het algoritme \(Aq_1-h_{11}q_1=h_{21}q_2\), en voor \(j=2\) geeft het \(Aq_2-h_{12}q_1-h_{22}q_2=h_{32}q_3\). Anders geschreven is</p>
$$\begin{aligned}Aq_1&=q_1h_{11}+q_2h_{21},\\Aq_2&=q_1h_{12}+q_2h_{22}+q_3h_{32}.\end{aligned}$$
<p>Zo ga je verder tot \(j=k\). Verzamel de basisvectoren in \(Q_k=[q_1\ \cdots\ q_k]\in\mathbb C^{m\times k}\) en de getallen \(h_{ij}\) in de matrix \(H_k\in\mathbb C^{k\times k}\).</p>
$$H_k=\begin{bmatrix}h_{11}&h_{12}&\cdots&h_{1k}\\h_{21}&h_{22}&\cdots&h_{2k}\\0&h_{32}&\ddots&\vdots\\0&\cdots&h_{k,k-1}&h_{kk}\end{bmatrix}$$
<p>Met \(e_k=[0\ \cdots\ 0\ 1]^T\in\mathbb C^k\) wordt dat in matrixnotatie</p>
$$AQ_k=Q_kH_k+q_{k+1}e_k^T\,h_{k+1,k}. \tag{9.8}$$
<p>Vergelijking (9.8) heet de <b>recursiebetrekking</b> van de Arnoldi-iteratie. Een matrix met de structuur van \(H_k\), met nullen onder de eerste subdiagonaal, heet een <b>Hessenberg-matrix</b>. Die nullen ontstaan omdat \(Aq_j\) in \(\mathcal K_{j+1}\) ligt, en dus enkel componenten heeft volgens \(q_1,\dots,q_{j+1}\).</p>
<h2>Een voorbeeld</h2>
<p>Neem \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). Regel 1 geeft \(q_1=\tfrac12[1\ 1\ 1\ 1]^T\), en regel 3 geeft \(v_1=Aq_1=\tfrac12[1\ 2\ 3\ 4]^T\). De component volgens \(q_1\) is</p>
$$h_{11}=q_1^Tv_1=\tfrac14(1+2+3+4)=2.5 .$$
<p>Na het aftrekken blijft \(v_1=\tfrac14[-3\ {-1}\ 1\ 3]^T\) over, met lengte \(h_{21}=\tfrac{\sqrt5}2\approx1.118\). Normaliseren geeft \(q_2=\tfrac1{\sqrt{20}}[-3\ {-1}\ 1\ 3]^T\).</p>
<p>In de tweede stap is \(v_2=Aq_2=\tfrac1{\sqrt{20}}[-3\ {-2}\ 3\ 12]^T\). De componenten volgens \(q_1\) en \(q_2\) zijn \(h_{12}=\tfrac{\sqrt5}2\) en \(h_{22}=2.5\). Na het aftrekken blijft \(\tfrac1{\sqrt{20}}[2\ {-2}\ {-2}\ 2]^T\) over, met lengte \(h_{32}=\tfrac2{\sqrt5}\approx0.894\). Na twee stappen is dus</p>
$$H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix},\qquad q_3=\tfrac12\begin{bmatrix}1\\-1\\-1\\1\end{bmatrix}.$$
<p>Omdat \(A\) symmetrisch is, is ook \(H_2\) symmetrisch. Ter controle van (9.8) is \(h_{11}q_1+h_{21}q_2\) gelijk aan \(\tfrac54[1\ 1\ 1\ 1]^T+\tfrac14[-3\ {-1}\ 1\ 3]^T\), en dat is \(Aq_1\).</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom staan er nullen onder de subdiagonaal van \\(H_k\\)?",
      opts: [
        "Omdat \\(A\\) zelf een Hessenberg-matrix is",
        "Omdat \\(Aq_j\\) in \\(\\langle q_1,\\dots,q_{j+1}\\rangle\\) ligt en dus geen component heeft volgens \\(q_{j+2},q_{j+3},\\dots\\)",
        "Omdat we ze expliciet op nul zetten",
      ],
      correct: 1,
      why: "Als \\(q_j\\in\\mathcal K_j\\), dan is \\(Aq_j\\in\\mathcal K_{j+1}\\). In kolom \\(j\\) kunnen dus enkel \\(h_{1j},\\dots,h_{j+1,j}\\) verschillend van nul zijn.",
    });
  },
});
