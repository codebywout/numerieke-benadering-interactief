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
<p>In §9.1 berekenen we één of enkele eigenwaarden van een heel grote matrix. Alle eigenwaarden berekenen is daar niet haalbaar. Deze algoritmes passen de matrix zelf nooit aan met transformaties. Ze gebruiken haar enkel in matrix-vectorproducten \(Ax\), bij deelruimte-iteratie voor enkele vectoren tegelijk. Een eventuele QR-factorisatie gebeurt enkel op die paar vectoren, nooit op \(A\) zelf.</p>
<p>De reden is de rekenkost. Voor een matrix van \(m\) rijen en kolommen kost een matrix-vectorproduct ongeveer \(2m^2\) bewerkingen, en een QR-factorisatie ongeveer \(4m^3\). Bevat de matrix veel nullen, dan wordt het matrix-vectorproduct nog goedkoper.</p>
<figure class="fig-plot"><svg class="plot" viewBox="0 0 380 230" role="img" aria-label="groei van de rekenkost: een QR-factorisatie groeit met m³ en een matrix-vectorproduct met m², beide vanaf m = 10³"><line class="grid" x1="50" x2="306" y1="190.0" y2="190.0"/><text x="42" y="194.0" text-anchor="end">1</text><line class="grid" x1="50" x2="306" y1="131.3" y2="131.3"/><text x="42" y="135.3" text-anchor="end">10³</text><line class="grid" x1="50" x2="306" y1="72.7" y2="72.7"/><text x="42" y="76.7" text-anchor="end">10⁶</text><line class="grid" x1="50" x2="306" y1="14.0" y2="14.0"/><text x="42" y="18.0" text-anchor="end">10⁹</text><line class="grid" x1="50.0" x2="50.0" y1="14" y2="190"/><text x="50.0" y="207" text-anchor="middle">10³</text><line class="grid" x1="135.3" x2="135.3" y1="14" y2="190"/><text x="135.3" y="207" text-anchor="middle">10⁴</text><line class="grid" x1="220.7" x2="220.7" y1="14" y2="190"/><text x="220.7" y="207" text-anchor="middle">10⁵</text><line class="grid" x1="306.0" x2="306.0" y1="14" y2="190"/><text x="306.0" y="207" text-anchor="middle">10⁶</text><line class="axis" x1="50" x2="50" y1="14" y2="190"/><line class="axis" x1="50" x2="306" y1="190" y2="190"/><line x1="50.0" y1="190.0" x2="306.0" y2="14.0" style="stroke:var(--hot);stroke-width:2.4"/><circle cx="306.0" cy="14.0" r="4" style="fill:var(--hot);stroke:var(--surface);stroke-width:1.5"/><line x1="50.0" y1="190.0" x2="306.0" y2="72.7" style="stroke:var(--accent);stroke-width:2.4"/><circle cx="306.0" cy="72.7" r="4" style="fill:var(--accent);stroke:var(--surface);stroke-width:1.5"/><circle cx="50" cy="190" r="4" style="fill:var(--ink);stroke:var(--surface);stroke-width:1.5"/><text x="316.0" y="18.0" style="fill:var(--hot);font-weight:600;font-size:12px">QR: m³</text><text x="316.0" y="76.7" style="fill:var(--accent);font-weight:600;font-size:12px">Ax: m²</text><text x="178.0" y="226" text-anchor="middle">m</text><text x="12" y="102.0" text-anchor="middle" transform="rotate(-90 12 102.0)">kost ten opzichte van m = 10³</text></svg></figure>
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
