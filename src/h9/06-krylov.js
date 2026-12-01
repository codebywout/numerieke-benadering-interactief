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
      const snap = (line, note, v, hl, comp, ex) =>
        trace.push({
          line,
          note,
          H: LA.clone(Hm),
          Q: Qc.map((q) => q.map((x) => (Math.abs(x) < 1e-12 ? 0 : x))),
          v: v ? v.slice() : null,
          hl,
          comp: comp || null,
          ...(ex || {}),
        });
      snap(
        1,
        "We nemen A = diag(1, 2, 3) en b = [1 1 1]ᵀ, zodat je alles in drie dimensies ziet. De eerste basisvector q₁ is b, genormaliseerd.",
        null,
        null,
      );
      for (let j = 0; j < K; j++) {
        let v = LA.matvec(A, Qc[j]);
        snap(
          3,
          `Vermenigvuldig q${j + 1} met A. Dat geeft de kandidaat v${j + 1}, in oranje.`,
          v,
          null,
          null,
          { j },
        );
        for (let i = 0; i <= j; i++) {
          const h = LA.dot(Qc[i], v);
          Hm[i][j] = h;
          snap(
            5,
            `h${i + 1}${j + 1} is de component van v${j + 1} volgens q${i + 1}. Laat je vanuit de punt van v${j + 1} een loodlijn neer op q${i + 1}, dan kom je uit bij de groene vector h${i + 1}${j + 1} q${i + 1}.`,
            v,
            [i, j],
            Qc[i].map((t) => h * t),
            { j, i, h },
          );
          const old = v;
          v = LA.axpy(-h, Qc[i], v);
          snap(
            6,
            `Trek die component af. De groene pijl −h${i + 1}${j + 1} q${i + 1} brengt de oude v${j + 1} (vaag) naar de nieuwe. Die staat loodrecht op q${i + 1}, zie het hoekje.`,
            v,
            null,
            null,
            { j, i, h, old },
          );
        }
        const h = LA.norm(v);
        Hm[j + 1][j] = h;
        snap(
          8,
          `h${j + 2}${j + 1} is de lengte van wat overblijft. Hier is dat ${h.toFixed(4)}.`,
          v,
          [j + 1, j],
          null,
          { j, len: h },
        );
        Qc.push(v.map((t) => t / h));
        snap(
          9,
          `Normaliseer. De nieuwe vector q${j + 2} heeft lengte 1, staat loodrecht op de vorige en breidt de basis uit.`,
          null,
          null,
          null,
          { nieuw: j + 1 },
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
      /* vaste schaal, passend voor de standaardkijkhoek; bij elke kijkhoek wordt opnieuw gecentreerd */
      const W = 320,
        Hh = 260,
        pad = 22;
      const proj = (u) => [
        u[0] * Math.cos(az) + u[1] * Math.sin(az),
        -Math.sin(el) * Math.sin(az) * u[0] +
          Math.sin(el) * Math.cos(az) * u[1] +
          Math.cos(el) * u[2],
      ];
      let cx = 0,
        cy = 0,
        sc = 1;
      const fit = (keep) => {
        const pp = pts.map(proj),
          xs = pp.map((p) => p[0]),
          ys = pp.map((p) => p[1]),
          x0 = Math.min(...xs),
          x1 = Math.max(...xs),
          y0 = Math.min(...ys),
          y1 = Math.max(...ys);
        if (!keep)
          sc = Math.min((W - 2 * pad) / (x1 - x0), (Hh - 2 * pad) / (y1 - y0));
        cx = (x0 + x1) / 2;
        cy = (y0 + y1) / 2;
      };
      fit(false);
      const P = (u) => {
        const [a, b] = proj(u);
        return [W / 2 + sc * (a - cx), Hh / 2 - sc * (b - cy)];
      };
      const sub = (n) => String.fromCharCode(0x2080 + n);
      const f1 = (x) => x.toFixed(1);
      /* pijl van punt s naar punt u in ℝ³ */
      const arrow = (u, col, lab, o = {}) => {
        const [x0, y0] = P(o.from || [0, 0, 0]),
          [x1, y1] = P(u),
          dx = x1 - x0,
          dy = y1 - y0,
          L = Math.hypot(dx, dy);
        if (L < 1e-6) return "";
        const w = o.w || 2.4,
          hl = 7 + 1.5 * w,
          ux = dx / L,
          uy = dy / L,
          hx = x1 - hl * ux,
          hy = y1 - hl * uy,
          op = o.op || 1;
        let g = `<g style="opacity:${op}"><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(hx)}" y2="${f1(hy)}" style="stroke:${col};stroke-width:${w}${o.dash ? ";stroke-dasharray:5 4" : ""}"/>`;
        g += `<path d="M${f1(x1)},${f1(y1)} L${f1(hx - 0.5 * hl * uy)},${f1(hy + 0.5 * hl * ux)} L${f1(hx + 0.5 * hl * uy)},${f1(hy - 0.5 * hl * ux)}Z" style="fill:${col}"/>`;
        if (lab) {
          /* label naast de punt, maar altijd binnen de tekening */
          const tw = 7.2 * lab.length;
          let lx = o.mid ? (x0 + x1) / 2 - 12 * uy : x1 + 8 * ux,
            ly = o.mid ? (y0 + y1) / 2 + 12 * ux : y1 + 8 * uy;
          const anc = o.mid ? "middle" : lx >= x1 ? "start" : "end";
          if (anc === "start") lx = Math.min(lx, W - 4 - tw);
          if (anc === "end") lx = Math.max(lx, 4 + tw);
          ly = Math.max(12, Math.min(Hh - 8, ly));
          g += `<text x="${f1(lx)}" y="${f1(ly + 4)}" text-anchor="${anc}" style="font-size:13px;font-weight:600;fill:${col};paint-order:stroke;stroke:var(--surface-2);stroke-width:3px">${lab}</text>`;
        }
        return g + "</g>";
      };
      const seg = (u, w, col, dash) => {
        const [x0, y0] = P(u),
          [x1, y1] = P(w);
        return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" style="stroke:${col};stroke-width:1.3${dash ? ";stroke-dasharray:3 3" : ""}"/>`;
      };
      const axis = (u, lab) => {
        const [x1, y1] = P(u);
        return (
          seg(
            u.map((t) => -0.4 * t),
            u,
            "var(--line)",
          ) +
          `<text x="${f1(x1 + 4)}" y="${f1(y1 + 4)}" style="font-size:11px;fill:var(--muted)">${lab}</text>`
        );
      };
      /* hoekje dat aangeeft dat u loodrecht staat op w */
      const rightAngle = (u, w, col) => {
        const s = 0.18,
          a = u.map((t) => (s * t) / LA.norm(u)),
          c = w.map((t) => (s * t) / LA.norm(w)),
          m = a.map((t, k) => t + c[k]);
        const [ax, ay] = P(a),
          [mx, my] = P(m),
          [cx, cy] = P(c);
        return `<path d="M${f1(ax)},${f1(ay)} L${f1(mx)},${f1(my)} L${f1(cx)},${f1(cy)}" style="fill:none;stroke:${col};stroke-width:1.4"/>`;
      };
      /* het vlak opgespannen door q₁ en q₂, als licht parallellogram */
      const plane = (q1, q2) => {
        const c = [
          [1, 1],
          [1, -1],
          [-1, -1],
          [-1, 1],
        ].map(([p, r]) => P(q1.map((t, k) => 0.7 * (p * t + r * q2[k]))));
        return `<path d="M${c.map(([x, y]) => f1(x) + "," + f1(y)).join(" L")}Z" style="fill:var(--accent);fill-opacity:0.07;stroke:var(--accent);stroke-opacity:0.25;stroke-width:1"/>`;
      };
      const draw3 = (t) => {
        let g = `<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;max-width:420px;display:block;margin:0 auto" role="img" aria-label="vectoren van Arnoldi in drie dimensies">`;
        if (t.Q.length === 2) g += plane(t.Q[0], t.Q[1]);
        g += axis(AX[0], "e₁") + axis(AX[1], "e₂") + axis(AX[2], "e₃");
        const vl = t.j !== undefined ? "v" + sub(t.j + 1) : "v";
        t.Q.forEach((q, k) => {
          const actief = t.i === k;
          g += arrow(q, "var(--accent)", "q" + sub(k + 1), {
            w: actief || t.nieuw === k ? 3.4 : 2.2,
            op: t.i !== undefined && !actief ? 0.45 : 1,
          });
        });
        if (t.line === 5) {
          g += seg(t.v, t.comp, "var(--ok)", true);
          g += arrow(
            t.comp,
            "var(--ok)",
            "h" + sub(t.i + 1) + sub(t.j + 1) + "q" + sub(t.i + 1),
            { w: 2.6 },
          );
        }
        if (t.line === 6) {
          g += arrow(t.old, "var(--warm)", "", { op: 0.3 });
          g += arrow(t.v, "var(--ok)", "", { from: t.old, w: 2.2, dash: true });
          g += rightAngle(t.v, t.Q[t.i], "var(--text, #333)");
        }
        const st =
          t.line === 1
            ? "start"
            : t.i !== undefined
              ? `j = ${t.j + 1}   i = ${t.i + 1}`
              : t.nieuw !== undefined
                ? `j = ${t.nieuw}`
                : `j = ${t.j + 1}`;
        g += `<text x="6" y="14" style="font-family:var(--font-mono);font-size:12px;fill:var(--muted);white-space:pre">${st}</text>`;
        if (t.v)
          g += arrow(
            t.v,
            "var(--warm)",
            t.line === 8 ? `‖${vl}‖ = ${t.len.toFixed(3)}` : vl,
            { w: 2.8 },
          );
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
      const grid = add(
        box,
        '<div class="split" style="align-items:stretch"></div>',
      );
      grid.appendChild(algo);
      const wrap = add(
        grid,
        '<div style="position:relative;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px 8px 10px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between"></div>',
      );
      add(
        wrap,
        '<span title="Dubbelklik zet de kijkhoek terug" style="position:absolute;top:6px;right:10px;font-size:12px;color:var(--muted)">⟲ sleep om te draaien</span>',
      );
      const pic = add(
        wrap,
        '<div title="Sleep om te draaien, dubbelklik om terug te zetten" style="touch-action:none;cursor:grab;user-select:none;padding-top:8px"></div>',
      );
      add(
        wrap,
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:6px;font-size:12.5px;color:var(--muted)"><span><svg width="22" height="8" style="vertical-align:middle;margin-right:5px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:var(--accent);stroke-width:2.6"/></svg>basis q</span><span><svg width="22" height="8" style="vertical-align:middle;margin-right:5px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:var(--warm);stroke-width:2.6"/></svg>kandidaat v</span><span><svg width="22" height="8" style="vertical-align:middle;margin-right:5px"><line x1="1" y1="4" x2="21" y2="4" style="stroke:var(--ok);stroke-width:2.6;stroke-dasharray:4 3"/></svg>component h q</span><span><span style="display:inline-block;width:14px;height:10px;margin-right:5px;vertical-align:middle;background:var(--accent-soft);border:1px solid var(--accent);opacity:0.6"></span>vlak van q₁ en q₂</span></div>',
      );
      let cur = null,
        drag = null,
        tween = 0;
      pic.addEventListener("pointerdown", (e) => {
        drag = [e.clientX, e.clientY];
        pic.setPointerCapture(e.pointerId);
        pic.style.cursor = "grabbing";
      });
      pic.addEventListener("pointermove", (e) => {
        if (!drag || !cur) return;
        az -= (e.clientX - drag[0]) * 0.01;
        el = Math.max(-1.5, Math.min(1.5, el + (e.clientY - drag[1]) * 0.01));
        drag = [e.clientX, e.clientY];
        fit(true);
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
        fit(true);
        pic.innerHTML = draw3(cur);
      });
      const mats = add(
        box,
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin-top:14px;padding:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);align-items:flex-start;overflow-x:auto"></div>',
      );
      ui.stepper(
        box,
        trace.length,
        (i) => {
          const t = trace[i];
          algo.highlight(t.line);
          /* laat v vloeiend van de vorige naar de nieuwe stand bewegen */
          const prev = cur;
          cur = t;
          cancelAnimationFrame(tween);
          if (
            prev &&
            prev !== t &&
            prev.v &&
            t.v &&
            Math.abs(i - trace.indexOf(prev)) === 1
          ) {
            const t0 = performance.now(),
              step = (now) => {
                const s = Math.min(1, (now - t0) / 380),
                  e = s * s * (3 - 2 * s);
                pic.innerHTML = draw3({
                  ...t,
                  v: prev.v.map((x, k) => x + e * (t.v[k] - x)),
                });
                if (s < 1) tween = requestAnimationFrame(step);
              };
            tween = requestAnimationFrame(step);
          } else pic.innerHTML = draw3(t);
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
<h2>Arnoldi in actie</h2>
<p>Met de drie demo's hieronder probeer je Algoritme 6 zelf uit. De eerste rekent een kleine matrix stap voor stap door. De tweede toont de Hessenberg-structuur bij een grotere matrix. De derde toont waarom Arnoldi \(Aq_j\) gebruikt en niet \(A^jb\).</p></div>`,
    );
    /* Arnoldi met herorthogonalisatie; stopt bij afbraak (h_{j+1,j} ≈ 0) */
    const arnoldiRun = (A, b, K) => {
      const Q = [LA.scale(b, 1 / LA.norm(b))],
        H = LA.zeros(K + 1, K);
      let k = 0,
        brk = false;
      for (let j = 0; j < K; j++) {
        let v = LA.matvec(A, Q[j]);
        for (let pass = 0; pass < 2; pass++)
          for (let i = 0; i <= j; i++) {
            const h = LA.dot(Q[i], v);
            H[i][j] += h;
            v = LA.axpy(-h, Q[i], v);
          }
        const h = LA.norm(v);
        k = j + 1;
        if (h < 1e-10 * (1 + Math.abs(H[j][j]))) {
          H[j + 1][j] = 0;
          brk = true;
          break;
        }
        H[j + 1][j] = h;
        Q.push(LA.scale(v, 1 / h));
      }
      return { Q, H, k, brk };
    };
    const fmtE = (x) => (x < 1e-13 ? "≈ 0" : "= " + x.toExponential(1));

    /* demo 1: kleine matrix, zelf A, b en k kiezen */
    {
      const MATS = {
        diag: {
          t: "A = diag(1, 2, 3, 4)",
          A: [
            [1, 0, 0, 0],
            [0, 2, 0, 0],
            [0, 0, 3, 0],
            [0, 0, 0, 4],
          ],
        },
        tri: {
          t: "symmetrisch, tridiagonaal",
          A: [
            [2, -1, 0, 0],
            [-1, 2, -1, 0],
            [0, -1, 2, -1],
            [0, 0, -1, 2],
          ],
        },
        ns: {
          t: "niet-symmetrisch",
          A: [
            [4, 1, 0, 2],
            [1, 3, 1, 0],
            [0, 2, 2, 1],
            [1, 0, 1, 1],
          ],
        },
      };
      const BS = { e: [1, 1, 1, 1], p: [1, 1, 0, 0], u: [1, 0, 0, 0] };
      let mk = "diag",
        bk = "e",
        K = 2;
      const d = ui.demo(root, "Demo 1", "Arnoldi op een 4×4-matrix");
      const ctl = add(d, '<div class="controls"></div>');
      const out = add(d, "<div></div>");
      const show = () => {
        const A = MATS[mk].A,
          R = arnoldiRun(A, BS[bk], K),
          k = R.k,
          Ht = R.H.slice(0, R.brk ? k : k + 1).map((r) => r.slice(0, k)),
          Qk1 = R.brk ? R.Q.slice(0, k) : R.Q.slice(0, k + 1),
          Qk = R.Q.slice(0, k);
        /* controles: orthonormaliteit en (9.8) */
        const QtQ = Qk1.map((x) => Qk1.map((y) => LA.dot(x, y)));
        const ortho = Math.max(
          ...QtQ.flatMap((r, i) =>
            r.map((v, j) => Math.abs(v - (i === j ? 1 : 0))),
          ),
        );
        let rec = 0;
        for (let j = 0; j < k; j++) {
          let w = LA.matvec(A, Qk[j]);
          for (let i = 0; i < Qk1.length; i++)
            w = LA.axpy(-Ht[i][j], Qk1[i], w);
          rec = Math.max(rec, LA.norm(w));
        }
        const sym = A.every((r, i) => r.every((v, j) => v === A[j][i]));
        let html =
          '<div style="display:flex;flex-wrap:wrap;gap:12px 28px;align-items:flex-start;justify-content:center;overflow-x:auto">';
        html += ui.matrix(Ht, {
          d: 4,
          label: R.brk ? `H<sub>${k}</sub> =` : `H̃<sub>${k}</sub> =`,
          cls: (r, c) => (r === c + 1 ? "chg" : r > c + 1 ? "zero dim" : ""),
        });
        html += ui.matrix(LA.T(Qk1), {
          d: 4,
          label: `Q<sub>${Qk1.length}</sub> =`,
        });
        html += "</div>";
        html +=
          '<div style="display:flex;flex-wrap:wrap;gap:6px 26px;justify-content:center;margin-top:10px;font-family:var(--font-mono);font-size:13px">';
        html += `<span>max |QᵀQ − I| ${fmtE(ortho)}</span><span>‖AQ<sub>k</sub> − Q<sub>k+1</sub>H̃<sub>k</sub>‖ ${fmtE(rec)}</span></div>`;
        const notes = [];
        if (R.brk && k < K)
          notes.push(
            `Afbraak na ${k} ${k === 1 ? "stap" : "stappen"}. Daar is h<sub>${k + 1},${k}</sub> = 0, dus A q<sub>${k}</sub> ligt al in 𝒦<sub>${k}</sub>. De Krylov-ruimte is invariant en groeit niet meer.`,
          );
        else if (R.brk)
          notes.push(
            `h<sub>${k + 1},${k}</sub> = 0. Dat is de gelukkige afbraak, want 𝒦<sub>${k}</sub> is invariant.`,
          );
        if (sym && k > 1)
          notes.push(
            "A is symmetrisch, dus H is ook symmetrisch en zelfs tridiagonaal.",
          );
        if (!sym && k > 2)
          notes.push(
            "A is niet symmetrisch, dus boven de diagonaal staan ook getallen buiten de eerste bovendiagonaal.",
          );
        if (notes.length)
          html += `<p style="margin:10px 0 0;text-align:center;font-size:14px">${notes.join(" ")}</p>`;
        out.innerHTML = html;
      };
      ui.select(
        ctl,
        "Matrix",
        Object.entries(MATS).map(([v, o]) => ({ v, t: o.t })),
        (v) => {
          mk = v;
          show();
        },
        mk,
      );
      ui.select(
        ctl,
        "Startvector b",
        [
          { v: "e", t: "[1 1 1 1]ᵀ" },
          { v: "p", t: "[1 1 0 0]ᵀ" },
          { v: "u", t: "[1 0 0 0]ᵀ" },
        ],
        (v) => {
          bk = v;
          show();
        },
        bk,
      );
      ui.slider(
        ctl,
        { label: "Aantal stappen k", min: 1, max: 4, step: 1, value: K },
        (v) => {
          K = v;
          show();
        },
      );
      show();
    }

    /* demo 2: Hessenberg-structuur bij een 10×10-matrix */
    {
      const n = 10;
      let seed = 7;
      const rnd = () =>
        ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
      const B = Array.from({ length: n }, () => Array.from({ length: n }, rnd));
      const MS = {
        ns: B,
        sym: B.map((r, i) => r.map((v, j) => (v + B[j][i]) / 2)),
      };
      const b = Array.from({ length: n }, rnd);
      let mk = "ns",
        K = 6;
      const d = ui.demo(root, "Demo 2", "De vorm van H bij een 10×10-matrix");
      const ctl = add(d, '<div class="controls"></div>');
      const out = add(d, '<div style="overflow-x:auto"></div>');
      const show = () => {
        const R = arnoldiRun(MS[mk], b, K),
          k = R.k,
          H = R.H.slice(0, k + 1).map((r) => r.slice(0, k)),
          mx = Math.max(...H.flat().map(Math.abs)),
          cs = 30;
        let nz = 0,
          g = `<svg viewBox="0 0 ${k * cs + 40} ${(k + 1) * cs + 26}" style="width:100%;max-width:${k * cs + 40}px;display:block;margin:0 auto" role="img" aria-label="patroon van de Hessenberg-matrix">`;
        H.forEach((r, i) =>
          r.forEach((v, j) => {
            const z = Math.abs(v) < 1e-10;
            if (!z) nz++;
            const op = z ? 0 : 0.15 + 0.85 * Math.min(1, Math.abs(v) / mx);
            const col = i === j + 1 ? "var(--warm)" : "var(--accent)";
            g += `<rect x="${30 + j * cs}" y="${16 + i * cs}" width="${cs - 3}" height="${cs - 3}" rx="3" style="fill:${z ? "var(--surface-2)" : col};fill-opacity:${z ? 1 : op.toFixed(2)};stroke:var(--line)"/>`;
            if (z)
              g += `<text x="${30 + j * cs + (cs - 3) / 2}" y="${16 + i * cs + cs / 2 + 2}" text-anchor="middle" style="font-size:11px;fill:var(--muted)">0</text>`;
          }),
        );
        for (let j = 0; j < k; j++)
          g += `<text x="${30 + j * cs + (cs - 3) / 2}" y="11" text-anchor="middle" style="font-size:10px;fill:var(--muted)">${j + 1}</text>`;
        for (let i = 0; i <= k; i++)
          g += `<text x="22" y="${16 + i * cs + cs / 2 + 2}" text-anchor="end" style="font-size:10px;fill:var(--muted)">${i + 1}</text>`;
        g += "</svg>";
        const tot = (k + 1) * k;
        out.innerHTML =
          g +
          `<p style="margin:8px 0 0;text-align:center;font-size:14px">H̃<sub>${k}</sub> is een ${k + 1}×${k}-matrix met ${nz} van de ${tot} elementen verschillend van nul. De oranje vakjes zijn de subdiagonaal h<sub>j+1,j</sub>. ${
            mk === "sym"
              ? "Omdat A symmetrisch is, blijven enkel drie diagonalen over."
              : "Onder de subdiagonaal staan altijd nullen."
          }</p>`;
      };
      ui.select(
        ctl,
        "Matrix",
        [
          { v: "ns", t: "willekeurig" },
          { v: "sym", t: "willekeurig en symmetrisch" },
        ],
        (v) => {
          mk = v;
          show();
        },
        mk,
      );
      ui.slider(
        ctl,
        { label: "Aantal stappen k", min: 1, max: 9, step: 1, value: K },
        (v) => {
          K = v;
          show();
        },
      );
      show();
    }

    /* demo 3: A^{j}b wordt bijna afhankelijk, Aq_j niet */
    {
      let n = 30;
      const d = ui.demo(root, "Demo 3", "Waarom Aqⱼ en niet Aʲb");
      const ctl = add(d, '<div class="controls"></div>');
      const out = add(d, "<div></div>");
      const show = () => {
        const A = Array.from({ length: n }, (_, i) =>
            Array.from({ length: n }, (_, j) => (i === j ? i + 1 : 0)),
          ),
          b = Array.from({ length: n }, () => 1),
          K = Math.min(18, n - 1),
          R = arnoldiRun(A, b, K);
        const pw = [],
          ar = [];
        let x = b.slice();
        for (let j = 1; j <= R.k; j++) {
          /* kandidaat A^j b: welk deel staat loodrecht op 𝒦_j? */
          x = LA.matvec(A, x);
          let w = x.slice();
          for (let pass = 0; pass < 2; pass++)
            for (let i = 0; i < j; i++)
              w = LA.axpy(-LA.dot(R.Q[i], w), R.Q[i], w);
          pw.push([j, LA.norm(w) / LA.norm(x)]);
          /* kandidaat A q_j */
          const v = LA.matvec(A, R.Q[j - 1]);
          ar.push([j, R.H[j][j - 1] / LA.norm(v)]);
        }
        out.innerHTML =
          ui.plot({
            x: [1, R.k],
            xticks: Array.from({ length: R.k }, (_, i) => i + 1).filter(
              (j) => R.k <= 10 || j % 2 === 1,
            ),
            width: 560,
            y: [1e-16, 1],
            ylog: true,
            xlabel: "stap j",
            ylabel: "nieuw deel",
            aria: "deel van de kandidaat dat loodrecht staat op de Krylov-ruimte",
            series: [
              {
                pts: pw,
                color: "var(--hot)",
                marker: true,
                label: "kandidaat Aʲb",
              },
              {
                pts: ar,
                color: "var(--accent)",
                marker: true,
                label: "kandidaat Aqⱼ (Arnoldi)",
              },
            ],
          }) +
          `<p style="margin:6px 0 0;text-align:center;font-size:14px">Verticaal staat welk deel van de kandidaat loodrecht staat op 𝒦<sub>j</sub>, relatief t.o.v. zijn lengte. Bij A<sup>j</sup>b is dat na ${R.k} stappen ongeveer 10<sup>${Math.round(Math.log10(pw[pw.length - 1][1]))}</sup>. Bijna alles valt dan weg bij het aftrekken, en zo verlies je cijfers. Bij Aq<sub>j</sub> blijft het nieuwe deel groot.</p>`;
      };
      ui.select(
        ctl,
        "A = diag(1, …, n) met n =",
        [10, 30, 100].map((v) => ({ v, t: String(v) })),
        (v) => {
          n = +v;
          show();
        },
        n,
      );
      show();
    }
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
