/* =====================================================================
   Hoofdstuk 11 · stap 3: Toegevoegde gradiënten, principe en algoritme (§11.3.1, §11.3.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg",
  title: "Toegevoegde gradiënten",
  lead: "Kan steilste afdaling sneller met bijna geen extra werk? Ja. Neem in de nieuwe zoekrichting een stukje van de vorige richting mee. Dat is het algoritme van de toegevoegde gradiënten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In de vorige les zigzagde steilste afdaling door een smal dal. Elke nieuwe richting stond loodrecht op de vorige. Daardoor deed elke stap een deel van het werk van de vorige stap weer teniet.</p>
<p>Het algoritme van de <b>toegevoegde gradiënten</b> verandert maar één ding. De nieuwe zoekrichting is niet gewoon \(-\nabla f\). Ze is een combinatie van \(-\nabla f\) en de vorige zoekrichting. Het algoritme onthoudt dus waar het vandaan kwam. De factor waarmee de vorige richting meetelt, is zo gekozen dat de richtingen elkaar niet meer in de weg zitten. Voor een kwadratische functie in twee veranderlijken ben je dan na twee stappen exact in het minimum.</p>
<p>Het algoritme is zeer eenvoudig te implementeren. Toch kan de winst in snelheid spectaculair zijn. In deze les zie je het algoritme. In de volgende les zie je waarom het zo goed werkt.</p>

<h2>Principe en basisiteratie</h2>
<p>Het algoritme vertrekt van steilste afdaling met een exacte lijnzoekmethode. Alleen de zoekrichting \(p^{(k)}\) in lijn 6 verandert. Ze is een lineaire combinatie van de richting van steilste afdaling \(-\nabla f(x^{(k)})\) en de vorige zoekrichting \(p^{(k-1)}\). Door de exacte lijnzoek staat die vorige richting loodrecht op \(\nabla f(x^{(k)})\). De factor \(\beta^{(k)}\) is gekozen om sneller te convergeren.</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 10 · toegevoegde gradiënten (basis), vereist x⁽⁰⁾", [
        "p⁽⁰⁾ = −∇f(x⁽⁰⁾)",
        "for k = 1, 2, … do",
        "    α⁽ᵏ⁾ = argmin_α f(x⁽ᵏ⁻¹⁾ + α p⁽ᵏ⁻¹⁾)",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = ‖∇f(x⁽ᵏ⁾)‖² / ‖∇f(x⁽ᵏ⁻¹⁾)‖²",
        "    p⁽ᵏ⁾ = −∇f(x⁽ᵏ⁾) + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><h2>Toepassing op stelsels</h2>
<p>De methode wordt vaak gebruikt om stelsels op te lossen van de vorm</p>
$$Ax=b, \tag{11.3}$$
<p>met \(A\in\mathbb R^{m\times m}\) en \(b\in\mathbb R^m\). Daarbij is \(m\) zeer groot en is \(A\) symmetrisch positief definiet. Dat noteren we als \(A\gt0\). Onder die voorwaarde is de oplossing \(x=x^*\) het minimum van de kwadratische functie</p>
$$f(x):=\tfrac12x^TAx-x^Tb. \tag{11.4}$$
<p>Dat volgt uit Stelling 11.1.2, want</p>
$$\nabla f(x)=Ax-b,\qquad \nabla^2f(x)=A .$$
<p>De gradiënt is nul precies als \(Ax=b\), en de Hessiaan \(A\) is positief definiet. Een stelsel oplossen en een kwadratische functie minimaliseren is hier dus hetzelfde probleem.</p>
<p>We vullen nu de stappen van Algoritme 10 in voor (11.4). Daarbij noemen we</p>
$$r^{(k)}=b-Ax^{(k)}$$
<p>het <b>residu</b> in stap \(k\). Merk op dat \(\nabla f(x^{(k)})=-r^{(k)}\).</p>
<p><b>Lijn 3.</b> Het minimum op de lijn \(x^{(k-1)}+\alpha p^{(k-1)}\) ligt waar de richtingsafgeleide in de richting \(p^{(k-1)}\) nul is.</p>
$$p^{(k-1)T}\,\nabla f\big(x^{(k-1)}+\alpha^{(k)}p^{(k-1)}\big)=0$$
<p>Met \(\nabla f(x)=Ax-b\) wordt dat \(p^{(k-1)T}\big(A(x^{(k-1)}+\alpha^{(k)}p^{(k-1)})-b\big)=0\). Daaruit volgt</p>
$$\alpha^{(k)}=\frac{p^{(k-1)T}r^{(k-1)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.5}$$
<p><b>Lijn 4.</b> Naast \(x\) werk je ook het residu bij.</p>
$$x^{(k)}=x^{(k-1)}+\alpha^{(k)}p^{(k-1)},\qquad r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}$$
<p>Het product \(Ap^{(k-1)}\) heb je al nodig voor \(\alpha^{(k)}\). Je gebruikt het dus twee keer.</p>
<p><b>Lijn 5.</b> Omdat \(\nabla f(x^{(k)})=-r^{(k)}\), wordt de factor</p>
$$\beta^{(k)}=\frac{r^{(k)T}r^{(k)}}{r^{(k-1)T}r^{(k-1)}} .$$
<p>Kies je ten slotte \(x^{(0)}=0\) als startwaarde, dan is \(r^{(0)}=b\). Zo kom je tot Algoritme 11.</p></div>`,
    );
    root.appendChild(
      ui.algo("Algoritme 11 · toegevoegde gradiënten voor stelsels (basis)", [
        "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
        "for k = 1, 2, … do",
        "  α⁽ᵏ⁾ = p⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
        "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
        "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
        "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><h2>Een klein voorbeeld</h2>
<p>Neem \(A=\operatorname{diag}(2,1)\) en \(b=(2,1)^T\). De oplossing is \(x^*=(1,1)^T\). Start met \(x^{(0)}=0\).</p>
<p><b>Stap 1.</b> Er is \(r^{(0)}=p^{(0)}=(2,1)^T\). Dan is \(p^{(0)T}r^{(0)}=5\) en \(p^{(0)T}Ap^{(0)}=2\cdot4+1\cdot1=9\), dus \(\alpha^{(1)}=\tfrac59\). Dat geeft</p>
$$x^{(1)}=\tfrac59(2,1)=\left(\tfrac{10}9,\tfrac59\right),\qquad r^{(1)}=b-Ax^{(1)}=\left(-\tfrac29,\tfrac49\right).$$
<p><b>Nieuwe richting.</b> Er is \(r^{(1)T}r^{(1)}=\tfrac{4+16}{81}=\tfrac{20}{81}\), dus \(\beta^{(1)}=\tfrac{20/81}{5}=\tfrac4{81}\). De nieuwe zoekrichting is</p>
$$p^{(1)}=r^{(1)}+\tfrac4{81}p^{(0)}=\left(-\tfrac{18}{81}+\tfrac8{81},\ \tfrac{36}{81}+\tfrac4{81}\right)=\left(-\tfrac{10}{81},\tfrac{40}{81}\right).$$
<p><b>Stap 2.</b> Er is \(p^{(1)T}Ap^{(1)}=\tfrac{2\cdot100+1600}{6561}=\tfrac{1800}{6561}\) en \(p^{(1)T}r^{(1)}=\tfrac{20+160}{729}=\tfrac{180}{729}\). Dat geeft \(\alpha^{(2)}=\tfrac{180}{729}\cdot\tfrac{6561}{1800}=\tfrac9{10}\), en</p>
$$x^{(2)}=\left(\tfrac{10}9,\tfrac59\right)+\tfrac9{10}\left(-\tfrac{10}{81},\tfrac{40}{81}\right)=\left(\tfrac{10}9-\tfrac19,\ \tfrac59+\tfrac49\right)=(1,1).$$
<p>Na twee stappen is de oplossing exact. Steilste afdaling neemt in de tweede stap gewoon \(p=r^{(1)}\). Met \(\alpha=\tfrac{r^{(1)T}r^{(1)}}{r^{(1)T}Ar^{(1)}}=\tfrac{20/81}{24/81}=\tfrac56\) komt die in</p>
$$\left(\tfrac{10}9,\tfrac59\right)+\tfrac56\left(-\tfrac29,\tfrac49\right)=\left(\tfrac{25}{27},\tfrac{25}{27}\right)$$
<p>terecht. Dat is nog niet \((1,1)\), en daarna blijft het zigzaggen.</p>
<h2>Demo, steilste afdaling naast toegevoegde gradiënten</h2>
<p><b>De vraag.</b> Neem \(A=\operatorname{diag}(\kappa,1)\) en kies waar de oplossing \(x^*\) ligt, dan is \(b=Ax^*\). Zoek de ligging van \(x^*\) waarvoor steilste afdaling de meeste stappen nodig heeft. Hoeveel stappen hebben de toegevoegde gradiënten dan nodig?</p>
<p><b>Wat je ziet.</b> Links steilste afdaling, rechts de toegevoegde gradiënten, allebei vanuit \(x^{(0)}=0\) (oranje) op dezelfde hoogtelijnen van \(f\). Het groene punt is \(x^*\). Onder de figuren staan de stappen van de toegevoegde gradiënten met hun \(\alpha\) en \(\beta\). De laatste regel controleert Eigenschap 11.3 hieronder. De zin eronder telt de stappen tot \(\|r^{(k)}\|_2/\|b\|_2\lt10^{-6}\).</p>
<p><b>Probeer dit.</b> Je start bij het voorbeeld hierboven, met \(\kappa=2\) en \(x^*=(1,1)\), dus \(b=(2,1)\). Draai \(x^*\) rond en maak \(\kappa\) groter. Lukt het niet, druk dan op "toon het slechtste geval".</p></div>`,
    );
    {
      const KS = [1, 2, 5, 10, 20];
      const box = add(root, '<figure class="fig-plot"></figure>');
      const c = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      let ki = 1,
        deg = 45;
      const solve = (kap, d, cg) => {
        const t = (d * Math.PI) / 180,
          xs = [Math.SQRT2 * Math.cos(t), Math.SQRT2 * Math.sin(t)],
          b = [kap * xs[0], xs[1]],
          Av = (v) => [kap * v[0], v[1]],
          nb = Math.hypot(...b);
        let x = [0, 0],
          r = b.slice(),
          p = b.slice(),
          rr = dotv(r, r);
        const pts = [x.slice()],
          rows = [],
          rs = [r.slice()],
          ps = [p.slice()];
        for (let k = 1; k <= 3000 && Math.sqrt(rr) / nb > 1e-6; k++) {
          const d0 = cg ? p : r,
            Ad = Av(d0),
            a = rr / dotv(d0, Ad);
          x = [x[0] + a * d0[0], x[1] + a * d0[1]];
          r = [r[0] - a * Ad[0], r[1] - a * Ad[1]];
          const rn = dotv(r, r),
            be = rn / rr;
          if (cg) p = [r[0] + be * p[0], r[1] + be * p[1]];
          rows.push({ a, be, x: x.slice(), rn: Math.sqrt(rn) / nb });
          rr = rn;
          pts.push(x.slice());
          rs.push(r.slice());
          ps.push(p.slice());
        }
        return { xs, pts, rows, rs, ps, kap, steps: rows.length };
      };
      const worst = (kap) => {
        let bd = 0,
          bn = -1;
        for (let d = 0; d <= 90; d += 5) {
          const n = solve(kap, d, false).steps;
          if (n > bn) {
            bn = n;
            bd = d;
          }
        }
        return bd;
      };
      const pic = (S, col, name) =>
        `<div><div style="font:600 13px var(--font-body);color:var(--muted);text-align:center">${name}</div>${contourSVG({
          f: (x, y) => 0.5 * (S.kap * (x - S.xs[0]) ** 2 + (y - S.xs[1]) ** 2),
          x: [-0.4, 1.8],
          yc: 0.7,
          W: 300,
          H: 260,
          levels: levelsFor(0, 0.5 * (S.kap * S.xs[0] ** 2 + S.xs[1] ** 2) * 1.6, 9),
          paths: [{ pts: S.pts.slice(0, 40), color: col, width: 2 }],
          points: [{ at: [0, 0], color: "var(--warm)" }, { at: S.xs, color: "var(--ok)", r: 4 }],
          xl: "x₁",
          yl: "x₂",
          aria: "pad van " + name,
        })}</div>`;
      const draw = () => {
        const kap = KS[ki],
          SD = solve(kap, deg, false),
          CG = solve(kap, deg, true),
          w = worst(kap),
          hit = deg === w && kap > 1;
        const f3 = (v) => nl(v, 3);
        const rows = CG.rows.map((q, k) => [k + 1, f3(q.a), k + 1 < CG.rows.length ? f3(q.be) : "", `(${nl(q.x[0], 2)}, ${nl(q.x[1], 2)})`]);
        const chk = CG.steps >= 2 ? `<div class="readout"><span class="chip good"><b>r⁽⁰⁾ᵀr⁽¹⁾</b>${nl(Math.abs(dotv(CG.rs[0], CG.rs[1])) < 1e-12 ? 0 : dotv(CG.rs[0], CG.rs[1]), 3)}</span><span class="chip good"><b>p⁽⁰⁾ᵀAp⁽¹⁾</b>${nl(Math.abs(kap * CG.ps[0][0] * CG.ps[1][0] + CG.ps[0][1] * CG.ps[1][1]) < 1e-12 ? 0 : kap * CG.ps[0][0] * CG.ps[1][0] + CG.ps[0][1] * CG.ps[1][1], 3)}</span></div>` : "";
        const note =
          kap === 1
            ? "Met κ = 1 is A = I. De hoogtelijnen zijn cirkels, −∇f wijst altijd naar x*, en beide methodes zijn in één stap klaar. Maak κ groter."
            : CG.steps === 1
              ? `Hier ligt x* op een as. Dan is b een eigenvector van A en zijn beide methodes in één stap klaar. Draai x* weg van de as.`
              : hit
                ? `Gevonden. Bij κ = ${kap} heeft steilste afdaling met x* onder ${deg}° het meeste werk, ${SD.steps} stappen. De toegevoegde gradiënten hebben er nog altijd maar 2 nodig.`
                : `Steilste afdaling heeft ${SD.steps} stappen nodig, de toegevoegde gradiënten 2. Zoek een ligging van x* waarbij steilste afdaling nog trager is.`;
        out.innerHTML = `<div class="split">${pic(SD, "var(--hot)", "steilste afdaling")}${pic(CG, "var(--accent)", "toegevoegde gradiënten")}</div>` + stepTable(["k", "α⁽ᵏ⁾", "β⁽ᵏ⁾", "x⁽ᵏ⁾"], rows, rows.length - 1, "stappen van de toegevoegde gradiënten") + chk + noteP(note, hit);
      };
      ui.slider(c, { label: "κ", min: 0, max: KS.length - 1, step: 1, value: ki, fmt: (v) => KS[v] }, (v) => {
        ki = v;
        draw();
      });
      const sl = ui.slider(c, { label: "hoek van x*", min: 0, max: 90, step: 5, value: deg, fmt: (v) => v + "°" }, (v) => {
        deg = v;
        draw();
      });
      answerBtn(c, "toon het slechtste geval", () => {
        if (KS[ki] === 1) ki = 3;
        c.querySelector("input").value = ki;
        c.querySelector("output").textContent = KS[ki];
        setSlider(sl, worst(KS[ki]));
      });
      draw();
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Hoe je \(\kappa\) en \(x^*\) ook kiest, de toegevoegde gradiënten zijn na hoogstens twee stappen exact. Steilste afdaling heeft er soms tientallen nodig, en meer naarmate \(\kappa\) groter wordt. De eerste stap is voor beide methodes dezelfde. Pas vanaf de tweede stap neemt de nieuwe methode een stukje \(\beta^{(1)}p^{(0)}\) van de vorige richting mee, en dat volstaat. De twee getallen onder de tabel zijn telkens nul. Het nieuwe residu staat loodrecht op het vorige, en de twee zoekrichtingen zijn \(A\)-toegevoegd. Waarom dat altijd zo is, zegt Eigenschap 11.3. Waarom je dan na twee stappen klaar bent in \(\mathbb R^2\), zie je in de volgende les.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Eigenschappen</h2>
<p>De vectoren die Algoritme 11 maakt, hebben twee belangrijke eigenschappen. De eerste volgt rechtstreeks uit de stappen. Elke nieuwe \(x\), \(r\) en \(p\) is een combinatie van de vorige vectoren en één extra product met \(A\).</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.2",
        tex`<p>Is de iteratie van Algoritme 11 na \(k-1\) stappen niet volledig geconvergeerd, dus \(r^{(k-1)}\ne0\), dan is</p>
$$\begin{aligned}\mathcal K_k(A,b)&=\langle b,Ab,\dots,A^{k-1}b\rangle\\&=\langle x^{(1)},x^{(2)},\dots,x^{(k)}\rangle\\&=\langle p^{(0)},p^{(1)},\dots,p^{(k-1)}\rangle\\&=\langle r^{(0)},r^{(1)},\dots,r^{(k-1)}\rangle .\end{aligned} \tag{11.6}$$`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Waarom geldt (11.6)? Kijk naar de eerste stappen. Er is \(x^{(1)}=\alpha^{(1)}b\), \(r^{(0)}=p^{(0)}=b\) en \(r^{(1)}=b-\alpha^{(1)}Ab\). Daarna is \(p^{(1)}=r^{(1)}+\beta^{(1)}b\), een combinatie van \(b\) en \(Ab\). In elke volgende stap komt er hoogstens één factor \(A\) bij, namelijk in \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\). Met inductie liggen \(x^{(k)}\), \(r^{(k-1)}\) en \(p^{(k-1)}\) dus allemaal in \(\langle b,Ab,\dots,A^{k-1}b\rangle\). Zolang \(r^{(k-1)}\ne0\), spannen ze die hele ruimte op. Dat volgt uit Eigenschap 11.3 hieronder, want orthogonale vectoren die niet nul zijn, zijn lineair onafhankelijk.</p></div>`,
    );
    add(
      root,
      B(
        "eigenschap",
        "11.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoen de residu's en de zoekrichtingen van Algoritme 11 aan</p>
$$r^{(k)T}r^{(j)}=0,\qquad j=0,\dots,k-1, \tag{11.7}$$
$$p^{(k)T}Ap^{(j)}=0,\qquad j=0,\dots,k-1. \tag{11.8}$$`,
      ),
    );
    add(
      root,
      P(tex`<p><b>Idee van het bewijs.</b> Je toont beide relaties tegelijk aan met inductie op \(k\). Neem het inwendig product van de nieuwe vector met een oude. Voor de oudere vectoren is het nul door de inductiehypothese. Voor de vorige vector is het nul precies omdat \(\alpha^{(k)}\) en \(\beta^{(k)}\) zo gekozen zijn.</p>
<p>Het bewijs gaat met inductie op \(k\). Neem eerst \(k=1\). Er is \(r^{(1)}=b-\alpha^{(1)}Ab\) met \(\alpha^{(1)}=b^Tb/b^TAb\). Dan is</p>
$$r^{(1)T}r^{(0)}=b^Tb-\alpha^{(1)}b^TAb=b^Tb-b^Tb=0.$$
<p>Verder is \(p^{(1)}=r^{(1)}+\beta^{(1)}b\). Uit \(r^{(1)}=b-\alpha^{(1)}Ab\) volgt \(Ab=(b-r^{(1)})/\alpha^{(1)}\). Dus</p>
$$p^{(1)T}Ap^{(0)}=\frac{(r^{(1)}+\beta^{(1)}b)^T(b-r^{(1)})}{\alpha^{(1)}}=\frac{-r^{(1)T}r^{(1)}+\beta^{(1)}b^Tb}{\alpha^{(1)}}=0,$$
<p>want \(r^{(1)T}b=0\) en \(\beta^{(1)}=r^{(1)T}r^{(1)}/b^Tb\). Neem nu aan dat (11.7) en (11.8) gelden voor alle kleinere waarden van \(k\).</p>
<p><b>Relatie (11.7).</b> Neem het inwendig product van lijn 5 met \(r^{(j)}\).</p>
$$r^{(k)T}r^{(j)}=r^{(k-1)T}r^{(j)}-\alpha^{(k)}r^{(j)T}Ap^{(k-1)} \tag{11.9}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(r^{(j)}\in\mathcal K_{j+1}(A,b)=\langle p^{(0)},\dots,p^{(j)}\rangle\). Door de inductiehypothese zijn dan beide termen in het rechterlid nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.9) nul op voorwaarde dat</p>
$$\alpha^{(k)}=\frac{r^{(k-1)T}r^{(k-1)}}{r^{(k-1)T}Ap^{(k-1)}} . \tag{11.10}$$
<p>Dat is inderdaad zo. Er is \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\), en \(p^{(k-2)}\in\mathcal K_{k-1}(A,b)=\langle r^{(0)},\dots,r^{(k-2)}\rangle\). Uit de inductiehypothese volgt dan</p>
$$r^{(k-1)T}r^{(k-1)}=r^{(k-1)T}p^{(k-1)} . \tag{11.11}$$
<p>Op dezelfde manier is \(r^{(k-1)T}Ap^{(k-1)}=p^{(k-1)T}Ap^{(k-1)}\). Vul weer \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\) in. De extra term \(\beta^{(k-1)}p^{(k-2)T}Ap^{(k-1)}\) is nul door (11.8) uit de inductiehypothese. Dus (11.10) stemt overeen met de definitie van \(\alpha^{(k)}\) op lijn 3.</p>
<p><b>Relatie (11.8).</b> Neem het inwendig product van lijn 7 met \(Ap^{(j)}\).</p>
$$p^{(k)T}Ap^{(j)}=r^{(k)T}Ap^{(j)}+\beta^{(k)}p^{(j)T}Ap^{(k-1)} \tag{11.12}$$
<p>Stel eerst \(j\lt k-1\). Uit (11.6) volgt \(Ap^{(j)}\in\mathcal K_{j+2}(A,b)=\langle r^{(0)},\dots,r^{(j+1)}\rangle\). Door (11.7) en de inductiehypothese is het rechterlid dan nul.</p>
<p>Voor \(j=k-1\) is het rechterlid van (11.12) nul op voorwaarde dat</p>
$$\beta^{(k)}=-\frac{p^{(k-1)T}Ar^{(k)}}{p^{(k-1)T}Ap^{(k-1)}} . \tag{11.13}$$
<p>Ook dat klopt. Uit \(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\) en (11.7) volgt \(r^{(k)T}r^{(k)}=-\alpha^{(k)}r^{(k)T}Ap^{(k-1)}\). Bovendien is</p>
$$\begin{aligned}r^{(k-1)T}r^{(k-1)}&=r^{(k-1)T}\big(r^{(k)}+\alpha^{(k)}Ap^{(k-1)}\big)\\&=\alpha^{(k)}r^{(k-1)T}Ap^{(k-1)}\\&=\alpha^{(k)}p^{(k-1)T}Ap^{(k-1)} .\end{aligned}$$
<p>Deel je beide uitdrukkingen door elkaar, dan zie je dat \(\beta^{(k)}\) op lijn 6 gelijk is aan (11.13).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>In het voorbeeld hierboven kan je dat nagaan. De residu's zijn orthogonaal, want</p>
$$r^{(0)T}r^{(1)}=2\cdot\left(-\tfrac29\right)+1\cdot\tfrac49=0 .$$
<p>De zoekrichtingen voldoen aan (11.8), want</p>
$$p^{(0)T}Ap^{(1)}=2\cdot2\cdot\left(-\tfrac{10}{81}\right)+1\cdot1\cdot\tfrac{40}{81}=0 .$$
<p>Ook (11.6) klopt. Er is \(x^{(1)}\in\langle b\rangle=\mathcal K_1(A,b)\) en \(x^{(2)}\in\mathcal K_2(A,b)=\mathbb R^2\).</p>
<p>De naam toegevoegde gradiënten komt van eigenschap (11.8). Men zegt dat de zoekrichtingen <b>\(A\)-toegevoegd</b> zijn. Dat is Opmerking 11.1 in de cursus.</p>

<h2>De standaardvorm</h2>
<p>Vervang je in lijn 3 van Algoritme 11 de teller met (11.11), en voeg je een stopcriterium toe, dan krijg je de standaardvorm van het algoritme.</p></div>`,
    );
    root.appendChild(
      ui.algo(
        "Algoritme 12 · toegevoegde gradiënten voor stelsels (standaardvorm), vereist A > 0, b, k_max en ε > 0",
        [
          "p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0",
          "for k = 1, 2, …, k_max do",
          "  α⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾/p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾",
          "    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾",
          "    if ‖r⁽ᵏ⁾‖₂ < ε then",
          "        return x⁽ᵏ⁾",
          "    end if",
          "    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀ r⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀ r⁽ᵏ⁻¹⁾",
          "    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾",
          "end for",
        ],
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Bij een implementatie heb je enkel producten van \(A\) met vectoren nodig, één per iteratie. Je hoeft \(A\) dus niet te ontbinden of zelfs maar op te slaan als volle matrix. Daardoor is de methode zeer geschikt wanneer \(m\) groot is en \(A\) veel nullen bevat.</p></div>`,
    );
    ui.quiz(root, {
      q: "Wat is het enige verschil tussen Algoritme 12 en steilste afdaling met exacte lijnzoek op (11.4)?",
      opts: [
        "De stapgrootte \\(\\alpha^{(k)}\\).",
        "De zoekrichting, want steilste afdaling neemt \\(p^{(k)}=r^{(k)}\\).",
        "Het stopcriterium.",
      ],
      correct: 1,
      why: "Vervang je lijn 10 door \\(p^{(k)}=r^{(k)}\\), dan krijg je steilste afdaling. De nieuwe richting is dan gewoon \\(-\\nabla f(x^{(k)})=r^{(k)}\\), zonder het stukje \\(\\beta^{(k)}p^{(k-1)}\\) van de vorige richting.",
    });
  },
});
