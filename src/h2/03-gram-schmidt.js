/* =====================================================================
   Hoofdstuk 2 · stap 3: QR-factorisatie en Gram-Schmidt (§2.3.1–2.3.2)
   ===================================================================== */
/* Figuur bij de geneste basis: a_k is een trap van r_1k q_1, r_2k q_2, ... en ligt in <q_1,...,q_k> */
const nestFig = (fig) => {
  fig.innerHTML = '<div class="controls"></div><div class="nest-svg"></div>';
  const out = fig.children[1];
  const S = 70; // schuine projectie: q₁ naar rechts, q₂ schuin naar achter, q₃ omhoog
  const P = ([x, y, z]) => [52 + S * (x + 0.55 * y), 186 - S * (0.38 * y + z)];
  const R = [
    [2.4, 0, 0],
    [1.5, 1.7, 0],
    [1.4, 1.1, 1.5],
  ];
  const COL = ["var(--accent)", "var(--warm)", "var(--ok)"];
  const sub = "₁₂₃";
  const f = (a) => a.map((z) => z.toFixed(1)).join(",");
  const arrow = (a, b, col, w, dash) => {
    const [x1, y1] = P(a),
      [x2, y2] = P(b),
      g = Math.atan2(y2 - y1, x2 - x1),
      L = 9 + w,
      h = 3.5 + w * 0.6;
    const ex = x2 - L * Math.cos(g),
      ey = y2 - L * Math.sin(g);
    return (
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" style="stroke:${col};stroke-width:${w};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>` +
      `<polygon points="${f([x2, y2])} ${f([ex - h * Math.sin(g), ey + h * Math.cos(g)])} ${f([ex + h * Math.sin(g), ey - h * Math.cos(g)])}" style="fill:${col}"/>`
    );
  };
  const txt = (p, t, col, dx = 0, dy = 0, an = "middle", it) => {
    const [x, y] = P(p);
    return `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}" style="fill:${col};font-size:14px${it ? ";font-style:italic" : ""}">${t}</text>`;
  };
  const draw = (k) => {
    let s = "";
    const T = "color-mix(in srgb, var(--accent) 14%, transparent)";
    // de deelruimte <q_1,...,q_k>
    if (k === 1)
      s += (() => {
        const [x1, y1] = P([-0.4, 0, 0]),
          [x2, y2] = P([2.8, 0, 0]);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${T};stroke-width:14;stroke-linecap:round"/>`;
      })();
    if (k >= 2)
      s += `<polygon points="${[
        [-0.4, -0.4, 0],
        [2.8, -0.4, 0],
        [2.8, 2.1, 0],
        [-0.4, 2.1, 0],
      ]
        .map((q) => f(P(q)))
        .join(
          " ",
        )}" style="fill:${k === 2 ? T : "var(--surface-2)"};stroke:var(--line);stroke-width:1"/>`;
    // assen en de vectoren q_i (lengte 1)
    const ax = [
      [2.8, 0, 0],
      [0, 2.2, 0],
      [0, 0, 2.0],
    ];
    ax.forEach((e, i) => {
      const [x1, y1] = P([0, 0, 0]),
        [x2, y2] = P(e);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--line);stroke-width:1;${i >= k ? "stroke-dasharray:3 4" : ""}"/>`;
    });
    ax.forEach((e, i) => {
      const u = e.map((z) => z && 1);
      s += arrow([0, 0, 0], u, "var(--muted)", 1.6);
      s += txt(
        u,
        "q" + sub[i],
        "var(--muted)",
        [-4, -12, -12][i],
        [-9, -8, 4][i],
        "middle",
        true,
      );
    });
    // de trap r_1k q_1 + r_2k q_2 + ...
    const a = R[k - 1];
    let cur = [0, 0, 0];
    for (let i = 0; i < k; i++) {
      if (k === 1) break; // bij a₁ toont een maatlijn r₁₁ (zie onder)
      const nxt = cur.slice();
      nxt[i] = a[i];
      s += arrow(cur, nxt, COL[i], 2.4, "6 4");
      const mid = cur.map((z, j) => (z + nxt[j]) / 2);
      s += txt(
        mid,
        "r" + sub[i] + sub[k - 1],
        COL[i],
        [0, 8, 8][i],
        [19, 12, 5][i],
        i ? "start" : "middle",
        true,
      );
      cur = nxt;
    }
    // a_k zelf
    s += arrow([0, 0, 0], a, "var(--ink)", 3);
    s += txt(a, "a" + sub[k - 1], "var(--ink)", 8, -6, "start", true);
    if (k === 1) {
      // r₁₁ is de lengte van a₁, q₁ heeft lengte 1: maatlijn onder de as, q₁ bovenop a₁
      const [x1, y1] = P([0, 0, 0]),
        [x2] = P(a),
        y = y1 + 16;
      s +=
        `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:${COL[0]};stroke-width:1.5"/>` +
        [x1, x2]
          .map(
            (x) =>
              `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}" style="stroke:${COL[0]};stroke-width:1.5"/>`,
          )
          .join("") +
        `<text x="${(x1 + x2) / 2}" y="${y + 21}" text-anchor="middle" style="fill:${COL[0]};font-size:14px;font-style:italic">r₁₁</text>`;
      s +=
        arrow([0, 0, 0], [1, 0, 0], "var(--surface)", 4.5) +
        arrow([0, 0, 0], [1, 0, 0], "var(--muted)", 1.8);
    }
    const lab = ["⟨q₁⟩", "⟨q₁, q₂⟩", "⟨q₁, q₂, q₃⟩"][k - 1];
    s += `<text x="12" y="18" style="fill:var(--muted);font-size:13px">a${sub[k - 1]} ligt in ${lab}</text>`;
    out.innerHTML = `<svg viewBox="0 0 340 ${k === 1 ? 228 : 208}" width="100%" role="img" aria-label="a${sub[k - 1]} is de som van ${k} stukken langs q₁ tot q${sub[k - 1]}">${s}</svg>`;
  };
  ui.select(
    fig.children[0],
    [
      { v: 1, t: "a₁" },
      { v: 2, t: "a₂" },
      { v: 3, t: "a₃" },
    ],
    (v) => draw(+v),
    2,
  );
  draw(2);
};

lessons.push({
  id: "h2-gram-schmidt",
  title: "QR-factorisatie en Gram-Schmidt",
  lead: "Hoe maak je van een scheve basis een orthonormale? Met Gram-Schmidt trek je van elke nieuwe kolom de stukken langs de vorige richtingen af. Dat geeft een QR-factorisatie. In eindige precisie verliest de klassieke versie wel orthogonaliteit.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je hebt een paar basisvectoren die scheef op elkaar staan. Je wil loodrechte vectoren die dezelfde ruimte opspannen. Neem de eerste vector en maak hem lengte 1. Neem de tweede vector en trek het stuk af dat langs de eerste richting ligt. Wat overblijft, staat loodrecht op de eerste. Maak het lengte 1. Zo ga je verder met elke volgende vector.</p>
<p>De getallen die je onderweg aftrekt, vormen een bovendriehoeksmatrix \(R\). De loodrechte vectoren vormen een matrix \(Q\). Samen is \(A=QR\). Dat heet de QR-factorisatie. Ze is een van de belangrijkste ontbindingen van de numerieke lineaire algebra.</p>

<h2>Orthogonalisatieprocedures</h2>
<p>De eerste les toonde waarom een orthogonale basis belangrijk is. Deze les en de volgende twee leggen uit hoe je een orthonormale basis opstelt. Eerst zie je het verband tussen een geneste orthogonale basis en de QR-factorisatie. Daarna komen drie algoritmes, Gram-Schmidt, Givens-rotaties en Householder-transformaties.</p>

<h2>Relatie met de QR-factorisatie</h2>
<p>Vertrek van een basis \(a_1,\ldots,a_n\) van een \(n\)-dimensionale deelruimte van \(\mathbb{C}^m\), en zet die in de \(m\times n\)-matrix \(A=[a_1\ a_2\ \ldots\ a_n]\). Je wil die basis vervangen door een orthonormale basis \(q_1,\ldots,q_n\). Bovendien moet de basis <b>genest</b> zijn, in deze betekenis.</p>
$$\begin{aligned}\langle a_1\rangle&=\langle q_1\rangle\\\langle a_1,a_2\rangle&=\langle q_1,q_2\rangle\\\langle a_1,a_2,a_3\rangle&=\langle q_1,q_2,q_3\rangle\\&\;\;\vdots\\\langle a_1,a_2,\ldots,a_n\rangle&=\langle q_1,q_2,\ldots,q_n\rangle\end{aligned} \tag{2.17}$$
<p>Daaruit volgt dat \(a_1\) in de ruimte ligt die \(q_1\) opspant, dat \(a_2\) in de ruimte ligt die \(q_1\) en \(q_2\) opspannen, enzovoort.</p>
$$\begin{aligned}a_1&=r_{11}q_1\\a_2&=r_{12}q_1+r_{22}q_2\\a_3&=r_{13}q_1+r_{23}q_2+r_{33}q_3\\&\;\;\vdots\\a_n&=r_{1n}q_1+r_{2n}q_2+\cdots+r_{nn}q_n\end{aligned}$$
<figure class="fig-plot qr-nest" style="max-width:420px;margin-left:0"></figure>
<p>In matrixvorm wordt dat</p>
$$A=[q_1\ q_2\ \ldots\ q_n]\begin{bmatrix}r_{11}&r_{12}&r_{13}&\cdots&r_{1n}\\0&r_{22}&r_{23}&\cdots&r_{2n}\\0&0&r_{33}&\cdots&r_{3n}\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&r_{nn}\end{bmatrix}:=\hat Q\hat R, \tag{2.18}$$
<p>met \(\hat Q\in\mathbb{C}^{m\times n}\) en \(\hat R\in\mathbb{C}^{n\times n}\). Die ontbinding heet de <b>onvolledige QR-factorisatie</b> van \(A\). Er geldt</p>
$$\hat Q^*\hat Q=I_n. \tag{2.19}$$
<p>Voor \(m\ne n\) is \(\hat Q\) geen unitaire matrix, want ze is niet vierkant. Ze heeft wel orthonormale kolommen. Verderop in deze les zie je constructief dat de onvolledige QR-factorisatie uniek is als je het argument van de diagonaalelementen van \(\hat R\) vastlegt. Bij een reële matrix met reële factoren leg je het teken vast.</p>
<p><b>Opmerking 2.1.</b> Omdat \(a_1,\ldots,a_n\) een basis is, heeft \(A\) volle kolomrang. Vertrek je van een matrix \(A\) die geen volle kolomrang heeft, dan kan je niet aan (2.17) voldoen. Een factorisatie van de vorm (2.18) en (2.19) bestaat dan nog wel. De rang van \(\hat R\) is dan gelijk aan de rang van \(A\).</p>

<h2>De volledige QR-factorisatie</h2>
<p>Breid \(\hat Q\) uit met \(m-n\) kolommen \(q_{n+1},q_{n+2},\ldots,q_m\) die orthonormaal zijn op de kolommen van \(\hat Q\). Dan krijg je een unitaire matrix</p>
$$Q=[q_1\ \ldots\ q_n\ q_{n+1}\ \ldots\ q_m]=[\hat Q\ \ q_{n+1}\ \ldots\ q_m].$$
<p>Breid tegelijk \(\hat R\) uit met \(m-n\) nulrijen.</p>
$$R=\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1n}\\0&r_{22}&\cdots&r_{2n}\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&r_{nn}\\0&0&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&0\end{bmatrix}=\begin{bmatrix}\hat R\\0\end{bmatrix} \tag{2.20}$$
<p>Zo krijg je een <b>volledige QR-factorisatie</b> van \(A\),</p>
$$A=QR, \tag{2.21}$$
<p>met \(Q\) een unitaire \(m\times m\)-matrix en \(R\) een \(m\times n\)-bovendriehoeksmatrix. De extra kolommen van \(Q\) worden vermenigvuldigd met de nulrijen van \(R\), dus ze veranderen het product niet.</p>
<p>Vertrek je van een reële matrix \(A\), dan kan je \(Q\) en \(R\) reëel kiezen. De algoritmes in deze en de volgende lessen geven dan een factorisatie in reële matrices. De matrix \(Q\) voldoet dan aan \(Q^TQ=I\). Ze is een orthogonale matrix.</p>

<h2>Gram-Schmidt orthogonalisatie</h2>
<p>Begin met een algebraïsche afleiding. Je kent de kolommen \(a_1,\ldots,a_n\) van \(A\). Je zoekt de kolommen \(q_1,\ldots,q_n\) van \(\hat Q\) en de getallen \(r_{ij}\) van \(\hat R\). Je doet dat kolom per kolom, van links naar rechts. In stap \(j\) bereken je \(q_j\) en de \(j\)-de kolom van \(\hat R\), dus \(r_{1j},\ldots,r_{jj}\). Je gebruikt daarvoor enkel \(a_j\) en de vectoren \(q_1,\ldots,q_{j-1}\) die je al hebt.</p>
<p><b>Stap 1.</b> De eerste vergelijking zegt \(a_1=r_{11}q_1\). De vector \(q_1\) heeft dus dezelfde richting als \(a_1\), en hij moet lengte 1 hebben. Neem van beide kanten de norm. Dan is \(\|a_1\|_2=r_{11}\|q_1\|_2=r_{11}\). Je vindt</p>
$$r_{11}=\|a_1\|_2,\qquad q_1=\frac{a_1}{r_{11}}.$$
<p><b>Stap \(j\).</b> Stel dat je \(q_1,q_2,\ldots,q_{j-1}\) en de eerste \(j-1\) kolommen van \(\hat R\) al kent. De \(j\)-de vergelijking is</p>
$$a_j=r_{1j}q_1+r_{2j}q_2+\cdots+r_{j-1,j}q_{j-1}+r_{jj}q_j.$$
<p>Hierin ken je \(a_j\) en \(q_1,\ldots,q_{j-1}\). De getallen \(r_{1j},\ldots,r_{jj}\) en de vector \(q_j\) ken je nog niet. Je vindt ze in twee delen.</p>
<p><i>Eerst de getallen \(r_{ij}\) met \(i\lt j\).</i> Vermenigvuldig beide kanten links met \(q_i^*\). De vectoren \(q_k\) zijn orthonormaal, dus \(q_i^*q_i=1\) en \(q_i^*q_k=0\) voor \(k\ne i\). Van de hele som blijft één term over.</p>
$$q_i^*a_j=\sum_{k=1}^{j}r_{kj}\,q_i^*q_k=r_{ij}.$$
<p>Zo is \(r_{ij}=q_i^*a_j\). Dat is de component van \(a_j\) langs \(q_i\).</p>
<p><i>Dan de vector \(q_j\) en het getal \(r_{jj}\).</i> Breng de termen die je nu kent naar de andere kant. Wat overblijft, noem je \(v_j\).</p>
$$r_{jj}q_j=a_j-r_{1j}q_1-r_{2j}q_2-\cdots-r_{j-1,j}q_{j-1}:=v_j.$$
<p>Het rechterlid kan je uitrekenen. Het is \(a_j\) waarvan je de stukken langs \(q_1,\ldots,q_{j-1}\) hebt afgetrokken. Je kent \(q_j\) dus op een constante na. Hij heeft de richting van \(v_j\), en je weet dat \(\|q_j\|_2=1\). Neem zoals in stap 1 de norm van beide kanten. Dat geeft</p>
$$r_{jj}=\|v_j\|_2,\qquad q_j=\frac{v_j}{r_{jj}}.$$
<p>Stap 1 is gewoon het geval \(j=1\). Daar valt er niets af te trekken, en is \(v_1=a_1\).</p>
<p>Herhaal dit voor \(j=1,2,\ldots,n\). Dat geeft Algoritme 1. Regel 2 begint met \(v_j=a_j\). De regels 3 tot 6 berekenen telkens \(r_{ij}\) en trekken het stuk \(r_{ij}q_i\) af. De regels 7 en 8 normaliseren wat overblijft.</p></div>`,
    );
    nestFig(root.querySelector(".qr-nest"));
    root.appendChild(
      ui.algo("Algoritme 1 · Klassiek Gram-Schmidt", [
        "for j = 1 to n do",
        "    vⱼ = aⱼ",
        "    for i = 1 to j − 1 do",
        "        rᵢⱼ = qᵢ* aⱼ",
        "        vⱼ = vⱼ − rᵢⱼ qᵢ",
        "    end for",
        "    rⱼⱼ = ‖vⱼ‖₂",
        "    qⱼ = vⱼ / rⱼⱼ",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><h3>Meetkundige betekenis</h3>
<p>Noem \(Q_j=[q_1,\ldots,q_j]\). In de \(j\)-de stap van de buitenste lus bouwt het algoritme \(v_j\) op tot</p>
$$\begin{aligned}v_j&=a_j-r_{1j}q_1-r_{2j}q_2-\cdots-r_{j-1,j}q_{j-1}\\&=a_j-q_1(q_1^*a_j)-q_2(q_2^*a_j)-\cdots-q_{j-1}(q_{j-1}^*a_j)\\&=a_j-Q_{j-1}Q_{j-1}^*a_j\\&=a_j-P_{\langle q_1,\ldots,q_{j-1}\rangle}a_j.\end{aligned} \tag{2.22}$$
<p>De laatste stap volgt uit (2.15). Je neemt de nieuwe kolom \(a_j\), projecteert die orthogonaal op de ruimte van \(q_1,\ldots,q_{j-1}\), en trekt het resultaat ervan af. Dat is hetzelfde als \(a_j\) projecteren op het orthogonaal complement van \(\langle q_1,\ldots,q_{j-1}\rangle\). Zo verwijder je uit \(a_j\) de stukken in de richtingen van \(q_1,\ldots,q_{j-1}\). De vector \(v_j\) staat dus loodrecht op die ruimte. Hij bepaalt de richting van \(q_j\). Je moet enkel nog normaliseren.</p>
<p>De normalisatie is in elke stap uniek op een complex getal met modulus 1 na. Je mag \(q_j\) immers vermenigvuldigen met \(e^{i\phi}\) zonder dat er iets verandert aan de orthonormaliteit. Met de keuze \(r_{jj}=\|v_j\|_2\) leg je op dat de diagonaalelementen van \(\hat R\) reëel en positief zijn. Dan zijn \(\hat Q\) en \(\hat R\) uniek.</p>
<p>Een klein voorbeeld. Neem \(a_1=(3,4)\) en \(a_2=(2,1)\). Stap 1 geeft \(r_{11}=5\) en \(q_1=(\tfrac35,\tfrac45)\). In stap 2 is \(r_{12}=q_1^Ta_2=\tfrac65+\tfrac45=2\). Dan is \(v_2=a_2-2q_1=(\tfrac45,-\tfrac35)\), met lengte 1. Dus \(r_{22}=1\) en \(q_2=(\tfrac45,-\tfrac35)\). Controleer dat \(q_1^Tq_2=\tfrac{12}{25}-\tfrac{12}{25}=0\) en \(2q_1+q_2=a_2\). De factor is \(\hat R=\begin{bmatrix}5&2\\0&1\end{bmatrix}\).</p>

<h2>Gram-Schmidt is niet numeriek stabiel</h2>
<p>Het algoritme van Gram-Schmidt is niet numeriek stabiel. Voor de stabiliteitsanalyse past de QR-factorisatie niet helemaal in het schema van Appendix B. Het resultaat bestaat namelijk niet enkel uit de factoren \(\hat Q\) en \(\hat R\). Er is ook een eis dat \(\hat Q\) orthogonaal is. In numerieke experimenten komen de berekende \(\hat Q\) en \(\hat R\) wel overeen met een factorisatie van een matrix die maar op machineprecisie na verschilt van \(A\). Maar bij groeiende \(n\) gaat de orthogonaliteit van de kolommen van \(\hat Q\) snel verloren.</p>
<p>Dat komt grotendeels door de opbouw van \(v_j\) in (2.22). Het probleem is groter als \(\|v_j\|_2\) klein is tegenover \(\|a_j\|_2\). Dan treden onvermijdelijk gevaarlijke aftrekkingen op. Een kleine \(\|v_j\|_2\) betekent dat \(a_j\) bijna in de ruimte van \(a_1,\ldots,a_{j-1}\) ligt. Hoe sterker de basis afwijkt van een orthogonale basis, hoe sneller de berekende \(\hat Q\) in eindige precisie haar orthogonaliteit verliest. Het extreme geval is een matrix \(A\) zonder volle rang. Dan is in theorie \(v_j=0\) voor een \(j\in\{1,\ldots,n\}\).</p>

<h2>Gewijzigd Gram-Schmidt</h2>
<p>Bij het <b>gewijzigde Gram-Schmidt-algoritme</b> is het verlies aan orthogonaliteit er nog, maar minder uitgesproken. Enkel regel 4 verschilt van het klassieke algoritme. Je neemt het inwendig product met de huidige rest \(v_j\), en niet met de oorspronkelijke kolom \(a_j\).</p></div>`,
    );
    const alg2 = ui.algo("Algoritme 2 · Gewijzigd Gram-Schmidt", [
      "for j = 1 to n do",
      "    vⱼ = aⱼ",
      "    for i = 1 to j − 1 do",
      "        rᵢⱼ = qᵢ* vⱼ",
      "        vⱼ = vⱼ − rᵢⱼ qᵢ",
      "    end for",
      "    rⱼⱼ = ‖vⱼ‖₂",
      "    qⱼ = vⱼ / rⱼⱼ",
      "end for",
    ]);
    alg2.highlight(4);
    root.appendChild(alg2);
    add(
      root,
      tex`<div class="prose"><p>Wat is het principe erachter? De twee stappen in de binnenste lus berekenen samen \((I-P_{\langle q_i\rangle})v_j\). Bekijk nu de \(k\)-de kolom \(a_k\) van \(A\). Het klassieke algoritme verwijdert de stukken langs \(q_1,\ldots,q_{k-1}\) in één keer. Het berekent</p>
$$v=(I-P_{\langle q_1,\ldots,q_{k-1}\rangle})\,a_k, \tag{2.23}$$
<p>en normaliseert \(v\) daarna tot \(q_k\). Het gewijzigde algoritme verwijdert eerst het stuk langs \(q_1\), dan het stuk langs \(q_2\), enzovoort.</p>
$$v=(I-P_{\langle q_{k-1}\rangle})\cdots(I-P_{\langle q_2\rangle})(I-P_{\langle q_1\rangle})\,a_k \tag{2.24}$$
<p>Je gaat gemakkelijk na dat (2.23) en (2.24) wiskundig hetzelfde zijn. Werk het product in (2.24) uit. Je krijgt \(I\), dan \(-q_iq_i^*\) voor elke \(i\), en kruistermen met \(q_iq_i^*q_jq_j^*\). Omdat \(q_i^*q_j=0\) voor \(i\ne j\), vallen alle kruistermen weg. Wat overblijft, is \(I-\sum_iq_iq_i^*=I-P_{\langle q_1,\ldots,q_{k-1}\rangle}\) volgens (2.15).</p>
<p>Het grote verschil zit in de berekening van \(r_{ij}\). Het klassieke algoritme rekent het inwendig product van \(q_i\) en \(a_j\) rechtstreeks uit. Het gewijzigde algoritme rekent het inwendig product van \(q_i\) met een vector \(v_j\). Die vector heb je uit \(a_j\) gekregen door de stukken langs \(q_1,\ldots,q_{i-1}\) al te verwijderen. In theorie maakt dat geen verschil. In eindige precisie heeft het een gunstig effect op de voortplanting van fouten. Een aanwijzing daarvoor is dat \(\|v_j\|_2\le\|a_j\|_2\). Elke volgende projectie ruimt ook de afrondingsfout op die in de vorige stap in de richting van een eerdere \(q_i\) geslopen is.</p>
<p>Een klein voorbeeld toont het verschil. Neem de matrix van Läuchli met \(\varepsilon=10^{-8}\), zodat \(1+\varepsilon^2\) in dubbele precisie gelijk is aan \(1\).</p>
$$A=\begin{bmatrix}1&1&1\\\varepsilon&0&0\\0&\varepsilon&0\\0&0&\varepsilon\end{bmatrix}$$
<p>Beide varianten geven \(q_1=(1,\varepsilon,0,0)\) en \(q_2=\tfrac1{\sqrt2}(0,-1,1,0)\). Bij de derde kolom berekent het klassieke algoritme \(r_{23}=q_2^Ta_3=0\), want \(a_3\) heeft geen tweede of derde component. Het vindt dan \(q_3=\tfrac1{\sqrt2}(0,-1,0,1)\). Maar \(q_2^Tq_3=\tfrac12\). Die twee vectoren maken een hoek van 60° in plaats van 90°. Het gewijzigde algoritme rekent \(r_{23}\) met de rest \(v=a_3-q_1=(0,-\varepsilon,0,\varepsilon)\). Dan is \(r_{23}=\varepsilon/\sqrt2\ne0\), en je vindt \(q_3=\tfrac1{\sqrt6}(0,-1,-1,2)\). Nu is \(q_2^Tq_3=0\), en \(q_1^Tq_3\) is van de orde \(\varepsilon\). Het addendum gebruikt hier een \(3\times3\)-variant. Daar geven alle varianten exact dezelfde orthogonale \(Q\), dus zie je het effect niet.</p>

<h2>Herorthogonalisatie</h2>
<p>In de praktijk kan je de stabiliteit van Gram-Schmidt sterk verbeteren met een <b>herorthogonalisatie</b>. Er zijn twee varianten. De eerste wordt het meest gebruikt.</p>
<p><b>De stapsgewijze variant.</b> Bij Algoritme 1 vervang je regels 2 tot 6 door het volgende. Je orthogonaliseert de rest een tweede keer tegen dezelfde vectoren, en telt de correcties \(s_{ij}\) op bij \(r_{ij}\).</p></div>`,
    );
    root.appendChild(
      ui.algo("Stapsgewijze herorthogonalisatie (vervangt regels 2 tot 6)", [
        "vⱼ = aⱼ",
        "for i = 1 to j − 1 do",
        "    rᵢⱼ = qᵢ* aⱼ",
        "    vⱼ = vⱼ − rᵢⱼ qᵢ",
        "end for",
        "wⱼ = vⱼ",
        "for i = 1 to j − 1 do",
        "    sᵢⱼ = qᵢ* wⱼ",
        "    vⱼ = vⱼ − sᵢⱼ qᵢ",
        "    rᵢⱼ = rᵢⱼ + sᵢⱼ",
        "end for",
      ]),
    );
    add(
      root,
      tex`<div class="prose"><p><b>De simultane variant.</b> Bereken eerst de onvolledige QR-factorisatie, met factoren \(\hat Q_1\) en \(\hat R_1\). Pas het algoritme dan opnieuw toe op de eerste factor. Dat geeft \(\hat Q_1\approx\hat Q_2\hat R_2\). Neem dan \(\hat Q=\hat Q_2\) en \(\hat R=\hat R_2\hat R_1\). Bij Algoritme 2 is dat meestal genoeg om orthogonale kolommen te krijgen. Bij Algoritme 1 moet je die procedure soms meermaals herhalen.</p>

<h2>Kosten en gebruik</h2>
<ul><li>Algoritme 1 en 2 vragen elk \(\sim2mn^2\) elementaire bewerkingen. Daarmee bedoelen we optellingen, aftrekkingen, vermenigvuldigingen en delingen met complexe getallen. Werk je enkel met data uit \(\mathbb{R}^m\), dan gaat het om bewerkingen met reële getallen.</li>
<li>Met herorthogonalisatie zijn beide algoritmes bijzonder geschikt voor grote problemen met \(m\gg n\), waar je enkel een onvolledige QR-factorisatie nodig hebt, dus een orthogonalisatie van de kolommen van \(A\). Voor vaste \(n\) groeit het aantal bewerkingen lineair met \(m\). Bij de algoritmes van de volgende twee lessen is dat niet zo.</li>
<li>De kolommen van \(A\) hoeven niet vooraf gekend te zijn. Je kan de orthonormale basis "on the fly" uitbreiden. Dat is belangrijk bij Krylovmethodes, zoals het algoritme van Arnoldi in hoofdstuk 9.</li>
<li>In principe kan je met Algoritme 1 en 2 ook een volledige QR-factorisatie berekenen. Breid \(A\) dan eerst uit tot een vierkante, inverteerbare \(m\times m\)-matrix, en beperk achteraf de \(R\)-factor tot de eerste \(n\) kolommen. Er bestaan wel betere, stabiele methodes met orthogonale transformaties. Die komen in de volgende twee lessen.</li></ul></div>`,
    );

    add(
      root,
      tex`<div class="prose"><h2>Demo, wanneer is \(\hat Q\) niet meer orthogonaal?</h2>
<p><b>De vraag.</b> Orthogonaliseer de eerste \(n\) kolommen van de Vandermonde-matrix met 40 rijen, \(a_{ij}=x_i^{\,j}\) voor equidistante \(x_i\in[0,1]\). Hoe groter \(n\), hoe slechter de conditie. Vanaf welke \(n\) is de \(\hat Q\) van de klassieke methode (CGS) helemaal niet meer orthogonaal, met \(\|I-\hat Q^T\hat Q\|_F\ge0.5\)?</p>
<p><b>Wat je ziet.</b> Het verlies aan orthogonaliteit \(\|I-\hat Q^T\hat Q\|_F\) voor elke \(n\) van 2 tot 20, op een logaritmische schaal. Rood is CGS (Algoritme 1), oranje MGS (Algoritme 2) en blauw CGS met herorthogonalisatie (CGS2). Bij perfecte orthogonaliteit is het verlies van de orde \(10^{-16}\). De stippen horen bij de gekozen \(n\).</p>
<p><b>Probeer dit.</b> Verhoog \(n\) en volg de rode stip. Kijk ook waar de oranje en de blauwe dan zitten. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const { c, out } = DEMO.fig(root);
      const nMax = 20,
        mat = (n) =>
          Array.from({ length: 40 }, (_, i) =>
            Array.from({ length: n }, (_, j) => Math.pow(i / 39, j)),
          );
      const vs = [
        ["cgs", "var(--hot)", "CGS"],
        ["mgs", "var(--warm)", "MGS"],
        ["cgs2", "var(--accent)", "CGS2"],
      ];
      const res = { cgs: [], mgs: [], cgs2: [] };
      for (let n = 2; n <= nMax; n++) {
        const A = mat(n);
        vs.forEach(([v]) =>
          res[v].push([n, Math.max(orthLoss(gramSchmidt(A, v)), 1e-17)]),
        );
      }
      const draw = (n) => {
        const at = (v) => res[v][n - 2][1],
          ok = at("cgs") >= 0.5 && res.cgs[n - 3][1] < 0.5;
        out.innerHTML =
          ui.plot({
            x: [2, nMax],
            y: [1e-17, 10],
            ylog: true,
            xticks: [2, 5, 8, 11, 14, 17, 20],
            xlabel: "aantal kolommen n",
            ylabel: "‖I − QᵀQ‖",
            height: 240,
            aria: "verlies aan orthogonaliteit per n",
            series: [
              ...vs.map(([v, color, label]) => ({
                pts: res[v],
                color,
                label,
                marker: true,
                r: 2.5,
              })),
              {
                pts: [
                  [2, 0.5],
                  [nMax, 0.5],
                ],
                color: "var(--muted)",
                dash: "4 3",
                width: 1.2,
                label: "0.5",
              },
              ...vs.map(([v, color]) => ({
                pts: [[n, at(v)]],
                noLine: true,
                marker: true,
                r: 6,
                color,
              })),
            ],
          }) +
          `<div class="scroll-x"><table class="data" aria-label="verlies bij de gekozen n"><thead><tr><th>n = ${n}</th><th>CGS</th><th>MGS</th><th>CGS2</th></tr></thead><tbody><tr><td>‖I − QᵀQ‖<sub>F</sub></td><td>${fmt(at("cgs"), 1, "exp")}</td><td>${fmt(at("mgs"), 1, "exp")}</td><td>${fmt(at("cgs2"), 1, "exp")}</td></tr></tbody></table></div>` +
          DEMO.note(
            ok
              ? `Gevonden. Bij n = ${n} is het verlies van CGS ${nl(at("cgs"), 2)}, de kolommen van Q̂ zijn niet meer orthogonaal. MGS zit nog op ${fmt(at("mgs"), 1, "exp")}, CGS2 op machineprecisie.`
              : at("cgs") >= 0.5
                ? `Bij n = ${n} is CGS al volledig onbruikbaar. De grens ligt lager.`
                : `Bij n = ${n} is het verlies van CGS ${fmt(at("cgs"), 1, "exp")}. Q̂ is nog ${at("cgs") < 1e-8 ? "bijna" : "min of meer"} orthogonaal.`,
            ok,
          );
      };
      const sl = ui.slider(
        c,
        {
          label: "n",
          min: 2,
          max: nMax,
          step: 1,
          value: 6,
          fmt: (v) => String(v),
        },
        draw,
      );
      DEMO.answer(c, "toon het antwoord", () => DEMO.setSlider(sl, 11));
      draw(6);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Vanaf \(n=11\) is de klassieke \(\hat Q\) onbruikbaar. De monomen \(x^j\) lijken voor grote \(j\) sterk op elkaar. Een nieuwe kolom \(a_j\) ligt dan bijna in de ruimte van de vorige kolommen, en de rest \(v_j\) in (2.22) is veel kleiner dan \(a_j\). Die rest ontstaat door gevaarlijke aftrekkingen, dus de afrondingsfouten wegen zwaar door. Bij MGS is het verlies nog aanwezig, maar minder uitgesproken. Bij \(n=11\) haalt MGS nog ongeveer \(10^{-9}\). Wiskundig doen beide algoritmes hetzelfde. Het verschil zit enkel in regel 4. Met één extra orthogonalisatieronde blijft het verlies op machineprecisie, voor elke \(n\) in de demo. Twee keer is genoeg.</p></div>`,
    );

    ui.quiz(root, {
      q: "Welk verschil is er tussen Algoritme 1 en Algoritme 2?",
      opts: [
        "Algoritme 2 normaliseert niet.",
        "Algoritme 2 berekent \\(r_{ij}\\) met de huidige rest \\(v_j\\) in plaats van met \\(a_j\\).",
        "Algoritme 2 werkt van de laatste kolom naar de eerste.",
      ],
      correct: 1,
      why: "Enkel regel 4 verschilt. Wiskundig geven beide hetzelfde resultaat, maar met \\(r_{ij}=q_i^*v_j\\) planten afrondingsfouten zich minder voort.",
    });
  },
});
