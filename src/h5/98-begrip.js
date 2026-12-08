/* =====================================================================
   Hoofdstuk 5 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h5-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Splinefuncties' },
      { q: String.raw`Waarom benader je een functie door veel punten liever met een spline dan met één veelterm van hoge graad?`,
        a: String.raw`Een veelterm van hoge graad is overal tegelijk. Verander je de data op één plek, dan verandert de hele veelterm. Door veel equidistante punten gaat hij bovendien slingeren aan de randen, zoals bij de functie van Runge. Een spline werkt lokaal. Op elk deelinterval staat een veelterm van lage graad, en die stukken zijn glad aan elkaar geplakt. Met meer punten convergeert de spline, terwijl de interpolerende veelterm slechter wordt.` },
      { q: String.raw`Wat is de dimensie van de ruimte van kwadratische splines met knooppunten \(t_0,t_1,\dots,t_5\)?`,
        opts: [String.raw`5`, String.raw`6`, String.raw`7`, String.raw`15`],
        correct: 2,
        why: String.raw`Er zijn \(n=5\) deelintervallen en de graad is \(k=2\). Volgens Stelling 5.2.1 is de dimensie \(n+k=7\). Reken het na. Je hebt \(5\cdot3=15\) coëfficiënten, en in elk van de 4 inwendige knooppunten leggen \(k=2\) voorwaarden er 8 vast. Er blijven \(15-8=7\) vrijheidsgraden.` },
      { q: String.raw`Welke afgeleide van de afgeknotte macht \((x-2)_+^3\) is niet continu in \(x=2\)?`,
        opts: [String.raw`De eerste`, String.raw`De tweede`, String.raw`De derde`, String.raw`Geen enkele, ze is oneindig glad`],
        correct: 2,
        why: String.raw`Links van 2 is de functie nul, rechts is ze \((x-2)^3\). In \(x=2\) zijn de functie, de eerste en de tweede afgeleide van beide kanten nul. De derde afgeleide is links 0 en rechts 6. Daar springt ze. Zo heeft een afgeknotte macht van graad \(k\) precies de gladheid van een spline van graad \(k\) in een knooppunt.` },
      { h: 'B-splines' },
      { q: String.raw`Met de knooppunten \(t_0,\dots,t_n\) zelf maak je maar \(n-k\) B-splines van graad \(k\). Hoe kom je aan een volledige basis?`,
        a: String.raw`De splineruimte heeft dimensie \(n+k\). Je komt dus \(2k\) B-splines tekort. Een B-spline van graad \(k\) heeft \(k+2\) opeenvolgende knooppunten nodig. Voeg daarom links \(k\) en rechts \(k\) extra knooppunten toe, buiten \([a,b]\) of samenvallend met de rand. Dan maak je precies \(n+k\) B-splines die op \([a,b]\) een basis vormen.` },
      { q: String.raw`Je zet alle coëfficiënten van een spline in B-splinevoorstelling gelijk aan 5. Welke functie krijg je op \([a,b]\)?`,
        opts: [String.raw`De constante functie 5`, String.raw`Een bultje met top 5`, String.raw`Een functie die tussen 0 en 5 schommelt`, String.raw`Dat hangt af van de graad`],
        correct: 0,
        why: String.raw`De genormaliseerde B-splines vormen een partitie van de eenheid. Op \([a,b]\) is \(\sum_iN_{i,k+1}(x)=1\). Dus \(\sum_i5\,N_{i,k+1}(x)=5\), voor elke graad en elke rij knooppunten.` },
      { q: String.raw`Waarom is het handig dat een B-spline maar op \(k+1\) deelintervallen verschilt van nul?`,
        a: String.raw`In een punt zijn dan maar \(k+1\) B-splines niet nul. Om de spline te evalueren heb je dus maar \(k+1\) coëfficiënten nodig, zoals in het algoritme van de Boor. Verander je één coëfficiënt, dan verandert de spline enkel op die \(k+1\) intervallen. En bij een kleinste-kwadratenfit (hoofdstuk 6) staan alle niet-nullen van de normaalmatrix in een smalle band rond de diagonaal.` },
      { h: 'Samenvallende knooppunten' },
      { q: String.raw`Een kwadratische spline heeft een dubbel knooppunt in \(x=1\). Wat is daar zeker waar?`,
        opts: [String.raw`De spline en zijn eerste afgeleide zijn continu`, String.raw`De spline is continu, maar mag er een knik hebben`, String.raw`De spline mag er een sprong maken`, String.raw`De spline is daar een veelterm van graad 2 op heel \([a,b]\)`],
        correct: 1,
        why: String.raw`In een \((l+1)\)-voudig knooppunt eist men continue afgeleiden tot en met orde \(k-l-1\). Hier is \(k=2\) en \(l=1\), dus enkel orde 0. De spline zelf is continu, de afgeleide mag springen. Een drievoudig knooppunt, dus \(k+1\)-voudig, laat zelfs een sprong toe.` },
    ]);
  },
});
