/* =====================================================================
   Hoofdstuk 2 · stap 5: QR met Householder-transformaties (§2.3.4)
   ===================================================================== */
/* Voorbeeld 2.8: F = [0 1; 1 0] spiegelt over de lijn langs v1 = [1 1]. Sleep x en zie dat het deel langs v1 blijft staan en het deel langs v2 = [1 -1] omkeert. */
const spiegelFig = (fig) => {
  fig.innerHTML = `<div class="controls"><button type="button" class="sp-play">▶ spiegel</button><button type="button" data-x="0,1">x = [0 1]ᵀ</button><button type="button" data-x="1.5,1.5">x langs v₁</button><button type="button" data-x="1.5,-1.5">x langs v₂</button></div>
<svg viewBox="0 0 340 320" width="100%" style="display:block;max-width:420px;max-height:380px;margin:0 auto;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="x en zijn spiegelbeeld Fx ten opzichte van de lijn langs v1"></svg>
<div class="sp-num" style="font-size:15px;font-variant-numeric:tabular-nums;text-align:center;line-height:1.7;min-height:3.4em;margin-top:4px"></div>`;
  fig.querySelectorAll("button").forEach((b) => {
    b.style.cssText = "height:30px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px;margin-right:6px";
  });
  const svg = fig.querySelector("svg"), num = fig.querySelector(".sp-num");
  const S = 58, OX = 170, OY = 160, X = (u) => OX + S * u, Y = (v) => OY - S * v;
  let x = [0, 1], t = 0, anim = null, drag = false;
  const f = (v) => (Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace(".0", "").replace("-", "−").replace(".", ",");
  const co = (c, nm) => `${c < 0 ? `(${f(c)})` : f(c)}·${nm}`;
  const arrow = (p, col, w) => {
    const px = X(p[0]), py = Y(p[1]), g = Math.atan2(py - OY, px - OX), L = 12, h = 5.5, len = Math.hypot(px - OX, py - OY);
    if (len < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${OX}" y1="${OY}" x2="${bx}" y2="${by}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${col}"/>`;
  };
  const lab = (p, txt, col) => {
    const n = Math.hypot(p[0], p[1]) || 1;
    return `<text x="${X(p[0]) + (19 * p[0]) / n}" y="${Y(p[1]) - (19 * p[1]) / n + 6}" text-anchor="middle" style="fill:${col};font-size:17px;font-weight:600;font-style:italic;pointer-events:none">${txt}</text>`;
  };
  const draw = () => {
    const a = (x[0] + x[1]) / 2, b = (x[0] - x[1]) / 2, c = Math.cos(Math.PI * t), done = t >= 1;
    const cur = [a + c * b, a - c * b], Fx = [x[1], x[0]], foot = [a, a];
    let g = `<line x1="0" y1="${OY}" x2="340" y2="${OY}" style="stroke:var(--line)"/><line x1="${OX}" y1="0" x2="${OX}" y2="320" style="stroke:var(--line)"/>`;
    // v2: de richting van de spiegeling; v1: de spiegelas
    g += `<line x1="${X(-1.9)}" y1="${Y(1.9)}" x2="${X(1.9)}" y2="${Y(-1.9)}" style="stroke:var(--warm);stroke-width:1.4;stroke-dasharray:2 4;opacity:.8"/>`;
    g += `<line x1="${X(-1.9)}" y1="${Y(-1.9)}" x2="${X(1.9)}" y2="${Y(1.9)}" style="stroke:var(--ok);stroke-width:2;stroke-dasharray:6 4"/>`;
    g += `<text x="${X(1.9) - 8}" y="${Y(1.9) - 8}" text-anchor="end" style="fill:var(--ok);font-size:13px;font-weight:600">v₁, λ = 1, spiegelas</text>`;
    g += `<text x="${X(1.9) - 8}" y="${Y(-1.9) + 18}" text-anchor="end" style="fill:var(--warm);font-size:13px;font-weight:600">v₂, λ = −1</text>`;
    // het touwtje van x naar Fx loopt loodrecht door de spiegelas
    if (Math.abs(b) > 0.01) g += `<line x1="${X(x[0])}" y1="${Y(x[1])}" x2="${X(Fx[0])}" y2="${Y(Fx[1])}" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3"/><circle cx="${X(foot[0])}" cy="${Y(foot[1])}" r="3.5" style="fill:var(--ink)"/>`;
    g += `<g style="opacity:${t > 0 ? 0.35 : 1}">${arrow(x, "var(--accent)", 3)}</g>`;
    if (t > 0) g += arrow(cur, done ? "var(--ok)" : "var(--warm)", 3.5);
    g += `<circle cx="${OX}" cy="${OY}" r="4.5" style="fill:var(--ink)"/>`;
    g += lab(x, "x", "var(--accent)");
    if (done && Math.abs(b) > 0.01) g += lab(Fx, "Fx", "var(--ok)");
    g += `<circle cx="${X(x[0])}" cy="${Y(x[1])}" r="7" style="fill:var(--surface);stroke:var(--accent);stroke-width:2.5;cursor:grab"/><circle cx="${X(x[0])}" cy="${Y(x[1])}" r="22" style="fill:transparent;cursor:grab"/>`;
    svg.innerHTML = g;
    num.innerHTML = `<span style="color:var(--accent)">x</span> = ${co(a, "v₁")} + ${co(b, "v₂")}<br><span style="color:var(--ok)">Fx</span> = ${co(a, "v₁")} + ${co(-b, "v₂")} = [${f(Fx[0])}, ${f(Fx[1])}]ᵀ`;
  };
  const stop = () => { if (anim) cancelAnimationFrame(anim); anim = null; };
  const play = () => {
    stop();
    const t0 = performance.now(), T = 1100;
    const step = (now) => {
      const u = Math.min(1, (now - t0) / T);
      t = u < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * u) : 1;
      draw();
      anim = u < 1 ? requestAnimationFrame(step) : null;
    };
    t = 0; draw(); anim = requestAnimationFrame(step);
  };
  const toWorld = (e) => {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    let u = Math.round(2 * (q.x - OX) / S) / 2, v = Math.round(2 * (OY - q.y) / S) / 2;
    const n = Math.hypot(u, v);
    if (n > 2.5) { u = Math.round((2 * u * 2.5) / n) / 2; v = Math.round((2 * v * 2.5) / n) / 2; }
    return [u, v];
  };
  svg.addEventListener("pointerdown", (e) => { stop(); drag = true; t = 0; x = toWorld(e); draw(); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => { if (!drag) return; const p = toWorld(e); if (p[0] !== x[0] || p[1] !== x[1]) { x = p; draw(); } });
  const end = () => { if (drag) { drag = false; setTimeout(play, 250); } };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  fig.querySelector(".sp-play").addEventListener("click", play);
  fig.querySelectorAll("button[data-x]").forEach((b) => b.addEventListener("click", () => { stop(); x = b.dataset.x.split(",").map(Number); t = 0; draw(); setTimeout(play, 250); }));
  draw();
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(() => { if (t === 0 && !drag) play(); }, 600); } }, { threshold: 0.6 });
    io.observe(svg);
  }
};

/* Een spiegel in ℝ³ die de eerste kolom op de x₁-as brengt. cols = de kolommen (één kolom x, of de kolommen van een matrix A).
   Vaste figuur die je kan draaien door te slepen; rechts staan de kolommen of matrices met de nullen in het groen. */
const spiegelAsFig = (fig, o) => {
  const cols = o.cols, k = cols.length, colors = o.colors, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const c0 = cols[0], n0 = Math.hypot(...c0), v = [c0[0] + (c0[0] >= 0 ? 1 : -1) * n0, c0[1], c0[2]], vv = dot(v, v);
  const rd = (z) => Math.round(z * 1e6) / 1e6;
  const imgs = cols.map((c) => c.map((z, i) => rd(z - (2 * dot(v, c) / vv) * v[i])));
  const txt = (z) => String(z).replace("-", "−").replace(".", ",");
  // matrix (of kolom) met kolomkleuren; in de beeldmatrix staan de nullen onder de eerste plaats van kolom 1 in het groen
  const mat = (M, nul) => `<span style="display:inline-grid;grid-template-columns:repeat(${k},auto);gap:2px 4px;padding:3px 8px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:6px;font-variant-numeric:tabular-nums;text-align:right">${[0, 1, 2].map((r) => M.map((c, j) => { const z = nul && j === 0 && r > 0; return `<span style="min-width:2.6ch;padding:1px 5px;border-radius:4px;color:${z ? "var(--ok)" : colors[j]};${z ? "font-weight:700;background:color-mix(in srgb, var(--ok) 16%, transparent)" : ""}">${txt(c[r])}</span>`; }).join("")).join("")}</span>`;
  const row = (lbl, m, c, extra) => `<div style="display:flex;align-items:center;gap:8px;margin:8px 0;font-size:16px"><span style="min-width:2.4em;text-align:right;font-style:italic;font-weight:600;color:${c}">${lbl}</span><span>=</span>${m}${extra ? `<span style="color:var(--muted);font-size:13px">${extra}</span>` : ""}</div>`;
  fig.innerHTML = `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 24px">
<div style="flex:1 1 320px;max-width:460px"><svg viewBox="0 0 400 340" width="100%" style="display:block;touch-action:none;user-select:none;overflow:hidden;cursor:grab" role="img" aria-label="${o.aria}"></svg>
<div style="text-align:center;font-size:12px;color:var(--muted)">sleep om te draaien</div></div>
<div>${row(o.name, mat(cols, false), "var(--accent)", o.note || "")}${row("F" + o.name, mat(imgs, true), "var(--ok)", "")}</div></div>`;
  const svg = fig.querySelector("svg");
  const S = o.S || 38, EXT = o.ext || 3.6, OX = 200, OY = 170;
  let yaw = 0.6, pit = 0.45, drag = null;
  // draaien: eerst om de verticale x₃-as (yaw), dan kantelen (pit)
  const P = (p) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const q1 = p[0] * cy + p[1] * sy, q2 = -p[0] * sy + p[1] * cy;
    return [OX + S * q2, OY - S * (p[2] * cp - q1 * sp)];
  };
  const pt = (p) => P(p).map((c) => c.toFixed(1)).join(",");
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = (a) => { const l = Math.hypot(...a) || 1; return a.map((c) => c / l); };
  const arrow = (p, colr, w, dash) => {
    const [px, py] = P(p), [ox, oy] = P([0, 0, 0]), g = Math.atan2(py - oy, px - ox), L = 12, h = 5.5, len = Math.hypot(px - ox, py - oy);
    if (len < L + 2) return "";
    const bx = px - L * Math.cos(g), by = py - L * Math.sin(g);
    return `<line x1="${ox}" y1="${oy}" x2="${bx}" y2="${by}" style="stroke:${colr};stroke-width:${w};stroke-linecap:round;${dash ? "stroke-dasharray:7 5" : ""}"/><polygon points="${px},${py} ${bx - h * Math.sin(g)},${by + h * Math.cos(g)} ${bx + h * Math.sin(g)},${by - h * Math.cos(g)}" style="fill:${colr}"/>`;
  };
  const lbl = (p, t, colr) => { const q = P(p); return `<text x="${q[0] + 11}" y="${q[1] - 8}" style="fill:${colr};font-size:15px;font-weight:600;font-style:italic">${t}</text>`; };
  const draw = () => {
    let g = "";
    // de spiegel: glas loodrecht op v
    const u = nrm(v), h = [0, 0, 1], b1 = nrm(h.map((c, i) => c - dot(h, u) * u[i])), b2 = cross(u, b1), L = o.glass || 2.7;
    const corner = (a, b) => b1.map((c, i) => L * (a * c + b * b2[i]));
    g += `<polygon points="${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => pt(corner(a, b))).join(" ")}" style="fill:var(--accent);fill-opacity:.2;stroke:var(--accent);stroke-width:2;stroke-linejoin:round"/>`;
    const T = P(corner(-1, 1));
    g += `<text x="${T[0]}" y="${T[1] - 8}" style="fill:var(--accent);font-size:13px;font-weight:600">spiegel</text>`;
    // de assen
    [["x₁", [1, 0, 0]], ["x₂", [0, 1, 0]], ["x₃", [0, 0, 1]]].forEach(([nm, e], i) => {
      const a = P(e.map((c) => -EXT * c)), b = P(e.map((c) => EXT * c)), tip = P(e.map((c) => (EXT + 0.4) * c)), cc = i === 0 ? "var(--ok)" : "var(--muted)";
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${cc};stroke-width:${i === 0 ? 2.2 : 1.6}"/><text x="${tip[0]}" y="${tip[1] + 5}" text-anchor="middle" style="fill:${cc};font-size:15px;font-weight:600;font-style:italic">${nm}</text>`;
      for (let t = 1; t <= Math.floor(EXT); t++) { const q = P(e.map((c) => t * c)); g += `<circle cx="${q[0]}" cy="${q[1]}" r="1.8" style="fill:${cc}"/>`; }
    });
    // elke kolom en haar spiegelbeeld, met de streep ertussen (loodrecht door de spiegel)
    cols.forEach((c, j) => {
      const m = imgs[j], X = P(c), I = P(m), M = P(c.map((z, i) => (z + m[i]) / 2));
      if (Math.hypot(...c.map((z, i) => z - m[i])) > 1e-6) g += `<line x1="${X[0]}" y1="${X[1]}" x2="${I[0]}" y2="${I[1]}" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/><circle cx="${M[0]}" cy="${M[1]}" r="3" style="fill:var(--ink)"/>`;
    });
    cols.forEach((c, j) => {
      const m = imgs[j], same = Math.hypot(...c.map((z, i) => z - m[i])) < 1e-6, X = P(c), I = P(m);
      g += arrow(c, colors[j], 3);
      if (!same) g += arrow(m, colors[j], 3, true);
      g += `<circle cx="${X[0]}" cy="${X[1]}" r="6" style="fill:var(--surface);stroke:${colors[j]};stroke-width:2.5"/>` + lbl(c, o.labels[j], colors[j]);
      if (!same) g += `<circle cx="${I[0]}" cy="${I[1]}" r="6" style="fill:${colors[j]}"/>` + lbl(m, "F" + o.labels[j], colors[j]);
    });
    const O = P([0, 0, 0]);
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="4" style="fill:var(--ink)"/>`;
    svg.innerHTML = g;
  };
  svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault(); });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag[0]) * 0.012;
    pit = Math.max(-1.3, Math.min(1.3, pit + (e.clientY - drag[1]) * 0.01));
    drag = [e.clientX, e.clientY];
    draw();
  });
  const end = () => { drag = null; svg.style.cursor = "grab"; };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  draw();
};

lessons.push({
  id: 'h2-householder', title: 'QR met Householder-transformaties',
  lead: 'Kan het met minder stappen dan Givens? Ja. Een spiegeling maakt in één keer alle elementen onder de diagonaal van een kolom nul. Dat is goedkoper, en even stabiel. Daarom is Householder de standaard voor volle matrices.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Naast draaien kan je ook spiegelen. Een spiegel bewaart lengtes, net als een rotatie. Kies de spiegel zo dat een hele kolom terechtkomt op de eerste coördinaatas. Dan zijn alle elementen onder het eerste in één keer nul. Givens heeft daar een rotatie per element voor nodig.</p>
<p>In de figuur brengt een spiegel in \(\mathbb{R}^3\) de kolom \(x\) op de eerste coördinaatas. De spiegel staat halverwege \(x\) en haar beeld \(Fx\), en loodrecht op de streep ertussen. Sleep over de figuur om ze te draaien.</p></div>`);
    spiegelAsFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      cols: [[2, 1, 2]], colors: ["var(--accent)"], labels: ["x"], name: "x", note: "‖x‖₂ = 3",
      aria: "Een spiegel in de ruimte brengt de kolom x op de x1-as, zodat x2 en x3 nul worden. Sleep om te draaien.",
    });
    add(root, tex`<div class="prose"><p>Dezelfde spiegel werkt op elke kolom van een matrix \(A\). Neem \(A=\begin{bmatrix}2&1&0\\1&2&-2\\2&4&1\end{bmatrix}\) met kolommen \(a_1\), \(a_2\) en \(a_3\). De spiegel is die van \(a_1\), dus \(Fa_1\) komt op de eerste coördinaatas en de elementen onder het eerste worden nul. De andere kolommen worden mee gespiegeld. Kolom \(a_3\) ligt in de spiegel en blijft staan.</p></div>`);
    spiegelAsFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'), {
      cols: [[2, 1, 2], [1, 2, 4], [0, -2, 1]], colors: ["var(--accent)", "var(--warm)", "var(--hot)"], labels: ["a₁", "a₂", "a₃"], name: "A", S: 30, ext: 4.4, glass: 3.2,
      aria: "Dezelfde spiegel werkt op de drie kolommen van A. De eerste kolom komt op de x1-as, de derde ligt in de spiegel en blijft staan. Sleep om te draaien.",
    });
    add(root, tex`<div class="prose">
<p>De spiegel ligt halverwege tussen de kolom en haar beeld op de as. Er zijn twee mogelijke beelden, op de positieve of de negatieve as. Je kiest het beeld dat het verst van de kolom ligt. Zo vermijd je een gevaarlijke aftrekking.</p>

<h2>Spiegelen in plaats van draaien</h2>
<p>Haal opnieuw inspiratie uit afbeeldingen in het vlak, zoals bij Givens. Naast een rotatie is er nog een tweede soort orthogonale transformatie, een <b>spiegeling</b>. Men kan bewijzen dat in \(\mathbb{R}^n\) elke orthogonale transformatie een opeenvolging is van rotaties en spiegelingen. Ook met een spiegeling kan je een nul maken. Kom terug op Voorbeeld 2.6.</p>
<p><b>Voorbeeld 2.8.</b> Ook de orthogonale matrix</p>
$$F=\begin{bmatrix}0&1\\1&0\end{bmatrix}$$
<p>beeldt \(x=[0\ 1]^T\) af op \([1\ 0]^T\). Die matrix heeft eigenwaarde \(1\) met eigenvector \(v_1=[1\ 1]^T\), en eigenwaarde \(-1\) met eigenvector \(v_2=[1\ -1]^T\). De vector \(v_1\) is de as waarover je spiegelt. Vectoren langs die as blijven staan. De vector \(v_2\) bepaalt de richting van de spiegeling. Vectoren langs \(v_2\) keren om.</p>
<p>Sleep \(x\) in de figuur en druk op "spiegel". Het deel van \(x\) langs \(v_1\) blijft staan, het deel langs \(v_2\) keert om.</p></div>`);
    spiegelFig(add(root, '<figure class="fig-plot" style="margin-left:0"></figure>'));
    add(root, tex`<div class="prose"><h2>De reflector</h2>
<p>Veralgemeen dit naar \(\mathbb{C}^m\). Neem een vector \(v\in\mathbb{C}^m\), met \(v\ne0\), en de projector op het orthogonaal complement van \(\langle v\rangle\). In \(\mathbb{R}^3\) is dat complement het vlak loodrecht op \(v\). Volgens (2.14) is die projector</p>
$$P_{\langle v\rangle^\perp}=I-\frac{vv^*}{v^*v}.$$
<p>De <b>reflector</b> \(R_{\langle v\rangle^\perp}\) spiegelt in dat vlak, zoals een spiegel met normaal \(v\). Vanaf \(x\) ga je naar de projectie \(P_{\langle v\rangle^\perp}x\) op het vlak, en dan nog eens even ver verder. Dat is \(x+2(P_{\langle v\rangle^\perp}x-x)\), dus</p>
$$R_{\langle v\rangle^\perp}=I-2\frac{vv^*}{v^*v}. \tag{2.36}$$
<figure style="max-width:400px;margin:8px 0"><svg viewBox="0 0 380 320" width="100%" role="img" aria-label="Een spiegel als vlak loodrecht op v: x ligt voor de spiegel, het spiegelbeeld Rx even ver erachter, en de projectie Px ligt midden tussen beide op de spiegel">
<defs><linearGradient id="spg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.34"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.12"/></linearGradient></defs>
<!-- achter de spiegel: het spiegelbeeld Rx (gezien door het glas) -->
<line x1="190" y1="170" x2="190" y2="268" style="stroke:var(--warm);stroke-width:3;stroke-dasharray:6 5"/>
<circle cx="190" cy="268" r="6" style="fill:var(--surface);stroke:var(--warm);stroke-width:2.5"/>
<text x="204" y="273" style="fill:var(--warm);font-size:16px;font-weight:600;font-style:italic">Rx</text>
<!-- de spiegel: dikte, glas, glans en rand -->
<polygon points="40,200 240,200 340,140 140,140" style="fill:var(--ink);opacity:.25" transform="translate(0,9)"/>
<polygon points="40,200 240,200 340,140 140,140" style="fill:url(#spg);stroke:var(--accent);stroke-width:2.2;stroke-linejoin:round"/>
<polygon points="78,189 116,189 216,129 178,129" transform="translate(0,14)" style="fill:#fff;opacity:.16"/>
<polygon points="128,189 142,189 242,129 228,129" transform="translate(0,14)" style="fill:#fff;opacity:.12"/>
<text x="232" y="219" style="fill:var(--accent);font-size:13px;font-weight:600">spiegel = vlak ⟨v⟩⊥</text>
<!-- v staat loodrecht op de spiegel -->
<line x1="285" y1="168" x2="285" y2="96" style="stroke:var(--ok);stroke-width:3;stroke-linecap:round"/><polygon points="285,86 279.5,99 290.5,99" style="fill:var(--ok)"/>
<path d="M277,170 l0,-8 l8,0" style="fill:none;stroke:var(--ok);stroke-width:1.5"/>
<text x="296" y="100" style="fill:var(--ok);font-size:16px;font-weight:600;font-style:italic">v</text>
<!-- voor de spiegel: x en de projectie -->
<line x1="190" y1="62" x2="190" y2="170" style="stroke:var(--accent);stroke-width:3"/>
<circle cx="190" cy="62" r="6" style="fill:var(--accent)"/><circle cx="190" cy="170" r="5" style="fill:var(--ink)"/>
<text x="204" y="66" style="fill:var(--accent);font-size:16px;font-weight:600;font-style:italic">x</text>
<text x="202" y="156" style="fill:var(--ink);font-size:14px;font-style:italic">Px</text>
<!-- even ver aan beide kanten -->
<g style="stroke:var(--muted);stroke-width:1.3;fill:none"><path d="M160,66 v100 M155,66 h10 M155,166 h10"/><path d="M160,174 v94 M155,174 h10 M155,268 h10" style="stroke-dasharray:4 3"/></g>
<text x="146" y="122" text-anchor="end" style="fill:var(--muted);font-size:14px;font-style:italic">d</text>
<text x="146" y="226" text-anchor="end" style="fill:var(--muted);font-size:14px;font-style:italic">d</text>
</svg></figure>
<p>Het vlak werkt als een spiegel. Het spiegelbeeld \(Rx\) ligt even ver achter het vlak als \(x\) ervoor ligt, en \(Px\) ligt precies in het midden. Je gaat gemakkelijk na dat \(R_{\langle v\rangle^\perp}\) Hermitisch is, want \((vv^*)^*=vv^*\). Haar kwadraat is</p>
$$\Bigl(I-2\frac{vv^*}{v^*v}\Bigr)^2=I-4\frac{vv^*}{v^*v}+4\frac{v(v^*v)v^*}{(v^*v)^2}=I.$$
<p>Twee keer spiegelen brengt je dus terug. Dan is \(R^*R=R^2=I\), en dus is \(R\) unitair.</p>
</div>`);
    add(root, tex`<div class="prose"><h2>Een reflector die nullen maakt</h2>
<p>Bouw nu een reflector die nullen maakt in een vector, en later in een matrix. Anders dan bij Givens-rotaties kan je meerdere nullen tegelijk maken. Zoek voor een gegeven \(x\in\mathbb{C}^m\) een reflector die de laatste \(m-1\) componenten van \(x\) nul maakt.</p>
$$R_{\langle v\rangle^\perp}x=\pm\|x\|_2\,e_1 \tag{2.37}$$
<p>Hier is \(e_1=[1\ 0\ \cdots\ 0]^T\) de eerste eenheidsvector. Het beeld heeft lengte \(\|x\|_2\), want een spiegeling bewaart lengtes. De richting \(v\) van de spiegeling is die van \(x-R_{\langle v\rangle^\perp}x\). Dat geeft</p>
$$v=x\mp\|x\|_2\,e_1. \tag{2.38}$$
<p>Je kan nagaan dat (2.37) geldt voor beide keuzes van \(v\).</p>
<p>Leg tot slot het teken in (2.38) vast. Om numerieke redenen kies je het teken zo dat \(\|v\|_2\) zo groot mogelijk is. Zo vermijd je een gevaarlijke aftrekking. Definieer de tekenfunctie met \(\operatorname{sign}(x)=1\) voor \(x\ge0\) en \(\operatorname{sign}(x)=-1\) voor \(x\lt0\). Dan krijg je de unitaire transformatie</p>
$$F_m:=I_m-2\frac{vv^*}{v^*v}\qquad\text{met}\qquad v=x+\operatorname{sign}(x_1)\|x\|_2\,e_1. \tag{2.39}$$
<p>Die heet een <b>Householder-transformatie</b>. Merk op dat \(F_m=F_m^*\), zodat \(F_m^{-1}=F_m\). Dat klopt met de meetkunde. Spiegel je twee keer, dan ben je terug.</p>
<p>Waarom dat teken? In de eerste component van \(v\) tel je \(x_1\) en \(\operatorname{sign}(x_1)\|x\|_2\) op. Die hebben hetzelfde teken, dus je telt twee getallen van hetzelfde teken op. Met het andere teken zou je ze aftrekken. Ligt \(x\) bijna langs \(e_1\), dan is \(|x_1|\approx\|x\|_2\) en zou je bijna alle beduidende cijfers verliezen.</p>
<p>Een klein voorbeeld. Neem \(x=[3\ 4]^T\), met \(\|x\|_2=5\). Volgens (2.39) is \(v=x+5e_1=[8\ 4]^T\), met \(v^Tv=80\) en \(v^Tx=40\). Dus \(Fx=x-2\tfrac{40}{80}v=x-v=[-5\ 0]^T\). De andere keuze geeft \(v=[-2\ 4]^T\), met \(v^Tv=20\). Die vector is kleiner, omdat \(3\) en \(5\) van elkaar afgetrokken worden. Hier gaat dat nog goed. De demo toont wat er gebeurt als \(x\) bijna langs \(e_1\) ligt.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, waarom het teken in (2.39) ertoe doet</h2>
<p><b>De vraag.</b> Neem \(x=[1\ \ \delta]^T\) met kleine \(\delta\). Een spiegeling moet de tweede component nul maken. Bereken \(Fx\) in dubbele precisie met de keuze uit (2.39), \(v=x+\|x\|_2e_1\), en met het andere teken, \(v=x-\|x\|_2e_1\). Vanaf welke \(\delta\) doet de spiegeling met het verkeerde teken helemaal niets meer, zodat de "nul" even groot blijft als \(\delta\) zelf?</p>
<p><b>Wat je ziet.</b> De tweede component van \(Fx\), gedeeld door \(\delta\), voor beide keuzes en voor elke \(\delta\). Dat is de fractie van \(\delta\) die blijft staan. Beide assen zijn logaritmisch. De tabel geeft voor de gekozen \(\delta\) de eerste component \(v_1\) van beide vectoren, zoals de computer ze uitrekent.</p>
<p><b>Probeer dit.</b> Maak \(\delta\) kleiner en kijk naar \(v_1\) in de tabel. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const hh = (d, sg) => { const nx = Math.hypot(1, d), v = [1 + sg * nx, d], vv = v[0] * v[0] + v[1] * v[1], vx = v[0] + v[1] * d; return { v1: v[0], r: vv === 0 ? d : Math.abs(d - 2 * vx / vv * v[1]) }; };
      const good = [], bad = [];
      for (let e = 1; e <= 14; e += 0.25) { const d = 10 ** -e; good.push([e, Math.max(hh(d, 1).r / d, 1.1e-16)]); bad.push([e, Math.max(hh(d, -1).r / d, 1.1e-16)]); }
      const draw = e => {
        const d = 10 ** -e, g = hh(d, 1), b = hh(d, -1), rb = b.r / d, ok = rb > 0.99 && hh(10 ** -(e - 0.5), -1).r / 10 ** -(e - 0.5) < 0.99;
        out.innerHTML = ui.plot({ x: [1, 14], y: [1e-17, 10], ylog: true, xticks: [2, 4, 6, 8, 10, 12, 14], xlabel: '−log₁₀ δ', ylabel: '|(Fx)₂| / δ', height: 230, aria: 'wat van delta overblijft na de spiegeling', series: [
          { pts: bad, color: 'var(--hot)', width: 2, label: 'v = x − ‖x‖e₁' },
          { pts: good, color: 'var(--accent)', width: 2, label: 'v = x + ‖x‖e₁, zoals (2.39)' },
          { pts: [[1, 1], [14, 1]], color: 'var(--muted)', dash: '4 3', width: 1.2, label: 'niets weggewerkt' },
          { pts: [[e, Math.max(rb, 1.1e-16)]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--hot)' },
          { pts: [[e, Math.max(g.r / d, 1.1e-16)]], noLine: true, marker: true, r: 6, color: 'var(--accent)' }] })
          + `<div class="scroll-x"><table class="data" aria-label="eerste component van v"><thead><tr><th style="text-align:left">δ = ${d.toExponential(1)}</th><th>v₁</th><th>(Fx)₂</th></tr></thead><tbody>
          <tr><td style="text-align:left;font-family:inherit">teken uit (2.39)</td><td>${g.v1.toPrecision(6)}</td><td>${g.r === 0 ? '0' : g.r.toExponential(1)}</td></tr>
          <tr><td style="text-align:left;font-family:inherit">ander teken</td><td>${b.v1 === 0 ? '0' : b.v1.toExponential(3)}</td><td>${b.r.toExponential(1)}</td></tr></tbody></table></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij δ = ${d.toExponential(0)} is 1 + δ² in dubbele precisie gewoon 1, dus v₁ = 1 − √(1 + δ²) = 0. Dan is v = [0, δ]ᵀ en spiegelt F enkel het teken van de tweede component. Niets wordt nul.`
            : rb > 0.99 ? `Bij δ = ${d.toExponential(0)} doet het verkeerde teken niets meer. De grens ligt bij een grotere δ.`
            : `Bij δ = ${d.toExponential(0)} blijft met het verkeerde teken een fractie ${rb.toExponential(0)} van δ staan, met (2.39) hooguit de machineprecisie.`, ok);
      };
      const sl = ui.slider(c, { label: '−log₁₀ δ', min: 1, max: 14, step: 0.5, value: 2, fmt: v => v.toFixed(1) }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 8));
      draw(2);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(\delta\approx10^{-8}\) werkt de verkeerde keuze niet meer. Met dat teken is \(v_1=1-\sqrt{1+\delta^2}\approx-\delta^2/2\). Je trekt twee bijna gelijke getallen af, een gevaarlijke aftrekking. Al voor grotere \(\delta\) verlies je zo cijfers, want de fractie die blijft staan groeit zodra \(\delta\) kleiner wordt dan \(10^{-2}\). Onder \(\delta\approx10^{-8}\) is \(\delta^2\) kleiner dan de machineprecisie, en wordt \(v_1\) exact nul. Met de keuze uit (2.39) is \(v_1=1+\sqrt{1+\delta^2}\approx2\), een som van twee positieve getallen. Daar gaat niets verloren, en de tweede component wordt nul op machineprecisie na.</p></div>`);


    add(root, tex`<div class="prose"><h2>Van spiegeling naar QR</h2>
<p>Gebruik nu de reflectoren in een algoritme voor de QR-factorisatie. Vertrek van \(A\) en maak kolom per kolom nullen onder de diagonaal. Je past daarvoor links de transformaties \(Q_{1,m}^*,\ldots,Q_{n,m}^*\) toe, met \(Q_{1,m}^*=F_m\) en</p>
$$Q_{2,m}^*=\begin{bmatrix}1&0^T\\0&F_{m-1}\end{bmatrix},\qquad Q_{3,m}^*=\begin{bmatrix}I_2&0\\0&F_{m-2}\end{bmatrix},$$
<p>enzovoort tot</p>
$$Q_{n,m}^*=\begin{bmatrix}I_{n-1}&0\\0&F_{m-n+1}\end{bmatrix}.$$
<p>De matrix \(F_{m-j+1}\) werkt op kolom \(j\), vanaf rij \(j\). De eenheidsmatrix links boven laat de eerste \(j-1\) rijen ongemoeid. Zo blijven de nullen in de vorige kolommen staan. Voor een \(4\times3\)-matrix gaat dat zo.</p>
$$\begin{aligned}A=\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}&\xrightarrow{Q_{1,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{Q_{2,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\xrightarrow{Q_{3,4}^*}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}\end{aligned}$$
<p>Samengevat</p>
$$Q_{3,4}^*Q_{2,4}^*Q_{1,4}^*A=R\implies A=(Q_{1,4}Q_{2,4}Q_{3,4})R:=QR.$$

<h2>Voorbeeld 2.9</h2>
<p>Vertrek van de matrix (2.33). In de eerste stap is</p>
$$x=a_1,\qquad v=x+\operatorname{sign}(x_1)\|x\|_2e_1=x+\sqrt{15}\begin{bmatrix}1\\0\\0\\0\end{bmatrix}=\begin{bmatrix}4.8730\\1.0000\\2.0000\\-3.0000\end{bmatrix},$$
<p>zodat</p>
$$Q_{1,4}^*a_1=\begin{bmatrix}-3.8730\\0\\0\\0\end{bmatrix}=-\operatorname{sign}(x_1)\|x\|_2e_1.$$
<p>Het effect op de hele matrix is</p>
$$\begin{aligned}Q_{1,4}^*A&\to\begin{bmatrix}-3.8730&2.8402&-1.0328\\0&-2.0067&4.1724\\0&4.9865&-0.6552\\0&1.0202&4.4827\end{bmatrix}\\[4pt]&\xrightarrow{Q_{2,4}^*}\begin{bmatrix}-3.8730&2.8402&-1.0328\\0&5.4711&-1.2916\\0&0&2.9885\\0&0&5.2282\end{bmatrix}\\[4pt]&\xrightarrow{Q_{3,4}^*}\begin{bmatrix}-3.8730&2.8402&-1.0328\\0&5.4711&-1.2916\\0&0&-6.0220\\0&0&0\end{bmatrix}.\end{aligned}$$
<p>Vergelijk met (2.34) bij Givens. De eerste en de derde rij van \(R\) hebben een ander teken, en ook de overeenkomstige kolommen van \(Q\), die hier niet staat. Dat teken volgt uit de keuze in (2.39). Beide factorisaties zijn juist. De QR-factorisatie is maar uniek als je het teken van de diagonaal van \(R\) vastlegt.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, Voorbeeld 2.9 stap voor stap</h2>
<p><b>De vraag.</b> Householder maakt dezelfde matrix (2.33) bovendriehoeks als Givens in Voorbeeld 2.7. Hoeveel stappen heb je nu nodig, en welk deel van de matrix verandert bij elke stap?</p>
<p><b>Wat je ziet.</b> De huidige matrix. Het blok dat de spiegeling verandert is gekleurd, de nieuwe nullen zijn groen. Daaronder de lijst van de spiegelingen met hun vector \(v\) en het nieuwe diagonaalelement. De huidige stap is omkaderd, latere stappen zijn vervaagd.</p>
<p><b>Probeer dit.</b> Stap door de drie spiegelingen. Vergelijk de diagonaal op het einde met die van Givens, \(3.8730,\ 5.4711,\ 6.0220\). Voorspel telkens eerst welke elementen nul worden.</p></div>`);
    {
      const snaps = householderSnapshots(A233);
      const fig = add(root, '<figure class="fig-plot"></figure>'), out = add(fig, '<div></div>');
      const rows = snaps.slice(1).map((s, k) => {
        const j = s.col, x = snaps[k].R.slice(j).map(r => r[j]), nx = norm(x), sg = x[0] >= 0 ? 1 : -1, v = x.slice(); v[0] += sg * nx;
        return [`${k + 1}`, `Q<sub>${j + 1},4</sub>`, `[${v.map(q => nl(q, 3)).join(', ')}]ᵀ`, nl(-sg * nx, 4)];
      });
      ui.stepper(fig, snaps.length, i => {
        const s = snaps[i], j = s.col, end = i === snaps.length - 1;
        out.innerHTML = ui.matrix(s.R, { d: 4, label: i ? 'R =' : 'A =',
          cls: (r, k) => j === undefined ? '' : (k === j && r > j ? 'newzero' : (r >= j && k >= j ? 'chg' : '')) })
          + DEMO.steps(['stap', 'spiegeling', 'v (niet genormeerd)', 'nieuwe rⱼⱼ'], rows, i - 1, 'spiegelingen van Algoritme 4')
          + DEMO.note(i === 0 ? 'Start met R = A. De eerste spiegeling werkt op heel kolom 1 tegelijk.'
            : end ? 'Klaar na drie spiegelingen. De diagonaal is −3.8730, 5.4711, −6.0220. Op de tekens na is dat dezelfde R als bij Givens.'
            : `Spiegeling ${i} werkt op rijen ${j + 1} tot 4 en kolommen ${j + 1} tot 3. Ze maakt in één keer ${3 - j} ${3 - j === 1 ? 'nul' : 'nullen'} onder r${j + 1}${j + 1}. ${j ? `De rijen erboven blijven ongemoeid.` : `Alle vier de rijen doen mee.`}`, end);
      }, { label: 'Spiegeling' });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Householder heeft drie stappen nodig in plaats van zes. Elke spiegeling maakt alle nullen van een kolom tegelijk, en raakt de rijen erboven niet aan. Rij 1 en rij 3 van \(R\) hebben een ander teken dan bij Givens. Dat volgt uit de tekenkeuze in (2.39), die \(r_{jj}=-\mathrm{sign}(x_1)\|x\|_2\) geeft. De QR-factorisatie is maar uniek op tekens na. Draai je het teken van een rij van \(R\) om, en ook van de overeenkomstige kolom van \(Q\), dan blijft \(QR\) gelijk.</p></div>`);


    add(root, tex`<div class="prose"><h2>Efficiënt rekenen, zonder \(F\) te vormen</h2>
<p>Voor een efficiënte implementatie is het belangrijk dat je het product van \(F_m\) met een vector \(q\) zo kan uitrekenen.</p>
$$F_mq=q-2\frac{(v^*q)}{v^*v}\,v \tag{2.40}$$
<p>Je hebt enkel \(v\) nodig. Je moet \(F_m\) niet expliciet vormen. Dat kost \(O(m)\) bewerkingen in plaats van \(O(m^2)\). Dat is niet alleen belangrijk om \(R\) te berekenen, maar ook voor \(Q\). Heb je enkel producten met \(Q\) nodig, dan bereken je \(Qw\) voor \(w\in\mathbb{C}^m\) als</p>
$$\begin{aligned}Qw&=Q_{1,m}\cdots Q_{n-1,m}Q_{n,m}w\\&=Q_{1,m}\cdots\begin{bmatrix}I_{n-2}&\\&F_{m-n+2}\end{bmatrix}\begin{bmatrix}I_{n-1}&\\&F_{m-n+1}\end{bmatrix}w,\end{aligned}$$
<p>en gebruik je telkens (2.40). Wil je \(Q\) expliciet, dan bereken je bijvoorbeeld \(Qw\) voor \(w\in\{e_1,\ldots,e_m\}\), met \(e_j\) de \(j\)-de eenheidsvector. Noteer \(A_{i:j,k}\) voor de vector met het \(i\)-de tot het \(j\)-de element van kolom \(k\) van \(A\), en \(w_{i:j}\) voor het \(i\)-de tot het \(j\)-de element van \(w\). Zo kom je tot Algoritme 4. In regel 5 normaliseer je \(v_j\), zodat \(v_j^*v_j=1\) en (2.40) eenvoudiger wordt.</p></div>`);
    const alg = ui.algo('Algoritme 4 · QR met Householder-transformaties', ['R = A', 'for j = 1 to n do', '    x = R_{j:m, j}', '    vⱼ = x + sign(x₁) ‖x‖₂ e₁', '    vⱼ = vⱼ / ‖vⱼ‖₂', '    rⱼⱼ = −sign(x₁) ‖x‖₂,   R_{j+1:m, j} = 0', '    for k = j + 1 to n do', '        R_{j:m, k} = R_{j:m, k} − 2 (vⱼ* R_{j:m, k}) vⱼ', '    end for', 'end for', 'for i = 1 to m do', '    w = eᵢ', '    for k = n downto 1 do', '        w_{k:m} = w_{k:m} − 2 (vₖ* w_{k:m}) vₖ', '    end for', '    Q_{1:m, i} = w', 'end for']);
    alg.highlight([4, 8]); root.appendChild(alg);
    add(root, tex`<div class="prose"><h2>Kosten</h2>
<p>Om enkel \(R\) te berekenen, regels 1 tot 10, heb je \(2mn^2-\tfrac23n^3\) elementaire bewerkingen nodig. Om zowel \(R\) als \(Q\) te berekenen, zijn het er</p>
$$4m^2n-\tfrac23n^3. \tag{2.41}$$
<p>Vergelijk met (2.35). Meerdere nullen tegelijk maken in een kolom bespaart veel rekenwerk tegenover Algoritme 3. Onder meer daarom kies je bij volle matrices zonder speciale structuur voor Algoritme 4. In (2.41) is zelfs nog geen rekening gehouden met de structuur van \(w\) in regel 12. Voor \(w=e_1\) moet de lus van regels 13 tot 15 bijvoorbeeld enkel voor \(k=1\) uitgevoerd worden.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="vergelijking van de QR-algoritmes" style="margin:8px auto"><thead><tr><th scope="col" style="text-align:left">methode</th><th scope="col">enkel \(R\) of \(\hat Q\)</th><th scope="col">met volle \(Q\)</th><th scope="col" style="text-align:left">orthogonaliteit van \(Q\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">Gram-Schmidt</td><td>\(2mn^2\)</td><td>niet zinvol</td><td style="text-align:left;font-family:inherit">gaat verloren</td></tr>
<tr><td style="text-align:left;font-family:inherit">Givens</td><td>\(3mn^2-n^3\)</td><td>\(6m^2n-n^3\)</td><td style="text-align:left;font-family:inherit">op machineprecisie</td></tr>
<tr><td style="text-align:left;font-family:inherit">Householder</td><td>\(2mn^2-\tfrac23n^3\)</td><td>\(4m^2n-\tfrac23n^3\)</td><td style="text-align:left;font-family:inherit">op machineprecisie</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><h2>Rijen of kolommen</h2>
<p><b>Opmerking 2.2.</b> De algoritmes met unitaire transformaties, Algoritme 3 en 4, vertrekken van \(A\) en maken er geleidelijk een driehoeksmatrix \(R\) van door links te vermenigvuldigen. Dat zijn bewerkingen op rijen. Je bouwt \(Q^*\) op zodat \(Q^*A=R\).</p>
<p>De algoritmes van Gram-Schmidt, Algoritme 1 en 2, maken van \(A\) geleidelijk de matrix \(\hat Q\) door bewerkingen op kolommen. Dat is rechts vermenigvuldigen met een matrix. Je bouwt dus impliciet \(\hat R\) op zodat \(A\hat R^{-1}=\hat Q\). Dat verklaart ook de numerieke problemen als \(A\) numeriek geen volle kolomrang heeft. Dan heeft \(\hat R\) zeer kleine diagonaalelementen, en vermenigvuldigen met \(\hat R^{-1}\) vergroot de fouten.</p></div>`);
    ui.quiz(root, { q: 'Je wil de QR-factorisatie van een volle 1000 × 50-matrix, en je hebt enkel \\(R\\) nodig. Welke methode kies je?',
      opts: ['Klassiek Gram-Schmidt, want dat is het goedkoopst.', 'Householder, stabiel en goedkoper dan Givens.', 'Givens, want die maakt de meeste nullen per stap.'], correct: 1,
      why: 'Householder kost \\(2mn^2-\\tfrac23n^3\\) en is stabiel. Givens kost \\(3mn^2-n^3\\), want het maakt één nul per rotatie. Gram-Schmidt is niet stabiel.' });
  },
});
