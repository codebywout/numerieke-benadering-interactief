/* =====================================================================
   Examenvragen · hoofdstuk 3: Benaderen van functies
   ===================================================================== */
/* eenheidsbol van de max-norm (vierkant) en de 2-norm (cirkel), schaal 75, middelpunt (120, 100) */
const h3Bol = () => schets(290, 200, 'eenheidsbollen van de maximumnorm en de 2-norm', o =>
  o.lijn(20, 100, 225, 100, 'var(--line)') + o.lijn(120, 10, 120, 190, 'var(--line)')
  + `<rect x="45" y="25" width="150" height="150" fill="none" stroke="var(--hot)" stroke-width="2"/><circle cx="120" cy="100" r="75" fill="none" stroke="var(--accent)" stroke-width="2"/>`
  + o.lijn(195, 100, 195, 25, 'var(--hot)') + o.punt(195, 100) + o.punt(195, 25) + o.punt(195, 62.5, 'var(--warm)')
  + o.tekst(204, 116, 'x₁') + o.tekst(204, 24, 'x₂') + o.tekst(204, 67, '½(x₁ + x₂)', 'var(--warm)'),
  tex`Rood de eenheidsbol van \(\|\cdot\|_\infty\), blauw die van \(\|\cdot\|_2\). Het midden van \(x_1\) en \(x_2\) ligt nog op het rode vierkant. De cirkel bevat geen rechte stukken.`);

examLes({
  id: 'hE-h3',
  title: 'Hoofdstuk 3 · Benaderen van functies',
  lead: 'Drie examenvragen over afstanden, normen en Gram-Schmidt in een unitaire ruimte.',
  vragen: [
    {
      titel: 'Vraag 3.1 · De maximumnorm',
      stem: tex`<p>Beschouw de functionaal \(I(f)=\max_{x\in[a,b]}|f(x)|\).</p>`,
      les: [['h3-norm', 'Normen'], ['h3-strikt', 'Strikte normen'], ['h3-unitair', 'Unitaire ruimten']],
      delen: [
        {
          q: tex`Bewijs dat \(I(f)\) een norm definieert op \(C[a,b]\), de ruimte van continue functies op \([a,b]\).`,
          a: tex`<h4>1. Het maximum bestaat</h4>
<p>Een continue functie op een gesloten en begrensd interval bereikt haar maximum, dus \(I(f)\) is een reëel getal.</p>
<h4>2. De vier eigenschappen (3.19)</h4>
<ol><li>\(I(f)\ge0\), want het is een maximum van absolute waarden.</li>
<li>\(I(f)=0\) als en alleen als \(f=0\). Is \(I(f)=0\), dan is \(|f(x)|\le0\) en dus \(f(x)=0\) in elk punt. Omgekeerd is \(I(0)=0\).</li>
<li>\(I(af)=\max|a|\,|f(x)|=|a|\,I(f)\).</li>
<li>Driehoeksongelijkheid. Voor elke \(x\) is \(|f(x)+g(x)|\le|f(x)|+|g(x)|\le I(f)+I(g)\). De rechterkant hangt niet van \(x\) af. Neem links het maximum over \(x\), dan staat er \(I(f+g)\le I(f)+I(g)\).</li></ol>`,
        },
        {
          q: tex`Is het een strikte norm? Argumenteer.`,
          a: tex`<p><b>Antwoord.</b> Nee.</p>
<h4>1. Definitie</h4>
<p>Een norm is strikt als voor \(x_1\neq x_2\) met \(\|x_1\|=\|x_2\|=1\) altijd \(\|x_1+x_2\|<2\) geldt (3.29). De eenheidsbol bevat dan geen rechte stukken.</p>
<h4>2. Tegenvoorbeeld op \([0,1]\)</h4>
<p>Neem \(f(x)=1\) en \(g(x)=x\). Ze zijn verschillend en \(I(f)=I(g)=1\). Toch is</p>
$$I(f+g)=\max_{x\in[0,1]}(1+x)=2.$$
<p>Sterker nog, elke combinatie \((1-t)f+tg\) met \(t\in[0,1]\) heeft norm 1, want het maximum ligt in \(x=1\). Het hele lijnstuk tussen \(f\) en \(g\) ligt op de eenheidsbol.</p>
<h4>3. Gevolg</h4>
<p>Het gevolg is dat een beste benadering niet uniek hoeft te zijn. Benader bijvoorbeeld \(v(x)=1\) op \([0,1]\) met een veelvoud van \(x\). Voor elke \(c\in[0,2]\) loopt \(1-cx\) van \(1\) naar \(1-c\in[-1,1]\), dus \(I(1-cx)=1\). Alle \(c\in[0,2]\) zijn even goed.</p>`,
        },
        {
          q: tex`Voldoet deze norm aan de parallellogramgelijkheid? Welk gevolg kan je daaruit trekken?`,
          a: tex`<h4>1. De gelijkheid</h4>
<p>De parallellogramgelijkheid (3.35) is</p>
$$\|f+g\|^2+\|f-g\|^2=2\bigl(\|f\|^2+\|g\|^2\bigr).$$
<h4>2. Tegenvoorbeeld</h4>
<p>Neem weer \(f(x)=1\) en \(g(x)=x\) op \([0,1]\). Dan is \(I(f+g)=2\) en \(I(f-g)=\max|1-x|=1\). Links staat \(4+1=5\), rechts \(2(1+1)=4\). De gelijkheid geldt dus niet.</p>
<h4>3. Gevolg</h4>
<p>Volgens Stelling 3.3.5 komt een norm van een scalair product als en alleen als ze aan de parallellogramgelijkheid voldoet. Er bestaat dus geen scalair product met \((f,f)=I(f)^2\). \(C[a,b]\) met de maximumnorm is geen unitaire ruimte. Je kan de beste benadering dus niet vinden met een orthogonale projectie of een normaalstelsel. Dat past bij vraag b, want in een unitaire ruimte is de eenheidsbol altijd strikt convex (Stelling 3.3.6).</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 3.2 · Gram-Schmidt in een unitaire ruimte',
      stem: tex`<p>Beschouw een unitaire ruimte met scalair product \((\cdot,\cdot)\).</p>`,
      les: [['h3-projectie', 'Orthogonale projectie'], ['h2-gram-schmidt', 'Gram-Schmidt'], ['h4-recursie', 'De drietermsrecursie']],
      delen: [
        {
          q: tex`Bespreek in detail het Gram-Schmidt-algoritme om een geneste orthonormale basis van een deelruimte op te stellen, vertrekkend van een niet-orthogonale basis. Leg het verband met orthogonale projecties.`,
          a: tex`<h4>1. Het algoritme</h4>
<p>Neem een basis \(u_1,\ldots,u_n\) van de deelruimte \(D\). Voor \(j=1,\ldots,n\) doe je het volgende.</p>
$$v_j=u_j-\sum_{i=1}^{j-1}(u_j,q_i)\,q_i,\qquad q_j=\frac{v_j}{\|v_j\|},\qquad \|v_j\|=\sqrt{(v_j,v_j)}.$$
<h4>2. Verband met projecties</h4>
<p>De som is de orthogonale projectie van \(u_j\) op \(D_{j-1}=\langle q_1,\ldots,q_{j-1}\rangle\). Omdat de \(q_i\) orthonormaal zijn, zijn de coëfficiënten gewoon scalaire producten. Het normaalstelsel is diagonaal.</p>
<p>Die projectie is de beste benadering van \(u_j\) in \(D_{j-1}\). Wat overblijft, \(v_j\), is de fout van die beste benadering. Die staat loodrecht op \(D_{j-1}\), en dat is precies wat je nodig hebt voor de nieuwe basisvector.</p>
<h4>3. Waarom het werkt</h4>
<p>\(v_j\) is nooit nul, want \(u_j\) ligt niet in \(\langle u_1,\ldots,u_{j-1}\rangle\). De basis is genest, want \(\langle q_1,\ldots,q_j\rangle=\langle u_1,\ldots,u_j\rangle\) voor elke \(j\).</p>
<h4>4. De gewijzigde versie</h4>
<p>In de gewijzigde versie trek je de componenten één voor één af van de al aangepaste vector, \(v_j\leftarrow v_j-(v_j,q_i)q_i\) voor \(i=1,\ldots,j-1\). Dat is een opeenvolging van projecties op het complement van telkens één \(q_i\). Wiskundig is het hetzelfde, numeriek is het beter.</p>`,
        },
        {
          q: tex`Wat kan je zeggen over de hoeveelheid rekenwerk, uitgedrukt in het aantal scalaire producten?`,
          a: tex`<p>Stap \(j\) vraagt \(j-1\) scalaire producten voor de coëfficiënten en één voor de norm, samen \(j\). In totaal zijn dat</p>
$$\sum_{j=1}^n j=\frac{n(n+1)}2=O(n^2)$$
<p>scalaire producten. In een functieruimte is elk scalair product een integraal, dus dat is meestal het duurste deel van het werk.</p>`,
        },
        {
          q: tex`Wat is herorthogonalisatie in deze context? Wanneer en waarom kan het belangrijk zijn?`,
          a: tex`<h4>1. Wat er misgaat</h4>
<p>In eindige precisie staan de berekende \(q_j\) niet exact loodrecht op elkaar. Dat wordt erg als \(u_j\) bijna in de ruimte van de vorige vectoren ligt. Dan is \(v_j\) het kleine verschil van twee bijna gelijke grootheden, een gevaarlijke aftrekking.</p>
<h4>2. Herorthogonaliseren</h4>
<p>Herorthogonaliseren betekent dat je de orthogonalisatie een tweede keer doet. Stapsgewijs orthogonaliseer je elke \(v_j\) meteen nog eens tegen \(q_1,\ldots,q_{j-1}\). Simultaan herhaal je het hele algoritme op de gevonden \(q\)'s. Na één herhaling zijn ze meestal orthogonaal tot op machineprecisie.</p>
<h4>3. Wanneer belangrijk</h4>
<p>Het is belangrijk als je verder rekent alsof de basis orthonormaal is. Bijvoorbeeld de coëfficiënten van een beste benadering als \((f,q_k)\) berekenen veronderstelt een diagonaal normaalstelsel. Ook in Krylov-methodes zoals Arnoldi gebeurt na elke stap een herorthogonalisatie.</p>`,
        },
        {
          q: tex`Stel dat je een orthogonale rij veeltermen wil opstellen voor een bepaald scalair product. Is Gram-Schmidt vertrekkend van \(\{1,x,x^2,\ldots\}\) de meest efficiënte methode? Waarom wel of niet?`,
          a: tex`<p><b>Antwoord.</b> Nee, de drietermsrecursie is goedkoper.</p>
<h4>1. Vergelijk de kost</h4>
<p>Gram-Schmidt kost \(O(n^2)\) scalaire producten. Orthogonale veeltermen voldoen aan een drietermsrecursie (Stelling 4.2.3),</p>
$$\begin{aligned}\phi_k(x)&=\lambda_k\bigl((x-\alpha_k)\phi_{k-1}(x)-\beta_k\phi_{k-2}(x)\bigr),\\\alpha_k&=\frac{(x\phi_{k-1},\phi_{k-1})}{(\phi_{k-1},\phi_{k-1})},\qquad \beta_k=\frac{(x\phi_{k-1},\phi_{k-2})}{(\phi_{k-2},\phi_{k-2})}.\end{aligned}$$
<p>Per nieuwe veelterm heb je maar een vast aantal scalaire producten nodig, en noemers kan je hergebruiken. In totaal is dat \(O(n)\).</p>
<h4>2. Waarom vallen de andere termen weg?</h4>
<p>\(x\phi_{k-1}\) heeft graad \(k\) en je ontbindt ze in \(\phi_0,\ldots,\phi_k\). De coëfficiënt bij \(\phi_l\) bevat \((x\phi_{k-1},\phi_l)=(\phi_{k-1},x\phi_l)\). Voor \(l<k-2\) heeft \(x\phi_l\) graad lager dan \(k-1\), dus dat scalair product is nul. Dit steunt op \((xf,g)=(f,xg)\), wat geldt voor de gewone continue en discrete scalaire producten.</p>
<h4>3. Ook numeriek is de recursie beter</h4>
<p>De monomen \(1,x,x^2,\ldots\) zijn bijna lineair afhankelijk. De grammatrix is slecht geconditioneerd, zoals de Hilbertmatrix. Gram-Schmidt verliest dan veel orthogonaliteit.</p>`,
        },
        {
          q: tex`Kan je andere methodes, steunend op unitaire transformaties, gebruiken om te orthogonaliseren? Waarom wel of niet?`,
          a: tex`<p><b>Antwoord.</b> In een algemene unitaire ruimte niet rechtstreeks, in \(\mathbb R^m\) wel.</p>
<h4>1. Algemene ruimte</h4>
<p>Givens en Householder vermenigvuldigen langs links. Ze werken op de rijen van een matrix, dus op de componenten van de vectoren in een vaste orthonormale basis. Ze vormen \(A\) om tot \(R\) (Opmerking 2.2).</p>
<p>In een ruimte zoals \(C[a,b]\) heb je geen componenten of rijen. Om die te hebben, heb je al een orthonormale basis nodig, en die zoek je net. Gram-Schmidt werkt met kolommen. Het heeft enkel lineaire combinaties van vectoren en scalaire producten nodig, en die heb je in elke unitaire ruimte.</p>
<h4>2. Eindigdimensionale ruimte</h4>
<p>In een eindigdimensionale ruimte zoals \(\mathbb R^m\), eventueel met gewichten, kan het wel. Daar schrijf je de vectoren als kolommen van een matrix en gebruik je Householder of Givens, zoals bij discrete benadering met \(DA\) in §6.2.3.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 3.3 · Een afstand die geen norm geeft',
      stem: tex`<p>Beschouw de functie \(f(x,y)=\dfrac{|x-y|}{1+|x-y|}\) met \(x,y\in\mathbb R\).</p>`,
      les: [['h3-afstand', 'Afstand'], ['h3-norm', 'Normen'], ['h3-strikt', 'Strikte normen']],
      delen: [
        {
          q: tex`Is \(f\) een afstand?`,
          a: tex`<p><b>Antwoord.</b> Ja.</p>
<p>Controleer de vier eigenschappen van Definitie 3.1.1.</p>
<ol><li>\(f(x,y)\ge0\), want teller en noemer zijn niet negatief en de noemer is minstens 1.</li>
<li>\(f(x,y)=0\) als en alleen als \(|x-y|=0\), dus \(x=y\).</li>
<li>\(f(x,y)=f(y,x)\), want \(|x-y|=|y-x|\).</li>
<li>Driehoeksongelijkheid. Noem \(\varphi(t)=t/(1+t)\) voor \(t\ge0\). Die functie stijgt. Ze is ook subadditief, want
$$\begin{aligned}\varphi(s+t)&=\frac{s}{1+s+t}+\frac{t}{1+s+t}\\&\le\frac s{1+s}+\frac t{1+t}=\varphi(s)+\varphi(t).\end{aligned}$$
Uit \(|x-y|\le|x-z|+|z-y|\) volgt dan $$\begin{aligned}f(x,y)=\varphi(|x-y|)&\le\varphi(|x-z|+|z-y|)\\&\le f(z,x)+f(z,y).\end{aligned}$$</li></ol>`,
        },
        {
          q: tex`Kan je een geïnduceerde norm definiëren voor \(f\)?`,
          a: tex`<p><b>Antwoord.</b> Nee.</p>
<h4>1. \(f\) is niet homogeen</h4>
<p>Volgens Stelling 3.2.2 komt een afstand van een norm als en alleen als ze translatie-invariant (supermetrisch) en homogeen is.</p>
<p>\(f\) is wel translatie-invariant, want ze hangt enkel af van \(x-y\). Maar ze is niet homogeen. Bijvoorbeeld</p>
$$f(2,0)=\tfrac23\neq2\,f(1,0)=2\cdot\tfrac12=1.$$
<h4>2. Zonder rekenwerk</h4>
<p>Een norm zou \(\|x\|=f(x,0)\) moeten zijn, maar \(f\) is altijd kleiner dan 1. Een norm moet met \(|a|\) meeschalen en kan dus niet begrensd zijn. De cursus noemt \(f\) als voorbeeld van een supermetrische maar niet-homogene afstand.</p>`,
        },
        {
          q: tex`Geef een voorbeeld van een strikte norm. Waarom is die norm strikt?`,
          a: () => tex`<p><b>Antwoord.</b> De Euclidische norm \(\|x\|_2\) in \(\mathbb R^n\) is strikt, en in het algemeen elke norm die van een scalair product komt.</p>
<h4>1. Waarom ze strikt is</h4>
<p>Neem \(x_1\neq x_2\) met \(\|x_1\|=\|x_2\|=1\). De parallellogramgelijkheid geeft</p>
$$\|x_1+x_2\|^2=2\|x_1\|^2+2\|x_2\|^2-\|x_1-x_2\|^2=4-\|x_1-x_2\|^2<4,$$
<p>dus \(\|x_1+x_2\|<2\).</p>
<h4>2. Ter vergelijking</h4>
${h3Bol()}
<p>De 1-norm en de \(\infty\)-norm zijn niet strikt. Met \(x_1=(1,0)\) en \(x_2=(1,1)\) is \(\|x_1\|_\infty=\|x_2\|_\infty=1\) en \(\|x_1+x_2\|_\infty=2\).</p>`,
        },
        {
          q: tex`Bewijs dat de beste benadering in een strikt genormeerde ruimte bestaat en uniek is.`,
          a: tex`<p>Het gaat om Stelling 3.2.3. Zij \(D\) een eindigdimensionale deelruimte van een strikt genormeerde ruimte \(V\), en \(v\in V\).</p>
<h4>1. Ze bestaat</h4>
<p>Noem \(d=\inf\{\|v-w\|:w\in D\}\). Er is een rij \(w_k\in D\) met \(\|v-w_k\|\) dalend naar \(d\). Die rij is begrensd, want</p>
$$\|w_k\|\le\|w_k-v\|+\|v\|\le\|w_1-v\|+\|v\|.$$
<p>Schrijf \(w_k=\sum_{i=1}^nc_{ki}a_i\) in een basis van \(D\). Dan is de rij coëfficiëntvectoren ook begrensd. Volgens Bolzano-Weierstrass heeft ze een convergente deelrij, met limiet \((\hat c_1,\ldots,\hat c_n)\). Noem \(\zeta=\sum\hat c_ia_i\in D\). Dan geldt</p>
$$\|v-\zeta\|\le\underbrace{\|v-w_k\|}_{\to d}+\underbrace{\|w_k-\zeta\|}_{\to0},$$
<p>dus \(\|v-\zeta\|=d\). Het infimum wordt bereikt.</p>
<h4>2. Ze is uniek</h4>
<p>Stel dat \(v_1\neq v_2\) beide beste benaderingen zijn, met \(\|v-v_1\|=\|v-v_2\|=d\). Is \(d=0\), dan is \(v_1=v=v_2\). Anders liggen \(e_i=(v-v_i)/d\) op de eenheidsbol en zijn ze verschillend. Omdat de norm strikt is, geldt \(\|e_1+e_2\|<2\), en dus</p>
$$\Bigl\|v-\frac{v_1+v_2}2\Bigr\|=\frac d2\,\|e_1+e_2\|<d.$$
<p><b>Besluit.</b> Maar \(\tfrac12(v_1+v_2)\) ligt in \(D\) en zou dan een betere benadering zijn. Dat is een tegenspraak.</p>`,
        },
      ],
    },
  ],
});
