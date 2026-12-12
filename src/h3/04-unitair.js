/* =====================================================================
   Hoofdstuk 3 · stap 4: Unitaire ruimte en orthogonaliteit (§3.3)
   ===================================================================== */
/* Het parallellogram op x en y: de diagonalen zijn x + y en x − y. */
const ideeParallellogramFig = () => {
  const O = [50, 140], X = [230, 140], Y = [110, 40], S = [290, 40];
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const T = (x, y, t, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:15px;font-weight:700">' + t + "</text>";
  const zijde = "stroke:var(--accent);stroke-width:3.5;stroke-linecap:round";
  return '<svg viewBox="0 0 340 170" width="100%" style="display:block;max-width:380px;margin:10px auto 16px" role="img" aria-label="parallellogram met zijden x en y en diagonalen x + y en x − y">'
    + L(Y, S, "stroke:var(--accent);stroke-width:1.6;stroke-dasharray:5 4") + L(X, S, "stroke:var(--accent);stroke-width:1.6;stroke-dasharray:5 4")
    + L(O, S, "stroke:var(--ok);stroke-width:2.8") + L(Y, X, "stroke:var(--hot);stroke-width:2.8")
    + L(O, X, zijde) + L(O, Y, zijde)
    + [O, X, Y, S].map((q) => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4.5" style="fill:var(--ink)"/>').join("")
    + T(140, 160, "x", "var(--accent)") + T(66, 86, "y", "var(--accent)") + T(304, 28, "x + y", "var(--ok)") + T(166, 68, "x − y", "var(--hot)")
    + "</svg>";
};

/* Een kleine figuur bij elk van de vier eisen voor een scalair product (getekend voor reële vectoren). */
const scalairEisFig = (reeel = false) => {
  const L = (x1, y1, x2, y2, c, b = 3, st = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ";stroke-width:" + b + ";" + st + '"/>';
  // pijl van (x1, y1) naar (x2, y2)
  const pijl = (x1, y1, x2, y2, c) => {
    const h = Math.atan2(y2 - y1, x2 - x1), punt = (d) => (x2 - 9 * Math.cos(h + d)).toFixed(1) + " " + (y2 - 9 * Math.sin(h + d)).toFixed(1);
    return L(x1, y1, x2, y2, c, 2.6) + '<path d="M' + x2 + " " + y2 + "L" + punt(0.45) + "L" + punt(-0.45) + 'Z" style="fill:' + c + '"/>';
  };
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  const hulp = "stroke-dasharray:4 3;opacity:.8";
  const as = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "var(--muted)", 1.3);
  const paneel = (titel, aria, g) => '<div style="flex:1 1 150px;max-width:200px;text-align:center"><svg viewBox="0 0 170 130" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:13px;line-height:1.45">' + titel + "</div></div>";
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px 26px;margin:12px 0 4px">'
    + paneel("<b>Eis 1.</b> Maak y twee keer zo lang, dan wordt ook zijn schaduw op x twee keer zo lang.", "de projectie van 2y is dubbel zo lang als die van y",
      as(15, 105, 160, 105) + L(60, 105, 60, 65, "var(--muted)", 1.3, hulp) + L(100, 105, 100, 25, "var(--muted)", 1.3, hulp)
      + L(20, 105, 100, 105, "var(--ok)", 4, "opacity:.55") + L(20, 105, 60, 105, "var(--ok)", 6)
      + pijl(20, 105, 100, 25, "var(--hot)") + pijl(20, 105, 60, 65, "var(--accent)")
      + T(48, 68, "y", "var(--accent)") + T(90, 20, "2y", "var(--hot)") + T(154, 122, "x"))
    + paneel("<b>Eis 2.</b> De schaduw van x + y op z is de blauwe plus de oranje schaduw.", "de projecties van x en y op z tellen op",
      as(15, 105, 160, 105) + L(70, 105, 70, 65, "var(--muted)", 1.3, hulp) + L(130, 105, 130, 30, "var(--muted)", 1.3, hulp)
      + L(20, 105, 70, 105, "var(--accent)", 6) + L(70, 105, 130, 105, "var(--warm)", 6)
      + pijl(20, 105, 70, 65, "var(--accent)") + pijl(70, 65, 130, 30, "var(--warm)") + pijl(20, 105, 130, 30, "var(--ok)")
      + T(34, 82, "x", "var(--accent)") + T(108, 60, "y", "var(--warm)") + T(66, 45, "x + y", "var(--ok)") + T(154, 122, "z"))
    + (reeel ? paneel("<b>Eis 3.</b> x en y zijn even lang. De rode schaduw (y op x) is even lang als de blauwe (x op y).", "x en y even lang: de projectie van y op x is even lang als die van x op y",
      as(15, 105, 160, 105) + L(109, 34, 109, 105, "var(--muted)", 1.3, hulp) + L(135, 105, 89.6, 50.8, "var(--muted)", 1.3, hulp)
      + L(25, 105, 109, 105, "var(--hot)", 6) + L(25, 105, 89.6, 50.8, "var(--accent)", 6)
      + pijl(25, 105, 135, 105, "var(--accent)") + pijl(25, 105, 109.3, 34.3, "var(--hot)")
      + T(140, 122, "x", "var(--accent)") + T(116, 28, "y", "var(--hot)") + T(85, 18, "(x, y) = (y, x)"))
    : paneel('<b>Eis 3.</b> Wissel je x en y om, dan spiegelt het getal in de reële as.', "voor x = 1 en y = 2 + i zijn (x,y) = 2 + i en (y,x) = 2 − i elkaars spiegelbeeld in de reële as",
      as(10, 65, 160, 65) + as(40, 8, 40, 122) + T(152, 80, "Re") + T(56, 16, "Im")
      + L(105, 30, 105, 100, "var(--muted)", 1.3, hulp) + pijl(40, 65, 105, 30, "var(--accent)") + pijl(40, 65, 105, 100, "var(--hot)")
      + T(112, 22, "(x, y) = 2 + i", "var(--accent)") + T(112, 119, "(y, x) = 2 − i", "var(--hot)")))
    + paneel("<b>Eis 4.</b> (x, x) is de oppervlakte van het vierkant op x, dus positief.", "het vierkant op x heeft een positieve oppervlakte",
      '<path d="M55 118L115 88L85 28L25 58Z" style="fill:var(--ok);fill-opacity:.18;stroke:var(--ok);stroke-width:1.6"/>'
      + pijl(55, 118, 115, 88, "var(--accent)") + T(94, 114, "x", "var(--accent)") + T(70, 78, "(x, x)", "var(--ok)"))
    + "</div>";
};

/* sin x · cos x op [0, 2π]: evenveel oppervlakte boven als onder de as, dus loodrecht. */
const productOppervlakFig = () => {
  const X = (x) => 34 + (320 * x) / (2 * Math.PI), Y = (y) => 100 - 72 * y;
  const punten = (g, a, b) => Array.from({ length: 81 }, (_, i) => a + ((b - a) * i) / 80).map((x) => X(x).toFixed(1) + " " + Y(g(x)).toFixed(1)).join("L");
  const h = (x) => Math.sin(x) * Math.cos(x);
  const L = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:var(--muted);stroke-width:1.3"/>';
  const T = (x, y, t, c = "var(--ink)") => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:13px;font-weight:700">' + t + "</text>";
  // vier stukken: afwisselend positief en negatief
  const vlakken = [0, 1, 2, 3].map((k) => {
    const a = (k * Math.PI) / 2, b = a + Math.PI / 2, c = k % 2 ? "var(--hot)" : "var(--ok)";
    return '<path d="M' + X(a) + " " + Y(0) + "L" + punten(h, a, b) + "L" + X(b) + " " + Y(0) + 'Z" style="fill:' + c + ";fill-opacity:.35;stroke:" + c + ';stroke-width:2.5"/>'
      + T(X(a + Math.PI / 4), Y(k % 2 ? -0.2 : 0.2) + 5, k % 2 ? "−" : "+", c);
  }).join("");
  const dun = (g, c) => '<path d="M' + punten(g, 0, 2 * Math.PI) + '" style="fill:none;stroke:' + c + ';stroke-width:1.6;stroke-dasharray:5 4"/>';
  return '<svg viewBox="0 0 390 200" width="100%" style="display:block;max-width:420px;margin:10px auto 4px" role="img" aria-label="sin x, cos x en hun product op [0, 2π], met gelijke positieve en negatieve oppervlakte">'
    + L(34, Y(0), 366, Y(0)) + L(34, 16, 34, 184) + T(22, Y(1) + 5, "1") + T(20, Y(-1) + 5, "−1") + T(X(Math.PI), Y(0) + 16, "π") + T(X(2 * Math.PI) + 4, Y(0) + 16, "2π")
    + dun(Math.sin, "var(--accent)") + dun(Math.cos, "var(--warm)") + vlakken
    + T(X(1.57), Y(1) - 6, "sin x", "var(--accent)") + T(X(0.45), Y(1) - 2, "cos x", "var(--warm)") + T(X(3.93), Y(0.68), "sin x · cos x")
    + "</svg>";
};

/* a = i in het tweede argument draait (x, y) naar links, in het eerste argument naar rechts. */
const toegevoegdLineairFig = () => {
  const c = [180, 105], P = (re, im) => [c[0] + 40 * re, c[1] - 40 * im];
  const L = (p, q, st) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="' + st + '"/>';
  const pijl = (q, kleur) => {
    const h = Math.atan2(q[1] - c[1], q[0] - c[0]), punt = (d) => (q[0] - 10 * Math.cos(h + d)).toFixed(1) + " " + (q[1] - 10 * Math.sin(h + d)).toFixed(1);
    return L(c, q, "stroke:" + kleur + ";stroke-width:3") + '<path d="M' + q.join(" ") + "L" + punt(0.45) + "L" + punt(-0.45) + 'Z" style="fill:' + kleur + '"/>';
  };
  const T = (x, y, t, kleur = "var(--ink)", anker = "middle") => '<text x="' + x + '" y="' + y + '" text-anchor="' + anker + '" style="fill:' + kleur + ';font-size:14px;font-weight:700">' + t + "</text>";
  const as = "stroke:var(--muted);stroke-width:1.3";
  const z = P(2, 1), links = P(-1, 2), rechts = P(1, -2);
  return '<svg viewBox="0 0 360 212" width="100%" style="display:block;max-width:380px;margin:10px auto 4px" role="img" aria-label="in het complexe vlak: (x, iy) is (x, y) een kwartslag naar links, (ix, y) een kwartslag naar rechts">'
    + L([50, c[1]], [320, c[1]], as) + L([c[0], 8], [c[0], 204], as) + T(332, c[1] + 5, "Re") + T(c[0] - 16, 18, "Im")
    + pijl(z, "var(--ink)") + pijl(links, "var(--ok)") + pijl(rechts, "var(--hot)")
    + T(z[0] + 6, z[1] - 4, "(x, y)", "var(--ink)", "start")
    + T(links[0] - 6, links[1] - 2, "(x, iy) = i(x, y)", "var(--ok)", "end")
    + T(rechts[0] + 10, rechts[1] + 4, "(ix, y) = −i(x, y)", "var(--hot)", "start")
    + "</svg>"
    + '<p style="text-align:center;font-size:14px">Een factor i bij y draait het getal een kwartslag naar links. Een factor i bij x draait het naar rechts.</p>';
};

lessons.push({
  id: 'h3-unitair', title: 'Scalair product en orthogonaliteit',
  lead: 'Wat levert een scalair product op? Een norm, en daarmee een afstand en een begrip loodrecht. Enkel normen die aan de parallellogramgelijkheid voldoen komen zo tot stand, en die zijn altijd strikt.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een norm meet <b>lengtes</b>, maar geen hoeken. Een <b>scalair product</b> doet dat wel: twee vectoren staan loodrecht op elkaar als hun scalair product nul is. Dat werkt ook voor functies. Daar is het scalair product bijvoorbeeld de integraal van hun product.</p>
<p>Elk scalair product geeft een norm, \(\|\mathbf x\|=\sqrt{(\mathbf x,\mathbf x)}\). Omgekeerd komt niet elke norm van een scalair product. Je test dat met de <b>parallellogramgelijkheid</b>: de kwadraten van de twee diagonalen zijn samen gelijk aan de kwadraten van de vier zijden.</p>
$$\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2=2\|\mathbf x\|^2+2\|\mathbf y\|^2$$
${ideeParallellogramFig()}
<ul><li>De 2-norm voldoet hieraan.</li>
<li>De 1-norm en de maximumnorm niet. Neem \(\mathbf x=(1,0)\) en \(\mathbf y=(0,1)\): rechts staat 4, maar links 8 in de 1-norm en 2 in de maximumnorm.</li></ul>
<p>Een norm die van een scalair product komt, is altijd strikt. In een eindigdimensionale deelruimte is de beste benadering dan uniek.</p>
<h2>Het begrip scalair product</h2>
<p>Een <b>unitaire ruimte</b> is een vectorruimte met een scalair product. Voor een vectorruimte over \(\mathbb C\) is de definitie als volgt.</p></div>`);
    add(root, B('definitie', ' 3.3.7: scalair product en unitaire ruimte', tex`<p>Een vectorruimte \(V\) over de complexe getallen is <b>unitair</b> als met elk paar \(\mathbf x,\mathbf y\in V\) een complex getal \((\mathbf x,\mathbf y)\) overeenstemt dat voldoet aan</p>
$$\begin{aligned}&1.\ \ (\mathbf x,a\mathbf y)=a(\mathbf x,\mathbf y)\ \text{voor alle}\ a\in\mathbb C,\\&2.\ \ (\mathbf x+\mathbf y,\mathbf z)=(\mathbf x,\mathbf z)+(\mathbf y,\mathbf z),\\&3.\ \ (\mathbf x,\mathbf y)=\overline{(\mathbf y,\mathbf x)},\\&4.\ \ (\mathbf x,\mathbf x)\gt0\ \text{als}\ \mathbf x\ne\mathbf 0.\end{aligned} \tag{3.31}$$
<p>Het getal \((\mathbf x,\mathbf y)\) heet het <b>scalair product</b> van \(\mathbf x\) en \(\mathbf y\).</p>${scalairEisFig()}`));
    add(root, tex`<div class="prose"><p>Uit de derde eis volgt \((\mathbf x,\mathbf x)=\overline{(\mathbf x,\mathbf x)}\), dus \((\mathbf x,\mathbf x)\) is reëel. Daarom mag je in de vierde eis "\(\gt\)" schrijven. Uit de eerste en de derde eis volgt ook</p>
$$(a\mathbf x,\mathbf y)=\overline{(\mathbf y,a\mathbf x)}=\overline{a\,(\mathbf y,\mathbf x)}=\bar a\,(\mathbf x,\mathbf y).$$
<p>Het scalair product is dus lineair in het tweede argument en toegevoegd lineair in het eerste. Voor een vectorruimte over \(\mathbb R\) is de definitie consistent.</p>
${toegevoegdLineairFig()}</div>`);
    add(root, B('definitie', ' 3.3.8: scalair product en unitaire ruimte (reëel)', tex`<p>Een vectorruimte \(V\) over de reële getallen is <b>unitair</b> als met elk paar \(\mathbf x,\mathbf y\in V\) een reëel getal \((\mathbf x,\mathbf y)\) overeenstemt dat voldoet aan</p>
$$\begin{aligned}&1.\ \ (\mathbf x,a\mathbf y)=a(\mathbf x,\mathbf y)\ \text{voor alle}\ a\in\mathbb R,\\&2.\ \ (\mathbf x+\mathbf y,\mathbf z)=(\mathbf x,\mathbf z)+(\mathbf y,\mathbf z),\\&3.\ \ (\mathbf x,\mathbf y)=(\mathbf y,\mathbf x),\\&4.\ \ (\mathbf x,\mathbf x)\gt0\ \text{als}\ \mathbf x\ne\mathbf 0.\end{aligned} \tag{3.32}$$${scalairEisFig(true)}`));
    add(root, tex`<div class="prose"><p>Voor functies is het scalair product \((f,g)=\int_a^bf(x)g(x)\,dx\) de oppervlakte onder het <b>product</b> \(f\cdot g\). Delen onder de as tellen negatief. Twee functies staan loodrecht als de positieve en negatieve delen elkaar opheffen, zoals \(\sin x\) en \(\cos x\) op \([0,2\pi]\).</p>
${productOppervlakFig()}</div>`);
    add(root, tex`<div class="prose"><p>Over \(\mathbb R\) is het scalair product dus symmetrisch, over \(\mathbb C\) niet. In elke unitaire ruimte geldt de <b>ongelijkheid van Cauchy-Schwarz</b>. Je kan ze afleiden uit de axioma's.</p>
$$|(\mathbf x,\mathbf y)|\le\sqrt{(\mathbf x,\mathbf x)}\,\sqrt{(\mathbf y,\mathbf y)}. \tag{3.33}$$
<p>De cursus bewijst ze niet. Voor het reële geval gaat het zo. Voor elke reële \(t\) is \(0\le(\mathbf x+t\mathbf y,\mathbf x+t\mathbf y)=(\mathbf x,\mathbf x)+2t(\mathbf x,\mathbf y)+t^2(\mathbf y,\mathbf y)\). Een tweedegraadsveelterm in \(t\) die nooit negatief is, heeft een discriminant \(\le0\). Dus \(4(\mathbf x,\mathbf y)^2-4(\mathbf x,\mathbf x)(\mathbf y,\mathbf y)\le0\), en dat is (3.33).</p>

<h2>Verband met genormeerde ruimten</h2>
<p>Unitaire en genormeerde ruimten verhouden zich zoals genormeerde en metrische ruimten. Elke unitaire ruimte is genormeerd, maar niet omgekeerd. Een genormeerde ruimte is enkel unitair als de norm aan een bepaalde voorwaarde voldoet. Tot slot is de norm van een unitaire ruimte altijd strikt. Volgens Stelling 3.2.3 bestaat de beste benadering in een deelruimte dan altijd en is ze uniek.</p></div>`);
    add(root, B('stelling', ' 3.3.4', tex`<p>Als een vectorruimte unitair is, dan is ze ook genormeerd. De functie</p>
$$\|\mathbf x\|=\sqrt{(\mathbf x,\mathbf x)} \tag{3.34}$$
<p>voldoet aan de definitie van norm.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Enkel de driehoeksongelijkheid vraagt werk. Je splitst \((\mathbf x+\mathbf y,\mathbf x+\mathbf y)\) in twee stukken en schat elk stuk af met Cauchy-Schwarz.</p>
<p>De eerste drie normeigenschappen zijn eenvoudig. Zo is \(\|a\mathbf x\|^2=(a\mathbf x,a\mathbf x)=\bar aa(\mathbf x,\mathbf x)=|a|^2\|\mathbf x\|^2\). Voor de driehoeksongelijkheid neem je eerst \(\mathbf x+\mathbf y\ne\mathbf 0\). Met Cauchy-Schwarz is</p>
$$\begin{aligned}0&\le(\mathbf x+\mathbf y,\mathbf x+\mathbf y)=(\mathbf x,\mathbf x+\mathbf y)+(\mathbf y,\mathbf x+\mathbf y)\\&\le\sqrt{(\mathbf x,\mathbf x)}\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\\&\quad+\sqrt{(\mathbf y,\mathbf y)}\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}.\end{aligned}$$
<p>In het complexe geval is de som van de twee termen reëel, en elke term is in absolute waarde begrensd door Cauchy-Schwarz. Deel door \(\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\gt0\). Dan krijg je</p>
$$\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\le\sqrt{(\mathbf x,\mathbf x)}+\sqrt{(\mathbf y,\mathbf y)}.$$
<p>Voor \(\mathbf x+\mathbf y=\mathbf 0\) is de driehoeksongelijkheid vanzelfsprekend.</p>`));
    add(root, B('stelling', ' 3.3.5', tex`<p>Een genormeerde vectorruimte is een unitaire ruimte met een scalair product dat voldoet aan (3.34), als en slechts als de norm voldoet aan</p>
$$\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2=2\bigl(\|\mathbf x\|^2+\|\mathbf y\|^2\bigr). \tag{3.35}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Als de norm van een scalair product komt, werk je beide kwadraten uit. De kruistermen vallen weg. Omgekeerd haal je het scalair product terug uit de norm met de polarisatieformule.</p>
<p><b>Nodig.</b></p>
$$\begin{aligned}&\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2\\&\quad=(\mathbf x+\mathbf y,\mathbf x+\mathbf y)+(\mathbf x-\mathbf y,\mathbf x-\mathbf y)\\&\quad=2(\mathbf x,\mathbf x)+2(\mathbf y,\mathbf y).\end{aligned}$$
<p>De termen \((\mathbf x,\mathbf y)\) en \((\mathbf y,\mathbf x)\) komen in de eerste uitdrukking met een plus en in de tweede met een min. Ze heffen elkaar op.</p>
<p><b>Voldoende.</b> Voor een reële vectorruimte toon je aan dat</p>
$$(\mathbf x,\mathbf y)=\tfrac14\bigl\{\|\mathbf x+\mathbf y\|^2-\|\mathbf x-\mathbf y\|^2\bigr\} \tag{3.36}$$
<p>een scalair product is, en dat de natuurlijke norm ervan de gegeven norm is. Dat bewijs is technisch en de cursus laat het weg.</p>`));
    add(root, tex`<div class="prose"><p>Formule (3.35) heet de <b>parallellogramgelijkheid</b>. In het Euclidische vlak zegt ze dat de som van de kwadraten van de twee diagonalen van een parallellogram gelijk is aan de som van de kwadraten van de vier zijden (Figuur 3.8 van de cursus). De demo test ze voor verschillende \(p\)-normen.</p></div>`);
    add(root, tex`<div class="prose"><h2>Demo, welke \(p\)-norm haalt de parallellogramregel?</h2>
<p><b>De vraag.</b> Neem \(\mathbf x=(1,0)\) en een vector \(\mathbf y\) onder hoek \(\varphi\), met \(\|\mathbf y\|_p=1\). Dan is het rechterlid van de parallellogramregel altijd \(2(1+1)=4\). Voor welke \(p\) is het linkerlid \(\|\mathbf x+\mathbf y\|_p^2+\|\mathbf x-\mathbf y\|_p^2\) ook 4, voor elke hoek?</p>
<p><b>Wat je ziet.</b> Links het parallellogram met zijden \(\mathbf x\) en \(\mathbf y\) en de diagonalen \(\mathbf x+\mathbf y\) en \(\mathbf x-\mathbf y\), samen met de eenheidsbol van de \(p\)-norm. Rechts de verhouding linkerlid gedeeld door rechterlid, voor elke hoek. De groene stippellijn is \(p=2\). De stip hoort bij de gekozen hoek.</p>
<p><b>Probeer dit.</b> Begin bij \(p=1\) en schuif de hoek. Kies dan een andere \(p\) tot de curve vlak wordt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      let p = 1, ph = 90;
      const unitY = (q, deg) => { const t = deg * Math.PI / 180, ny = pnorm2(Math.cos(t), Math.sin(t), q); return [Math.cos(t) / ny, Math.sin(t) / ny]; };
      const lhs = (q, y) => pnorm2(1 + y[0], y[1], q) ** 2 + pnorm2(1 - y[0], -y[1], q) ** 2;
      const phis = linspace(0, 180, 181), ratio = q => phis.map(d => [d, lhs(q, unitY(q, d)) / 4]);
      const draw = () => {
        const y = unitY(p, ph), r = ratio(p), dev = Math.max(...r.map(q => Math.abs(q[1] - 1))), ok = dev < 1e-9, pl = p === Infinity ? '∞' : p;
        const S = 52, cx = 110, cy = 120, X = u => cx + S * u, Y = v => cy - S * v;
        const path = pts => pts.map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}`).join(' ') + 'Z';
        const ar = (a, b, col, w = 2.2, dash = '') => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#h3pa)"/>`;
        const svg = `<svg viewBox="0 0 230 230" style="max-width:260px;width:100%;display:block;margin:0 auto" role="img" aria-label="parallellogram met x en y">
<defs><marker id="h3pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
<line x1="0" y1="${cy}" x2="230" y2="${cy}" stroke="var(--line)"/><line x1="${cx}" y1="0" x2="${cx}" y2="230" stroke="var(--line)"/>
<path d="${path(ballPath(p, 1))}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1" opacity=".5"/>
<path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${X(1 + y[0])} ${Y(y[1])}L${X(y[0])} ${Y(y[1])}Z" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>
${ar([0, 0], [1 + y[0], y[1]], 'var(--warm)', 2.4)}${ar(y, [1, 0], 'var(--hot)', 2.4)}${ar([0, 0], [1, 0], 'var(--ink)')}${ar([0, 0], y, 'var(--ink)')}
<text x="${X(0.5)}" y="${Y(0) + 15}" text-anchor="middle" style="fill:var(--ink);font-size:12px">x</text>
<text x="${X(y[0] / 2) - 10}" y="${Y(y[1] / 2)}" text-anchor="end" style="fill:var(--ink);font-size:12px">y</text></svg>`;
        const L = lhs(p, y);
        out.innerHTML = `<div class="split"><div>${svg}<p class="caption" style="text-align:center">oranje x + y, rood x − y</p></div><div>${ui.plot({ x: [0, 180], y: [0.4, 2.1], xticks: [0, 45, 90, 135, 180], xlabel: 'hoek φ (graden)', ylabel: 'links / rechts', height: 220, aria: 'verhouding van de twee leden per hoek',
          series: [{ pts: ratio(2), color: 'var(--ok)', dash: '5 4', width: 1.4, label: 'p = 2' }, { pts: r, color: 'var(--accent)', width: 2, label: `p = ${pl}` }, { pts: [[ph, L / 4]], noLine: true, marker: true, r: 6, color: ok ? 'var(--ok)' : 'var(--accent)' }] })}</div></div>`
          + DEMO.note(ok
            ? `Gevonden. Met p = 2 is ‖x + y‖² + ‖x − y‖² = ${nl(L, 3)} = 4 voor elke hoek. Enkel de 2-norm komt van een scalair product.`
            : `Met p = ${pl} en φ = ${ph}° is ‖x + y‖² + ‖x − y‖² = ${nl(L, 3)}, niet 4. Over alle hoeken wijkt de verhouding tot ${nl(100 * dev, 0)}% af van 1.`, ok);
      };
      const selP = ui.select(c, 'p', [{ v: '1', t: '1' }, { v: '1.5', t: '1.5' }, { v: '2', t: '2' }, { v: '3', t: '3' }, { v: 'inf', t: '∞' }], v => { p = v === 'inf' ? Infinity : +v; draw(); }, '1');
      ui.slider(c, { label: 'hoek φ', min: 0, max: 180, step: 5, value: 90, fmt: v => v + '°' }, v => { ph = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSelect(selP, '2'));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Enkel voor \(p=2\) is de verhouding overal 1. Bij \(\varphi=90^\circ\) is \(\mathbf y=(0,1)\). Voor \(p=1\) zijn beide diagonalen dan 2 lang, dus het linkerlid is \(4+4=8\), twee keer te veel. Voor \(p=\infty\) zijn beide diagonalen 1 lang, het linkerlid is 2, de helft. Hoe verder \(p\) van 2 ligt, hoe groter de afwijking. Volgens Stelling 3.3.5 komt een norm van een scalair product als en slechts als de parallellogramregel geldt. Van alle \(p\)-normen is de 2-norm dus de enige met een scalair product.</p></div>`);
    add(root, B('stelling', ' 3.3.6', tex`<p>De eenheidsbol in een unitaire ruimte is strikt convex.</p>`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> De parallellogramgelijkheid zegt dat de twee diagonalen samen vastliggen. Is de ene diagonaal \(\mathbf x-\mathbf y\) niet nul, dan is de andere \(\mathbf x+\mathbf y\) korter dan 2.</p>
<p>Het volstaat (3.29) te bewijzen. Neem \(\mathbf x\ne\mathbf y\) met \(\|\mathbf x\|=1\) en \(\|\mathbf y\|=1\). Uit de parallellogramgelijkheid volgt</p>
$$\begin{aligned}\|\mathbf x+\mathbf y\|^2&=-\|\mathbf x-\mathbf y\|^2+2\bigl(\|\mathbf x\|^2+\|\mathbf y\|^2\bigr)\\&=-\|\mathbf x-\mathbf y\|^2+4\lt4.\end{aligned}$$
<p>Dus \(\|\mathbf x+\mathbf y\|\lt2\).</p>`));
    add(root, tex`<div class="prose"><p>In een unitaire ruimte kan je allerlei normen definiëren. We noemen (3.34) de <b>natuurlijke</b> of <b>geïnduceerde</b> norm. Spreek je in een unitaire ruimte over norm, dan bedoel je altijd die natuurlijke norm. Cauchy-Schwarz schrijf je vanaf nu als</p>
$$|(\mathbf x,\mathbf y)|\le\|\mathbf x\|\,\|\mathbf y\|. \tag{3.37}$$
<p>Spreek je over afstand, dan bedoel je de natuurlijke afstand van die natuurlijke norm. Unitaire ruimten zijn dus een speciaal geval van genormeerde ruimten, zoals genormeerde ruimten een speciaal geval zijn van metrische ruimten.</p>

<h2>Enkele voorbeelden</h2>
<p><b>1. Eindige dimensie.</b> Zij \((\mathbf x,\mathbf y)\) een scalair product in een reële \(n\)-dimensionale vectorruimte \(V\). Kies een basis \(\mathbf e_1,\dots,\mathbf e_n\). Dan is</p>
$$(\mathbf x,\mathbf y)=\Bigl(\sum_{i=1}^nx_i\mathbf e_i,\sum_{j=1}^ny_j\mathbf e_j\Bigr)=\sum_{i=1}^n\sum_{j=1}^nx_iy_j(\mathbf e_i,\mathbf e_j).$$
<p>Noem \(g_{ij}=(\mathbf e_i,\mathbf e_j)\) de scalaire producten van de basisvectoren. Dan is</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^n\sum_{j=1}^ng_{ij}x_iy_j=X^TGY, \tag{3.38}$$
<p>met \(X\) en \(Y\) de kolomvectoren van de componenten van \(\mathbf x\) en \(\mathbf y\). In een complexe ruimte krijg je</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^n\sum_{j=1}^ng_{ij}\bar x_iy_j=X^*GY. \tag{3.39}$$
<p>De matrix \(G\) heet de <b>fundamentele metrische matrix</b> van het scalair product ten opzichte van de gekozen basis. In de volgende les blijkt ze symmetrisch positief definiet in reële ruimten, en Hermitisch positief definiet in complexe. Vormen de basisvectoren een orthonormaal stel, dan is \(G\) de eenheidsmatrix. Dan spreek je van het <b>klassieke scalair product</b>. In \(\mathbb R^n\) is de natuurlijke norm daarvan de 2-norm.</p>
<p>Een voorbeeld. Neem \(\mathcal P_1[0,1]\) met basis \(\mathbf e_1=1\), \(\mathbf e_2=x\) en het scalair product \(\int_0^1fg\,\mathrm dx\). Dan is</p>
$$G=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}.$$
<p>Voor \(a+bx\) met \(X=(a,b)^T\) is \(\|a+bx\|^2=X^TGX=a^2+ab+\tfrac13b^2\). Voor \(1+x\) geeft dat \(\tfrac73\), en inderdaad is \(\int_0^1(1+x)^2\,\mathrm dx=\tfrac73\). De matrix is geen eenheidsmatrix, want de basis \(\{1,x\}\) is niet orthonormaal.</p>
<p>De \(p\)-norm met \(p\ne2\) komt niet van een scalair product. De grootheid</p>
$$\|\mathbf x\|_p=\Bigl(\sum_{i=1}^n|x_i|^p\Bigr)^{1/p}$$
<p>is wel een norm, maar voldoet niet aan de parallellogramgelijkheid. Neem als tegenvoorbeeld \(\mathbf x=(1,1,0,\dots,0)\) en \(\mathbf y=(1,-1,0,\dots,0)\). Dan is \(\mathbf x+\mathbf y=(2,0,\dots,0)\) en \(\mathbf x-\mathbf y=(0,2,0,\dots,0)\). Het linkerlid van (3.35) is \(2\cdot2^2=8\). Het rechterlid is \(2(2^{2/p}+2^{2/p})=4\cdot2^{2/p}\). Dat is enkel 8 als \(2^{2/p}=2\), dus als \(p=2\).</p>
<p><b>2. Rijen.</b> De ruimte \(l^2\) van de kwadratisch sommeerbare rijen in \(\mathbb C\) is unitair met</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^\infty\bar x_iy_i. \tag{3.40}$$
<p>De ruimten \(l^p\) met \(p\ne2\) zijn niet unitair, want de parallellogramgelijkheid faalt. De cursus vraagt dat te illustreren voor \(l^1\) en \(l^\infty\). Neem dezelfde \(\mathbf x\) en \(\mathbf y\) als hierboven. In \(l^1\) is \(\|\mathbf x\pm\mathbf y\|_1=2\), dus het linkerlid is 8. Maar \(\|\mathbf x\|_1=\|\mathbf y\|_1=2\), dus het rechterlid is \(2(4+4)=16\). In \(l^\infty\) is \(\|\mathbf x\pm\mathbf y\|_\infty=2\), dus het linkerlid is opnieuw 8. Maar \(\|\mathbf x\|_\infty=\|\mathbf y\|_\infty=1\), dus het rechterlid is 4.</p>
<p><b>3. Continue functies.</b> De maximumnorm in \(C[a,b]\) komt niet van een scalair product. De parallellogramgelijkheid zou dan luiden</p>
$$\begin{aligned}&\Bigl(\max_{x\in[a,b]}|f(x)+g(x)|\Bigr)^2+\Bigl(\max_{x\in[a,b]}|f(x)-g(x)|\Bigr)^2\\&\quad=2\Bigl(\max_{x\in[a,b]}|f(x)|\Bigr)^2+2\Bigl(\max_{x\in[a,b]}|g(x)|\Bigr)^2.\end{aligned}$$
<p>Ga na dat dit niet klopt voor \(f(x)=1\) en \(g(x)=x\) op \([0,1]\). Links is \(\max(1+x)=2\) en \(\max(1-x)=1\), samen \(4+1=5\). Rechts staat \(2\cdot1+2\cdot1=4\).</p>
<p>De norm (3.27) met \(p=2\) komt wel van een scalair product. Men bewijst eenvoudig dat in \(C([a,b],w(x))\)</p>
$$(f,g)=\int_a^bw(x)\,f(x)\,g(x)\,\mathrm dx \tag{3.41}$$
<p>aan de definitie van scalair product voldoet. In een reële ruimte valt de complexe toevoeging weg.</p>
<p><b>4. Kwadratisch integreerbare functies.</b> De ruimte \(L^2[a,b]\) van de kwadratisch (Lebesgue-)integreerbare reële functies is groter dan \(C[a,b]\), want ze bevat ook discontinue functies. Ook daar voldoet (3.41), als Lebesgue-integraal, aan de vier voorwaarden. De ruimten \(L^p[a,b]\) met \(p\ne2\) zijn niet unitair voor de \(L^p\)-norm, want de parallellogramgelijkheid faalt opnieuw.</p>

<h2>Het begrip orthogonaliteit</h2>
<p>Met het scalair product kan je het begrip loodrecht veralgemenen.</p></div>`);
    add(root, B('definitie', ' 3.3.9: orthogonaliteit', tex`<p>Twee vectoren \(\mathbf x\) en \(\mathbf y\) in een unitaire ruimte \(V\) zijn <b>orthogonaal</b>, genoteerd \(\mathbf x\perp\mathbf y\), als \((\mathbf x,\mathbf y)=0\). Een vector \(\mathbf x\) is orthogonaal op een deelverzameling \(D\) van \(V\), genoteerd \(\mathbf x\perp D\), als \(\mathbf x\) orthogonaal is op alle vectoren van \(D\).</p>`));
    add(root, tex`<div class="prose"><p>Een gevolg is de stelling van Pythagoras, nu in elke unitaire ruimte.</p></div>`);
    add(root, B('stelling', ' 3.3.7: Pythagoras', tex`<p>Als \(\mathbf x\perp\mathbf y\) in een unitaire ruimte \(V\), dan geldt voor de natuurlijke norm</p>
$$\|\mathbf x+\mathbf y\|^2=\|\mathbf x\|^2+\|\mathbf y\|^2. \tag{3.42}$$`));
    add(root, P(tex`<p><b>Idee van het bewijs.</b> Werk het kwadraat uit. De kruistermen zijn de scalaire producten van \(\mathbf x\) en \(\mathbf y\), en die zijn nul.</p>
$$\begin{aligned}\|\mathbf x+\mathbf y\|^2&=(\mathbf x,\mathbf x)+(\mathbf x,\mathbf y)+(\mathbf y,\mathbf x)+(\mathbf y,\mathbf y)\\&=\|\mathbf x\|^2+0+0+\|\mathbf y\|^2.\end{aligned}$$`));
    add(root, tex`<div class="prose"><p>Een voorbeeld in \(L^2[-1,1]\) met \(w\equiv1\). Daar is \((1,x)=\int_{-1}^1x\,\mathrm dx=0\), dus \(1\perp x\). Pythagoras geeft</p>
$$\|1+x\|^2=\int_{-1}^1(1+2x+x^2)\,\mathrm dx=\tfrac83=2+\tfrac23=\|1\|^2+\|x\|^2.$$
<p>Op \([0,1]\) staan 1 en \(x\) niet loodrecht, want daar is \((1,x)=\tfrac12\). Of twee functies orthogonaal zijn, hangt dus af van het interval en van het gewicht.</p></div>`);
    ui.quiz(root, { q: 'Welke norm komt van een scalair product?',
      opts: ['De maximumnorm op C[0, 1]', '‖f‖ = (∫₀¹ eˣ f(x)² dx)^½', '‖x‖₄ op ℝ³'], correct: 1,
      why: 'Het tweede is de natuurlijke norm van het gewogen scalair product (f, g) = ∫ eˣ f g dx, met een positief gewicht. De andere twee schenden de parallellogramgelijkheid.' });
  },
});
