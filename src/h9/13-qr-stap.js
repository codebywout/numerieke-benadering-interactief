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
      tex`<div class="prose"><h2>Wat moet één stap doen?</h2>
<p>In de vorige les vermenigvuldigde je herhaald met \(p(A)\) en maakte je daarna de kolommen opnieuw orthonormaal. Zo ging het blok linksonder naar nul, en kon je rechtsonder een klein blok afsplitsen. Het QR-algoritme doet hetzelfde, maar zonder \(p(A)\) ooit uit te rekenen. Deze les toont hoe één zo'n stap werkt.</p>
<p>Ter herinnering. Je kiest \(\ell\) verschuivingen \(\rho_1,\dots,\rho_\ell\), dicht bij de eigenwaarden die je wil afsplitsen. Het getal \(\ell\) is dus het aantal verschuivingen, meestal \(1\) of \(2\). Daarmee is</p>
$$p(A)=(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I).$$
<p>Met \(\ell=1\) is dat gewoon \(A-\rho_1I\). Met \(\ell=2\) is het een product van twee factoren.</p>
<p>Eén stap vervangt \(A\) door een nieuwe matrix \(Q^*AQ\). Je kiest \(Q\) zo dat drie eisen gelden. Bij elke eis staat waarom je ze nodig hebt.</p>
<ol>
<li><b>\(Q\) is unitair.</b> Dan is \(Q^*=Q^{-1}\), en heeft \(Q^*AQ\) dezelfde eigenwaarden als \(A\). Je verliest dus geen informatie.</li>
<li><b>De eerste kolom van \(Q\) wijst in de richting van \(p(A)e_1\).</b> In de iteratie van de vorige les is dat precies de eerste kolom na één stap. Met deze eis doet een stap van het QR-algoritme dus hetzelfde als een stap van die iteratie, en daar komt de convergentie vandaan. Dat deze ene kolom volstaat, bewijst de volgende les.</li>
<li><b>\(Q^*AQ\) is weer een Hessenberg-matrix.</b> Dan is ook de volgende stap goedkoop, en zie je aan één element net onder de diagonaal of je kan afsplitsen.</li>
</ol>
<h3>Een klein voorbeeld bij eis 2</h3>
<p>Neem de Hessenberg-matrix uit de vorige les, met eigenwaarden \(1\), \(2\) en \(5\), en \(\rho=1.9\).</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix},\qquad p(A)e_1=(A-1.9I)e_1=\begin{bmatrix}2.1\\2\\0\end{bmatrix}.$$
<p>De lengte is \(\sqrt{2.1^2+2^2}=2.9\). Eis 2 legt dus de eerste kolom van \(Q\) vast.</p>
$$q_1=\frac{1}{2.9}\begin{bmatrix}2.1\\2\\0\end{bmatrix}\approx\begin{bmatrix}0.724\\0.690\\0\end{bmatrix}.$$
<p>Vergelijk met de iteratie (9.15) uit de vorige les. Daar is \(P_1=p(A)Q_0=A-1.9I\). De QR-factorisatie daarvan normaliseert eerst de eerste kolom \([2.1\ \ 2\ \ 0]^T\). Dat geeft dezelfde \(q_1\). De andere kolommen van \(Q\) legt eis 2 niet vast. Die volgen uit de reflecties in de stappen hieronder. Na de hele stap is, afgerond,</p>
$$Q\approx\begin{bmatrix}0.724&0.362&0.587\\0.690&-0.380&-0.616\\0&0.851&-0.525\end{bmatrix},\qquad Q^*AQ\approx\begin{bmatrix}4.547&1.952&0.471\\0.811&1.510&-0.759\\0&-0.070&1.943\end{bmatrix}.$$
<p>De eerste kolom van \(Q\) is inderdaad \(q_1\). Het element onder de diagonaal in de laatste rij is \(-0.070\). In de tabel van de vorige les stond na één stap van de iteratie ook \(|s_{32}|=0.070\). De QR-stap doet dus hetzelfde als een stap van de iteratie, op tekens na. De volgende les bewijst dat dit altijd zo is.</p>
<h3>Waarom niet gewoon p(A) uitrekenen?</h3>
<p>Je zou \(p(A)\) volledig kunnen uitrekenen en daarvan een QR-factorisatie maken. Omdat \(p(A)\) een product van \(\ell\) factoren is, kost dat \(\ell-1\) matrixproducten, en daarna nog een QR-factorisatie. Elk daarvan kost van orde \(m^3\) bewerkingen. Dat is te duur. De impliciete manier gebruikt enkel de eerste kolom van \(p(A)\). Omdat \(A\) een Hessenberg-matrix is, heeft die kolom maar \(\ell+1\) elementen verschillend van nul. Waarom dat zo is, en een voorbeeld, staat in stap 1 hieronder. Daardoor werkt elke reflectie maar op \(\ell+1\) rijen en kolommen, en kost één stap van orde \(m^2\) bewerkingen. De drie stappen hieronder tonen hoe dat gaat.</p>
<h3>Stap 1. De eerste kolom van p(A)</h3>
<p>Je hebt enkel de eerste kolom van \(p(A)\) nodig, dus de vector \(p(A)e_1\). Het getal \(\gamma\) is een willekeurige schaalfactor, verschillend van nul. Enkel de richting van \(x=\gamma\,p(A)e_1\) telt.</p>
<p><b>Hoe reken je \(x\) uit?</b> Je rekent \(p(A)\) zelf nooit uit. Je vermenigvuldigt \(e_1\) met één factor per keer.</p>
$$v_0=e_1,\qquad v_i=(A-\rho_iI)\,v_{i-1}\quad(i=1,\dots,\ell),\qquad x=v_\ell .$$
<p>Dat zijn \(\ell\) producten van een matrix met een vector. Elk kost hoogstens van orde \(m^2\) bewerkingen, veel minder dan een product van twee matrices.</p>
<p><b>Waarom heeft \(x\) zoveel nullen?</b> \(A-\rho_iI\) is ook een Hessenberg-matrix, want enkel de diagonaal verandert. In een Hessenberg-matrix heeft kolom \(j\) enkel elementen in de rijen \(1\) tot \(j+1\). Het product met een vector is een combinatie van kolommen.</p>
$$(A-\rho_iI)\,v=v_1\cdot(\text{kolom }1)+v_2\cdot(\text{kolom }2)+\cdots$$
<p>Staan de elementen van \(v\) die niet nul zijn enkel op de plaatsen \(1\) tot \(j\), dan gebruik je enkel de kolommen \(1\) tot \(j\). Die reiken tot rij \(j+1\). Elk product schuift de laatste plaats die niet nul is dus hoogstens één plaats naar beneden. De vector \(e_1\) begint met één element. Na \(\ell\) producten heeft \(x\) dus hoogstens \(\ell+1\) elementen die niet nul zijn, allemaal bovenaan.</p>
<p><b>Een voorbeeld.</b> Neem de \(5\times5\) Hessenberg-matrix uit de vorige les, met \(\rho_1=1.9\) en \(\rho_2=4.2\), dus \(\ell=2\).</p>
$$A=\begin{bmatrix}4&5&3&4&1\\2&4&-2&-1&2\\0&1&5&5&5\\0&0&2&5&4\\0&0&0&2&6\end{bmatrix}.$$
<p>Het eerste product neemt de eerste kolom van \(A-1.9I\). Die heeft twee elementen.</p>
$$v_1=(A-1.9I)e_1=[2.1\ \ 2\ \ 0\ \ 0\ \ 0]^T .$$
<p>Het tweede product gebruikt daardoor enkel kolom 1 en 2 van \(A-4.2I\), en die reiken tot rij 3.</p>
$$x=v_2=(A-4.2I)\,v_1=2.1\begin{bmatrix}-0.2\\2\\0\\0\\0\end{bmatrix}+2\begin{bmatrix}5\\-0.2\\1\\0\\0\end{bmatrix}=\begin{bmatrix}9.58\\3.8\\2\\0\\0\end{bmatrix}.$$
<p>Zo heeft \(x\) precies \(\ell+1=3\) elementen die niet nul zijn. Hoe groot \(m\) ook is, de rest blijft nul.</p>
<h3>Stap 2. De eerste reflectie</h3>
<p>Kies een Householder-reflectie \(Q_1\) waarvan de eerste kolom in de richting van \(x\) wijst. Omdat \(x\) maar \(\ell+1\) elementen heeft die niet nul zijn, allemaal bovenaan, werkt \(Q_1\) enkel op de eerste \(\ell+1\) rijen en kolommen. Voor \(m=5\) en \(\ell=1\) heeft \(Q_1^*AQ_1\) dit patroon.</p>
$$Q_1^*AQ_1=\begin{bmatrix}\times&\times&\times&\times&\times\\\times&\times&\times&\times&\times\\\color{red}{+}&\times&\times&\times&\times\\0&0&\times&\times&\times\\0&0&0&\times&\times\end{bmatrix}$$
<p>Eis 1 en eis 2 zijn voldaan. Eis 3 niet, want het rode element staat onder de subdiagonaal. Dat element heet de <b>uitstulping</b>, of <b>bulge</b>.</p>
<h3>Stap 3. De uitstulping wegduwen</h3>
<p>Een tweede reflectie \(Q_{2,3}\) werkt op rij en kolom 2 en 3. Ze maakt de uitstulping in kolom 1 nul. Maar in kolom 2 verschijnt een nieuwe.</p>
$$Q_{2,3}^*\,Q_1^*AQ_1\,Q_{2,3}=\begin{bmatrix}\times&\times&\times&\times&\times\\\times&\times&\times&\times&\times\\0&\times&\times&\times&\times\\0&\color{red}{+}&\times&\times&\times\\0&0&0&\times&\times\end{bmatrix}$$
<p>Zo duw je de uitstulping kolom per kolom naar rechtsonder, tot ze uit de matrix valt. Dan is eis 3 voldaan. Geen van deze reflecties raakt rij of kolom 1. Dus blijft de eerste kolom van \(Q=Q_1Q_{2,3}Q_{3,4}\cdots\) gelijk aan die van \(Q_1\), en blijft eis 2 voldaan.</p>
<p>In de speler hieronder zie je dat gebeuren voor een Hessenberg-matrix van \(6\times6\). De stippellijn is de grens onder de subdiagonaal. Wat eronder staat, moet nul zijn. De rode vakjes zijn de uitstulping. De gele band toont de rijen en kolommen die de huidige reflectie mengt, en een groene rand toont het element dat die reflectie nul maakt. Onder de speler zie je na elke stap welke van de drie eisen al voldaan zijn, en of de eerste kolom van \(Q\) langs \(x\) wijst. Onderaan kan je meerdere QR-stappen na elkaar zetten. Dan zie je het element onderaan naar nul gaan, en splits je een eigenwaarde af. Met \(\ell=2\) is de uitstulping groter dan met \(\ell=1\).</p></div>`,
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
      tex`<div class="prose"><h2>De eerste reflectie</h2>
<p>Gegeven een Hessenberg-matrix \(A^{(k-1)}\), berekenen we een nieuwe Hessenberg-matrix \(A^{(k)}\). We veronderstellen dat \(m\gt\ell\). Kies \(\ell\) verschuivingen \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\), en definieer \(p^{(k)}(z)=(z-\rho_1^{(k)})\cdots(z-\rho_\ell^{(k)})\). Bereken eerst</p>
$$x=\gamma\,\big(A^{(k-1)}-\rho_1^{(k)}I\big)\big(A^{(k-1)}-\rho_2^{(k)}I\big)\cdots\big(A^{(k-1)}-\rho_\ell^{(k)}I\big)\,e_1 ,$$
<p>met \(e_1\) de eerste eenheidsvector en \(\gamma\gt0\) een schaalfactor zodat \(\|x\|_2=1\). Door de Hessenberg-structuur zijn enkel de eerste \(\ell+1\) elementen van \(x\) verschillend van nul. Die vormen een vector \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<h3>Voorbeeld met \(\ell=2\)</h3>
<p>Neem de Hessenberg-matrix</p>
$$A=\begin{bmatrix}1&2&0&0&0\\3&4&5&0&0\\0&6&7&8&0\\0&0&9&10&11\\0&0&0&12&13\end{bmatrix},\qquad \rho_1=1,\quad \rho_2=2.$$
<p>Eén vermenigvuldiging met \(A\) breidt de vector hoogstens één positie verder naar beneden uit.</p>
$$Ae_1=\begin{bmatrix}1\\3\\0\\0\\0\end{bmatrix},\qquad
A^2e_1=\begin{bmatrix}7\\15\\18\\0\\0\end{bmatrix}.$$
<p>Voor deze verschuivingen is \(p(A)=(A-I)(A-2I)=A^2-3A+2I\). Dus</p>
$$p(A)e_1=\begin{bmatrix}7\\15\\18\\0\\0\end{bmatrix}
-3\begin{bmatrix}1\\3\\0\\0\\0\end{bmatrix}
+2\begin{bmatrix}1\\0\\0\\0\\0\end{bmatrix}
=\begin{bmatrix}6\\6\\18\\0\\0\end{bmatrix}.$$
<p>De norm is \(6\sqrt{11}\), dus \(\gamma=1/(6\sqrt{11})\) en</p>
$$x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\\0\\0\end{bmatrix},\qquad
\tilde x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\end{bmatrix}.$$
<p>Er zijn \(m=5\) rijen, maar enkel \(\ell+1=3\) elementen kunnen verschillend van nul zijn. De laatste twee blijven nul. De eerste drie vormen precies de vector waarop de Householder-reflectie werkt.</p>
<p>In het algemene geval bepaal je nu een Householder-transformatie \(Q_{1,\ell+1}\in\mathbb C^{(\ell+1)\times(\ell+1)}\) zodat \(Q_{1,\ell+1}^*\tilde x=e_1\), en stel je</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}.$$
<p>Bereken dan de matrix \(Q_1^*A^{(k-1)}Q_1\), die gelijkvormig is met \(A^{(k-1)}\). De matrix \(Q_1^*\) combineert de eerste \(\ell+1\) rijen, en \(Q_1\) de eerste \(\ell+1\) kolommen. Voor \(m\gt\ell+1\) zijn daardoor in het algemeen alle elementen van het blok met de eerste \(\ell+2\) rijen en kolommen verschillend van nul. Dat verstoort de Hessenberg-structuur.</p>
<h2>De uitstulping wegwerken</h2>
<p>Een tweede unitaire transformatie \(Q_2\) herstelt de Hessenberg-structuur, zodat</p>
$$A^{(k)}=Q_2^*Q_1^*A^{(k-1)}Q_1Q_2 .$$
<p>Je kan \(Q_2\) kiezen als een reeks Householder-transformaties.</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\,Q_{4,\ell+4}\cdots Q_{m-1,m}$$
<p>Daarbij lees je elke tweede index als het minimum van die index en \(m\). De transformatie \(Q_{2,\ell+2}\) maakt nullen in de eerste kolom, \(Q_{3,\ell+3}\) in de tweede kolom, enzovoort. Omdat \(Q_2\) de eerste rij niet aanraakt, is \(Q_2e_1=e_1\).</p>
<h2>De eerste kolom van \(Q^{(k)}\)</h2>
<p>Stel \(Q^{(k)}=Q_1Q_2\). Dan is</p>
$$\begin{aligned}Q^{(k)}e_1=Q_1(Q_2e_1)=Q_1e_1&=\begin{bmatrix}Q_{1,\ell+1}e_1\\0\\\vdots\\0\end{bmatrix}=\begin{bmatrix}\tilde x\\0\\\vdots\\0\end{bmatrix}\\&=x=\gamma\,p^{(k)}(A^{(k-1)})\,e_1 .\end{aligned}$$
<p>De eerste kolom van \(Q^{(k)}\) is dus, op de schaalfactor na, gelijk aan \(p^{(k)}(A^{(k-1)})e_1\).</p>
<h2>Samengevat</h2>
<p>We hebben de Hessenberg-matrix \(A^{(k-1)}\) omgevormd tot</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)} . \tag{9.18}$$
<p>Die matrix is gelijkvormig met \(A^{(k-1)}\) en heeft dus dezelfde eigenwaarden. Ze is ook een Hessenberg-matrix. En de eerste kolom van \(Q^{(k)}\) is gelijk aan \(p^{(k)}(A^{(k-1)})e_1\).</p>
<h2>Voorbeeld 9.7</h2>
<p>We zetten één volledige stap op een concrete matrix, met \(\ell=1\). Elke reflectie werkt hier op maar twee rijen en kolommen. Je kan ze dus als een \(2\times2\)-matrix opschrijven.</p>
<p><b>Gegeven.</b> We vertrekken van de Hessenberg-matrix \(H\) uit Voorbeeld 9.6, en stellen \(A^{(0)}=H\).</p>
$$A^{(0)}=\begin{bmatrix}3.354814&-1.560930&-0.231434&1.404033\\-7.225218&2.384225&6.440310&2.610461\\0&-1.172615&2.884976&1.726883\\0&0&0.185358&2.375984\end{bmatrix}$$
<p>Ter controle, de eigenwaarden van deze matrix zijn \(1\), \(2\), \(3\) en \(5\). Een stap mag die niet veranderen.</p>
<h3>De verschuiving kiezen</h3>
<p>Met \(\ell=1\) heb je één verschuiving nodig. Een goede gok is het element rechtsonder, \(H_{44}=2.375984\). Het element links ervan, \(0.185358\), is al vrij klein. Dan ligt \(H_{44}\) dicht bij een eigenwaarde. Zo krijg je</p>
$$p^{(1)}(z)=z-H_{44}=z-2.375984 .$$
<h3>Stap 1. De vector x</h3>
<p>Met \(\ell=1\) is \(p(A^{(0)})e_1\) gewoon de eerste kolom van \(A^{(0)}-2.375984\,I\). Je trekt dus enkel \(2.375984\) af van het eerste diagonaalelement.</p>
$$p\big(A^{(0)}\big)e_1=\begin{bmatrix}3.354814-2.375984\\-7.225218\\0\\0\end{bmatrix}=\begin{bmatrix}0.978830\\-7.225218\\0\\0\end{bmatrix}.$$
<p>De lengte is \(\sqrt{0.978830^2+7.225218^2}=7.291220\). Deel daardoor, dan is</p>
$$x=\begin{bmatrix}0.134248\\-0.990948\\0\\0\end{bmatrix}.$$
<p>Zoals verwacht zijn enkel de eerste \(\ell+1=2\) elementen niet nul.</p>
<h3>Stap 2. De eerste reflectie</h3>
<p>We zoeken een reflectie waarvan de eerste kolom gelijk is aan \(x\). Op de eerste twee rijen en kolommen is dat de \(2\times2\)-reflectie</p>
$$\begin{bmatrix}c&s\\s&-c\end{bmatrix}=\begin{bmatrix}0.134248&-0.990948\\-0.990948&-0.134248\end{bmatrix}$$
$$c=0.134248,\qquad s=-0.990948 .$$
<p>Een matrix van deze vorm is symmetrisch en orthogonaal, voor elke \(c\) en \(s\) met \(c^2+s^2=1\). Op de andere plaatsen staat in \(Q_1\) de eenheidsmatrix. \(Q_1^T\) mengt dus rij 1 en 2, en \(Q_1\) mengt kolom 1 en 2. Dat geeft</p>
$$Q_1^TA^{(0)}Q_1=\begin{bmatrix}3.570562&-7.195990&-6.413080&-2.398342\\-1.531702&2.168478&-0.635257&-1.741772\\\color{red}{1.162000}&0.157421&2.884976&1.726883\\0&0&0.185358&2.375984\end{bmatrix}.$$
<p>Rij 3 en 4 komen van \(A^{(0)}\), op de eerste twee kolommen na. Want \(Q_1^T\) raakt die rijen niet aan. Maar kolom 1 van \(Q_1\) mengt kolom 2 van \(A^{(0)}\) mee, en die heeft in rij 3 het getal \(-1.172615\). Zo verschijnt op plaats \((3,1)\) het rode getal \(1.162000\), onder de subdiagonaal. Dat is de uitstulping. Noem deze matrix \(B\).</p>
<h3>Stap 3a. De uitstulping uit kolom 1 halen</h3>
<p>Kijk naar kolom 1 van \(B\), onder de diagonaal. Daar staat de vector \([-1.531702\ \ 1.162000]^T\), met lengte \(1.922591\). We willen die omzetten in \([1.922591\ \ 0]^T\). Dat doet de reflectie op rij en kolom 2 en 3 met</p>
$$\begin{bmatrix}c&s\\s&-c\end{bmatrix}=\begin{bmatrix}-0.796686&0.604393\\0.604393&0.796686\end{bmatrix}$$
$$(c,s)=\frac{(-1.531702,\ 1.162000)}{1.922591}.$$
<p>Noem die \(Q_{2,3}\). Dan is</p>
$$Q_{2,3}^TBQ_{2,3}=\begin{bmatrix}3.570562&1.856928&-9.458419&-2.398342\\1.922591&2.660293&0.805711&2.431362\\0&0.013032&2.393162&0.323070\\0&\color{red}{0.112029}&0.147672&2.375984\end{bmatrix}.$$
<p>De uitstulping in kolom 1 is weg. Maar \(Q_{2,3}\) mengt kolom 2 en 3, en kolom 3 heeft in rij 4 het getal \(0.185358\). Daardoor staat er nu een nieuwe uitstulping op plaats \((4,2)\). Ze is één plaats opgeschoven langs de diagonaal. Noem deze matrix \(C\).</p>
<h3>Stap 3b. De uitstulping uit kolom 2 halen</h3>
<p>Nu kijk je naar kolom 2 van \(C\), onder de diagonaal. Daar staat \([0.013032\ \ 0.112029]^T\), met lengte \(0.112785\). De reflectie \(Q_{3,4}\) op rij en kolom 3 en 4 zet die om in \([-0.112785\ \ 0]^T\).</p>
$$\begin{bmatrix}c&s\\s&-c\end{bmatrix}=\begin{bmatrix}-0.115544&-0.993302\\-0.993302&0.115544\end{bmatrix}$$
$$(c,s)=-\frac{(0.013032,\ 0.112029)}{0.112785}.$$
<p>Het minteken is een vrije keuze. Ook \(+\) zou werken, dan wisselen enkele tekens in het resultaat. We volgen hier de cursus. \(Q_{3,4}\) mengt kolom 3 en 4. Er is geen kolom 5, dus er ontstaat geen nieuwe uitstulping. Ze valt rechtsonder uit de matrix.</p>
$$A^{(1)}=Q_{3,4}^TCQ_{3,4}=\begin{bmatrix}3.570562&1.856928&3.475144&9.117955\\1.922590&2.660293&-2.508172&-0.519385\\0&-0.112785&2.430241&0.143359\\0&0&0.318757&2.338905\end{bmatrix}.$$
<p>Dat is weer een Hessenberg-matrix.</p>
<h3>Controle van de drie eisen</h3>
<p>De totale transformatie is \(Q^{(1)}=Q_1Q_{2,3}Q_{3,4}\).</p>
$$Q^{(1)}=\begin{bmatrix}0.134248&0.789475&0.069202&0.594910\\-0.990948&0.106953&0.009375&0.080595\\0&0.604393&-0.092052&-0.791351\\0&0&-0.993302&0.115544\end{bmatrix}$$
<ol>
<li>\(Q^{(1)}\) is een product van reflecties, dus orthogonaal. \(A^{(1)}\) heeft dus nog altijd de eigenwaarden \(1\), \(2\), \(3\) en \(5\).</li>
<li>De eerste kolom van \(Q^{(1)}\) is \([0.134248\ \ -0.990948\ \ 0\ \ 0]^T\), precies \(x\). \(Q_{2,3}\) en \(Q_{3,4}\) raken kolom 1 niet aan. Daarom blijft de eerste kolom van \(Q_1\) behouden.</li>
<li>\(A^{(1)}\) is een Hessenberg-matrix.</li>
</ol>
<p><b>Besluit.</b> Met twee kleine reflecties na \(Q_1\) heb je één volledige stap gezet, zonder \(p(A^{(0)})\) ooit uit te rekenen. Het element op plaats \((4,3)\) is na deze eerste stap \(0.318757\). Dat is nog niet kleiner dan voordien. Voorbeeld 9.8 in de volgende les zet de volgende stappen. Daar zie je het element snel naar nul gaan.</p></div>`,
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
