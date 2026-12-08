/* =====================================================================
   Hoofdstuk 11 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: "h11-begrip",
  title: "Begrip toetsen",
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: "Minima en steilste afdaling" },
      { q: String.raw`Voor \(f(x,y)=x^4+y^2\) is \(\nabla f(0,0)=0\) en is de Hessiaan in de oorsprong \(\operatorname{diag}(0,2)\). Wat zegt Stelling 11.1.2 hierover?`,
        opts: [String.raw`De oorsprong is een geïsoleerd lokaal minimum`, String.raw`De oorsprong is een zadelpunt`, String.raw`Niets, want de Hessiaan is niet positief definiet`, String.raw`De oorsprong is een maximum`],
        correct: 2,
        why: String.raw`De stelling geeft een voldoende voorwaarde, een positief definiete Hessiaan. Hier is één eigenwaarde nul, dus de stelling is niet van toepassing. De oorsprong is hier wel een minimum, want \(x^4+y^2\ge0\). Maar voor \(-x^4+y^2\) is de Hessiaan dezelfde, en daar is de oorsprong geen minimum. De Hessiaan alleen beslist het dus niet.` },
      { q: String.raw`Waarom staat bij steilste afdaling met exacte lijnzoek elke stap loodrecht op de vorige?`,
        a: String.raw`Bij een exacte lijnzoek stop je in het minimum van \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\). Daar is \(F'(\alpha^{(k)})=0\). Volgens de kettingregel is \(F'(\alpha^{(k)})=\nabla f(x^{(k)})^Tp^{(k)}\). De nieuwe gradiënt staat dus loodrecht op de vorige richting. De volgende richting is min die gradiënt, dus ook loodrecht. Bij langgerekte ellipsen geeft dat een zigzagpad dat traag naar het minimum kruipt.` },
      { q: String.raw`Je minimaliseert \(f(t)=t^2\) met \(t\leftarrow t-\eta f'(t)\), vanuit \(t=3\), met learning rate \(\eta=0.75\). Wat gebeurt er?`,
        opts: [String.raw`Je kruipt van één kant naar het minimum`, String.raw`Je springt heen en weer rond 0, maar convergeert toch`, String.raw`Je springt eindeloos tussen 3 en \(-3\)`, String.raw`De methode loopt weg`],
        correct: 1,
        why: String.raw`Een stap geeft \(t\leftarrow t-2\eta t=(1-2\eta)t\). Met \(\eta=0.75\) is de factor \(-0.5\). Het teken wisselt elke stap, maar de grootte halveert. Bij \(\eta=1\) is de factor \(-1\) en blijf je springen. Voor \(\eta\gt1\) loopt de methode weg.` },
      { h: "Toegevoegde gradiënten" },
      { q: String.raw`Waarom convergeren de toegevoegde gradiënten snel als de eigenwaarden van \(A\) in enkele kleine groepjes liggen?`,
        a: String.raw`Na \(k\) stappen is de fout \(e^{(k)}=\hat p(A)e^{(0)}\) voor de veelterm \(\hat p\) van graad \(k\) met \(\hat p(0)=1\) die de \(A\)-norm van de fout het kleinst maakt. Hoe klein die fout is, hangt af van hoe klein \(\hat p\) kan zijn op alle eigenwaarden. Liggen die in een paar groepjes, dan zet je een nulpunt in elk groepje. Met een veelterm van lage graad is \(\hat p\) dan overal op het spectrum klein. Bij exact \(k\) verschillende eigenwaarden is de fout na \(k\) stappen zelfs nul.` },
      { q: String.raw`Wat probeert een preconditioner \(D\) te bereiken bij het stelsel \((D^{-1}AD^{-T})y=D^{-1}b\)?`,
        opts: [String.raw`Een kleiner stelsel`, String.raw`Eigenwaarden van \(D^{-1}AD^{-T}\) die beter geclusterd zijn dan die van \(A\)`, String.raw`Een matrix die niet meer symmetrisch is`, String.raw`Een andere oplossing \(x\)`],
        correct: 1,
        why: String.raw`Het nieuwe stelsel heeft dezelfde oplossing \(x=D^{-T}y\), en de matrix blijft symmetrisch positief definiet. Zo blijven de toegevoegde gradiënten bruikbaar. Zijn de eigenwaarden van \(D^{-1}AD^{-T}\) beter geclusterd, dan convergeert de methode sneller, zoals volgt uit (11.18).` },
      { h: "Gauss-Newton en stochastische gradiënten" },
      { q: String.raw`Waarom kan Gauss-Newton mislopen als je ver van de oplossing start?`,
        a: String.raw`Elke stap vervangt \(F(c)\) door de linearisatie \(F(c^{(k-1)})+J_F(c^{(k-1)})\,p\) en lost daarvoor een lineair kleinste-kwadratenprobleem op. Die linearisatie is enkel goed dicht bij \(c^{(k-1)}\). Ver van de oplossing kan de stap \(p\) veel te ver schieten, naar een punt waar de kwadratensom groter is. Daarom heb je een goede startwaarde nodig. Bij \(g(t,c)=c_1e^{-c_2t}\) kan je die bijvoorbeeld uit een log-fit halen.` },
      { q: String.raw`Bij de stochastische gradiëntmethode daalt de kost niet bij elke stap. Waarom niet?`,
        opts: [String.raw`Omdat de learning rate te klein is`, String.raw`Omdat je de gradiënt schat met één punt of een kleine mini-batch, en die richting niet altijd een daalrichting is voor de hele kost`, String.raw`Omdat de kost geen gemiddelde is`, String.raw`Omdat je een exacte lijnzoek doet`],
        correct: 1,
        why: String.raw`De kost is een gemiddelde over alle trainingspunten, en zijn gradiënt dus ook. Een mini-batch geeft een goedkope schatting van dat gemiddelde. Een stap die goed is voor die paar punten, kan de kost op de andere punten even laten stijgen. Gemiddeld over veel stappen daalt de kost wel, tegen een fractie van de rekenkost.` },
    ]);
  },
});
