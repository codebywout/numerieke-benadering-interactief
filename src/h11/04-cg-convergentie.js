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
      ["3 waarden, elk 20 keer", [1, 5.5, 10], "3 stappen", "var(--ok)"],
      ["3 smalle groepjes van 20", [1, 5.5, 10].flatMap((c) => linspace(-0.01, 0.01, 20).map((u) => c * (1 + u))), "13 stappen", "var(--accent)"],
      ["60 waarden, gelijk verspreid", linspace(1, 10, 60), "27 stappen", "var(--hot)"],
    ];
    const stroken = () => {
      const X = (l) => 14 + l * 26, B0 = 330, bs = 3.3,
        T = (x, y, t, kl, an = "start", fs = 13, w = 400) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:${fs}px;font-weight:${w};fill:${kl}">${t}</text>`;
      let t = '<svg viewBox="0 0 560 226" style="width:100%;max-width:640px;display:block;margin:0 auto" role="img" aria-label="ligging van de eigenwaarden van drie matrices, met het aantal stappen: 3, 13 en 27, tegenover hoogstens 60">';
      t += T(14, 14, "Waar liggen de eigenwaarden?", "var(--ink)", "start", 13.5, 700) + T(B0, 14, "Hoeveel stappen?", "var(--ink)", "start", 13.5, 700);
      rijen.forEach(([naam, lam, st, kl], i) => {
        const y = 66 + i * 54, n = parseInt(st, 10);
        t += T(14, y - 18, naam, kl, "start", 13, 600) + `<line x1="${X(0)}" x2="${X(10.8)}" y1="${y}" y2="${y}" style="stroke:var(--line);stroke-width:1.4"/>`;
        t += lam.map((l) => `<circle cx="${X(l).toFixed(1)}" cy="${y}" r="${i === 0 ? 4.5 : i === 1 ? 2.2 : 2.6}" style="fill:${kl}"/>`).join("");
        if (i === 1) t += [1, 5.5, 10].map((l) => `<ellipse cx="${X(l)}" cy="${y}" rx="11" ry="8" style="fill:none;stroke:${kl};stroke-width:1.4"/>`).join("");
        t += `<rect x="${B0}" y="${y - 8}" width="${(n * bs).toFixed(1)}" height="16" rx="3" style="fill:${kl}"/>` + T(B0 + n * bs + 8, y + 5, n, kl, "start", 15, 700);
      });
      [0, 1, 5.5, 10].forEach((l) => (t += T(X(l), 198, l, "var(--muted)", "middle", 12)));
      t += T(X(5.5), 218, "eigenwaarde λ", "var(--muted)", "middle", 12.5);
      return t + `<line x1="${B0 + 60 * bs}" x2="${B0 + 60 * bs}" y1="44" y2="184" style="stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 4"/>` + T(556, 198, "hoogstens 60", "var(--muted)", "end", 12) + "</svg>";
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
<p>Bij een stelsel van \(60\times60\) ben je na hoogstens 60 stappen klaar. Meestal gaat het veel sneller. Hoeveel sneller, dat hangt af van <b>waar de 60 eigenwaarden van \(A\) liggen</b>. Hieronder stop je zodra het residu \(10^8\) keer kleiner is dan bij de start:</p><figure class="fig-plot">${stroken()}</figure>
<ul><li><b>Een stap kan één eigenwaarde wegwerken</b>, ook als die 20 keer voorkomt. Bij 3 waarden ben je dus klaar na 3 stappen.</li>
<li><b>Een smal groepje telt bijna als één waarde.</b> Omdat de waarden niet helemaal gelijk zijn, heb je hier wel 13 stappen nodig in plaats van 3.</li>
<li><b>Liggen ze verspreid</b>, dan kan je ze niet samen wegwerken en duurt het langer.</li></ul>
<p>Deze les toont eerst waarom dat zo is. Daarna breng je met een <b>preconditioner</b> verspreide eigenwaarden zelf dichter bij elkaar.</p>
<h2>Elke stap geeft het beste punt</h2>
<p>Na \(k\) stappen heb je gezocht in de Krylov-ruimte \(\mathcal K_k(A,b)\) (Eigenschap 11.2). In het voorbeeld van de vorige les is \(\mathcal K_1\) een rechte, en \(\mathcal K_2\) het hele vlak:</p><figure class="fig-plot">${contourSVG({
        f: (x, y) => 0.5 * ((x - 10) ** 2 + 10 * (y - 1) ** 2), x: [-1, 11.6], yc: 0.9, W: 560, H: 204, grid: 150, levels: [1.51, 6.01, 14.01, 24.66, 36.83, 55.01],
        paths: [{ pts: [[-1, -1], [2.9, 2.9]], color: "var(--warm)", width: 2, marker: false }],
        points: [{ at: [0, 0], color: "var(--ink)" }, { at: [20 / 11, 20 / 11], color: "var(--accent)", r: 5 }, { at: [10, 1], color: "var(--ok)", r: 5 }],
        xl: "x₁", yl: "x₂", aria: "op de rechte K1 is x(1) het punt met de kleinste f",
      })}${legende(["var(--warm)", "K₁"], ["var(--accent)", "x⁽¹⁾, het beste punt op K₁"], ["var(--ok)", "x⁽²⁾ = x*"])}</figure>
<p>"Beste" betekent: de kleinste fout \(e^{(k)}=x^{(k)}-x^*\) in de <b>\(A\)-norm</b></p>$$\|x\|_A=\sqrt{x^TAx}.$$
<p>Die meet hoe hoog je nog boven het minimum zit, want \(f(x)-f(x^*)=\tfrac12\|x-x^*\|_A^2\). In het voorbeeld is \(\|e^{(k)}\|_A^2\) achtereenvolgens \(110\), \(73.6\) en \(0\).</p></div>`,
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
