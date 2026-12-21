/* =====================================================================
   Hoofdstuk 9 · stap 1: Overzicht (inleiding van hoofdstuk 9)
   ===================================================================== */

lessons.push({
  id: "h9-start",
  title: "Waar gaat dit hoofdstuk over?",
  lead: "Hoe bereken je de eigenwaarden van een matrix? Dat hangt af van hoe groot de matrix is en hoeveel eigenwaarden je nodig hebt. Een exacte formule bestaat in elk geval niet, dus elk algoritme is iteratief.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Twee soorten algoritmes</h2>
<p>In §9.1 berekenen we één of enkele eigenwaarden van een heel grote matrix. Alle eigenwaarden berekenen is daar niet haalbaar. Deze algoritmes passen de matrix zelf nooit aan met transformaties. Ze gebruiken haar enkel in matrix-vectorproducten \(Ax\).</p>
<p>De reden is de rekenkost. Voor een matrix van \(m\) rijen en kolommen kost een matrix-vectorproduct ongeveer \(2m^2\) bewerkingen, en een QR-factorisatie ongeveer \(4m^3\). Bevat de matrix veel nullen, dan wordt het matrix-vectorproduct nog goedkoper.</p>
<figure class="fig-plot"><svg class="plot" viewBox="0 0 440 250" role="img" aria-label="rekenkost in functie van m op logaritmische assen: een QR-factorisatie (4m³) wordt veel duurder dan een matrix-vectorproduct (2m²)"><line class="grid" x1="54" x2="348" y1="206.0" y2="206.0"/><text x="46" y="210.0" text-anchor="end">10⁶</text><line class="grid" x1="54" x2="348" y1="161.7" y2="161.7"/><text x="46" y="165.7" text-anchor="end">10⁹</text><line class="grid" x1="54" x2="348" y1="117.4" y2="117.4"/><text x="46" y="121.4" text-anchor="end">10¹²</text><line class="grid" x1="54" x2="348" y1="73.1" y2="73.1"/><text x="46" y="77.1" text-anchor="end">10¹⁵</text><line class="grid" x1="54" x2="348" y1="28.8" y2="28.8"/><text x="46" y="32.8" text-anchor="end">10¹⁸</text><line class="grid" x1="54.0" x2="54.0" y1="14" y2="206"/><text x="54.0" y="223" text-anchor="middle">10³</text><line class="grid" x1="152.0" x2="152.0" y1="14" y2="206"/><text x="152.0" y="223" text-anchor="middle">10⁴</text><line class="grid" x1="250.0" x2="250.0" y1="14" y2="206"/><text x="250.0" y="223" text-anchor="middle">10⁵</text><line class="grid" x1="348.0" x2="348.0" y1="14" y2="206"/><text x="348.0" y="223" text-anchor="middle">10⁶</text><line class="axis" x1="54" x2="54" y1="14" y2="206"/><line class="axis" x1="54" x2="348" y1="206" y2="206"/><line x1="54.0" y1="152.8" x2="348.0" y2="19.9" style="stroke:var(--hot);stroke-width:2.4"/><circle cx="54.0" cy="152.8" r="4" style="fill:var(--hot);stroke:var(--surface);stroke-width:1.5"/><circle cx="348.0" cy="19.9" r="4" style="fill:var(--hot);stroke:var(--surface);stroke-width:1.5"/><line x1="54.0" y1="201.6" x2="348.0" y2="112.9" style="stroke:var(--accent);stroke-width:2.4"/><circle cx="54.0" cy="201.6" r="4" style="fill:var(--accent);stroke:var(--surface);stroke-width:1.5"/><circle cx="348.0" cy="112.9" r="4" style="fill:var(--accent);stroke:var(--surface);stroke-width:1.5"/><text x="62.0" y="169.8" text-anchor="start" style="fill:var(--hot);font-weight:500;font-size:12px">4·10⁹</text><text x="62.0" y="185.6" text-anchor="start" style="fill:var(--accent);font-weight:500;font-size:12px">2·10⁶</text><text x="358.0" y="18.9" text-anchor="start" style="fill:var(--hot);font-weight:600;font-size:12px">QR: 4m³</text><text x="358.0" y="33.9" text-anchor="start" style="fill:var(--hot);font-weight:500;font-size:12px">4·10¹⁸</text><text x="358.0" y="111.9" text-anchor="start" style="fill:var(--accent);font-weight:600;font-size:12px">Ax: 2m²</text><text x="358.0" y="126.9" text-anchor="start" style="fill:var(--accent);font-weight:500;font-size:12px">2·10¹²</text><line x1="334" x2="334" y1="23.9" y2="108.9" style="stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3"/><text x="328.0" y="70.4" text-anchor="end" style="fill:var(--ink);font-weight:600;font-size:12px">2·10⁶ keer meer</text><text x="201.0" y="246" text-anchor="middle">m (aantal rijen en kolommen)</text><text x="13" y="110.0" text-anchor="middle" transform="rotate(-90 13 110.0)">aantal bewerkingen</text></svg><figcaption>Aantal bewerkingen, op logaritmische assen. Bij elke factor 10 in \(m\) wordt \(Ax\) honderd keer duurder, en QR duizend keer.</figcaption></figure>
<p>Bij \(m=10^6\) is een QR-factorisatie dus ongeveer \(2\cdot10^6\) keer duurder dan een matrix-vectorproduct.</p>
<p>In §9.2 berekenen we alle eigenwaarden van een kleinere matrix. Het standaardalgoritme daarvoor steunt volledig op orthogonale transformaties.</p>
<h2>Waarom altijd iteratief?</h2>
<p>De algoritmes van §9.1 zijn iteratief, en het algoritme van §9.2 heeft een iteratief deel. Daar is een fundamentele reden voor. De eigenwaarden zijn de nulpunten van de karakteristieke veelterm, en vanaf graad 5 bestaat er geen formule met wortels meer voor die nulpunten.</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "9.0.1",
        tex`<p>Voor elke \(m\ge 5\) bestaat er een matrix \(A\in\mathbb{Q}^{m\times m}\) met een reële eigenwaarde \(r\) die je niet kan uitdrukken met rationale getallen en de bewerkingen optellen, aftrekken, vermenigvuldigen, delen en het nemen van \(\sqrt[k]{\cdot}\), met \(k\in\mathbb{N}\).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Een algoritme met een vast aantal bewerkingen, zoals Gauss-eliminatie voor \(Ax=b\), kan dus nooit alle eigenwaarden exact geven. Elk eigenwaardenalgoritme maakt daarom een rij benaderingen en stopt zodra die nauwkeurig genoeg is.</p>
<h2>Notatie</h2>
<p>De algoritmes werken voor elke matrix. In de analyse veronderstellen we wel dat \(A\in\mathbb C^{m\times m}\) diagonaliseerbaar is, dus</p>
$$A = XDX^{-1} \tag{9.1}$$
<p>De kolommen van \(X=[x_1\ \cdots\ x_m]\) zijn eigenvectoren, en \(D=\operatorname{diag}(\lambda_1,\dots,\lambda_m)\) bevat de bijhorende eigenwaarden. We ordenen die volgens hun modulus, van groot naar klein.</p>
$$|\lambda_1|\ge|\lambda_2|\ge\cdots\ge|\lambda_m| \tag{9.2}$$
<p>De eigenwaarde \(\lambda_1\) noemen we de dominante eigenwaarde.</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom gebruiken de methodes van §9.1 enkel matrix-vectorproducten?",
      opts: [
        "Omdat transformaties zoals een QR-factorisatie numeriek onstabiel zijn",
        "Omdat transformaties voor een heel grote matrix te duur zijn, ongeveer \\(4m^3\\) tegenover \\(2m^2\\) voor een matrix-vectorproduct",
        "Omdat transformaties de eigenwaarden veranderen",
      ],
      correct: 1,
      why: "Orthogonale transformaties zijn juist stabiel, en een gelijkvormigheidstransformatie bewaart de eigenwaarden. Het probleem is de kost, die kubisch groeit in \\(m\\).",
    });
  },
});
