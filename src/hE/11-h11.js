/* =====================================================================
   Examenvragen · hoofdstuk 11: Optimalisatie-algoritmes
   ===================================================================== */

/* Armijo-voorwaarde voor F(α) = 1 − 2α + 1.5α², γ = 1/3 (zoals de figuur bij de vraag) */
function h11Armijo() {
  const F = a => 1 - 2 * a + 1.5 * a * a;
  const xs = range(0, 1.2, 121);
  return `<figure class="fig-plot">${ui.plot({
    x: [0, 1.2], y: [-0.5, 1.1], height: 240, xlabel: 'α', ylabel: 'f',
    aria: 'functie f langs de zoekrichting met de raaklijn en de Armijo-lijn; aanvaarde stappen tot 8/9',
    series: [
      { pts: xs.map(a => [a, F(a)]), color: 'var(--accent)', width: 2.4, label: 'f(x + αp)' },
      { pts: xs.filter(a => a <= 0.75).map(a => [a, 1 - 2 * a]), color: 'var(--hot)', dash: '6 4', label: 'raaklijn, γ = 1' },
      { pts: xs.map(a => [a, 1 - (2 / 3) * a]), color: 'var(--warm)', width: 2, label: 'Armijo-lijn, γ = 1/3' },
      { pts: [[2 / 3, F(2 / 3)]], noLine: true, marker: true, color: 'var(--ok)', r: 5, label: 'exact minimum α = 2/3' },
      { pts: [[1, F(1)], [0.5, F(0.5)]], noLine: true, marker: true, color: 'var(--muted)', r: 4.5, label: 'backtracking, α = 1 en 1/2' },
    ],
  })}<figcaption>Backtracking weigert α = 1 (boven de Armijo-lijn) en aanvaardt α = 1/2. Elke α tot 8/9 voldoet.</figcaption></figure>`;
}

examLes({
  id: 'hE-h11',
  title: 'Hoofdstuk 11 · Optimalisatie-algoritmes',
  lead: 'Twee examenvragen, over de toegevoegde gradiënten en over steilste afdaling met lijnzoeken.',
  vragen: [
    {
      titel: 'Vraag 11.1 · De methode van de toegevoegde gradiënten',
      stem: tex`<p>Beschouw de methode van de toegevoegde gradiënten voor een lineair stelsel \(Ax=b\), met \(A\) symmetrisch positief definiet.</p>`,
      les: [['h11-cg', 'Toegevoegde gradiënten'], ['h11-cg-convergentie', 'Convergentie en voorconditionering']],
      delen: [
        {
          q: tex`Schrijf het algoritme in pseudocode en leg elk van de stappen uit.`,
          a: () => tex`<h4>1. Van stelsel naar minimum</h4>
<p>Je lost \(Ax=b\) op door de kwadratische functie</p>
$$f(x)=\tfrac12x^TAx-x^Tb \tag{11.4}$$
<p>te minimaliseren. Haar gradiënt is \(\nabla f(x)=Ax-b=-r\), met \(r\) het residu. De Hessiaan \(A\) is positief definiet, dus het enige minimum ligt waar \(Ax=b\) (Stelling 11.1.2).</p>
<h4>2. Het algoritme</h4>
${algo('Algoritme 12 · toegevoegde gradiënten voor stelsels, vereist A > 0, b, k_max en ε > 0', ['p⁽⁰⁾ = r⁽⁰⁾ = b,  x⁽⁰⁾ = 0', 'for k = 1, 2, …, k_max do', '    α⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾ / p⁽ᵏ⁻¹⁾ᵀAp⁽ᵏ⁻¹⁾', '    x⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾ + α⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', '    r⁽ᵏ⁾ = r⁽ᵏ⁻¹⁾ − α⁽ᵏ⁾ A p⁽ᵏ⁻¹⁾', '    if ‖r⁽ᵏ⁾‖₂ < ε then return x⁽ᵏ⁾', '    β⁽ᵏ⁾ = r⁽ᵏ⁾ᵀr⁽ᵏ⁾ / r⁽ᵏ⁻¹⁾ᵀr⁽ᵏ⁻¹⁾', '    p⁽ᵏ⁾ = r⁽ᵏ⁾ + β⁽ᵏ⁾ p⁽ᵏ⁻¹⁾', 'end for'])}
<h4>3. Uitleg per stap</h4>
<ol><li><b>Start.</b> Met \(x^{(0)}=0\) is \(r^{(0)}=b\). De eerste zoekrichting is de negatieve gradiënt, zoals bij steilste afdaling.</li>
<li><b>Stapgrootte.</b> Exact lijnzoeken. Langs \(x+\alpha p\) is $$\frac{d}{d\alpha}f(x+\alpha p)=p^T\bigl(A(x+\alpha p)-b\bigr)=-p^Tr+\alpha\,p^TAp.$$ Dat is nul voor
$$\alpha^{(k)}=\frac{p^{(k-1)T}r^{(k-1)}}{p^{(k-1)T}Ap^{(k-1)}}. \tag{11.5}$$
In het minimum staat de nieuwe gradiënt loodrecht op de zoekrichting. Omdat \(p^{(k-1)T}r^{(k-1)}=r^{(k-1)T}r^{(k-1)}\) (11.11), mag je ook de teller van het algoritme gebruiken.</li>
<li><b>Nieuwe benadering.</b> Een stap langs de zoekrichting.</li>
<li><b>Residu bijwerken.</b> \(r^{(k)}=b-Ax^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\). Zo is er per stap maar één product \(Ap^{(k-1)}\) nodig, dat je ook bij \(\alpha\) al gebruikte.</li>
<li><b>Stopcriterium.</b> Stop als het residu klein genoeg is.</li>
<li><b>Nieuwe zoekrichting.</b> Niet gewoon \(r^{(k)}\), zoals bij steilste afdaling, maar \(r^{(k)}\) plus een stukje van de vorige richting. Kies \(\beta^{(k)}\) zo dat de nieuwe richting \(A\)-orthogonaal (toegevoegd) is aan de vorige, \(p^{(k)T}Ap^{(k-1)}=0\). Dat geeft (11.13), en met (11.7) wordt dat de eenvoudige verhouding van de algoritmeregel. Zo bederft een nieuwe stap de minimalisatie in de vorige richtingen niet, en vermijd je het zigzaggen van steilste afdaling.</li></ol>
<h4>4. Kost</h4>
<p>Per stap kost dat één matrix-vectorproduct en enkele scalaire producten. \(A\) zelf verandert nooit, wat ideaal is voor grote ijle matrices.</p>`,
        },
        {
          q: tex`Toon aan dat de methode een Krylov-ruimte opbouwt.`,
          a: tex`<p>Te bewijzen (11.6). Zolang de methode niet geconvergeerd is, geldt</p>
$$\mathcal K_k(A,b)=\langle x^{(1)},\ldots,x^{(k)}\rangle=\langle p^{(0)},\ldots,p^{(k-1)}\rangle=\langle r^{(0)},\ldots,r^{(k-1)}\rangle.$$
<h4>1. Start van de inductie</h4>
<p>Voor \(k=1\) is \(r^{(0)}=p^{(0)}=b\) en \(x^{(1)}=\alpha^{(1)}b\). Alle drie spannen \(\langle b\rangle=\mathcal K_1\) op.</p>
<h4>2. Inductiestap</h4>
<p>Stel dat het geldt voor \(k\). Dan</p>
<ul><li>\(x^{(k+1)}=x^{(k)}+\alpha^{(k+1)}p^{(k)}\). Ligt \(p^{(k)}\) in \(\mathcal K_{k+1}\), dan ook \(x^{(k+1)}\).</li>
<li>\(r^{(k)}=r^{(k-1)}-\alpha^{(k)}Ap^{(k-1)}\). Hier is \(r^{(k-1)}\in\mathcal K_k\) en \(p^{(k-1)}\in\mathcal K_k\), dus \(Ap^{(k-1)}\in A\mathcal K_k\subseteq\mathcal K_{k+1}\). Dus \(r^{(k)}\in\mathcal K_{k+1}\).</li>
<li>\(p^{(k)}=r^{(k)}+\beta^{(k)}p^{(k-1)}\) is een combinatie van vectoren uit \(\mathcal K_{k+1}\).</li></ul>
<p><b>Besluit.</b> Elke nieuwe vector ligt dus in \(\mathcal K_{k+1}\). De residu's zijn onderling orthogonaal (11.7) en niet nul, dus lineair onafhankelijk. Dan spannen \(k+1\) van die vectoren een ruimte van dimensie \(k+1\) op, en dat is heel \(\mathcal K_{k+1}\).</p>`,
        },
        {
          q: tex`Toon aan dat de methode in elke iteratie de beste benadering vindt van de oplossing in de bijhorende Krylov-ruimte.`,
          a: tex`<p>"Beste" betekent hier in de \(A\)-norm \(\|e\|_A=\sqrt{e^TAe}\), met \(e^{(k)}=x^{(k)}-x^*\) de fout (Stelling 11.3.3),</p>
$$e^{(k)T}Ae^{(k)}=\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*). \tag{11.14}$$
<h4>1. Orthogonaliteit</h4>
<p>Je hebt eerst de orthogonaliteit nodig,</p>
$$r^{(k)T}r^{(j)}=0,\qquad p^{(k)T}Ap^{(j)}=0,\qquad j=0,\ldots,k-1. \tag{11.7–11.8}$$
<p>Dat bewijs je samen met inductie. Vermenigvuldig de update van het residu links met \(r^{(j)T}\),</p>
$$r^{(k)T}r^{(j)}=r^{(k-1)T}r^{(j)}-\alpha^{(k)}r^{(j)T}Ap^{(k-1)}. \tag{11.9}$$
<p>Voor \(j\lt k-1\) zijn beide termen nul volgens de inductiehypothese. Voor de tweede term schrijf je \(r^{(j)}\) als combinatie van \(p^{(j)}\) en \(p^{(j-1)}\), en die zijn \(A\)-orthogonaal op \(p^{(k-1)}\). Voor \(j=k-1\) is het rechterlid nul precies voor \(\alpha^{(k)}=r^{(k-1)T}r^{(k-1)}/r^{(k-1)T}Ap^{(k-1)}\) (11.10). Met \(r^{(k-1)}=p^{(k-1)}-\beta^{(k-1)}p^{(k-2)}\) en de \(A\)-orthogonaliteit wordt de noemer \(p^{(k-1)T}Ap^{(k-1)}\), en dat is de \(\alpha^{(k)}\) van het algoritme. De tweede eigenschap gaat analoog, met de update van \(p\) en de keuze van \(\beta\).</p>
<h4>2. Het bewijs</h4>
<p>Elke \(x\in\mathcal K_k\) is \(x=x^{(k)}+\Delta x\) met \(\Delta x\in\mathcal K_k\). Dan</p>
$$(x-x^*)^TA(x-x^*)=e^{(k)T}Ae^{(k)}+2e^{(k)T}A\Delta x+\Delta x^TA\Delta x.$$
<p>Nu is \(Ae^{(k)}=Ax^{(k)}-b=-r^{(k)}\), en \(r^{(k)}\) staat loodrecht op \(r^{(0)},\ldots,r^{(k-1)}\), dus op heel \(\mathcal K_k\). De middelste term is nul. De laatste is \(\ge0\) omdat \(A\gt0\). Het minimum ligt dus bij \(\Delta x=0\).</p>
<h4>3. Gevolgen</h4>
<p>Omdat \(\mathcal K_{k-1}\subseteq\mathcal K_k\), daalt \(\|e^{(k)}\|_A\) monotoon (11.15). En na hoogstens \(m\) stappen is \(\mathcal K_k=\mathbb R^m\) en de fout nul.</p>`,
        },
        {
          q: tex`Kan je een verband geven met veeltermbenadering? Hoe kan dat verband uitgebuit worden om de methode van de toegevoegde gradiënten te versnellen?`,
          a: tex`<h4>1. De fout is een veelterm in \(A\)</h4>
<p>Elk punt van \(\mathcal K_k(A,b)\) is \(q(A)b\) met \(q\) een veelterm van graad \(\lt k\). Met \(b=-Ae^{(0)}\) (want \(x^{(0)}=0\)) is de fout \(q(A)b-x^*=\bigl(I-Aq(A)\bigr)e^{(0)}=p(A)e^{(0)}\), met \(p(z)=1-zq(z)\). Dat is een veelterm van graad \(\le k\) met \(p(0)=1\). Uit c volgt dan (Stelling 11.3.4)</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}e^{(0)}\right\|_A^2. \tag{11.18}$$
<h4>2. Wanneer gaat het snel?</h4>
<p>De fout is dus klein als er een veelterm van lage graad bestaat met \(p(0)=1\) die klein is in alle eigenwaarden van \(A\).</p>
<ul><li>Heeft \(A\) maar \(n\) verschillende eigenwaarden, neem dan \(p(z)=\prod_{i=1}^n(1-z/\lambda_i)\). De fout is exact nul na \(n\) stappen. Een matrix van \(1000\times1000\) met drie verschillende eigenwaarden is in drie stappen opgelost. Met eigenwaarden 1, 4 en 10 is het relatieve residu na drie stappen ongeveer \(10^{-14}\).</li>
<li>Liggen de eigenwaarden in een paar kleine clusters, ver van \(0\), dan volstaat een lage graad om ze allemaal af te dekken. Dan convergeert de methode snel.</li></ul>
<h4>3. Versnellen</h4>
<p>Dat doe je dus door de eigenwaarden te clusteren. Dat heet <b>voorconditioneren</b>. Kies een inverteerbare \(D\) en los het equivalente stelsel op,</p>
$$\bigl(D^{-1}AD^{-T}\bigr)y=D^{-1}b,\qquad x=D^{-T}y.$$
<p>De matrix \(D^{-1}AD^{-T}\) is weer symmetrisch positief definiet, maar heeft andere eigenwaarden. \(D\) moet zo gekozen zijn dat die beter geclusterd zijn, en dat stelsels met \(D\) en \(D^T\) goedkoop op te lossen zijn. In Voorbeeld 11.2 is de diagonaal dominant, en de keuze \(D_{ii}=\sqrt{A_{ii}}\) maakt alle diagonaalelementen 1. Dan haal je \(10^{-8}\) al na 15 in plaats van 22 iteraties.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 11.2 · Steilste afdaling en lijnzoeken',
      stem: tex`<p>Beschouw een niet-lineair optimalisatieprobleem \(\min_xf(x)\).</p>`,
      les: [['h11-basis', 'Gradiënt en richtingsafgeleide'], ['h11-steilste', 'Steilste afdaling']],
      delen: [
        {
          q: tex`Toon aan dat de doelfunctie het sterkst daalt in de richting van de negatieve gradiënt.`,
          a: tex`<h4>1. De richtingsafgeleide</h4>
<p>Neem een eenheidsvector \(s\) en kijk naar de rechte \(x(\alpha)=x+\alpha s\). Langs die rechte is \(F(\alpha)=f(x+\alpha s)\) een functie van één veranderlijke. Met de kettingregel is de richtingsafgeleide</p>
$$\frac{dF(\alpha)}{d\alpha}=\sum_{i=1}^n\frac{\partial f(x)}{\partial x_i}\frac{dx_i(\alpha)}{d\alpha}=\nabla f(x)^Ts. \tag{11.1}$$
<h4>2. Cauchy-Schwarz</h4>
<p>Volgens de ongelijkheid van Cauchy-Schwarz is</p>
$$\nabla f(x)^Ts\ge-\|\nabla f(x)\|_2\,\|s\|_2=-\|\nabla f(x)\|_2,$$
<p>met gelijkheid als en slechts als \(s\) een negatief veelvoud is van \(\nabla f(x)\), dus \(s=-\nabla f(x)/\|\nabla f(x)\|_2\).</p>
<p><b>Besluit.</b> In die richting is de helling het meest negatief, en daalt \(f\) dus het sterkst.</p>`,
        },
        {
          q: tex`Om de stapgrootte in die richting te bepalen zagen we twee manieren, een lijnzoekmethode en backtracking met de Armijo-voorwaarde. Leg van beide de werking uit en vergelijk hun eigenschappen.`,
          a: () => tex`<p>Steilste afdaling herhaalt twee stappen. Kies de zoekrichting \(p^{(k)}=-\nabla f(x^{(k-1)})\), en kies een stapgrootte \(\alpha\) zodat \(f(x^{(k-1)}+\alpha p^{(k)})\) voldoende kleiner is.</p>
<h4>1. Exact lijnzoeken</h4>
<p>Neem de beste stap langs de rechte,</p>
$$\alpha^{(k)}=\arg\min_{\alpha\gt0}f\bigl(x^{(k-1)}+\alpha p^{(k)}\bigr).$$
<p>Dat geeft per stap de grootste daling.</p>
<p>Maar het is een eendimensionaal optimalisatieprobleem, dat je voor een algemene \(f\) zelf weer iteratief moet oplossen. Dat is duur.</p>
<p>De beste stap per iteratie geeft niet noodzakelijk snelle convergentie. Opeenvolgende richtingen staan loodrecht op elkaar, en bij langgerekte hoogtelijnen zigzagt de methode.</p>
<h4>2. Backtracking met Armijo</h4>
<p>Start met \(\alpha=1\) en halveer tot de Armijo-voorwaarde geldt,</p>
$$f\big(x^{(k-1)}+\alpha p^{(k)}\big)\le f\big(x^{(k-1)}\big)+\gamma\,\alpha\,\nabla f(x^{(k-1)})^Tp^{(k)}, \tag{11.2}$$
<p>met \(\gamma\in(0,1)\) een parameter van het algoritme. Het rechterlid is de raaklijn, maar met een helling die met \(\gamma\) verminderd is. Je eist dus een daling die minstens een vast deel is van wat de raaklijn voorspelt.</p>
<h4>3. Voorbeeld</h4>
${h11Armijo()}
<p>Stel dat langs de zoekrichting \(f=1-2\alpha+1.5\alpha^2\), dus de helling in \(\alpha=0\) is \(-2\). Neem \(\gamma=\tfrac13\). De Armijo-lijn is \(1-\tfrac23\alpha\), en de voorwaarde geldt voor \(\alpha\le\tfrac89\). Backtracking probeert \(\alpha=1\), met \(f=0.5\) boven de lijn (\(0.333\)), dus te groot. Dan \(\alpha=\tfrac12\), met \(f=0.375\le0.667\). Die wordt aanvaard. Het exacte minimum ligt bij \(\alpha=\tfrac23\).</p>
<h4>4. Vergelijking</h4>
<ul><li>Exact lijnzoeken geeft de grootste daling per stap, maar kost per stap een volledige eendimensionale minimalisatie.</li>
<li>Backtracking kost maar enkele functie-evaluaties per stap. Het garandeert toch een monotone daling, want het rechterlid van (11.2) is kleiner dan \(f(x^{(k-1)})\).</li>
<li>Met \(\gamma=1\) (de raaklijn zelf) zou je bijna nooit een stap aanvaarden, want een convexe functie ligt boven haar raaklijn. Een kleinere \(\gamma\) laat redelijke stappen toe. Te grote stappen worden geweigerd, want daar stijgt \(f\) boven de lijn. Zo vermijd je instabiliteit.</li>
<li>Door te starten met \(\alpha=1\) en pas daarna te verkleinen, vermijd je onnodig kleine stappen, waarmee de methode vroegtijdig zou stilvallen.</li></ul>
<p><b>Besluit.</b> In de praktijk gebruikt men daarom bijna altijd backtracking. Het is een goed evenwicht tussen te kleine en te grote stappen.</p>`,
        },
      ],
    },
  ],
});
