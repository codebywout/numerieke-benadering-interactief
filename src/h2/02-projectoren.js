/* =====================================================================
   Hoofdstuk 2 · stap 2: Projectoren (§2.2)
   ===================================================================== */
lessons.push({
  id: "h2-projectoren",
  title: "Projectoren",
  lead: "Wat is een projector? Een matrix \\(P\\) met \\(P^2=P\\). Ze projecteert een vector op haar bereik, in de richting van haar nulruimte. Staan die twee ruimten loodrecht op elkaar, dan is de projectie orthogonaal en is \\(P=P^*\\).",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Denk aan de schaduw van een stok op de grond. De grond is het vlak waarop je projecteert. De richting van het licht bepaalt waar de schaduw valt. Staat de zon recht boven de stok, dan valt het licht loodrecht op de grond. Dat is een orthogonale projectie. Staat de zon schuin, dan is de projectie scheef.</p>
<p>Een projector is een matrix die zo'n schaduw maakt. Twee keer projecteren verandert niets meer, want de schaduw ligt al op de grond. Daarom is \(P^2=P\). De orthogonale projectie is bijzonder. Ze geeft het punt van het vlak dat het dichtst bij de vector ligt. Daarom speelt ze de hoofdrol bij het zoeken van de beste benadering.</p></div>`,
    );
    add(
      root,
      B(
        "definitie",
        " 2.2.2: projector",
        tex`<p>Een <b>projector</b> is een matrix \(P\in\mathbb{C}^{m\times m}\) die idempotent is, dat wil zeggen \(P^2=P\).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Ontbinden volgens bereik en nulruimte</h2>
<p>Neem een willekeurige vector \(v\in\mathbb{C}^m\). Dan ligt \(Pv\) in \(R(P)\), volgens de definitie van het bereik. En \((I-P)v\) ligt in \(N(P)\), want</p>
$$P(I-P)v=(P-P^2)v=(P-P)v=0.$$
<p>Je kan \(v\) dus ontbinden in een stuk in \(R(P)\) en een stuk in \(N(P)\).</p>
$$v=\underbrace{Pv}_{\in R(P)}+\underbrace{(I-P)v}_{\in N(P)} \tag{2.8}$$
<p>Vier eigenschappen volgen.</p>
<ul><li>Als \(v\in R(P)\), dan is \(Pv=v\). Inderdaad, dan bestaat er een \(u\) met \(v=Pu\), dus \(Pv=P^2u=Pu=v\).</li>
<li>\(R(P)\cap N(P)=\{0\}\). Neem \(x\) in beide ruimten. Omdat \(x\in R(P)\) is \(x=Px\), en omdat \(x\in N(P)\) is \(Px=0\). Dus \(x=0\).</li>
<li>\(\dim R(P)+\dim N(P)=m\). Dat volgt uit de eerste dimensiestelling en de vorige eigenschap.</li>
<li>De ontbinding volgens \(R(P)\) en \(N(P)\) is uniek. Stel \(v=x_1+y_1=x_2+y_2\) met \(x_1,x_2\in R(P)\) en \(y_1,y_2\in N(P)\). Voor \(i\in\{1,2\}\) is \(Pv=Px_i+Py_i=Px_i=x_i\). Dus \(x_1=x_2\).</li></ul>
<p>Meetkundig projecteert \(P\) een vector op de ruimte \(R(P)\), in de richting die \(N(P)\) bepaalt.</p>

<h2>De complementaire projector</h2>
<p>De matrix \(\widetilde P=I-P\) is ook een projector, want</p>
$$\widetilde P^2=(I-P)^2=I-P-P+P^2=I-P=\widetilde P.$$
<p>Verder is \(R(I-P)=N(P)\) en \(N(I-P)=R(P)\). Je kan de ontbinding (2.8) dus ook schrijven als</p>
$$v=\underbrace{(I-\widetilde P)v}_{\in R(P)}+\underbrace{\widetilde Pv}_{\in N(P)}.$$
<p>De matrix \(\widetilde P\) projecteert op \(N(P)\), in de richting die \(R(P)\) bepaalt. Daarom heet ze de <b>complementaire projector</b> van \(P\).</p>

<h2>Voorbeeld 2.3, een scheve projector</h2>
<p>Neem</p>
$$P=\begin{bmatrix}1&0&0\\0&1&-1\\0&0&0\end{bmatrix}. \tag{2.9}$$
<p>Er geldt \(P^2=P\), dus \(P\) is een projector. Het bereik en de nulruimte zijn</p>
$$\begin{aligned}R(P)&=[x_1\ x_2\ 0]^T,\\N(P)&=\bigl\{k\,[0\ 1\ 1]^T\mid k\in\mathbb{C}\bigr\}.\end{aligned} \tag{2.10}$$
<p>\(P\) projecteert dus op de grond \(x_3=0\), langs de richting \([0\ 1\ 1]^T\). Denk aan een zon die schuin onder 45° schijnt. Voor \(v=[1\ 1\ 1]^T\) is de schaduw \(Pv=[1\ 0\ 0]^T\). De figuur toont het zijaanzicht, \(x_1\) blijft gewoon \(1\).</p>
<figure class="h2-fig-vb23" style="max-width:300px;margin:8px 0"></figure>
<p>De complementaire projector doet het omgekeerde. Hij projecteert op de rechte \(N(P)\), langs het vlak \(R(P)\).</p>
$$\widetilde P=I-P=\begin{bmatrix}0&0&0\\0&0&1\\0&0&1\end{bmatrix}$$
<p>Voor \(w=[1\ 2\ 3]^T\) is \(\widetilde Pw=[0\ 3\ 3]^T\). Het verschil \(w-\widetilde Pw=[1\ {-1}\ 0]^T\) ligt in het grondvlak \(R(P)\).</p>
<p>Figuur 2.2 zet beide projectoren naast elkaar, voor dezelfde \(v=[1\ 1\ 1]^T\). Het grondvlak is \(R(P)\), de rode rechte is \(N(P)\).</p>
<ul>
<li>Links valt \(v\) langs de rode rechte op het grondvlak. Dat geeft \(Pv=[1\ 0\ 0]^T\).</li>
<li>Rechts schuift \(v\) evenwijdig met het grondvlak tot op de rode rechte. Dat geeft \(\widetilde Pv=[0\ 1\ 1]^T\).</li>
</ul>
<p>Samen geven ze terug \(v\), want \(Pv+\widetilde Pv=v\). Sleep een figuur om ze te draaien.</p>
<div class="split h2-fig-22" style="margin:8px 0;align-items:end"></div>

<h2>Een projector bouwen met gegeven ruimten</h2>
<p>In de praktijk is het omgekeerde probleem interessanter. Je krijgt twee deelruimten \(\mathcal S_1\) en \(\mathcal S_2\) met</p>
$$\dim(\mathcal S_1)=n,\qquad\dim(\mathcal S_2)=m-n,\qquad\mathcal S_1\cap\mathcal S_2=\{0\}. \tag{2.11}$$
<p>Zoek een idempotente matrix \(P_{\mathcal S_1,\mathcal S_2}\) die projecteert op \(\mathcal S_1\) in de richting van \(\mathcal S_2\).</p>
<p>Neem een basis \(a_1,\ldots,a_n\) van \(\mathcal S_1\) en een basis \(b_1,\ldots,b_n\) van het orthogonaal complement \(\mathcal S_2^\perp\). Zet ze als kolommen in de \(m\times n\)-matrices \(A\) en \(B\). Neem een willekeurige vector \(v\in\mathbb{C}^m\). De vector \(v_1=P_{\mathcal S_1,\mathcal S_2}v\) moet in \(\mathcal S_1\) liggen, dus is hij een combinatie van de kolommen van \(A\), \(v_1=Ay\). Je eist</p>
$$(v-v_1)\in\mathcal S_2\iff(v-v_1)\perp\mathcal S_2^\perp=\langle b_1,\ldots,b_n\rangle.$$
<p>Dat geeft achtereenvolgens</p>
$$\begin{aligned}b_j^*(v-v_1)&=0,\qquad j=1,2,\ldots,n,\\B^*(v-v_1)&=0,\\B^*(v-Ay)&=0,\\B^*v&=B^*Ay.\end{aligned}$$
<p>Onder de voorwaarden (2.11) is de \(n\times n\)-matrix \(B^*A\) inverteerbaar. De cursus vraagt je dat zelf te bewijzen. Het bewijs staat hieronder. Je vindt dan</p>
$$y=(B^*A)^{-1}B^*v,\qquad v_1=Ay=A(B^*A)^{-1}B^*v,$$
<p>en dus</p>
$$P_{\mathcal S_1,\mathcal S_2}=A(B^*A)^{-1}B^*. \tag{2.12}$$
<p>Die matrix is inderdaad idempotent. Schrijf \(P^2=A(B^*A)^{-1}\,(B^*A)\,(B^*A)^{-1}B^*\). Het middelste product geeft \(I\), dus \(P^2=P\).</p></div>`,
    );
    {
      const fig = root.querySelector(".h2-fig-vb23");
      const S = 85,
        X = (x) => 60 + x * S,
        Y = (y) => 188 - y * S,
        SUN = "color-mix(in srgb, var(--warm) 70%, #f5c400)";
      const ln = (p, q, st) =>
        `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" style="${st};stroke-linecap:round"/>`;
      const tx = (x, y, t, col, an, it) =>
        `<text x="${X(x)}" y="${Y(y)}" text-anchor="${an || "middle"}" style="fill:${col};font-size:15px;${it ? "font-style:italic" : ""}">${t}</text>`;
      fig.innerHTML = `<svg viewBox="0 0 300 232" width="100%" role="img" aria-label="zijaanzicht: paal met top v op hoogte 1 boven x2 = 1, zon onder 45 graden, schaduw Pv in de oorsprong">
<rect x="0" y="${Y(0)}" width="300" height="${232 - Y(0)}" style="fill:var(--surface-2)"/>
${ln([-0.6, 0], [2.8, 0], "stroke:var(--muted);stroke-width:2.4")}${ln([0, -0.3], [0, 1.9], "stroke:var(--line);stroke-width:1.4")}
${ln([1.75, 1.75], [0, 0], "stroke:var(--warm);stroke-width:2.2")}
${ln([0, 0], [1, 0], "stroke:var(--ink);stroke-width:7")}${ln([1, 0], [1, 1], "stroke:color-mix(in srgb, var(--ink) 75%, var(--surface));stroke-width:6")}
<circle cx="${X(1.85)}" cy="${Y(1.85)}" r="14" style="fill:${SUN};stroke:var(--warm);stroke-width:2"/>
<circle cx="${X(1)}" cy="${Y(1)}" r="6" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/><circle cx="${X(0)}" cy="${Y(0)}" r="5" style="fill:var(--accent)"/>
${tx(0.85, 1.05, "v", "var(--ink)", "end", true)}${tx(0, -0.3, "Pv", "var(--accent)", "middle", true)}${tx(2.75, -0.25, "x₂", "var(--muted)", "end", true)}${tx(-0.1, 1.8, "x₃", "var(--muted)", "end", true)}${tx(1.3, 0.62, "[0 1 1]ᵀ", "var(--warm)", "start")}
</svg>`;
    }
    // Figuur 2.2 als twee draaibare 3D-figuren: sleep om te draaien (helpers ook gebruikt door Voorbeeld 2.5 en de speciale gevallen)
    const box = root.querySelector(".h2-fig-22"),
      D2R = Math.PI / 180,
      SUN = "color-mix(in srgb, var(--warm) 70%, #f5c400)";
    const RED = "var(--hot)",
      INK = "var(--ink)",
      ACC = "var(--accent)",
      WARM = "var(--warm)",
      MUT = "var(--muted)";
    const scene = (items, C, R, aria, az0) => {
      const div = document.createElement("div");
      div.innerHTML = `<svg viewBox="0 0 300 260" width="100%" style="max-width:320px;display:block;touch-action:none;cursor:grab;user-select:none" role="img" aria-label="${aria}"></svg>`;
      const svg = div.firstChild;
      let az = az0 * D2R,
        el = 22 * D2R,
        drag = null;
      const S = 105 / R;
      const pr = (u) => {
        const v = [u[0] - C[0], u[1] - C[1], u[2] - C[2]];
        const x = v[0] * Math.cos(az) + v[1] * Math.sin(az),
          y =
            -Math.sin(el) * Math.sin(az) * v[0] +
            Math.sin(el) * Math.cos(az) * v[1] +
            Math.cos(el) * v[2];
        return [150 + S * x, 132 - S * y];
      };
      const draw = () => {
        svg.innerHTML = items
          .map((it) => {
            if (it.poly)
              return `<polygon points="${it.pts
                .map((q) =>
                  pr(q)
                    .map((z) => z.toFixed(1))
                    .join(","),
                )
                .join(
                  " ",
                )}" style="fill:${it.fill};stroke:var(--line);stroke-width:1"/>`;
            if (it.seg) {
              const [x1, y1] = pr(it.pts[0]),
                [x2, y2] = pr(it.pts[1]);
              let head = "",
                ex = x2,
                ey = y2;
              if (it.arrow) {
                const g = Math.atan2(y2 - y1, x2 - x1),
                  L = 10,
                  h = 4.5;
                ex = x2 - L * Math.cos(g);
                ey = y2 - L * Math.sin(g);
                head = `<polygon points="${x2},${y2} ${ex - h * Math.sin(g)},${ey + h * Math.cos(g)} ${ex + h * Math.sin(g)},${ey - h * Math.cos(g)}" style="fill:${it.col}"/>`;
              }
              return (
                `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" style="stroke:${it.col};stroke-width:${it.w || 2};stroke-linecap:round${it.dash ? ";stroke-dasharray:" + it.dash : ""}"/>` +
                head
              );
            }
            const [x, y] = pr(it.p);
            if (it.sun)
              return `<circle cx="${x}" cy="${y}" r="10" style="fill:${SUN};stroke:var(--warm);stroke-width:2"/>`;
            if (it.dot)
              return `<circle cx="${x}" cy="${y}" r="4" style="fill:${it.col}"/>`;
            return `<text x="${x + (it.dx || 0)}" y="${y + (it.dy || 0)}" text-anchor="${it.an || "middle"}" style="fill:${it.col};font-size:14px;${it.it ? "font-style:italic" : ""};pointer-events:none">${it.t}</text>`;
          })
          .join("");
      };
      svg.addEventListener("pointerdown", (e) => {
        drag = [e.clientX, e.clientY];
        svg.setPointerCapture(e.pointerId);
        svg.style.cursor = "grabbing";
      });
      svg.addEventListener("pointermove", (e) => {
        if (!drag) return;
        az -= (e.clientX - drag[0]) * 0.01;
        el = Math.max(
          -5 * D2R,
          Math.min(80 * D2R, el + (e.clientY - drag[1]) * 0.01),
        );
        drag = [e.clientX, e.clientY];
        draw();
      });
      const end = () => {
        drag = null;
        svg.style.cursor = "grab";
      };
      svg.addEventListener("pointerup", end);
      svg.addEventListener("pointercancel", end);
      draw();
      return div;
    };
    const plane = (x1, x2, h, fill) => ({
      poly: true,
      fill,
      pts: [
        [x1[0], x2[0], h],
        [x1[1], x2[0], h],
        [x1[1], x2[1], h],
        [x1[0], x2[1], h],
      ],
    });
    const grid = (x1, x2) => {
      const g = [];
      for (let a = Math.ceil(x1[0]); a <= x1[1]; a++)
        g.push({
          seg: true,
          pts: [
            [a, x2[0], 0],
            [a, x2[1], 0],
          ],
          col: "var(--line)",
          w: 1,
        });
      for (let b = Math.ceil(x2[0]); b <= x2[1]; b++)
        g.push({
          seg: true,
          pts: [
            [x1[0], b, 0],
            [x1[1], b, 0],
          ],
          col: "var(--line)",
          w: 1,
        });
      return g;
    };
    const axes = (L, H) => [
      {
        seg: true,
        pts: [
          [0, 0, 0],
          [L, 0, 0],
        ],
        col: MUT,
        w: 1.2,
      },
      {
        seg: true,
        pts: [
          [0, 0, 0],
          [0, L, 0],
        ],
        col: MUT,
        w: 1.2,
      },
      {
        seg: true,
        pts: [
          [0, 0, 0],
          [0, 0, H],
        ],
        col: MUT,
        w: 1.2,
      },
      { t: "x₁", p: [L + 0.25, 0, 0], col: MUT, it: true },
      { t: "x₂", p: [0, L + 0.25, 0], col: MUT, it: true },
      { t: "x₃", p: [0, 0, H + 0.25], col: MUT, it: true },
    ];
    const G = "color-mix(in srgb, var(--ink) 9%, var(--surface))";
    const left = scene(
      [
        plane([-1.5, 2.5], [-1.5, 2.5], 0, G),
        ...grid([-1.5, 2.5], [-1.5, 2.5]),
        ...axes(2.3, 1.8),
        {
          seg: true,
          pts: [
            [0, -1.6, -1.6],
            [0, 2.3, 2.3],
          ],
          col: RED,
          w: 2.4,
        },
        { t: "N(P)", p: [0, 2.3, 2.3], col: RED, dx: 6, dy: -6, an: "start" },
        {
          seg: true,
          pts: [
            [1, 1.9, 1.9],
            [1, 0, 0],
          ],
          col: WARM,
          w: 2,
          dash: "5 4",
        },
        {
          seg: true,
          arrow: true,
          pts: [
            [0, 0, 0],
            [1, 0, 0],
          ],
          col: ACC,
          w: 3,
        },
        {
          seg: true,
          arrow: true,
          pts: [
            [0, 0, 0],
            [1, 1, 1],
          ],
          col: INK,
          w: 2.4,
        },
        { sun: true, p: [1, 2.05, 2.05] },
        { t: "v", p: [1, 1, 1], col: INK, it: true, dx: -10, dy: -6 },
        { t: "Pv", p: [1, 0, 0], col: ACC, it: true, dy: 18 },
        { t: "R(P)", p: [2.3, -1.3, 0], col: MUT, dy: 16 },
      ],
      [0.5, 0.4, 0.5],
      2.3,
      "P projecteert v op het grondvlak R(P), evenwijdig met de rode rechte N(P). Sleep om te draaien.",
      60,
    );
    const right = scene(
      [
        plane([-1.5, 2.5], [-1.5, 2.5], 0, G),
        ...grid([-1.5, 2.5], [-1.5, 2.5]),
        ...axes(2.3, 1.8),
        {
          seg: true,
          pts: [
            [0, -1.6, -1.6],
            [0, 2.3, 2.3],
          ],
          col: RED,
          w: 2.4,
        },
        { t: "N(P)", p: [0, 2.3, 2.3], col: RED, dx: 6, dy: -6, an: "start" },
        {
          seg: true,
          pts: [
            [1, 1, 1],
            [0, 1, 1],
          ],
          col: WARM,
          w: 2,
          dash: "5 4",
        },
        {
          seg: true,
          arrow: true,
          pts: [
            [0, 0, 0],
            [0, 1, 1],
          ],
          col: ACC,
          w: 3,
        },
        {
          seg: true,
          arrow: true,
          pts: [
            [0, 0, 0],
            [1, 1, 1],
          ],
          col: INK,
          w: 2.4,
        },
        {
          t: "v",
          p: [1, 1, 1],
          col: INK,
          it: true,
          dx: 10,
          dy: 4,
          an: "start",
        },
        {
          t: "P̃v",
          p: [0, 1, 1],
          col: ACC,
          it: true,
          dx: -10,
          dy: -4,
          an: "end",
        },
        { t: "R(P)", p: [2.3, -1.3, 0], col: MUT, dy: 16 },
      ],
      [0.5, 0.4, 0.5],
      2.3,
      "De complementaire projector schuift dezelfde v evenwijdig met het grondvlak R(P) tot op de rode rechte N(P). Sleep om te draaien.",
      60,
    );
    box.append(left, right);
    add(
      root,
      P(
        tex`<p><b>Idee van het bewijs.</b> Een vierkante matrix is inverteerbaar als enkel de nulvector op nul wordt afgebeeld. Een vector die \(B^*A\) op nul afbeeldt, geeft een vector die in beide ruimten tegelijk ligt.</p>
<p>Stel \(B^*Ay=0\). Noem \(x=Ay\). Dan ligt \(x\) in \(\mathcal S_1\), want het is een combinatie van de kolommen van \(A\). En \(B^*x=0\) zegt dat \(x\) loodrecht staat op alle \(b_j\), dus op \(\mathcal S_2^\perp\). Dan ligt \(x\) in \((\mathcal S_2^\perp)^\perp=\mathcal S_2\). Volgens (2.11) is \(\mathcal S_1\cap\mathcal S_2=\{0\}\), dus \(x=Ay=0\). Omdat de kolommen van \(A\) een basis zijn, zijn ze lineair onafhankelijk, en dus is \(y=0\). De matrix \(B^*A\) is inverteerbaar.</p>`,
        "Bewijs dat \\(B^*A\\) inverteerbaar is",
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 2.4, terug naar (2.9)</h2>
<p>Neem de ruimten (2.10) van het vorige voorbeeld. Een mogelijke keuze voor \(A\) en \(B\) is</p>
$$A=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix},\qquad B=\begin{bmatrix}1&1\\0&1\\0&-1\end{bmatrix}.$$
<p>De kolommen van \(A\) spannen het vlak \(x_3=0\) op. De kolommen van \(B\) staan loodrecht op \([0\ 1\ 1]^T\), dus ze spannen \(N(P)^\perp\) op. Invullen in (2.12) geeft opnieuw (2.9).</p>

<h2>Orthogonale projectoren</h2></div>`,
    );
    add(
      root,
      B(
        "definitie",
        " 2.2.3: orthogonale projector",
        tex`<p>Een projector \(P\) is <b>orthogonaal</b> als \(R(P)\) en \(N(P)\) loodrecht op elkaar staan. Een projector die niet orthogonaal is, heet een <b>scheve projector</b>.</p>`,
      ),
    );
    add(
      root,
      B(
        "eigenschap",
        " 2.1",
        tex`<p>Een projector \(P\) is orthogonaal als en slechts als \(P=P^*\).</p>`,
      ),
    );
    add(
      root,
      P(tex`<p><b>Idee van het bewijs.</b> Kies een orthonormale basis die eerst \(R(P)\) en dan \(N(P)\) opspant. In die basis is \(P\) een diagonaalmatrix met enen en nullen. Die is reëel en symmetrisch, dus \(P=P^*\). Omgekeerd maakt \(P=P^*\) het inwendig product van een vector uit \(R(P)\) en een uit \(N(P)\) nul.</p>
<p><b>De voorwaarde is nodig.</b> Neem een orthonormale basis \(q_1,\ldots,q_n\) van \(R(P)\) en een orthonormale basis \(q_{n+1},\ldots,q_m\) van \(N(P)\). Omdat beide ruimten volgens de definitie loodrecht op elkaar staan, is \(Q=[q_1\ \cdots\ q_n\ q_{n+1}\ \cdots\ q_m]\) een unitaire matrix. Dan is</p>
$$\begin{aligned}PQ&=[q_1\ \cdots\ q_n\ 0\ \cdots\ 0]\\\implies Q^*PQ&=\operatorname{diag}(1,\ldots,1,0,\ldots,0).\end{aligned}$$
<p>Omdat \(Q^*PQ\) reëel en diagonaal is, is \(Q^*PQ=(Q^*PQ)^*=Q^*P^*Q\). Vermenigvuldig links met \(Q\) en rechts met \(Q^*\). Dan volgt \(P=P^*\).</p>
<p><b>De voorwaarde is voldoende.</b> Neem een willekeurige \(x=Pu\in R(P)\) en \(y\in N(P)\). Dan is</p>
$$x^*y=(Pu)^*y=u^*P^*y=u^*Py=0.$$
<p>De ruimten \(R(P)\) en \(N(P)\) staan dus loodrecht op elkaar.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><h2>De orthogonale projector op een deelruimte</h2>
<p>Bouw nu een projector \(P_{\mathcal D}\) die orthogonaal projecteert op een gegeven ruimte \(\mathcal D\) van dimensie \(n\). Vertrek van basisvectoren \(a_1,\ldots,a_n\) van \(\mathcal D\), de kolommen van \(A\). De afleiding is dezelfde als voor de scheve projector. Nu eis je dat</p>
$$(v-v_1)\perp\mathcal D=\langle a_1,\ldots,a_n\rangle.$$
<p>Dat is (2.12) met \(B=A\). Je vindt</p>
$$P_{\mathcal D}=A(A^*A)^{-1}A^*. \tag{2.13}$$
<p>Merk op dat \(P_{\mathcal D}=P_{\mathcal D}^*\), zoals Eigenschap 2.1 voorspelt. Je kan ook aantonen dat \(\|P_{\mathcal D}\|_2=1\), bijvoorbeeld met de singuliere-waardenontbinding van \(A\). Een korte redenering zonder die ontbinding gaat zo. Voor elke \(v\) is \(v=P_{\mathcal D}v+(I-P_{\mathcal D})v\), met twee stukken die loodrecht op elkaar staan. Volgens Pythagoras is dan \(\|v\|_2^2=\|P_{\mathcal D}v\|_2^2+\|(I-P_{\mathcal D})v\|_2^2\ge\|P_{\mathcal D}v\|_2^2\). Voor \(v\in\mathcal D\) geldt de gelijkheid.</p>
<p>De projector op het orthogonaal complement van \(\mathcal D\) is de complementaire projector.</p>
$$P_{\mathcal D^\perp}=I-P_{\mathcal D}=I-A(A^*A)^{-1}A^*$$
<p>Waarom is de orthogonale projectie zo belangrijk? Van alle projecties op \(\mathcal D\) geeft ze het punt dat het dichtst bij \(v\) ligt. Vergelijk in het vorige voorbeeld de scheve projector (2.9) met de orthogonale projector \(\operatorname{diag}(1,1,0)\) op hetzelfde vlak. Voor \(v=[1\ 1\ 1]^T\) geeft de scheve projector \([1\ 0\ 0]^T\), op afstand \(\sqrt2\). De orthogonale projector geeft \([1\ 1\ 0]^T\), op afstand \(1\). De laatste les van dit hoofdstuk bewijst dat dit altijd zo is.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>De reflector</h2>
<p>We veralgemenen dit idee naar een deelruimte \(\mathcal D\). Neem een vector \(u\) en de orthogonale projector \(P_{u^\perp}\) op het orthogonaal complement van \(u\). In \(\mathbb R^3\) is dat het vlak met normaalvector \(u\).</p>
$$P_{u^\perp}=I-\frac{uu^T}{u^Tu},\qquad H=2P_{u^\perp}-I=I-2\frac{uu^T}{u^Tu}. $$
<p>De <b>reflector</b> of spiegeling \(H\) ten opzichte van dat vlak beeldt \(v\) af op \(Hv\). Je projecteert eerst \(v\) op het vlak en gaat daarna even ver verder aan de andere kant. In de figuur is \(u=[0\ 0\ 1]^T\) en \(v=[1\ 1\ 1]^T\): de projectie is \([1\ 1\ 0]^T\) en het spiegelbeeld is \([1\ 1\ {-1}]^T\).</p>
<figure class="h2-fig-reflector" style="max-width:380px;margin:8px 0"></figure>
<p>De reflector is unitair en Hermitisch: \(H^*=H\). Bovendien geldt</p>
$$H^2=\left(I-2\frac{uu^T}{u^Tu}\right)^2=I.$$
<p>Twee keer spiegelen brengt je dus terug bij de oorspronkelijke vector.</p></div>`,
    );
    {
      const fig = root.querySelector(".h2-fig-reflector");
      fig.innerHTML = `<svg viewBox="0 0 360 245" width="100%" role="img" aria-label="Spiegeling van v over het vlak x3 gelijk aan nul: de loodrechte projectie ligt halverwege v en Hv">
<polygon points="38,176 214,176 322,114 146,114" style="fill:var(--surface-2);stroke:var(--line);stroke-width:1.5"/>
<line x1="72" y1="160" x2="270" y2="42" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 5"/>
<line x1="72" y1="160" x2="72" y2="210" style="stroke:var(--warm);stroke-width:2.5"/>
<line x1="72" y1="110" x2="72" y2="160" style="stroke:var(--accent);stroke-width:3"/>
<circle cx="72" cy="110" r="5" style="fill:var(--ink)"/><circle cx="72" cy="160" r="5" style="fill:var(--accent)"/><circle cx="72" cy="210" r="5" style="fill:var(--warm)"/>
<text x="86" y="106" style="fill:var(--ink);font-size:15px;font-style:italic">v</text><text x="87" y="156" style="fill:var(--accent);font-size:14px">Pᵤ⊥v</text><text x="87" y="215" style="fill:var(--warm);font-size:15px;font-style:italic">Hv</text>
<text x="260" y="193" style="fill:var(--muted);font-size:14px">vlak u⊥</text><text x="282" y="69" style="fill:var(--muted);font-size:13px">u</text>
</svg>`;
    }

    // ---- demo: paal, zon en schaduw (scheve vs orthogonale projectie) ----
    add(
      root,
      tex`<div class="prose"><h2>Demo, welke projectie ligt het dichtst bij \(v\)?</h2>
<p>Zie \(v\) als de top van een paal en \(Pv\) als de schaduw van die top op de grond. De zonnestralen lopen evenwijdig met \(N(P)\). Sleep de zon. Waar moet ze staan zodat de schaduw zo dicht mogelijk bij de top van de paal ligt? De lijn van \(v\) naar \(Pv\) wordt groen zodra ze het kortst is.</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      let W = 320;
      const H = 320,
        S = 55,
        GY = 265,
        X = (x) => W / 2 + x * S,
        Y = (y) => GY - y * S,
        RS = 1.9;
      const XM = () => W / 2 / S - 0.3;
      const START = { v: [-0.6, 2], a: 50 };
      let P = JSON.parse(JSON.stringify(START)),
        drag = null;
      const line = (p, q, col, w, dash) =>
        `<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
      const txt = (x, y, t, col, anchor, it) =>
        `<text x="${x}" y="${y}" text-anchor="${anchor || "middle"}" style="fill:${col};font-size:15px;${it ? "font-style:italic;" : ""}pointer-events:none">${t}</text>`;
      c.insertAdjacentHTML(
        "beforeend",
        `<button type="button" class="p-reset" style="height:28px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer;padding:0 10px">beginstand</button>`,
      );
      out.innerHTML = `<svg class="p-svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;max-height:360px;touch-action:none;user-select:none;overflow:hidden" role="img" aria-label="een paal met top v, een sleepbare zon en de schaduw Pv op de grond"></svg>`;
      const svg = out.querySelector(".p-svg");
      const SUN = "color-mix(in srgb, var(--warm) 70%, #f5c400)";
      const draw = () => {
        const v = P.v,
          a = (P.a * Math.PI) / 180,
          ca = Math.cos(a),
          sa = Math.sin(a);
        // stralen komen uit de richting (ca, sa) en lopen naar beneden: Pv = v - (v_y / sa) (ca, sa)
        const Pv = [v[0] - (v[1] * ca) / sa, 0],
          sun = [v[0] + RS * ca, v[1] + RS * sa];
        const far = 20;
        let s = `<rect x="0" y="${Y(0)}" width="${W}" height="${H - Y(0)}" style="fill:var(--surface-2)"/>`;
        for (let k = -6; k <= 6; k++) {
          const o = [v[0] + (k * 0.9) / sa, v[1]];
          s += line(
            [o[0] + far * ca, o[1] + far * sa],
            [o[0] - (o[1] / sa) * ca, 0],
            "color-mix(in srgb, var(--warm) 30%, transparent)",
            1.2,
            "3 6",
          );
        }
        s +=
          line([-XM() - 2, 0], [XM() + 2, 0], "var(--muted)", 2.4) +
          txt(W - 8, Y(0) + 20, "grond R(P)", "var(--muted)", "end");
        s += line([v[0], 0], Pv, "var(--ink)", 7);
        const ok = Math.abs(P.a - 90) < 0.5;
        s += line(sun, v, "var(--warm)", 2);
        s += line(
          [v[0], 0],
          v,
          "color-mix(in srgb, var(--ink) 75%, var(--surface))",
          6,
        );
        s += line(v, Pv, ok ? "var(--ok)" : "var(--warm)", ok ? 6 : 3.2);
        s +=
          `<circle cx="${X(Pv[0])}" cy="${Y(0)}" r="5" style="fill:var(--accent)"/>` +
          txt(X(Pv[0]), Y(0) + 22, "Pv", "var(--accent)", "middle", true);
        s += `<circle data-k="sun" cx="${X(sun[0])}" cy="${Y(sun[1])}" r="15" style="fill:${SUN};stroke:var(--warm);stroke-width:2;cursor:grab"/><circle data-k="sun" cx="${X(sun[0])}" cy="${Y(sun[1])}" r="26" style="fill:transparent;cursor:grab"/>`;
        s += txt(X(sun[0]), Y(sun[1]) - 22, "zon", "var(--warm)");
        s += `<circle data-k="v" cx="${X(v[0])}" cy="${Y(v[1])}" r="8" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5;cursor:grab"/><circle data-k="v" cx="${X(v[0])}" cy="${Y(v[1])}" r="22" style="fill:transparent;cursor:grab"/>`;
        s += txt(X(v[0]) - 16, Y(v[1]) + 5, "v", "var(--ink)", "end", true);
        svg.innerHTML = s;
      };
      const fit = () => {
        const cw = out.clientWidth || 320,
          nw = Math.max(
            320,
            Math.round((cw * H) / Math.min(360, (cw * H) / 320)),
          );
        if (nw !== W) {
          W = nw;
          svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
          draw();
          const u = svg.closest(".demo-body, figure");
          if (u) u.style.minHeight = "";
        }
      };
      if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(out);
      const toWorld = (e) => {
        const pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const r = pt.matrixTransform(svg.getScreenCTM().inverse());
        return [(r.x - W / 2) / S, (GY - r.y) / S];
      };
      svg.addEventListener("pointerdown", (e) => {
        const k = e.target.dataset && e.target.dataset.k;
        if (!k) return;
        drag = k;
        svg.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      svg.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const p = toWorld(e);
        if (drag === "v")
          P.v = [
            Math.max(-XM(), Math.min(XM(), p[0])),
            Math.max(0.6, Math.min(2.3, p[1])),
          ];
        else {
          // de zon draait rond de top van de paal, tussen 20° en 160° boven de grond; vast op 90° binnen 3°
          let d = (Math.atan2(p[1] - P.v[1], p[0] - P.v[0]) * 180) / Math.PI;
          if (d < 0) d = d < -90 ? 160 : 20;
          d = Math.max(20, Math.min(160, d));
          if (Math.abs(d - 90) < 3) d = 90;
          P.a = d;
        }
        draw();
      });
      const end = () => {
        drag = null;
      };
      svg.addEventListener("pointerup", end);
      svg.addEventListener("pointercancel", end);
      c.querySelector(".p-reset").addEventListener("click", () => {
        P = JSON.parse(JSON.stringify(START));
        draw();
      });
      draw();
    }

    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 2.5, een orthogonale projector</h2>
<p>Projecteer \(v=[1\ 2\ 3]^T\) loodrecht op het vlak</p>
$$\mathcal D=\left\langle\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}1\\1\\0\end{bmatrix}\right\rangle=\langle a_1,a_2\rangle.$$
<p>Met \(A=[a_1\ a_2]\) is</p>
$$A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad(A^TA)^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}.$$
<p>Formule (2.13) geeft dan</p>
$$P_{\mathcal D}=A(A^TA)^{-1}A^T=\frac13\begin{bmatrix}2&1&1\\1&2&-1\\1&-1&2\end{bmatrix}.$$
<p>Die matrix is symmetrisch, \(P_{\mathcal D}^2=P_{\mathcal D}\) en haar rang is \(2\). De projectie van \(v\) is</p>
$$P_{\mathcal D}v=\frac13\begin{bmatrix}7\\2\\5\end{bmatrix}=\frac53a_1+\frac23a_2.$$
<p>Het verschil \(v-P_{\mathcal D}v=\frac43[-1\ 1\ 1]^T\) staat loodrecht op \(a_1\) en op \(a_2\). In het beeld van de zon staat de zon nu recht boven het vlak \(\mathcal D\), en de groene lijn is de kortste weg van \(v\) naar het vlak. Sleep de figuur om ze te draaien.</p>
<div class="h2-fig-25" style="margin:8px 0"></div>

<h2>Twee speciale gevallen</h2>
<p><b>Projectie op een rechte.</b> Bestaat de basis uit één vector \(a\), dan is \(A^*A=a^*a\) een getal en wordt (2.13)</p>
$$P_{\langle a\rangle}=\frac{aa^*}{a^*a}=\frac{aa^*}{\|a\|_2^2},\qquad P_{\langle a\rangle^\perp}=I-\frac{aa^*}{a^*a}. \tag{2.14}$$
<p>Voor \(a=[1\ 2\ 2]^T\) en \(v=[3\ 0\ 0]^T\) is \(P_{\langle a\rangle}v=\frac{a^Tv}{a^Ta}\,a=\frac39\,a=\frac13[1\ 2\ 2]^T\). Dat is het linkerluik.</p>
<p><b>Een orthonormale basis.</b> Zijn de kolommen van \(Q=[q_1\ \cdots\ q_n]\) orthonormaal, dan is \(Q^*Q=I\) en wordt (2.13)</p>
$$P_{\mathcal D}=QQ^*,\qquad P_{\mathcal D^\perp}=I-QQ^*. \tag{2.15}$$
<p>Dus</p>
$$P_{\mathcal D}v=QQ^*v=\sum_{i=1}^{n}(q_i^*v)\,q_i. \tag{2.16}$$
<p>Je projecteert op elke basisvector apart en telt de stukken op, zonder stelsel. Het rechterluik toont dat voor \(q_1=e_1\), \(q_2=e_2\) en \(v=[2\ 1\ 2]^T\). Dan is \(P_{\mathcal D}v=2q_1+1q_2=[2\ 1\ 0]^T\).</p>
<div class="split h2-fig-sg" style="margin:8px 0;align-items:end"></div></div>`,
    );
    {
      const n = [-1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)],
        v = [1, 2, 3],
        Pv = [7 / 3, 2 / 3, 5 / 3],
        a1 = [1, 0, 1],
        a2 = [1, 1, 0];
      const at = (s1, t1) => [
        s1 * a1[0] + t1 * a2[0],
        s1 * a1[1] + t1 * a2[1],
        s1 * a1[2] + t1 * a2[2],
      ];
      const pl = [];
      for (let k = 0; k <= 3; k++)
        pl.push({
          seg: true,
          pts: [at(k - 0.5, -0.6), at(k - 0.5, 1.6)],
          col: "var(--line)",
          w: 1,
        });
      for (let k = 0; k <= 2; k++)
        pl.push({
          seg: true,
          pts: [at(-0.6, k - 0.5), at(2.4, k - 0.5)],
          col: "var(--line)",
          w: 1,
        });
      // rechte-hoekje bij Pv: langs n en langs de richting van Pv in het vlak
      const u = Pv.map((x) => -x / Math.hypot(...Pv)),
        e = 0.22,
        c1 = Pv.map((x, i) => x + e * n[i]),
        c2 = Pv.map((x, i) => x + e * n[i] + e * u[i]),
        c3 = Pv.map((x, i) => x + e * u[i]);
      const fig25 = scene(
        [
          {
            poly: true,
            fill: G,
            pts: [at(-0.6, -0.6), at(2.4, -0.6), at(2.4, 1.6), at(-0.6, 1.6)],
          },
          ...pl,
          ...axes(2.6, 3.2),
          { seg: true, arrow: true, pts: [[0, 0, 0], a1], col: MUT, w: 1.8 },
          { seg: true, arrow: true, pts: [[0, 0, 0], a2], col: MUT, w: 1.8 },
          { t: "a₁", p: a1, col: MUT, it: true, dx: -10, dy: -4 },
          { t: "a₂", p: a2, col: MUT, it: true, dx: 10, dy: 12 },
          {
            seg: true,
            pts: [v.map((x, i) => x + 0.9 * n[i]), v],
            col: WARM,
            w: 2,
          },
          { sun: true, p: v.map((x, i) => x + 1.0 * n[i]) },
          { seg: true, pts: [c1, c2], col: "var(--ok)", w: 1.4 },
          { seg: true, pts: [c2, c3], col: "var(--ok)", w: 1.4 },
          { seg: true, pts: [v, Pv], col: "var(--ok)", w: 3.2 },
          { seg: true, arrow: true, pts: [[0, 0, 0], Pv], col: ACC, w: 3 },
          { seg: true, arrow: true, pts: [[0, 0, 0], v], col: INK, w: 2.4 },
          { t: "v", p: v, col: INK, it: true, dx: 10, dy: 4, an: "start" },
          { t: "P𝒟v", p: Pv, col: ACC, it: true, dx: 10, dy: 14, an: "start" },
          {
            t: "𝒟",
            p: at(2.4, 1.6),
            col: MUT,
            it: true,
            dx: 6,
            dy: 4,
            an: "start",
          },
        ],
        [1, 1, 1.4],
        2.9,
        "v wordt loodrecht geprojecteerd op het vlak D opgespannen door a1 en a2; de groene lijn staat loodrecht op het vlak. Sleep om te draaien.",
        -80,
      );
      fig25.firstChild.style.maxWidth = "420px";
      root.querySelector(".h2-fig-25").append(fig25);
      // twee speciale gevallen: projectie op een rechte en met een orthonormale basis
      const a = [1, 2, 2],
        w = [3, 0, 0],
        Pw = [1 / 3, 2 / 3, 2 / 3];
      const lineFig = scene(
        [
          plane([-1, 3.4], [-1, 2.6], 0, G),
          ...grid([-1, 3.4], [-1, 2.6]),
          ...axes(3.2, 2.2),
          {
            seg: true,
            pts: [
              [-0.3, -0.6, -0.6],
              [0.8, 1.6, 1.6],
            ],
            col: ACC,
            w: 2.4,
          },
          { t: "⟨a⟩", p: [0.8, 1.6, 1.6], col: ACC, dx: 8, an: "start" },
          { seg: true, pts: [w, Pw], col: "var(--ok)", w: 3 },
          {
            seg: true,
            arrow: true,
            pts: [[0, 0, 0], a.map((x) => x / 3)],
            col: ACC,
            w: 3,
          },
          { seg: true, arrow: true, pts: [[0, 0, 0], w], col: INK, w: 2.4 },
          { t: "v", p: w, col: INK, it: true, dx: 10, dy: 4, an: "start" },
          { t: "P⟨a⟩v", p: Pw, col: ACC, it: true, dx: -10, dy: -4, an: "end" },
        ],
        [1.4, 0.6, 0.6],
        2.4,
        "v wordt loodrecht geprojecteerd op de rechte door a. Sleep om te draaien.",
        20,
      );
      const v2 = [2, 1, 2];
      const onbFig = scene(
        [
          plane([-0.6, 2.8], [-0.6, 2.2], 0, G),
          ...grid([-0.6, 2.8], [-0.6, 2.2]),
          ...axes(2.7, 2.4),
          { seg: true, pts: [v2, [2, 1, 0]], col: "var(--ok)", w: 3 },
          {
            seg: true,
            pts: [
              [2, 0, 0],
              [2, 1, 0],
            ],
            col: ACC,
            w: 1.6,
            dash: "4 4",
          },
          {
            seg: true,
            pts: [
              [0, 1, 0],
              [2, 1, 0],
            ],
            col: ACC,
            w: 1.6,
            dash: "4 4",
          },
          {
            seg: true,
            arrow: true,
            pts: [
              [0, 0, 0],
              [2, 0, 0],
            ],
            col: MUT,
            w: 2.2,
          },
          {
            seg: true,
            arrow: true,
            pts: [
              [0, 0, 0],
              [0, 1, 0],
            ],
            col: MUT,
            w: 2.2,
          },
          {
            seg: true,
            arrow: true,
            pts: [
              [0, 0, 0],
              [2, 1, 0],
            ],
            col: ACC,
            w: 3,
          },
          { seg: true, arrow: true, pts: [[0, 0, 0], v2], col: INK, w: 2.4 },
          { t: "2q₁", p: [2, 0, 0], col: MUT, it: true, dy: 18 },
          {
            t: "q₂",
            p: [0, 1, 0],
            col: MUT,
            it: true,
            dx: -6,
            dy: -8,
            an: "end",
          },
          { t: "v", p: v2, col: INK, it: true, dx: 10, dy: 4, an: "start" },
          {
            t: "P𝒟v",
            p: [2, 1, 0],
            col: ACC,
            it: true,
            dx: 10,
            dy: 14,
            an: "start",
          },
        ],
        [1, 0.6, 0.8],
        2.3,
        "met een orthonormale basis q1, q2 is de projectie van v de som van twee keer q1 en een keer q2. Sleep om te draaien.",
        50,
      );
      root.querySelector(".h2-fig-sg").append(lineFig, onbFig);
    }
    ui.quiz(root, {
      q: "Welke matrix is een orthogonale projector?",
      opts: [
        "\\(\\begin{bmatrix}1&1\\\\0&0\\end{bmatrix}\\)",
        "\\(\\tfrac12\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix}\\)",
      ],
      correct: 1,
      why: "De tweede is symmetrisch en idempotent, want \\(\\tfrac14\\begin{bmatrix}2&2\\\\2&2\\end{bmatrix}=\\tfrac12\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\). Dat is \\(aa^T/\\|a\\|^2\\) met \\(a=(1,1)\\). De eerste is een projector maar niet symmetrisch, dus scheef. De derde is geen projector, want \\(2^2\\ne2\\).",
    });
  },
});
