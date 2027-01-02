/* =====================================================================
   Examenvragen · zelfgemaakte oefenvragen in examenstijl
   Geen echte examenvragen. Ze gaan over stof die in de echte vragen niet
   of nauwelijks voorkomt. examLes toont ze onder de echte vragen.
   Dit bestand staat vóór de hoofdstukken, zodat examLes de lijst kent.
   ===================================================================== */
const OEFEN = {};

/* rechte 5/6 + 3t/2 door drie punten, schaal 80 op de t-as en 42 op de y-as */
const oefRechte = () => schets(300, 200, 'drie meetpunten, de beste rechte en de verticale residus', o => {
  const X = t => 60 + 80 * t, Y = y => 186 - 42 * y, p = t => 5 / 6 + 1.5 * t, d = [[0, 1], [1, 2], [2, 4]];
  return o.lijn(X(-.3), Y(p(-.3)), X(2.2), Y(p(2.2)), 'var(--accent)')
    + d.map(([t, y]) => `<line x1="${X(t)}" y1="${Y(y)}" x2="${X(t)}" y2="${Y(p(t))}" stroke="var(--hot)" stroke-width="4"/><circle cx="${X(t)}" cy="${Y(y)}" r="3" fill="var(--ink)"/>`).join('')
    + o.tekst(X(0) - 8, Y(1) - 10, '(0, 1)', 'var(--ink)', 'end') + o.tekst(X(1) + 10, Y(2) + 14, '(1, 2)') + o.tekst(X(2) - 10, Y(4) - 6, '(2, 4)', 'var(--ink)', 'end');
}, tex`De beste rechte \(\tfrac56+\tfrac32t\). De korte rode stukjes zijn de residu's \(\tfrac16,-\tfrac13,\tfrac16\).`);

/* fout x^2 - 1/2 op [-1, 1] */
const oefMinimax = () => schets(300, 170, 'de fout x kwadraat min een half raakt afwisselend de grenzen plus en min een half', o => {
  const X = x => 150 + 100 * x, Y = y => 85 - 110 * y;
  const pad = range(-1, 1, 41).map(x => `${X(x).toFixed(1)},${Y(x * x - .5).toFixed(1)}`).join(' ');
  return o.lijn(40, Y(.5), 260, Y(.5), 'var(--muted)', true) + o.lijn(40, Y(-.5), 260, Y(-.5), 'var(--muted)', true) + o.lijn(40, Y(0), 260, Y(0), 'var(--line)')
    + `<polyline points="${pad}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>` + o.punt(X(-1), Y(.5), 'var(--hot)') + o.punt(X(0), Y(-.5), 'var(--hot)') + o.punt(X(1), Y(.5), 'var(--hot)')
    + o.tekst(266, Y(.5) + 5, '½') + o.tekst(266, Y(-.5) + 5, '−½');
}, tex`De fout \(x^2-\tfrac12\) bereikt haar maximum drie keer, met afwisselend teken.`);

/* ruit |c1| + |c2| = 2.5 en de cirkel rond f = (3, 0.4) die haar raakt in (2.5, 0) */
const oefLasso = () => schets(300, 215, 'de ruit van de 1-norm wordt door een cirkelvormige hoogtelijn geraakt in een hoekpunt', o => {
  const s = 38, X = x => 115 + s * x, Y = y => 107 - s * y;
  return o.lijn(5, Y(0), 290, Y(0), 'var(--line)') + o.lijn(X(0), 4, X(0), 211, 'var(--line)')
    + `<polygon points="${X(2.5)},${Y(0)} ${X(0)},${Y(2.5)} ${X(-2.5)},${Y(0)} ${X(0)},${Y(-2.5)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>`
    + `<circle cx="${X(3)}" cy="${Y(.4)}" r="${s * Math.hypot(.5, .4)}" fill="none" stroke="var(--warm)" stroke-width="2"/>` + o.punt(X(3), Y(.4), 'var(--warm)') + o.punt(X(2.5), Y(0), 'var(--hot)')
    + o.tekst(X(3) + 2, Y(.4) - 32, 'f', 'var(--warm)', 'middle') + o.tekst(X(2.5) - 12, Y(0) + 20, '(2.5, 0)', 'var(--hot)', 'end') + o.tekst(X(0) + 14, 14, 'c₂', 'var(--muted)') + o.tekst(290, Y(0) + 18, 'c₁', 'var(--muted)', 'end');
}, tex`De toegelaten ruit \(|c_1|+|c_2|\le2.5\). De kleinste hoogtelijn rond \(f\) die de ruit bereikt, raakt ze in een hoekpunt. Daar is \(c_2=0\).`);

/* pad 1-2-3-4, doorgeknipt in het midden */
const oefPad = () => schets(300, 95, 'pad met vier knopen, doorgeknipt tussen knoop 2 en knoop 3', o => {
  const x = [45, 115, 185, 255];
  return o.lijn(x[0], 45, x[3], 45) + o.lijn(150, 12, 150, 82, 'var(--hot)', true)
    + x.map((v, i) => `<circle cx="${v}" cy="45" r="15" fill="var(--surface)" stroke="${i < 2 ? 'var(--accent)' : 'var(--warm)'}" stroke-width="2.4"/>` + o.tekst(v, 50, i + 1, 'var(--ink)', 'middle')).join('');
}, 'De snede breekt één boog door, die tussen knoop 2 en knoop 3.');

OEFEN['hE-h2'] = [{
  titel: 'Oefenvraag 2.1 · Het normaalstelsel',
  stem: tex`<p>Je benadert \(b\in\mathbb R^m\) door \(Ax\), met \(A\in\mathbb R^{m\times n}\) en \(m>n\).</p>`,
  les: [['h2-kk', 'Kleinste kwadraten'], ['h2-basissen', 'Basissen']],
  delen: [
    {
      q: tex`Bewijs dat \(\hat x\) de norm \(\|Ax-b\|_2\) minimaal maakt als \(A^T(b-A\hat x)=0\). Wanneer is \(\hat x\) uniek?`,
      a: tex`<h4>1. Het residu staat loodrecht</h4>
<p>\(A^T(b-A\hat x)=0\) zegt dat het residu \(b-A\hat x\) loodrecht staat op elke kolom van \(A\), dus op heel \(\mathcal R(A)\).</p>
<h4>2. Pythagoras</h4>
<p>Neem een willekeurige \(x\). Dan ligt \(A\hat x-Ax\) in \(\mathcal R(A)\), dus loodrecht op het residu. Met de stelling van Pythagoras is</p>
$$\|b-Ax\|_2^2=\|b-A\hat x\|_2^2+\|A\hat x-Ax\|_2^2\ge\|b-A\hat x\|_2^2.$$
<p>Geen enkele \(x\) doet het dus beter dan \(\hat x\).</p>
<h4>3. Uniciteit</h4>
<p>Gelijkheid geldt enkel als \(Ax=A\hat x\). De benadering \(A\hat x\) is dus altijd uniek. \(\hat x\) zelf is uniek als \(A\) volle kolomrang heeft. Dan is \(A^TA\) inverteerbaar en \(\hat x=(A^TA)^{-1}A^Tb\). Anders zijn er oneindig veel oplossingen.</p>`,
    },
    {
      q: tex`Bepaal met het normaalstelsel de beste rechte \(x_1+x_2t\) door de punten \((0,1)\), \((1,2)\) en \((2,4)\). Controleer je antwoord met het residu.`,
      a: () => tex`<h4>1. Het stelsel</h4>
$$A=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\quad b=\begin{bmatrix}1\\2\\4\end{bmatrix}.$$
$$A^TA=\begin{bmatrix}3&3\\3&5\end{bmatrix},\quad A^Tb=\begin{bmatrix}7\\10\end{bmatrix}.$$
<h4>2. Oplossen</h4>
<p>De tweede vergelijking min de eerste geeft \(2x_2=3\), dus \(x_2=\tfrac32\). Dan is \(3x_1=7-\tfrac92=\tfrac52\), dus \(x_1=\tfrac56\).</p>
${oefRechte()}
<h4>3. Controle</h4>
<p>Het residu is \(r=b-A\hat x=[\tfrac16\ \ {-\tfrac13}\ \ \tfrac16]^T\). De som is 0, en \(0\cdot\tfrac16-1\cdot\tfrac13+2\cdot\tfrac16=0\). Dus \(A^Tr=0\), zoals het hoort. De fout is \(\|r\|_2=\sqrt{1/6}\approx0.408\).</p>`,
    },
    {
      q: tex`Herhaal de berekening met de basis \(\{1,\,t-1\}\). Wat is het voordeel, ook als je later een kwadratische term toevoegt?`,
      a: tex`<h4>1. De basis is orthogonaal</h4>
<p>In de drie punten zijn de basisvectoren \(a_1=[1\ 1\ 1]^T\) en \(a_2=[-1\ 0\ 1]^T\). Hun inwendig product is 0, dus het normaalstelsel is diagonaal. Elke coëfficiënt volgt apart,</p>
$$\frac{a_1^Tb}{a_1^Ta_1}=\frac73,\qquad \frac{a_2^Tb}{a_2^Ta_2}=\frac{-1+4}{2}=\frac32.$$
<p>De rechte is \(\tfrac73+\tfrac32(t-1)=\tfrac56+\tfrac32t\), dezelfde als in b.</p>
<h4>2. Het voordeel</h4>
<p>Je hoeft geen stelsel op te lossen. Voeg je een derde vector toe die loodrecht staat op \(a_1\) en \(a_2\), dan blijven \(\tfrac73\) en \(\tfrac32\) gelijk en komt er enkel een term bij. Met een scheve basis veranderen alle coëfficiënten.</p>`,
    },
  ],
}];

OEFEN['hE-h3'] = [{
  titel: 'Oefenvraag 3.1 · De grammatrix',
  stem: tex`<p>Beschouw vectoren \(\vec a_1,\ldots,\vec a_n\) in een unitaire ruimte met scalair product \((\cdot,\cdot)\).</p>`,
  les: [['h3-projectie', 'Orthogonale projectie'], ['h4-criterium', 'Kleinste kwadraten met veeltermen']],
  delen: [
    {
      q: tex`Definieer de grammatrix \(G\). Bewijs dat \(G\) Hermitiaans positief definiet is als en alleen als de vectoren lineair onafhankelijk zijn.`,
      a: tex`<h4>1. Definitie</h4>
<p>\(G\) is de \(n\times n\) matrix met elementen \(G_{ij}=(\vec a_i,\vec a_j)\). Uit de eigenschappen van het scalair product volgt \(G=G^*\).</p>
<h4>2. De kwadratische vorm</h4>
<p>Neem \(v=[v_1\cdots v_n]^T\in\mathbb C^n\). Door de lineariteit is</p>
$$v^*Gv=\Bigl(\sum_iv_i\vec a_i,\ \sum_jv_j\vec a_j\Bigr)=\Bigl\|\sum_iv_i\vec a_i\Bigr\|^2\ge0.$$
<h4>3. Onafhankelijk geeft positief definiet</h4>
<p>Zijn de vectoren onafhankelijk, dan is \(\sum_iv_i\vec a_i\neq0\) voor elke \(v\neq0\). Dus \(v^*Gv>0\).</p>
<h4>4. Afhankelijk geeft niet positief definiet</h4>
<p>Zijn ze afhankelijk, dan bestaat er een \(v\neq0\) met \(\sum_iv_i\vec a_i=0\). Dan is \(v^*Gv=0\), en \(G\) is niet positief definiet.</p>`,
    },
    {
      q: tex`Neem \(L_2[0,1]\) met \(w(x)=1\). Bepaal de beste benadering van \(f(x)=x^2\) in de ruimte \(\langle1,x\rangle\), en de norm van de fout.`,
      a: tex`<h4>1. Stel het normaalstelsel op</h4>
<p>De elementen zijn \(\int_0^1x^{i+j}dx=\tfrac1{i+j+1}\). Het rechterlid bestaat uit \((1,x^2)=\tfrac13\) en \((x,x^2)=\tfrac14\).</p>
$$\begin{bmatrix}1&\tfrac12\\\tfrac12&\tfrac13\end{bmatrix}\begin{bmatrix}c_0\\c_1\end{bmatrix}=\begin{bmatrix}\tfrac13\\\tfrac14\end{bmatrix}.$$
<h4>2. Los op</h4>
<p>Trek de helft van de eerste vergelijking af van de tweede. Dat geeft \(\tfrac1{12}c_1=\tfrac1{12}\), dus \(c_1=1\) en \(c_0=\tfrac13-\tfrac12=-\tfrac16\). De beste benadering is \(y(x)=x-\tfrac16\).</p>
<h4>3. De fout</h4>
<p>De fout is \(r(x)=x^2-x+\tfrac16\). Ze staat loodrecht op \(1\) en \(x\), dus</p>
$$\|r\|^2=(r,x^2)=\tfrac15-\tfrac14+\tfrac1{18}=\tfrac1{180},\qquad\|r\|\approx0.0745.$$`,
    },
    {
      q: tex`Waarom gebruik je deze aanpak niet voor een hoge graad? Wat doe je in de plaats?`,
      a: tex`<h4>1. Het probleem</h4>
<p>De grammatrix van \(1,x,\ldots,x^n\) op \([0,1]\) is de Hilbert-matrix. Die is uiterst slecht geconditioneerd. Voor \(n=4\) is \(\kappa(G)\approx4.8\cdot10^5\), en voor \(n=10\) al ongeveer \(5\cdot10^{14}\). In dubbele precisie blijft er dan bijna geen correct cijfer over. De functies \(x^k\) gaan op \([0,1]\) steeds meer op elkaar lijken, dus de basis is heel scheef.</p>
<h4>2. De oplossing</h4>
<p>Vervang de basis door een orthonormale basis \(\vec q_1,\ldots,\vec q_n\), met Gram-Schmidt en eventueel herorthogonalisatie. Dan is \(G=I\) en is de beste benadering</p>
$$\hat y=\sum_{i=1}^n(\vec q_i,\vec v)\,\vec q_i.$$
<p>Heb je toch de coëfficiënten in de oude basis nodig, los dan het driehoekige stelsel \(\hat Rc=d\) op, met \(d_i=(\vec q_i,\vec v)\).</p>`,
    },
  ],
}];

OEFEN['hE-h4'] = [
  {
    titel: 'Oefenvraag 4.1 · De foutenkromme en het minimaxcriterium',
    stem: tex`<p>Je benadert een continue functie \(f\) op \([a,b]\) door een veelterm \(y_n\) van graad \(n\).</p>`,
    les: [['h4-continu', 'De foutenkromme, Smith en interpolatie'], ['h4-klassiek', 'Legendre, Chebyshev en minimax']],
    delen: [
      {
        q: tex`Bewijs dat de fout van de kleinste-kwadratenbenadering nul wordt in minstens \(n+1\) punten van \((a,b)\).`,
        a: tex`<h4>Idee</h4>
<p>De fout \(r_n=f-y_n\) staat loodrecht op alle veeltermen van graad \(\le n\). Met te weinig tekenwisselingen kan dat niet.</p>
<h4>1. Veronderstel het tegendeel</h4>
<p>Stel dat \(r_n\) maar \(m\le n\) tekenwisselingen heeft in \((a,b)\), in \(x_1,\ldots,x_m\). Neem</p>
$$V(x)=(x-x_1)(x-x_2)\cdots(x-x_m).$$
<p>\(V\) wisselt van teken in precies dezelfde punten. Dus \(r_nV\) wisselt nooit van teken, en</p>
$$\int_a^bw(x)\,r_n(x)\,V(x)\,dx\neq0.$$
<h4>2. De tegenspraak</h4>
<p>\(V\) heeft graad \(m\le n\), dus de orthogonaliteit geeft net dat die integraal nul is. Dat is een tegenspraak. Er zijn dus minstens \(n+1\) tekenwisselingen. Omdat \(r_n\) continu is, is ze in elk van die punten nul. (Is \(f\) zelf een veelterm van graad \(\le n\), dan is \(r_n\equiv0\) en is er niets te bewijzen.)</p>`,
      },
      {
        q: tex`Formuleer de equioscillatiestelling. Bepaal ermee de beste minimaxbenadering van graad 1 voor \(f(x)=x^2\) op \([-1,1]\).`,
        a: () => tex`<h4>1. De stelling</h4>
<p>\(y_n\) is een beste minimaxbenadering van graad \(n\) als en alleen als er \(n+2\) punten zijn waar de fout haar maximale grootte bereikt, met afwisselend teken (Stelling 4.4.8).</p>
<h4>2. Het voorbeeld</h4>
<p>Voor \(n=1\) zoek je dus 3 zulke punten. Probeer \(y_1(x)=\tfrac12\). De fout \(x^2-\tfrac12\) is \(+\tfrac12\) in \(-1\), \(-\tfrac12\) in \(0\) en \(+\tfrac12\) in \(1\).</p>
${oefMinimax()}
<p><b>Besluit.</b> \(y_1(x)=\tfrac12\) is de beste, met maximale fout \(\tfrac12\). De fout is precies \(\tfrac12T_2(x)\), want \(T_2(x)=2x^2-1\).</p>`,
      },
      {
        q: tex`Bereken voor dezelfde \(f\) de kleinste-kwadratenbenadering van graad 1, met \(w(x)=1\) en met \(w(x)=1/\sqrt{1-x^2}\). Vergelijk met b.`,
        a: tex`<h4>1. Gewicht 1</h4>
<p>De basis \(\{1,x\}\) is orthogonaal op \([-1,1]\). De coëfficiënt van \(x\) is nul, want \(x^3\) is oneven. De constante is</p>
$$a_0=\frac{\int_{-1}^1x^2dx}{\int_{-1}^11\,dx}=\frac{2/3}{2}=\frac13.$$
<p>De benadering is \(\tfrac13\). De maximale fout is \(\tfrac23\), in \(x=\pm1\).</p>
<h4>2. Chebyshev-gewicht</h4>
<p>Schrijf \(x^2=\tfrac12T_0(x)+\tfrac12T_2(x)\). De \(T_k\) zijn orthogonaal voor dit gewicht, dus de benadering van graad 1 is het stuk met \(T_0\) en \(T_1\), dat is \(\tfrac12\).</p>
<h4>3. Vergelijking</h4>
<p>De Chebyshev-benadering valt hier samen met de minimaxbenadering. In het algemeen ligt ze er dichtbij, want de fout is ongeveer \(-a_{n+1}T_{n+1}\) en die oscilleert gelijkmatig. Met gewicht 1 is de fout groter aan de randen. Daarom gebruikt men in de praktijk zelden een apart minimaxalgoritme.</p>`,
      },
    ],
  },
  {
    titel: 'Oefenvraag 4.2 · Het rekenschema van Smith',
    stem: tex`<p>Gegeven is \(y_n(x)=\sum_{k=0}^na_k\phi_k(x)\), met \(\phi_0=\lambda_0\), \(\phi_{-1}=0\) en</p>
$$\phi_k(x)=\lambda_k\bigl((x-\alpha_k)\phi_{k-1}(x)-\beta_k\phi_{k-2}(x)\bigr),\qquad k\ge1.$$`,
    les: [['h4-continu', 'De foutenkromme, Smith en interpolatie'], ['h4-recursie', 'Drietermsrecursie en nulpunten']],
    delen: [
      {
        q: tex`Geef het rekenschema van Smith en bewijs dat het \(y_n(x)\) oplevert.`,
        a: tex`<h4>1. Het schema</h4>
<p>Start met \(b_{n+2}=b_{n+1}=0\). Bereken voor \(k=n,n-1,\ldots,0\)</p>
$$b_k=a_k+\lambda_{k+1}(x-\alpha_{k+1})b_{k+1}-\lambda_{k+2}\beta_{k+2}b_{k+2}.$$
<p>Dan is \(y_n(x)=b_0\lambda_0\).</p>
<h4>2. Het bewijs</h4>
<p>Los het schema op naar \(a_k\), vermenigvuldig met \(\phi_k\) en tel op over \(k\). Verzamel daarna de termen per \(b_k\).</p>
<p>Voor \(k\ge1\) is de factor bij \(b_k\)</p>
$$\phi_k-\lambda_k(x-\alpha_k)\phi_{k-1}+\lambda_k\beta_k\phi_{k-2}=0,$$
<p>want dat is net de recursie. Enkel \(b_0\phi_0=b_0\lambda_0\) blijft over.</p>`,
      },
      {
        q: tex`Bereken met het schema \(y(x)=1+2T_1(x)+3T_2(x)\) in \(x=\tfrac12\).`,
        a: tex`<h4>1. De parameters</h4>
<p>\(T_0=1\), \(T_1=xT_0\) en \(T_2=2xT_1-T_0\). Dus \(\lambda_0=\lambda_1=1\), \(\lambda_2=2\), alle \(\alpha_k=0\) en \(\lambda_2\beta_2=1\).</p>
<h4>2. Het schema</h4>
<ul><li>\(b_2=3\)</li><li>\(b_1=2+2\cdot\tfrac12\cdot3=5\)</li><li>\(b_0=1+1\cdot\tfrac12\cdot5-1\cdot3=\tfrac12\)</li></ul>
<p>Dus \(y(\tfrac12)=\tfrac12\).</p>
<h4>3. Controle</h4>
<p>\(T_1(\tfrac12)=\tfrac12\) en \(T_2(\tfrac12)=-\tfrac12\), dus \(1+1-\tfrac32=\tfrac12\).</p>`,
      },
      {
        q: tex`Welke andere manieren zijn er om \(y_n(x)\) te evalueren? Wat is het voordeel van Smith?`,
        a: tex`<ul><li><b>Omzetten naar machten van \(x\)</b> en dan Horner gebruiken. Je moet dan eerst de coëfficiënten \(c_k\) van \(\sum c_kx^k\) berekenen.</li>
<li><b>Eerst alle \(\phi_k(x)\) berekenen</b> met de recursie, en daarna de som maken.</li></ul>
<p>Smith heeft geen omzetting nodig. Je gebruikt enkel de \(a_k\) en de parameters \(\lambda_k,\alpha_k,\beta_k\). Zo vermijd je de monomiale basis, die slecht geconditioneerd is. De kost per punt is \(O(n)\), en je bewaart maar twee vorige waarden.</p>`,
      },
    ],
  },
];

OEFEN['hE-h5'] = [{
  titel: 'Oefenvraag 5.1 · Afgeleiden en periodieke splines',
  stem: tex`<p>Beschouw \(s(x)=\sum_{i=-k}^{n-1}c_iN_{i,k+1}(x)\) op \([t_0,t_n]\). Voor de B-splines geldt</p>
$$N_{i,k+1}'(x)=k\left(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\right).$$`,
  les: [['h5-deboor', 'Evalueren en afleiden met de Boor'], ['h5-uitbreidingen', 'Samenvallende knooppunten en periodieke splines']],
  delen: [
    {
      q: tex`Toon aan dat \(s'\) een splinefunctie van graad \(k-1\) is en leid haar coëfficiënten af.`,
      a: tex`<h4>1. Vul de afgeleide in</h4>
<p>Neem de afgeleide term per term. Elke \(N_{i,k}\) komt dan twee keer voor. Eén keer met factor \(c_i\), en één keer met factor \(-c_{i-1}\) uit de term ervoor.</p>
<h4>2. Groepeer per B-spline</h4>
$$s'(x)=\sum_{i=-(k-1)}^{n-1}c_i^{(1)}N_{i,k}(x),\qquad c_i^{(1)}=k\,\frac{c_i-c_{i-1}}{t_{i+k}-t_i}. \tag{5.37}$$
<p>De twee randtermen \(N_{-k,k}\) en \(N_{n,k}\) vallen weg, want die zijn nul op \([t_0,t_n)\).</p>
<p><b>Besluit.</b> \(s'\) is een combinatie van B-splines van graad \(k-1\). Je evalueert ze met de Boor, en herhaalt dit voor hogere afgeleiden.</p>`,
    },
    {
      q: tex`Neem \(k=2\), knooppunten \(t_i=i\) en \(c_{-2}=1\), \(c_{-1}=3\), \(c_0=2\). Bepaal \(s'(x)\) op \([0,1)\).`,
      a: tex`<h4>1. De nieuwe coëfficiënten</h4>
<p>Met \(t_{i+2}-t_i=2\) en \(k=2\) is \(c_i^{(1)}=c_i-c_{i-1}\). Dus \(c_{-1}^{(1)}=2\) en \(c_0^{(1)}=-1\).</p>
<h4>2. De lineaire B-splines</h4>
<p>Op \([0,1)\) is \(N_{-1,2}(x)=1-x\) en \(N_{0,2}(x)=x\). Dus</p>
$$s'(x)=2(1-x)-x=2-3x.$$
<h4>3. Controle</h4>
<p>Op \([0,1)\) zijn de kwadratische B-splines \(\tfrac12(1-x)^2\), \(\tfrac12(1+2x-2x^2)\) en \(\tfrac12x^2\). Dat geeft \(s(x)=2+2x-\tfrac32x^2\), met afgeleide \(2-3x\).</p>`,
    },
    {
      q: tex`Wat is een periodieke splinefunctie? Wat is de dimensie van de bijhorende ruimte, en hoe maak je een basis?`,
      a: tex`<h4>1. Definitie en dimensie</h4>
<p>Een periodieke spline voldoet aan \(s^{(j)}(a)=s^{(j)}(b)\) voor \(j=0,\ldots,k-1\). Ze dient om gesloten krommen te modelleren. Die \(k\) voorwaarden verlagen de dimensie van \(n+k\) naar \(n\).</p>
<h4>2. De knooppunten</h4>
<p>De extra knooppunten mag je niet vrij kiezen. Ze herhalen de inwendige knooppunten,</p>
$$t_{-i}=t_{n-i}-(b-a),\qquad t_{n+i}=t_i+(b-a),\qquad i=1,\ldots,k.$$
<p>Daardoor is \(N_{-i,k+1}\) een verschoven kopie van \(N_{n-i,k+1}\).</p>
<h4>3. De basis</h4>
<p>Veronderstel \(n\ge k\). De eerste \(n-k\) functies zijn gewone B-splines. Bij de laatste \(k\) plak je de twee kopieën samen,</p>
$$B_{i,k+1}=\begin{cases}N_{i,k+1}&i=0,\ldots,n-k-1\\N_{i,k+1}+N_{i-n,k+1}&i=n-k,\ldots,n-1.\end{cases}$$
<p>Wat rechts uit het interval valt, komt zo links weer binnen.</p>`,
    },
  ],
}];

OEFEN['hE-h6'] = [{
  titel: 'Oefenvraag 6.1 · De methode van Forsythe in de praktijk',
  stem: tex`<p>Je benadert meetwaarden \(f_i\) in punten \(x_i\), \(i=1,\ldots,N\), met veeltermen \(p_k\) die orthogonaal zijn voor het discrete scalair product met gewichten \(w_i\).</p>`,
  les: [['h6-forsythe', 'De methode van Forsythe']],
  delen: [
    {
      q: tex`Geef de formules van de methode. Waarom bewaar je de waarden \(p_k(x_i)\) en niet de coëfficiënten van \(p_k\)?`,
      a: tex`<h4>1. De formules</h4>
<p>Met monische veeltermen, \(p_{-1}=0\) en \(p_0=1\), is</p>
$$p_k(x)=(x-\alpha_k)p_{k-1}(x)-\beta_kp_{k-2}(x),$$
$$\alpha_k=\frac{\sum_iw_ix_ip_{k-1}(x_i)^2}{\sum_iw_ip_{k-1}(x_i)^2},$$
$$\beta_k=\frac{\sum_iw_ix_ip_{k-1}(x_i)p_{k-2}(x_i)}{\sum_iw_ip_{k-2}(x_i)^2},$$
$$a_k=\frac{\sum_iw_ip_k(x_i)f_i}{\sum_iw_ip_k(x_i)^2}.$$
<h4>2. Waarom waarden bewaren?</h4>
<p>De formules gebruiken enkel de waarden \(p_k(x_i)\). Die volgen direct uit de recursie. Je bewaart alleen de waarden van de twee vorige veeltermen.</p>
<p>Met coëfficiënten moet je elke veelterm telkens opnieuw evalueren in alle punten. Dat is veel rekenwerk, en grote coëfficiënten maken het onstabiel.</p>`,
    },
    {
      q: tex`Bepaal met \(w_i=1\) de beste benadering van graad 2 voor \(x=(0,1,2,3)\) en \(f=(1,2,2,5)\).`,
      a: tex`<h4>1. Graad 0</h4>
<p>\(p_0=(1,1,1,1)\) en \(a_0=\tfrac{10}4=2.5\).</p>
<h4>2. Graad 1</h4>
<p>\(\alpha_1=\tfrac{0+1+2+3}4=1.5\), dus \(p_1=(-1.5,-0.5,0.5,1.5)\) met \(\sum p_1^2=5\). Dan is</p>
$$a_1=\frac{-1.5-1+1+7.5}5=1.2.$$
<h4>3. Graad 2</h4>
<p>\(\alpha_2=\tfrac{0+0.25+0.5+6.75}5=1.5\) en \(\beta_2=\tfrac{0-0.5+1+4.5}4=1.25\). Dus \(p_2=(x-1.5)p_1-1.25\,p_0=(1,-1,-1,1)\) en</p>
$$a_2=\frac{1-2-2+5}4=0.5.$$
<h4>4. Resultaat</h4>
$$y_2(x)=2.5+1.2(x-1.5)+0.5\bigl((x-1.5)^2-1.25\bigr).$$
<p>In de vier punten geeft dat \((1.2,\ 1.4,\ 2.6,\ 4.8)\).</p>`,
    },
    {
      q: tex`In de praktijk vervang je \(f_i\) in de teller van \(a_k\) door het residu \(r_{k-1,i}\). Waarom mag dat, en waarom is het beter?`,
      a: tex`<h4>1. Het is exact hetzelfde</h4>
<p>Het residu is \(r_{k-1,i}=f_i-\sum_{j\lt k}a_jp_j(x_i)\). De afgetrokken termen staan loodrecht op \(p_k\), dus ze dragen niets bij tot de teller.</p>
<h4>2. Het is nauwkeuriger</h4>
<p>Voor grote \(k\) worden de waarden \(p_k(x_i)\) groot en wisselen ze van teken. Afrondingsfouten werken dan sterk door. De residu's worden kleiner als \(k\) stijgt, dus de invloed van die fouten ook.</p>
<h4>3. Controle op het voorbeeld</h4>
<p>Na graad 1 is het residu \((0.3,\ 0.1,\ -1.1,\ 0.7)\). Dan is \(a_2=\tfrac{0.3-0.1+1.1+0.7}4=0.5\), zoals in b.</p>`,
    },
    {
      q: tex`Hoe kies je de gewichten als de meetfouten verschillen per punt? En als je de relatieve fout klein wil?`,
      a: tex`<ul><li><b>Verschillende meetfouten.</b> Neem \(w_i=1/s_i^2\), met \(s_i\) de spreiding van de meting in \(x_i\). Een onzekere meting telt dan minder mee. Ken je de spreiding niet, neem dan \(w_i=1\).</li>
<li><b>Relatieve fout.</b> Je wil \(\sum_iw_i\bigl(\tfrac{f_i-y_n(x_i)}{f_i}\bigr)^2\) minimaal. Dat is een gewone kleinste-kwadratenbenadering met gewichten \(w_i^\star=w_i/f_i^2\). Dit kan niet als een \(f_i\) nul is.</li></ul>`,
    },
  ],
}];

OEFEN['hE-h7'] = [{
  titel: 'Oefenvraag 7.1 · Waarom LASSO coëfficiënten nul maakt',
  stem: tex`<p>Beschouw \(E_{reg}(c)=\|D(Ac-f)\|_2^2+\lambda F(c)\), met \(\lambda>0\).</p>`,
  les: [['h7-ridge', 'Regularisatie en ridge regression'], ['h7-lasso', 'LASSO en regularisatie als beperking']],
  delen: [
    {
      q: tex`Neem \(A=D=I\), \(f=[3\ \ 0.4]^T\) en \(\lambda=1\). Bereken de oplossing voor ridge regression en voor LASSO.`,
      a: tex`<p>Omdat \(A=I\), mag je elke coëfficiënt apart minimaliseren.</p>
<h4>1. Ridge regression</h4>
<p>Het stelsel \((A^TA+\lambda I)c=A^Tf\) wordt \(2c=f\), dus \(c=[1.5\ \ 0.2]^T\). Beide coëfficiënten krimpen met dezelfde factor. Geen enkele wordt nul.</p>
<h4>2. LASSO</h4>
<p>Minimaliseer \((c_k-f_k)^2+|c_k|\).</p>
<ul><li>Voor \(c_k>0\) is de afgeleide \(2(c_k-f_k)+1\). Die is nul in \(c_k=f_k-\tfrac12\).</li>
<li>Voor \(f_1=3\) geeft dat \(c_1=2.5\).</li>
<li>Voor \(f_2=0.4\) zou \(c_2=-0.1\) zijn, en dat is niet positief. Voor elke \(c_2>0\) stijgt de functie dus. Voor \(c_2\lt0\) is de afgeleide \(2(c_2-0.4)-1\lt0\), dus daar daalt ze tot aan 0. Het minimum is \(c_2=0\).</li></ul>
<p><b>Besluit.</b> LASSO geeft \([2.5\ \ 0]^T\). De kleine coëfficiënt is exact nul.</p>`,
    },
    {
      q: tex`Verklaar dit verschil meetkundig, door regularisatie te zien als optimalisatie met een beperking.`,
      a: () => tex`<h4>1. De beperking</h4>
<p>Je kan het probleem ook schrijven als het minimaliseren van \(\|D(Ac-f)\|_2^2\) met \(F(c)\le K\). Bij elke \(\lambda\) hoort een \(K\). Is de beperking actief, dan voeg je ze met een Lagrangevermenigvuldiger toe aan de doelfunctie, en krijg je weer \(E_{reg}\).</p>
<h4>2. De vorm van het toegelaten gebied</h4>
${oefLasso()}
<p>De oplossing ligt waar de kleinste hoogtelijn van de doelfunctie het toegelaten gebied raakt.</p>
<ul><li>Bij de 1-norm is dat gebied een ruit. Haar hoekpunten liggen op de assen, en de hoogtelijnen raken vaak net daar. Dan is een coëfficiënt exact nul.</li>
<li>Bij de 2-norm is het een cirkel zonder hoekpunten. Het raakpunt ligt dan bijna nooit precies op een as.</li></ul>`,
    },
    {
      q: tex`Hangt de oplossing af van de gekozen basis? Vergelijk met de beste benadering zonder regularisatie.`,
      a: tex`<p><b>Antwoord.</b> Ja, met regularisatie wel.</p>
<p>Zonder regularisatie is de beste benadering in een deelruimte uniek, welke basis je ook kiest. De basis beïnvloedt dan enkel de numerieke nauwkeurigheid.</p>
<p>Met regularisatie straf je de grootte van de coëfficiënten. Dezelfde veelterm heeft in een andere basis andere coëfficiënten, dus een andere \(F(c)\). Zo is \(x^2=\tfrac12T_0+\tfrac12T_2\). In de monomiale basis is \(\|c\|_2^2=1\), in de Chebyshev-basis \(\tfrac12\).</p>`,
    },
    {
      q: tex`Hoe kies je \(\lambda\)? Wat gebeurt er voor \(\lambda\to0\) en \(\lambda\to\infty\)?`,
      a: tex`<ul><li>Voor \(\lambda\to0\) krijg je de gewone beste benadering, met kans op overfitting.</li>
<li>Voor \(\lambda\to\infty\) gaan alle coëfficiënten naar 0. De benadering volgt de data dan niet meer.</li></ul>
<p>Een goede waarde ligt ertussen. Bereken de oplossing voor verschillende \(\lambda\), en kies die met de kleinste generalisatiefout op data die je niet voor de training gebruikte. De trainingsfout is hiervoor niet bruikbaar, want die is altijd het kleinst voor \(\lambda=0\).</p>`,
    },
  ],
}];

OEFEN['hE-h8'] = [{
  titel: 'Oefenvraag 8.1 · Eigenschappen van de graaf-Laplaciaan',
  stem: tex`<p>Zij \(L=D-A\) de graaf-Laplaciaan van een enkelvoudige graaf met \(N\) knopen en verzameling bogen \(B\).</p>`,
  les: [['h8-partitioneren', 'Graafpartitionering']],
  delen: [
    {
      q: tex`Toon aan dat \(x^TLx=\sum_{(i,j)\in B}(x_i-x_j)^2\). Leid daaruit af dat \(L\) symmetrisch positief semi-definiet is en een eigenwaarde nul heeft.`,
      a: tex`<h4>1. De kwadratische vorm</h4>
<p>De matrix \(D\) bevat de graden. Elke boog \((i,j)\) telt één keer mee in \(g(i)\) en één keer in \(g(j)\). In \(x^TAx\) komt elke boog twee keer voor. Dus</p>
$$x^TLx=\sum_ig(i)x_i^2-x^TAx=\sum_{(i,j)\in B}(x_i^2+x_j^2-2x_ix_j).$$
<p>Elke term is een volkomen kwadraat, \((x_i-x_j)^2\).</p>
<h4>2. Semi-definiet</h4>
<p>Een som van kwadraten is nooit negatief, dus \(x^TLx\ge0\). \(L\) is symmetrisch omdat \(D\) en \(A\) dat zijn.</p>
<h4>3. Eigenwaarde nul</h4>
<p>De som van rij \(i\) van \(L\) is \(g(i)-g(i)=0\). Dus \(L\mathbf 1=0\), en \(\mathbf 1=[1\cdots1]^T\) is een eigenvector bij eigenwaarde 0.</p>`,
    },
    {
      q: tex`Toon aan dat de multipliciteit van eigenwaarde nul gelijk is aan het aantal verbonden componenten.`,
      a: tex`<p>Stel \(Lx=0\). Dan is \(x^TLx=0\), dus volgens a is \(x_i=x_j\) voor elke boog. Langs een pad blijft \(x\) dus constant. Bijgevolg is \(x\) constant op elke verbonden component.</p>
<p>Omgekeerd geeft elke vector die constant is op elke component \(Lx=0\). De nulruimte heeft dus als basis de vectoren die 1 zijn op één component en 0 op de andere. Dat zijn er evenveel als er componenten zijn. \(L\) is symmetrisch, dus de multipliciteit is gelijk aan de dimensie van de nulruimte.</p>`,
    },
    {
      q: tex`Partitioneer het pad \(1-2-3-4\) in twee gelijke delen met de eigenvector bij de op één na kleinste eigenwaarde. Vergelijk met de ondergrens \(\tfrac N4\lambda_{N-1}\).`,
      a: () => tex`<h4>1. De Laplaciaan</h4>
$$L=\begin{bmatrix}1&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&1\end{bmatrix}.$$
<p>De eigenwaarden zijn \(0\), \(2-\sqrt2\approx0.586\), \(2\) en \(2+\sqrt2\approx3.414\).</p>
<h4>2. De Fiedler-vector</h4>
<p>Neem \(v=[1\ \ \sqrt2-1\ \ 1-\sqrt2\ \ {-1}]^T\). De eerste rij van \(Lv\) is \(1-(\sqrt2-1)=2-\sqrt2\). De tweede is \(3\sqrt2-4\), en dat is \((2-\sqrt2)(\sqrt2-1)\). De andere rijen volgen uit de symmetrie. Dus \(Lv=(2-\sqrt2)v\).</p>
<h4>3. De partitie</h4>
<p>De tekens zijn \(+,+,-,-\), dus de delen zijn \(\{1,2\}\) en \(\{3,4\}\).</p>
${oefPad()}
<h4>4. De ondergrens</h4>
<p>De grens is \(\tfrac44\cdot0.586=0.586\). Het aantal doorbroken bogen is geheel, dus minstens 1. De gevonden partitie breekt er precies 1 door en is dus optimaal.</p>`,
    },
  ],
}];

OEFEN['hE-h9'] = [{
  titel: 'Oefenvraag 9.1 · Lanczos en het afbreken van de iteratie',
  stem: tex`<p>Je past het algoritme van Arnoldi toe op een Hermitiaanse matrix \(A\in\mathbb C^{m\times m}\) met startvector \(b\).</p>`,
  les: [['h9-lanczos', 'Lanczos'], ['h9-afbreken', 'Afbreken van de iteratie'], ['h9-ritz', 'Ritz-waarden']],
  delen: [
    {
      q: tex`Toon aan dat \(H_k\) tridiagonaal en Hermitiaans is. Hoe vereenvoudigt het algoritme daardoor, en wat win je?`,
      a: tex`<h4>1. \(H_k\) is Hermitiaans</h4>
<p>Uit Arnoldi volgt \(H_k=Q_k^*AQ_k\). Dan is \(H_k^*=Q_k^*A^*Q_k=Q_k^*AQ_k=H_k\).</p>
<h4>2. \(H_k\) is tridiagonaal</h4>
<p>\(H_k\) is een Hessenberg-matrix, dus nul onder de eerste subdiagonaal. Door de symmetrie is ze ook nul boven de eerste superdiagonaal.</p>
<h4>3. Het algoritme</h4>
<p>In stap \(j\) zijn enkel \(h_{j-1,j}\) en \(h_{jj}\) niet nul. Bovendien is \(h_{j-1,j}=h_{j,j-1}\) al gekend uit de vorige stap.</p>
${algo('Algoritme 7 · Lanczos, stap j ≥ 2', ['vⱼ = A qⱼ', 'h_{j−1, j} = h_{j, j−1}', 'h_{jj} = qⱼ* vⱼ', 'vⱼ = vⱼ − h_{j−1, j} qⱼ₋₁ − h_{jj} qⱼ', 'h_{j+1, j} = ‖vⱼ‖₂', 'qⱼ₊₁ = vⱼ / h_{j+1, j}'])}
<h4>4. De winst</h4>
<p>Je orthogonaliseert enkel tegen de twee vorige vectoren. Bij Arnoldi zijn dat er \(j\), dus daar groeit het werk per stap. Bij Lanczos blijft het constant.</p>`,
    },
    {
      q: tex`Voer het algoritme uit voor \(A=\operatorname{diag}(1,2,4)\) en \(b=[1\ 1\ 0]^T\). Wat gebeurt er?`,
      a: tex`<h4>1. Eerste stap</h4>
<p>\(q_1=\tfrac1{\sqrt2}[1\ 1\ 0]^T\) en \(Aq_1=\tfrac1{\sqrt2}[1\ 2\ 0]^T\). Dus \(h_{11}=\tfrac32\) en</p>
$$v_1=Aq_1-\tfrac32q_1=\tfrac1{2\sqrt2}[-1\ \ 1\ \ 0]^T.$$
<p>De norm is \(h_{21}=\tfrac12\), dus \(q_2=\tfrac1{\sqrt2}[-1\ \ 1\ \ 0]^T\).</p>
<h4>2. Tweede stap</h4>
<p>\(h_{12}=\tfrac12\), \(Aq_2=\tfrac1{\sqrt2}[-1\ \ 2\ \ 0]^T\) en \(h_{22}=\tfrac32\). Dan is</p>
$$v_2=Aq_2-\tfrac12q_1-\tfrac32q_2=0,\qquad h_{32}=0.$$
<p>De iteratie breekt af na twee stappen.</p>
<h4>3. De Ritz-waarden</h4>
$$H_2=\begin{bmatrix}\tfrac32&\tfrac12\\\tfrac12&\tfrac32\end{bmatrix}$$
<p>heeft eigenwaarden 1 en 2. Dat zijn exacte eigenwaarden van \(A\).</p>`,
    },
    {
      q: tex`Verklaar dit in het algemeen. Wat betekent \(h_{k+1,k}=0\), en waarom gebeurt dit in de praktijk bijna nooit?`,
      a: tex`<h4>1. Een invariante deelruimte</h4>
<p>Als \(h_{k+1,k}=0\), dan herleidt de betrekking van Arnoldi zich tot \(AQ_k=Q_kH_k\). De Krylov-ruimte \(\mathcal K_k(A,b)\) is dan invariant onder \(A\).</p>
<h4>2. De Ritz-waarden zijn exact</h4>
<p>Is \(H_ky=\theta y\), dan is \(A(Q_ky)=Q_kH_ky=\theta(Q_ky)\). Elke Ritz-waarde is dus een exacte eigenwaarde, met eigenvector \(Q_ky\).</p>
<h4>3. Waarom zelden?</h4>
<p>Voor diagonaliseerbare \(A\) wordt \(\mathcal K_k\) dan opgespannen door \(k\) eigenvectoren, en \(b\) is daar een combinatie van. In b had \(b\) geen component volgens \(e_3\), en daarom vind je eigenwaarde 4 niet. Een willekeurige startvector heeft componenten volgens alle eigenvectoren. De kans op voortijdig afbreken is dan nul.</p>`,
    },
  ],
}];

OEFEN['hE-h10'] = [{
  titel: 'Oefenvraag 10.1 · Niet-lineaire modellen en convolutionele netwerken',
  stem: tex`<p>Je benadert data met modellen waarin de parameters niet altijd lineair voorkomen.</p>`,
  les: [['h10-start', 'Lineair of niet-lineair in de parameters?'], ['h10-exponentieel', 'Exponentiële modellen en de log-truc'], ['h10-lagen', 'Lagen van neuronen'], ['h10-uitbreidingen', 'Uitbreidingen, CNN']],
  delen: [
    {
      q: tex`Beschouw \(y(t)=\sum_{k=0}^na_ke^{-\lambda_kt}\). Wanneer is dit een lineair benaderingsprobleem, en wanneer niet?`,
      a: tex`<ul><li><b>De \(\lambda_k\) zijn gekend.</b> Dan zijn de \(e^{-\lambda_kt}\) vaste basisfuncties. Je zoekt enkel de \(a_k\), en dat is een lineair kleinste-kwadratenprobleem.</li>
<li><b>De \(\lambda_k\) zijn onbekend.</b> Dan hangen de basisfuncties zelf af van de parameters. Dat geeft een niet-lineair optimalisatieprobleem.</li></ul>
<p>Het gaat dus om lineariteit in de parameters, niet in \(t\).</p>`,
    },
    {
      q: tex`Voor \(y=ae^{-\lambda t}\) is \(\log y=\log a-\lambda t\) lineair. Waarom is het toch geen goed idee om zo \(a\) en \(\lambda\) te bepalen?`,
      a: tex`<p>Kleinste kwadraten veronderstelt iets over de meetfouten, en de logaritme verandert de structuur van die fouten.</p>
<p>Neem een fout van \(0.1\) op elke meting. Bij \(y=10\) verandert de logaritme met \(\log\tfrac{10.1}{10}\approx0.01\). Bij \(y=0.2\) is dat \(\log\tfrac{0.3}{0.2}\approx0.41\), ongeveer 40 keer meer. De kleinste metingen, die relatief het onnauwkeurigst zijn, bepalen dan de oplossing.</p>`,
    },
    {
      q: tex`Hoeveel parameters heeft een netwerk met lagen van 2, 4, 3 en 2 neuronen?`,
      a: tex`<p>Naar laag \(l\) gaan \(n_l\cdot n_{l-1}\) gewichten en \(n_l\) biases.</p>
<ul><li>Laag 2 heeft \(4\cdot2+4=12\) parameters.</li><li>Laag 3 heeft \(3\cdot4+3=15\) parameters.</li><li>Laag 4 heeft \(2\cdot3+2=8\) parameters.</li></ul>
<p><b>Besluit.</b> Samen zijn dat 35 parameters. De eerste laag is de invoer en heeft er geen.</p>`,
    },
    {
      q: tex`Waarom gebruik je voor beelden een convolutioneel netwerk? Illustreer met het filter \(g_0=1\), \(g_{-1}=-1\) op \(x=[1\ 1\ 1\ 4\ 4\ 4]^T\).`,
      a: tex`<h4>1. Het probleem</h4>
<p>Een kleurenbeeld van \(200\times200\) pixels geeft \(200\cdot200\cdot3=120\,000\) invoerwaarden. Met maar 100 neuronen in de volgende laag heeft \(W^{[2]}\) al 12 miljoen gewichten.</p>
<h4>2. Het idee</h4>
<p>Een CNN schuift een klein filter over de invoer. De gewichtsmatrix is dan ijl en sterk gestructureerd, met telkens dezelfde paar gewichten. Het netwerk leert die gewichten zelf.</p>
<h4>3. Het voorbeeld</h4>
$$\begin{bmatrix}1&-1\\&1&-1\\&&1&-1\\&&&1&-1\\&&&&1&-1\end{bmatrix}\begin{bmatrix}1\\1\\1\\4\\4\\4\end{bmatrix}=\begin{bmatrix}0\\0\\-3\\0\\0\end{bmatrix}.$$
<p>De uitvoer is enkel verschillend van nul waar de waarden plots veranderen. Dit filter detecteert dus een rand, met twee gewichten in plaats van de 30 van een volle \(5\times6\) matrix.</p>`,
    },
  ],
}];

OEFEN['hE-h11'] = [
  {
    titel: 'Oefenvraag 11.1 · De methode van Gauss-Newton',
    stem: tex`<p>Je zoekt parameters \(c\in\mathbb R^n\) die \(\|F(c)\|_2^2\) minimaal maken, met \(F:\mathbb R^n\to\mathbb R^m\) niet-lineair en \(m>n\).</p>`,
    les: [['h11-gauss-newton', 'De methode van Gauss-Newton'], ['h2-kk', 'Kleinste kwadraten']],
    delen: [
      {
        q: tex`Leid de methode af. Welk deelprobleem los je in elke stap op, en hoe?`,
        a: tex`<h4>1. Lineariseer binnen de norm</h4>
<p>Vertrek van \(c^{(k-1)}\) en benader \(F\) door haar raaklijnbenadering,</p>
$$F(c^{(k-1)}+p)\approx F(c^{(k-1)})+J_F(c^{(k-1)})\,p,$$
<p>met \(J_F\in\mathbb R^{m\times n}\) de Jacobiaan.</p>
<h4>2. Los het lineaire probleem op</h4>
$$p^{(k)}=\arg\min_p\bigl\|F(c^{(k-1)})+J_F(c^{(k-1)})p\bigr\|_2^2,\qquad c^{(k)}=c^{(k-1)}+p^{(k)}. \tag{11.21}$$
<p>Dit is een lineair kleinste-kwadratenprobleem met \(A=J_F(c^{(k-1)})\) en \(b=-F(c^{(k-1)})\). Je lost het op met een QR-factorisatie, zoals in hoofdstuk 2. Herhaal tot \(p^{(k)}\) klein genoeg is.</p>`,
      },
      {
        q: tex`Benader \((1,\,1.2)\) en \((2,\,1.5)\) met het model \(g(t,c)=e^{ct}\). Voer twee stappen uit vanaf \(c^{(0)}=0\).`,
        a: tex`<h4>1. Opstellen</h4>
<p>Met \(F_i(c)=y_i-e^{ct_i}\) is \(J_F\) de kolom met elementen \(-t_ie^{ct_i}\). Er is één onbekende, dus het normaalstelsel geeft</p>
$$p=-\frac{J_F^TF}{J_F^TJ_F}.$$
<h4>2. Eerste stap</h4>
<p>Voor \(c=0\) is \(F=[0.2\ \ 0.5]^T\) en \(J_F=[-1\ \ {-2}]^T\). Dus \(p=\tfrac{0.2+1}{5}=0.24\) en \(c^{(1)}=0.24\).</p>
<h4>3. Tweede stap</h4>
<p>Nu is \(F=[-0.0712\ \ {-0.1161}]^T\) en \(J_F=[-1.2712\ \ {-3.2321}]^T\). Dus \(p=-0.0386\) en \(c^{(2)}=0.2014\).</p>
<h4>4. Wat zie je?</h4>
<p>De som van de kwadraten daalt van \(0.29\) naar \(0.0185\) en dan naar \(0.00055\). De iteratie convergeert naar \(c=0.19983\).</p>`,
      },
      {
        q: tex`Wat gebeurt er als \(F\) lineair is? Is het een eerste-ordemethode?`,
        a: tex`<h4>1. Lineaire \(F\)</h4>
<p>Dan is de linearisatie exact. De methode vindt de oplossing in één stap, en valt samen met gewone kleinste kwadraten.</p>
<h4>2. Orde</h4>
<p>Ja. Je gebruikt enkel \(F\) en haar eerste afgeleiden in \(J_F\), geen tweede afgeleiden. Convergeert de iteratie, dan is dat naar een lokaal minimum, niet noodzakelijk het globale.</p>`,
      },
    ],
  },
  {
    titel: 'Oefenvraag 11.2 · Toegevoegde gradiënten met de hand',
    stem: tex`<p>Beschouw het stelsel</p>$$\begin{bmatrix}2&1\\1&2\end{bmatrix}x=\begin{bmatrix}3\\0\end{bmatrix},\qquad x^{(0)}=0.$$`,
    les: [['h11-cg', 'Toegevoegde gradiënten'], ['h11-steilste', 'Steilste afdaling en lijnzoeken']],
    delen: [
      {
        q: tex`Los het stelsel op met de methode van de toegevoegde gradiënten.`,
        a: tex`<h4>1. Start</h4>
<p>\(r^{(0)}=p^{(0)}=b=[3\ \ 0]^T\).</p>
<h4>2. Eerste iteratie</h4>
<p>\(Ap^{(0)}=[6\ \ 3]^T\), dus \(\alpha^{(1)}=\tfrac{9}{18}=\tfrac12\). Dan is</p>
$$x^{(1)}=\begin{bmatrix}1.5\\0\end{bmatrix},\qquad r^{(1)}=\begin{bmatrix}3\\0\end{bmatrix}-\tfrac12\begin{bmatrix}6\\3\end{bmatrix}=\begin{bmatrix}0\\-1.5\end{bmatrix}.$$
<p>\(\beta^{(1)}=\tfrac{2.25}{9}=\tfrac14\), dus \(p^{(1)}=r^{(1)}+\tfrac14p^{(0)}=[0.75\ \ {-1.5}]^T\).</p>
<h4>3. Tweede iteratie</h4>
<p>\(Ap^{(1)}=[0\ \ {-2.25}]^T\), dus \(\alpha^{(2)}=\tfrac{2.25}{3.375}=\tfrac23\). Dan is</p>
$$x^{(2)}=\begin{bmatrix}1.5\\0\end{bmatrix}+\tfrac23\begin{bmatrix}0.75\\-1.5\end{bmatrix}=\begin{bmatrix}2\\-1\end{bmatrix},\qquad r^{(2)}=\begin{bmatrix}0\\0\end{bmatrix}.$$
<p><b>Besluit.</b> De oplossing is exact na \(m=2\) iteraties.</p>`,
      },
      {
        q: tex`Controleer op dit voorbeeld de orthogonaliteitseigenschappen van de residu's en de zoekrichtingen.`,
        a: tex`<ul><li>De residu's zijn orthogonaal, \(r^{(1)T}r^{(0)}=0\cdot3-1.5\cdot0=0\).</li>
<li>De zoekrichtingen zijn \(A\)-orthogonaal, \(p^{(0)T}Ap^{(1)}=3\cdot0+0\cdot(-2.25)=0\).</li>
<li>De zoekrichtingen zijn niet gewoon orthogonaal, want \(p^{(0)T}p^{(1)}=2.25\).</li></ul>`,
      },
      {
        q: tex`Doe ook twee stappen van de steilste afdaling met exact lijnzoeken. Verklaar het verschil.`,
        a: tex`<h4>1. De stappen</h4>
<p>De eerste stap is dezelfde, want \(p^{(0)}=r^{(0)}\). De tweede stap volgt nu het residu \(r^{(1)}=[0\ \ {-1.5}]^T\) zelf. Met \(Ar^{(1)}=[-1.5\ \ {-3}]^T\) is \(\alpha=\tfrac{2.25}{4.5}=\tfrac12\) en</p>
$$x^{(2)}=\begin{bmatrix}1.5\\-0.75\end{bmatrix},\qquad r^{(2)}=\begin{bmatrix}0.75\\0\end{bmatrix}.$$
<h4>2. Het verschil</h4>
<p>Steilste afdaling is nog niet klaar. Het residu wijst weer in de richting van \(r^{(0)}\), dus de methode zigzagt. Per twee stappen wordt het residu hier 4 keer kleiner, maar nooit nul.</p>
<p>Toegevoegde gradiënten corrigeren de richting met \(\beta^{(1)}p^{(0)}\). Daardoor is de nieuwe benadering optimaal over de hele Krylov-ruimte, en niet enkel langs de laatste richting.</p>`,
      },
    ],
  },
];

OEFEN['hE-h12'] = [{
  titel: 'Oefenvraag 12.1 · Een SWO met de hand, en beeldcompressie',
  stem: tex`<p>Beschouw \(A=\begin{bmatrix}3&0\\4&5\end{bmatrix}\) en haar singuliere-waardenontbinding \(A=U\Sigma V^T\).</p>`,
  les: [['h12-svd', 'De singuliere-waardenontbinding'], ['h12-lagerang', 'Lage-rangbenaderingen'], ['h12-dct', 'Fourier en wavelets']],
  delen: [
    {
      q: tex`Bereken de ontbinding via \(A^TA\). Waarom doe je dat op de computer niet zo?`,
      a: tex`<h4>1. De singuliere waarden</h4>
$$A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$$
<p>heeft eigenwaarden 45 en 5. Dus \(\sigma_1=\sqrt{45}=3\sqrt5\) en \(\sigma_2=\sqrt5\).</p>
<h4>2. De singuliere vectoren</h4>
<p>De eigenvectoren zijn \(v_1=\tfrac1{\sqrt2}[1\ \ 1]^T\) en \(v_2=\tfrac1{\sqrt2}[1\ \ {-1}]^T\). Met \(Av_i=\sigma_iu_i\) volgt</p>
$$u_1=\tfrac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix},\qquad u_2=\tfrac1{\sqrt{10}}\begin{bmatrix}3\\-1\end{bmatrix}.$$
<h4>3. Op de computer</h4>
<p>Het product \(A^TA\) vormen is niet numeriek stabiel, want \(\|A^TA\|_2=\|A\|_2^2\). Kleine singuliere waarden gaan verloren in de afrondingsfouten. Beter herleid je \(A\) eerst tot een bidiagonale \(A_0\). Dan bereken je de eigenwaarden \(\pm\sigma_i\) van de Hermitiaanse matrix</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}.$$`,
    },
    {
      q: tex`Geef de beste rang-1 benadering van \(A\), en de fout in de spectrale norm en de Frobenius-norm.`,
      a: tex`<h4>1. De benadering</h4>
$$A_1=\sigma_1u_1v_1^T=\frac{3\sqrt5}{\sqrt{20}}\begin{bmatrix}1\\3\end{bmatrix}\begin{bmatrix}1&1\end{bmatrix}=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}.$$
<h4>2. De fout</h4>
$$A-A_1=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}.$$
<p>Volgens Eckart-Young-Mirsky is de fout in de 2-norm \(\sigma_2=\sqrt5\approx2.236\). In de Frobenius-norm is ze \(\sqrt{\sigma_2^2}\), dus hier hetzelfde. Ter controle is \(2\cdot1.5^2+2\cdot0.5^2=5\).</p>
<p>Geen enkele matrix van rang 1 doet het beter, in geen van beide normen.</p>`,
    },
    {
      q: tex`Waarom volgt dit resultaat niet gewoon uit de projectietheorie van hoofdstukken 2 en 3?`,
      a: tex`<p>Die theorie zoekt de beste benadering in een deelruimte. De matrices van rang \(\le k\) vormen geen deelruimte, want ze zijn niet gesloten onder de optelling. Zo is</p>
$$\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$
<p>Links staan twee matrices van rang 1, rechts een matrix van rang 2.</p>`,
    },
    {
      q: tex`Een beeld van \(512\times512\) pixels wordt gecomprimeerd met een rang-\(k\) benadering. Hoeveel getallen bewaar je, en wanneer win je plaats? Waarom is de DCT voor beelden vaak beter?`,
      a: tex`<h4>1. Lage rang</h4>
<p>Schrijf \(A_k=YZ^T\), met \(Y\) en \(Z\) van grootte \(512\times k\). Dat zijn \(1024k\) getallen in plaats van \(512^2=262\,144\). Je wint dus als \(k\lt256\). Voor \(k=32\) bewaar je \(32\,768\) getallen, 8 keer minder.</p>
<h4>2. De DCT</h4>
<p>Bij de lage-rangbenadering moet je de vectoren zelf bewaren, want die hangen af van het beeld. Bij de DCT liggen de basisfuncties vast, het zijn cosinussen. Je bewaart enkel de grote coëfficiënten en hun plaats. Voor beelden zijn de meeste coëfficiënten heel klein, dus met weinig getallen krijg je al een goed beeld.</p>
<p>Zijn de afmetingen machten van 2, dan bereken je de DCT ook snel, met een algoritme op basis van de FFT. De oorspronkelijke jpeg-standaard gebruikt de DCT op blokken van \(8\times8\).</p>`,
    },
  ],
}];
