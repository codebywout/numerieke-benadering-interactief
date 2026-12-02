/* =====================================================================
   Hoofdstuk 10 · stap 6: Uitbreidingen, CNN's en regularisatie (§10.3)
   ===================================================================== */

lessons.push({
  id: "h10-uitbreidingen",
  title: "Uitbreidingen, CNN's en regularisatie",
  lead: "Hoe hou je een neuraal netwerk hanteerbaar? Een convolutioneel netwerk gebruikt weinig gewichten met een vaste structuur. Regularisatie houdt de gewichten klein, zodat het netwerk beter veralgemeent.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een gewone laag verbindt elk neuron met elk neuron van de vorige laag. Voor een foto zijn dat absurd veel gewichten. Een convolutioneel netwerk lost dat op door in elke laag steeds dezelfde kleine filter te gebruiken. Zo'n filter kijkt telkens naar een klein stukje van het beeld, bijvoorbeeld een paar buurpixels. Er zijn dan maar weinig gewichten, en die worden op elke plaats hergebruikt.</p>
<p>Een tweede probleem is overfitting. Een netwerk met veel parameters kan de trainingsdata perfect volgen en toch slecht werken op nieuwe data. Net zoals in hoofdstuk 7 helpt dan een strafterm in de kostfunctie. Die strafterm houdt de gewichten klein.</p>

<h2>Waarom gewone lagen niet schalen</h2>
<p>Neem een kleurenbeeld van \(200\times200\) pixels, elk met een rode, groene en blauwe component. Dat is een invoervector van dimensie</p>
$$n_1=200\cdot200\cdot3=120\,000 .$$
<p>De gewichtsmatrix \(W^{[2]}\) van laag 2 heeft dan \(120\,000\) kolommen. Met algemene gewichten en biases is dat duidelijk onhaalbaar.</p>
<p><b>Convolutionele neurale netwerken</b>, kort CNN's, omzeilen dat. Ze beperken het aantal elementen in de gewichtsmatrices dat niet nul is. In plaats van één volle lineaire transformatie passen ze herhaaldelijk een kleine lineaire <b>filter</b>, of kernel, toe op stukjes van de invoer. Je kiest dus uiterst ijle en sterk gestructureerde gewichtsmatrices.</p>

<h2>Een filter die verschillen neemt</h2>
<p>Vermenigvuldig een vector \(x\in\mathbb R^6\) met de matrix</p>
$$D=\begin{bmatrix}1&-1&&&&\\&1&-1&&&\\&&1&-1&&\\&&&1&-1&\\&&&&1&-1\end{bmatrix}\in\mathbb R^{5\times6}. \tag{10.15}$$
<p>Component \(k\) van \(Dx\) is \(x_k-x_{k+1}\), het verschil tussen twee buren. Neem bijvoorbeeld een trede.</p>
$$x=\begin{bmatrix}1\\1\\1\\5\\5\\5\end{bmatrix},\qquad Dx=\begin{bmatrix}1-1\\1-1\\1-5\\5-5\\5-5\end{bmatrix}=\begin{bmatrix}0\\0\\-4\\0\\0\end{bmatrix}$$
<p>Alleen op de plaats van de sprong, tussen \(x_3\) en \(x_4\), is de uitvoer niet nul. De absolute waarde \(4\) is de hoogte van de trede. Het teken zegt of het signaal daar stijgt of daalt.</p>
<p>Een veralgemening van deze matrix naar twee dimensies detecteert <b>randen</b> in een beeld. Ze geeft een grote absolute waarde waar naburige pixels bruusk veranderen. Op een gelijkaardige manier kan je andere kenmerken opsporen, zoals bepaalde krommen of vlekken van dezelfde kleur. Bij een CNN leg je enkel het ijlheidspatroon vooraf vast. De waarden van de gewichten leert het netwerk zelf tijdens de training. Zo vindt het zelf nuttige structuren in de beelden.</p>

<h2>Waarom convolutioneel</h2>
<p>De lineaire transformaties van een CNN kan je schrijven als een <b>convolutie</b>. In één dimensie is component \(k\) van de convolutie van \(x\in\mathbb R^p\) met de filter \(g_{1-p},g_{2-p},\dots,g_{p-2},g_{p-1}\) gelijk aan</p>
$$y_k=\sum_{n=1}^{p}x_n\,g_{k-n}.$$
<p>De matrix \(D\) hoort bij de filter met \(g_0=1\), \(g_{-1}=-1\) en alle andere \(g_k=0\). Dat zie je zo. In de som is \(g_{k-n}\) enkel niet nul als \(k-n=0\) of \(k-n=-1\), dus als \(n=k\) of \(n=k+1\). Er blijft</p>
$$y_k=x_k\,g_0+x_{k+1}\,g_{-1}=x_k-x_{k+1}$$
<p>over, precies rij \(k\) van \(D\). Elke rij van \(D\) bevat dezelfde twee gewichten, één plaats verder geschoven. Dat is het verschil met een volle laag, waar elk element van \(W\) een eigen parameter is.</p>

<h2>Beelden</h2>
<p>In de praktijk is een beeld een driedimensionale tensor. Elke pixel heeft twee ruimtelijke coördinaten en een rode, groene en blauwe waarde. De filter is dan een kleine tensor die je na elkaar toepast op stukjes van het beeld. De convolutie is dan meerdimensionaal. Een belangrijk voordeel voor de berekening is dat de matrix-vectorproducten in de voorwaartse en achterwaartse doorgang door het netwerk heel efficiënt kunnen, met snelle transformaties.</p>
<p>Een klein rekenvoorbeeld toont hoeveel gewichten je zo uitspaart. Neem weer het kleurenbeeld van \(200\times200\) pixels. Een convolutielaag met 32 filters van \(3\times3\) pixels bekijkt telkens \(3\cdot3\) pixels in alle 3 kleurkanalen. Elke filter heeft dus \(27\) gewichten, en de laag \(32\cdot27=864\). Een volle laag met 32 neuronen heeft \(32\cdot120\,000=3\,840\,000\) gewichten. Dat is ruim 4000 keer meer. Bovendien hangt het aantal gewichten van de convolutielaag niet af van de grootte van het beeld.</p></div>`,
    );
    add(
      root,
      B(
        "letop",
        "",
        tex`<p>Het addendum vermeldt \(288\) gewichten voor deze laag. Dat is \(3\cdot3\cdot32\), en daarin zijn de 3 kleurkanalen vergeten. Een filter van \(3\times3\times3\) heeft 27 gewichten, dus 32 filters hebben er \(864\).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Overfitting vermijden met regularisatie</h2>
<p>Zoals in hoofdstuk 7 is er <b>overfitting</b> als een getraind netwerk de gegeven data nauwkeurig benadert, maar slecht veralgemeent naar nieuwe gegevens. De technieken van hoofdstuk 7 kan je dus ook gebruiken bij het trainen van neurale netwerken. Je kan de kostfunctie (10.14) bijvoorbeeld uitbreiden tot</p>
$$\mathrm{Kost}=\frac1N\sum_{i=1}^{N}\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2+\frac{\lambda}{N}\sum_{l=2}^{L}\big\|W^{[l]}\big\|_2^2 . \tag{10.16}$$
<p>Hier is \(\lambda\gt0\) de <b>regularisatieparameter</b>. Een motivatie is dat grote gewichten neuronen gevoelig maken voor hun invoer. Zulke neuronen zijn minder betrouwbaar op nieuwe gegevens. Voor de biases speelt dat argument minder. Ze worden meestal niet in de strafterm opgenomen.</p></div>`,
    );
    add(
      root,
      B(
        "letop",
        "",
        tex`<p>Met \(\|W^{[l]}\|_2^2\) bedoelt (10.16) de som van de kwadraten van alle elementen van \(W^{[l]}\). Dat is de Frobeniusnorm \(\|W\|_F^2=\sum_{i,j}w_{ij}^2\), en niet het kwadraat van de matrix-2-norm. Verder laat (10.16) de factor \(\tfrac12\) uit (10.14) weg. Dat verandert enkel de schaal van \(\lambda\).</p>`,
      ),
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat de strafterm met een gradiëntstap doet</h2>
<p>De cursus zegt dat (10.16) maar een kleine en goedkope wijziging vraagt in de optimalisatie. Dat kan je zelf controleren. Voor één gewicht \(w\) is de afgeleide van de strafterm \(\frac{\partial}{\partial w}\big(\frac{\lambda}{N}w^2\big)=\frac{2\lambda}{N}w\). De gradiënt van de kost krijgt dus enkel een extra term.</p>
$$\frac{\partial\,\mathrm{Kost}}{\partial W^{[l]}}=\frac{\partial\,\mathrm{Kost}_{\text{data}}}{\partial W^{[l]}}+\frac{2\lambda}{N}\,W^{[l]}$$
<p>Een gradiëntstap met stapgrootte \(\alpha\) wordt dan</p>
$$W\leftarrow\Big(1-\frac{2\alpha\lambda}{N}\Big)W-\alpha\,\nabla_{\!W}\mathrm{Kost}_{\text{data}} .$$
<p>Met \(\alpha=0.1\), \(\lambda=0.5\) en \(N=10\) is de factor voor \(W\) gelijk aan \(1-0.01=0.99\). Elke stap verkleint alle gewichten dus eerst met 1 procent, en zet dan de gewone stap.</p>
<p>De figuur toont het effect op een ruimer netwerk, met lagen van \(2\), \(6\), \(6\) en \(2\) neuronen. Het is getraind op de elf punten van Figuur 10.5, telkens 3000 iteraties lang. Zonder strafterm worden de gewichten groot, en volgt de grens elk punt, ook het extra kruisje. Met een strafterm blijven de gewichten kleiner en wordt de grens gladder. Is \(\lambda\) te groot, dan geeft het netwerk liever een punt op dan grote gewichten te gebruiken. Zoals in hoofdstuk 7 kies je \(\lambda\) best met validatiedata.</p>
<figure class="fig-plot"><div class="h10-reg" style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px"></div><figcaption>Het gekleurde gebied is waar het netwerk categorie A kiest. De training gebruikt de kost met de factor \(\tfrac12\), dus de strafterm \(\frac{\lambda}{2N}\sum_l\|W^{[l]}\|_F^2\). Onder elk beeld staat \(\|W\|\), de wortel uit de som van de kwadraten van alle gewichten.</figcaption></figure></div>`,
    );
    {
      const host = root.querySelector(".h10-reg");
      const X = NN_X.concat([NN_EXTRA]),
        L = NN_LAB.concat([1]),
        Y = L.map((l) => (l === 0 ? [1, 0] : [0, 1]));
      [0, 0.004, 0.007].forEach((lam) => {
        const p = NN.train([2, 6, 6, 2], 2, X, Y, 3000, 3000, 0.05, lam).at(
          -1,
        ).p;
        const w = Math.sqrt(p.W.flat(2).reduce((u, q) => u + q * q, 0));
        const pts = X.map((x, k) => {
          const F = NN.out(p, x);
          return [x[0], x[1], L[k], F[0] > F[1] === (L[k] === 0)];
        });
        const ok = pts.filter((q) => q[3]).length;
        add(
          host,
          `<div style="flex:1 1 150px;max-width:200px;text-align:center">${NN_region(p, pts, 300, 30)}<div style="font-size:13px">λ = ${lam}<br>‖W‖ = ${w.toFixed(1)}, ${ok} van ${X.length} juist</div></div>`,
        );
      });
    }
    ui.quiz(root, {
      q: "Een convolutielaag past 16 filters van \\(5\\times5\\) toe op een grijswaardenbeeld met 1 kanaal. Hoeveel gewichten heeft die laag, zonder biases?",
      opts: ["\\(16\\)", "\\(400\\)", "\\(1200\\)"],
      correct: 1,
      why: "Elke filter heeft \\(5\\cdot5\\cdot1=25\\) gewichten, en 16 filters geven \\(16\\cdot25=400\\). Het aantal hangt niet af van de grootte van het beeld. Bij een kleurenbeeld zouden het er \\(16\\cdot75=1200\\) zijn.",
    });
  },
});
