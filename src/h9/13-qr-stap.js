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
  lead: "Hoe zet je één stap van het QR-algoritme? Je verstoort de Hessenberg-vorm eerst een beetje en herstelt ze dan weer. Daarna ligt de matrix dichter bij een vorm waarin je een eigenwaarde kan aflezen.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>Je hebt een Hessenberg-matrix \(A\). Op de laatste rij staan maar twee getallen: het hoekelement en het getal links ervan. Wordt dat linkse getal nul, dan is het hoekelement een eigenwaarde. Na enkele QR-stappen is dat zo. Eén stap bestaat uit drie bewegingen.</p>
<ol>
<li><b>Kies</b> een verschuiving \(\rho\), een schatting van een eigenwaarde.</li>
<li><b>Verstoor</b> de matrix met een reflectie die van \(\rho\) afhangt. Er verschijnt een getal waar een nul hoort: de <b>uitstulping</b>.</li>
<li><b>Herstel</b> de Hessenberg-vorm met de volgende reflecties.</li>
</ol>
<p>Elke reflectie \(P\) pas je links én rechts toe, dus \(A\) wordt \(P^TAP\). Zo blijven de eigenwaarden altijd dezelfde.</p>
<h2>Eerst een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De matrix uit de vorige les, met eigenwaarden \(1\), \(2\) en \(5\).</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix}$$
<h4>1. Kies de verschuiving</h4>
<p>Neem het element rechtsonder, dus \(\rho=2\).</p>
<h4>2. Neem de eerste kolom van \(A-\rho I\)</h4>
<p>Schaal ze tot lengte 1 en noem ze \(x\).</p>
$$A-2I=\begin{bmatrix}\color{orange}{2}&1&1\\\color{orange}{2}&0&1\\\color{orange}{0}&1&0\end{bmatrix}\quad\Rightarrow\quad x=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\\0\end{bmatrix}$$
<h4>3. Verstoor: een reflectie met \(x\) als eerste kolom</h4>
$$Q_1=\tfrac1{\sqrt2}\begin{bmatrix}\color{orange}{1}&1&0\\\color{orange}{1}&-1&0\\\color{orange}{0}&0&\sqrt2\end{bmatrix},\qquad Q_1^TAQ_1=\begin{bmatrix}4.5&1.5&1.414\\0.5&1.5&0\\\color{red}{0.707}&-0.707&2\end{bmatrix}$$
<p>Linksonder stond een \(0\), en nu staat er \(0.707\). Dat is de uitstulping.</p>
<h4>4. Herstel: maak de uitstulping weer nul</h4>
<p>Neem een reflectie \(Q_{2,3}\) op rij en kolom 2 en 3 die \([0.5\ \ 0.707]^T\) op \([0.866\ \ 0]^T\) legt. Dat is precies wat je in Algoritme 8 deed.</p>
$$Q_{2,3}^T\,(Q_1^TAQ_1)\,Q_{2,3}=\begin{bmatrix}4.5&2.021&0.408\\0.866&1.5&-0.707\\0&0&2\end{bmatrix}$$
<p><b>Besluit.</b> De matrix is weer Hessenberg, en de laatste rij is \([0\ \ 0\ \ 2]\). De eigenwaarde \(2\) splitst af.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Hier lukt het in één stap, omdat \(\rho=2\) toevallig precies een eigenwaarde is. Meestal is \(\rho\) maar een schatting. Dan herhaal je de stap enkele keren, telkens met een nieuwe \(\rho\), tot het getal bijna nul is.</p>
<h2>Drie vragen</h2>
<h3>Waarom net die eerste kolom?</h3>
<p>In de vorige les gebruikte elke stap de volledige matrix \(p(A)=A-\rho I\), met een product en een QR-factorisatie. Dat is duur. De volgende les bewijst dat enkel de eerste kolom ervan telt. Zorg dat \(Q\) met die kolom begint en dat het resultaat weer Hessenberg is, en de rest volgt vanzelf. Omdat je \(p(A)\) nooit volledig gebruikt, heet het algoritme <b>impliciet</b> verschoven.</p>
<h3>Waar komt de uitstulping vandaan?</h3>
<p>Rechts vermenigvuldigen met \(Q_1\) mengt kolom 1 en 2. Kolom 2 heeft een getal op rij 3, hier \(a_{32}=1\). Een stuk daarvan komt in kolom 1 terecht: \(1\cdot\tfrac1{\sqrt2}=0.707\).</p>
<h3>Maakt het herstel de eerste kolom niet kapot?</h3>
<p>Nee. \(Q_{2,3}\) mengt enkel kolom 2 en 3. De eerste kolom van \(Q=Q_1Q_{2,3}\) is dus nog altijd \(x\).</p>
<h2>Grotere matrices</h2>
<p>Bij een grotere matrix is de uitstulping niet meteen weg. De reflectie \(Q_{2,3}\) mengt kolom 2 en 3, en om dezelfde reden als daarnet verschijnt er een nieuwe uitstulping, één plaats verder. Je duwt ze telkens op, tot ze uit de matrix valt. Voor \(m=5\):</p>
${uitstulpingFiguur()}
<p>Elke reflectie raakt maar twee rijen en twee kolommen. Een volledige stap kost daarom \(\mathcal O(m^2)\) bewerkingen, in plaats van \(\mathcal O(m^3)\) in de vorige les.</p>
<h2>Volg zelf een stap</h2>
<p>Dezelfde drie bewegingen op een \(6\times6\) Hessenberg-matrix. Rood is de uitstulping. De gele band toont welke rijen en kolommen de reflectie mengt, en een groene rand welk element nul wordt. Begin met \(\ell=1\), dus één verschuiving.</p></div>`,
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
<p>Het getal links van de hoek ging van \(0.19\) naar \(0.32\). Eén stap volstaat hier dus niet. In de volgende les zie je dat het na zes stappen nul is.</p>
<p><b>Besluit.</b> \(A^{(1)}\) is weer een Hessenberg-matrix met dezelfde eigenwaarden. De eerste kolom van \(Q^{(1)}=Q_1Q_{2,3}Q_{3,4}\) is \(x\).</p>
$$Q^{(1)}\approx\begin{bmatrix}0.13&0.79&0.07&0.59\\-0.99&0.11&0.01&0.08\\0&0.60&-0.09&-0.79\\0&0&-0.99&0.12\end{bmatrix}$$`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Algemeen: met \(\ell\) verschuivingen</h2>
<p>Hierboven nam je één verschuiving. De cursus beschrijft de stap voor \(\ell\) verschuivingen tegelijk, met \(m\gt\ell\). Het idee blijft hetzelfde, maar de uitstulping is wat groter. Iteratie \(k\) vertrekt van \(A^{(k-1)}\) en gebruikt</p>
$$p^{(k)}(z)=(z-\rho_1^{(k)})\cdots(z-\rho_\ell^{(k)}).$$
<p>Ze berekent</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}, \tag{9.18}$$
<p>met drie eigenschappen.</p>
<ol>
<li>\(A^{(k)}\) heeft <b>dezelfde eigenwaarden</b> als \(A^{(k-1)}\).</li>
<li>\(A^{(k)}\) is <b>opnieuw een Hessenberg-matrix</b>.</li>
<li><b>De eerste kolom van \(Q^{(k)}\)</b> is \(\gamma\,p^{(k)}(A^{(k-1)})e_1\), met \(\gamma\gt0\) een schaalfactor.</li>
</ol>
<p>Zonder de index \(k\) ziet de berekening er zo uit.</p>
<p><b>1. De vector \(x\).</b> Vermenigvuldig \(e_1\) met één factor per keer, en schaal tot lengte 1.</p>
$$x=\gamma\,(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I)\,e_1$$
<p>Elke factor voegt hoogstens één element toe, want \(A\) is Hessenberg. Voor \(m=5\) en \(\ell=2\) is dat</p>
$$\begin{bmatrix}\times\\0\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_2I}\begin{bmatrix}\times\\\times\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_1I}\begin{bmatrix}\times\\\times\\\times\\0\\0\end{bmatrix}.$$
<p>Enkel de eerste \(\ell+1\) elementen zijn dus verschillend van nul. Noem die samen \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<p><b>2. Verstoor.</b> Kies een Householder-transformatie met \(Q_{1,\ell+1}^*\tilde x=e_1\), en vul aan met de eenheidsmatrix. De eerste kolom van \(Q_1\) is dan \(x\).</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}$$
<p>In \(Q_1^*AQ_1\) verschijnt de uitstulping. Voor \(\ell=1\) is dat één element, voor \(\ell=2\) zijn het er drie.</p>
<p><b>3. Herstel.</b> De volgende reflecties duwen de uitstulping naar buiten. Hun product is</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\cdots Q_{m-1,m} ,$$
<p>waarbij je elke tweede index begrenst op \(m\). Al die reflecties beginnen pas bij rij 2, dus \(Q_2e_1=e_1\). Voor \(Q=Q_1Q_2\) klopt de eerste kolom dan nog altijd:</p>
$$Qe_1=Q_1(Q_2e_1)=Q_1e_1=x=\gamma\,p(A)e_1 .$$</div>`,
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
