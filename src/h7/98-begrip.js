/* =====================================================================
   Hoofdstuk 7 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h7-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Overfitting herkennen' },
      { q: String.raw`Je fit veeltermen van graad 1 tot 10 aan 11 ruizige punten en meet de fout op aparte testdata. Hoe verloopt de testfout meestal?`,
        opts: [String.raw`Ze daalt steeds, net als de trainingsfout`, String.raw`Ze daalt eerst en stijgt daarna weer`, String.raw`Ze stijgt steeds`, String.raw`Ze is altijd gelijk aan de trainingsfout`],
        correct: 1,
        why: String.raw`Bij een lage graad mist de benadering de vorm van de functie. Dat is oversmoothing, en beide fouten zijn groot. Bij een hogere graad volgt de benadering de vorm, en de testfout daalt. Nog hoger gaat ze de ruis volgen. De trainingsfout daalt dan verder tot nul, maar de testfout stijgt. Het minimum van de testfout wijst de goede graad aan.` },
      { q: String.raw`Waarom mag je de graad of de \(\lambda\) niet kiezen met de trainingsfout?`,
        a: String.raw`De trainingsfout meet hoe goed de benadering de punten volgt waarmee je ze bepaald hebt. Meer vrijheid maakt die fout altijd kleiner. Een hogere graad of een kleinere \(\lambda\) wint dus altijd, tot je de ruis interpoleert. Je wil weten hoe goed de benadering werkt op nieuwe data. Daarvoor heb je data nodig die niet in de fit zat, zoals een testverzameling. Dat is de generalisatiefout.` },
      { h: 'Ridge regression' },
      { q: String.raw`Neem \(W=I\), \(A=(1,1)^T\) en \(f=(4,4)^T\). Wat is de ridge-oplossing \(c^*\) van (7.14) bij \(\lambda=2\)?`,
        opts: [String.raw`\(c^*=1\)`, String.raw`\(c^*=2\)`, String.raw`\(c^*=4\)`, String.raw`\(c^*=8\)`],
        correct: 1,
        why: String.raw`Het stelsel is \((A^TA+\lambda I)c^*=A^Tf\), dus \((2+2)c^*=8\) en \(c^*=2\). Zonder regularisatie was \(c^*=4\). De straf trekt de coëfficiënt naar nul, en hoe groter \(\lambda\), hoe sterker.` },
      { q: String.raw`Waarom heeft het ridge-stelsel \((A^TWA+\lambda I)c=A^TWf\) voor elke \(\lambda\gt0\) precies één oplossing, ook als \(A\) niet van volle rang is?`,
        opts: [String.raw`Omdat \(W\) een diagonaalmatrix is`, String.raw`Omdat \(A^TWA\) dan altijd inverteerbaar is`, String.raw`Omdat \(c^TA^TWAc\ge0\), dus \(c^T(A^TWA+\lambda I)c\ge\lambda\|c\|^2\gt0\) voor \(c\neq0\)`, String.raw`Dat geldt enkel als \(\lambda\gt1\)`],
        correct: 2,
        why: String.raw`\(A^TWA\) is positief semidefiniet, want \(c^TA^TWAc=\|D Ac\|^2\ge0\). Met \(\lambda I\) erbij wordt de matrix positief definiet, dus inverteerbaar. Alle eigenwaarden schuiven \(\lambda\) op. Daardoor daalt ook het conditiegetal als \(\lambda\) groeit.` },
      { q: String.raw`Wat gebeurt er met de benadering als je \(\lambda\) heel groot kiest?`,
        a: String.raw`De straf \(\lambda\|c\|^2\) overheerst de fout. De beste keuze is dan bijna \(c=0\), dus de benadering gaat naar de nulfunctie. Dat is oversmoothing. Je gooit naast de ruis ook de vorm van de functie weg. Bij \(\lambda=0\) heb je het andere uiterste, de gewone kleinste-kwadratenoplossing, die bij een hoge graad overfit. De goede \(\lambda\) ligt ertussen, en je kiest ze met de testfout.` },
      { h: 'LASSO en beperkingen' },
      { q: String.raw`Waarom maakt LASSO vaak coëfficiënten exact nul, en ridge bijna nooit?`,
        a: String.raw`Schrijf regularisatie als minimaliseren van \(E(c)\) met \(F(c)\le K\). De niveaukrommen van \(E\) zijn ellipsen rond de kleinste-kwadratenoplossing. De oplossing is het punt waar de kleinste ellips de bal raakt. De bal van ridge is rond, dus het raakpunt ligt meestal tussen de assen. De bal van LASSO is een ruit met hoeken op de assen. De ellips raakt vaak eerst zo'n hoek, en daar zijn alle coëfficiënten op één na nul.` },
      { q: String.raw`Je schrijft ridge als minimaliseren van de fout met \(\|c\|_2^2\le K\). Wat gebeurt er met \(K\) als je \(\lambda\) groter maakt?`,
        opts: [String.raw`\(K\) wordt groter`, String.raw`\(K\) blijft gelijk`, String.raw`\(K\) wordt kleiner`, String.raw`\(K\) wordt negatief`],
        correct: 2,
        why: String.raw`Een grotere \(\lambda\) maakt de coëfficiënten kleiner. In de vorm met beperking betekent dat een kleinere bal. Bij \(\lambda=0\) mag de bal zo groot zijn dat hij de kleinste-kwadratenoplossing bevat. Een kleine \(K\) dwingt de oplossing naar de oorsprong.` },
    ]);
  },
});
