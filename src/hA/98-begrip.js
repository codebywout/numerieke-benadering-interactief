/* =====================================================================
   Bijlage A · oefenles: begripsvragen over de hele bijlage
   ===================================================================== */

lessons.push({
  id: 'hA-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Matrices, bereik en rang' },
      { q: String.raw`\(A\) heeft kolommen \(a_1\) en \(a_2\), en \(x=[2\ \ {-1}]^T\). Wat is \(Ax\)?`,
        opts: [String.raw`\(2a_1-a_2\)`, String.raw`\(2a_2-a_1\)`, String.raw`Het inwendig product van \(a_1\) en \(a_2\)`, String.raw`De vector \([2\ \ {-1}]^T\)`],
        correct: 0,
        why: String.raw`\(Ax\) is een lineaire combinatie van de kolommen van \(A\), met de elementen van \(x\) als coëfficiënten. Dus \(Ax=x_1a_1+x_2a_2=2a_1-a_2\). Daarom is het bereik \(\mathcal R(A)\) precies de ruimte opgespannen door de kolommen.` },
      { q: String.raw`\(A\in\mathbb R^{4\times6}\) heeft rang 4. Wat is de dimensie van de nulruimte \(\mathcal N(A)\)?`,
        opts: [String.raw`0`, String.raw`2`, String.raw`4`, String.raw`6`],
        correct: 1,
        why: String.raw`Er geldt \(\operatorname{rang}(A)+\dim\mathcal N(A)=n\), met \(n=6\) het aantal kolommen. Dus \(\dim\mathcal N(A)=6-4=2\). Zes kolommen in \(\mathbb R^4\) kunnen nooit lineair onafhankelijk zijn, dus er is altijd een niet-nul \(x\) met \(Ax=0\).` },
      { q: String.raw`\(A\in\mathbb C^{m\times n}\) met \(m\gt n\) heeft volle kolomrang. Waarom is \(A^+A=I_n\), maar \(AA^+\neq I_m\)?`,
        a: String.raw`Met \(A^+=(A^*A)^{-1}A^*\) is \(A^+A=(A^*A)^{-1}A^*A=I_n\). Omgekeerd is \(AA^+\) een \(m\times m\)-matrix met rang hoogstens \(n\lt m\). Ze kan dus niet de eenheidsmatrix zijn. Ze is de orthogonale projector op \(\mathcal R(A)\). Een vector die al in het bereik ligt, blijft gelijk. Een vector loodrecht op het bereik gaat naar nul.` },
      { h: 'Inwendig product en normen' },
      { q: String.raw`Waarom gebruik je over \(\mathbb C\) het inwendig product \(x^*y\) en niet \(x^Ty\)? Probeer het met \(x=[1\ \ \mathrm i]^T\).`,
        a: String.raw`Met \(x^Tx\) vind je \(1^2+\mathrm i^2=1-1=0\). Een vector die niet nul is, zou dan lengte nul hebben. Met de complex toegevoegde is \(x^*x=\bar1\cdot1+\bar{\mathrm i}\cdot\mathrm i=1+1=2\). In het algemeen is \(x^*x=\sum_i|x_i|^2\), en dat is altijd reëel en positief voor \(x\neq0\). Zonder de complex toegevoegde klopt ook het begrip loodrecht niet.` },
      { q: String.raw`Neem \(A\) met rijen \((2,-1)\) en \((-3,1)\). Wat is \(\|A\|_1\)?`,
        opts: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`],
        correct: 3,
        why: String.raw`\(\|A\|_1\) is de grootste kolomsom van de moduli. Kolom 1 geeft \(2+3=5\), kolom 2 geeft \(1+1=2\). Dus \(\|A\|_1=5\). De grootste rijsom is \(\|A\|_\infty=\max(3,4)=4\).` },
      { h: 'Eigenwaarden' },
      { q: String.raw`Een reële symmetrische matrix heeft eigenwaarden \(3\), \(1\) en \(-2\). Welke uitspraak is juist?`,
        opts: [String.raw`Ze is positief definiet`, String.raw`Er bestaat een \(x\) met \(x^TAx\lt0\)`, String.raw`Ze is singulier`, String.raw`Ze is niet diagonaliseerbaar`],
        correct: 1,
        why: String.raw`Neem voor \(x\) de eigenvector bij \(-2\). Dan is \(x^TAx=-2\,x^Tx\lt0\). De matrix is dus niet positief definiet, want daarvoor moeten alle eigenwaarden strikt positief zijn. Ze is niet singulier, want 0 is geen eigenwaarde. Een reële symmetrische matrix is altijd diagonaliseerbaar met een orthogonale matrix.` },
    ]);
  },
});
