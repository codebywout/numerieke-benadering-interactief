/* =====================================================================
   Hoofdstuk 11 · stap 4: Convergentie van de toegevoegde gradiënten en
   voorconditionering (§11.3.2, Stellingen 11.3.3 en 11.3.4, Voorbeelden 11.1 en 11.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg-convergentie",
  title: "Waarom toegevoegde gradiënten zo snel zijn",
  lead: "Hoe snel convergeert het algoritme van de toegevoegde gradiënten? Elke stap geeft de beste benadering in een groeiende Krylov-ruimte. Hoe snel de fout daalt, hangt af van de eigenwaarden van de matrix.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Monotoniciteit van de fout</h2>
<p>Na \(k\) stappen ligt \(x^{(k)}\) in de Krylov-ruimte \(\mathcal K_k(A,b)\), zie Eigenschap 11.2. Het is zelfs het beste punt in die ruimte. Noem \(e^{(k)}=x^{(k)}-x^*\) de fout, en meet ze in de <b>\(A\)-norm</b></p>$$\|x\|_A=\sqrt{x^TAx}.$$
<p>Dat is een norm omdat \(A\gt0\).</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$e^{(k)T}Ae^{(k)}=\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*) . \tag{11.14}$$
<p>Het punt \(x^{(k)}\) is dus het element van \(\mathcal K_k(A,b)\) waarvoor de fout, gemeten in de \(A\)-norm, minimaal is. Bijgevolg is</p>
$$\|e^{(k)}\|_A\le\|e^{(k-1)}\|_A , \tag{11.15}$$
<p>en is \(e^{(n)}=0\) voor een waarde \(n\le m\).</p>`,
        "monotoniciteit van de fout",
      ),
    );
    add(
      root,
      P(tex`<p>Uit (11.6) volgt \(x^{(k)}\in\mathcal K_k(A,b)\). Elke \(x\in\mathcal K_k(A,b)\) kan je dan schrijven als \(x=x^{(k)}+\Delta x\), met ook \(\Delta x\in\mathcal K_k(A,b)\). Dan is \(x-x^*=\Delta x+e^{(k)}\), zodat</p>
$$\begin{aligned}&\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*)\\&=\min_{\Delta x\in\mathcal K_k(A,b)}(\Delta x+e^{(k)})^TA(\Delta x+e^{(k)})\\&=\min_{\Delta x\in\mathcal K_k(A,b)}\Big(e^{(k)T}Ae^{(k)}+2e^{(k)T}A\Delta x+\Delta x^TA\Delta x\Big).\end{aligned} \tag{11.16}$$
<p>Nu is \(Ae^{(k)}=Ax^{(k)}-b=-r^{(k)}\). Uit (11.7) en (11.6) volgt dan dat \(Ae^{(k)}\) loodrecht staat op \(\langle r^{(0)},\dots,r^{(k-1)}\rangle=\mathcal K_k(A,b)\), en dus op \(\Delta x\). De tweede term in (11.16) is dus altijd nul. De derde term voldoet aan \(\Delta x^TA\Delta x\ge0\). Het minimum wordt dus bereikt voor \(\Delta x=0\), of \(x=x^{(k)}\).</p>
<p>De monotoniciteit (11.15) volgt uit \(\mathcal K_{k-1}(A,b)\subseteq\mathcal K_k(A,b)\). Een minimum over een grotere ruimte is nooit groter.</p>
<p>Stel ten slotte dat de fout na \(m-1\) iteraties nog niet nul is, dus \(r^{(m-1)}\ne0\). In de \(m\)-de iteratie is dan \(\mathcal K_m(A,b)=\langle r^{(0)},\dots,r^{(m-1)}\rangle=\mathbb R^m\), want de \(m\) residu's zijn orthogonaal en niet nul. Het minimum over heel \(\mathbb R^m\) is nul, want \(x^*\) zelf ligt in \(\mathbb R^m\).</p>
<p>De cursus schrijft hier \(e^{(n)}=0\) voor een waarde \(n\ge m\). Het argument toont dat het al gebeurt voor een \(n\le m\). Na hoogstens \(m\) stappen is de fout nul.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>De toegevoegde gradiënten zijn dus een <b>Krylov-methode</b>, net zoals het algoritme van Arnoldi uit §9.1.3.</p>
<ul><li>Arnoldi zoekt eigenvectoren, met een residu loodrecht op de Krylov-ruimte.</li>
<li>De toegevoegde gradiënten zoeken de oplossing van een stelsel, met een minimale fout in de \(A\)-norm.</li></ul>
<p>Net als bij Stelling 9.1.3 is er een verband met veeltermen.</p><h2>Verband met veeltermbenadering</h2></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.4",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\big\|p(A)e^{(0)}\big\|_A^2 , \tag{11.17}$$
<p>met \(N_k\) de verzameling van alle veeltermen \(p\) van graad kleiner dan of gelijk aan \(k\) waarvoor \(p(0)=1\).</p>`,
        "relatie met veeltermbenadering",
      ),
    );
    add(
      root,
      P(tex`<p>Omdat \(x^{(0)}=0\), is \(e^{(0)}=-x^*\) en dus \(b=Ax^*=-Ae^{(0)}\). Voor elke \(x\in\mathcal K_k(A,b)\) bestaan er dan getallen \(c_1,\dots,c_k\) zodat</p>
$$\begin{aligned}x&=c_1b+c_2Ab+\dots+c_kA^{k-1}b\\&=-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)} .\end{aligned}$$
<p>Daaruit volgt</p>
$$\begin{aligned}x-x^*&=e^{(0)}-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)}\\&=\big(I-c_1A-c_2A^2-\dots-c_kA^k\big)e^{(0)}:=\hat p(A)e^{(0)}\end{aligned}$$
<p>voor een veelterm \(\hat p\in N_k\). Het gestelde volgt dan uit (11.14).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Schrijf nu \(A=X\Lambda X^{-1}\) zoals in (9.3), met de eigenwaarden \(\lambda_1,\dots,\lambda_m\) op de diagonaal van \(\Lambda\). Dan is \(p(A)=Xp(\Lambda)X^{-1}\), en wordt (11.17)</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}e^{(0)}\right\|_A^2 . \tag{11.18}$$
<p>De fout is dus klein als een veelterm van graad hoogstens \(k\), met \(p(0)=1\), klein is in alle eigenwaarden. Daaruit volgen twee dingen.</p>
<ul><li>Heeft \(A\) maar \(k\) verschillende eigenwaarden, met \(k\lt m\), dan is de methode klaar na \(k\) iteraties. Kies \(p\) met nulpunten in die \(k\) eigenwaarden.</li>
<li>Liggen de eigenwaarden in enkele clusters, dan convergeert de methode snel. Eén nulpunt per cluster maakt \(p\) overal klein.</li></ul><h2>Een voorbeeld met twee eigenwaarden</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een stelsel met \(m=3\), maar slechts twee verschillende eigenwaarden, \(1\) en \(3\).</p>
$$A=\begin{bmatrix}1&&\\&1&\\&&3\end{bmatrix},\quad b=\begin{bmatrix}1\\1\\1\end{bmatrix},\quad x^*=\begin{bmatrix}1\\1\\1/3\end{bmatrix}$$
<h4>1. Eerste stap</h4>
<p>Start met \(r^{(0)}=p^{(0)}=b\).</p>
$$\alpha^{(1)}=\frac{3}{1+1+3}=\frac35,\quad x^{(1)}=\frac35\begin{bmatrix}1\\1\\1\end{bmatrix},\quad r^{(1)}=\frac15\begin{bmatrix}2\\2\\-4\end{bmatrix}$$
<h4>2. Nieuwe richting</h4>
$$\beta^{(1)}=\frac{24/25}{3}=\frac8{25},\quad p^{(1)}=r^{(1)}+\frac8{25}b=\frac1{25}\begin{bmatrix}18\\18\\-12\end{bmatrix}$$
<h4>3. Tweede stap</h4>
$$\alpha^{(2)}=\frac{r^{(1)T}r^{(1)}}{p^{(1)T}Ap^{(1)}}=\frac{600/625}{1080/625}=\frac59$$
$$x^{(2)}=\frac35\begin{bmatrix}1\\1\\1\end{bmatrix}+\frac59\cdot\frac1{25}\begin{bmatrix}18\\18\\-12\end{bmatrix}=\begin{bmatrix}1\\1\\1/3\end{bmatrix}$$
<p><b>Besluit.</b> De methode is exact na twee stappen, niet pas na drie. De veelterm erachter is \(p(\lambda)=(1-\lambda)(1-\tfrac\lambda3)\), met \(p(0)=1\) en nul in beide eigenwaarden.</p></div><div class="prose"><h2>Demo, clusters van eigenwaarden</h2>
<p><b>De vraag.</b> Een diagonaalmatrix \(A\) van \(60\times60\) heeft haar eigenwaarden in \(c\) groepjes. Na hoeveel stappen zijn de toegevoegde gradiënten klaar als elk groepje uit één enkele eigenwaarde bestaat? En wat gebeurt er als de groepjes wat uitgesmeerd zijn?</p>
<p><b>Wat je ziet.</b> Bovenaan de 60 eigenwaarden als stippen op de \(\lambda\)-as, tussen 1 en 10. Onderaan het relatieve residu \(\|r^{(k)}\|_2/\|b\|_2\) na elke stap, op een logaritmische schaal, met \(b=(1,\dots,1)^T\). De grijze curve is ter vergelijking een matrix met 60 eigenwaarden die gelijkmatig verspreid liggen tussen 1 en 10. De stippellijn staat bij stap \(c\).</p>
<p><b>Probeer dit.</b> Zet de spreiding op 0 en kies \(c=1,2,3,\dots\) Kijk bij welke stap het residu instort. Maak daarna de spreiding groter. Druk op "toon de veelterm" om te zien waarom.</p></div>`,
    );
    {
      const m = 60,
        SPR = [0, 0.001, 0.01, 0.03, 0.1],
        r0 = rng(7),
        u = Array.from({ length: m }, () => 2 * r0() - 1);
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      let nc = 3,
        si = 0,
        showP = false;
      const centers = (n) => (n === 1 ? [5.5] : Array.from({ length: n }, (_, j) => 1 + (9 * j) / (n - 1)));
      const eigs = (n, sp) => {
        const C = centers(n);
        return Array.from({ length: m }, (_, i) => C[i % n] * (1 + sp * u[i]));
      };
      const cg = (lam, K) => {
        let x = new Array(m).fill(0),
          r = new Array(m).fill(1),
          p = r.slice(),
          rr = m;
        const res = [1];
        for (let k = 1; k <= K; k++) {
          const Ap = p.map((v, i) => lam[i] * v),
            pAp = dotv(p, Ap);
          if (!(pAp > 0) || rr < 1e-300) {
            res.push(res[res.length - 1]);
            continue;
          }
          const a = rr / pAp;
          x = x.map((v, i) => v + a * p[i]);
          r = r.map((v, i) => v - a * Ap[i]);
          const rn = dotv(r, r);
          p = r.map((v, i) => v + (rn / rr) * p[i]);
          rr = rn;
          res.push(Math.max(Math.sqrt(rn / m), 1e-17));
        }
        return res;
      };
      const ref = cg(linspace(1, 10, m), 60),
        need = (res) => res.findIndex((v) => v < 1e-8);
      const draw = () => {
        const sp = SPR[si],
          lam = eigs(nc, sp),
          res = cg(lam, 60),
          C = centers(nc),
          at = res[nc];
        const pol = showP
          ? [{ pts: linspace(0, 11, 441).map((l) => [l, Math.max(-1.6, Math.min(1.6, C.reduce((q, mu) => q * (1 - l / mu), 1)))]), color: "var(--warm)", width: 2, label: "p(λ) = ∏(1 − λ/μⱼ)" }]
          : [];
        const note =
          sp === 0
            ? `A heeft ${nc} verschillende ${nc === 1 ? "eigenwaarde" : "eigenwaarden"}. Na ${nc} ${nc === 1 ? "stap" : "stappen"} is het residu ${at.toExponential(0)}, dus nul op afrondingsfouten na. Zoveel stappen als er verschillende eigenwaarden zijn.`
            : `De groepjes zijn uitgesmeerd met ±${100 * sp}%. Na ${nc} ${nc === 1 ? "stap" : "stappen"} is het residu ${at.toExponential(1)}, niet meer nul. Om 10⁻⁸ te halen heb je ${need(res) < 0 ? "meer dan 60" : need(res)} stappen nodig, tegen ${need(ref)} bij 60 verspreide eigenwaarden.`;
        out.innerHTML =
          ui.plot({
            x: [0, 11],
            y: showP ? [-1.6, 1.6] : [-0.5, 0.5],
            yticks: showP ? [-1, 0, 1] : [0],
            xlabel: "λ",
            ylabel: showP ? "p(λ)" : "",
            width: 520,
            height: showP ? 200 : 120,
            aria: "eigenwaarden van A",
            series: [...pol, { pts: lam.map((l) => [l, 0]), color: "var(--accent)", marker: true, r: 3.5, noLine: true, label: "eigenwaarden" }],
          }) +
          ui.plot({
            x: [0, 24],
            y: [1e-16, 2],
            ylog: true,
            xticks: [0, 4, 8, 12, 16, 20, 24],
            xlabel: "stap k",
            ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂",
            width: 520,
            height: 250,
            aria: "residu per stap",
            series: [
              { pts: ref.slice(0, 25).map((v, k) => [k, v]), color: "var(--muted)", width: 1.6, label: "60 verspreide eigenwaarden" },
              { pts: res.slice(0, 25).map((v, k) => [k, v]), color: "var(--accent)", width: 2.2, marker: true, r: 2.5, label: "jouw matrix" },
              { pts: [[nc, 1e-16], [nc, 2]], color: "var(--ok)", width: 1.2, dash: "4 3", label: "stap c" },
            ],
          }) +
          noteP(note, sp === 0);
      };
      ui.slider(c, { label: "aantal groepjes c", min: 1, max: 8, step: 1, value: nc }, (v) => {
        nc = v;
        draw();
      });
      ui.slider(c, { label: "spreiding", min: 0, max: SPR.length - 1, step: 1, value: 0, fmt: (v) => "±" + 100 * SPR[v] + "%" }, (v) => {
        si = v;
        draw();
      });
      answerBtn(c, "toon de veelterm", () => {
        showP = !showP;
        draw();
      });
      draw();
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Met \(c\) verschillende eigenwaarden \(\mu_1,\dots,\mu_c\) is de methode exact na \(c\) stappen. De oranje veelterm \(p(\lambda)=\prod_j(1-\lambda/\mu_j)\) is dan nul in elke eigenwaarde. Bij smalle groepjes is ze niet nul, maar wel klein. Met drie groepjes van \(\pm0.1\%\) haal je \(10^{-8}\) na 10 stappen, tegen 27 bij gelijkmatig verspreide eigenwaarden.</p><h2>Voorbeeld 11.1</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het stelsel (11.3) met \(m=1000\), start \(x^{(0)}=0\), en voor \(i,j\in\{1,\dots,m\}\)</p>$$b_i=1,\qquad A_{ij}=\begin{cases}\dfrac{m-|i-j|}{4},&i\ne j,\\[0.4em] m+2i,&i=j,\end{cases} \tag{11.19}$$
<h4>1. Twee methodes</h4>
<p>We vergelijken Algoritme 12 met steilste afdaling met exacte lijnzoek. Voor die laatste vervang je lijn 10 door \(p^{(k)}=r^{(k)}\).</p>
<h4>2. Meet het relatieve residu</h4><figure class="fig-plot">${ui.plot({
        x: [0, 700],
        y: [1e-15, 3],
        ylog: true,
        xlabel: "k",
        ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂",
        height: 230,
        series: [
          {
            pts: VB111.rnCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
            color: "var(--accent)",
            width: 2,
            label: "toegevoegde gradiënten",
          },
          {
            pts: VB111.rnSD.map((v, k) => [k, 10 ** v]),
            color: "var(--hot)",
            width: 2,
            label: "steilste afdaling",
          },
        ],
      })}<figcaption>Zoals Figuur 11.2. Steilste afdaling zit na 700 iteraties pas rond \(10^{-6}\). De toegevoegde gradiënten halen \(10^{-8}\) na 22 iteraties.</figcaption></figure>
<p><b>Besluit.</b> De toegevoegde gradiënten zijn veel sneller. Het enige verschil is dat de nieuwe zoekrichting ook de vorige gebruikt.</p></div><div class="prose"><p>De tweede grafiek hieronder toont de \(A\)-norm van de fout. Die daalt monotoon, zoals (11.15) voorspelt. Het residu mag af en toe stijgen. Toch kan de \(A\)-norm geen stopcriterium zijn, want voor \(e^{(k)}=x^{(k)}-x^*\) moet je \(x^*\) kennen.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><figure class="fig-plot"><div class="split"><div>${ui.plot(
        {
          x: [0, 50],
          y: [1e-15, 3],
          ylog: true,
          xlabel: "k",
          ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂",
          height: 230,
          series: [
            {
              pts: VB111.rnPCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
              color: "var(--ok)",
              width: 2,
              label: "met preconditioner",
            },
            {
              pts: VB111.rnCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
              color: "var(--accent)",
              width: 2,
              label: "toegevoegde gradiënten",
            },
            {
              pts: VB111.rnSD.slice(0, 51).map((v, k) => [k, 10 ** v]),
              color: "var(--hot)",
              width: 2,
              label: "steilste afdaling",
            },
          ],
        },
      )}</div><div>${ui.plot({
        x: [0, 50],
        y: [1e-15, 3],
        ylog: true,
        xlabel: "k",
        ylabel: "‖e⁽ᵏ⁾‖_A / ‖e⁽⁰⁾‖_A",
        height: 230,
        series: [
          {
            pts: VB111.enPCG.map((v, k) => [k, Math.max(10 ** v, 1e-12)]),
            color: "var(--ok)",
            width: 2,
            label: "met preconditioner",
          },
          {
            pts: VB111.enCG.map((v, k) => [k, Math.max(10 ** v, 1e-12)]),
            color: "var(--accent)",
            width: 2,
            label: "toegevoegde gradiënten",
          },
          {
            pts: VB111.enSD.map((v, k) => [k, 10 ** v]),
            color: "var(--hot)",
            width: 2,
            label: "steilste afdaling",
          },
        ],
      })}</div></div><figcaption>Zoals Figuur 11.3, voor de eerste 50 iteraties. Eerst het residu, daarna de \(A\)-norm van de fout. Onder \(10^{-12}\) is de fout niet meer te meten in dubbele precisie. De preconditioner van Voorbeeld 11.2 haalt \(10^{-8}\) al na 15 iteraties.</figcaption></figure>

<h2>Voorconditionering</h2>
<p>Neem een inverteerbare matrix \(D\in\mathbb R^{m\times m}\). Dan is het stelsel</p>
$$\big(D^{-1}AD^{-T}\big)y=D^{-1}b,\qquad \text{met }D^{-T}y=x,$$
<p>equivalent met (11.3). Vul \(y=D^Tx\) in, dan staat er \(D^{-1}Ax=D^{-1}b\).</p>
<p>Ook \(D^{-1}AD^{-T}\) is symmetrisch positief definiet, want met \(z=D^{-T}y\ne0\) is \(y^TD^{-1}AD^{-T}y=z^TAz\gt0\). Zijn producten met \(D^{-1}\) en \(D^{-T}\) goedkoop, dan pas je Algoritme 12 toe op \(D^{-1}AD^{-T}\) en \(D^{-1}b\).</p>
<p>De eigenwaarden van \(D^{-1}AD^{-T}\) verschillen meestal van die van \(A\). Zijn ze beter geclusterd, dan convergeert de methode sneller, zie (11.18). De matrix \(D\) heet een <b>preconditioner</b>.</p><h2>Voorbeeld 11.2</h2>
<p>In de matrix (11.19) zijn de diagonaalelementen relatief groot. Kies daarom \(D\) diagonaal met \(D_{ii}=\sqrt{A_{ii}}\). Dan heeft \(D^{-1}AD^{-T}\) enkel enen op de diagonaal, en verwacht je daar een grote cluster van eigenwaarden. Het effect zie je in de figuur hierboven.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Dezelfde keuze voor een \(2\times2\)-matrix.</p>
$$A=\begin{bmatrix}4&1\\1&1\end{bmatrix},\qquad D=\begin{bmatrix}2&0\\0&1\end{bmatrix}$$
<h4>1. Pas de preconditioner toe</h4>
$$D^{-1}AD^{-T}=\begin{bmatrix}1&\tfrac12\\ \tfrac12&1\end{bmatrix}$$
<h4>2. Vergelijk de eigenwaarden</h4>
<div class="scroll-x"><table class="data"><thead><tr><th>matrix</th><th>grootste</th><th>kleinste</th><th>verhouding</th></tr></thead><tbody>
<tr><td>\(A\)</td><td>4.30</td><td>0.70</td><td>6.2</td></tr>
<tr><td>\(D^{-1}AD^{-T}\)</td><td>1.5</td><td>0.5</td><td>3</td></tr></tbody></table></div>
<p><b>Besluit.</b> De eigenwaarden liggen dichter bij elkaar, rond \(1\).</p></div>`,
    );
    ui.quiz(root, {
      q: "Een symmetrisch positief definiete matrix van \\(10^6\\times10^6\\) heeft maar 5 verschillende eigenwaarden. Na hoeveel iteraties geven de toegevoegde gradiënten in exacte rekenkunde de oplossing?",
      opts: ["\\(10^6\\)", "\\(5\\)", "\\(1\\)", "\\(25\\)"],
      correct: 1,
      why: "Neem de veelterm \\(p\\) van graad 5 met \\(p(0)=1\\) en nulpunten in de 5 eigenwaarden. Volgens (11.18) is de fout dan nul na 5 iteraties.",
    });
  },
});
