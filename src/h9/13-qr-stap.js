/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén iteratiestap van het QR-algoritme (§9.2.2.2)
   ===================================================================== */

/* de uitstulping schuift langs de diagonaal naar buiten (m = 5, ℓ = 1) */
function uitstulpingFiguur() {
  const s = 15;
  let h = "";
  [["start", null], ["Q₁", [2, 0]], ["Q₂,₃", [3, 1]], ["Q₃,₄", [4, 2]], ["Q₄,₅", null]].forEach(([titel, u], k) => {
    const x = 4 + k * 99;
    h += hesRooster(x, 34, 5, s, titel, (i, j) => (u && i === u[0] && j === u[1] ? ["var(--hot)", "+", "var(--hot)"] : i > j + 1 ? [null] : ["var(--accent)"]));
    if (k < 4) h += cvLijn(x + 79, 72, x + 90, 72, "stroke:var(--muted)") + `<polygon points="${x + 97},72 ${x + 89},68 ${x + 89},76" style="fill:var(--muted)"/>`;
  });
  return cvSvg(136, "de eerste reflectie maakt een uitstulping in kolom 1, de volgende schuiven ze naar kolom 2 en 3, en de laatste duwt ze uit de matrix",
    h + cvTekst(142, 130, "maakt ze", "var(--hot)") + cvTekst(290, 130, "schuift ze op", "var(--hot)") + cvTekst(438, 130, "weg", "var(--accent)"));
}

lessons.push({
  id: "h9-qr-stap",
  title: "Eén stap van het impliciet verschoven QR-algoritme",
  lead: "Hoe zet je één stap van het QR-algoritme? Een eerste reflectie verstoort de Hessenberg-vorm met een uitstulping, en volgende reflecties duwen die uitstulping langs de diagonaal naar buiten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>In de vorige les vroeg elke stap een volledig product met \(p(A)\) en een QR-factorisatie. Dat kost \(\mathcal O(m^3)\) bewerkingen per stap. Het <b>impliciet</b> verschoven QR-algoritme doet wiskundig hetzelfde, maar berekent \(p(A)\) nooit. Het gebruikt er enkel de <b>eerste kolom</b> van.</p>
<ol>
<li>Bereken die eerste kolom, \(x\).</li>
<li>Pas een reflectie toe die bij \(x\) hoort. Dat verstoort de Hessenberg-vorm een beetje.</li>
<li>Herstel de Hessenberg-vorm met kleine reflecties.</li>
</ol>
<p>Elke reflectie mengt maar enkele rijen en kolommen. Een volledige stap kost zo maar \(\mathcal O(m^2)\) bewerkingen.</p>
<h2>Wat moet één stap doen?</h2>
<p>Je vertrekt van een Hessenberg-matrix \(A^{(k-1)}\) en kiest \(\ell\) verschuivingen \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\), met \(m\gt\ell\). Voor \(\ell=1\) neem je bijvoorbeeld het element rechtsonder in \(A^{(k-1)}\). Ze bepalen \(p^{(k)}(z)=(z-\rho_1^{(k)})\cdots(z-\rho_\ell^{(k)})\). Eén stap berekent</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}, \tag{9.18}$$
<p>met drie eigenschappen.</p>
<ol>
<li>\(A^{(k)}\) heeft <b>dezelfde eigenwaarden</b> als \(A^{(k-1)}\), want \(Q^{(k)}\) is unitair.</li>
<li>\(A^{(k)}\) is <b>opnieuw een Hessenberg-matrix</b>, zodat de volgende stap weer goedkoop is.</li>
<li><b>De eerste kolom van \(Q^{(k)}\)</b> is \(\gamma\,p^{(k)}(A^{(k-1)})e_1\), met \(\gamma\) een schaalfactor. Daar komt de convergentie vandaan, zoals de volgende les toont.</li>
</ol>
<p>Hieronder laten we de index \(k\) weg.</p>
<h2>Stap 1. De vector x</h2>
<p>\(x\) is de eerste kolom van \(p(A)\), geschaald tot lengte 1 met \(\gamma\gt0\).</p>
$$x=\gamma\,(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I)\,e_1$$
<p>Voor \(\ell=1\) is dat gewoon de eerste kolom van \(A-\rho_1I\). Daar staan maar twee getallen, want \(A\) is Hessenberg. Bij meer verschuivingen vermenigvuldig je met één factor per keer. Elke factor voegt hoogstens één element toe. Voor \(m=5\) en \(\ell=2\) is dat</p>
$$\begin{bmatrix}\times\\0\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_2I}\begin{bmatrix}\times\\\times\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_1I}\begin{bmatrix}\times\\\times\\\times\\0\\0\end{bmatrix}.$$
<p>Enkel de eerste \(\ell+1\) elementen van \(x\) zijn dus verschillend van nul. Noem die samen \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<h2>Stap 2. De eerste reflectie</h2>
<p>Kies een Householder-transformatie \(Q_{1,\ell+1}\in\mathbb C^{(\ell+1)\times(\ell+1)}\) met \(Q_{1,\ell+1}^*\tilde x=e_1\), en vul aan met de eenheidsmatrix.</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}$$
<p>De eerste kolom van \(Q_1\) is dan \(x\). Bereken \(Q_1^*AQ_1\). Voor \(m=5\) en \(\ell=1\) krijg je</p>
$$Q_1^*AQ_1=\begin{bmatrix}\times&\times&\times&\times&\times\\\times&\times&\times&\times&\times\\\color{red}{+}&\times&\times&\times&\times\\0&0&\times&\times&\times\\0&0&0&\times&\times\end{bmatrix}$$
<p>Dat rode element heet de <b>uitstulping</b>, of <b>bulge</b>. <b>Waar komt het vandaan?</b> Rechts vermenigvuldigen met \(Q_1\) mengt kolom 1 en 2. Kolom 2 heeft een getal op rij 3, namelijk \(a_{32}\). Een stuk daarvan komt nu in kolom 1 terecht.</p>
<p>Voor \(\ell=2\) mengt \(Q_1\) de eerste drie kolommen, en bestaat de uitstulping uit drie elementen.</p>
<h2>Stap 3. De uitstulping wegduwen</h2>
<p>Je herstelt de Hessenberg-vorm zoals in Algoritme 8, kolom per kolom. Voor \(\ell=1\) gaat dat zo.</p>
<ol>
<li>Een reflectie \(Q_{2,3}\) op rij 2 en 3 maakt de uitstulping in kolom 1 nul.</li>
<li>Rechts vermenigvuldigen mengt dan kolom 2 en 3. Om dezelfde reden als daarnet verschijnt er een nieuwe uitstulping, nu in kolom 2.</li>
<li>Herhaal met \(Q_{3,4}\), \(Q_{4,5}\), enzovoort. Bij de laatste is er geen volgende rij meer, en is de uitstulping weg.</li>
</ol>
${uitstulpingFiguur()}
<p>In het algemeen is</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\cdots Q_{m-1,m} ,$$
<p>waarbij je elke tweede index begrenst op \(m\).</p>
<h2>Klopt de eerste kolom nog?</h2>
<p>Ja. Alle reflecties in \(Q_2\) beginnen pas bij rij 2. De eerste kolom van \(Q_2\) is dus nog \(e_1\). Voor \(Q=Q_1Q_2\) is dan</p>
$$Qe_1=Q_1(Q_2e_1)=Q_1e_1=x=\gamma\,p(A)e_1 .$$
<h2>Volg zelf een stap</h2>
<p>Eén stap op een \(6\times6\) Hessenberg-matrix. Rood is de uitstulping. De gele band toont welke rijen en kolommen de reflectie mengt, en een groene rand welk element nul wordt.</p></div>`,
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
        '<div style="padding:10px;display:flex;flex-direction:column;justify-content:center"></div>',
      );
      const host = add(box, "<div></div>");
      const panel = add(
        box,
        '<div style="margin-top:14px;padding:12px 0;"></div>',
      );
      const eisen = add(panel, '<div style="font-size:14px"></div>');
      const mats = add(
        panel,
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;margin-top:12px;align-items:flex-start;overflow-x:auto"></div>',
      );
      const more = add(
        box,
        '<div style="margin-top:14px;padding:12px 0;font-size:14px"></div>',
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
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.7</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De Hessenberg-matrix \(H\) uit Voorbeeld 9.6, hier afgerond op twee cijfers, en \(\ell=1\). De verschuiving is het element rechtsonder, \(\rho=H_{44}=2.375984\).</p>
$$A^{(0)}=H\approx\begin{bmatrix}3.35&-1.56&-0.23&1.40\\-7.23&2.38&6.44&2.61\\0&-1.17&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<h4>1. De vector \(x\)</h4>
<p>Normaliseer de eerste kolom van \(A^{(0)}-\rho I\).</p>
$$\begin{bmatrix}0.98\\-7.23\\0\\0\end{bmatrix}\quad\Longrightarrow\quad x\approx\begin{bmatrix}0.13\\-0.99\\0\\0\end{bmatrix}$$
<h4>2. De eerste reflectie maakt een uitstulping</h4>
<p>\(Q_1\) mengt rij en kolom 1 en 2. De uitstulping is het element \(-1.17\) uit kolom 2, maal \(-0.99\), het tweede element van \(x\).</p>
$$Q_1^TA^{(0)}Q_1\approx\begin{bmatrix}3.57&-7.20&-6.41&-2.40\\-1.53&2.17&-0.64&-1.74\\\color{red}{1.16}&0.16&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<h4>3. De uitstulping schuift op</h4>
<p>\(Q_{2,3}\) mengt rij en kolom 2 en 3. De \(1.16\) wordt nul, en in kolom 2 verschijnt \(0.11\).</p>
$$Q_{2,3}^TQ_1^TA^{(0)}Q_1Q_{2,3}\approx\begin{bmatrix}3.57&1.86&-9.46&-2.40\\1.92&2.66&0.81&2.43\\0&0.01&2.39&0.32\\0&\color{red}{0.11}&0.15&2.38\end{bmatrix}$$
<h4>4. De uitstulping verdwijnt</h4>
<p>\(Q_{3,4}\) mengt rij en kolom 3 en 4. De \(0.11\) wordt nul. Er is geen rij 5, dus er komt geen nieuwe uitstulping.</p>
$$A^{(1)}\approx\begin{bmatrix}3.57&1.86&3.48&9.12\\1.92&2.66&-2.51&-0.52\\0&-0.11&2.43&0.14\\0&0&0.32&2.34\end{bmatrix}$$
<p><b>Besluit.</b> \(A^{(1)}\) is weer een Hessenberg-matrix met dezelfde eigenwaarden. De eerste kolom van \(Q^{(1)}=Q_1Q_{2,3}Q_{3,4}\) is \(x\).</p>
$$Q^{(1)}\approx\begin{bmatrix}0.13&0.79&0.07&0.59\\-0.99&0.11&0.01&0.08\\0&0.60&-0.09&-0.79\\0&0&-0.99&0.12\end{bmatrix}$$`),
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
