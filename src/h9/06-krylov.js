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
    /* speler: Algoritme 6 regel per regel op A = diag(1, 2, 3), b = [1 1 1]ᵀ, met een 3D-tekening */
    {
      const A = [
          [1, 0, 0],
          [0, 2, 0],
          [0, 0, 3],
        ],
        b = [1, 1, 1],
        K = 2,
        trace = [],
        Hm = LA.zeros(K + 1, K),
        Qc = [b.map((t) => t / LA.norm(b))];
      const snap = (line, note, v, hl, comp) =>
        trace.push({
          line,
          note,
          H: LA.clone(Hm),
          Q: Qc.map((q) => q.slice()),
          v: v ? v.slice() : null,
          hl,
          comp: comp || null,
        });
      snap(
        1,
        "Regel 1. We nemen A = diag(1, 2, 3) en b = [1 1 1]ᵀ, zodat je alles in drie dimensies ziet. De eerste basisvector q₁ is b, genormaliseerd.",
        null,
        null,
      );
      for (let j = 0; j < K; j++) {
        let v = LA.matvec(A, Qc[j]);
        snap(
          3,
          `Regel 3. Vermenigvuldig q${j + 1} met A. Dat geeft de kandidaat v${j + 1}, in oranje.`,
          v,
          null,
        );
        for (let i = 0; i <= j; i++) {
          const h = LA.dot(Qc[i], v);
          Hm[i][j] = h;
          snap(
            5,
            `Regel 5. h${i + 1}${j + 1} is de component van v${j + 1} volgens q${i + 1}. De groene stippellijn is h${i + 1}${j + 1} q${i + 1}.`,
            v,
            [i, j],
            Qc[i].map((t) => h * t),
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
          `Regel 9. Normaliseer. De nieuwe vector q${j + 2} staat loodrecht op de vorige en breidt de basis uit.`,
          null,
          null,
        );
      }
      /* projectie van ℝ³ op het vlak, de kijkhoek verander je door te slepen */
      let az = (-30 * Math.PI) / 180,
        el = (25 * Math.PI) / 180;
      const AX = [
        [1.4, 0, 0],
        [0, 1.4, 0],
        [0, 0, 1.4],
      ];
      const pts = [[0, 0, 0], ...AX];
      trace.forEach((t) => {
        t.Q.forEach((q) => pts.push(q));
        if (t.v) pts.push(t.v);
        if (t.comp) pts.push(t.comp);
      });
      /* draai rond het midden van alle punten, met een vaste schaal */
      const C3 = [0, 1, 2].map(
        (k) =>
          (Math.min(...pts.map((u) => u[k])) +
            Math.max(...pts.map((u) => u[k]))) /
          2,
      );
      const rad = Math.max(
        ...pts.map((u) => Math.hypot(u[0] - C3[0], u[1] - C3[1], u[2] - C3[2])),
      );
      const W = 320,
        Hh = 280,
        pad = 18,
        sc = (1.4 * (Math.min(W, Hh) / 2 - pad)) / rad;
      const P = (u) => {
        const d = [u[0] - C3[0], u[1] - C3[1], u[2] - C3[2]];
        const a = d[0] * Math.cos(az) + d[1] * Math.sin(az),
          b =
            -Math.sin(el) * Math.sin(az) * d[0] +
            Math.sin(el) * Math.cos(az) * d[1] +
            Math.cos(el) * d[2];
        return [W / 2 + sc * a, Hh / 2 - sc * b];
      };
      const arrow = (u, col, lab, dash) => {
        const [x0, y0] = P([0, 0, 0]),
          [x1, y1] = P(u),
          dx = x1 - x0,
          dy = y1 - y0,
          L = Math.hypot(dx, dy);
        if (L < 1e-6) return "";
        const ux = dx / L,
          uy = dy / L,
          hx = x1 - 9 * ux,
          hy = y1 - 9 * uy;
        return (
          `<line x1="${x0}" y1="${y0}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" style="stroke:${col};stroke-width:2.4${dash ? ";stroke-dasharray:5 4" : ""}"/>` +
          `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} L${(hx - 4.5 * uy).toFixed(1)},${(hy + 4.5 * ux).toFixed(1)} L${(hx + 4.5 * uy).toFixed(1)},${(hy - 4.5 * ux).toFixed(1)}Z" style="fill:${col}"/>` +
          (lab
            ? `<text x="${(x1 + 7 * ux + 3).toFixed(1)}" y="${(y1 + 7 * uy + 4).toFixed(1)}" style="font-size:13px;font-weight:600;fill:${col}">${lab}</text>`
            : "")
        );
      };
      const axis = (u, lab) => {
        const [x0, y0] = P([0, 0, 0]),
          [x1, y1] = P(u);
        return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" style="stroke:var(--line);stroke-width:1.2"/><text x="${x1 + 4}" y="${y1 + 4}" style="font-size:11px;fill:var(--muted)">${lab}</text>`;
      };
      const draw3 = (t) => {
        let g = `<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;max-width:340px;display:block;margin:0 auto;overflow:visible" role="img" aria-label="vectoren van Arnoldi in drie dimensies">`;
        g += axis(AX[0], "e₁") + axis(AX[1], "e₂") + axis(AX[2], "e₃");
        t.Q.forEach((q, i) => (g += arrow(q, "var(--accent)", `q${i + 1}`)));
        if (t.comp) g += arrow(t.comp, "var(--ok)", "", true);
        if (t.v) g += arrow(t.v, "var(--warm)", "v");
        return g + "</svg>";
      };
      const box = add(root, `<figure class="fig-plot arn-play"></figure>`);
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
      const note = add(
        box,
        '<p style="margin:0 0 10px;font-size:15px;line-height:1.45;min-height:2.9em"></p>',
      );
      const grid = add(box, '<div class="split"></div>');
      grid.appendChild(algo);
      const wrap = add(grid, "<div></div>");
      const pic = add(
        wrap,
        '<div style="touch-action:none;cursor:grab;user-select:none"></div>',
      );
      add(
        wrap,
        '<p style="margin:2px 0 0;text-align:center;font-size:13px;color:var(--muted)">Sleep in de tekening om ze te draaien. Dubbelklik zet ze terug.</p>',
      );
      let cur = trace[0],
        drag = null;
      pic.addEventListener("pointerdown", (e) => {
        drag = [e.clientX, e.clientY];
        pic.setPointerCapture(e.pointerId);
        pic.style.cursor = "grabbing";
      });
      pic.addEventListener("pointermove", (e) => {
        if (!drag) return;
        az -= (e.clientX - drag[0]) * 0.01;
        el = Math.max(-1.5, Math.min(1.5, el + (e.clientY - drag[1]) * 0.01));
        drag = [e.clientX, e.clientY];
        pic.innerHTML = draw3(cur);
      });
      const stop = () => {
        drag = null;
        pic.style.cursor = "grab";
      };
      pic.addEventListener("pointerup", stop);
      pic.addEventListener("pointercancel", stop);
      pic.addEventListener("dblclick", () => {
        az = (-30 * Math.PI) / 180;
        el = (25 * Math.PI) / 180;
        pic.innerHTML = draw3(cur);
      });
      const mats = add(
        box,
        '<div style="display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:12px;align-items:flex-start"></div>',
      );
      ui.stepper(
        box,
        trace.length,
        (i) => {
          const t = trace[i];
          algo.highlight(t.line);
          note.textContent = t.note;
          cur = t;
          pic.innerHTML = draw3(t);
          mats.innerHTML =
            ui.matrix(t.H, {
              d: 4,
              label: "H =",
              cls: (r, c) =>
                t.hl && r === t.hl[0] && c === t.hl[1]
                  ? "chg"
                  : r > c + 1
                    ? "zero dim"
                    : "",
            }) +
            ui.matrix(LA.T(t.Q), { d: 4, label: "Q =" }) +
            (t.v
              ? ui.matrix(
                  t.v.map((x) => [x]),
                  { d: 4, label: "v =" },
                )
              : "");
        },
        { speed: 1600 },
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
<p>Neem \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). We doen twee stappen van Algoritme 6 en volgen het regel per regel. Dit voorbeeld komt in de volgende lessen terug.</p>
<p><b>Start (regel 1).</b> De norm van \(b\) is \(\sqrt{1+1+1+1}=2\). Deel \(b\) door 2.</p>
$$q_1=\tfrac12[1\ \ 1\ \ 1\ \ 1]^T$$
<p><b>Stap 1, regel 3.</b> Vermenigvuldig \(q_1\) met \(A\). Omdat \(A\) diagonaal is, vermenigvuldig je elk element met het diagonaalelement op die plaats.</p>
$$v_1=Aq_1=\tfrac12[1\ \ 2\ \ 3\ \ 4]^T$$
<p><b>Stap 1, regel 5.</b> Het inproduct met \(q_1\) geeft de component van \(v_1\) volgens \(q_1\).</p>
$$h_{11}=q_1^Tv_1=\tfrac14(1+2+3+4)=2.5$$
<p><b>Stap 1, regel 6.</b> Trek \(2.5\,q_1=[1.25\ \ 1.25\ \ 1.25\ \ 1.25]^T\) af van \(v_1=[0.5\ \ 1\ \ 1.5\ \ 2]^T\).</p>
$$v_1=[-0.75\ \ {-0.25}\ \ 0.25\ \ 0.75]^T=\tfrac14[-3\ \ {-1}\ \ 1\ \ 3]^T$$
<p>De som van de elementen is nu 0, dus \(v_1\) staat loodrecht op \(q_1\).</p>
<p><b>Stap 1, regels 8 en 9.</b> De lengte van wat overblijft is \(h_{21}\). Deel er dan door.</p>
$$h_{21}=\tfrac14\sqrt{9+1+1+9}=\tfrac{\sqrt5}2\approx1.118$$
$$q_2=\tfrac1{\sqrt{20}}[-3\ \ {-1}\ \ 1\ \ 3]^T$$
<p><b>Stap 2, regel 3.</b> Vermenigvuldig nu \(q_2\) met \(A\).</p>
$$v_2=Aq_2=\tfrac1{\sqrt{20}}[-3\ \ {-2}\ \ 3\ \ 12]^T$$
<p><b>Stap 2, regel 5 en 6 met \(i=1\).</b> Bereken de component volgens \(q_1\) en trek ze af.</p>
$$h_{12}=q_1^Tv_2=\tfrac1{2\sqrt{20}}(-3-2+3+12)=\tfrac{5}{\sqrt{20}}=\tfrac{\sqrt5}2$$
$$v_2-h_{12}q_1=\tfrac1{\sqrt{20}}[-5.5\ \ {-4.5}\ \ 0.5\ \ 9.5]^T$$
<p><b>Stap 2, regel 5 en 6 met \(i=2\).</b> Doe hetzelfde met \(q_2\). Het inproduct mag je met de oorspronkelijke \(v_2\) nemen, want \(q_1\) staat loodrecht op \(q_2\).</p>
$$h_{22}=q_2^Tv_2=\tfrac1{20}(9+2+3+36)=2.5$$
<p>Trek \(2.5\,q_2=\tfrac1{\sqrt{20}}[-7.5\ \ {-2.5}\ \ 2.5\ \ 7.5]^T\) af van wat er na \(i=1\) overbleef.</p>
$$v_2-h_{12}q_1-h_{22}q_2=\tfrac1{\sqrt{20}}[2\ \ {-2}\ \ {-2}\ \ 2]^T$$
<p><b>Stap 2, regels 8 en 9.</b> De lengte is \(\tfrac{4}{\sqrt{20}}=\tfrac2{\sqrt5}\approx0.894\). Deel er weer door.</p>
$$h_{32}=\tfrac2{\sqrt5},\qquad q_3=\tfrac12[1\ \ {-1}\ \ {-1}\ \ 1]^T$$
<p><b>Resultaat.</b> Zet de getallen \(h_{ij}\) in kolom \(j\) en de vectoren \(q_j\) naast elkaar.</p>
$$\tilde H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\\0&2/\sqrt5\end{bmatrix},\qquad H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix}$$
<p>De vectoren \(q_1\), \(q_2\) en \(q_3\) hebben lengte 1 en staan twee aan twee loodrecht op elkaar. Omdat \(A\) symmetrisch is, is ook \(H_2\) symmetrisch.</p>
<p><b>Controle.</b> Volgens (9.8) moet \(Aq_1=h_{11}q_1+h_{21}q_2\) gelijk zijn. Reken het rechterlid uit.</p>
$$\begin{aligned}h_{11}q_1+h_{21}q_2&=\tfrac14[5\ \ 5\ \ 5\ \ 5]^T+\tfrac14[-3\ \ {-1}\ \ 1\ \ 3]^T\\&=\tfrac14[2\ \ 4\ \ 6\ \ 8]^T=\tfrac12[1\ \ 2\ \ 3\ \ 4]^T\end{aligned}$$
<p>Dat is inderdaad \(Aq_1\).</p></div>`,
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
