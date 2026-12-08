/* =====================================================================
   Hoofdstuk 12 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h12-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'De SVD en lage-rangbenaderingen' },
      { q: String.raw`Waarom bereken je de singuliere waarden niet als de wortels van de eigenwaarden van \(A^*A\)?`,
        a: String.raw`De eigenwaarden van \(A^*A\) zijn \(\sigma_i^2\). Een eigenwaardenalgoritme berekent ze met een fout van de orde \(\epsilon\|A^*A\|_2=\epsilon\sigma_1^2\). Voor een kleine \(\sigma_i\) is \(\sigma_i^2\) nog veel kleiner. Is \(\sigma_i^2\) kleiner dan die fout, dan blijft er geen enkel correct cijfer over. Via de matrix \(H\) met \(A\) en \(A^*\) als blokken krijg je eigenwaarden \(\pm\sigma_i\), met een fout van de orde \(\epsilon\sigma_1\). Dat kwadrateren vermijd je dus. In de praktijk gebruikt men orthogonale transformaties op \(A\) zelf.` },
      { q: String.raw`Een matrix heeft singuliere waarden \(5\), \(3\) en \(1\). Wat is \(\|A-B\|_2\) voor de beste benadering \(B\) van rang 1?`,
        opts: [String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(\sqrt{10}\)`, String.raw`\(4\)`],
        correct: 1,
        why: String.raw`De beste benadering van rang 1 is de afgeknotte SVD \(\sigma_1u_1v_1^*\). De fout is de som van de weggelaten lagen. Haar grootste singuliere waarde is \(\sigma_2=3\), dus \(\|A-B\|_2=3\) volgens (12.7). In de Frobeniusnorm zou het \(\sqrt{3^2+1^2}=\sqrt{10}\) zijn. Volgens Eckart, Young en Mirsky kan geen enkele matrix van rang 1 het beter.` },
      { q: String.raw`Waarom kan je de beste benadering van rang \(k\) niet vinden als een orthogonale projectie, zoals in hoofdstuk 2?`,
        opts: [String.raw`Omdat de 2-norm niet van een scalair product komt`, String.raw`Omdat de matrices van rang hoogstens \(k\) geen deelruimte vormen`, String.raw`Omdat de SVD niet uniek is`, String.raw`Omdat \(A\) niet vierkant is`],
        correct: 1,
        why: String.raw`Neem \(B_1=e_1e_1^T\) en \(B_2=e_2e_2^T\). Beide hebben rang 1, maar hun som \(I_2\) heeft rang 2. De verzameling is dus niet gesloten onder optellen. Een orthogonale projectie bestaat enkel op een deelruimte. Daarom heb je een eigen stelling nodig, de stelling van Eckart, Young en Mirsky.` },
      { h: 'Principal component analysis' },
      { q: String.raw`Je vergeet de datamatrix te centreren voor PCA. Alle punten liggen ver van de oorsprong. Waar wijst de eerste rechter singuliere vector dan ongeveer naartoe?`,
        opts: [String.raw`Naar de richting met de grootste spreiding`, String.raw`Naar het zwaartepunt van de wolk`, String.raw`Loodrecht op de wolk`, String.raw`Naar de richting met de kleinste spreiding`],
        correct: 1,
        why: String.raw`De SVD zoekt de richting \(r\) die \(\sum_i(r^Tx^{(i)})^2\) maximaal maakt. Liggen alle punten ver van de oorsprong, dan wint de richting naar de wolk, want daar zijn alle projecties groot. Je meet dan de afstand tot de oorsprong in plaats van de spreiding. Daarom trek je eerst van elke kolom haar gemiddelde af, zoals Veronderstelling 12.1 vraagt.` },
      { q: String.raw`Een gecentreerde datamatrix heeft rang 3. Hoe gebruik je de SVD om elke rij met twee getallen te beschrijven, en wat verlies je?`,
        a: String.raw`Neem de eerste twee rechter singuliere vectoren \(v_1\) en \(v_2\). De nieuwe coördinaten van rij \(x^{(i)}\) zijn \(v_1^Tx^{(i)}\) en \(v_2^Tx^{(i)}\). Dat is de afgeknotte SVD van rang 2. Wat je verliest, is de spreiding langs \(v_3\). Het aandeel spreiding dat je behoudt is \(\dfrac{\sigma_1^2+\sigma_2^2}{\sigma_1^2+\sigma_2^2+\sigma_3^2}\). Geen andere keuze van twee richtingen behoudt meer.` },
      { h: 'Fourier en wavelets' },
      { q: String.raw`Je maakt een Haar-stap op het blok met rijen \((6,2)\) en \((4,0)\), en deelt telkens door 4. Wat is het horizontale detail, links min rechts?`,
        opts: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`],
        correct: 2,
        why: String.raw`Het horizontale detail is \(\bigl((6+4)-(2+0)\bigr)/4=2\). Het gemiddelde is \(3\), het verticale detail \(\bigl((6+2)-(4+0)\bigr)/4=1\) en het diagonale \(\bigl((6+0)-(2+4)\bigr)/4=0\). Terugrekenen linksboven geeft \(3+2+1+0=6\). Het diagonale detail is nul en kost dus niets.` },
      { q: String.raw`Waarom geeft een ijle DCT-benadering vaak een goede benadering van een beeld met weinig coëfficiënten?`,
        a: String.raw`De DCT schrijft het beeld in een orthonormale basis van cosinussen. Een natuurlijk beeld verandert meestal geleidelijk. De energie zit dan vooral in de coëfficiënten bij lage frequenties, en de meeste andere zijn klein. Omdat de basis orthonormaal is, is de fout precies de norm van de weggelaten coëfficiënten. Je bewaart dus de grootste en laat de kleine weg. Dat is de beste keuze bij dat aantal coëfficiënten.` },
    ]);
  },
});
