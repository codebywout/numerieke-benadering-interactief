/* =====================================================================
   Hoofdstuk 3 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h3-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Afstand en norm' },
      { q: String.raw`Je benadert de drie getallen \(0\), \(0\) en \(3\) door één constante \(c\). Welke \(c\) is de beste als je de grootste afwijking zo klein mogelijk maakt?`,
        opts: [String.raw`\(c=0\)`, String.raw`\(c=1\)`, String.raw`\(c=1.5\)`, String.raw`\(c=3\)`],
        correct: 2,
        why: String.raw`In de maximumnorm telt enkel de grootste afwijking, \(\max(|c|,|3-c|)\). Die is het kleinst in het midden, bij \(c=1.5\). In de 2-norm is het gemiddelde \(c=1\) de beste. In de 1-norm is het de mediaan \(c=0\). De beste benadering hangt dus af van hoe je afstand meet.` },
      { q: String.raw`Op \(\mathbb R^2\) stel je \(\|x\|=|x_1|\). Waarom is dat geen norm?`,
        opts: [String.raw`De driehoeksongelijkheid faalt`, String.raw`\(\|x\|=0\) kan voor een vector \(x\neq0\)`, String.raw`De homogeniteit \(\|ax\|=|a|\,\|x\|\) faalt`, String.raw`Het is wel een norm`],
        correct: 1,
        why: String.raw`Voor \(x=(0,1)\) is \(\|x\|=0\) terwijl \(x\neq0\). Een norm mag enkel nul zijn voor de nulvector. De homogeniteit en de driehoeksongelijkheid gelden hier wel.` },
      { h: 'Eenheidsbollen en uniciteit' },
      { q: String.raw`Waarom kan de beste benadering in de 1-norm of de maximumnorm meer dan één oplossing hebben, en in de 2-norm niet?`,
        a: String.raw`Zoek de beste benadering door een bol rond het te benaderen punt op te blazen tot hij de deelruimte raakt. De eenheidsbol van de 1-norm is een ruit, die van de maximumnorm een vierkant. Die hebben rechte zijden. Ligt zo'n zijde langs de deelruimte, dan raakt de bol een heel stuk tegelijk, en elk punt daarvan is een beste benadering. De bol van de 2-norm is strikt convex, zonder rechte stukken. Hij raakt dus in precies één punt. Stelling 3.2.3 zegt dat de beste benadering in een eindigdimensionale deelruimte van een strikt genormeerde ruimte uniek is.` },
      { q: String.raw`In \(C[0,1]\) met de maximumnorm neem je \(f(x)=1\) en \(g(x)=x\). Dan is \(\|f\|_\infty=\|g\|_\infty=1\) en \(\|f+g\|_\infty=2\). Wat toont dat aan?`,
        opts: [String.raw`De driehoeksongelijkheid geldt niet in \(C[0,1]\)`, String.raw`De maximumnorm komt van een scalair product`, String.raw`De eenheidsbol van \(C[0,1]\) is niet strikt convex`, String.raw`\(f\) en \(g\) zijn orthogonaal`],
        correct: 2,
        why: String.raw`Het midden \(\tfrac12(f+g)\) heeft norm 1, dus het ligt ook op de rand van de eenheidsbol. In een strikt convexe bol ligt het midden van een koorde tussen twee verschillende randpunten strikt binnen de bol. Hier niet. De driehoeksongelijkheid geldt wel, met gelijkheid.` },
      { h: 'Scalair product en projectie' },
      { q: String.raw`Neem \(x=(1,0)\) en \(y=(0,1)\) met de maximumnorm. Geldt de parallellogramgelijkheid \(\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2\)? Wat besluit je?`,
        a: String.raw`Links staat \(\|(1,1)\|_\infty^2+\|(1,-1)\|_\infty^2=1+1=2\). Rechts staat \(2\cdot1+2\cdot1=4\). De gelijkheid faalt, dus de maximumnorm komt niet van een scalair product. Een norm komt enkel van een scalair product als ze voor alle \(x\) en \(y\) aan de parallellogramgelijkheid voldoet. Eén tegenvoorbeeld volstaat dus.` },
      { q: String.raw`Wat is de beste benadering van graad 1 van \(f(x)=x^2\) in \(L^2[-1,1]\)?`,
        opts: [String.raw`\(\tfrac13\)`, String.raw`\(x\)`, String.raw`\(\tfrac12+\tfrac12x\)`, String.raw`\(0\)`],
        correct: 0,
        why: String.raw`Gebruik de orthogonale Legendre-basis \(P_0=1\), \(P_1=x\). Dan is \(d_k=(P_k,f)/(P_k,P_k)\). Je vindt \(d_0=\int_{-1}^1x^2\,dx\big/2=\tfrac13\) en \(d_1=\int_{-1}^1x^3\,dx\big/\tfrac23=0\), want \(x^3\) is oneven. De beste rechte is dus de constante \(\tfrac13\).` },
      { q: String.raw`Je hebt de beste benadering van graad \(n\) en wil er graad \(n+1\) van maken. Wat moet je herberekenen met een orthogonale basis, en wat met de monomiale basis?`,
        a: String.raw`Met een orthogonale basis is de grammatrix diagonaal. Elke coëfficiënt \(d_k=(\varphi_k,f)/(\varphi_k,\varphi_k)\) hangt dan enkel van zijn eigen basisfunctie af. Je berekent enkel de nieuwe \(d_{n+1}\), de rest blijft. Met monomen is de grammatrix vol. Een extra basisfunctie verandert dan alle coëfficiënten, en je moet het hele normaalstelsel opnieuw oplossen. Die grammatrix is bovendien bijna singulier, zoals de Hilbert-matrix in hoofdstuk 4.` },
    ]);
  },
});
