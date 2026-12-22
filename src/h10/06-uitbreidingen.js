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
      tex`<div class="prose"><h2>Waarom gewone lagen niet schalen</h2>
<p>Neem een kleurenbeeld van \(200\times200\) pixels, elk met een rode, groene en blauwe component. Dat is een invoervector van dimensie</p>
$$n_1=200\cdot200\cdot3=120\,000 .$$
<p>De gewichtsmatrix \(W^{[2]}\) heeft dan \(120\,000\) kolommen. Dat is onhaalbaar met algemene gewichten.</p>
<p><b>Convolutionele neurale netwerken</b>, kort CNN's, passen daarom telkens dezelfde kleine lineaire <b>filter</b>, of kernel, toe op stukjes van de invoer. De gewichtsmatrices zijn dan uiterst ijl en sterk gestructureerd.</p><h2>Een filter die verschillen neemt</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Een vector \(x\in\mathbb R^6\) met een trede, en de matrix</p>$$D=\begin{bmatrix}1&-1&&&&\\&1&-1&&&\\&&1&-1&&\\&&&1&-1&\\&&&&1&-1\end{bmatrix}\in\mathbb R^{5\times6}. \tag{10.15}$$
<h4>1. Wat doet \(D\)?</h4>
<p>Component \(k\) van \(Dx\) is \(x_k-x_{k+1}\), het verschil tussen twee buren.</p>
<h4>2. Pas toe</h4>$$x=\begin{bmatrix}1\\1\\1\\5\\5\\5\end{bmatrix},\qquad Dx=\begin{bmatrix}1-1\\1-1\\1-5\\5-5\\5-5\end{bmatrix}=\begin{bmatrix}0\\0\\-4\\0\\0\end{bmatrix}$$
<p><b>Besluit.</b> Alleen op de plaats van de sprong is de uitvoer niet nul. De absolute waarde \(4\) is de hoogte van de trede.</p></div><div class="prose">
<p>De tweedimensionale versie detecteert <b>randen</b> in een beeld. Andere filters sporen krommen of kleurvlekken op. Bij een CNN leg je enkel het ijlheidspatroon vast. De waarden van de gewichten leert het netwerk zelf tijdens de training.</p><h2>Waarom convolutioneel</h2>
<p>De lineaire transformaties van een CNN kan je schrijven als een <b>convolutie</b>. In één dimensie is component \(k\) van de convolutie van \(x\in\mathbb R^p\) met de filter \(g_{1-p},g_{2-p},\dots,g_{p-2},g_{p-1}\) gelijk aan</p>
$$y_k=\sum_{n=1}^{p}x_n\,g_{k-n}.$$
<p>De matrix \(D\) hoort bij de filter met \(g_0=1\), \(g_{-1}=-1\) en alle andere \(g_k=0\). Enkel \(n=k\) en \(n=k+1\) blijven dan over in de som.</p>
$$y_k=x_k\,g_0+x_{k+1}\,g_{-1}=x_k-x_{k+1}$$
<p>Elke rij van \(D\) bevat dezelfde twee gewichten, één plaats verder geschoven. In een volle laag is elk element een eigen parameter.</p><h2>Beelden</h2>
<p>Een beeld is een driedimensionale tensor, met twee ruimtelijke coördinaten en drie kleurwaarden per pixel. De filter is dan een kleine tensor. De matrix-vectorproducten in het netwerk kunnen heel efficiënt met snelle transformaties.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een kleurenbeeld van \(200\times200\) pixels, en 32 filters van \(3\times3\) pixels in alle 3 kleurkanalen.</p>
<h4>1. De convolutielaag</h4>
$$32\cdot(3\cdot3\cdot3)=32\cdot27=864\ \text{gewichten}$$
<h4>2. Een volle laag met 32 neuronen</h4>
$$32\cdot120\,000=3\,840\,000\ \text{gewichten}$$
<p><b>Besluit.</b> De volle laag heeft ruim 4000 keer meer gewichten. Bij de convolutielaag hangt het aantal niet af van de grootte van het beeld.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>Het addendum vermeldt \(288=3\cdot3\cdot32\) gewichten. Daarin zijn de 3 kleurkanalen vergeten.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Overfitting vermijden met regularisatie</h2>
<p>Ook een netwerk kan de trainingsdata nauwkeurig volgen en toch slecht veralgemenen. Dat is <b>overfitting</b>, zoals in hoofdstuk 7. Dezelfde technieken helpen. Je kan de kostfunctie (10.14) bijvoorbeeld uitbreiden tot</p>$$\mathrm{Kost}=\frac1N\sum_{i=1}^{N}\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2+\frac{\lambda}{N}\sum_{l=2}^{L}\big\|W^{[l]}\big\|_2^2 , \tag{10.16}$$
<p>met \(\lambda\gt0\) de <b>regularisatieparameter</b>. Grote gewichten maken neuronen gevoelig voor hun invoer, en dus minder betrouwbaar op nieuwe gegevens. Voor de biases speelt dat minder, die staan meestal niet in de strafterm.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><p>Met \(\|W^{[l]}\|_2^2\) bedoelt (10.16) de Frobeniusnorm \(\|W\|_F^2=\sum_{i,j}w_{ij}^2\), niet de matrix-2-norm. De factor \(\tfrac12\) uit (10.14) is weggelaten. Dat verandert enkel de schaal van \(\lambda\).</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><h2>Wat de strafterm met een gradiëntstap doet</h2>
<p>De strafterm vraagt maar een kleine en goedkope wijziging. De gradiënt krijgt één extra term.</p>$$\frac{\partial\,\mathrm{Kost}}{\partial W^{[l]}}=\frac{\partial\,\mathrm{Kost}_{\text{data}}}{\partial W^{[l]}}+\frac{2\lambda}{N}\,W^{[l]}$$
<p>Een gradiëntstap met stapgrootte \(\alpha\) wordt dan</p>
$$W\leftarrow\Big(1-\frac{2\alpha\lambda}{N}\Big)W-\alpha\,\nabla_{\!W}\mathrm{Kost}_{\text{data}} .$$
<p>Met \(\alpha=0.1\), \(\lambda=0.5\) en \(N=10\) is de factor \(0.99\). Elke stap verkleint alle gewichten dus eerst met 1 procent.</p>
<p>De figuur toont het effect op een ruimer netwerk, met lagen van \(2\), \(6\), \(6\) en \(2\) neuronen, getraind op de elf punten van Figuur 10.5.</p>
<ul><li>Zonder strafterm volgt de grens elk punt, ook het extra kruisje.</li>
<li>Met een strafterm wordt de grens gladder.</li>
<li>Is \(\lambda\) te groot, dan geeft het netwerk een punt op.</li></ul>
<p>Zoals in hoofdstuk 7 kies je \(\lambda\) best met validatiedata.</p><figure class="fig-plot"><div class="h10-reg" style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px"></div><figcaption>Het gekleurde gebied is waar het netwerk categorie A kiest. De training gebruikt de kost met de factor \(\tfrac12\), dus de strafterm \(\frac{\lambda}{2N}\sum_l\|W^{[l]}\|_F^2\). Onder elk beeld staat \(\|W\|\), de wortel uit de som van de kwadraten van alle gewichten.</figcaption></figure></div>`,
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
