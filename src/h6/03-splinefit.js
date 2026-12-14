/* =====================================================================
   Hoofdstuk 6 · stap 3: Discrete benadering met splinefuncties (§6.2)
   ===================================================================== */
/* probleemstelling: meetpunten (x_r, f_r) en een functie y die er goed bij aansluit */
function h6ProbleemFiguur() {
  const xs = linspace(0.2, 4.8, 14),
    g = (x) => 1.1 + 0.55 * Math.sin(1.5 * x) + 0.08 * x,
    fs = xs.map((x, i) => g(x) + 0.14 * Math.sin(11 * i + 2));
  const X = (x) => 40 + x * 80,
    Y = (v) => 150 - v * 66;
  return h6Svg(
    130,
    "veertien meetpunten en een kromme y die er vlot tussen door loopt",
    h6Kromme(g, 0.2, 4.8, X, Y, "stroke:var(--accent);stroke-width:3") +
      xs.map((x, i) => h6Stip(X(x), Y(fs[i]), 4.5, "var(--hot)")).join("") +
      h6Tekst(X(xs[3]), Y(fs[3]) - 12, "(xᵣ, fᵣ)", "var(--hot)") +
      h6Tekst(X(4.8) + 10, Y(g(4.8)) + 4, "y(x)", "var(--accent)", "start"),
  );
}

/* bewegende figuur: het gewicht van één meetpunt groeit, en de kleinste-kwadratenspline komt ernaartoe */
function h6GewichtAnimatie() {
  const k = 3,
    T = clamped(0, 5, [1.25, 2.5, 3.75], k),
    xs = linspace(0.1, 4.9, 16),
    zwaar = 7;
  const fs = xs.map(
    (x, i) =>
      1.1 +
      0.4 * Math.sin(1.4 * x) +
      0.1 * Math.sin(9 * i + 1) +
      (i === zwaar ? 0.85 : 0),
  );
  const X = (x) => 40 + x * 80,
    Y = (v) => 160 - v * 62,
    xx = linspace(0, 5, 121);
  /* van gewicht 1 naar 30 en terug, met even stilstaan aan beide kanten */
  const t = [0, 0, 0.2, 0.4, 0.6, 0.8, 1, 1, 1, 0.8, 0.6, 0.4, 0.2, 0];
  const fits = t.map(
    (a) =>
      splineFit(
        xs,
        fs,
        xs.map((_, i) => (i === zwaar ? Math.pow(30, a) : 1)),
        T,
        k,
      ).y,
  );
  const anim = (attr, values) =>
    '<animate attributeName="' +
    attr +
    '" values="' +
    values.join(";") +
    '" dur="7s" repeatCount="indefinite"/>';
  const lijnen = fits.map((y) =>
    xx.map((x) => X(x).toFixed(1) + "," + Y(y(x)).toFixed(1)).join(" "),
  );
  const stil = xx
    .map((x) => X(x).toFixed(1) + "," + Y(fits[0](x)).toFixed(1))
    .join(" ");
  let h =
    h6Lijn(X(0), Y(0), X(5), Y(0), "stroke:var(--line);stroke-width:2") +
    [1.25, 2.5, 3.75]
      .map((u) =>
        h6Lijn(
          X(u),
          Y(0),
          X(u),
          20,
          "stroke:var(--line);stroke-width:1;stroke-dasharray:3 4",
        ),
      )
      .join("") +
    '<polyline points="' +
    stil +
    '" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>' +
    '<polyline points="' +
    stil +
    '" style="fill:none;stroke:var(--accent);stroke-width:3">' +
    anim("points", lijnen) +
    "</polyline>" +
    xs
      .map((x, i) =>
        i === zwaar ? "" : h6Stip(X(x), Y(fs[i]), 4, "var(--hot)"),
      )
      .join("") +
    '<circle cx="' +
    X(xs[zwaar]) +
    '" cy="' +
    Y(fs[zwaar]) +
    '" r="4" style="fill:var(--warm)">' +
    anim(
      "r",
      t.map((a) => 4 + 7 * a),
    ) +
    "</circle>" +
    h6Tekst(X(xs[zwaar]), Y(fs[zwaar]) - 16, "gewicht: 1 → 30", "var(--warm)");
  return h6Svg(
    172,
    "animatie: als het gewicht van een meetpunt groeit, wordt de kubische spline naar dat punt getrokken",
    h,
  );
}

/* het voorbeeld voor k = 1: drie hoedfuncties, elk met een eigen meetpunt binnen haar drager */
function h6DragerFiguur() {
  const X = (x) => 70 + (x + 1) * 85,
    Y = (v) => 110 - v * 70,
    KL = ["var(--warm)", "var(--accent)", "var(--ok)"];
  let h = h6Lijn(X(-1), Y(0), X(3), Y(0), "stroke:var(--line);stroke-width:2");
  ["N₋₁,₂", "N₀,₂", "N₁,₂"].forEach((naam, i) => {
    const m = i; /* top in t_m */
    h +=
      '<polyline points="' +
      X(m - 1) +
      "," +
      Y(0) +
      " " +
      X(m) +
      "," +
      Y(1) +
      " " +
      X(m + 1) +
      "," +
      Y(0) +
      '" style="fill:none;stroke:' +
      KL[i] +
      ';stroke-width:2.8"/>' +
      h6Tekst(X(m), Y(1) - 8, naam, KL[i]);
  });
  [
    [0.3, 0],
    [0.8, 1],
    [1.5, 2],
  ].forEach(([u, i]) => {
    h +=
      h6Stip(X(u), Y(0), 6, "var(--hot)") +
      h6Stip(X(u), Y(0), 3, KL[i]) +
      h6Tekst(X(u), Y(0) + 38, u, "var(--hot)");
  });
  ["t₋₁", "t₀", "t₁", "t₂", "t₃"].forEach((t, i) => {
    h += h6Tekst(X(i - 1), Y(0) + 19, t, "var(--muted)");
  });
  return h6Svg(
    155,
    "drie hoedfuncties met elk een eigen meetpunt binnen hun drager: 0,3 voor N min 1, 0,8 voor N 0 en 1,5 voor N 1",
    h,
  );
}

/* de normaalmatrix voor k = 1: enkel |i − j| ≤ k is niet nul */
function h6BandFiguur() {
  let h = "";
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 6; c++) {
      const vol = Math.abs(r - c) <= 1,
        x = 130 + c * 32,
        y = 6 + r * 32;
      h +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="29" height="29" rx="5" style="fill:' +
        (vol ? "var(--accent)" : "none") +
        ";fill-opacity:.7;stroke:" +
        (vol ? "var(--accent)" : "var(--line)") +
        ';stroke-width:1.2"/>' +
        (vol ? "" : h6Tekst(x + 14, y + 19, "0", "var(--muted)"));
    }
  return h6Svg(
    220,
    "de normaalmatrix voor k is 1 heeft enkel op de diagonaal en er vlak naast niet-nullen",
    h +
      h6Tekst(226, 214, "bij k = 1: drie diagonalen (2k + 1)", "var(--muted)"),
  );
}

/* bewegende figuur: elk meetpunt x_r telt N_i(x_r)·N_j(x_r) op bij de elementen g_ij van de normaalmatrix */
function h6NormaalAnimatie() {
  const k = 3, T = linspace(-3, 8, 12), nb = T.length - k - 1, xs = linspace(0.2, 4.8, 12), KL = ['var(--warm)', 'var(--accent)', 'var(--ok)', 'var(--hot)'];
  const X = x => 14 + x * 54, Y = v => 150 - v * 160, N = xs.map(x => Array.from({ length: nb }, (_, j) => Nrec(T, j, k + 1, x)));
  const actief = N.map(rij => rij.map(v => v > 1e-12));
  const anim = (attr, values) => '<animate attributeName="' + attr + '" values="' + values.join(';') + '" dur="9s" calcMode="discrete" repeatCount="indefinite"/>';
  let h = h6Tekst(150, 16, 'B-splines en het meetpunt xᵣ', 'var(--muted)') + h6Tekst(392, 16, 'matrix G', 'var(--muted)') + h6Lijn(X(0), Y(0), X(5), Y(0), 'stroke:var(--line);stroke-width:2');
  for (let j = 0; j < nb; j++) {
    const pts = linspace(0, 5 - 1e-9, 151).map(x => X(x).toFixed(1) + ',' + Y(Nrec(T, j, k + 1, x)).toFixed(1)).join(' ');
    h += '<polyline points="' + pts + '" style="fill:none;stroke:' + KL[j % 4] + ';stroke-width:1.5" stroke-opacity="0.25">' + anim('stroke-opacity', actief.map(a => (a[j] ? 1 : 0.25))) + '</polyline>';
  }
  xs.forEach(x => { h += h6Stip(X(x), Y(0), 3, 'var(--muted)'); });
  h += '<line x1="' + X(xs[0]) + '" y1="' + Y(0) + '" x2="' + X(xs[0]) + '" y2="30" style="stroke:var(--ink);stroke-width:1.5">' + anim('x1', xs.map(X)) + anim('x2', xs.map(X)) + '</line>';
  for (let i = 0; i < nb; i++) for (let j = 0; j < nb; j++) {
    const x = 312 + j * 20, y = 26 + i * 20;
    /* al geraakt: vaag blauw; nu geraakt door x_r: oranje */
    const geraakt = actief.map((_, r) => actief.slice(0, r + 1).some(a => a[i] && a[j]));
    h += '<rect x="' + x + '" y="' + y + '" width="18" height="18" rx="3" style="fill:none;stroke:var(--line)"/>'
      + '<rect x="' + x + '" y="' + y + '" width="18" height="18" rx="3" style="fill:var(--accent)" fill-opacity="0">' + anim('fill-opacity', geraakt.map(g => (g ? 0.45 : 0))) + '</rect>'
      + '<rect x="' + x + '" y="' + y + '" width="18" height="18" rx="3" style="fill:var(--warm)" fill-opacity="0">' + anim('fill-opacity', actief.map(a => (a[i] && a[j] ? 1 : 0))) + '</rect>';
  }
  return h6Svg(190, 'animatie: elk meetpunt raakt vier B-splines en dus een blok van vier op vier in de matrix G; zo ontstaat een bandmatrix',
    h);
}

lessons.push({
  id: "h6-splinefit",
  title: "Splines door meetpunten",
  lead: "Hoe benader je meetpunten met een spline? Met vaste knooppunten krijg je een klein normaalstelsel met bandstructuur, dat je stabiel oplost met Givens-rotaties. De moeilijke keuze is waar je de knooppunten legt.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Probleemstelling</h2>
<p>Gegeven zijn meetpunten \((x_r,f_r)\), \(r=1,2,\ldots,N\). Je zoekt een functie \(y(x)\) waarvan de grafiek goed aansluit bij die gegevens. Ligt de vorm van \(y\) niet vast door de toepassing, dan kies je meestal een veelterm of een spline. Voor moeilijke problemen heb je splines nodig. Dan moet je de volgende dingen bepalen.</p>
${h6ProbleemFiguur()}
<ul><li>De graad van de spline.</li>
<li>Het aantal en de ligging van de knooppunten.</li>
<li>De coëfficiënten in de gekozen voorstelling, bijvoorbeeld van de B-splines of van de afgeknotte machten.</li></ul>
<p>De graad is meestal geen probleem. In de praktijk werk je bijna altijd met kubische splines. Enkel als je ook hogere afgeleiden nodig hebt, neem je een hogere graad, bijvoorbeeld 5.</p>
<h2>Het kleinste-kwadratencriterium en het normaalstelsel</h2>
<p>Neem voor de eenvoud aan dat de knooppunten \(t_j\) gegeven zijn. Je zoekt dan \(s(x)\) zodat</p>
$$\sum_{r=1}^Nw_r\bigl(f_r-s(x_r)\bigr)^2 \tag{6.21}$$
<p>minimaal is. De gebruiker geeft de gewichten \(w_r\) op. Zo kan hij aangeven dat sommige meetpunten nauwkeuriger zijn dan andere.</p>
${h6GewichtAnimatie()}
<p>In de B-splinevoorstelling \(s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x)\) wordt dat het normaalstelsel \(Gc=b\). Het heeft dimensie \(n+k\), met</p>
$$\begin{aligned}&g_{i,j}=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)N_{j,k+1}(x_r)\quad\text{en}\\& b_i=\sum_{r=1}^Nw_rN_{i,k+1}(x_r)f_r.\end{aligned} \tag{6.22}$$
${h6NormaalAnimatie()}
<p>De vector \(c=(c_{-k},c_{-k+1},\ldots,c_{n-1})^T\) bevat de gezochte coëfficiënten. Het aantal meetpunten \(N\) maakt de sommen langer, maar het stelsel niet groter. Kubische splines met \(n=5\) geven bijvoorbeeld altijd een \(8\times8\)-stelsel, of je nu 30 of 3000 meetpunten hebt.</p>
<p>De matrix \(G\) is symmetrisch en positief, maar niet altijd definiet. Men toont aan dat \(G\) regulier is, en dus SPD, als een geordende deelverzameling van de meetpunten voldoet aan de voorwaarden van Schoenberg–Whitney.</p>
$$\exists\,\{u_{-k},u_{-k+1},\ldots,u_{n-1}\}\subset\{x_1,x_2,\ldots,x_N\},\quad u_j\lt u_{j+1} \tag{6.23}$$
<p>zodat</p>
$$t_j\lt u_j\lt t_{j+k+1},\qquad j=-k,-k+1,\ldots,n-1. \tag{6.24}$$
<p>In het basisgebied van elke B-spline moet dus minstens één meetpunt liggen. Bovendien moet je aan elke B-spline een eigen punt kunnen toewijzen, in stijgende volgorde. Waarom is dat nodig? Ligt er geen meetpunt in de drager van \(N_{j,k+1}\), dan is die B-spline nul in alle \(x_r\). De coëfficiënt \(c_j\) mag dan alles zijn zonder dat (6.21) verandert. Dan is \(G\) singulier.</p>
<p>Een voorbeeld. Neem \(k=1\), de knooppunten \(t_0=0\), \(t_1=1\), \(t_2=2\) met extra knooppunten \(t_{-1}\) en \(t_3\), en de meetpunten \(0.3\), \(0.8\), \(1.5\). De B-splines \(j=-1,0,1\) hebben dragers \((t_{-1},t_1)\), \((t_0,t_2)\) en \((t_1,t_3)\). Kies \(u_{-1}=0.3\), \(u_0=0.8\) en \(u_1=1.5\). Ze stijgen en liggen elk in hun drager. De voorwaarden zijn voldaan. Zonder het punt \(1.5\) zou \(N_{1,2}\) geen enkel meetpunt zien.</p>
${h6DragerFiguur()}
<p>De normaalmatrix heeft ook een bandstructuur. Twee B-splines \(N_{i,k+1}\) en \(N_{j,k+1}\) met \(|i-j|\gt k\) hebben dragers die niet overlappen. Hun product is dus overal nul, en elke term van \(g_{i,j}\) ook.</p>
${h6BandFiguur()}
$$g_{i,j}=0\quad\text{als}\quad|i-j|\gt k. \tag{6.25}$$
<p>Je lost het stelsel efficiënt op met de methode van Cholesky voor symmetrische bandmatrices.</p>
<h2>Een overgedetermineerd stelsel</h2>
<p>Je kan het normaalstelsel ook zo schrijven.</p>
$$A^TWAc=A^TWf\quad\text{met}\quad W=D^2=\operatorname{diag}(w_1,\ldots,w_N). \tag{6.26}$$
<p>Hier is \(A\) een rechthoekige \(N\times(n+k)\)-matrix met \(A_{r,i}=N_{i,k+1}(x_r)\), en \(f=(f_1,\ldots,f_N)^T\). Dit is het normaalstelsel van het overgedetermineerde stelsel \(DAc=Df\), of uitgeschreven</p>
$$\sqrt{w_r}\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x_r)=\sqrt{w_r}\,f_r,\qquad r=1,2,\ldots,N. \tag{6.27}$$
<p>In hoofdstuk 3 zag je al dat de oplossing van (6.26) gelijk is aan de kleinste-kwadratenoplossing van (6.27). Een numeriek stabiele manier om dit op te lossen, zonder de normaalmatrix op te bouwen, is de QR-factorisatie van \(DA\). Dat kan met Givens-rotaties of met Householder-transformaties. Ook hier kan je de structuur van de matrix uitbuiten. Uit de eigenschappen van B-splines volgt het volgende.</p>
<ol><li>Rij \(r\) van \(DA\) bevat maar \(k+1\) elementen verschillend van nul. Valt \(x_r\) samen met een knooppunt, dan zijn het er maar \(k\). Die elementen staan in opeenvolgende kolommen.</li>
<li>Zijn de \(x_r\) stijgend gerangschikt, dan ligt het eerste niet-nul element van rij \(r\) nooit links van het eerste niet-nul element van rij \(r-1\).</li></ol>
<h2>Voorbeeld 6.1</h2>
<p>Bekijk een probleem met 12 meetpunten. Men koos 7 knooppunten \(t_0,\ldots,t_6\), dus \(n=6\), en benadert met kubische splines. Er zijn dus \(n+k=9\) onbekenden \(c_{-3},\ldots,c_5\). De cursus toont in een figuur waar de \(x_r\) en de \(t_j\) liggen. De structuur van \(DA\) ziet er dan zo uit.</p>
$$\begin{bmatrix}\bullet&\bullet&\bullet&&&&&&\\\bullet&\bullet&\bullet&\bullet&&&&&\\&\bullet&\bullet&\bullet&&&&&\\&\bullet&\bullet&\bullet&\bullet&&&&\\&\bullet&\bullet&\bullet&\bullet&&&&\\&&\bullet&\bullet&\bullet&\bullet&&&\\&&\bullet&\bullet&\bullet&\bullet&&&\\&&&\bullet&\bullet&\bullet&&&\\&&&&\bullet&\bullet&\bullet&\bullet&\\&&&&\bullet&\bullet&\bullet&\bullet&\\&&&&&\bullet&\bullet&\bullet&\bullet\\&&&&&\bullet&\bullet&\bullet&\bullet\end{bmatrix}$$
<p>De kolommen horen bij \(c_{-3},\ldots,c_5\). Ga na dat dit klopt. Ligt \(x_r\) strikt binnen \((t_j,t_{j+1})\), dan zijn \(N_{j-3,4},\ldots,N_{j,4}\) er niet nul. Dat geeft vier opeenvolgende bolletjes. Valt \(x_r\) op een knooppunt \(t_j\), dan is ook \(N_{j,4}\) er nul. Zijn drager begint immers pas in \(t_j\). Dan zijn er maar drie bolletjes, in de kolommen van \(c_{j-3},\ldots,c_{j-1}\). Lees je de figuur zo, dan ligt \(x_1\) op \(t_0\), \(x_3\) op \(t_1\) en \(x_8\) op \(t_3\). Verder ligt \(x_2\) in \((t_0,t_1)\), liggen \(x_4\) en \(x_5\) in \((t_1,t_2)\) en \(x_6\) en \(x_7\) in \((t_2,t_3)\). Binnen \((t_3,t_4)\) ligt geen enkel punt. Tot slot liggen \(x_9\) en \(x_{10}\) in \((t_4,t_5)\) en \(x_{11}\) en \(x_{12}\) in \((t_5,t_6)\). Je ziet ook eigenschap 2. Het eerste bolletje schuift van rij tot rij nooit naar links.</p>
<p>Die structuur maakt Givens-rotaties bijzonder aantrekkelijk. Met Givens elimineer je de elementen onder de hoofddiagonaal van \(DA\) één voor één. Een rotatie combineert twee rijen waarvan de bolletjes in bijna dezelfde kolommen staan. Buiten de band ontstaan dus geen nieuwe elementen. Zo buit je de spaarsheid volledig uit. Na de QR-factorisatie heb je een \(N\times(n+k)\)-matrix</p>
$$R=\begin{bmatrix}\bar R\\0\end{bmatrix},$$
<p>met \(\bar R\) een \((n+k)\times(n+k)\)-bovendriehoeksmatrix met bovenbandbreedte \(k+1\). Op elke rij staan hoogstens \(k+1\) elementen verschillend van nul. Uit het stelsel</p>
$$Rc=Q^TDf, \tag{6.28}$$
<p>met een driehoeksmatrix, vind je dan makkelijk de kleinste-kwadratenoplossing \(c\). Je gebruikt enkel de eerste \(n+k\) vergelijkingen, en lost ze op met achterwaartse substitutie.</p>
<h2>Opmerkingen</h2>
<ul><li>Je moet zelf het aantal knooppunten en hun ligging kiezen. Dat is niet altijd eenvoudig. Leg je te weinig knooppunten in een deelgebied, dan sluit de benadering daar onvoldoende aan bij de meetgegevens. Leg je er te veel, dan volgt de benadering te veel de fouten op de gegevens. Figuur 6.1 van de cursus toont hoe belangrijk de ligging is. Daar wordt een dertigtal meetpunten benaderd met een kubische spline met 4 inwendige knooppunten (\(n=5\)). De randknooppunten zijn telkens viervoudig, dus \(t_{-3}=t_{-2}=t_{-1}=t_0\) en \(t_n=t_{n+1}=t_{n+2}=t_{n+3}\). In de bovenste figuur liggen de inwendige knooppunten equidistant, in de onderste niet. De demo onderaan deze les laat je dat zelf proberen.</li>
<li>Dat je de knooppunten zelf kiest, kan ook een voordeel zijn. Laat je \(l\) knooppunten samenvallen in een punt, dan heeft \(s\) daar een discontinuïteit in de afgeleide van orde \(k+1-l\). Dat is handig als de te benaderen functie zo een discontinuïteit heeft.</li>
<li>Normaal heb je veel minder knooppunten nodig dan er meetpunten zijn. Dat is interessant voor de rekentijd en voor gegevensreductie.</li>
<li>Sommige kleinste-kwadratenprogramma's proberen ook de ligging van de knooppunten automatisch te bepalen. Je neemt dan een vast aantal knooppunten. In (6.21) zijn dan naast de coëfficiënten ook de inwendige knooppunten \(t_j\) onbekenden. Zulke programma's vragen veel rekentijd, en succes is niet gegarandeerd. Het probleem is nu immers niet-lineair. De te minimaliseren functie heeft veel lokale extrema en zadelpunten. Je hebt dus goede startwaarden nodig voor \(t_1,t_2,\ldots,t_{n-1}\). Bovendien zijn er beperkingen, want er moet altijd \(t_0\le t_1\le t_2\le\cdots\le t_n\) gelden. Meer daarover vind je in [Die95, Ch. 4].</li></ul></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Demo, knooppunten tellen en plaatsen</h2>
<p>Dertig meetpunten met ruis komen van een functie met een steile overgang bij \(x=0.35\). Je fit er een kubische spline door met \(m\) inwendige knooppunten (grijze lijnen). Links staan ze op gelijke afstand, rechts dichter bij de overgang. Schuif aan \(m\) en vergelijk. De grafiek eronder toont voor elke \(m\) de grootste afwijking van de echte functie (gestreept). Onder \(0.07\) is goed genoeg.</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const fn = (x) => Math.tanh(10 * (x - 0.35)) + 0.6 * x,
        N = 30,
        k = 3;
      const xs = linspace(0, 1, N).map((x, i) =>
          i === 0 || i === N - 1 ? x : x + 0.012 * Math.sin(7 * i),
        ),
        fdat = noisyData(fn, xs, 0.06, 11);
      const xx = linspace(0, 1, 301),
        KL = { equi: "var(--warm)", dicht: "var(--accent)" },
        NAAM = { equi: "equidistant", dicht: "verdicht" };
      const knots = (m, plaats) => {
        if (plaats === "equi") return linspace(0, 1, m + 2).slice(1, -1);
        const G = 400,
          dens = linspace(0, 1, G).map(
            (x) => 1 + 10 * Math.exp(-(((x - 0.35) / 0.09) ** 2)),
          ),
          cum = [0];
        for (let i = 1; i < G; i++)
          cum.push(cum[i - 1] + (dens[i] + dens[i - 1]) / 2);
        const tot = cum[G - 1],
          res = [];
        for (let q = 1; q <= m; q++) {
          const tgt = (tot * q) / (m + 1);
          let i = 1;
          while (cum[i] < tgt) i++;
          res.push(
            (i - 1 + (tgt - cum[i - 1]) / (cum[i] - cum[i - 1])) / (G - 1),
          );
        }
        return res;
      };
      /* Schoenberg–Whitney: elke B-spline krijgt, in volgorde, een eigen meetpunt binnen zijn drager */
      const sw = (T) => {
        const nc = T.length - k - 1;
        let r = -1;
        for (let j = 0; j < nc; j++) {
          let q = r + 1;
          while (q < N && !(T[j] < xs[q] && xs[q] < T[j + k + 1])) q++;
          if (q >= N) return false;
          r = q;
        }
        return true;
      };
      const fit = (m, plaats) => {
        const inner = knots(m, plaats),
          T = clamped(0, 1, inner, k);
        if (!sw(T)) return { inner, y: null, err: Infinity };
        const { y } = splineFit(
          xs,
          fdat,
          xs.map(() => 1),
          T,
          k,
        );
        return {
          inner,
          y,
          err: Math.max(...xx.map((x) => Math.abs(y(x) - fn(x)))),
        };
      };
      const MAX = 13,
        alle = {};
      ["equi", "dicht"].forEach((p) => {
        alle[p] = Array.from({ length: MAX + 1 }, (_, m) => fit(m, p));
      });
      const draw = (m) => {
        const paneel = (p) => {
          const F = alle[p][m],
            cl = (v) => Math.max(-1.3, Math.min(1.9, v));
          const uitleg = F.y
            ? "grootste afwijking " + nl(F.err, 3)
            : "Schoenberg–Whitney faalt";
          return (
            `<div><p class="caption"><b>${NAAM[p]}</b>: ${uitleg}</p>` +
            ui.plot({
              x: [0, 1],
              y: [-1.3, 1.9],
              xlabel: "x",
              width: 330,
              height: 230,
              aria: "kleinste-kwadratenspline, knooppunten " + NAAM[p],
              series: [
                ...F.inner.map((t) => ({
                  pts: [
                    [t, -1.3],
                    [t, 1.9],
                  ],
                  color: "var(--line)",
                  dash: "3 3",
                })),
                {
                  pts: xs.map((x, i) => [x, fdat[i]]),
                  color: "var(--muted)",
                  marker: true,
                  r: 2.6,
                  noLine: true,
                },
                {
                  pts: xx.map((x) => [x, fn(x)]),
                  color: "var(--ink)",
                  dash: "4 3",
                },
                ...(F.y
                  ? [
                      {
                        pts: xx.map((x) => [x, cl(F.y(x))]),
                        color: KL[p],
                        width: 2.5,
                      },
                    ]
                  : []),
              ],
            }) +
            "</div>"
          );
        };
        out.innerHTML =
          '<div class="split">' +
          paneel("equi") +
          paneel("dicht") +
          "</div>" +
          ui.plot({
            x: [0, MAX],
            y: [0.04, 1],
            ylog: true,
            xlabel: "aantal knooppunten m",
            ylabel: "grootste afwijking",
            height: 220,
            aria: "grootste afwijking per aantal knooppunten",
            series: [
              {
                pts: [
                  [0, 0.07],
                  [MAX, 0.07],
                ],
                color: "var(--muted)",
                dash: "4 3",
                label: "grens 0.07",
              },
              {
                pts: [
                  [m, 0.04],
                  [m, 1],
                ],
                color: "var(--muted)",
                dash: "2 4",
              },
              ...["equi", "dicht"].map((p) => ({
                pts: alle[p].map((F, i) => [i, Math.min(F.err, 1)]),
                color: KL[p],
                marker: true,
                r: 3,
                label: NAAM[p],
              })),
            ],
          });
      };
      ui.slider(
        c,
        { label: "knooppunten m", min: 0, max: MAX, step: 1, value: 4 },
        draw,
      );
      draw(4);
    }
    add(
      root,
      tex`<div class="prose"><p>Verdicht lukt het al met \(4\) knooppunten, equidistant pas met \(8\). Zet knooppunten dus waar de functie snel verandert. Te veel knooppunten schaden ook. De spline volgt dan de ruis, en sommige B-splines zien bijna geen meetpunten meer.</p></div>`,
    );
    ui.quiz(root, {
      q: "Hoeveel niet-nul diagonalen heeft de normaalmatrix G voor een kubische KK-spline?",
      opts: ["3", "4", "7"],
      correct: 2,
      why: "g_{i,j} = 0 als |i − j| > k = 3, dus de hoofddiagonaal en 3 diagonalen aan elke kant: 7.",
    });
  },
});
