/* =====================================================================
   Hoofdstuk 11 · stap 4: Convergentie van de toegevoegde gradiënten en
   voorconditionering (§11.3.2, Stellingen 11.3.3 en 11.3.4, Voorbeelden 11.1 en 11.2)
   ===================================================================== */

lessons.push({
  id: "h11-cg-convergentie",
  title: "Waarom toegevoegde gradiënten zo snel zijn",
  lead: "Hoe snel convergeert het algoritme van de toegevoegde gradiënten? Elke stap geeft de beste benadering in een groeiende Krylov-ruimte. Hoe snel de fout daalt, hangt af van de eigenwaarden van de matrix.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Na \(k\) stappen ligt \(x^{(k)}\) in de Krylov-ruimte \(\mathcal K_k(A,b)\). Dat zag je in Eigenschap 11.2. De eerste stelling van deze les zegt dat \(x^{(k)}\) niet zomaar een punt in die ruimte is. Het is het beste punt, gemeten in een gepaste norm. Omdat de ruimte elke stap groter wordt, kan de fout dus nooit stijgen. Na hoogstens \(m\) stappen is de ruimte heel \(\mathbb R^m\), en is de fout nul.</p>
<p>De tweede stelling vertaalt dat naar veeltermen, net zoals bij Arnoldi in hoofdstuk 9. De fout is klein als er een veelterm van lage graad bestaat die klein is in alle eigenwaarden van \(A\). Dat lukt goed als die eigenwaarden in een paar groepjes liggen. Een preconditioner is een truc om de eigenwaarden zo te groeperen.</p>

<h2>Monotoniciteit van de fout</h2>
<p>Noem \(e^{(k)}=x^{(k)}-x^*\) de fout na \(k\) stappen. Definieer de <b>\(A\)-norm</b> als</p>
$$\|x\|_A=\sqrt{x^TAx}.$$
<p>Dat is een norm omdat \(A\gt0\).</p></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.3",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$e^{(k)T}Ae^{(k)}=\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*) . \tag{11.14}$$
<p>Het punt \(x^{(k)}\) is dus het element van \(\mathcal K_k(A,b)\) waarvoor de fout, gemeten in de \(A\)-norm, minimaal is. Bijgevolg is</p>
$$\|e^{(k)}\|_A\le\|e^{(k-1)}\|_A , \tag{11.15}$$
<p>en is \(e^{(n)}=0\) voor een waarde \(n\le m\).</p>`,
        "monotoniciteit van de fout",
      ),
    );
    add(
      root,
      P(tex`<p>Uit (11.6) volgt \(x^{(k)}\in\mathcal K_k(A,b)\). Elke \(x\in\mathcal K_k(A,b)\) kan je dan schrijven als \(x=x^{(k)}+\Delta x\), met ook \(\Delta x\in\mathcal K_k(A,b)\). Dan is \(x-x^*=\Delta x+e^{(k)}\), zodat</p>
$$\begin{aligned}&\min_{x\in\mathcal K_k(A,b)}(x-x^*)^TA(x-x^*)\\&=\min_{\Delta x\in\mathcal K_k(A,b)}(\Delta x+e^{(k)})^TA(\Delta x+e^{(k)})\\&=\min_{\Delta x\in\mathcal K_k(A,b)}\Big(e^{(k)T}Ae^{(k)}+2e^{(k)T}A\Delta x+\Delta x^TA\Delta x\Big).\end{aligned} \tag{11.16}$$
<p>Nu is \(Ae^{(k)}=Ax^{(k)}-b=-r^{(k)}\). Uit (11.7) en (11.6) volgt dan dat \(Ae^{(k)}\) loodrecht staat op \(\langle r^{(0)},\dots,r^{(k-1)}\rangle=\mathcal K_k(A,b)\), en dus op \(\Delta x\). De tweede term in (11.16) is dus altijd nul. De derde term voldoet aan \(\Delta x^TA\Delta x\ge0\). Het minimum wordt dus bereikt voor \(\Delta x=0\), of \(x=x^{(k)}\).</p>
<p>De monotoniciteit (11.15) volgt uit \(\mathcal K_{k-1}(A,b)\subseteq\mathcal K_k(A,b)\). Een minimum over een grotere ruimte is nooit groter.</p>
<p>Stel ten slotte dat de fout na \(m-1\) iteraties nog niet nul is, dus \(r^{(m-1)}\ne0\). In de \(m\)-de iteratie is dan \(\mathcal K_m(A,b)=\langle r^{(0)},\dots,r^{(m-1)}\rangle=\mathbb R^m\), want de \(m\) residu's zijn orthogonaal en niet nul. Het minimum over heel \(\mathbb R^m\) is nul.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Stelling 11.3.3 maakt duidelijk dat de methode van de toegevoegde gradiënten een <b>Krylov-methode</b> is, net zoals het algoritme van Arnoldi uit §9.1.3. Arnoldi zoekt benaderingen van eigenvectoren in een Krylov-ruimte, waarbij het residu loodrecht staat op die ruimte. De toegevoegde gradiënten zoeken een benaderende oplossing van het stelsel in de Krylov-ruimte, waarbij de fout in de \(A\)-norm minimaal is. Als tegenhanger van Stelling 9.1.3 is er ook nu een verband met veeltermbenadering.</p>

<h2>Verband met veeltermbenadering</h2></div>`,
    );
    add(
      root,
      B(
        "stelling",
        "11.3.4",
        tex`<p>Is \(r^{(k-1)}\ne0\), dan voldoet de fout \(e^{(k)}\) van Algoritme 11 aan</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\big\|p(A)e^{(0)}\big\|_A^2 , \tag{11.17}$$
<p>met \(N_k\) de verzameling van alle veeltermen \(p\) van graad kleiner dan of gelijk aan \(k\) waarvoor \(p(0)=1\).</p>`,
        "relatie met veeltermbenadering",
      ),
    );
    add(
      root,
      P(tex`<p>Omdat \(x^{(0)}=0\), is \(e^{(0)}=-x^*\) en dus \(b=Ax^*=-Ae^{(0)}\). Voor elke \(x\in\mathcal K_k(A,b)\) bestaan er dan getallen \(c_1,\dots,c_k\) zodat</p>
$$\begin{aligned}x&=c_1b+c_2Ab+\dots+c_kA^{k-1}b\\&=-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)} .\end{aligned}$$
<p>Daaruit volgt</p>
$$\begin{aligned}x-x^*&=e^{(0)}-c_1Ae^{(0)}-c_2A^2e^{(0)}-\dots-c_kA^ke^{(0)}\\&=\big(I-c_1A-c_2A^2-\dots-c_kA^k\big)e^{(0)}:=\hat p(A)e^{(0)}\end{aligned}$$
<p>voor een veelterm \(\hat p\in N_k\). Het gestelde volgt dan uit (11.14).</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Schrijf nu \(A=X\Lambda X^{-1}\) zoals in (9.3), met de eigenwaarden \(\lambda_1,\dots,\lambda_m\) op de diagonaal van \(\Lambda\). Dan is \(p(A)=Xp(\Lambda)X^{-1}\), en wordt (11.17)</p>
$$\|e^{(k)}\|_A^2=\min_{p\in N_k}\left\|X\begin{bmatrix}p(\lambda_1)&&\\&\ddots&\\&&p(\lambda_m)\end{bmatrix}X^{-1}e^{(0)}\right\|_A^2 . \tag{11.18}$$
<p>De fout na \(k\) iteraties hangt dus grotendeels af van hoe goed een veelterm \(p\in N_k\) het spectrum van \(A\) kan afdekken. Je zoekt een veelterm van graad hoogstens \(k\), met \(p(0)=1\), die klein is in alle eigenwaarden. Twee gevolgen springen eruit.</p>
<ul><li>Heeft \(A\) maar \(k\) verschillende eigenwaarden, met \(k\lt m\), dan convergeert de methode volledig in de \(k\)-de iteratie. Kies \(p\) met nulpunten in die \(k\) eigenwaarden. Dan is het minimum in (11.18) nul.</li>
<li>Liggen de eigenwaarden van \(A\) gegroepeerd in een klein aantal clusters, dan convergeert de methode snel. Eén nulpunt van \(p\) per cluster maakt \(p\) klein in alle eigenwaarden.</li></ul>

<h2>Een voorbeeld met twee eigenwaarden</h2>
<p>Neem \(A=\operatorname{diag}(1,1,3)\) en \(b=(1,1,1)^T\). Dan is \(m=3\), maar \(A\) heeft maar twee verschillende eigenwaarden. De oplossing is \(x^*=(1,1,\tfrac13)\).</p>
<p><b>Stap 1.</b> Er is \(r^{(0)}=p^{(0)}=b\), \(r^{(0)T}r^{(0)}=3\) en \(p^{(0)T}Ap^{(0)}=1+1+3=5\). Dus is \(\alpha^{(1)}=\tfrac35\), \(x^{(1)}=(\tfrac35,\tfrac35,\tfrac35)\) en \(r^{(1)}=b-Ax^{(1)}=(\tfrac25,\tfrac25,-\tfrac45)\).</p>
<p><b>Nieuwe richting.</b> Er is \(r^{(1)T}r^{(1)}=\tfrac{4+4+16}{25}=\tfrac{24}{25}\), dus \(\beta^{(1)}=\tfrac8{25}\) en \(p^{(1)}=r^{(1)}+\tfrac8{25}b=(\tfrac{18}{25},\tfrac{18}{25},-\tfrac{12}{25})\).</p>
<p><b>Stap 2.</b> Er is \(p^{(1)T}Ap^{(1)}=\tfrac{324+324+3\cdot144}{625}=\tfrac{1080}{625}\), dus \(\alpha^{(2)}=\tfrac{600/625}{1080/625}=\tfrac59\). Dan is</p>
$$x^{(2)}=\left(\tfrac35+\tfrac25,\ \tfrac35+\tfrac25,\ \tfrac35-\tfrac4{15}\right)=\left(1,1,\tfrac13\right).$$
<p>Na twee stappen is de oplossing exact, en niet pas na drie. De veelterm achter dat resultaat is \(p(\lambda)=(1-\lambda)(1-\tfrac\lambda3)\). Die heeft graad twee, voldoet aan \(p(0)=1\) en is nul in beide eigenwaarden.</p>

<h2>Voorbeeld 11.1</h2>
<p>Neem het stelsel (11.3) met \(m=1000\) en</p>
$$b_i=1,\qquad A_{ij}=\begin{cases}\dfrac{m-|i-j|}{4},&i\ne j,\\[0.4em] m+2i,&i=j,\end{cases} \tag{11.19}$$
<p>voor \(i,j\in\{1,\dots,m\}\). We vergelijken steilste afdaling met exacte lijnzoek en de toegevoegde gradiënten, beide vanuit \(x^{(0)}=0\). Voor de doelfunctie (11.4) wordt Algoritme 12 steilste afdaling als je lijn 10 vervangt door \(p^{(k)}=r^{(k)}\).</p>
<p>De figuren tonen de norm van het residu in functie van het iteratienummer \(k\). We delen door \(\|b\|_2\), zodat de grafiek in \(10^0\) begint. Ze zijn opnieuw berekend met deze matrix.</p>
<figure class="fig-plot">${ui.plot({
        x: [0, 700],
        y: [1e-15, 3],
        ylog: true,
        xlabel: "k",
        ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂",
        height: 230,
        series: [
          {
            pts: VB111.rnCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
            color: "var(--accent)",
            width: 2,
            label: "toegevoegde gradiënten",
          },
          {
            pts: VB111.rnSD.map((v, k) => [k, 10 ** v]),
            color: "var(--hot)",
            width: 2,
            label: "steilste afdaling",
          },
        ],
      })}<figcaption>Zoals Figuur 11.2. Steilste afdaling zit na 700 iteraties pas rond \(10^{-6}\). De toegevoegde gradiënten halen \(10^{-8}\) na 22 iteraties.</figcaption></figure>
<p>Steilste afdaling convergeert zeer traag. De combinatie van de lokaal steilste richting en een exacte lijnzoek is dus verre van ideaal. De toegevoegde gradiënten convergeren zeer snel. Het enige verschil is dat de zoekrichting een goede lineaire combinatie is van de richting van steilste afdaling en de vorige zoekrichting.</p>
<p>De tweede grafiek van de volgende figuur toont de \(A\)-norm van de fout. Die daalt monotoon, zoals (11.15) voorspelt. Het residu hoeft dat niet. Je ziet het hier en daar even stijgen. Toch gebruik je de \(A\)-norm van de fout niet als stopcriterium. De fout \(e^{(k)}=x^{(k)}-x^*\) hangt af van de gezochte oplossing \(x^*\), en die ken je niet.</p></div>`,
    );
    add(
      root,
      tex`<div class="prose"><figure class="fig-plot"><div class="split"><div>${ui.plot(
        {
          x: [0, 50],
          y: [1e-15, 3],
          ylog: true,
          xlabel: "k",
          ylabel: "‖r⁽ᵏ⁾‖₂ / ‖b‖₂",
          height: 230,
          series: [
            {
              pts: VB111.rnPCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
              color: "var(--ok)",
              width: 2,
              label: "met preconditioner",
            },
            {
              pts: VB111.rnCG.map((v, k) => [k, Math.max(10 ** v, 1e-15)]),
              color: "var(--accent)",
              width: 2,
              label: "toegevoegde gradiënten",
            },
            {
              pts: VB111.rnSD.slice(0, 51).map((v, k) => [k, 10 ** v]),
              color: "var(--hot)",
              width: 2,
              label: "steilste afdaling",
            },
          ],
        },
      )}</div><div>${ui.plot({
        x: [0, 50],
        y: [1e-15, 3],
        ylog: true,
        xlabel: "k",
        ylabel: "‖e⁽ᵏ⁾‖_A / ‖e⁽⁰⁾‖_A",
        height: 230,
        series: [
          {
            pts: VB111.enPCG.map((v, k) => [k, Math.max(10 ** v, 1e-12)]),
            color: "var(--ok)",
            width: 2,
            label: "met preconditioner",
          },
          {
            pts: VB111.enCG.map((v, k) => [k, Math.max(10 ** v, 1e-12)]),
            color: "var(--accent)",
            width: 2,
            label: "toegevoegde gradiënten",
          },
          {
            pts: VB111.enSD.map((v, k) => [k, 10 ** v]),
            color: "var(--hot)",
            width: 2,
            label: "steilste afdaling",
          },
        ],
      })}</div></div><figcaption>Zoals Figuur 11.3, voor de eerste 50 iteraties. Eerst het residu, daarna de \(A\)-norm van de fout. Onder \(10^{-12}\) is de fout niet meer te meten in dubbele precisie. De preconditioner van Voorbeeld 11.2 haalt \(10^{-8}\) al na 15 iteraties.</figcaption></figure>

<h2>Voorconditionering</h2>
<p>Neem een inverteerbare matrix \(D\in\mathbb R^{m\times m}\). Dan is het stelsel</p>
$$\big(D^{-1}AD^{-T}\big)y=D^{-1}b,\qquad \text{met }D^{-T}y=x,$$
<p>equivalent met (11.3). Vul maar \(y=D^Tx\) in en vermenigvuldig links met \(D\). Bovendien is \(D^{-1}AD^{-T}\gt0\) als \(A\gt0\). Kan je producten met \(D^{-1}\) en \(D^{-T}\) gemakkelijk berekenen, dan kan je Algoritme 12 toepassen op \(D^{-1}AD^{-T}\) en \(D^{-1}b\).</p>
<p>De eigenwaarden van \(D^{-1}AD^{-T}\) zijn in het algemeen verschillend van die van \(A\). Zijn ze beter geclusterd, dan kan dat de convergentie versnellen, zoals volgt uit (11.18). De matrix \(D\) heet een <b>preconditioner</b>. De cursus gaat hier niet verder op in en geeft enkel een illustratie.</p>

<h2>Voorbeeld 11.2</h2>
<p>In de matrix (11.19) zijn de diagonaalelementen relatief groot tegenover de andere elementen. Dat wijst erop dat de meeste eigenwaarden in de buurt van de diagonaalelementen liggen. Kies \(D\) als de diagonaalmatrix met \(D_{ii}=\sqrt{A_{ii}}\). Dan worden alle diagonaalelementen van \(D^{-1}AD^{-T}\) gelijk aan \(1\). Intuïtief verwacht je daar een grote cluster van eigenwaarden. Het effect zie je in de figuur hierboven.</p>
<p>Op een \(2\times2\)-matrix kan je dat met de hand nagaan. Neem</p>
$$A=\begin{bmatrix}4&1\\1&1\end{bmatrix},\qquad D=\begin{bmatrix}2&0\\0&1\end{bmatrix}.$$
<p>Dan is</p>
$$D^{-1}AD^{-T}=\begin{bmatrix}1&\tfrac12\\ \tfrac12&1\end{bmatrix}.$$
<p>De eigenwaarden van \(A\) zijn \(\tfrac{5\pm\sqrt{13}}2\), ongeveer \(4.30\) en \(0.70\). De grootste is ruim zes keer de kleinste. De eigenwaarden van \(D^{-1}AD^{-T}\) zijn \(\tfrac32\) en \(\tfrac12\). Die liggen al veel dichter bij elkaar, rond de \(1\) op de diagonaal.</p></div>`,
    );
    ui.quiz(root, {
      q: "Een symmetrisch positief definiete matrix van \\(10^6\\times10^6\\) heeft maar 5 verschillende eigenwaarden. Na hoeveel iteraties geven de toegevoegde gradiënten in exacte rekenkunde de oplossing?",
      opts: ["\\(10^6\\)", "\\(5\\)", "\\(1\\)", "\\(25\\)"],
      correct: 1,
      why: "Neem de veelterm \\(p\\) van graad 5 met \\(p(0)=1\\) en nulpunten in de 5 eigenwaarden. Volgens (11.18) is de fout dan nul na 5 iteraties.",
    });
  },
});
