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
    + paneel("", "de projectie van 2y is dubbel zo lang als die van y",
      as(15, 105, 160, 105) + L(60, 105, 60, 65, "var(--muted)", 1.3, hulp) + L(100, 105, 100, 25, "var(--muted)", 1.3, hulp)
      + L(20, 105, 100, 105, "var(--ok)", 4, "opacity:.55") + L(20, 105, 60, 105, "var(--ok)", 6)
      + pijl(20, 105, 100, 25, "var(--hot)") + pijl(20, 105, 60, 65, "var(--accent)")
      + T(48, 68, "y", "var(--accent)") + T(90, 20, "2y", "var(--hot)") + T(154, 122, "x"))
    + paneel("", "de projecties van x en y op z tellen op",
      as(15, 105, 160, 105) + L(70, 105, 70, 65, "var(--muted)", 1.3, hulp) + L(130, 105, 130, 30, "var(--muted)", 1.3, hulp)
      + L(20, 105, 70, 105, "var(--accent)", 6) + L(70, 105, 130, 105, "var(--warm)", 6)
      + pijl(20, 105, 70, 65, "var(--accent)") + pijl(70, 65, 130, 30, "var(--warm)") + pijl(20, 105, 130, 30, "var(--ok)")
      + T(34, 82, "x", "var(--accent)") + T(108, 60, "y", "var(--warm)") + T(66, 45, "x + y", "var(--ok)") + T(154, 122, "z"))
    + (reeel ? paneel("", "x en y even lang: de projectie van y op x is even lang als die van x op y",
      as(15, 105, 160, 105) + L(109, 34, 109, 105, "var(--muted)", 1.3, hulp) + L(135, 105, 89.6, 50.8, "var(--muted)", 1.3, hulp)
      + L(25, 105, 109, 105, "var(--hot)", 6) + L(25, 105, 89.6, 50.8, "var(--accent)", 6)
      + pijl(25, 105, 135, 105, "var(--accent)") + pijl(25, 105, 109.3, 34.3, "var(--hot)")
      + T(140, 122, "x", "var(--accent)") + T(116, 28, "y", "var(--hot)") + T(85, 18, "(x, y) = (y, x)"))
    : paneel("", "voor x = 1 en y = 2 + i zijn (x,y) = 2 + i en (y,x) = 2 − i elkaars spiegelbeeld in de reële as",
      as(10, 65, 160, 65) + as(40, 8, 40, 122) + T(152, 80, "Re") + T(56, 16, "Im")
      + L(105, 30, 105, 100, "var(--muted)", 1.3, hulp) + pijl(40, 65, 105, 30, "var(--accent)") + pijl(40, 65, 105, 100, "var(--hot)")
      + T(112, 22, "(x, y) = 2 + i", "var(--accent)") + T(112, 119, "(y, x) = 2 − i", "var(--hot)")))
    + paneel("", "het vierkant op x heeft een positieve oppervlakte",
      '<path d="M55 118L115 88L85 28L25 58Z" style="fill:var(--ok);fill-opacity:.18;stroke:var(--ok);stroke-width:1.6"/>'
      + pijl(55, 118, 115, 88, "var(--accent)") + T(94, 114, "x", "var(--accent)") + T(70, 78, "(x, x)", "var(--ok)"))
    + "</div>";
};

/* Bij Definitie 3.3.9: x loodrecht op een vector y, en x loodrecht op een hele deelverzameling D. */
const orthogonaalFig = () => {
  const L = (p, q, c, b = 3) => '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" style="stroke:' + c + ";stroke-width:" + b + ';stroke-linecap:round"/>';
  const pijl = (p, q, c) => {
    const h = Math.atan2(q[1] - p[1], q[0] - p[0]), punt = (d) => (q[0] - 11 * Math.cos(h + d)).toFixed(1) + " " + (q[1] - 11 * Math.sin(h + d)).toFixed(1);
    return L(p, q, c) + '<path d="M' + q.join(" ") + "L" + punt(0.45) + "L" + punt(-0.45) + 'Z" style="fill:' + c + '"/>';
  };
  const T = (x, y, t, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="fill:' + c + ';font-size:15px;font-weight:700">' + t + "</text>";
  // het tekentje voor een rechte hoek in o, tussen de richting omhoog en de richting van q
  const hoek = (o, q) => {
    const n = Math.hypot(q[0] - o[0], q[1] - o[1]), u = [(13 * (q[0] - o[0])) / n, (13 * (q[1] - o[1])) / n];
    return '<path d="M' + (o[0] + u[0]) + " " + (o[1] + u[1]) + "l0 -13l" + -u[0] + " " + -u[1] + '" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>';
  };
  const paneel = (titel, aria, g) => '<div style="flex:1 1 180px;max-width:230px;text-align:center"><svg viewBox="0 0 200 160" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + g + '</svg><div style="font-size:14px;font-weight:700">' + titel + "</div></div>";
  const o = [60, 125], m = [95, 108];
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 40px;margin:12px 0 4px">'
    + paneel("x ⊥ y", "twee vectoren die een rechte hoek maken",
      hoek(o, [170, 125]) + pijl(o, [170, 125], "var(--accent)") + pijl(o, [60, 25], "var(--hot)") + T(178, 130, "y", "var(--accent)") + T(47, 34, "x", "var(--hot)"))
    + paneel("x ⊥ D", "een vector die loodrecht staat op elke vector van het vlak D",
      '<path d="M15 140L140 140L188 75L63 75Z" style="fill:var(--accent);fill-opacity:.15;stroke:var(--accent);stroke-width:1.6"/>'
      + [[160, 108], [140, 84], [48, 130]].map((q) => hoek(m, q) + pijl(m, q, "var(--accent)")).join("")
      + pijl(m, [95, 18], "var(--hot)") + T(82, 28, "x", "var(--hot)") + T(160, 134, "D", "var(--accent)"))
    + "</div>";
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
<p>Het scalair product is dus lineair in het tweede argument en toegevoegd lineair in het eerste. Voor een vectorruimte over \(\mathbb R\) is de definitie consistent.</p></div>`);
    add(root, B('definitie', ' 3.3.8: scalair product en unitaire ruimte (reëel)', tex`<p>Een vectorruimte \(V\) over de reële getallen is <b>unitair</b> als met elk paar \(\mathbf x,\mathbf y\in V\) een reëel getal \((\mathbf x,\mathbf y)\) overeenstemt dat voldoet aan</p>
$$\begin{aligned}&1.\ \ (\mathbf x,a\mathbf y)=a(\mathbf x,\mathbf y)\ \text{voor alle}\ a\in\mathbb R,\\&2.\ \ (\mathbf x+\mathbf y,\mathbf z)=(\mathbf x,\mathbf z)+(\mathbf y,\mathbf z),\\&3.\ \ (\mathbf x,\mathbf y)=(\mathbf y,\mathbf x),\\&4.\ \ (\mathbf x,\mathbf x)\gt0\ \text{als}\ \mathbf x\ne\mathbf 0.\end{aligned} \tag{3.32}$$${scalairEisFig(true)}`));
    add(root, tex`<div class="prose"><p>Merk op dat het scalair product in een vectorruimte over \(\mathbb R\) symmetrisch is, in tegenstelling tot in een vectorruimte over \(\mathbb C\).</p>
<p>In algemene unitaire ruimten geldt de zogenaamde <b>ongelijkheid van Cauchy-Schwarz</b>, die afgeleid kan worden uit de axioma's van het scalair product:</p>
$$|(\mathbf x,\mathbf y)|\le\sqrt{(\mathbf x,\mathbf x)}\,\sqrt{(\mathbf y,\mathbf y)}. \tag{3.33}$$
<h2>Verband met genormeerde ruimten</h2>
<p>Elke unitaire ruimte is genormeerd, en elke genormeerde ruimte is metrisch. Omgekeerd niet. Een norm komt enkel van een scalair product als ze aan de parallellogramgelijkheid voldoet.</p>
<p>De norm van een unitaire ruimte is bovendien altijd strikt. In een eindigdimensionale deelruimte bestaat de beste benadering dan en is ze uniek (Stelling 3.2.3).</p></div>`);
    add(root, B('stelling', ' 3.3.4', tex`<p>Als een vectorruimte unitair is, dan is ze ook genormeerd. De functie</p>
$$\|\mathbf x\|=\sqrt{(\mathbf x,\mathbf x)} \tag{3.34}$$
<p>voldoet aan de definitie van norm.</p>`));
    add(root, P(tex`<p>De eerste drie normeigenschappen zijn eenvoudig. Zo is \(\|a\mathbf x\|^2=(a\mathbf x,a\mathbf x)=\bar aa(\mathbf x,\mathbf x)=|a|^2\|\mathbf x\|^2\). Voor de driehoeksongelijkheid neem je eerst \(\mathbf x+\mathbf y\ne\mathbf 0\). Met Cauchy-Schwarz is</p>
$$\begin{aligned}0&\le(\mathbf x+\mathbf y,\mathbf x+\mathbf y)=(\mathbf x,\mathbf x+\mathbf y)+(\mathbf y,\mathbf x+\mathbf y)\\&\le\sqrt{(\mathbf x,\mathbf x)}\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\\&\quad+\sqrt{(\mathbf y,\mathbf y)}\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}.\end{aligned}$$
<p>In het complexe geval is de som van de twee termen reëel, en elke term is in absolute waarde begrensd door Cauchy-Schwarz. Deel door \(\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\gt0\). Dan krijg je</p>
$$\sqrt{(\mathbf x+\mathbf y,\mathbf x+\mathbf y)}\le\sqrt{(\mathbf x,\mathbf x)}+\sqrt{(\mathbf y,\mathbf y)}.$$
<p>Voor \(\mathbf x+\mathbf y=\mathbf 0\) is de driehoeksongelijkheid vanzelfsprekend.</p>`));
    add(root, B('stelling', ' 3.3.5', tex`<p>Een genormeerde vectorruimte is een unitaire ruimte met een scalair product dat voldoet aan (3.34), als en slechts als de norm voldoet aan</p>
$$\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2=2\bigl(\|\mathbf x\|^2+\|\mathbf y\|^2\bigr). \tag{3.35}$$`));
    add(root, P(tex`<p><b>Nodig.</b></p>
$$\begin{aligned}&\|\mathbf x+\mathbf y\|^2+\|\mathbf x-\mathbf y\|^2\\&\quad=(\mathbf x+\mathbf y,\mathbf x+\mathbf y)+(\mathbf x-\mathbf y,\mathbf x-\mathbf y)\\&\quad=2(\mathbf x,\mathbf x)+2(\mathbf y,\mathbf y).\end{aligned}$$
<p>De termen \((\mathbf x,\mathbf y)\) en \((\mathbf y,\mathbf x)\) komen in de eerste uitdrukking met een plus en in de tweede met een min. Ze heffen elkaar op.</p>
<p><b>Voldoende.</b> Voor een reële vectorruimte toon je aan dat</p>
$$(\mathbf x,\mathbf y)=\tfrac14\bigl\{\|\mathbf x+\mathbf y\|^2-\|\mathbf x-\mathbf y\|^2\bigr\} \tag{3.36}$$
<p>een scalair product is, en dat de natuurlijke norm ervan de gegeven norm is. Dat bewijs is technisch en de cursus laat het weg.</p>`));
    add(root, tex`<div class="prose"><p>Formule (3.35) heet de <b>parallellogramgelijkheid</b>. In het Euclidische vlak zegt ze dat de som van de kwadraten van de twee diagonalen van een parallellogram gelijk is aan de som van de kwadraten van de vier zijden.</p></div>`);
    add(root, B('stelling', ' 3.3.6', tex`<p>De eenheidsbol in een unitaire ruimte is strikt convex.</p>`));
    add(root, P(tex`<p>Het volstaat (3.29) te bewijzen. Neem \(\mathbf x\ne\mathbf y\) met \(\|\mathbf x\|=1\) en \(\|\mathbf y\|=1\). Uit de parallellogramgelijkheid volgt</p>
$$\begin{aligned}\|\mathbf x+\mathbf y\|^2&=-\|\mathbf x-\mathbf y\|^2+2\bigl(\|\mathbf x\|^2+\|\mathbf y\|^2\bigr)\\&=-\|\mathbf x-\mathbf y\|^2+4\lt4.\end{aligned}$$
<p>Dus \(\|\mathbf x+\mathbf y\|\lt2\).</p>`));
    add(root, tex`<div class="prose"><p>In een unitaire ruimte kan je allerlei normen definiëren. We noemen (3.34) de <b>natuurlijke</b> of <b>geïnduceerde</b> norm. Spreek je in een unitaire ruimte over norm, dan bedoel je altijd die natuurlijke norm. Cauchy-Schwarz schrijf je vanaf nu als</p>
$$|(\mathbf x,\mathbf y)|\le\|\mathbf x\|\,\|\mathbf y\|. \tag{3.37}$$
<p>Spreek je over afstand, dan bedoel je de natuurlijke afstand van die natuurlijke norm. Unitaire ruimten zijn dus een speciaal geval van genormeerde ruimten, zoals genormeerde ruimten een speciaal geval zijn van metrische ruimten.</p>

<h2>Enkele voorbeelden</h2>
<p>Een ruimte is unitair als haar norm van een scalair product komt. Is de parallellogramgelijkheid (3.35) ergens niet voldaan, dan kan dat niet.</p>
<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:8px auto 14px"><tr><th style="padding:6px 12px;text-align:left">ruimte</th><th style="padding:6px 12px;text-align:left">wel unitair</th><th style="padding:6px 12px;text-align:left">niet unitair</th></tr>
<tr><td style="padding:6px 12px;border-bottom:1px solid var(--line)">vectoren in \(\mathbb R^n\)</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--ok);font-weight:700">2-norm</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--hot);font-weight:700">\(p\)-norm, \(p\ne2\)</td></tr>
<tr><td style="padding:6px 12px;border-bottom:1px solid var(--line)">rijen</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--ok);font-weight:700">\(l^2\)</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--hot);font-weight:700">\(l^p\), \(p\ne2\)</td></tr>
<tr><td style="padding:6px 12px;border-bottom:1px solid var(--line)">continue functies</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--ok);font-weight:700">met \(\int w\,fg\)</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--hot);font-weight:700">maximumnorm</td></tr>
<tr><td style="padding:6px 12px;border-bottom:1px solid var(--line)">integreerbare functies</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--ok);font-weight:700">\(L^2\)</td><td style="padding:6px 12px;border-bottom:1px solid var(--line);color:var(--hot);font-weight:700">\(L^p\), \(p\ne2\)</td></tr></table></div>

<h3>1. Vectoren in eindige dimensie</h3>
<p>Neem een basis \(\mathbf e_1,\dots,\mathbf e_n\) van een reële ruimte \(V\). Dan hoef je enkel de scalaire producten van de basisvectoren te kennen, \(g_{ij}=(\mathbf e_i,\mathbf e_j)\). Want</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^n\sum_{j=1}^ng_{ij}x_iy_j=X^TGY. \tag{3.38}$$
<p>\(X\) en \(Y\) zijn de kolommen met de componenten van \(\mathbf x\) en \(\mathbf y\). In een complexe ruimte wordt dat</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^n\sum_{j=1}^ng_{ij}\bar x_iy_j=X^*GY. \tag{3.39}$$
<ul><li>\(G\) heet de <b>fundamentele metrische matrix</b>. Ze is symmetrisch positief definiet (reëel) of Hermitisch positief definiet (complex). Dat volgt in de volgende les.</li>
<li>Is de basis orthonormaal, dan is \(G\) de eenheidsmatrix. Dat is het <b>klassieke scalair product</b>. In \(\mathbb R^n\) hoort daar de 2-norm bij.</li></ul>
<p><b>Voorbeeld.</b> Veeltermen van graad 1 op \([0,1]\), met basis \(1,x\) en \((f,g)=\int_0^1fg\,\mathrm dx\):</p>
$$G=\begin{bmatrix}(1,1)&(1,x)\\(x,1)&(x,x)\end{bmatrix}=\begin{bmatrix}1&1/2\\1/2&1/3\end{bmatrix}.$$
<p>Voor \(f=1+x\) is \(X=(1,1)^T\) en \(\|f\|^2=X^TGX=1+\tfrac12+\tfrac12+\tfrac13=\tfrac73\).</p>
<p><b>Andere \(p\)-normen komen niet van een scalair product.</b> Neem \(\mathbf x=(1,1,0,\dots,0)\) en \(\mathbf y=(1,-1,0,\dots,0)\). Dan is \(\mathbf x+\mathbf y=(2,0,\dots,0)\) en \(\mathbf x-\mathbf y=(0,2,0,\dots,0)\). In (3.35) staat dan</p>
$$\underbrace{2^2+2^2}_{\text{links}\,=\,8}\quad\text{tegenover}\quad\underbrace{2\bigl(2^{2/p}+2^{2/p}\bigr)}_{\text{rechts}\,=\,4\cdot2^{2/p}}.$$
<p>Die zijn enkel gelijk als \(p=2\).</p>

<h3>2. Rijen</h3>
<p>De ruimte \(l^2\) van de kwadratisch sommeerbare rijen in \(\mathbb C\) is unitair met</p>
$$(\mathbf x,\mathbf y)=\sum_{i=1}^\infty\bar x_iy_i. \tag{3.40}$$
<p>De andere ruimten \(l^p\) zijn niet unitair. Met dezelfde \(\mathbf x\) en \(\mathbf y\) als hierboven:</p>
<ul><li>in \(l^1\) is links 8 en rechts 16;</li>
<li>in \(l^\infty\) is links 8 en rechts 4.</li></ul>

<h3>3. Continue functies</h3>
<p><b>De maximumnorm komt niet van een scalair product.</b> Neem \(f(x)=1\) en \(g(x)=x\) op \([0,1]\).</p>
<ul><li>Links: \(\|f+g\|^2+\|f-g\|^2=2^2+1^2=5\).</li>
<li>Rechts: \(2\|f\|^2+2\|g\|^2=2+2=4\).</li></ul>
<p><b>De norm (3.27) met \(p=2\) wel.</b> In \(C([a,b],w(x))\) is dit een scalair product. In een reële ruimte valt de complexe toevoeging weg.</p>
$$(f,g)=\int_a^bw(x)\,f(x)\,g(x)\,\mathrm dx \tag{3.41}$$

<h3>4. Kwadratisch integreerbare functies</h3>
<p>\(L^2[a,b]\) bevat alle reële functies waarvan het kwadraat (volgens Lebesgue) integreerbaar is. Ze is groter dan \(C[a,b]\), want ook discontinue functies horen erbij. Met (3.41) als Lebesgue-integraal is ze unitair.</p>
<p>De ruimten \(L^p[a,b]\) met \(p\ne2\) zijn niet unitair voor de \(L^p\)-norm: de parallellogramgelijkheid faalt.</p>

<h2>Het begrip orthogonaliteit</h2>
<p>Met het scalair product kan je het begrip loodrecht veralgemenen.</p></div>`);
    add(root, B('definitie', ' 3.3.9: orthogonaliteit', tex`<p>Twee vectoren \(\mathbf x\) en \(\mathbf y\) in een unitaire ruimte \(V\) zijn <b>orthogonaal</b>, genoteerd \(\mathbf x\perp\mathbf y\), als \((\mathbf x,\mathbf y)=0\). Een vector \(\mathbf x\) is orthogonaal op een deelverzameling \(D\) van \(V\), genoteerd \(\mathbf x\perp D\), als \(\mathbf x\) orthogonaal is op alle vectoren van \(D\).</p>${orthogonaalFig()}`));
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
