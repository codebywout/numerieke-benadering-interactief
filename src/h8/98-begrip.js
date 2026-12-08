/* =====================================================================
   Hoofdstuk 8 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: "h8-begrip",
  title: "Begrip toetsen",
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: "PageRank" },
      { q: String.raw`Waarom vervang je bij PageRank een nulrij van \(A\), een pagina zonder links, door \(\tfrac1N\mathbf 1^T\)?`,
        a: String.raw`Een rij van de matrix geeft de kansen waarmee de surfer vanuit die pagina verder klikt. Een nulrij betekent dat de surfer daar vastzit, en de rij telt niet op tot 1. De matrix is dan niet rij-stochastisch, en de kans lekt weg. Met \(\tfrac1N\mathbf 1^T\) springt de surfer naar een willekeurige pagina. Elke rij telt weer op tot 1. Pas daarna kan je teleportatie toevoegen en Stelling 8.1.1 toepassen.` },
      { q: String.raw`Wat wordt de PageRank-vector als je \(\alpha=1\) kiest?`,
        opts: [String.raw`De nulvector`, String.raw`Alle pagina's krijgen score \(\tfrac1N\)`, String.raw`Dezelfde vector als bij \(\alpha=0\)`, String.raw`De pagina met de meeste inkomende links krijgt score 1`],
        correct: 1,
        why: String.raw`Bij \(\alpha=1\) is \(\hat A=\tfrac1N\mathbf 1\mathbf 1^T\). De surfer volgt nooit een link en springt altijd naar een willekeurige pagina. Elke pagina is dan even waarschijnlijk. De links spelen geen rol meer, dus de score zegt niets. Daarom kies je \(\alpha\) klein.` },
      { q: String.raw`Drie pagina's vormen een gesloten groep. Er gaan links naar binnen, maar geen naar buiten. Wat gebeurt er met hun score zonder teleportatie?`,
        opts: [String.raw`Ze krijgen samen alle score, en de andere pagina's score 0`, String.raw`Ze krijgen score 0`, String.raw`Elke pagina krijgt \(\tfrac1N\)`, String.raw`De score bestaat niet`],
        correct: 0,
        why: String.raw`Wie de groep binnenkomt, raakt er nooit meer uit. Na lang surfen zit alle kans in de groep. De matrix is dan niet irreduceerbaar, en een score 0 voor de andere pagina's zegt niets over hun belang. Teleportatie lost dat op. Met kans \(\alpha\) springt de surfer naar een willekeurige pagina, zodat elke pagina een positieve score krijgt.` },
      { h: "Centraliteit" },
      { q: String.raw`De centraliteit \((e^A)_{ii}=\sum_k\frac{(A^k)_{ii}}{k!}\) telt gesloten wandelingen. Waarom krijgen lange wandelingen het kleine gewicht \(\tfrac1{k!}\)?`,
        a: String.raw`\((A^k)_{ii}\) telt de wandelingen van lengte \(k\) die in knoop \(i\) vertrekken en terugkeren. Dat aantal groeit snel met \(k\). Zonder gewicht zouden de lange wandelingen alles bepalen, en zou de reeks niet convergeren. Een korte lus zegt meer over hoe goed \(i\) verbonden is dan een lange omweg. Met \(\tfrac1{k!}\) tellen korte lussen het zwaarst, en is de som precies het diagonaalelement van de matrixexponentiële.` },
      { q: String.raw`Twee knopen hebben elk drie buren. Bij de ene zijn die buren onderling goed verbonden, bij de andere hebben ze verder geen bogen. Welke is centraler volgens \((e^A)_{ii}\)?`,
        opts: [String.raw`Ze zijn even centraal, want ze hebben evenveel buren`, String.raw`De knoop met de goed verbonden buren`, String.raw`De knoop met de geïsoleerde buren`, String.raw`Dat hangt enkel van de nummering af`],
        correct: 1,
        why: String.raw`De lussen van lengte 2 tellen enkel buren, daar zijn ze gelijk. Maar bij goed verbonden buren zijn er ook lussen van lengte 3, zoals \(i\to j\to l\to i\) als \(j\) en \(l\) verbonden zijn. Ook langere lussen zijn er meer. Die tellen mee in \(e^A\), dus deze knoop is centraler.` },
      { h: "Graafpartitionering" },
      { q: String.raw`Neem het pad met vier knopen \(1-2-3-4\) en de partitie \(x=(1,1,-1,-1)\). Wat is \(x^TLx\)?`,
        opts: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(8\)`],
        correct: 2,
        why: String.raw`Er geldt \(x^TLx=\sum_{(i,j)\in B}(x_i-x_j)^2\). Enkel de doorgeknipte boog \(2-3\) draagt bij, met \((1-(-1))^2=4\). Zo is \(\tfrac14x^TLx=1\), precies het aantal doorgeknipte bogen.` },
      { q: String.raw`Waarom gebruik je de Fiedler-vector \(v_{N-1}\) om te knippen, en niet de eigenvector bij de kleinste eigenwaarde \(\lambda_N=0\)?`,
        a: String.raw`Je laat de eis \(x\in\{-1,1\}^N\) vallen en houdt enkel \(\|x\|_2^2=N\) en \(\mathbf 1^Tx=0\) over. De eigenvector bij \(\lambda_N=0\) is \(\mathbf 1\). Die geeft \(x^TLx=0\), maar zet alle knopen in dezelfde groep. Bovendien sluit \(\mathbf 1^Tx=0\) hem uit. Loodrecht op \(\mathbf 1\) is \(x^TLx/\|x\|^2\) het kleinst voor de eigenvector bij de volgende eigenwaarde \(\lambda_{N-1}\). Omdat haar elementen niet \(\pm1\) zijn, knip je volgens hun teken.` },
    ]);
  },
});
