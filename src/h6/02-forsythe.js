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

/* (6.14): elke coëfficiënt komt uit het residu van de vorige benadering */
function h6ResiduStappenFiguur() {
  const vak = (x, t, onder, kl) => '<rect x="' + x + '" y="24" width="92" height="38" rx="9" style="fill:none;stroke:' + kl + ';stroke-width:2.5"/>' + h6Tekst(x + 46, 48, t, kl) + h6Tekst(x + 46, 80, onder, 'var(--muted)');
  const pijl = x => h6Lijn(x, 43, x + 26, 43, 'stroke:var(--muted);stroke-width:2') + '<polygon points="' + (x + 34) + ',43 ' + (x + 24) + ',38 ' + (x + 24) + ',48" style="fill:var(--muted)"/>';
  return h6Svg(110, 'uit het residu van graad k min 1 volgt de coefficient a k, daarmee het nieuwe residu van graad k',
    vak(20, 'rₖ₋₁', 'oud residu', 'var(--warm)') + pijl(120) + vak(194, 'aₖ', 'met (6.14)', 'var(--accent)') + pijl(294) + vak(368, 'rₖ', 'rₖ₋₁ − aₖpₖ', 'var(--hot)')
    + h6Tekst(240, 104, 'daarna opnieuw, met k + 1', 'var(--muted)'));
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
${h6ResiduStappenFiguur()}
<p>Een voorbeeld. Neem \(x_i=0,1,2\), \(f_i=1,2,2\) en \(w_i=1\). Dan is \(p_0=1\), \(\alpha_1=1\) en \(p_1=x-1\), met waarden \(-1,0,1\). Uit (6.13) volgt \(a_0=\tfrac{1+2+2}{3}=\tfrac53\). Het residu is dan \(r_0=\bigl(-\tfrac23,\tfrac13,\tfrac13\bigr)\). Met (6.14) is \(a_1=\tfrac{2/3+1/3}{2}=\tfrac12\). Dus \(y_1=\tfrac53+\tfrac12(x-1)=\tfrac76+\tfrac12x\). Dat is dezelfde rechte als in de vorige les, zonder een stelsel op te lossen.</p>
${h6ResiduGraadFiguur()}
<h2>Het bewaren van de orthogonale veeltermen</h2>
<p>Je zou de orthogonale veeltermen kunnen schrijven als</p>
$$p_k(x)=b_{k0}+b_{k1}x+\cdots+b_{kk}x^k. \tag{6.15}$$
${h6DriehoekFiguur()}
<p>De \(b_{kj}\) vind je door (6.15) in te vullen in de recursie (6.11). Je rangschikt het rechterlid naar machten van \(x\) en stelt de coëfficiënten van gelijke machten links en rechts gelijk. Maar de formules voor \(\alpha_k\), \(\beta_k\) en \(a_k\) hebben enkel de waarden van de veeltermen in de punten \(x_i\) nodig. Met (6.15) moet je de veeltermen dus in al die punten evalueren. Dat vraagt enorm veel rekenwerk en geeft numerieke problemen. Je mag immers grote coëfficiënten \(b_{kj}\) verwachten, en die maken het rekenen instabiel.</p>
<p>Forsythe stelde daarom voor om niet de \(b_{kj}\) te bewaren, maar de waarden van \(p_k\) in de punten \(x_i\). Die volgen rechtstreeks uit \(p_{k-1}(x_i)\) en \(p_{k-2}(x_i)\) met de recursie</p>
$$p_k(x_i)=\lambda_k\bigl((x_i-\alpha_k)p_{k-1}(x_i)-\beta_kp_{k-2}(x_i)\bigr) \tag{6.16}$$
${h6OverschrijfFiguur()}
<p>voor \(i=1,\ldots,N\). De cursus schrijft (6.16) zonder de buitenste haakjes. Met \(\lambda_k=1\) maakt dat niets uit. Je bewaart enkel \(p_{k-1}(x_i)\) en \(p_{k-2}(x_i)\). Zodra \(p_k(x_i)\) berekend is, mag je \(p_{k-2}(x_i)\) overschrijven. Die heb je niet meer nodig. Dat spaart veel tijd, zeker voor grote \(n\), en het rekenen wordt stabieler. Wil je \(y_n\) later in een nieuw punt kennen, dan gebruik je het rekenschema van Smith (§4.3.2) met de \(a_k\), \(\alpha_k\) en \(\beta_k\).</p>
<h2>Keuze van de gewichten</h2>
<p>De gewichten \(w_i\) kan je op statistische gronden kiezen. Stel dat je \(f_i\) in \(x_i\) niet één keer meet, maar \(m\) keer. Die metingen zijn toevallige waarden uit een statistische verdeling. Je krijgt waarden \(f_{i,k}\) met gemiddelde \(f_i\) en spreiding \(s_i\).</p>
$$f_i=\sum_{k=1}^mf_{i,k}/m\quad\text{en}\quad s_i=\sqrt{\sum_{k=1}^m(f_{i,k}-f_i)^2/(m-1)}. \tag{6.17}$$
<p>Men kan aantonen dat je een soort statistisch optimale benadering krijgt als</p>
$$w_i=1/s_i^2. \tag{6.18}$$
<p>Een nauwkeurig punt heeft een kleine spreiding en dus een groot gewicht. Meestal berekent het programma de \(s_i^2\) niet zelf. De experimentator geeft ze op. Vaak kent die ze vooraf, door de apparatuur te testen.</p>
<p>Een voorbeeld. Neem \((0,1)\), \((1,2)\), \((2,2)\) met \(s_i^2=1\), \(0.25\) en \(1\). Dan is \(w=(1,4,1)\). Het normaalstelsel voor een rechte wordt \(6c_0+6c_1=11\) en \(6c_0+8c_1=12\). Dus \(c_1=\tfrac12\) en \(c_0=\tfrac43\). Zonder gewichten was \(c_0=\tfrac76\). De rechte schuift op naar het betrouwbare middelste punt.</p>
<p>Ken je het statistische gedrag van de apparatuur niet, dan neem je bijvoorbeeld alle \(w_i=1\). Wil je een gelijkmatiger verloop van de fout over het interval, dan kan je bijvoorbeeld \(w_i=(1-x_i^2)^{-1/2}\) nemen. Je moet de punten dan wel eerst naar \([-1,1]\) herleiden. Dat gewicht hoort bij de Chebyshev-veeltermen uit hoofdstuk 4.</p>
<p>In sommige toepassingen tellen de relatieve fouten. Dan wil je</p>
$$\sum_{i=1}^Nw_i\left(\frac{f_i-y_n(x_i)}{f_i}\right)^2 \tag{6.19}$$
<p>minimaliseren. Dat doe je met een gewone, absolute kleinste-kwadratenbenadering met de gewijzigde gewichten</p>
$$w_i^\star=w_i/f_i^2. \tag{6.20}$$
<p>Breng de noemer \(f_i^2\) gewoon bij het gewicht. Dan staat er \(\sum_iw_i^\star\bigl(f_i-y_n(x_i)\bigr)^2\). Dat lukt niet als één of meer \(f_i\) nul zijn. Wil je zo een benadering voor een functie met een nulpunt in het interval, dan moet je eisen dat de benadering in de nulpunten van \(f\) ook nul is.</p></div>`);
    ui.quiz(root, { q: 'Waarom berekent men aₖ beter met het residu r_{k−1} dan met f?',
      opts: ['Het is goedkoper', 'Het residu wordt kleiner met k, dus de afrondingsfouten ook', 'De formule met f is fout'], correct: 1,
      why: 'Theoretisch geven beide hetzelfde (pₖ ⊥ p₀, …, pₖ₋₁). Numeriek vermijdt de residuvorm dat grote, wisselende pₖ(xᵢ) vermenigvuldigd worden met de volle fᵢ, zoals bij gewijzigde Gram-Schmidt.' });
  },
});
