/* =====================================================================
   Hoofdstuk 11 · stap 4: Convergentie van de toegevoegde gradiënten en
   voorconditionering (§11.3.2, Stellingen 11.3.3 en 11.3.4, Voorbeelden 11.1 en 11.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg-convergentie",
  title: "Waarom toegevoegde gradiënten zo snel zijn",
  lead: "Hoeveel stappen heb je nodig? Dat hangt af van de eigenwaarden van de matrix. Liggen ze in enkele groepjes, dan ben je snel klaar. Liggen ze verspreid, dan kan je ze eerst samenbrengen.",
  build(root) {
    /* drie diagonaalmatrices 60×60 met b = 1; stappen tot relatief residu < 1e-8 (nagerekend): 3, 13 en 27 */
    const rijen = [
      ["3 waarden", [1, 5.5, 10], "3 stappen", "var(--ok)"],
      ["3 smalle groepjes", [1, 5.5, 10].flatMap((c) => linspace(-0.01, 0.01, 20).map((u) => c * (1 + u))), "13 stappen", "var(--accent)"],
      ["verspreid", linspace(1, 10, 60), "27 stappen", "var(--hot)"],
    ];
    const stroken = () => {
      const X = (l) => 150 + l * 28,
        T = (x, y, t, kl, an, w = 400) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:14px;font-weight:${w};fill:${kl}">${t}</text>`;
      return '<svg viewBox="0 0 560 112" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="3 eigenwaarden: 3 stappen, 3 smalle groepjes: 13 stappen, 60 verspreide eigenwaarden: 27 stappen">'
        + rijen.map(([naam, lam, st, kl], i) => {
          const y = 18 + i * 38;
          return T(4, y + 5, naam, "var(--ink)", "start") + lam.map((l) => `<circle cx="${X(l).toFixed(1)}" cy="${y}" r="${i === 2 ? 2.6 : 5}" style="fill:${kl}"/>`).join("") + T(556, y + 5, st, kl, "end", 700);
        }).join("") + "</svg>";
    };
    /* voorbeeld van les 3, schaal 41 per eenheid, x* = (10, 1): K1 is een rechte, K2 het hele vlak */
    const besteFig = () => {
      const X = (x) => 50 + 41 * x, Y = (y) => 120 - 41 * (y - 1), a = 20 / 11, R = 41 * Math.sqrt((a - 10) ** 2 + 10 * (a - 1) ** 2),
        T = (x, y, t, kl, an = "start") => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        stip = (x, y, kl) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6" style="fill:${kl};stroke:var(--surface);stroke-width:1.5"/>`,
        el = (r, dik) => `<ellipse cx="${X(10)}" cy="${Y(1)}" rx="${r.toFixed(1)}" ry="${(r / Math.sqrt(10)).toFixed(1)}" style="fill:none;stroke:${dik ? "var(--accent)" : "var(--muted)"};stroke-width:${dik ? 2 : 0.9};opacity:${dik ? 1 : 0.6}"/>`;
      return `<svg viewBox="0 0 560 240" style="width:100%;max-width:640px;display:block;margin:0 auto" role="img" aria-label="x(1) ligt waar de rechte K1 de laagste hoogtelijn raakt; in het hele vlak K2 is het minimum x* het beste punt"><defs><clipPath id="h11kk"><rect x="1" y="1" width="558" height="238" rx="10"/></clipPath></defs><rect x="1" y="1" width="558" height="238" rx="10" style="fill:var(--ok);fill-opacity:.07;stroke:var(--line)"/><g clip-path="url(#h11kk)">${[85, 175, 265].map((r) => el(r)).join("")}${el(R, true)}<line x1="${X(-1)}" y1="${Y(-1)}" x2="${X(3.7)}" y2="${Y(3.7)}" style="stroke:var(--warm);stroke-width:2.8"/></g>`
        + stip(0, 0, "var(--ink)") + stip(a, a, "var(--accent)") + stip(10, 1, "var(--ok)")
        + T(X(0) + 12, Y(0) + 16, "start", "var(--ink)") + T(146, 42, "K₁: een rechte", "var(--warm)", "end") + T(X(a) + 14, Y(a) + 5, "x⁽¹⁾, het beste punt op K₁", "var(--accent)")
        + T(X(10), 104, "x⁽²⁾ = x*", "var(--ok)", "middle") + T(30, 227, "K₂: het hele vlak", "var(--ok)") + "</svg>";
    };
    /* hoogte boven het minimum voor start, x(1) en x(2): 55, 36.8 en 0 */
    const hoogtes = () => {
      const X = (h, t = -1) => 330 + t * 34 * Math.sqrt(h), Y = (h) => 168 - 2.5 * h,
        T = (x, y, t, kl, an = "start") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        dal = linspace(-7.8, 5, 65).map((u) => `${(330 + 34 * u).toFixed(1)},${Y(u * u).toFixed(1)}`).join(" "),
        punt = (h, kl) => `<line x1="${X(h)}" x2="${X(h)}" y1="${Y(h)}" y2="168" style="stroke:${kl};stroke-width:2;stroke-dasharray:5 4"/><circle cx="${X(h)}" cy="${Y(h)}" r="6" style="fill:${kl}"/>`;
      return `<svg viewBox="0 0 540 196" style="width:100%;max-width:560px;display:block;margin:0 auto" role="img" aria-label="hoogte boven het minimum: start 55, x(1) 36.8, x(2) 0"><line x1="40" x2="520" y1="168" y2="168" style="stroke:var(--line);stroke-width:1.4"/><polyline points="${dal}" style="fill:none;stroke:var(--muted);stroke-width:2"/>${punt(55, "var(--warm)")}${punt(36.8, "var(--accent)")}${punt(0, "var(--ok)")}`
        + T(X(55) + 14, Y(55) + 2, "start", "var(--warm)") + T(X(55) - 8, 120, "55", "var(--warm)", "end") + T(X(36.8) + 14, Y(36.8) + 2, "x⁽¹⁾", "var(--accent)") + T(X(36.8) + 8, 130, "36.8", "var(--accent)") + T(330, 190, "x⁽²⁾ = x*, hoogte 0", "var(--ok)", "middle") + "</svg>";
    };
    /* Voorbeeld 11.2: aantal eigenwaarden (van 1000) per interval van breedte 0.1, gedeeld door de mediaan, van 0.4 tot 1.8 */
    const hist = (n, kl, titel, onder) => {
      const X = (v) => 24 + (v - 0.4) * 180, Y = (c) => 150 - c * 0.26;
      let t = `<div><div style="text-align:center;font-size:13.5px;font-weight:600;color:${kl}">${titel}</div><svg viewBox="0 0 300 172" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="${titel}: ${onder}">`;
      n.forEach((c, i) => (t += `<rect x="${(X(0.4 + i / 10) + 1).toFixed(1)}" y="${Y(c).toFixed(1)}" width="16" height="${(c * 0.26).toFixed(1)}" style="fill:${kl}"/>`));
      t += `<line x1="20" x2="282" y1="150" y2="150" style="stroke:var(--muted)"/>`;
      [0.5, 1, 1.5].forEach((v) => (t += `<text x="${X(v)}" y="166" text-anchor="middle" style="font-size:11.5px;fill:var(--muted)">${v}</text>`));
      return t + `</svg><div style="text-align:center;font-size:13.5px;color:var(--muted)">${onder}</div></div>`;
    };
    const lijn = (naam, kleur, pts, vloer) => ({ pts: pts.map((v, k) => [k, Math.max(10 ** v, vloer)]), color: kleur, width: 2, label: naam });
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>Hoeveel stappen je nodig hebt, hangt af van waar de <b>eigenwaarden</b> van \(A\) liggen. Drie stelsels van \(60\times60\), met hun eigenwaarden als punten:</p><figure class="fig-plot">${stroken()}</figure>
<p><b>Eén stap kan één eigenwaarde wegwerken</b>, en een smal groepje bijna in één keer. Hoe minder groepjes, hoe sneller.</p>
<p>Je ziet eerst waarom. Daarna breng je met een <b>preconditioner</b> de eigenwaarden zelf dichter bij elkaar.</p>
<h2>Elke stap geeft het beste punt</h2>
<p>Na \(k\) stappen heb je gezocht in de Krylov-ruimte \(\mathcal K_k(A,b)\) (Eigenschap 11.2). In het voorbeeld van de vorige les is \(\mathcal K_1\) een rechte, en \(\mathcal K_2\) het hele vlak:</p><figure class="fig-plot">${besteFig()}</figure>
<p>Op \(\mathcal K_1\) ligt het beste punt waar de rechte de laagste hoogtelijn raakt (blauw). In \(\mathcal K_2\) is dat het minimum zelf.</p>
<h3>Wat betekent "beste"?</h3>
<p>Het beste punt ligt het <b>laagst in het dal</b>. In het voorbeeld zak je in twee stappen van hoogte 55 naar 0:</p><figure class="fig-plot">${hoogtes()}</figure>
<p>Die hoogte volgt uit de <b>fout</b> \(e=x-x^*\), de afstand die je in elke richting nog moet afleggen:</p>
$$\text{hoogte}=f(x)-f(x^*)=\tfrac12\,e^TAe=\tfrac12\,(e_1^2+10\,e_2^2)$$
${P(tex`<p>Vul \(x=x^*+e\) in \(f(x)=\tfrac12x^TAx-b^Tx\) in en werk uit. Omdat \(A\) symmetrisch is, zijn de twee gemengde termen gelijk:</p>
$$\begin{aligned}f(x)&=\tfrac12(x^*+e)^TA(x^*+e)-b^T(x^*+e)\\&=\underbrace{\tfrac12x^{*T}Ax^*-b^Tx^*}_{f(x^*)}+e^T\underbrace{(Ax^*-b)}_{=\,0}+\tfrac12e^TAe\end{aligned}$$
<p>De middelste term is nul, want \(x^*\) is de oplossing van \(Ax=b\). Dus \(f(x)-f(x^*)=\tfrac12e^TAe\).</p>`, "Waar komt deze formule vandaan?")}
<p>Voor \(x^{(1)}\) is \(e=(1.82,\ 1.82)-(10,\ 1)=({-}8.18,\ 0.82)\), dus de hoogte is \(\tfrac12(66.9+6.7)=36.8\).</p>
<p>De \(10\) komt uit \(A\): het dal is steiler in de richting \(x_2\), dus een fout in \(x_2\) telt zwaarder. De gewone lengte van \(e\) houdt daar geen rekening mee. Daarom meet je de fout met de <b>\(A\)-norm</b>:</p>
$$\|e\|_A=\sqrt{e^TAe},\qquad\text{dus}\qquad\text{hoogte}=\tfrac12\,\|e\|_A^2$$
<p><b>Het beste punt is dus het punt met de kleinste fout in de \(A\)-norm.</b> Zo zegt de stelling het:</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$e^{(k)T}Ae^{(k)}=\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*) . \tag{11.14}$$
<p>Het punt \(x^{(k)}\) is dus het element van \(\mathcal K_k(A,b)\) waarvoor de fout, gemeten in de \(A\)-norm, minimaal is. Bijgevolg is</p>
$$\|e^{(k)}\|_A\le\|e^{(k-1)}\|_A , \tag{11.15}$$
<p>en is \(e^{(n)}=0\) voor een waarde \(n\le m\).</p>`,
        "monotoniciteit van de fout",
      ),
    );
    add(
      root,
      P(tex`<p>Uit (11.6) volgt \(x^{(k)}\in\mathcal K_k(A,b)\). Elke \(x\in\mathcal K_k(A,b)\) kan je dan schrijven als \(x=x^{(k)}+\Delta x\), met ook \(\Delta x\in\mathcal K_k(A,b)\). Dan is \(x-x^*=\Delta x+e^{(k)}\), zodat</p>
$$\begin{aligned}&\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*)\\&=\min_{\Delta x\in\mathcal K_k(A,b)}(\Delta x+e^{(k)})^TA(\Delta x+e^{(k)})\\&=\min_{\Delta x\in\mathcal K_k(A,b)}\Big(e^{(k)T}Ae^{(k)}+2e^{(k)T}A\Delta x+\Delta x^TA\Delta x\Big).\end{aligned} \tag{11.16}$$
<p>Nu is \(Ae^{(k)}=Ax^{(k)}-b=-r^{(k)}\). Uit (11.7) en (11.6) volgt dan dat \(Ae^{(k)}\) loodrecht staat op \(\langle r^{(0)},\dots,r^{(k-1)}\rangle=\mathcal K_k(A,b)\), en dus op \(\Delta x\). De tweede term in (11.16) is dus altijd nul. De derde term voldoet aan \(\Delta x^TA\Delta x\ge0\). Het minimum wordt dus bereikt voor \(\Delta x=0\), of \(x=x^{(k)}\).</p>
<p>De monotoniciteit (11.15) volgt uit \(\mathcal K_{k-1}(A,b)\subseteq\mathcal K_k(A,b)\). Een minimum over een grotere ruimte is nooit groter.</p>
<p>Stel ten slotte dat de fout na \(m-1\) iteraties nog niet nul is, dus \(r^{(m-1)}\ne0\). In de \(m\)-de iteratie is dan \(\mathcal K_m(A,b)=\langle r^{(0)},\dots,r^{(m-1)}\rangle=\mathbb R^m\), want de \(m\) residu's zijn orthogonaal en niet nul. Het minimum over heel \(\mathbb R^m\) is nul, want \(x^*\) zelf ligt in \(\mathbb R^m\).</p>
<p>De cursus schrijft hier \(e^{(n)}=0\) voor een waarde \(n\ge m\). Het argument toont dat het al gebeurt voor een \(n\le m\). Na hoogstens \(m\) stappen is de fout nul.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>In exacte rekenkunde ben je dus klaar na hoogstens \(m\) stappen. Vaak gaat het veel sneller, zoals de eerste figuur toont.</p>
<p>De toegevoegde gradiënten zijn een <b>Krylov-methode</b>, net zoals het algoritme van Arnoldi uit §9.1.3. Arnoldi zoekt eigenvectoren, hier zoek je de oplossing van een stelsel.</p>
<h2>De fout is een veelterm</h2>
<p>Bekijk de fout in het voorbeeld, met eigenwaarden \(1\) en \(10\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">fout</th><th>langs \(\lambda=1\)</th><th>langs \(\lambda=10\)</th></tr></thead><tbody>
<tr><td style="text-align:left">\(e^{(0)}\)</td><td>\(-10\)</td><td>\(-1\)</td></tr>
<tr><td style="text-align:left">\(e^{(1)}\)</td><td>\(\tfrac9{11}\cdot(-10)\)</td><td>\(-\tfrac9{11}\cdot(-1)\)</td></tr>
<tr><td style="text-align:left">\(e^{(2)}\)</td><td>\(0\)</td><td>\(0\)</td></tr></tbody></table></div>
<p>De factoren \(\tfrac9{11}\) en \(-\tfrac9{11}\) zijn de waarden van één veelterm \(p\) in \(\lambda=1\) en \(\lambda=10\):</p><figure class="fig-plot">${ui.plot({
        x: [0, 11], y: [-2.2, 1.2], xticks: [0, 1, 5, 10], yticks: [-2, -1, 0, 1], xlabel: "λ", ylabel: "p(λ)", height: 260, aria: "veeltermen van graad 1 en 2 met p(0) = 1, en hun waarden in de eigenwaarden 1 en 10",
        series: [
          { pts: [[0, 1], [11, -1]], color: "var(--warm)", width: 2.2, label: "stap 1: 1 − 2λ/11" },
          { pts: linspace(0, 11, 111).map((l) => [l, (1 - l) * (1 - l / 10)]), color: "var(--accent)", width: 2.2, label: "stap 2: (1 − λ)(1 − λ/10)" },
          { pts: [[1, 9 / 11], [10, -9 / 11]], color: "var(--warm)", marker: true, r: 5, noLine: true },
          { pts: [[1, 0], [10, 0]], color: "var(--accent)", marker: true, r: 5, noLine: true },
          { pts: [[0, 1]], color: "var(--ink)", marker: true, r: 5, noLine: true },
        ],
      })}</figure>
<ul><li>Elke veelterm vertrekt in \(p(0)=1\).</li>
<li>In stap \(k\) mag je een veelterm van graad \(k\) kiezen. De methode vindt vanzelf de beste.</li>
<li>Met graad 2 kan je nul worden in <b>beide</b> eigenwaarden. Dan is de fout nul.</li></ul></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.4",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\big\|p(A)e^{(0)}\big\|_A^2 , \tag{11.17}$$
<p>met \(N_k\) de verzameling van alle veeltermen \(p\) van graad kleiner dan of gelijk aan \(k\) waarvoor \(p(0)=1\).</p>`,
        "relatie met veeltermbenadering",
      ),
    );
    add(
      root,
      P(tex`<p>Omdat \(x^{(0)}=0\), is \(e^{(0)}=-x^*\) en dus \(b=Ax^*=-Ae^{(0)}\). Voor elke \(x\in\mathcal K_k(A,b)\) bestaan er dan getallen \(c_1,\dots,c_k\) zodat</p>
$$\begin{aligned}x&=c_1b+c_2Ab+\dots+c_kA^{k-1}b\\&=-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)} .\end{aligned}$$
<p>Daaruit volgt</p>
$$\begin{aligned}x-x^*&=e^{(0)}-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)}\\&=\big(I-c_1A-c_2A^2-\dots-c_kA^k\big)e^{(0)}:=\hat p(A)e^{(0)}\end{aligned}$$
<p>voor een veelterm \(\hat p\in N_k\). Het gestelde volgt dan uit (11.14).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Schrijf nu \(A=X\Lambda X^{-1}\) zoals in (9.3), met de eigenwaarden op de diagonaal van \(\Lambda\). Dan is \(p(A)=Xp(\Lambda)X^{-1}\), en zie je elke eigenwaarde apart:</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}e^{(0)}\right\|_A^2 . \tag{11.18}$$
<p><b>De fout is klein als \(p\) klein is in alle eigenwaarden.</b> Dat verklaart de eerste figuur:</p>
<ul><li><b>\(k\) verschillende eigenwaarden:</b> leg in elk daarvan een nulpunt. Je bent klaar na \(k\) stappen, ook als \(m\) veel groter is.</li>
<li><b>Enkele clusters:</b> leg één nulpunt per cluster. Dan is \(p\) in de hele cluster klein, en gaat het snel.</li></ul>
<h2>Voorbeeld 11.1</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het stelsel (11.3) met \(m=1000\), start \(x^{(0)}=0\), en voor \(i,j\in\{1,\dots,m\}\)</p>$$b_i=1,\qquad A_{ij}=\begin{cases}\dfrac{m-|i-j|}{4},&i\ne j,\\[0.4em] m+2i,&i=j,\end{cases} \tag{11.19}$$
<h4>1. Vergelijk met steilste afdaling</h4>
<p>Vervang in Algoritme 12 lijn 10 door \(p^{(k)}=r^{(k)}\), dan krijg je steilste afdaling. Dit is het relatieve residu (Figuur 11.2 van de cursus):</p><figure class="fig-plot">${ui.plot({
        x: [0, 700], y: [1e-15, 3], ylog: true, xlabel: "stap k", ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂", height: 230, aria: "relatief residu over 700 stappen",
        series: [lijn("toegevoegde gradiënten", "var(--accent)", VB111.rnCG, 1e-15), lijn("steilste afdaling", "var(--hot)", VB111.rnSD, 1e-15)],
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">methode</th><th>stappen</th><th>relatief residu</th></tr></thead><tbody>
<tr><td style="text-align:left">steilste afdaling</td><td>700</td><td>ongeveer \(10^{-6}\)</td></tr>
<tr><td style="text-align:left">toegevoegde gradiënten</td><td>22</td><td>onder \(10^{-8}\)</td></tr></tbody></table></div>
<h4>2. Vergelijk residu en fout</h4>
<p>Voor de toegevoegde gradiënten, de eerste 20 stappen:</p><figure class="fig-plot">${ui.plot({
        x: [0, 20], y: [1e-8, 3], ylog: true, xlabel: "stap k", height: 230, aria: "het residu stijgt soms, de A-norm van de fout daalt altijd",
        series: [lijn("residu ‖r⁽ᵏ⁾‖₂ / ‖b‖₂", "var(--muted)", VB111.rnCG.slice(0, 21), 1e-15), lijn("fout ‖e⁽ᵏ⁾‖_A / ‖e⁽⁰⁾‖_A", "var(--accent)", VB111.enCG.slice(0, 21), 1e-15)],
      })}</figure>
<p>De fout daalt in elke stap, zoals (11.15) zegt. Het residu stijgt soms even. Toch stop je op het residu, want voor de fout moet je \(x^*\) al kennen.</p>
<p><b>Besluit.</b> De toegevoegde gradiënten zijn veel sneller. Het enige verschil is het stukje vorige richting.</p></div><div class="prose"><h2>Voorconditionering</h2>
<p>Liggen de eigenwaarden ongunstig, los dan een <b>ander stelsel met dezelfde oplossing</b> op. Kies een inverteerbare matrix \(D\in\mathbb R^{m\times m}\):</p>
$$\underbrace{\big(D^{-1}AD^{-T}\big)}_{\text{nieuwe matrix}}y=D^{-1}b,\qquad x=D^{-T}y$$
<ul><li><b>Zelfde oplossing.</b> Vul \(D^{-T}y=x\) in, dan staat er \(D^{-1}Ax=D^{-1}b\).</li>
<li><b>Algoritme 12 blijft werken.</b> De nieuwe matrix is ook symmetrisch positief definiet, want met \(z=D^{-T}y\ne0\) is \(y^TD^{-1}AD^{-T}y=z^TAz\gt0\).</li>
<li><b>Andere eigenwaarden.</b> Zijn die beter geclusterd, dan gaat het sneller.</li></ul>
<p>De matrix \(D\) heet een <b>preconditioner</b>. Producten met \(D^{-1}\) en \(D^{-T}\) moeten goedkoop zijn, anders verlies je de winst weer.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een kleine matrix. Kies \(D\) diagonaal met \(D_{ii}=\sqrt{A_{ii}}\).</p>
$$A=\begin{bmatrix}4&1\\1&1\end{bmatrix},\qquad D=\begin{bmatrix}2&0\\0&1\end{bmatrix}$$
<h4>1. Pas de preconditioner toe</h4>
<p>Deel rij \(i\) en kolom \(i\) door \(D_{ii}\). De diagonaal wordt 1:</p>
$$D^{-1}AD^{-T}=\begin{bmatrix}1&\tfrac12\\ \tfrac12&1\end{bmatrix}$$
<h4>2. Vergelijk de eigenwaarden</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">matrix</th><th>kleinste</th><th>grootste</th><th>verhouding</th></tr></thead><tbody>
<tr><td style="text-align:left">\(A\)</td><td>0.70</td><td>4.30</td><td>6.2</td></tr>
<tr><td style="text-align:left">\(D^{-1}AD^{-T}\)</td><td>0.5</td><td>1.5</td><td>3</td></tr></tbody></table></div>
<p><b>Besluit.</b> De eigenwaarden liggen dichter bij elkaar, rond \(1\).</p></div><div class="prose"><h2>Voorbeeld 11.2</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> De matrix (11.19), met dezelfde keuze \(D_{ii}=\sqrt{A_{ii}}\). Haar diagonaalelementen zijn relatief groot en lopen van \(1002\) tot \(3000\).</p>
<h4>1. De eigenwaarden</h4>
<p>Zo zijn de 1000 eigenwaarden verdeeld. De mediaan staat telkens op 1:</p><figure class="fig-plot"><div class="split">${hist([63,87,87,88,87,88,88,87,88,88,88,52,1,1], "var(--accent)", "zonder preconditioner", "176 van de 1000 binnen 10% van 1")}${hist([0,0,0,0,87,413,483,5,2,1,1,0,1,0], "var(--ok)", "met preconditioner", "896 van de 1000 binnen 10% van 1")}</div></figure>
<p>Bijna alles zit nu in één cluster. Enkele grote eigenwaarden vallen buiten de figuur, 7 links en 7 rechts.</p>
<h4>2. Het effect</h4>
<p>Dit is het residu in de eerste 50 stappen (Figuur 11.3 van de cursus):</p><figure class="fig-plot">${ui.plot({
        x: [0, 50], y: [1e-15, 3], ylog: true, xlabel: "stap k", ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂", height: 240, aria: "relatief residu met en zonder preconditioner",
        series: [
          lijn("met preconditioner", "var(--ok)", VB111.rnPCG, 1e-15),
          lijn("toegevoegde gradiënten", "var(--accent)", VB111.rnCG, 1e-15),
          lijn("steilste afdaling", "var(--hot)", VB111.rnSD.slice(0, 51), 1e-15),
        ],
      })}</figure>
<p><b>Besluit.</b> Met de preconditioner haal je \(10^{-8}\) na 15 stappen in plaats van 22. Elke stap kost amper meer, want \(D\) is diagonaal.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een symmetrisch positief definiete matrix van \\(10^6\\times10^6\\) heeft maar 5 verschillende eigenwaarden. Na hoeveel iteraties geven de toegevoegde gradiënten in exacte rekenkunde de oplossing?",
      opts: ["\\(10^6\\)", "\\(5\\)", "\\(1\\)", "\\(25\\)"],
      correct: 1,
      why: "Neem de veelterm \\(p\\) van graad 5 met \\(p(0)=1\\) en nulpunten in de 5 eigenwaarden. Volgens (11.18) is de fout dan nul na 5 iteraties.",
    });
  },
});
