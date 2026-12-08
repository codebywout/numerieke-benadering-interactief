/* =====================================================================
   Hoofdstuk 10 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: "h10-begrip",
  title: "Begrip toetsen",
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: "Niet-lineair in de parameters" },
      { q: String.raw`Je fit \(y=a\sin(\omega t)\) aan data. Welke uitspraak over de kwadratensom \(F(a,\omega)\) is juist?`,
        opts: [String.raw`Ze is een parabool in \(\omega\) bij vaste \(a\)`, String.raw`Ze is een parabool in \(a\) bij vaste \(\omega\), maar kan in \(\omega\) veel lokale minima hebben`, String.raw`Ze heeft altijd maar één minimum, want het model heeft maar twee parameters`, String.raw`Ze is lineair in beide parameters`],
        correct: 1,
        why: String.raw`Bij vaste \(\omega\) is het model lineair in \(a\). De kwadratensom is dan een parabool in \(a\) met één dal. Als functie van \(\omega\) verschuift de sinus. Bij veel frequenties valt hij toevallig deels samen met de data, en dat geeft putjes. Een iteratieve methode kan in zo'n lokaal minimum blijven steken.` },
      { q: String.raw`Je fit \(y=a\,e^{-\lambda t}\) door een rechte te fitten aan \((t_i,\ln y_i)\). Waarom krijg je zo in het algemeen niet de kleinste-kwadratenoplossing voor \(y\)?`,
        a: String.raw`De logaritme vervormt de fouten. Een fout \(\delta\) op \(y\) wordt na de logaritme ongeveer \(\delta/y\). Bij kleine \(y\) wordt dezelfde fout dus sterk uitvergroot, bij grote \(y\) verkleind. De log-fit doet daardoor veel moeite voor de punten met kleine \(y\) en let minder op de grote. Ze minimaliseert de kwadratensom op \(\ln y\), en dat is een ander criterium. Ze is wel een goede startwaarde voor een iteratieve methode.` },
      { h: "Neurale netwerken" },
      { q: String.raw`Waarom heeft een neuraal netwerk een niet-lineaire activatiefunctie nodig?`,
        opts: [String.raw`Om de berekening sneller te maken`, String.raw`Omdat anders twee lagen samen één lineaire transformatie zijn, en extra lagen niets toevoegen`, String.raw`Omdat de gewichten anders negatief kunnen worden`, String.raw`Om de uitvoer tussen 0 en 1 te houden`],
        correct: 1,
        why: String.raw`Zonder activatiefunctie is \(W^{[2]}(W^{[1]}x+b^{[1]})+b^{[2]}\) gelijk aan \((W^{[2]}W^{[1]})x+(W^{[2]}b^{[1]}+b^{[2]})\). Dat is opnieuw één laag met gewichten \(W^{[2]}W^{[1]}\). Hoe diep het netwerk ook is, het blijft een affiene functie van \(x\). Met een niet-lineaire functie tussen de lagen kan het netwerk gebogen grenzen leren.` },
      { q: String.raw`Een netwerk heeft 3 invoerneuronen, een verborgen laag met 4 neuronen en 1 uitvoerneuron. Hoeveel gewichten en biases heeft het samen?`,
        opts: [String.raw`8`, String.raw`16`, String.raw`21`, String.raw`28`],
        correct: 2,
        why: String.raw`Van 3 naar 4 neuronen is \(W\in\mathbb R^{4\times3}\) en \(b\in\mathbb R^4\), samen \(12+4=16\). Van 4 naar 1 is \(W\in\mathbb R^{1\times4}\) en \(b\in\mathbb R\), samen \(5\). In totaal zijn dat 21 parameters.` },
      { q: String.raw`Voor de sigmoïde \(f\) geldt \(f'(x)=f(x)\bigl(1-f(x)\bigr)\). In een punt is \(f(x)=0.9\). Wat is \(f'(x)\)?`,
        opts: [String.raw`\(0.09\)`, String.raw`\(0.1\)`, String.raw`\(0.25\)`, String.raw`\(0.81\)`],
        correct: 0,
        why: String.raw`\(f'(x)=0.9\cdot0.1=0.09\). Met \(f(x)\) al berekend kost de afgeleide nog maar één aftrekking en één vermenigvuldiging. De afgeleide is het grootst in \(x=0\), waar ze \(\tfrac14\) is. Ver van 0 wordt ze klein, en een gradiëntmethode leert daar traag.` },
      { h: "Trainen en uitbreidingen" },
      { q: String.raw`Waarom heeft een convolutielaag veel minder gewichten dan een gewone laag op een beeld van \(200\times200\) pixels?`,
        a: String.raw`Een gewone laag verbindt elk neuron met alle \(200\cdot200\cdot3=120\,000\) invoerwaarden. De gewichtsmatrix heeft dan \(120\,000\) kolommen. Een convolutielaag past telkens dezelfde kleine filter toe op stukjes van het beeld. Je leert enkel de gewichten van die filters. Hun aantal hangt af van de grootte en het aantal filters, niet van het aantal pixels. De gewichtsmatrix is daardoor uiterst ijl en sterk gestructureerd.` },
      { q: String.raw`Je voegt de strafterm \(\tfrac{\lambda}{N}\|W\|_F^2\) toe aan de kost. Wat verandert er aan een gradiëntstap met stapgrootte \(\alpha\)?`,
        a: String.raw`De afgeleide van de strafterm is \(\tfrac{2\lambda}{N}W\). De stap wordt dus \(W\leftarrow\bigl(1-\tfrac{2\alpha\lambda}{N}\bigr)W-\alpha\nabla_W\mathrm{Kost}_{\text{data}}\). Elke stap krimpt eerst alle gewichten met een vaste factor, en zet dan de gewone stap. Met \(\alpha=0.1\), \(\lambda=0.5\) en \(N=10\) krimpen ze 1 procent per stap. Zo blijven de gewichten klein en wordt de grens gladder, net als bij ridge in hoofdstuk 7.` },
    ]);
  },
});
