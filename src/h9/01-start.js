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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Eigenwaarden zijn de nulpunten van een veelterm. Voor graad 5 en hoger bestaat er geen formule voor die nulpunten. Elk eigenwaardenalgoritme benadert de eigenwaarden dus stap voor stap. Er zijn twee families. Voor een heel grote matrix zoek je enkel enkele eigenwaarden, en gebruik je de matrix alleen in producten met een vector. Voor een kleinere matrix zoek je alle eigenwaarden, en vervorm je de matrix met orthogonale transformaties.</p>
<h2>Twee soorten algoritmes</h2>
<p>In §9.1 berekenen we één of enkele eigenwaarden van een heel grote matrix. Alle eigenwaarden berekenen is daar niet haalbaar. Deze algoritmes passen de matrix zelf nooit aan met transformaties. Ze gebruiken haar enkel in matrix-vectorproducten \(Ax\).</p>
<p>De reden is de rekenkost. Voor een matrix van \(m\) rijen en kolommen kost een matrix-vectorproduct ongeveer \(2m^2\) bewerkingen, en een QR-factorisatie ongeveer \(4m^3\). Bevat de matrix veel nullen, dan wordt het matrix-vectorproduct nog goedkoper.</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(m\)</th><th>\(Ax\), ongeveer \(2m^2\)</th><th>QR, ongeveer \(4m^3\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(10^3\)</td><td>\(2\cdot10^6\)</td><td>\(4\cdot10^9\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(10^4\)</td><td>\(2\cdot10^8\)</td><td>\(4\cdot10^{12}\)</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(10^6\)</td><td>\(2\cdot10^{12}\)</td><td>\(4\cdot10^{18}\)</td></tr></tbody></table></div>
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
        "adaptatie van Theorem 25.1 uit [TB97]",
      ),
    );
    add(
      root,
      tex`<div class="prose"><p>Een algoritme met een vast aantal bewerkingen, zoals Gauss-eliminatie voor \(Ax=b\), kan dus nooit alle eigenwaarden exact geven. Elk eigenwaardenalgoritme maakt daarom een rij benaderingen en stopt zodra die nauwkeurig genoeg is.</p>
<h2>Notatie</h2>
<p>De algoritmes werken voor elke matrix. In de analyse veronderstellen we wel dat \(A\in\mathbb C^{m\times m}\) diagonaliseerbaar is, dus</p>
$$A = XDX^{-1}. \tag{9.1}$$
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
