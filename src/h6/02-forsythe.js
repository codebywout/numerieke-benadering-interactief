/* =====================================================================
   Hoofdstuk 6 · stap 2: De methode van Forsythe in de praktijk (§6.1.4)
   ===================================================================== */
/* ---------- kleine figuren bij de rij van orthogonale veeltermen ---------- */
/* p_k volgt uit de twee vorige */
function h6RecursieFiguur() {
  const vak = (x, y, t, kl) => '<rect x="' + x + '" y="' + y + '" width="84" height="36" rx="9" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>' + h6Tekst(x + 42, y + 23, t, kl);
  const pijl = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => (x2 - 10 * Math.cos(a + d)) + ',' + (y2 - 10 * Math.sin(a + d));
    return h6Lijn(x1, y1, x2, y2, 'stroke:var(--muted);stroke-width:2') + '<polygon points="' + x2 + ',' + y2 + ' ' + p(0.4) + ' ' + p(-0.4) + '" style="fill:var(--muted)"/>';
  };
  return h6Svg(138, 'de veelterm p k volgt uit p k min 1 maal x min alfa k, min beta k maal p k min 2',
    vak(50, 12, 'pₖ₋₂', 'var(--warm)') + vak(50, 84, 'pₖ₋₁', 'var(--accent)') + vak(346, 48, 'pₖ', 'var(--hot)')
    + pijl(136, 30, 342, 60) + pijl(136, 102, 342, 72) + h6Tekst(240, 32, '· (−βₖ)', 'var(--warm)') + h6Tekst(240, 110, '· (x − αₖ)', 'var(--accent)'));
}

/* het voorbeeld: p0 = 1, p1 = x − 2, p2 = (x − 2)² − 2/3 met hun waarden in 1, 2, 3 */
function h6VoorbeeldVeeltermen() {
  const paneel = (x0, titel, g, waarden) => {
    const X = x => x0 + 14 + (x - 1) * 56, Y = v => 80 - v * 36;
    let h = h6Tekst(x0 + 70, 16, titel, 'currentColor') + h6Lijn(X(0.85), Y(0), X(3.15), Y(0), 'stroke:var(--line);stroke-width:1.5')
      + h6Kromme(g, 0.9, 3.1, X, Y, 'stroke:var(--accent);stroke-width:2.5');
    [1, 2, 3].forEach((x, i) => { h += h6Stip(X(x), Y(g(x)), 4.5, 'var(--hot)') + h6Tekst(X(x), 138, x, 'var(--muted)') + h6Tekst(X(x), 158, waarden[i], 'var(--hot)'); });
    return h;
  };
  return h6Svg(166, 'p0 is constant 1, p1 is de rechte x min 2 met waarden min 1, 0, 1 en p2 is een parabool met waarden een derde, min twee derde, een derde',
    paneel(5, 'p₀', () => 1, ['1', '1', '1']) + paneel(170, 'p₁', x => x - 2, ['−1', '0', '1']) + paneel(335, 'p₂', x => (x - 2) ** 2 - 2 / 3, ['⅓', '−⅔', '⅓']));
}

/* α1 is het gewogen zwaartepunt van de x_i */
function h6ZwaartepuntFiguur() {
  const X = x => 150 + (x - 1) * 135;
  const rij = (y, w, a, label) => {
    let h = h6Lijn(X(1) - 20, y, X(3) + 20, y, 'stroke:var(--line);stroke-width:2') + h6Tekst(20, y + 4, label, 'var(--muted)', 'start');
    [1, 2, 3].forEach((x, i) => { h += h6Stip(X(x), y - 4 - 3 * w[i], 3 + 3 * w[i], 'var(--hot)'); });
    return h + '<polygon points="' + X(a) + ',' + (y + 2) + ' ' + (X(a) - 8) + ',' + (y + 15) + ' ' + (X(a) + 8) + ',' + (y + 15) + '" style="fill:var(--accent)"/>'
      + h6Tekst(X(a), y + 30, 'α₁ = ' + String(a).replace('.', ','), 'var(--accent)');
  };
  return h6Svg(158, 'met gelijke gewichten ligt alfa 1 in 2, met een zwaarder derde punt schuift het naar 2,4',
    rij(40, [1, 1, 1], 2, 'w = (1,1,1)') + rij(116, [1, 1, 3], 2.4, 'w = (1,1,3)')
    + h6Tekst(X(1), 154, 'x = 1', 'var(--muted)') + h6Tekst(X(2), 154, '2', 'var(--muted)') + h6Tekst(X(3), 154, '3', 'var(--muted)'));
}

/* het voorbeeld: y0 = 5/3 en y1 = 7/6 + x/2 bij f = (1, 2, 2), met hun residuen */
function h6ResiduGraadFiguur() {
  const paneel = (x0, titel, y, res) => {
    const X = x => x0 + 40 + x * 75, Y = v => 150 - v * 52;
    let h = h6Tekst(x0 + 115, 16, titel, 'currentColor') + h6Lijn(X(-0.3), Y(0), X(2.3), Y(0), 'stroke:var(--line);stroke-width:1.5') + h6Kromme(y, -0.25, 2.25, X, Y, 'stroke:var(--accent);stroke-width:3');
    [1, 2, 2].forEach((f, x) => {
      h += h6Lijn(X(x), Y(f), X(x), Y(y(x)), 'stroke:var(--warm);stroke-width:3') + h6Stip(X(x), Y(f), 5, 'var(--hot)') + h6Tekst(X(x), Y(0) + 18, x, 'var(--muted)')
        + h6Tekst(X(x), Y(0) + 38, res[x], 'var(--warm)');
    });
    return h;
  };
  return h6Svg(196, 'de constante 5/3 laat grotere residuen achter dan de rechte 7/6 plus x/2',
    paneel(0, 'graad 0: y₀ = 5/3', () => 5 / 3, ['−2/3', '1/3', '1/3']) + paneel(245, 'graad 1: y₁ = 7/6 + x/2', x => 7 / 6 + x / 2, ['−1/6', '1/3', '−1/6']));
}

/* (6.15): de coëfficiënten b_kj vormen een driehoek, en ze kunnen groot worden */
function h6DriehoekFiguur() {
  let h = '';
  for (let k = 0; k < 4; k++) {
    h += h6Tekst(118, 30 + k * 34, 'p' + '₀₁₂₃'[k], 'currentColor');
    for (let j = 0; j <= k; j++) h += '<rect x="' + (140 + j * 66) + '" y="' + (12 + k * 34) + '" width="60" height="28" rx="6" style="fill:var(--warm);fill-opacity:.15;stroke:var(--warm);stroke-width:1.5"/>'
      + h6Tekst(170 + j * 66, 31 + k * 34, 'b' + '₀₁₂₃'[k] + '₀₁₂₃'[j], 'var(--warm)');
  }
  return h6Svg(168, 'de coefficienten b k j vormen een driehoek: bij hogere graad komen er steeds meer bij',
    h + h6Tekst(240, 162, 'eerst b uitrekenen, dan in elk punt xᵢ de veelterm evalueren', 'var(--muted)'));
}

/* (6.16): enkel twee kolommen met waarden bewaren; p_k overschrijft p_{k−2} */
function h6OverschrijfFiguur() {
  const kolom = (x, titel, kl, dof) => {
    let h = h6Tekst(x + 37, 16, titel, kl);
    ['x₁', 'x₂', '…', 'x_N'].forEach((t, i) => {
      h += '<rect x="' + x + '" y="' + (26 + i * 30) + '" width="74" height="26" rx="6" style="fill:' + kl + ';fill-opacity:' + (dof ? 0 : 0.15) + ';stroke:' + kl + ';stroke-width:1.5' + (dof ? ';stroke-dasharray:4 3' : '') + '"/>'
        + h6Tekst(x + 37, 44 + i * 30, t === 'x_N' ? 'x<tspan dy="3" font-size="10">N</tspan>' : t, kl);
    });
    return h;
  };
  const pijl = h6Lijn(312, 82, 346, 82, 'stroke:var(--muted);stroke-width:2.5') + '<polygon points="356,82 344,76 344,88" style="fill:var(--muted)"/>';
  return h6Svg(184, 'uit de waarden van p k min 1 en p k min 2 in de punten volgen die van p k; daarna mag p k min 2 overschreven worden',
    kolom(80, 'pₖ₋₂', 'var(--muted)', true) + kolom(200, 'pₖ₋₁', 'var(--accent)') + pijl + kolom(370, 'pₖ', 'var(--hot)')
    + h6Tekst(240, 170, 'pₖ₋₂ is daarna niet meer nodig: pₖ mag op die plaats', 'var(--muted)'));
}

/* herhaalde metingen: weinig spreiding geeft een groot gewicht */
function h6SpreidingFiguur() {
  const X = x => x, Y = v => 90 - v * 38;
  const punt = (x, ruis, s, label, gewicht) => ruis.map((r, i) => h6Stip(X(x - 30 + i * 10), Y(r), 3.5, 'var(--muted)')).join('')
    + h6Lijn(X(x + 45), Y(s), X(x + 45), Y(-s), 'stroke:var(--warm);stroke-width:3') + h6Lijn(X(x + 38), Y(s), X(x + 52), Y(s), 'stroke:var(--warm);stroke-width:3') + h6Lijn(X(x + 38), Y(-s), X(x + 52), Y(-s), 'stroke:var(--warm);stroke-width:3')
    + h6Lijn(X(x - 38), Y(0), X(x + 28), Y(0), 'stroke:var(--accent);stroke-width:2.5') + h6Tekst(x, 160, label, 'currentColor') + h6Tekst(x, 178, gewicht, 'var(--accent)');
  return h6Svg(186, 'metingen met een kleine spreiding liggen dicht bij hun gemiddelde en krijgen een groot gewicht; bij een grote spreiding is het gewicht klein',
    punt(125, [0.15, -0.2, 0.05, 0.2, -0.1, -0.15, 0.05], 0.25, 'kleine spreiding sᵢ', 'groot gewicht wᵢ')
    + punt(350, [1.1, -0.9, 0.3, 1.4, -1.3, -0.5, -0.1], 1.1, 'grote spreiding sᵢ', 'klein gewicht wᵢ')
    + h6Tekst(240, 16, 'metingen in xᵢ: gemiddelde (blauw) en spreiding (oranje)', 'var(--muted)'));
}

/* het voorbeeld: met w = (1, 4, 1) schuift de rechte van 7/6 + x/2 naar 4/3 + x/2 */
function h6GewogenFiguur() {
  const X = x => 90 + x * 115, Y = v => 190 - v * 66;
  let h = h6Lijn(X(-0.4), Y(0), X(2.4), Y(0), 'stroke:var(--line);stroke-width:2')
    + h6Kromme(x => 7 / 6 + x / 2, -0.3, 2.3, X, Y, 'stroke:var(--muted);stroke-width:2.5;stroke-dasharray:6 5') + h6Kromme(x => 4 / 3 + x / 2, -0.3, 2.3, X, Y, 'stroke:var(--accent);stroke-width:3');
  [[0, 1, 1], [1, 2, 4], [2, 2, 1]].forEach(([x, f, w]) => { h += h6Stip(X(x), Y(f), 3 + 1.8 * w, 'var(--hot)') + h6Tekst(X(x), Y(0) + 18, x, 'var(--muted)'); });
  return h6Svg(214, 'met een groter gewicht op het middelste punt schuift de rechte van 7/6 plus x/2 omhoog naar 4/3 plus x/2',
    h + h6Tekst(X(2.3) + 8, Y(4 / 3 + 1.15) - 2, 'met gewichten', 'var(--accent)', 'start') + h6Tekst(X(2.3) + 8, Y(7 / 6 + 1.15) + 12, 'zonder', 'var(--muted)', 'start'));
}

/* het gewicht 1/√(1 − x²) weegt de randen zwaarder */
function h6ChebyshevFiguur() {
  const X = x => 240 + x * 180, Y = v => 130 - v * 30;
  return h6Svg(170, 'het gewicht 1 gedeeld door de wortel van 1 min x kwadraat is klein in het midden en groot aan de randen',
    h6Lijn(X(-1), Y(0), X(1), Y(0), 'stroke:var(--line);stroke-width:2') + h6Kromme(x => 1 / Math.sqrt(1 - x * x), -0.962, 0.962, X, Y, 'stroke:var(--accent);stroke-width:3')
    + h6Tekst(X(-1), 148, '−1', 'var(--muted)') + h6Tekst(X(0), 148, '0', 'var(--muted)') + h6Tekst(X(1), 148, '1', 'var(--muted)')
    + h6Tekst(X(0), Y(1) - 10, 'w = 1/√(1 − x²)', 'var(--accent)') + h6Tekst(240, 166, 'de randen wegen zwaarder', 'var(--muted)'));
}

/* het voorbeeld van (6.16): twee rijen geheugen, p2 komt op de plaats van p0 */
function h6GeheugenFiguur() {
  const rij = (x, y, naam, waarden, kl) => h6Tekst(x - 10, y + 19, naam, kl, 'end') + waarden.map((v, i) => '<rect x="' + (x + i * 42) + '" y="' + y + '" width="38" height="28" rx="6" style="fill:' + kl + ';fill-opacity:.15;stroke:' + kl + ';stroke-width:1.5"/>' + h6Tekst(x + i * 42 + 19, y + 19, v, kl)).join('');
  const pijl = h6Lijn(222, 62, 252, 62, 'stroke:var(--muted);stroke-width:2.5') + '<polygon points="262,62 250,56 250,68" style="fill:var(--muted)"/>';
  return h6Svg(122, 'de rij van p0 wordt overschreven door p2; de rij van p1 blijft staan',
    h6Tekst(127, 16, 'voor', 'var(--muted)') + h6Tekst(372, 16, 'na', 'var(--muted)')
    + rij(65, 28, 'p₀', ['1', '1', '1'], 'var(--muted)') + rij(65, 70, 'p₁', ['−1', '0', '1'], 'var(--accent)') + pijl
    + rij(310, 28, 'p₂', ['⅓', '−⅔', '⅓'], 'var(--hot)') + rij(310, 70, 'p₁', ['−1', '0', '1'], 'var(--accent)')
    + h6Tekst(240, 118, 'p₂ komt op de plaats van p₀', 'var(--muted)'));
}

/* dezelfde fout van 1 is 50 % van de waarde 2, maar 1 % van de waarde 100 */
function h6RelatiefFiguur() {
  const balk = (y, label, fout, procent) => h6Tekst(100, y + 17, label, 'currentColor', 'end')
    + '<rect x="112" y="' + y + '" width="250" height="24" rx="5" style="fill:var(--accent);fill-opacity:.2;stroke:var(--accent);stroke-width:1.5"/>'
    + '<rect x="' + (362 - fout) + '" y="' + y + '" width="' + fout + '" height="24" rx="3" style="fill:var(--warm)"/>' + h6Tekst(374, y + 17, procent, 'var(--warm)', 'start');
  return h6Svg(98, 'een fout van 1 is de helft van de waarde 2 en maar een honderdste van de waarde 100',
    balk(10, 'fᵢ = 2', 125, '50 %') + balk(44, 'fᵢ = 100', 2.5, '1 %') + h6Tekst(237, 90, 'oranje: een fout van 1, op de schaal van fᵢ', 'var(--muted)'));
}

lessons.push({
  id: 'h6-forsythe', title: 'De methode van Forsythe',
  lead: 'Hoe werkt de methode van Forsythe in de praktijk? Je bouwt de orthogonale veeltermen met een drietermsrecursie en bewaart enkel hun waarden in de meetpunten. De coëfficiënten bereken je uit het residu, en de gewichten kies je volgens de meetfouten.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het bepalen van de rij van orthogonale veeltermen</h2>
<p>Neem een rij veeltermen \(p_0(x),p_1(x),p_2(x),\ldots\) van opeenvolgende graad. Ze staan orthogonaal op elkaar voor de som over de punten \(x_1,\ldots,x_N\). Ze hebben dus alle eigenschappen van §4.2, met het discrete scalair product (6.1). Zo staat elke \(p_k\) orthogonaal op alle veeltermen van lagere graad. De recursie wordt nu</p>
$$\begin{aligned}&p_{-1}(x)\equiv0,\qquad p_0(x)\equiv\lambda_0,\\&p_k(x)=\lambda_k\bigl((x-\alpha_k)p_{k-1}(x)-\beta_kp_{k-2}(x)\bigr)\\&\qquad\text{voor}\quad k=1,2,\ldots\end{aligned} \tag{6.11}$$
<p>met</p>
$$\begin{aligned}&\alpha_k=\frac{\sum_{i=1}^Nw_ix_ip_{k-1}(x_i)^2}{\sum_{i=1}^Nw_ip_{k-1}(x_i)^2}\quad\text{en}\\&\beta_k=\frac{\sum_{i=1}^Nw_ix_ip_{k-1}(x_i)p_{k-2}(x_i)}{\sum_{i=1}^Nw_ip_{k-2}(x_i)^2}.\end{aligned} \tag{6.12}$$
<p>Dat zijn de formules van Stelling 4.2.3 uit §4.2 met \((f,g)=\sum_iw_if_ig_i\). Zo is \(\alpha_k=(xp_{k-1},p_{k-1})/(p_{k-1},p_{k-1})\) en \(\beta_k=(xp_{k-1},p_{k-2})/(p_{k-2},p_{k-2})\). Per veelterm \(p_k\) moet je maar 3 sommen berekenen. De noemer van \(\beta_k\) is immers ook de noemer van \(\alpha_{k-1}\). Die heb je dus al. De \(\lambda_k\) mag je vrij kiezen om de veeltermen op een of andere manier te normaliseren. Meestal neemt men ze monisch, dus \(\lambda_k=1\).</p>
${h6RecursieFiguur()}
<p>Een voorbeeld met de hand. Neem \(x_i=1,2,3\), \(w_i=1\) en monische veeltermen. Dan is \(p_0=1\) en \(\alpha_1=\tfrac{1+2+3}{3}=2\). Dus \(p_1=x-2\), met waarden \(-1,0,1\). Verder is</p>
$$\begin{aligned}&\beta_2=\frac{1\cdot(-1)+2\cdot0+3\cdot1}{3}=\frac23\quad\text{en}\\&\alpha_2=\frac{1\cdot1+2\cdot0+3\cdot1}{1+0+1}=2.\end{aligned}$$
<p>Dus \(p_2=(x-2)^2-\tfrac23\), met waarden \(\tfrac13,-\tfrac23,\tfrac13\). Controleer. \((p_0,p_1)=-1+0+1=0\), \((p_0,p_2)=\tfrac13-\tfrac23+\tfrac13=0\) en \((p_1,p_2)=-\tfrac13+0+\tfrac13=0\). Met \(w=(1,1,3)\) zou \(\alpha_1=\tfrac{1+2+9}{5}=\tfrac{12}5\) zijn. Het zware punt \(x=3\) trekt \(\alpha_1\) naar rechts.</p>
${h6VoorbeeldVeeltermen()}
${h6ZwaartepuntFiguur()}
<h2>Het bepalen van de benadering</h2>
<p>Volgens (4.7) is de discrete benadering</p>
$$y_n(x)=\sum_{k=0}^na_kp_k(x)\quad\text{met}\quad a_k=\frac{\sum_{i=1}^Nw_ip_k(x_i)f_i}{\sum_{i=1}^Nw_ip_k(x_i)^2}. \tag{6.13}$$
<p>De teller van \(a_k\) is nieuw. De noemer is die van \(\alpha_{k+1}\). Per graad \(k\) moet je dus in totaal maar drie sommen opbouwen.</p>
<p>Voor grote \(k\) kunnen de waarden \(p_k(x_i)\) vrij groot worden, met afwisselend teken. Fouten op de \(f_i\) planten zich dan sterk voort. Daarom vervangt men (6.13) door</p>
$$\begin{aligned}a_k&=\frac{\sum_{i=1}^Nw_ip_k(x_i)\Bigl(f_i-\sum_{j=0}^{k-1}a_jp_j(x_i)\Bigr)}{\sum_{i=1}^Nw_ip_k(x_i)^2}\\&=\frac{\sum_{i=1}^Nw_ip_k(x_i)\,r_{k-1,i}}{\sum_{i=1}^Nw_ip_k(x_i)^2}.\end{aligned} \tag{6.14}$$
<p>Hier is \(r_{k-1,i}\) het residu van de benadering van graad \(k-1\) in \(x_i\). In theorie is dit hetzelfde als (6.13). De extra term in de teller is immers</p>
$$\sum_{i=1}^Nw_ip_k(x_i)\sum_{j=0}^{k-1}a_jp_j(x_i)=\sum_{j=0}^{k-1}a_j\,(p_k,p_j)=0,$$
<p>want \(p_k\) staat orthogonaal op \(p_0,\ldots,p_{k-1}\). In de praktijk geeft (6.14) betere resultaten. De residuen \(r_{k-1,i}\) worden kleiner met toenemende \(k\). Zo daalt de invloed van afrondingsfouten sterk.</p>
<p>Een voorbeeld. Neem \(x_i=0,1,2\), \(f_i=1,2,2\) en \(w_i=1\). Dan is \(p_0=1\), \(\alpha_1=1\) en \(p_1=x-1\), met waarden \(-1,0,1\). Uit (6.13) volgt \(a_0=\tfrac{1+2+2}{3}=\tfrac53\). Het residu is dan \(r_0=\bigl(-\tfrac23,\tfrac13,\tfrac13\bigr)\). Met (6.14) is \(a_1=\tfrac{2/3+1/3}{2}=\tfrac12\). Dus \(y_1=\tfrac53+\tfrac12(x-1)=\tfrac76+\tfrac12x\). Dat is dezelfde rechte als in de vorige les, zonder een stelsel op te lossen.</p>
${h6ResiduGraadFiguur()}
<h2>Het bewaren van de orthogonale veeltermen</h2>
<p>Om de benadering op te bouwen, moet je de veeltermen \(p_k\) ergens bijhouden. Dat kan op twee manieren.</p>
<p><b>Manier 1: de coëfficiënten bewaren.</b> Je schrijft elke veelterm uit in machten van \(x\).</p>
$$p_k(x)=b_{k0}+b_{k1}x+\cdots+b_{kk}x^k. \tag{6.15}$$
${h6DriehoekFiguur()}
<p>De \(b_{kj}\) vind je door (6.15) in te vullen in de recursie (6.11) en de coëfficiënten van gelijke machten van \(x\) aan elkaar gelijk te stellen. Dat heeft twee nadelen.</p>
<ul><li>De formules voor \(\alpha_k\), \(\beta_k\) en \(a_k\) hebben enkel de waarden \(p_k(x_i)\) nodig. Je moet elke veelterm dus nog in alle \(N\) punten evalueren. Dat is veel extra rekenwerk.</li>
<li>De \(b_{kj}\) kunnen groot worden. Dan wordt het rekenen instabiel.</li></ul>
<p><b>Manier 2: de waarden bewaren.</b> Dit is het voorstel van Forsythe. Je houdt van elke veelterm enkel de waarden in de punten bij. De nieuwe waarden volgen rechtstreeks uit de twee vorige, met de recursie in elk punt \(i=1,\ldots,N\).</p>
$$p_k(x_i)=\lambda_k\bigl((x_i-\alpha_k)p_{k-1}(x_i)-\beta_kp_{k-2}(x_i)\bigr) \tag{6.16}$$
${h6OverschrijfFiguur()}
<p><b>Een voorbeeld.</b> Neem weer \(x_i=1,2,3\) met \(\alpha_2=2\) en \(\beta_2=\tfrac23\). Met (6.16) is, punt per punt, \(p_2(x_i)=(x_i-2)\,p_1(x_i)-\tfrac23\,p_0(x_i)\).</p>
$$p_2:\ \bigl(\tfrac13,\,-\tfrac23,\,\tfrac13\bigr).$$
<p>Voor \(p_3\) heb je enkel \(p_1\) en \(p_2\) nodig. Je bewaart dus altijd maar twee rijen van \(N\) getallen.</p>
${h6GeheugenFiguur()}
<p>Wil je \(y_n\) in een nieuw punt, gebruik dan het schema van Smith (§4.3.2) met \(a_k\), \(\alpha_k\) en \(\beta_k\). De cursus schrijft (6.16) zonder de buitenste haakjes; met \(\lambda_k=1\) maakt dat niets uit.</p>
<h2>Keuze van de gewichten</h2>
<p>De gewichten \(w_i\) kan je op statistische gronden kiezen. Stel dat je \(f_i\) in \(x_i\) niet één keer meet, maar \(m\) keer. Die metingen zijn toevallige waarden uit een statistische verdeling. Je krijgt waarden \(f_{i,k}\) met gemiddelde \(f_i\) en spreiding \(s_i\).</p>
$$f_i=\sum_{k=1}^mf_{i,k}/m\quad\text{en}\quad s_i=\sqrt{\sum_{k=1}^m(f_{i,k}-f_i)^2/(m-1)}. \tag{6.17}$$
<p>Men kan aantonen dat je een soort statistisch optimale benadering krijgt als</p>
$$w_i=1/s_i^2. \tag{6.18}$$
${h6SpreidingFiguur()}
<p>Een nauwkeurig punt heeft een kleine spreiding en dus een groot gewicht. Meestal berekent het programma de \(s_i^2\) niet zelf. De experimentator geeft ze op. Vaak kent die ze vooraf, door de apparatuur te testen.</p>
<p>Een voorbeeld. Neem \((0,1)\), \((1,2)\), \((2,2)\) met \(s_i^2=1\), \(0.25\) en \(1\). Dan is \(w=(1,4,1)\). Het normaalstelsel voor een rechte wordt \(6c_0+6c_1=11\) en \(6c_0+8c_1=12\). Dus \(c_1=\tfrac12\) en \(c_0=\tfrac43\). Zonder gewichten was \(c_0=\tfrac76\). De rechte schuift op naar het betrouwbare middelste punt.</p>
${h6GewogenFiguur()}
<p>Ken je het statistische gedrag van de apparatuur niet, dan neem je bijvoorbeeld alle \(w_i=1\). Wil je een gelijkmatiger verloop van de fout over het interval, dan kan je bijvoorbeeld \(w_i=(1-x_i^2)^{-1/2}\) nemen. Je moet de punten dan wel eerst naar \([-1,1]\) herleiden. Dat gewicht hoort bij de Chebyshev-veeltermen uit hoofdstuk 4.</p>
${h6ChebyshevFiguur()}
<p><b>Relatieve fouten.</b> Een fout van \(1\) is veel bij \(f_i=2\), maar weinig bij \(f_i=100\).</p>
${h6RelatiefFiguur()}
<p>Telt de fout tegenover de waarde zelf, dan deel je elke fout door \(f_i\).</p>
$$\sum_{i=1}^Nw_i\left(\frac{f_i-y_n(x_i)}{f_i}\right)^2. \tag{6.19}$$
<p>Dat is een gewone kleinste-kwadratenbenadering met nieuwe gewichten. Kleine waarden wegen dus zwaarder.</p>
$$w_i^\star=w_i/f_i^2. \tag{6.20}$$
<p>Bij \(f_i=0\) kan je niet delen. Heeft de functie een nulpunt \(z\), eis dan \(y_n(z)=0\), bijvoorbeeld met \(y_n(x)=(x-z)\,q(x)\).</p></div>`);
    ui.quiz(root, { q: 'Waarom berekent men aₖ beter met het residu r_{k−1} dan met f?',
      opts: ['Het is goedkoper', 'Het residu wordt kleiner met k, dus de afrondingsfouten ook', 'De formule met f is fout'], correct: 1,
      why: 'Theoretisch geven beide hetzelfde (pₖ ⊥ p₀, …, pₖ₋₁). Numeriek vermijdt de residuvorm dat grote, wisselende pₖ(xᵢ) vermenigvuldigd worden met de volle fᵢ, zoals bij gewijzigde Gram-Schmidt.' });
  },
});
