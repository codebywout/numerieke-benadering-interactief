/* =====================================================================
   Hoofdstuk 1 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h1-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Wat, waarom en waarmee' },
      { q: String.raw`Je meet het verval van een radioactief mengsel en benadert de metingen met \(y(t)=\sum_k a_k e^{-\lambda_k t}\), zoals in (1.5). Wanneer is dat een niet-lineair benaderingsprobleem?`,
        opts: [String.raw`Als de metingen ruis bevatten`, String.raw`Als de vervalconstanten \(\lambda_k\) niet gekend zijn`, String.raw`Altijd, want \(e^{-\lambda_k t}\) is niet-lineair in \(t\)`, String.raw`Als je meer dan twee termen neemt`],
        correct: 1,
        why: String.raw`Een benadering is lineair als ze van de vorm (1.1) is, met vooraf gegeven basisfuncties. De functies \(e^{-\lambda_k t}\) mogen gerust niet-lineair in \(t\) zijn. Zolang je de stoffen kent, ken je de \(\lambda_k\) en zoek je enkel de \(a_k\). Moet je ook de \(\lambda_k\) zoeken, dan zijn de basisfuncties niet meer op voorhand gegeven. Dan is het probleem niet-lineair.` },
      { q: String.raw`Waarom benader je een periodiek signaal met periode \(T\) beter met \(1,\cos(\omega x),\sin(\omega x),\cos(2\omega x),\dots\) dan met veeltermen?`,
        a: String.raw`De basisfuncties hebben dan zelf de vorm van de data. Elke functie \(\cos(k\omega x)\) en \(\sin(k\omega x)\) met \(\omega=2\pi/T\) herhaalt zich na een periode \(T\). Een veelterm herhaalt zich nooit en gaat naar oneindig voor grote \(|x|\). Om een golf te volgen heb je dus veel termen nodig. Met een trigonometrische basis volstaan vaak enkele termen. Dat is de eerste reden uit de cursus om een andere basis te kiezen, namelijk de vorm van de kromme.` },
      { h: 'Vier veeltermbenaderingen van \\(e^x\\)' },
      { q: String.raw`Je breekt de Maclaurin-reeks van \(e^x\) af na de term in \(x^4\). Waar op \([-1,1]\) is de fout het grootst?`,
        opts: [String.raw`In \(x=0\)`, String.raw`Ongeveer even groot overal`, String.raw`In \(x=1\)`, String.raw`In \(x=-1\)`],
        correct: 2,
        why: String.raw`In \(x=0\) zijn de functiewaarde en de eerste vier afgeleiden exact. Daar is de fout nul en blijft ze lang klein. Verder van de oorsprong groeit ze, en het snelst naar rechts. In \(x=1\) is ze ongeveer \(10^{-2}\), in \(x=-1\) ongeveer \(7\cdot10^{-3}\). Een afgebroken Taylor-reeks is goed rond één punt en slecht aan de randen.` },
      { q: String.raw`Je vervangt het gewicht \(w(x)\equiv1\) in het kleinste-kwadratencriterium (1.13) door het Chebyshev-gewicht \(1/\sqrt{1-x^2}\). Wat gebeurt er met de benadering van graad 4 van \(e^x\)?`,
        opts: [String.raw`De coëfficiënten veranderen sterk, maar de fout blijft even groot`, String.raw`De fout wordt nul aan de randen`, String.raw`De benadering wordt de interpolerende veelterm in 5 equidistante punten`, String.raw`De fout wordt gelijkmatiger verspreid en de maximale fout daalt van ongeveer 0.0012 naar 0.00059`],
        correct: 3,
        why: String.raw`Het Chebyshev-gewicht geeft veel gewicht aan de randen. Daar was de fout het grootst, dus de benadering sluit er nu beter aan. De coëfficiënten veranderen maar weinig, toch halveert de maximale fout ongeveer. De fout is dan zeer gelijkmatig verspreid over het interval.` },
      { q: String.raw`De interpolerende veelterm in 5 punten en de kleinste-kwadratenbenadering zijn allebei van graad 4. Waarom verwacht je dat de tweede beter is?`,
        a: String.raw`Bij interpolatie gebruik je maar vijf functiewaarden van \(e^x\). Alles wat de functie tussen die punten doet, laat je ongebruikt. Het kleinste-kwadratencriterium (1.13) en het minimaxcriterium (1.12) kijken naar de afwijking over het hele interval. Ze gebruiken dus alle functiewaarden. Het minimaxcriterium geeft wel een moeilijk minimalisatieprobleem. Het kleinste-kwadratencriterium is veel eenvoudiger op te lossen.` },
      { h: 'Meetdata en de keuze van de graad' },
      { q: String.raw`Je hebt 11 ruizige metingen van \(\sin(2\pi x)\) op \([0,1]\). Welke graad kies je voor de veeltermbenadering?`,
        opts: [String.raw`Graad 1, want een rechte haalt de ruis weg`, String.raw`Graad 10, want dan is de fout in de meetpunten nul`, String.raw`Een tussengraad zoals 5, die de vorm volgt maar de ruis niet`, String.raw`Het maakt niet uit, de beste benadering is altijd dezelfde`],
        correct: 2,
        why: String.raw`Met graad 10 en 11 punten krijg je de interpolerende veelterm. Die volgt de ruis exact en zegt niets over de functie tussen de punten. Dat heet overfitting. Een rechte gooit naast de ruis ook de vorm van de sinus weg. Dat heet oversmoothing. In het voorbeeld van Figuur 1.7 is graad 5 een goede balans.` },
      { q: String.raw`In de praktijk ken je de functie die de data maakte niet. Hoe kan je dan toch merken dat een benadering te veel volgt?`,
        a: String.raw`Je kan niet vergelijken met de echte functie, dus je moet de benadering beoordelen op data die ze niet gezien heeft. Houd een deel van de meetpunten apart. Bepaal de benadering met de rest, en meet de fout op de apart gehouden punten. Bij overfitting is de fout op de gebruikte punten klein, maar op de nieuwe punten groot. Dit idee werkt hoofdstuk 7 uit als de generalisatiefout. Regularisatie is daar de manier om overfitting te vermijden.` },
    ]);
  },
});
