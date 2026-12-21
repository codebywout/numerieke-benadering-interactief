/* =====================================================================
   Hoofdstuk 9 · gemeenschappelijke data en hulpmiddelen
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   Leerstof volgens de cursustekst; nummering identiek aan de cursus.
   ===================================================================== */

const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const B = ui.box, P = ui.proof, V = ui.example;

/* ---------- voorbeelden uit de cursus ---------- */
const A91 = [[1, .5, 2], [2, 0, 3], [-1, 2, 4]];
const L91 = [5.060943046, -0.862636908, 0.801693862];
const D93 = []; for (let i = 0; i <= 200; i++) D93.push(i * 0.01); D93.push(2.5, 3);
const diagOp = d => x => x.map((v, i) => d[i] * v);
/* Ritz-waarden voor Voorbeeld 9.3 (berekend bij eerste gebruik) */
let ritz93 = null;
function getRitz93() {
  if (ritz93) return ritz93;
  const K = 40, b = new Array(D93.length).fill(1);
  const { H } = LA.arnoldi(diagOp(D93), b, K);
  const alpha = [], beta = [];
  for (let j = 0; j < K; j++) { alpha.push(H[j][j]); beta.push(H[j + 1][j]); }
  const sets = [null];
  for (let k = 1; k <= K; k++) {
    const T = LA.zeros(k, k);
    for (let i = 0; i < k; i++) { T[i][i] = alpha[i]; if (i < k - 1) { T[i][i + 1] = beta[i]; T[i + 1][i] = beta[i]; } }
    sets.push(LA.eigSym(T));
  }
  ritz93 = { alpha, beta, sets, K, H };
  return ritz93;
}

const lessons = [];

/* één speler met een keuze uit voorbeelden, in plaats van meerdere spelers onder elkaar
   opts: [{ t: naam, A: matrix, b: startvector, n: waar je op moet letten }] */
function arnKeuze(parent, opts, mode) {
  const ctl = add(parent, '<div class="controls arn-keuze"></div>'), note = add(parent, '<p class="arn-note"></p>'), host = add(parent, '<div></div>');
  const toon = (i) => {
    const o = opts[i];
    if (window.MathJax && MathJax.typesetClear) MathJax.typesetClear([note]);
    note.innerHTML = o.n; host.innerHTML = '';
    arnPlayer(host, o.A, o.b, mode);
  };
  ui.select(ctl, 'Voorbeeld', opts.map((o, i) => ({ v: i, t: o.t })), (v) => { toon(+v); ui.typeset(note); }, 0);
  toon(0);
}

/* speler: Algoritme 6 (Arnoldi) of 7 (Lanczos) regel per regel op een 3×3-matrix, met een 3D-tekening */
function arnPlayer(parent, A, b, mode = "arnoldi") {
      const K = 2,
        trace = [],
        Hm = LA.zeros(K + 1, K),
        Qc = [b.map((t) => t / LA.norm(b))];
      const snap = (line, note, v, hl, comp, ex) =>
        trace.push({
          line,
          note,
          H: LA.clone(Hm),
          Q: Qc.map((q) => q.map((x) => (Math.abs(x) < 1e-12 ? 0 : x))),
          v: v ? v.map((x) => (Math.abs(x) < 1e-12 ? 0 : x)) : null,
          hl,
          comp: comp || null,
          ...(ex || {}),
        });
      if (mode === "lanczos") {
        snap(1, "", null, null, null, { kind: "start" });
        let v = LA.matvec(A, Qc[0]);
        snap(2, "", v, null, null, { j: 0 });
        let h = LA.dot(Qc[0], v);
        Hm[0][0] = h;
        snap(3, "", v, [0, 0], Qc[0].map((t) => h * t), { j: 0, i: 0, kind: "comp" });
        let old = v;
        v = LA.axpy(-h, Qc[0], v);
        snap(4, "", v, null, null, { j: 0, i: 0, old, kind: "sub" });
        h = LA.norm(v);
        Hm[1][0] = h;
        snap(5, "", v, [1, 0], null, { j: 0, len: h, kind: "len" });
        if (h < 1e-12) trace[trace.length - 1].brk = true;
        else {
          Qc.push(v.map((t) => t / h));
          snap(6, "", null, null, null, { nieuw: 1 });
          for (let j = 1; j < K; j++) {
            v = LA.matvec(A, Qc[j]);
            snap(8, "", v, null, null, { j });
            Hm[j - 1][j] = Hm[j][j - 1];
            snap(9, "", v, [j - 1, j], null, { j });
            const hd = LA.dot(Qc[j], v);
            Hm[j][j] = hd;
            snap(10, "", v, [j, j], Qc[j].map((t) => hd * t), { j, i: j, kind: "comp" });
            old = v;
            v = LA.axpy(-hd, Qc[j], LA.axpy(-Hm[j - 1][j], Qc[j - 1], v));
            snap(11, "", v, null, null, { j, i: j, old, kind: "sub" });
            h = LA.norm(v);
            Hm[j + 1][j] = h;
            snap(12, "", v, [j + 1, j], null, { j, len: h, kind: "len" });
            if (h < 1e-12) {
              trace[trace.length - 1].brk = true;
              break;
            }
            Qc.push(v.map((t) => t / h));
            snap(13, "", null, null, null, { nieuw: j + 1 });
          }
        }
      } else {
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
        if (h < 1e-12) {
          trace[trace.length - 1].brk = true;
          break;
        }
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
        trace.forEach((t) => (t.kind = { 1: "start", 5: "comp", 6: "sub", 8: "len" }[t.line]));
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
        if (t.kind === "comp") {
          g += seg(t.v, t.comp, "var(--ok)", true);
          g += arrow(
            t.comp,
            "var(--ok)",
            "h" + sub(t.i + 1) + sub(t.j + 1) + "q" + sub(t.i + 1),
            { w: 2.6 },
          );
        }
        if (t.kind === "sub") {
          g += arrow(t.old, "var(--warm)", "", { op: 0.3 });
          g += arrow(t.v, "var(--ok)", "", { from: t.old, w: 2.2, dash: true });
          g += rightAngle(t.v, t.Q[t.i], "var(--text, #333)");
        }
        const st = t.brk
          ? `j = ${t.j + 1}   afbraak, h${sub(t.j + 2)}${sub(t.j + 1)} = 0`
          : t.kind === "start"
            ? "start"
            : t.i !== undefined && mode !== "lanczos"
              ? `j = ${t.j + 1}   i = ${t.i + 1}`
              : t.nieuw !== undefined
                ? `j = ${t.nieuw}`
                : `j = ${t.j + 1}`;
        g += `<text x="6" y="14" style="font-family:var(--font-mono);font-size:12px;fill:var(--muted);white-space:pre">${st}</text>`;
        if (t.v)
          g += arrow(
            t.v,
            "var(--warm)",
            t.kind === "len" ? `‖${vl}‖ = ${t.len.toFixed(3)}` : vl,
            { w: 2.8 },
          );
        return g + "</svg>";
      };
      const box = add(parent, `<figure class="fig-plot arn-play"></figure>`);
      const algo =
        mode === "lanczos"
          ? ui.algo("Algoritme 7 · Lanczos, orthonormale basis van Krylov-ruimte (A Hermitiaans)", [
              "q₁ = b / ‖b‖₂",
              "v₁ = A q₁",
              "h₁₁ = q₁* v₁",
              "v₁ = v₁ − h₁₁ q₁",
              "h₂₁ = ‖v₁‖₂",
              "q₂ = v₁ / h₂₁",
              "for j = 2, 3, … do",
              "    vⱼ = A qⱼ",
              "    hⱼ₋₁,ⱼ = hⱼ,ⱼ₋₁",
              "    hⱼⱼ = qⱼ* vⱼ",
              "    vⱼ = vⱼ − hⱼ₋₁,ⱼ qⱼ₋₁ − hⱼⱼ qⱼ",
              "    hⱼ₊₁,ⱼ = ‖vⱼ‖₂",
              "    qⱼ₊₁ = vⱼ / hⱼ₊₁,ⱼ",
              "end for",
            ])
          : ui.algo("Algoritme 6 · Arnoldi, orthonormale basis van Krylov-ruimte", [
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
            ]);
      if (mode === "lanczos") algo.style.fontSize = "12.5px";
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
        '<div title="Sleep om te draaien, dubbelklik om terug te zetten" style="touch-action:pan-y;cursor:grab;user-select:none;padding-top:8px"></div>',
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
            ui.matrix(A, { d: 0, label: "A =" }) +
            ui.matrix(
              b.map((x) => [x]),
              { d: 0, label: "b =" },
            ) +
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
