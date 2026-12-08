/* =====================================================================
   Hoofdstuk 2 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h2-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Basissen en projectoren' },
      { q: String.raw`De basis \(a_1,\dots,a_n\) is scheef. Waarom zijn de getallen \((a_i,v)\) dan niet de coëfficiënten van \(v\) in die basis? Wat moet je wel doen?`,
        a: String.raw`Schrijf \(v=\sum_j c_ja_j\) en neem het inwendig product met \(a_i\). Dan krijg je \((a_i,v)=\sum_j (a_i,a_j)\,c_j\). In elke vergelijking komen dus alle coëfficiënten voor, via de grammatrix \(G\) met elementen \((a_i,a_j)\). Je moet het stelsel \(Gc=[(a_i,v)]_i\) oplossen. Enkel bij een orthonormale basis is \(G=I\) en is \(c_i=(a_i,v)\) meteen. Bij bijna evenwijdige basisvectoren is \(G\) bovendien slecht geconditioneerd, zoals in Voorbeeld 2.1.` },
      { q: String.raw`Neem \(P=\begin{bmatrix}1&1\\0&0\end{bmatrix}\). Welke uitspraak is juist?`,
        opts: [String.raw`\(P\) is geen projector, want \(P\) is niet symmetrisch`, String.raw`\(P\) is de orthogonale projector op \(\langle e_1\rangle\)`, String.raw`\(P\) is een scheve projector op \(\langle e_1\rangle\) langs \(\langle[1\ \ {-1}]^T\rangle\)`, String.raw`\(P\) projecteert op \(\langle[1\ \ 1]^T\rangle\)`],
        correct: 2,
        why: String.raw`Reken na dat \(P^2=P\). Dus \(P\) is een projector. Het bereik is \(\langle e_1\rangle\), want elke uitkomst \(Px=[x_1+x_2\ \ 0]^T\) ligt op de eerste as. De nulruimte bevat de vectoren met \(x_1+x_2=0\), dus \(\langle[1\ \ {-1}]^T\rangle\). Die staat niet loodrecht op het bereik, dus de projector is scheef. Dat zie je ook aan \(P\neq P^*\) en aan \(\|P\|_2=\sqrt2\gt1\).` },
      { q: String.raw`\(P\) is een projector. Welke matrix is dan zeker ook een projector?`,
        opts: [String.raw`\(2P\)`, String.raw`\(I-P\)`, String.raw`\(I+P\)`, String.raw`\(-P\)`],
        correct: 1,
        why: String.raw`Reken \((I-P)^2=I-2P+P^2=I-P\). Dat is de complementaire projector. Hij projecteert op de nulruimte van \(P\), langs het bereik van \(P\). Bij \(2P\) vind je \((2P)^2=4P\neq2P\), tenzij \(P=0\).` },
      { h: 'QR-factorisatie' },
      { q: String.raw`Klassiek Gram-Schmidt geeft voor een slecht geconditioneerde \(A\) een \(\hat Q\) die duidelijk niet orthogonaal is. Waar gaat het precies mis, en wat helpt?`,
        a: String.raw`Het gaat mis bij de aftrekking in (2.22) als \(\|v_j\|_2\) klein is tegenover \(\|a_j\|_2\). Dan ligt \(a_j\) bijna in de ruimte van de vorige kolommen, en is wat overblijft vooral afrondingsfout. Gewijzigd Gram-Schmidt helpt een beetje, want het neemt het inwendig product met de huidige rest \(v_j\). Het verlies aan orthogonaliteit blijft er wel. Wat echt helpt, is herorthogonalisatie. Je orthogonaliseert de rest een tweede keer tegen \(q_1,\dots,q_{j-1}\).` },
      { q: String.raw`Je maakt een volle \(4\times3\)-matrix bovendriehoeks met Givens-rotaties. Hoeveel rotaties heb je nodig?`,
        opts: [String.raw`3`, String.raw`6`, String.raw`9`, String.raw`12`],
        correct: 1,
        why: String.raw`Elke rotatie maakt één element onder de diagonaal nul. In kolom 1 staan er 3 onder de diagonaal, in kolom 2 nog 2 en in kolom 3 nog 1. Samen zijn dat \(3+2+1=6\) rotaties. Een rotatie later in het algoritme raakt de nullen van vroegere kolommen niet aan, omdat ze twee rijen combineert die daar allebei al nul zijn.` },
      { q: String.raw`Bij Householder kies je \(v=x+\operatorname{sign}(x_1)\|x\|_2e_1\) en niet \(x-\operatorname{sign}(x_1)\|x\|_2e_1\). Waarom?`,
        a: String.raw`Beide keuzes geven een reflector die \(x\) op een veelvoud van \(e_1\) afbeeldt. In de eerste component van \(v\) tel je \(x_1\) en \(\pm\|x\|_2\) op. Met het teken van \(x_1\) hebben de twee termen hetzelfde teken, dus je telt echt op. Met het andere teken trek je twee bijna gelijke getallen van elkaar af als \(x\) bijna langs \(e_1\) ligt. Dat is een gevaarlijke aftrekking, waardoor \(v\) en dus de reflector onnauwkeurig worden.` },
      { h: 'Kleinste kwadraten' },
      { q: String.raw`Je benadert \(b=[1\ \ 2\ \ 6]^T\) door een veelvoud \(x\,a\) van \(a=[1\ \ 1\ \ 1]^T\). Wat is de beste \(x\) in de 2-norm?`,
        opts: [String.raw`\(x=2\)`, String.raw`\(x=3\)`, String.raw`\(x=6\)`, String.raw`\(x=9\)`],
        correct: 1,
        why: String.raw`De rest \(b-xa\) moet loodrecht op \(a\) staan, volgens Stelling 2.4.1. Dus \(a^T(b-xa)=0\), of \(x=a^Tb/a^Ta=9/3=3\). De rest \([-2\ \ {-1}\ \ 3]^T\) heeft inderdaad som nul, dus staat loodrecht op \(a\). De beste constante is hier het gemiddelde.` },
      { q: String.raw`Waarom los je een kleinste-kwadratenprobleem liever op met \(A=\hat Q\hat R\) dan met het normaalstelsel \(A^*Ax=A^*b\)?`,
        a: String.raw`Het normaalstelsel heeft conditiegetal \(\kappa(A^*A)=\kappa(A)^2\). Bij een goede fit verliest het normaalstelsel dus ongeveer twee keer zoveel cijfers als nodig. Met de QR-factorisatie wordt het stelsel \(\hat Rx=\hat Q^*b\). Omdat \(\hat Q\) orthonormale kolommen heeft, is \(\kappa(\hat R)=\kappa(A)\). Het conditiegetal wordt dus niet gekwadrateerd. Householder en Givens maken \(\hat Q\) bovendien met unitaire transformaties, zodat fouten niet worden uitvergroot.` },
    ]);
  },
});
