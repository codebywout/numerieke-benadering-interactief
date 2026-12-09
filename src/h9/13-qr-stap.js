/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén iteratiestap van het QR-algoritme (§9.2.2.2)
   ===================================================================== */

lessons.push({
  id: "h9-qr-stap",
  title: "Eén stap van het impliciet verschoven QR-algoritme",
  lead: "Hoe zet je één stap van het QR-algoritme? Een eerste reflectie verstoort de Hessenberg-vorm met een uitstulping, en volgende reflecties duwen die uitstulping langs de diagonaal naar buiten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Eén stap van het QR-algoritme maakt van de Hessenberg-matrix een nieuwe gelijkvormige Hessenberg-matrix. Rechtsonder komt die dichter bij een driehoeksmatrix. Je hoeft de stap niet letterlijk uit te voeren. Een eerste reflectie, bepaald door de verschuivingen, verstoort de Hessenberg-vorm linksboven met een uitstulping. Volgende reflecties duwen die uitstulping langs de diagonaal naar buiten. Het resultaat is dezelfde matrix als bij de expliciete stap.</p>
<h2>Wat moet één stap doen?</h2>
<p>In de vorige les vermenigvuldigde je herhaald met \(p(A)\) en maakte je daarna de kolommen opnieuw orthonormaal. Zo ging het blok linksonder naar nul, en kon je rechtsonder een klein blok afsplitsen. Het QR-algoritme doet hetzelfde, maar zonder \(p(A)\) ooit uit te rekenen. Deze les toont hoe één zo'n stap werkt.</p>
<p>Ter herinnering. Je kiest \(\ell\) verschuivingen \(\rho_1,\dots,\rho_\ell\), dicht bij de eigenwaarden die je wil afsplitsen. Het getal \(\ell\) is het aantal verschuivingen, meestal \(1\) of \(2\). Daarmee is</p>
$$p(A)=(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I).$$
<p>Je vertrekt van een Hessenberg-matrix \(A\). Eén stap vervangt \(A\) door \(Q^*AQ\), met een \(Q\) die aan drie eisen voldoet.</p>
<ol>
<li><b>\(Q\) is unitair.</b> Dan is \(Q^*=Q^{-1}\), en heeft \(Q^*AQ\) dezelfde eigenwaarden als \(A\).</li>
<li><b>De eerste kolom van \(Q\) wijst in de richting van \(p(A)e_1\).</b> In de iteratie van de vorige les is dat precies de eerste kolom na één stap. Zo doet een QR-stap hetzelfde als een stap van die iteratie, en daar komt de convergentie vandaan. Dat deze ene kolom volstaat, bewijst de volgende les.</li>
<li><b>\(Q^*AQ\) is weer een Hessenberg-matrix.</b> Dan is ook de volgende stap goedkoop, en zie je aan één element net onder de diagonaal of je kan afsplitsen.</li>
</ol>
<p>Je zou \(p(A)\) volledig kunnen uitrekenen en daarvan een QR-factorisatie maken. Dat kost \(\ell-1\) matrixproducten en een QR-factorisatie, elk van orde \(m^3\) bewerkingen. Dat is te duur. De impliciete manier heeft enkel de eerste kolom van \(p(A)\) nodig, en een reeks kleine reflecties. Zo kost een stap maar van orde \(m^2\) bewerkingen. Ze bestaat uit drie delen.</p>
<ul>
<li><b>Stap 1</b> berekent de vector \(x\), de richting die eis 2 vraagt.</li>
<li><b>Stap 2</b> kiest een eerste reflectie met \(x\) als eerste kolom. Dan gelden eis 1 en 2, maar eis 3 niet meer.</li>
<li><b>Stap 3</b> herstelt eis 3 met nog meer reflecties, zonder eis 2 te breken.</li>
</ul>

<h2>Stap 1. De vector x</h2>
<p>Je berekent</p>
$$x=\gamma\,p(A)e_1 ,$$
<p>met \(\gamma\gt0\) een schaalfactor zodat \(\|x\|_2=1\). Enkel de richting telt. Je rekent \(p(A)\) daarbij nooit uit. Je vermenigvuldigt \(e_1\) met één factor per keer.</p>
$$v_0=e_1,\qquad v_i=(A-\rho_iI)\,v_{i-1}\quad(i=1,\dots,\ell),\qquad x=\gamma\,v_\ell .$$
<p>Dat zijn \(\ell\) producten van een matrix met een vector. Die zijn goedkoop.</p>
<p><b>Waarom \(x\) maar \(\ell+1\) elementen heeft die niet nul zijn.</b> \(A-\rho_iI\) is ook een Hessenberg-matrix, want enkel de diagonaal verandert. In een Hessenberg-matrix reikt kolom \(j\) maar tot rij \(j+1\). Een matrix maal een vector is een combinatie van kolommen. Staan de elementen van \(v\) die niet nul zijn op de plaatsen \(1\) tot \(j\), dan reikt het product dus tot rij \(j+1\). Elke factor voegt hoogstens één element toe. Je start met \(e_1\), dus na \(\ell\) factoren zijn er hoogstens \(\ell+1\), allemaal bovenaan. Noem die eerste \(\ell+1\) elementen samen \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<p><b>Voorbeeld.</b> Neem \(\ell=2\), met \(\rho_1=1\) en \(\rho_2=2\), en de Hessenberg-matrix</p>
$$A=\begin{bmatrix}1&2&0&0&0\\3&4&5&0&0\\0&6&7&8&0\\0&0&9&10&11\\0&0&0&12&13\end{bmatrix}.$$
<p>De eerste factor neemt de eerste kolom van \(A-I\). Daarin wordt enkel het diagonaalelement \(1\) een \(0\).</p>
$$v_1=(A-I)e_1=\begin{bmatrix}0\\3\\0\\0\\0\end{bmatrix}.$$
<p>Alleen het tweede element is niet nul. De tweede factor neemt dus \(3\) keer kolom 2 van \(A-2I\), en die reikt tot rij 3.</p>
$$v_2=(A-2I)\,v_1=3\begin{bmatrix}2\\2\\6\\0\\0\end{bmatrix}=\begin{bmatrix}6\\6\\18\\0\\0\end{bmatrix}.$$
<p>De lengte is \(6\sqrt{11}\). Dus is</p>
$$x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\\0\\0\end{bmatrix},\qquad \tilde x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\end{bmatrix}.$$
<p>Er zijn \(m=5\) rijen, maar enkel \(\ell+1=3\) elementen zijn niet nul.</p>

<h2>Stap 2. De eerste reflectie</h2>
<p>Kies een Householder-reflectie \(Q_{1,\ell+1}\in\mathbb C^{(\ell+1)\times(\ell+1)}\) met \(Q_{1,\ell+1}^*\tilde x=e_1\). Haar eerste kolom is dan \(\tilde x\). Vul aan met de eenheidsmatrix.</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}$$
<p>De eerste kolom van \(Q_1\) is nu precies \(x\). Bereken \(Q_1^*AQ_1\). Daarbij mengt \(Q_1^*\) de eerste \(\ell+1\) rijen, en \(Q_1\) de eerste \(\ell+1\) kolommen. Kolom 1 wordt zo gemengd met kolommen die verder naar beneden reiken. Daardoor verschijnen er elementen onder de subdiagonaal. Voor \(m=5\) en \(\ell=1\) ziet dat er zo uit.</p>
$$Q_1^*AQ_1=\begin{bmatrix}\times&\times&\times&\times&\times\\\times&\times&\times&\times&\times\\\color{red}{+}&\times&\times&\times&\times\\0&0&\times&\times&\times\\0&0&0&\times&\times\end{bmatrix}$$
<p>Het rode element heet de <b>uitstulping</b>, of <b>bulge</b>. Eis 1 en 2 gelden nu, maar eis 3 niet. Bij \(\ell=2\) is de uitstulping groter. Dan zijn de eerste \(\ell+2\) rijen en kolommen in het algemeen helemaal gevuld.</p>

<h2>Stap 3. De uitstulping wegduwen</h2>
<p>Een tweede reflectie \(Q_{2,3}\) werkt op rij en kolom 2 en 3. Ze maakt de uitstulping in kolom 1 nul. Maar ze mengt ook kolom 2 en 3, en daardoor verschijnt er een nieuwe uitstulping in kolom 2.</p>
$$Q_{2,3}^*\,Q_1^*AQ_1\,Q_{2,3}=\begin{bmatrix}\times&\times&\times&\times&\times\\\times&\times&\times&\times&\times\\0&\times&\times&\times&\times\\0&\color{red}{+}&\times&\times&\times\\0&0&0&\times&\times\end{bmatrix}$$
<p>De uitstulping is één plaats opgeschoven langs de diagonaal. Zo duw je ze kolom per kolom naar rechtsonder, tot ze uit de matrix valt. In het algemeen is dat de reeks</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\cdots Q_{m-1,m} ,$$
<p>waarbij je elke tweede index leest als het minimum van die index en \(m\). \(Q_{j,j+\ell}\) werkt op rij en kolom \(j\) tot \(j+\ell\), en maakt kolom \(j-1\) weer Hessenberg. Na de laatste reflectie geldt eis 3.</p>
<p><b>Eis 2 blijft gelden.</b> Geen enkele reflectie van \(Q_2\) raakt rij of kolom 1 aan. Dus is \(Q_2e_1=e_1\). Voor de totale transformatie \(Q=Q_1Q_2\) volgt</p>
$$Qe_1=Q_1(Q_2e_1)=Q_1e_1=x=\gamma\,p(A)e_1 .$$

<h2>Samengevat</h2>
<p>Met de notatie van de cursus heet de matrix na \(k-1\) stappen \(A^{(k-1)}\), en de verschuivingen van stap \(k\) heten \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\), met veelterm \(p^{(k)}\). Eén stap geeft</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)},\qquad Q^{(k)}=Q_1Q_2 . \tag{9.18}$$
<p>\(A^{(k)}\) heeft dezelfde eigenwaarden als \(A^{(k-1)}\). Ze is weer een Hessenberg-matrix. En de eerste kolom van \(Q^{(k)}\) is \(\gamma\,p^{(k)}(A^{(k-1)})e_1\).</p>

<h2>Eén stap op een 3×3-matrix</h2>
<p>Neem de Hessenberg-matrix uit de vorige les, met eigenwaarden \(1\), \(2\) en \(5\), en \(\ell=1\) met \(\rho=1.9\).</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix},\qquad p(A)e_1=(A-1.9I)e_1=\begin{bmatrix}2.1\\2\\0\end{bmatrix}.$$
<p>De lengte is \(\sqrt{2.1^2+2^2}=2.9\), dus</p>
$$x=\frac{1}{2.9}\begin{bmatrix}2.1\\2\\0\end{bmatrix}\approx\begin{bmatrix}0.724\\0.690\\0\end{bmatrix}.$$
<p>Na stap 2 en 3 is, afgerond,</p>
$$Q\approx\begin{bmatrix}0.724&0.362&0.587\\0.690&-0.380&-0.616\\0&0.851&-0.525\end{bmatrix},\qquad Q^*AQ\approx\begin{bmatrix}4.547&1.952&0.471\\0.810&1.510&-0.759\\0&-0.070&1.943\end{bmatrix}.$$
<p>De eerste kolom van \(Q\) is \(x\), en \(Q^*AQ\) is Hessenberg. Vergelijk met de iteratie (9.15) uit de vorige les. Daar is \(P_1=A-1.9I\), en de QR-factorisatie daarvan normaliseert eerst dezelfde kolom \([2.1\ \ 2\ \ 0]^T\). In de tabel van die les stond na één stap ook \(|s_{32}|=0.070\). De QR-stap doet dus hetzelfde als een stap van de iteratie, op tekens na.</p>

<h2>De speler</h2>
<p>In de speler hieronder zie je één stap op een Hessenberg-matrix van \(6\times6\). De stippellijn is de grens onder de subdiagonaal. Wat eronder staat, moet nul zijn. De rode vakjes zijn de uitstulping. De gele band toont de rijen en kolommen die de huidige reflectie mengt, en een groene rand toont het element dat die reflectie nul maakt. Onder de speler zie je na elke stap welke eisen al gelden, en of de eerste kolom van \(Q\) langs \(x\) wijst. Onderaan kan je meerdere QR-stappen na elkaar zetten. Dan zie je het element onderaan naar nul gaan, en splits je een eigenwaarde af.</p></div>`,
    );
    /* speler: bulge chasing op een 6×6 Hessenberg-matrix, met controle van de drie eisen
       en de mogelijkheid om meerdere QR-stappen na elkaar te zetten */
    {
      const H6 = [
        [4, 1.5, 2, 1, 0.5, 1],
        [2, 3.5, 1, 2, 1, 0.5],
        [0, 1.5, 2, 1, 3, 1],
        [0, 0, 3, 1, 2, 1],
        [0, 0, 0, 1.5, 4, 2],
        [0, 0, 0, 0, 2, 3],
      ];
      const m = H6.length;
      const MAXIT = 8;
      let ell = 1,
        Hcur = LA.clone(H6),
        iter = 0,
        hist = [],
        R = null;
      const box = add(root, '<figure class="fig-plot arn-play qr-play"></figure>');
      const ctl = add(
        box,
        '<div class="controls" style="margin-bottom:10px"></div>',
      );
      const algo = ui.algo(
        "Eén stap van het impliciet verschoven QR-algoritme",
        [
          "x = γ p(A) e₁",
          "kies Q₁ met Q₁* x = e₁",
          "A = Q₁* A Q₁",
          "for j = 2 to m − 1 do",
          "    kies Qⱼ voor kolom j − 1",
          "    A = Qⱼ* A Qⱼ",
          "end for",
        ],
      );
      algo.style.fontSize = "12.5px";
      const grid = add(
        box,
        '<div class="split" style="align-items:stretch"></div>',
      );
      grid.appendChild(algo);
      const pic = add(
        grid,
        '<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:10px;display:flex;flex-direction:column;justify-content:center"></div>',
      );
      const host = add(box, "<div></div>");
      const panel = add(
        box,
        '<div style="margin-top:14px;padding:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius)"></div>',
      );
      const eisen = add(panel, '<div style="font-size:14px"></div>');
      const mats = add(
        panel,
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin-top:12px;align-items:flex-start;overflow-x:auto"></div>',
      );
      const more = add(
        box,
        '<div style="margin-top:14px;padding:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);font-size:14px"></div>',
      );
      const isZ = (v) => Math.abs(v) < 1e-10;
      const f3 = (v) => (Math.abs(v) < 0.01 && v !== 0 ? v.toExponential(1) : v.toFixed(3));
      const fz = (z) =>
        Math.abs(z.im) < 1e-12
          ? z.re.toFixed(3)
          : `${z.re.toFixed(3)} ${z.im < 0 ? "−" : "+"} ${Math.abs(z.im).toFixed(3)}i`;
      /* welke elementen maakt deze reflectie nul? */
      const zeroed = (f) => {
        const out = new Set();
        if (f.col === undefined) return out;
        for (let i = f.col + 2; i <= f.range[1]; i++) out.add(i + "," + f.col);
        return out;
      };
      const draw = (f) => {
        const cs = 40,
          o = 22,
          W = o + m * cs + 4;
        const rr = f.range || null,
          zs = zeroed(f);
        let g = `<svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:320px;display:block;margin:0 auto" role="img" aria-label="patroon van de matrix tijdens de QR-stap">`;
        if (rr) {
          /* band van rijen en kolommen die de reflectie mengt */
          g += `<rect x="${o}" y="${o + rr[0] * cs}" width="${m * cs}" height="${(rr[1] - rr[0] + 1) * cs}" style="fill:var(--warm);fill-opacity:0.16"/>`;
          g += `<rect x="${o + rr[0] * cs}" y="${o}" width="${(rr[1] - rr[0] + 1) * cs}" height="${m * cs}" style="fill:var(--warm);fill-opacity:0.16"/>`;
        }
        /* subdiagonaal als stippellijn: alles eronder moet nul zijn */
        let st = `M ${o} ${o + 2 * cs}`;
        for (let k = 0; k < m - 2; k++) st += ` H ${o + (k + 1) * cs} V ${o + (k + 3) * cs}`;
        g += `<path d="${st}" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3;fill:none" />`;
        f.H.forEach((row, i) =>
          row.forEach((v, j) => {
            const z = isZ(v),
              bulge = !z && i > j + 1,
              justZero = zs.has(i + "," + j);
            const fill = z ? "none" : bulge ? "var(--hot)" : "var(--accent)";
            const op = z ? 0 : bulge ? 0.85 : 0.22;
            const stroke = justZero ? "var(--ok)" : "var(--line)";
            const sw = justZero ? 2.5 : 1;
            g += `<rect x="${o + j * cs + 2}" y="${o + i * cs + 2}" width="${cs - 4}" height="${cs - 4}" rx="4" style="fill:${fill};fill-opacity:${op};stroke:${stroke};stroke-width:${sw}"/>`;
            g += `<text x="${o + j * cs + cs / 2}" y="${o + i * cs + cs / 2 + 4}" text-anchor="middle" style="font-family:var(--font-mono);font-size:10.5px;fill:${bulge ? "#fff" : justZero ? "var(--ok)" : z ? "var(--muted)" : "var(--ink)"};font-weight:${justZero ? 700 : 400}">${z ? "0" : v.toFixed(1)}</text>`;
          }),
        );
        for (let k = 0; k < m; k++) {
          g += `<text x="${o + k * cs + cs / 2}" y="${o - 7}" text-anchor="middle" style="font-size:10px;fill:var(--muted)">${k + 1}</text>`;
          g += `<text x="${o - 6}" y="${o + k * cs + cs / 2 + 4}" text-anchor="end" style="font-size:10px;fill:var(--muted)">${k + 1}</text>`;
        }
        return g + "</svg>";
      };
      const caption = (f, i) => {
        const L = R.shift.ell;
        if (i === 0)
          return `<b>Stap 1.</b> Bereken x. Enkel de eerste ${L + 1} elementen zijn niet nul. De matrix is nog niet veranderd.`;
        if (f.note === "Q1")
          return `<b>Stap 2.</b> Q₁ mengt rij en kolom 1 tot ${L + 1} (gele band). Onder de stippellijn verschijnt de rode uitstulping.`;
        const last = i === R.frames.length - 1;
        return `<b>Stap 3.</b> Deze reflectie mengt rij en kolom ${f.range[0] + 1} tot ${f.range[1] + 1}. Ze maakt het groen omrande in kolom ${f.col + 1} nul.${last ? " De uitstulping is weg." : " De uitstulping schuift een kolom op."}`;
      };
      const ok = (b) =>
        b
          ? '<span style="color:var(--ok);font-weight:700">✓</span>'
          : '<span style="color:var(--hot);font-weight:700">✗</span>';
      const show = (i) => {
        const f = R.frames[i];
        if (!f) return;
        algo.highlight(i === 0 ? 1 : f.note === "Q1" ? [2, 3] : [5, 6]);
        pic.innerHTML =
          `<p style="margin:0 0 8px;text-align:center;font-size:14px;min-height:4.2em">${caption(f, i)}</p>` +
          draw(f);
        /* eerste kolom van de totale Q tot nu toe */
        const q1 = f.Q.map((r) => r[0]);
        const sgn = q1.reduce((s, v, k) => s + v * R.x[k], 0) < 0 ? -1 : 1;
        const eis2 = q1.every((v, k) => Math.abs(sgn * v - R.x[k]) < 1e-9);
        const hess = f.H.every((row, r) => row.every((v, c) => r <= c + 1 || isZ(v)));
        eisen.innerHTML =
          `<div style="font-weight:700;margin-bottom:6px">De drie eisen na deze stap</div>` +
          `<div>${ok(true)} 1. Q is unitair, want het is een product van reflecties.</div>` +
          `<div>${ok(eis2)} 2. De eerste kolom van Q is ${eis2 ? (sgn < 0 ? "−x, dus ze wijst langs x." : "x.") : "nog e₁, niet x."}</div>` +
          `<div>${ok(hess)} 3. ${hess ? "De matrix is Hessenberg." : "De matrix is geen Hessenberg-matrix, door de uitstulping."}</div>`;
        const sh = R.shift.shifts.map(fz).join(" en ");
        mats.innerHTML =
          ui.matrix(
            R.x.map((v) => [v]),
            { d: 3, label: "x =" },
          ) +
          ui.matrix(
            q1.map((v) => [v]),
            { d: 3, label: "eerste kolom van Q =" },
          ) +
          `<p style="flex-basis:100%;margin:0;text-align:center;font-size:13px;color:var(--muted)">${R.shift.ell === 1 ? `Verschuiving ρ = ${sh}, het element rechtsonder.` : `Verschuivingen ρ = ${sh}, de eigenwaarden van het 2×2-blok rechtsonder.`}</p>`;
      };
      /* het element dat moet verdwijnen om af te splitsen */
      const watch = () => (ell === 1 ? [m - 1, m - 2] : [m - 2, m - 3]);
      const renderMore = () => {
        const [a, b] = watch();
        const rows = hist
          .map(
            (h, k) =>
              `<tr><td style="text-align:left;font-family:inherit">${k + 1}</td><td>${f3(h.v)}</td><td>${h.v === 0 || Math.abs(h.v) < 1e-12 ? "afsplitsen" : ""}</td></tr>`,
          )
          .join("");
        const done = hist.length && Math.abs(hist[hist.length - 1].v) < 1e-12;
        more.innerHTML =
          `<div style="font-weight:700;margin-bottom:6px">Meerdere QR-stappen na elkaar</div>` +
          `<p style="margin:0 0 8px">Na de stap is de matrix weer Hessenberg. Zet dan een volgende stap op die nieuwe matrix. Elke stap kiest de verschuiving opnieuw uit de nieuwe matrix, ${ell === 1 ? "namelijk het element rechtsonder" : "namelijk de twee eigenwaarden van het 2×2-blok rechtsonder"}. Die schatting wordt elke stap beter, en daardoor gaat het steeds sneller. Let op het element op plaats (${a + 1},${b + 1}). ${ell === 1 ? "Wordt het bijna nul, dan splits je rechtsonder één eigenwaarde af." : "Wordt het bijna nul, dan splits je rechtsonder een 2×2-blok af."}</p>` +
          (hist.length
            ? `<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">QR-stap</th><th>element (${a + 1},${b + 1})</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
            : "") +
          `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn primary" type="button" data-a="step" ${done || iter >= MAXIT ? "disabled" : ""}>Volgende QR-stap</button><button class="btn" type="button" data-a="reset">Opnieuw</button></div>` +
          (done
            ? `<p style="margin:8px 0 0">Het element is nul op machineprecisie. ${ell === 1 ? `Rechtsonder staat de eigenwaarde ${Hcur[m - 1][m - 1].toFixed(6)}.` : `Het 2×2-blok rechtsonder geeft de eigenwaarden ${LA.eig2(Hcur[m - 2][m - 2], Hcur[m - 2][m - 1], Hcur[m - 1][m - 2], Hcur[m - 1][m - 1]).map(fz).join(" en ")}.`}</p>`
            : "");
      };
      let stepper = null;
      const build = (startAtEnd) => {
        R = LA.implicitQRStep(Hcur, 0, m - 1, ell);
        host.innerHTML = "";
        stepper = ui.stepper(host, R.frames.length, show, { speed: 1600 });
        renderMore();
      };
      more.addEventListener("click", (e) => {
        const a = e.target.closest("button")?.dataset.a;
        if (!a) return;
        if (a === "step") {
          Hcur = R.H;
          iter++;
          const [r, c] = watch();
          hist.push({ v: Hcur[r][c] });
          build();
        }
        if (a === "reset") {
          Hcur = LA.clone(H6);
          iter = 0;
          hist = [];
          build();
        }
      });
      ui.select(
        ctl,
        "Aantal verschuivingen ℓ",
        [
          { v: 1, t: "ℓ = 1" },
          { v: 2, t: "ℓ = 2" },
        ],
        (v) => {
          ell = +v;
          Hcur = LA.clone(H6);
          iter = 0;
          hist = [];
          build();
        },
        ell,
      );
      build();
    }
    add(
      root,
      tex`<div class="prose"><h2>Voorbeeld 9.7</h2>
<p>We zetten één stap met \(\ell=1\) op de Hessenberg-matrix \(H\) uit Voorbeeld 9.6. Om het patroon goed te zien, ronden we hier af op twee cijfers. De cursus geeft zes cijfers.</p>
$$A^{(0)}=H\approx\begin{bmatrix}3.35&-1.56&-0.23&1.40\\-7.23&2.38&6.44&2.61\\0&-1.17&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<p>Als verschuiving nemen we het element rechtsonder, \(\rho=H_{44}=2.375984\).</p>
<h3>Stap 1. De vector x</h3>
<p>Met \(\ell=1\) is \(p(A^{(0)})e_1\) de eerste kolom van \(A^{(0)}-\rho I\). Dat is \([0.98\ \ -7.23\ \ 0\ \ 0]^T\). Na normaliseren is</p>
$$x\approx\begin{bmatrix}0.13\\-0.99\\0\\0\end{bmatrix}.$$
<h3>Stap 2. De eerste reflectie maakt een uitstulping</h3>
<p>\(Q_1\) is een reflectie op rij en kolom 1 en 2, met \(x\) als eerste kolom. Ze mengt kolom 1 en 2. In rij 3 staat in kolom 2 het getal \(-1.17\). Na het mengen komt er dus ook iets in kolom 1 terecht, onder de subdiagonaal.</p>
$$Q_1^TA^{(0)}Q_1\approx\begin{bmatrix}3.57&-7.20&-6.41&-2.40\\-1.53&2.17&-0.64&-1.74\\\color{red}{1.16}&0.16&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<h3>Stap 3. De uitstulping wegduwen</h3>
<p>\(Q_{2,3}\) is een reflectie op rij en kolom 2 en 3. Ze zet het stuk \([-1.53\ \ 1.16]^T\) van kolom 1 om in \([1.92\ \ 0]^T\). Maar ze mengt ook kolom 2 en 3, en daardoor komt het getal \(0.19\) uit rij 4 terecht in kolom 2.</p>
$$Q_{2,3}^TQ_1^TA^{(0)}Q_1Q_{2,3}\approx\begin{bmatrix}3.57&1.86&-9.46&-2.40\\1.92&2.66&0.81&2.43\\0&0.01&2.39&0.32\\0&\color{red}{0.11}&0.15&2.38\end{bmatrix}$$
<p>De uitstulping is één plaats opgeschoven. \(Q_{3,4}\) op rij en kolom 3 en 4 haalt ze weg. Er is geen kolom 5, dus nu verschijnt er geen nieuwe.</p>
$$A^{(1)}\approx\begin{bmatrix}3.57&1.86&3.48&9.12\\1.92&2.66&-2.51&-0.52\\0&-0.11&2.43&0.14\\0&0&0.32&2.34\end{bmatrix}$$
<h3>Controle</h3>
<p>\(A^{(1)}\) is weer een Hessenberg-matrix. Ze heeft dezelfde eigenwaarden als \(A^{(0)}\), want alle reflecties zijn orthogonaal. De totale transformatie is \(Q^{(1)}=Q_1Q_{2,3}Q_{3,4}\).</p>
$$Q^{(1)}\approx\begin{bmatrix}0.13&0.79&0.07&0.59\\-0.99&0.11&0.01&0.08\\0&0.60&-0.09&-0.79\\0&0&-0.99&0.12\end{bmatrix}$$
<p>Haar eerste kolom is \(x\). Dat klopt, want \(Q_{2,3}\) en \(Q_{3,4}\) raken kolom 1 niet aan. Zo zijn alle drie de eisen voldaan.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom zijn bij \\(\\ell=1\\) enkel de eerste twee elementen van \\(x=\\gamma(A^{(k-1)}-\\rho I)e_1\\) verschillend van nul?",
      opts: [
        "Omdat \\(\\rho\\) een eigenwaarde is",
        "Omdat de eerste kolom van een Hessenberg-matrix enkel elementen heeft op de eerste twee rijen",
        "Omdat \\(x\\) genormaliseerd is",
      ],
      correct: 1,
      why: "\\((A-\\rho I)e_1\\) is de eerste kolom van \\(A-\\rho I\\). Bij een Hessenberg-matrix staan daar nullen vanaf de derde rij. Elke extra factor schuift dat één rij op, zodat er \\(\\ell+1\\) elementen overblijven.",
    });
  },
});
