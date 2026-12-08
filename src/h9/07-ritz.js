/* =====================================================================
   Hoofdstuk 9 · stap 7: Benaderen van eigenwaarden (§9.1.3.2)
   ===================================================================== */

lessons.push({
  id: "h9-ritz",
  title: "Eigenwaarden benaderen: Ritz-waarden",
  lead: "Hoe haal je eigenwaarden uit de Krylov-ruimte? Je lost een klein eigenwaardenprobleem op met de matrix \\(H_k\\), die Arnoldi al gratis oplevert.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je zoekt een eigenvector binnen de Krylov-ruimte. Een exacte eigenvector zit daar meestal niet in. Kies dan de vector waarvan het residu \(Ax-\lambda x\) loodrecht staat op de ruimte. Die voorwaarde wordt een klein eigenwaardenprobleem met de matrix \(H_k\) die Arnoldi al opbouwde. De eigenwaarden van \(H_k\) heten Ritz-waarden. Ze benaderen eigenwaarden van \(A\), en worden beter naarmate de ruimte groeit.</p>
<h2>Het residu loodrecht op de Krylov-ruimte</h2>
<p>In de \(k\)-de iteratie zoeken we een benadering \((\lambda,q)\) van een eigenpaar, met \(q\in\mathcal K_k(A,b)\). Let op, deze \(q\) is de benaderende eigenvector en dus geen kolom \(q_j\) van \(Q_k\). Omdat de kolommen \(q_1,\dots,q_k\) een orthonormale basis van \(\mathcal K_k(A,b)\) zijn, is \(q\) een combinatie van die kolommen.</p>
$$q=y_1q_1+\dots+y_kq_k=Q_ky,\qquad y\in\mathbb C^k$$
<p>We willen dat het <b>residu</b> bijna nul is.</p>
$$r(\lambda,y)=(A-\lambda I)Q_ky\approx0$$
<p>Gelijkheid eisen is veel te streng. Als \(r=0\), dan is \(Aq=\lambda q\). Nu ligt \(q\) in \(\mathcal K_k(A,b)\), en een veelvoud van een vector in een deelruimte ligt ook in die deelruimte. Dus ligt \(\lambda q\) in \(\mathcal K_k(A,b)\), en dan zou ook \(Aq\) erin moeten liggen. Dat is meestal niet zo. De vector \(q\) is een combinatie van \(b,Ab,\dots,A^{k-1}b\), dus \(Aq\) is een combinatie van \(Ab,A^2b,\dots,A^kb\). Door de term met \(A^kb\) steekt \(Aq\) uit \(\mathcal K_k\) in de richting van \(q_{k+1}\). Volgens (9.8) is dat uitstekende stuk precies \(h_{k+1,k}\,y_k\,q_{k+1}\).</p>
<p>Het residu bestaat dus uit een stuk in \(\mathcal K_k\) en een stuk loodrecht erop. Het tweede stuk kunnen we met \(\lambda\) en \(y\) niet wegwerken. Het eerste stuk wel. Daarom eisen we dat de orthogonale projectie van het residu op de Krylov-ruimte nul is, dus \(P_{\langle q_1,\dots,q_k\rangle}\,r(\lambda,y)=0\). Anders gezegd, het residu staat loodrecht op \(\mathcal K_k\). Dat zijn precies \(k\) voorwaarden, evenveel als er vrijheden in \(y\) en \(\lambda\) zijn als je \(y\) normeert.</p>
<h2>Een voorbeeld in drie dimensies</h2>
<p>Neem \(A=\operatorname{diag}(1,2,3)\), \(b=[1\ 1\ 1]^T\) en \(k=2\). Dan is \(\mathcal K_2\) een vlak. In dat vlak kies je een eenheidsvector \(q\) (benaderende eigenvector), met de hoek \(\varphi\) vanaf \(q_1\). Neem \(\lambda=q^TAq\). De oranje pijl is het residu \(r=Aq-\lambda q\). De groene pijl \(Pr\) is het deel van \(r\) dat in het vlak ligt.</p>
<p><b>Ligt het residu (deels) in het vlak?</b> Dan is \(q\) nog niet de beste keuze. Dat deel van de fout kun je wegwerken door \(q\) in het vlak te draaien. Bij \(0^\circ\) ligt het residu zelfs helemaal in het vlak.</p>
<p><b>Staat het residu loodrecht op het vlak?</b> Dan valt er in het vlak niets meer te verbeteren. De fout die overblijft, wijst uit het vlak, en die kun je met een \(q\) in het vlak niet wegwerken. Dat gebeurt bij \(45^\circ\) en \(135^\circ\). Daar is \(q\) een Ritz-vector en \(\lambda\) een Ritz-waarde, namelijk \(2.82\) en \(1.18\).</p>
<p>Die Ritz-waarden zijn benaderingen van de eigenwaarden \(3\) en \(1\), maar niet exact, want \(r\) is niet nul. Exact worden ze pas als het residu helemaal nul is. Hier gebeurt dat bij \(k=3\), want dan is het vlak de hele ruimte \(\mathbb R^3\).</p></div>`,
    );
    /* figuur: residu van een vector q in K₂ voor A = diag(1, 2, 3), b = [1 1 1]ᵀ */
    {
      const A = [
          [1, 0, 0],
          [0, 2, 0],
          [0, 0, 3],
        ],
        q1 = [1, 1, 1].map((t) => t / Math.sqrt(3)),
        q2 = [-1, 0, 1].map((t) => t / Math.sqrt(2)),
        n3 = [1, -2, 1].map((t) => t / Math.sqrt(6));
      const comb = (a, u, c, w) => u.map((t, i) => a * t + c * w[i]);
      const state = (deg) => {
        const f = (deg * Math.PI) / 180,
          q = comb(Math.cos(f), q1, Math.sin(f), q2),
          Aq = LA.matvec(A, q),
          lam = LA.dot(q, Aq),
          lq = q.map((t) => lam * t),
          r = comb(1, Aq, -1, lq),
          rp = LA.dot(r, n3),
          rin = comb(1, r, -rp, n3);
        return { q, r, lam, rin, rp, Aq, lq, foot: comb(1, lq, 1, rin) };
      };
      let az = (-25 * Math.PI) / 180,
        el = (28 * Math.PI) / 180,
        deg = 20;
      const W = 360,
        Hh = 250,
        pad = 22;
      /* coördinaten t.o.v. q₁, q₂ en de normaal, zodat het vlak als een vloer in beeld komt */
      const proj = (w) => {
        const u = [LA.dot(w, q1), LA.dot(w, q2), LA.dot(w, n3)];
        return [
          u[0] * Math.cos(az) + u[1] * Math.sin(az),
          -Math.sin(el) * Math.sin(az) * u[0] +
            Math.sin(el) * Math.cos(az) * u[1] +
            Math.cos(el) * u[2],
        ];
      };
      /* rechthoek in het vlak rond q, λq en P r, zodat alles groot in beeld komt */
      const floor = (S) => {
        const f = (deg * Math.PI) / 180,
          qp = comb(-Math.sin(f), q1, Math.cos(f), q2),
          w = Math.max(0.45, Math.abs(LA.dot(S.rin, qp)) + 0.3),
          L = Math.max(S.lam, LA.dot(S.Aq, S.q)) + 0.35;
        return [
          [-0.35, -w],
          [L, -w],
          [L, w],
          [-0.35, w],
        ].map(([a, c]) => comb(a, S.q, c, qp));
      };
      let pts = [];
      const setPts = () => {
        const S = state(deg);
        pts = [[0, 0, 0], S.Aq, S.lq, S.foot, ...floor(S)];
      };
      let cx = 0,
        cy = 0,
        sc = 1;
      const fit = (keep) => {
        const pp = pts.map(proj),
          xs = pp.map((p) => p[0]),
          ys = pp.map((p) => p[1]);
        const x0 = Math.min(...xs),
          x1 = Math.max(...xs),
          y0 = Math.min(...ys),
          y1 = Math.max(...ys);
        if (!keep)
          sc = Math.min((W - 2 * pad) / (x1 - x0), (Hh - 2 * pad) / (y1 - y0));
        cx = (x0 + x1) / 2;
        cy = (y0 + y1) / 2;
      };
      setPts();
      fit(false);
      const P = (u) => {
        const [a, b] = proj(u);
        return [W / 2 + sc * (a - cx), Hh / 2 - sc * (b - cy)];
      };
      const f1 = (x) => x.toFixed(1);
      const line = (u, w, col, wd, dash) => {
        const [x0, y0] = P(u),
          [x1, y1] = P(w);
        return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" style="stroke:${col};stroke-width:${wd}${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
      };
      const arrow = (u, w, col, lab, wd = 2.4) => {
        const [x0, y0] = P(u),
          [x1, y1] = P(w),
          L = Math.hypot(x1 - x0, y1 - y0);
        if (L < 2) return "";
        const ux = (x1 - x0) / L,
          uy = (y1 - y0) / L,
          hl = Math.min(11, 0.6 * L),
          hx = x1 - hl * ux,
          hy = y1 - hl * uy;
        let g = `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(hx)}" y2="${f1(hy)}" style="stroke:${col};stroke-width:${wd}"/>`;
        g += `<path d="M${f1(x1)},${f1(y1)} L${f1(hx - 0.45 * hl * uy)},${f1(hy + 0.45 * hl * ux)} L${f1(hx + 0.45 * hl * uy)},${f1(hy - 0.45 * hl * ux)}Z" style="fill:${col}"/>`;
        if (lab) {
          const tw = 7 * lab.length;
          let lx = x1 + 8 * ux,
            ly = y1 + 8 * uy + 4;
          const anc = ux >= 0 ? "start" : "end";
          lx =
            anc === "start" ? Math.min(lx, W - 4 - tw) : Math.max(lx, 4 + tw);
          ly = Math.max(14, Math.min(Hh - 4, ly));
          g += `<text x="${f1(lx)}" y="${f1(ly)}" text-anchor="${anc}" style="font-size:13px;font-weight:600;fill:${col};paint-order:stroke;stroke:var(--surface-2);stroke-width:3px">${lab}</text>`;
        }
        return g;
      };
      const draw = () => {
        const S = state(deg),
          O = [0, 0, 0];
        const c = floor(S).map(P);
        let g = `<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;max-width:420px;display:block;margin:0 auto" role="img" aria-label="residu en zijn projectie op de Krylov-ruimte">`;
        g += `<path d="M${c.map(([x, y]) => f1(x) + "," + f1(y)).join(" L")}Z" style="fill:var(--accent);fill-opacity:0.08;stroke:var(--accent);stroke-opacity:0.3"/>`;
        const [px, py] = c[1];
        g += `<text x="${f1(px)}" y="${f1(py + 14)}" text-anchor="middle" style="font-size:12px;fill:var(--accent);opacity:0.8">𝒦₂</text>`;
        /* λq: veelvoud van q, in het vlak */
        g += line(O, S.lq, "var(--accent)", 1.4, "5 4");
        g += arrow(O, S.q, "var(--accent)", "q", 3);
        g += arrow(O, S.Aq, "var(--hot)", "Aq", 2.4);
        /* loodlijn van de punt van Aq naar het vlak */
        g += line(S.Aq, S.foot, "var(--muted)", 1.4, "3 3");
        const nr = LA.norm(S.rin),
          sgn = Math.sign(S.rp) || 1;
        if (nr > 0.04 && Math.abs(S.rp) > 0.04) {
          const a = comb(1, S.foot, -0.12 / nr, S.rin),
            m = comb(1, a, 0.12 * sgn, n3),
            b = comb(1, S.foot, 0.12 * sgn, n3);
          const [ax, ay] = P(a),
            [mx, my] = P(m),
            [bx, by] = P(b);
          g += `<path d="M${f1(ax)},${f1(ay)} L${f1(mx)},${f1(my)} L${f1(bx)},${f1(by)}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>`;
        }
        /* het residu r = Aq − λq loopt van de punt van λq naar de punt van Aq */
        g += arrow(S.lq, S.foot, "var(--ok)", "P r", 3);
        g += arrow(S.lq, S.Aq, "var(--warm)", "r", 2.6);
        const [lx, ly] = P(S.lq);
        g += `<circle cx="${f1(lx)}" cy="${f1(ly)}" r="3.5" style="fill:var(--accent)"/><text x="${f1(lx - 7)}" y="${f1(ly + 15)}" text-anchor="end" style="font-size:13px;font-weight:600;fill:var(--accent);paint-order:stroke;stroke:var(--surface-2);stroke-width:3px">λq</text>`;
        return g + "</svg>";
      };
      const fig = add(root, '<figure class="fig-plot"></figure>');
      const panel = add(
        fig,
        '<div style="position:relative;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 8px"></div>',
      );
      add(
        panel,
        '<span title="Dubbelklik zet de kijkhoek terug" style="position:absolute;top:6px;right:10px;font-size:12px;color:var(--muted)">⟲ sleep om te draaien</span>',
      );
      const pic = add(
        panel,
        '<div style="touch-action:pan-y;cursor:grab;user-select:none;padding-top:8px"></div>',
      );
      const sw = (col, w = 22) =>
        `<svg width="${w}" height="8" style="vertical-align:middle;margin-right:5px"><line x1="1" y1="4" x2="${w - 1}" y2="4" style="stroke:var(${col});stroke-width:3"/></svg>`;
      add(
        panel,
        `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:4px;font-size:12.5px;color:var(--muted)"><span>${sw("--accent")}q en λq</span><span>${sw("--hot")}Aq</span><span>${sw("--warm")}residu r = Aq − λq</span><span>${sw("--ok")}projectie P r op 𝒦₂</span></div>`,
      );
      const ctl = add(
        fig,
        '<div class="controls" style="margin-top:10px"></div>',
      );
      const read = add(
        fig,
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;margin-top:8px;font-family:var(--font-mono);font-size:13px"></div>',
      );
      const show = () => {
        setPts();
        fit(false);
        const S = state(deg),
          nin = LA.norm(S.rin),
          ritz = nin < 5e-3;
        pic.innerHTML = draw();
        read.innerHTML =
          `<span>λ = ${S.lam.toFixed(4)}</span>` +
          `<span style="color:var(--warm)">‖r‖ = ${LA.norm(S.r).toFixed(4)}</span>` +
          `<span style="color:var(--ok)">‖P r‖ = ${nin.toFixed(4)}</span>` +
          (ritz
            ? `<span style="font-family:var(--font-body);font-weight:600;color:var(--ok)">Ritz-vector, λ is een Ritz-waarde</span>`
            : "");
      };
      ui.slider(
        ctl,
        {
          label: "Hoek φ van q, vanaf q₁",
          min: 0,
          max: 180,
          step: 1,
          value: deg,
          fmt: (v) => v + "°",
        },
        (v) => {
          deg = v;
          show();
        },
      );
      let drag = null;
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
        fit(false);
        show();
      });
      const stop = () => {
        drag = null;
        pic.style.cursor = "grab";
      };
      pic.addEventListener("pointerup", stop);
      pic.addEventListener("pointercancel", stop);
      pic.addEventListener("dblclick", () => {
        az = (-25 * Math.PI) / 180;
        el = (28 * Math.PI) / 180;
        fit(false);
        show();
      });
      show();
    }
    add(
      root,
      tex`<div class="prose"><p>Terug naar het algemene geval. Volgens (2.15) is die projectie \(Q_kQ_k^*\), en zo krijg je</p>
$$\begin{aligned}Q_kQ_k^*(A-\lambda I)Q_ky&=0\\ \iff\ Q_k\big(Q_k^*AQ_ky-\lambda y\big)&=0\\ \iff\ \big(Q_k^*AQ_k\big)\,y&=\lambda y.\end{aligned}$$
<p>We moeten dus het eigenwaardenprobleem van de \(k\times k\) matrix \(Q_k^*AQ_k\) oplossen. Een groot voordeel van Arnoldi is dat je die matrix niet meer moet uitrekenen. Vermenigvuldig (9.8) links met \(Q_k^*\). Omdat \(Q_k^*Q_k=I\) en \(Q_k^*q_{k+1}=0\), valt de laatste term weg, en blijft er</p>
$$Q_k^*AQ_k=H_k .$$
<h2>Ritz-waarden</h2>
<p>In de \(k\)-de stap van Algoritme 6 vind je dus benaderingen van k eigenwaarden van \(A\in\mathbb C^{m\times m}\) door alle eigenwaarden van \(H_k\in\mathbb C^{k\times k}\) te berekenen, bijvoorbeeld met het algoritme van §9.2. De elementen van \(H_k\) komen uit het Gram-Schmidt-proces. Deze eigenwaarden heten <b>Ritz-waarden</b>. Merk op dat \(H_k\) voor alle \(1\le k\le m-1\) een deelmatrix is van \(H_{k+1}\). Elke iteratie voegt er een rij en een kolom aan toe. Dit betekent dat de getallen die je al berekend hebt, nooit meer veranderen.</p>
<h2>Een klein voorbeeld</h2>
<p>We gaan verder met \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\). Na één stap is \(H_1=[2.5]\), dus de enige Ritz-waarde is \(2.5\). Na twee stappen heeft \(H_2\) de vorm \(\begin{bmatrix}a&c\\c&a\end{bmatrix}\), met eigenwaarden \(a\pm c\).</p>
$$H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix},\qquad\theta=2.5\pm\tfrac{\sqrt5}2\approx1.382\ \text{ en }\ 3.618$$
<p>De tabel toont alle stappen. De buitenste Ritz-waarden naderen het snelst de buitenste eigenwaarden \(1\) en \(4\). Bij \(k=4\) is \(\mathcal K_4=\mathbb R^4\), en dan zijn de Ritz-waarden exact.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>Ritz-waarden</th><th>\(h_{k+1,k}\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>2.5</td><td>1.1180</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>1.382, 3.618</td><td>0.8944</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>1.068, 2.5, 3.932</td><td>0.6708</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>1, 2, 3, 4</td><td>0</td></tr></tbody></table></div>
<h2>Voorbeeld 9.3</h2>
<p>Neem de diagonaalmatrix hieronder, en voor \(b\) de vector met alle elementen gelijk aan 1. Het spectrum bestaat uit een dichte groep eigenwaarden in \([0,2]\) en twee losse eigenwaarden \(2.5\) en \(3\).</p>
$$A=\operatorname{diag}(0,\,0.01,\,0.02,\dots,1.99,\,2,\,2.5,\,3)\in\mathbb R^{203\times203}$$
<p>De tabel geeft de drie grootste Ritz-waarden, vanaf \(k=3\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>\(\lambda_{k-2}^{(k)}\)</th><th>\(\lambda_{k-1}^{(k)}\)</th><th>\(\lambda_k^{(k)}\)</th></tr></thead><tbody>
${[
  [1, "", "", "1.0172414"],
  [2, "", "0.4630208", "1.6737321"],
  [3, "0.2879595", "1.2830703", "2.2281918"],
  [4, "0.8569504", "1.6886660", "2.8191520"],
  [5, "1.2853930", "1.8716956", "2.9569284"],
  [6, "1.6377214", "2.1094416", "2.9863859"],
  [7, "1.8084728", "2.3914197", "2.9974232"],
  [8, "1.8782509", "2.4814854", "2.9997497"],
  [9, "1.9163200", "2.4971726", "2.9999807"],
  [10, "1.9397762", "2.4995774", "2.9999986"],
]
  .map(
    (r) =>
      `<tr><td style="text-align:left;font-family:inherit">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`,
  )
  .join("")}
</tbody></table></div>
<p>De grootste Ritz-waarde nadert snel \(3\), de tweede nadert \(2.5\), en de derde schuift naar de rand van de groep bij \(2\). In de tiende stap los je een eigenwaardenprobleem van \(10\times10\) op, terwijl het oorspronkelijke probleem dimensie 203 heeft.</p>
<p>De tabel toont enkel de drie grootste Ritz-waarden. Bij \(k\le3\) zijn dat alle Ritz-waarden, want \(H_k\) heeft er dan maar \(k\). Ook de kleinste Ritz-waarde loopt naar de rand van het spectrum, hier \(0\). Na tien stappen is ze \(0.027\). Dat gaat trager, omdat \(0\) midden in een dichte groep eigenwaarden ligt. De losse eigenwaarden \(3\) en \(2.5\) liggen ver van de rest, en die vind je het snelst.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom hoef je \\(Q_k^*AQ_k\\) bij Arnoldi niet uit te rekenen?",
      opts: [
        "Omdat die matrix gelijk is aan \\(H_k\\), waarvan Gram-Schmidt de elementen al berekend heeft",
        "Omdat \\(Q_k\\) unitair is, zodat \\(Q_k^*AQ_k=A\\)",
        "Omdat we enkel de grootste eigenwaarde nodig hebben",
      ],
      correct: 0,
      why: "Dat volgt uit (9.8) na vermenigvuldiging met \\(Q_k^*\\). De matrix \\(Q_k\\) is \\(m\\times k\\), dus \\(Q_k^*AQ_k\\) is een kleine \\(k\\times k\\) matrix.",
    });
  },
});
