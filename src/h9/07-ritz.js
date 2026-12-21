/* =====================================================================
   Hoofdstuk 9 · stap 7: Benaderen van eigenwaarden (§9.1.3.2)
   ===================================================================== */

/* figuur: alle Ritz-waarden van Voorbeeld 9.3 per iteratie */
function fig93() {
  const R = getRitz93(), pts = [];
  for (let k = 1; k <= 10; k++) R.sets[k].forEach((r) => pts.push([r, k]));
  const lijn = (z, label) => ({ pts: [[z, 0.5], [z, 10.5]], color: "var(--warm)", dash: "5 4", width: 1.6, label });
  return ui.plot({
    x: [-0.1, 3.2],
    y: [0.5, 10.5],
    width: 640,
    height: 270,
    xlabel: "z",
    ylabel: "k",
    aria: "Ritz-waarden per iteratie k; de grootste nadert snel 3 en de tweede nadert 2.5",
    series: [
      lijn(2.5, "eigenwaarden 2.5 en 3"),
      lijn(3),
      { pts, noLine: true, marker: true, r: 4, color: "var(--accent)", label: "Ritz-waarden" },
    ],
  });
}

lessons.push({
  id: "h9-ritz",
  title: "Eigenwaarden benaderen: Ritz-waarden",
  lead: "Hoe haal je eigenwaarden uit de Krylov-ruimte? Je lost een klein eigenwaardenprobleem op met de matrix \\(H_k\\), die Arnoldi al gratis oplevert.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Wat we zoeken</h2>
<p>In de \(k\)-de iteratie zoeken we een benaderend eigenpaar \((\lambda,q)\) met \(q\in\mathcal K_k(A,b)\). Schrijf \(q\) in de basis van Arnoldi.</p>
$$q=y_1q_1+\dots+y_kq_k=Q_ky,\qquad y\in\mathbb C^k$$
<p>Het <b>residu</b> moet dan bijna nul zijn.</p>
$$r(\lambda,y)=(A-\lambda I)Q_ky\approx0$$
<h2>Het residu loodrecht op de Krylov-ruimte</h2>
<p>\(r=0\) eisen is veel te streng. Dan zou \(Aq=\lambda q\) in \(\mathcal K_k\) moeten liggen, en meestal steekt \(Aq\) eruit in de richting van \(q_{k+1}\). Dat stuk kan je binnen de ruimte niet wegwerken. Het stuk van het residu dat in \(\mathcal K_k\) ligt wel. We eisen dus dat die projectie nul is.</p>
$$P_{\langle q_1,\dots,q_k\rangle}\,r(\lambda,y)=0$$
<p>In de figuur is \(A=\operatorname{diag}(1,2,3)\), \(b=[1\ 1\ 1]^T\) en \(k=2\), dus \(\mathcal K_2\) is een vlak. Draai \(q\) in dat vlak tot de groene pijl \(Pr\) verdwijnt. Dat gebeurt bij \(45^\circ\) en \(135^\circ\). Daar is \(\lambda=2.82\) en \(\lambda=1.18\), een benadering van de eigenwaarden \(3\) en \(1\).</p></div>`,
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
      tex`<div class="prose"><h2>Een klein eigenwaardenprobleem</h2>
<p>Volgens (2.15) is de projectie \(Q_kQ_k^*\). De eis wordt</p>
$$\begin{aligned}Q_kQ_k^*(A-\lambda I)Q_ky&=0\\ \iff\ Q_k\big(Q_k^*AQ_ky-\lambda y\big)&=0\\ \iff\ \big(Q_k^*AQ_k\big)\,y&=\lambda y.\end{aligned}$$
<p>De matrix \(Q_k^*AQ_k\) moet je niet meer uitrekenen. Vermenigvuldig (9.8) links met \(Q_k^*\). Omdat \(Q_k^*Q_k=I\) en \(Q_k^*q_{k+1}=0\), blijft er</p>
$$Q_k^*AQ_k=H_k .$$
<h2>Ritz-waarden</h2>
<p>In de \(k\)-de stap van Algoritme 6 zijn de \(k\) eigenwaarden van \(H_k\) dus benaderingen van eigenwaarden van \(A\). Ze heten <b>Ritz-waarden</b>. Je berekent ze bijvoorbeeld met het algoritme van §9.2.</p>
<p>\(H_k\) is telkens een deelmatrix van \(H_{k+1}\). Elke iteratie voegt één rij en één kolom toe, en wat er al stond verandert niet meer.</p>
<h2>Een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(A=\operatorname{diag}(1,2,3,4)\) en \(b=[1\ 1\ 1\ 1]^T\).</p>
<h4>1. Na één stap</h4>
<p>\(H_1=[2.5]\), dus de enige Ritz-waarde is \(2.5\).</p>
<h4>2. Na twee stappen</h4>
$$H_2=\begin{bmatrix}2.5&\sqrt5/2\\\sqrt5/2&2.5\end{bmatrix},\qquad\lambda=2.5\pm\tfrac{\sqrt5}2\approx1.382\ \text{ en }\ 3.618$$
<h4>3. Ga verder tot \(k=4\)</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>Ritz-waarden</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>2.5</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>1.382, 3.618</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>1.068, 2.5, 3.932</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>1, 2, 3, 4</td></tr></tbody></table></div>
<p><b>Besluit.</b> De buitenste Ritz-waarden naderen het snelst de buitenste eigenwaarden \(1\) en \(4\). Bij \(k=4\) is \(\mathcal K_4\) de hele ruimte, en zijn ze exact.</p>`),
    );
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.3</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(b\in\mathbb R^{203}\) met alle elementen gelijk aan 1, en een matrix met een dichte groep eigenwaarden in \([0,2]\) en twee losse eigenwaarden \(2.5\) en \(3\).</p>
$$A=\operatorname{diag}(0,\,0.01,\,0.02,\dots,1.99,\,2,\,2.5,\,3)\in\mathbb R^{203\times203}$$
<h4>1. De drie grootste Ritz-waarden per iteratie</h4>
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
<h4>2. Alle Ritz-waarden in beeld</h4>
<figure class="fig-plot">${fig93()}<figcaption>Elke rij toont de Ritz-waarden van één iteratie.</figcaption></figure>
<p><b>Besluit.</b> De losse eigenwaarden \(3\) en \(2.5\) vind je het snelst. In stap 10 los je daarvoor een probleem van \(10\times10\) op, terwijl het oorspronkelijke probleem dimensie 203 heeft.</p>`),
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
