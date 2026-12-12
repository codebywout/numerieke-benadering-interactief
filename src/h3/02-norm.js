/* =====================================================================
   Hoofdstuk 3 · stap 2: Genormeerde ruimte en lengte (§3.2.1–3.2.3)
   ===================================================================== */
/* Drie paneeltjes: de afstand als lengte van het verschil, en wat er gebeurt bij verschuiven en verdubbelen. */
const normAfstandFig = () => {
  const T = (x, y, t, c, an = "middle", sz = 13, st = "") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ";font-size:" + sz + "px;font-weight:600;" + st + '">' + t + "</text>";
  const L = (a, b, c, w = 2, dash = "") => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:" + w + (dash ? ";stroke-dasharray:" + dash : "") + '"/>';
  // vector van a naar b, met pijlpunt
  const pijl = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)) + "," + (b[1] - 9 * Math.sin(h + d)); return L(a, b, c) + '<polygon points="' + b.join(",") + " " + q(0.42) + " " + q(-0.42) + '" style="fill:' + c + '"/>'; };
  const stip = (a, c) => '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="4" style="fill:' + c + '"/>';
  const O = [24, 130], u = [60, 50], v = [130, 100];
  const paneel = (titel, onder, aria, g) => '<div style="flex:1 1 180px;min-width:0;max-width:260px;border:1px solid var(--line);border-radius:var(--radius);padding:8px;text-align:center"><div style="font-size:13px;font-weight:600">' + titel + '</div><svg viewBox="0 0 200 145" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:13px;color:var(--hot);font-weight:600">' + onder + "</div></div>";
  // 1: u, v en hun verschil
  const g1 = pijl(O, u, "var(--ink)") + pijl(O, v, "var(--accent)") + L(u, v, "var(--hot)", 3.5) + T(u[0] - 10, u[1], "u", "var(--ink)", "middle", 15, "font-style:italic") + T(v[0] + 11, v[1] + 4, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(108, 66, "u − v", "var(--hot)", "start");
  // 2: beide punten met dezelfde vector w verschoven
  const u2 = [u[0] + 55, u[1] - 25], v2 = [v[0] + 55, v[1] - 25];
  const g2 = L(u, v, "var(--hot)", 3.5) + L(u2, v2, "var(--hot)", 3.5) + pijl(u, u2, "var(--muted)") + pijl(v, v2, "var(--muted)") + stip(u, "var(--ink)") + stip(v, "var(--accent)") + stip(u2, "var(--ink)") + stip(v2, "var(--accent)")
    + T(u[0] - 11, u[1] + 4, "u", "var(--ink)", "middle", 15, "font-style:italic") + T(v[0] - 4, v[1] + 18, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(u2[0], u2[1] - 9, "u + w", "var(--ink)") + T(v2[0] - 9, v2[1] + 19, "v + w", "var(--accent)");
  // 3: beide vectoren dubbel zo lang (kleinere u en v, zodat 2u en 2v passen)
  const a = [46, 98], b = [80, 120], a2 = [2 * a[0] - O[0], 2 * a[1] - O[1]], b2 = [2 * b[0] - O[0], 2 * b[1] - O[1]];
  const g3 = pijl(O, a2, "var(--ink)") + pijl(O, b2, "var(--accent)") + L(a, b, "var(--hot)", 3.5) + L(a2, b2, "var(--hot)", 3.5) + stip(a, "var(--ink)") + stip(b, "var(--accent)")
    + T(a[0] - 11, a[1], "u", "var(--ink)", "middle", 15, "font-style:italic") + T(b[0] + 2, b[1] + 17, "v", "var(--accent)", "middle", 15, "font-style:italic") + T(a2[0] - 16, a2[1] + 2, "2u", "var(--ink)") + T(b2[0] + 14, b2[1] + 4, "2v", "var(--accent)");
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:10px 0 14px">'
    + paneel("Lengte van het verschil", "ρ(u, v) = ‖u − v‖", "De afstand tussen u en v is de lengte van het verschil u min v", g1)
    + paneel("Verschuiven", "even lang", "u en v allebei over w verschoven: de afstand blijft gelijk", g2)
    + paneel("Verdubbelen", "dubbel zo lang", "u en v allebei met twee vermenigvuldigd: de afstand verdubbelt", g3) + "</div>";
};

/* Kleine figuur bij elk van de tien eisen van een vectorruimte (zelfde volgorde als de lijst). */
const vectorEisFig = (() => {
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:12px;font-weight:600">' + t + "</text>";
  // pijl van a naar b
  const A = (a, b, c = "var(--ink)", dash = "") => {
    const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 7 * Math.cos(h + d)).toFixed(1) + "," + (b[1] - 7 * Math.sin(h + d)).toFixed(1);
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="stroke:' + c + ";stroke-width:2" + (dash ? ";stroke-dasharray:" + dash : "") + '"/><polygon points="' + b.join(",") + " " + q(0.45) + " " + q(-0.45) + '" style="fill:' + c + '"/>';
  };
  const dot = (a) => '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3.5" style="fill:var(--ink)"/>';
  const U = "var(--accent)", V = "var(--warm)", W = "var(--muted)", R = "var(--hot)";
  const figs = [
    // 1: de som is weer een vector
    ["u plus v is weer een vector", A([12, 60], [70, 52], U) + A([70, 52], [112, 14], V) + A([12, 60], [112, 14], R) + T(46, 69, "u", U) + T(100, 45, "v", V) + T(50, 30, "u + v", R)],
    // 2: haakjes maken niet uit
    ["drie vectoren na elkaar, in elke volgorde van haakjes hetzelfde eindpunt", A([10, 60], [55, 56], U) + A([55, 56], [95, 34], V) + A([95, 34], [112, 8], W) + A([10, 60], [95, 34], U, "3 3") + A([55, 56], [112, 8], V, "3 3") + A([10, 60], [112, 8], R) + T(32, 70, "u", U) + T(82, 55, "v", V) + T(116, 27, "w", W)],
    // 3: de nulvector
    ["de nulvector verandert v niet", dot([20, 52]) + A([20, 52], [105, 20], V) + T(16, 68, "0", "var(--ink)") + T(58, 26, "0 + v = v", V)],
    // 4: het tegengestelde
    ["v gevolgd door min v komt weer in de oorsprong", A([18, 48], [102, 14], V) + A([108, 26], [24, 60], U) + dot([18, 48]) + T(52, 22, "v", V) + T(78, 55, "−v", U)],
    // 5: volgorde maakt niet uit
    ["een parallellogram: u plus v en v plus u geven dezelfde vector", A([12, 60], [78, 60], U) + A([78, 60], [112, 14], V) + A([12, 60], [46, 14], V) + A([46, 14], [112, 14], U) + A([12, 60], [112, 14], R) + T(46, 72, "u", U) + T(103, 46, "v", V) + T(20, 33, "v", V) + T(78, 10, "u", U)],
    // 6: een veelvoud is weer een vector
    ["f keer v ligt op dezelfde rechte als v", A([10, 62], [58, 42], V) + A([22, 68], [118, 28], R) + T(28, 44, "v", V) + T(92, 56, "f v", R)],
    // 7: na elkaar schalen
    ["eerst met g en dan met f vermenigvuldigen is vermenigvuldigen met f g", A([10, 14], [36, 14], V) + A([10, 38], [62, 38], U) + A([10, 62], [114, 62], R) + T(48, 18, "v", V) + T(80, 42, "g v", U) + T(62, 56, "f (g v) = (fg) v", R)],
    // 8: keer een
    ["een keer v is v", A([20, 52], [105, 20], V) + T(52, 26, "1 v = v", V)],
    // 9: schalen van een som
    ["de driehoek van u en v wordt in zijn geheel uitvergroot", A([8, 66], [42, 66], U) + A([42, 66], [58, 42], V) + A([8, 66], [58, 42], R) + A([62, 66], [130, 66], U) + A([130, 66], [162, 18], V) + A([62, 66], [162, 18], R) + T(25, 62, "u", U) + T(58, 60, "v", V) + T(96, 62, "f u", U) + T(160, 48, "f v", V) + T(84, 34, "f (u + v)", R), 170],
    // 10: som van twee factoren
    ["f v en g v na elkaar geven samen f plus g keer v", A([10, 34], [78, 34], U) + A([78, 34], [116, 34], V) + A([10, 54], [116, 54], R) + T(44, 27, "f v", U) + T(97, 27, "g v", V) + T(63, 70, "(f + g) v", R)],
  ];
  return (i) => {
    const [aria, g, w = 130] = figs[i];
    return '<svg viewBox="0 0 ' + w + ' 76" style="flex:none;width:' + w + 'px;max-width:100%;margin-left:auto" role="img" aria-label="' + aria + '">' + g + "</svg>";
  };
})();

/* (3.20): links de driehoek met zijden x, y en x − y, rechts de lengtes naast elkaar gelegd. */
const omgekeerdeDriehoekFig = () => {
  const T = (x, y, t, c, an = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ';font-size:14px;font-weight:600">' + t + "</text>";
  const L = (x1, y1, x2, y2, c, w = 2.4) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ";stroke-width:" + w + '"/>';
  const pijl = (a, b, c) => { const h = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => (b[0] - 9 * Math.cos(h + d)) + "," + (b[1] - 9 * Math.sin(h + d)); return L(a[0], a[1], b[0], b[1], c) + '<polygon points="' + b.join(",") + " " + q(0.42) + " " + q(-0.42) + '" style="fill:' + c + '"/>'; };
  const O = [20, 120], x = [160, 40], y = [110, 118];
  const lx = Math.hypot(x[0] - O[0], x[1] - O[1]), ly = Math.hypot(y[0] - O[0], y[1] - O[1]), ld = Math.hypot(x[0] - y[0], x[1] - y[1]);
  let g = pijl(O, x, "var(--accent)") + pijl(O, y, "var(--warm)") + pijl(y, x, "var(--hot)") + T(78, 68, "x", "var(--accent)") + T(68, 137, "y", "var(--warm)") + T(150, 90, "x − y", "var(--hot)", "start");
  // de lengtes als balkjes vanaf dezelfde lijn
  const X0 = 230, balk = (y0, van, len, c) => L(X0 + van, y0, X0 + van + len, y0, c, 7);
  g += T(X0, 30, "‖x‖", "var(--accent)", "start") + balk(40, 0, lx, "var(--accent)") + T(X0, 68, "‖y‖", "var(--warm)", "start") + balk(78, 0, ly, "var(--warm)");
  g += balk(78, ly, lx - ly, "var(--muted)") + T(X0 + (ly + lx) / 2, 68, "verschil", "var(--muted)");
  g += T(X0, 108, "‖x − y‖", "var(--hot)", "start") + balk(118, ly, ld, "var(--hot)");
  [ly, lx].forEach((v) => { g += '<line x1="' + (X0 + v) + '" y1="32" x2="' + (X0 + v) + '" y2="126" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3"/>'; });
  return '<div style="max-width:440px;margin:8px auto 14px"><svg viewBox="0 0 440 145" width="100%" style="display:block" role="img" aria-label="Een driehoek met zijden x, y en x min y. Het verschil tussen de lengtes van x en y is korter dan de lengte van x min y">' + g + '</svg><div style="text-align:center;font-size:13px;color:var(--muted)">Het verschil in lengte is nooit groter dan de derde zijde.</div></div>';
};

lessons.push({
  id: 'h3-norm', title: 'Norm en genormeerde ruimten',
  lead: 'Wat is een norm? Een lengte in een vectorruimte, vastgelegd door vier eisen. Elke norm geeft een afstand, maar niet elke afstand komt van een norm.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een afstand kan je op elke verzameling definiëren, ook als je met de elementen niet kan rekenen. Een <b>norm</b> vraagt meer: je moet de elementen kunnen optellen en met een getal kunnen vermenigvuldigen. Je werkt dus in een vectorruimte.</p>
<p>Een norm \(\|\mathbf v\|\) is de <b>lengte</b> van één vector. Daaruit volgt meteen een afstand. De afstand tussen \(\mathbf u\) en \(\mathbf v\) is de lengte van hun verschil, zoals in het vlak:</p>
$$\rho(\mathbf u,\mathbf v)=\|\mathbf u-\mathbf v\|.$$
<p>Omgekeerd komt niet elke afstand van een norm. Een afstand die dat wel doet, heeft altijd deze twee eigenschappen:</p>
<ul><li><b>Verschuiven verandert niets:</b> \(\rho(\mathbf u+\mathbf w,\mathbf v+\mathbf w)=\rho(\mathbf u,\mathbf v)\).</li>
<li><b>Verdubbelen verdubbelt de afstand:</b> \(\rho(2\mathbf u,2\mathbf v)=2\,\rho(\mathbf u,\mathbf v)\).</li></ul>
${normAfstandFig()}
<p>Ontbreekt een van de twee, dan zit er geen norm achter de afstand. Neem de triviale afstand uit de vorige les. Die meet niet hoe ver twee punten uit elkaar liggen. Ze zegt alleen of ze verschillen: \(\rho(x,y)=0\) als \(x=y\), en \(\rho(x,y)=1\) als \(x\ne y\). Voor de getallen 1 en 3 is de gewone afstand \(|3-1|=2\), maar de triviale afstand is 1, want de getallen zijn verschillend. Verdubbel je ze, dan krijg je 2 en 6. Die zijn nog altijd verschillend, dus de triviale afstand blijft 1. Bij een afstand uit een norm zou ze verdubbeld zijn tot 2. De triviale afstand komt dus niet van een norm.</p>
<h2>Vectorruimten</h2>
<p>In de rest van het hoofdstuk is de ruimte \(V\) een vectorruimte, ook lineaire ruimte genoemd. We herhalen de definitie over een veld \(F\). In deze cursus is altijd \(F=\mathbb C\) of \(F=\mathbb R\).</p></div>`);
    add(root, B('definitie', ' 3.2.3: vectorruimte', tex`<p>Een <b>vectorruimte</b> \(V\) over het veld \(F\) is een verzameling elementen (vectoren) met een optelling en een scalaire vermenigvuldiging met elementen uit \(F\), die voldoen aan</p>
<ol><li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(\mathbf u+\mathbf v\in V\) voor alle \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(0)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(\mathbf u+(\mathbf v+\mathbf w)=(\mathbf u+\mathbf v)+\mathbf w\) voor alle \(\mathbf u,\mathbf v,\mathbf w\in V\);</span>${vectorEisFig(1)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>er is een \(\mathbf 0\in V\) met \(\mathbf 0+\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\);</span>${vectorEisFig(2)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>voor elke \(\mathbf v\in V\) is er een \(-\mathbf v\in V\) met \(\mathbf v+(-\mathbf v)=\mathbf 0\);</span>${vectorEisFig(3)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(\mathbf u+\mathbf v=\mathbf v+\mathbf u\) voor alle \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(4)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(f\mathbf v\in V\) voor alle \(f\in F\) en \(\mathbf v\in V\);</span>${vectorEisFig(5)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(f(g\mathbf v)=(fg)\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\);</span>${vectorEisFig(6)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(1\mathbf v=\mathbf v\) voor alle \(\mathbf v\in V\), met \(1\) het eenheidselement van \(F\);</span>${vectorEisFig(7)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\(f(\mathbf u+\mathbf v)=f\mathbf u+f\mathbf v\) voor alle \(f\in F\) en \(\mathbf u,\mathbf v\in V\);</span>${vectorEisFig(8)}</div></li>
<li><div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px"><span>\((f+g)\mathbf v=f\mathbf v+g\mathbf v\) voor alle \(f,g\in F\) en \(\mathbf v\in V\).</span>${vectorEisFig(9)}</div></li></ol>`));
    add(root, tex`<div class="prose"><p>In hoofdstuk 2 zag je al twee vectorruimten, \(\mathbb C^m\) over \(\mathbb C\) en \(\mathbb R^m\) over \(\mathbb R\). Ook \(C[a,b]\) is een vectorruimte. De som van twee continue functies is continu, en een veelvoud van een continue functie ook. De nulvector is de nulfunctie. Vanaf nu noteren we elementen van een vectorruimte als vectoren, zoals \(\mathbf x\). Wat \(\mathbf x\) concreet is, hangt af van de ruimte. In \(\mathbb R^n\) is het een klassieke vector, in een functieruimte een functie.</p>
<h2>Het begrip norm</h2></div>`);
    add(root, B('definitie', ' 3.2.4: norm en genormeerde ruimte', tex`<p>Een <b>norm</b> over de vectorruimte \(V\) is een functionaal van \(V\) naar \(\mathbb R\) waarvan de beelden \(\|\mathbf x\|\) voldoen aan</p>
$$\begin{aligned}&1.\ \ \|\mathbf x\|\ge0,\\&2.\ \ \|\mathbf x\|=0\ \text{als en slechts als}\ \mathbf x=\mathbf 0,\\&3.\ \ \|a\mathbf x\|=|a|\,\|\mathbf x\|,\\&4.\ \ \|\mathbf x+\mathbf y\|\le\|\mathbf x\|+\|\mathbf y\|.\end{aligned} \tag{3.19}$$
<p>Een vectorruimte met een norm heet een <b>genormeerde ruimte</b>.</p>`));
    add(root, tex`<div class="prose"><p>De eerste twee eisen zeggen dat de norm positief definiet is. De derde heet de <b>homogeniteit</b>, de vierde de <b>driehoeksongelijkheid</b>. Uit de driehoeksongelijkheid volgt</p>
$$\bigl|\|\mathbf x\|-\|\mathbf y\|\bigr|\le\|\mathbf x-\mathbf y\|. \tag{3.20}$$
<p>Ga dat zo na. Schrijf \(\mathbf x=(\mathbf x-\mathbf y)+\mathbf y\). De driehoeksongelijkheid geeft \(\|\mathbf x\|\le\|\mathbf x-\mathbf y\|+\|\mathbf y\|\), dus \(\|\mathbf x\|-\|\mathbf y\|\le\|\mathbf x-\mathbf y\|\). Wissel de rollen van \(\mathbf x\) en \(\mathbf y\) om. Dan krijg je \(\|\mathbf y\|-\|\mathbf x\|\le\|\mathbf y-\mathbf x\|=\|\mathbf x-\mathbf y\|\), want \(\|-\mathbf z\|=|-1|\,\|\mathbf z\|=\|\mathbf z\|\). Samen is dat (3.20).</p>
${omgekeerdeDriehoekFig()}

<h2>Verband met metrische ruimten</h2>
<p>De klassieke norm in het vlak geeft ook een afstand tussen punten. Dat geldt voor elke norm. Omgekeerd komt niet elke afstand van een norm.</p></div>`);
    add(root, B('stelling', ' 3.2.1', tex`<p>Als een vectorruimte genormeerd is, dan is ze ook metrisch. De functie</p>
$$\rho(\mathbf x,\mathbf y)=\|\mathbf x-\mathbf y\| \tag{3.21}$$
<p>voldoet aan de definitie van afstand.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Elke eis van een afstand volgt uit de overeenkomstige eis van een norm, toegepast op een verschil.</p>
<p>De eerste drie eisen zijn eenvoudig. \(\|\mathbf x-\mathbf y\|\ge0\), en \(\|\mathbf x-\mathbf y\|=0\) precies als \(\mathbf x-\mathbf y=\mathbf 0\). Symmetrie volgt uit \(\|\mathbf y-\mathbf x\|=|-1|\,\|\mathbf x-\mathbf y\|\). De driehoeksongelijkheid die je moet bewijzen is</p>
$$\|\mathbf x-\mathbf y\|\le\|\mathbf x-\mathbf z\|+\|\mathbf y-\mathbf z\|. \tag{3.22}$$
<p>Pas de driehoeksongelijkheid van de norm, \(\|\boldsymbol\alpha+\boldsymbol\beta\|\le\|\boldsymbol\alpha\|+\|\boldsymbol\beta\|\), toe met \(\boldsymbol\alpha=\mathbf x-\mathbf z\) en \(\boldsymbol\beta=\mathbf z-\mathbf y\). Dan is \(\boldsymbol\alpha+\boldsymbol\beta=\mathbf x-\mathbf y\), en \(\|\mathbf z-\mathbf y\|=\|\mathbf y-\mathbf z\|\).</p>`));
    add(root, tex`<div class="prose"><p>In een willekeurige metrische ruimte kan je niet altijd een norm vinden die via (3.21) bij de afstand past. De ruimte moet minstens een vectorruimte zijn, een metrische vectorruimte dus. En de afstand moet nog twee extra eigenschappen hebben.</p></div>`);
    add(root, B('stelling', ' 3.2.2', tex`<p>Een metrische vectorruimte kan genormeerd worden met een norm die voldoet aan (3.21), als en slechts als de afstand voldoet aan</p>
<ol><li>\(\rho(\mathbf x,\mathbf y)=\rho(\mathbf x+\mathbf z,\mathbf y+\mathbf z)\) voor alle \(\mathbf x,\mathbf y,\mathbf z\in V\);</li>
<li>\(\rho(a\mathbf x,a\mathbf y)=a\,\rho(\mathbf x,\mathbf y)\) voor alle \(a\in\mathbb R^+\) en alle \(\mathbf x,\mathbf y\in V\).</li></ol>`));
    add(root, tex`<div class="prose"><p>Een afstand met de eerste eigenschap heet <b>translatie-invariant</b> of supermetrisch. Een afstand met de tweede heet <b>homogeen</b>. Figuur 3.3 van de cursus illustreert beide.</p></div>`);
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Als er een norm is, kan je die terugvinden als de afstand tot de nulvector.</p>
<p>De cursus laat de technische details weg. Het bewijs heeft twee stappen. Eerst toon je aan dat \(\|\mathbf x-\mathbf y\|\) altijd homogeen en supermetrisch is. Dat is direct, want \((\mathbf x+\mathbf z)-(\mathbf y+\mathbf z)=\mathbf x-\mathbf y\) en \(\|a\mathbf x-a\mathbf y\|=a\|\mathbf x-\mathbf y\|\) voor \(a\gt0\). Omgekeerd toon je aan dat \(\rho(\mathbf x,\mathbf 0)\) een norm is als \(\rho\) beide eigenschappen heeft.</p>`));
    add(root, tex`<div class="prose"><p>Uit deze stellingen, en uit het feit dat de verzameling een vectorruimte moet zijn, volgt dat deze afstanden niet van een norm komen.</p>
<ul><li>De chordale afstand.</li><li>De triviale afstand (3.6). Ze is niet homogeen, want \(\rho(2x,2y)=1\ne2\).</li><li>De Silverman-afstand (3.7). Verzamelingen vormen geen vectorruimte.</li>
<li>De afstand
$$\rho(x,y)=\frac{|x-y|}{1+|x-y|},\qquad x,y\in\mathbb R.$$
Ze is supermetrisch, want ze hangt enkel af van \(x-y\). Maar ze is niet homogeen, want ze blijft altijd onder 1.</li></ul>
<p>In een vectorruimte kan je veel normen en afstanden definiëren. Spreek je in een genormeerde ruimte over afstand, dan bedoel je altijd de afstand die via (3.21) bij de norm hoort. Die heet de <b>natuurlijke</b> of <b>geïnduceerde</b> afstand.</p>

<h2>Voorbeelden van genormeerde ruimten</h2>
<p><b>1. De \(n\)-koppels.</b> In de lineaire algebra toont men aan dat dit normen zijn op de reële of complexe \(n\)-koppels \(\mathbf x=(x_1,\dots,x_n)\).</p>
$$\begin{aligned}\|\mathbf x\|_\infty&=\max\{|x_1|,|x_2|,\dots,|x_n|\},\\\|\mathbf x\|_1&=|x_1|+|x_2|+\dots+|x_n|,\\\|\mathbf x\|_p&=\bigl(|x_1|^p+\dots+|x_n|^p\bigr)^{1/p},\ p\ge1.\end{aligned}$$
<p>Dat zijn de vergelijkingen (3.23), (3.24) en (3.25) van de cursus. De eerste heet de \(\infty\)-norm, de discrete maximumnorm of max-norm. De laatste heet de discrete \(p\)-norm. De 1-norm heet soms de Manhattan-norm.</p>
<p><b>2. De begrensde functies.</b> In \(B[a,b]\) is \(\sup_{x\in[a,b]}|f(x)|\) een norm. Het supremum bestaat, anders zou \(f\) niet begrensd zijn. De functionaal is dus gedefinieerd in elk punt \(f\) van \(B[a,b]\). De eerste drie eisen zijn eenvoudig na te gaan. De driehoeksongelijkheid bewijs je zo. Voor elke \(x\in[a,b]\) is</p>
$$|f(x)|\le\sup_{x\in[a,b]}|f(x)|\quad\text{en}\quad|g(x)|\le\sup_{x\in[a,b]}|g(x)|.$$
<p>Dus geldt</p>
$$\begin{aligned}|f(x)+g(x)|&\le|f(x)|+|g(x)|\\&\le\sup_{x\in[a,b]}|f(x)|+\sup_{x\in[a,b]}|g(x)|.\end{aligned}$$
<p>Het rechterlid is eindig. Omdat die bovengrens voor alle \(x\in[a,b]\) geldt, volgt</p>
$$\sup_{x\in[a,b]}|f(x)+g(x)|\le\sup_{x\in[a,b]}|f(x)|+\sup_{x\in[a,b]}|g(x)|.$$
<p><b>3. De continue maximumnorm.</b> In \(C[a,b]\) is</p>
$$\|f\|=\max_{x\in[a,b]}|f(x)| \tag{3.26}$$
<p>een norm, de continue maximumnorm of max-norm. Daarmee is ook bewezen dat (3.11) een afstand is in \(C[a,b]\). Dat hadden we in de vorige les nog niet bewezen.</p>
<p><b>4. De \(L^p\)-norm.</b> In \(C[a,b]\) is</p>
$$\|f\|_p=\Bigl(\int_a^bw(x)\,|f(x)|^p\,\mathrm dx\Bigr)^{1/p},\quad p\ge1,\ w(x)\gt0, \tag{3.27}$$
<p>een norm. De driehoeksongelijkheid is hier de <b>ongelijkheid van Minkowski</b>, die in de analyse bewezen wordt (bijvoorbeeld [NS82, p. 548]).</p>
$$\begin{aligned}\Bigl(\int_a^bw\,|f+g|^p\,\mathrm dx\Bigr)^{1/p}&\le\Bigl(\int_a^bw\,|f|^p\,\mathrm dx\Bigr)^{1/p}\\&\quad+\Bigl(\int_a^bw\,|g|^p\,\mathrm dx\Bigr)^{1/p}.\end{aligned}$$
<p>Voor \(p=2\) volgt in de les over unitaire ruimten een eenvoudig bewijs.</p>
<p><b>5. De ruimten \(L^p[a,b]\).</b> Voor \(1\le p\lt\infty\) is (3.27) met \(w(x)\equiv1\) een klassieke norm op \(L^p[a,b]\). Dat is de \(L^p\)-norm. Het geval \(p=2\) heet de kwadratische norm. Met een ander gewicht spreek je van een gewogen \(L^p\)-norm.</p>
<p><b>6. Begrensde rijen.</b> In \(l^\infty\), de rijen met \(\sup_i|x_i|\lt\infty\), is \(\sup_i|x_i|\) een norm.</p>
<p><b>7. Sommeerbare rijen.</b> In \(l^p\), de \(p\)-sommeerbare rijen, is</p>
$$\|x\|_p=\Bigl(\sum_{i=1}^\infty|x_i|^p\Bigr)^{1/p},\quad1\le p\lt\infty, \tag{3.28}$$
<p>een norm. Dat steunt op de discrete ongelijkheid van Minkowski.</p>
$$\Bigl(\sum_{i=1}^\infty|f_i+g_i|^p\Bigr)^{1/p}\le\Bigl(\sum_{i=1}^\infty|f_i|^p\Bigr)^{1/p}+\Bigl(\sum_{i=1}^\infty|g_i|^p\Bigr)^{1/p}.$$
<p><b>8. Eindigdimensionale deelruimten.</b> Ook alle eindigdimensionale deelruimten van deze ruimten zijn genormeerd. In de lineaire algebra toont men aan dat alle eindigdimensionale genormeerde ruimten in zekere zin gelijk zijn. Elke \(n\)-dimensionale vectorruimte over \(\mathbb R\) (\(\mathbb C\)) is isomorf met \(\mathbb R^n\) (\(\mathbb C^n\)). Ook de normen zijn er equivalent. Convergeert een rij volgens één norm, dan convergeert ze volgens elke andere norm. Dat heet de stelling van de <b>equivalentie van normen</b>.</p>
<p>In \(\mathbb R^2\) zie je dat concreet. Voor elke \(\mathbf x\) geldt</p>
$$\|\mathbf x\|_\infty\le\|\mathbf x\|_2\le\|\mathbf x\|_1\le2\|\mathbf x\|_\infty.$$
<p>Voor \((1,1)\) staat er \(1\le\sqrt2\le2\le2\). Voor \((1,0)\) zijn de drie normen gelijk. In \(\mathbb R^n\) wordt de laatste constante \(n\), want \(\|\mathbf x\|_1\le n\|\mathbf x\|_\infty\).</p>
<p>In oneindige dimensie geldt die equivalentie niet. Neem \(f_n(x)=x^n\) op \([0,1]\). Dan is \(\|f_n\|_\infty=1\) voor elke \(n\), maar</p>
$$\|f_n\|_2=\Bigl(\int_0^1x^{2n}\,\mathrm dx\Bigr)^{1/2}=\frac1{\sqrt{2n+1}}\to0.$$
<p>In de kwadratische norm gaat \(f_n\) naar de nulfunctie, in de maximumnorm niet. De demo laat dat zien.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, wanneer ligt \(x^n\) dicht bij nul?</h2>
<p>Verhoog \(n\). De piek van \(x^n\) bij \(x=1\) wordt smaller, maar niet lager. Vanaf welke \(n\) is de norm kleiner dan \(0.1\)? Is dat voor \(\|\cdot\|_1\), \(\|\cdot\|_2\) en \(\|\cdot\|_\infty\) dezelfde \(n\)? Het kaartje van een norm wordt groen zodra ze onder \(0.1\) zit, en de knop eronder springt naar de eerste \(n\) waarvoor dat zo is.</p></div>`);
    {
      const { box, c, out } = DEMO.fig(root);
      const xs = linspace(0, 1, 301), arcering = linspace(0.005, 0.995, 80), ns = Array.from({ length: 60 }, (_, k) => k + 1);
      /* per norm: kleur, naam, waarde in functie van n, formule en de eerste n onder 0.1 */
      const normen = [['var(--warm)', '‖·‖₁', n => 1 / (n + 1), 'oppervlakte onder |xⁿ|', 10],
        ['var(--accent)', '‖·‖₂', n => 1 / Math.sqrt(2 * n + 1), 'wortel van de oppervlakte onder x²ⁿ', 50],
        ['var(--hot)', '‖·‖∞', () => 1, 'hoogste waarde', null]];
      box.insertAdjacentHTML('beforeend', '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">' + normen.map(([col, lab, , uitleg]) =>
        `<div data-kaart style="flex:1 1 170px;min-width:0;border:2px solid var(--line);border-top:5px solid ${col};border-radius:var(--radius);padding:8px 10px;font-size:14px"><b style="color:${col}">${lab}</b><div style="color:var(--muted);font-size:12px">${uitleg}</div><div data-waarde style="font-size:20px;font-weight:700;font-variant-numeric:tabular-nums"></div><div style="height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin:4px 0"><div data-balk style="height:100%;background:${col}"></div></div><div data-status style="color:var(--muted);margin-bottom:6px"></div><button type="button" class="pbtn" style="padding:3px 9px"></button></div>`).join('') + '</div>');
      const kaarten = [...box.lastElementChild.children];
      const draw = n => {
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [0, 1.1], xlabel: 'x', ylabel: 'xⁿ', height: 240, aria: 'grafiek van x tot de n met de oppervlakte eronder',
          series: [...arcering.map(x => ({ pts: [[x, 0], [x, Math.pow(x, n)]], color: 'color-mix(in srgb, var(--accent) 30%, transparent)', width: 2.5 })),
            { pts: xs.map(x => [x, Math.pow(x, n)]), color: 'var(--accent)', width: 2.4, label: `n = ${n}` },
            { pts: [[1, 1]], noLine: true, marker: true, r: 6, color: 'var(--hot)', label: 'maximum = 1' }] })}</div><div>${ui.plot({ x: [1, 60], y: [0, 1.1], xticks: [1, 10, 20, 30, 40, 50, 60], xlabel: 'n', ylabel: 'norm', height: 240, aria: 'drie normen in functie van n',
          series: [{ pts: [[1, 0.1], [60, 0.1]], color: 'var(--muted)', dash: '4 3', width: 1.4, label: 'grens 0.1' }, { pts: [[n, 0], [n, 1.1]], color: 'var(--muted)', dash: '5 4', width: 1.2 },
            ...normen.map(([col, lab, f]) => ({ pts: ns.map(k => [k, f(k)]), color: col, width: 2.2, label: lab })),
            ...normen.map(([col, , f]) => ({ pts: [[n, f(n)]], noLine: true, marker: true, r: 5, color: col }))] })}</div></div>`;
        kaarten.forEach((k, i) => {
          const [col, , f, , eerste] = normen[i], v = f(n), ok = v < 0.1;
          k.style.borderColor = ok ? 'var(--ok)' : 'var(--line)';
          k.style.borderTopColor = col;
          k.querySelector('[data-waarde]').textContent = nl(v, 4);
          k.querySelector('[data-balk]').style.width = 100 * v + '%';
          k.querySelector('[data-status]').textContent = ok ? '✓ kleiner dan 0.1' : 'nog niet kleiner dan 0.1';
          const knop = k.querySelector('button');
          knop.textContent = eerste ? 'eerste n: ' + eerste : 'bij geen enkele n';
          knop.disabled = !eerste;
        });
      };
      const sl = ui.slider(c, { label: 'n', min: 1, max: 60, step: 1, value: 4, fmt: v => String(v) }, draw);
      kaarten.forEach((k, i) => k.querySelector('button').addEventListener('click', () => DEMO.setSlider(sl, normen[i][4])));
      draw(4);
    }
    add(root, tex`<div class="prose"><p>In de kwadratische norm gaat \(x^n\) naar nul, in de maximumnorm niet: die blijft \(1\). In \(C[0,1]\) volgt uit convergentie in de ene norm dus geen convergentie in de andere. In eindige dimensie kan dat niet, want daar zijn alle normen equivalent.</p></div>`);
    ui.quiz(root, { q: 'Waarom komt ρ(x, y) = |x − y| / (1 + |x − y|) niet van een norm?',
      opts: ['Ze is niet translatie-invariant', 'Ze is niet homogeen: ρ(2x, 2y) ≠ 2ρ(x, y)', 'Ze voldoet niet aan de driehoeksongelijkheid'], correct: 1,
      why: 'Ze hangt enkel af van x − y, dus translatie-invariant is ze wel. Maar ze blijft altijd onder 1, dus ρ(ax, ay) = aρ(x, y) kan niet voor grote a. Volgens Stelling 3.2.2 komt ze dan niet van een norm.' });
  },
});
