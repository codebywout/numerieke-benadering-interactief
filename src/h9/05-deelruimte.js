/* =====================================================================
   Hoofdstuk 9 · stap 5: Deelruimte-iteratie (§9.1.2)
   ===================================================================== */

lessons.push({
  id: "h9-deelruimte",
  title: "Deelruimte-iteratie",
  lead: "Hoe vind je meerdere dominante eigenwaarden tegelijk? Itereer op een stel orthonormale vectoren in plaats van op één vector, en herstel na elke stap hun orthogonaliteit.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In plaats van één vector vermenigvuldig je nu \(n\) vectoren tegelijk met \(A\). Zonder ingrijpen draaien ze allemaal naar dezelfde dominante eigenvector. Maak ze daarom na elke stap opnieuw orthonormaal, met een QR-factorisatie. De eerste vector vindt dan de grootste eigenvector, de tweede de volgende, en zo verder. Zo vind je de \(n\) grootste eigenwaarden samen.</p>
<h2>De iteratie</h2>
<p>We itereren nu op een volledige deelruimte, opgespannen door \(n\) orthonormale vectoren \(q_1^{(0)},\dots,q_n^{(0)}\), met typisch \(n\ll m\). Van de ruimte opgespannen door \(Aq_1^{(0)},\dots,Aq_n^{(0)}\) bepalen we een orthonormale basis \(q_1^{(1)},\dots,q_n^{(1)}\), en daarmee itereren we opnieuw.</p>
<p>Uit §2.3 weet je dat orthogonaliseren hetzelfde is als een onvolledige QR-factorisatie. Noem \(Q_k=[q_1^{(k)}\ \cdots\ q_n^{(k)}]\). Vanaf een beginmatrix \(Q_0\) wordt de iteratie dan</p>
$$P_k=A\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.5}$$
<p>De normalisatie uit (9.4) is vervangen door de Q-factor van de onvolledige QR-factorisatie. Pas je \(A\) toe op een stel vectoren, dan moet je immers niet alleen hun lengte terugbrengen tot 1, maar ook hun orthogonaliteit herstellen. Zonder die stap zouden alle vectoren naar \(x_1\) draaien en bijna evenwijdig worden.</p>
<h2>Waar convergeert de deelruimte naartoe?</h2>
<p>Als \(|\lambda_n|\gt|\lambda_{n+1}|\), convergeert de deelruimte voor bijna alle startvectoren naar de ruimte van de eigenvectoren bij de \(n\) grootste eigenwaarden in modulus.</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle x_1,\dots,x_n\rangle \tag{9.6}$$
<p>Met deze methode bereken je dus eigenvectoren bij \(n\) dominante eigenwaarden. Orthogonaliseren verandert de opgespannen ruimte niet, dus</p>
$$\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle A^kq_1^{(0)},\dots,A^kq_n^{(0)}\rangle .$$
<p>Ontbind een vector als \(q=\sum_{i=1}^m c_ix_i\). Dan is</p>
$$\frac{1}{c_n\lambda_n^k}A^kq=\sum_{i=1}^{n-1}\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i+x_n+\sum_{i=n+1}^m\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i .$$
<p>De componenten volgens \(x_1,\dots,x_n\) groeien of blijven even groot, en de componenten volgens \(x_{n+1},\dots,x_m\) gaan naar nul. De dimensie van de deelruimte blijft \(n\), dus moet (9.6) gelden. De convergentie wordt bepaald door de verhouding \(|\lambda_{n+1}|/|\lambda_n|\).</p>
<h2>Geneste convergentie</h2>
<p>Kijk je enkel naar de eerste kolom van \(Q_k\), dan zie je de methode van de machten. Kijk je naar de eerste twee kolommen, dan zie je deelruimte-iteratie met twee startvectoren, enzovoort. Een QR-factorisatie bouwt immers een geneste orthonormale basis op, zie (2.17). Zijn de \(n+1\) grootste eigenwaarden verschillend in modulus, dan geldt dus niet alleen (9.6), maar ook</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\langle x_1,\dots,x_j\rangle,\qquad j=1,\dots,n-1 .$$
<p>Waarom is dat zo? Bij Gram-Schmidt is de eerste kolom van \(Q_k\) gewoon de eerste kolom van \(P_k\), genormaliseerd. Die hangt dus enkel af van \(q_1^{(k-1)}\), en niet van de andere kolommen. Dan is \(q_1^{(k)}=Aq_1^{(k-1)}/\|Aq_1^{(k-1)}\|\), precies de methode van de machten. Zo hangen de eerste twee kolommen enkel af van de eerste twee kolommen van de vorige stap, enzovoort.</p>
<p>Voor \(j=1\) zegt de limiet dat de richting van \(q_1^{(k)}\) naar die van \(x_1\) gaat. Na een eindig aantal stappen is \(q_1^{(k)}\) dus niet gelijk aan \(x_1\), maar wel steeds dichter bij \(\pm x_1/\|x_1\|_2\). Voor \(j\ge2\) zegt de limiet iets over de ruimte, niet over de vectoren apart. De tweede kolom \(q_2^{(k)}\) gaat dus niet naar \(x_2\). Ze blijft loodrecht op \(q_1^{(k)}\), en meestal staat \(x_2\) niet loodrecht op \(x_1\). Samen spannen \(q_1^{(k)}\) en \(q_2^{(k)}\) wel steeds beter dezelfde ruimte op als \(x_1\) en \(x_2\). Voorbeeld 9.2 hieronder toont dat.</p>
<h2>De eigenwaarden</h2>
<p>Uiteindelijk zoeken we eigenparen van \(A\), dus getallen \(\lambda\) en vectoren \(x\) met</p>
$$Ax=\lambda x .$$
<p>Dat probleem rechtstreeks oplossen gaat niet, want \(A\) is \(m\times m\) en \(m\) is heel groot. Deelruimte-iteratie geeft ons wel een matrix \(Q_k\in\mathbb C^{m\times n}\) met \(n\) orthonormale kolommen, die bijna dezelfde ruimte opspannen als de eigenvectoren \(x_1,\dots,x_n\). Daarmee herleiden we het grote probleem tot een klein probleem van \(n\times n\).</p>
<p>Stel dat de iteratie geconvergeerd is, en noem de matrix gewoon \(Q\). Dan is \(\mathcal R(Q)=\langle x_1,\dots,x_n\rangle\). De eigenvectoren zijn zelf niet de kolommen van \(Q\), maar wel combinaties ervan. Elke \(x_i\) is dus van de vorm \(x_i=Qy_i\), waarbij \(y_i\in\mathbb C^n\) de coëfficiënten van die combinatie bevat. Vul dat in in \(Ax_i=\lambda_ix_i\).</p>
$$AQy_i=\lambda_iQy_i$$
<p>Vermenigvuldig beide leden links met \(Q^*\). De kolommen van \(Q\) zijn orthonormaal, dus \(Q^*Q=I_n\), en rechts blijft \(\lambda_iy_i\) over.</p>
$$(Q^*AQ)\,y_i=\lambda_i\,y_i$$
<p>In plaats van \(Ax=\lambda x\) met een matrix van \(m\times m\) los je dus het kleine eigenwaardenprobleem</p>
$$Q^*AQ\,y=\lambda y$$
<p>op, met een matrix van \(n\times n\). De afleiding toont dat elke dominante eigenwaarde \(\lambda_1,\dots,\lambda_n\) van \(A\) een eigenwaarde is van \(Q^*AQ\). Die kleine matrix heeft precies \(n\) eigenwaarden, dus het zijn er precies deze. De eigenwaarden van \(Q^*AQ\) zijn dus de dominante eigenwaarden van \(A\). De eigenvectoren van \(A\) vind je daarna terug via \(x_i=Qy_i\). Voor \(n=1\) is \(Q^*AQ=q^*Aq\) gewoon het Rayleigh-quotiënt van de methode van de machten.</p>
<p>Is de iteratie nog niet geconvergeerd, dan liggen de \(x_i\) niet helemaal in \(\mathcal R(Q_k)\). De eigenwaarden van \(Q_k^*AQ_k\) zijn dan benaderingen van de dominante eigenwaarden, en ze worden beter naarmate de deelruimte convergeert.</p>
<p>Voor het kleine eigenwaardenprobleem kan je het algoritme van §9.2 gebruiken. Ook van inverse iteratie, eventueel met verschuiving, bestaan er deelruimte-varianten.</p>
<h2>Voorbeeld 9.2</h2>
<p>We nemen de matrix hieronder. Haar eigenwaarden zijn \(5\), \(1\) en \(0.1\), met eigenvectoren</p>
$$A=\begin{bmatrix}-22.2&-19.2&-11.6\\-19.6&-14.6&-9.8\\83.8&67.8&42.9\end{bmatrix},$$
$$x_1=\begin{bmatrix}0.2357\\0.2357\\-0.9428\end{bmatrix},\quad x_2=\begin{bmatrix}0.4472\\0.0000\\-0.8944\end{bmatrix},\quad x_3=\begin{bmatrix}0.3369\\0.1684\\-0.9264\end{bmatrix}.$$
<p>We starten met \(Q_0=[e_1\ \ e_2]\). Dan is \(P_1=AQ_0\) gewoon de eerste twee kolommen van \(A\). De eerste kolom van \(P_1\) heeft lengte \(r_{11}=88.879\), en delen geeft \(q_1^{(1)}=[-0.2498\ \ {-0.2205}\ \ 0.9429]^T\). Die vector ligt al dicht bij \(-x_1\). De projectie van de tweede kolom op \(q_1^{(1)}\) heeft lengte \(r_{12}=71.941\). Na die projectie weg te halen, blijft een vector met lengte \(r_{22}=1.765\) over. Die lengte is veel kleiner. De twee kolommen van \(P_1\) wezen dus bijna in dezelfde richting. Het teken van de tweede orthonormale vector is vrij; hier kiezen we de versie met een positieve eerste component. Zo verder vind je</p>
$$Q_1=\begin{bmatrix}-0.2498&0.6973\\-0.2205&-0.7166\\0.9429&0.0171\end{bmatrix},\qquad Q_2=\begin{bmatrix}-0.2391&0.7054\\-0.2323&-0.7088\\0.9428&0.0043\end{bmatrix},$$
$$Q_3=\begin{bmatrix}-0.2364&0.7068\\-0.2350&-0.7074\\0.9428&0.0009\end{bmatrix},\qquad Q_4=\begin{bmatrix}-0.2358&0.7071\\-0.2356&-0.7072\\0.9428&0.0002\end{bmatrix}.$$
<p>De eerste kolom van \(Q_4\) is \(-x_1\). De tweede kolom is niet \(\pm x_2\), want ze moet loodrecht op de eerste staan en \(x_2\) staat niet loodrecht op \(x_1\). Ze ligt wel in de ruimte \(\langle x_1,x_2\rangle\).</p>
$$Q_4\approx\big[-x_1\ \ \ {-3}x_1+\sqrt{10}\,x_2\big]$$
<p>De eigenwaarden van de kleine matrix \(Q_k^TAQ_k\) benaderen \(\lambda_1=5\) en \(\lambda_2=1\). De fout op \(\lambda_2\) wordt elke stap ongeveer tien keer kleiner, want \(|\lambda_3|/|\lambda_2|=0.1\).</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>benadering van \(\lambda_1\)</th><th>benadering van \(\lambda_2\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>5.06727</td><td>1.03380</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>5.00127</td><td>1.00328</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>5.00003</td><td>1.00033</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>5.00000</td><td>1.00003</td></tr></tbody></table></div>
<p>Ten slotte de eigenvectoren. Met \(Q_4\) wordt de kleine matrix</p>
$$Q_4^TAQ_4=\begin{bmatrix}5&12\\0&1\end{bmatrix}.$$
<p>Die is bovendriehoeks, dus de eigenwaarden \(5\) en \(1\) staan op de diagonaal. Voor \(\lambda=5\) is \(y_1=[1\ \ 0]^T\). Voor \(\lambda=1\) geeft \((Q_4^TAQ_4-I)y=0\) de vergelijking \(4y_1+12y_2=0\), dus \(y_2=[-3\ \ 1]^T\). Met \(x=Q_4y\) ga je terug naar \(\mathbb R^3\).</p>
$$Q_4y_1=\begin{bmatrix}-0.2357\\-0.2357\\0.9428\end{bmatrix}=-x_1,$$
$$Q_4y_2=-3\begin{bmatrix}-0.2357\\-0.2357\\0.9428\end{bmatrix}+\begin{bmatrix}0.7071\\-0.7071\\0\end{bmatrix}=\begin{bmatrix}1.4142\\0\\-2.8284\end{bmatrix}$$
<p>Na normalisatie is de tweede vector \([0.4472\ \ 0\ \ {-0.8944}]^T=x_2\). Een eigenvector mag je met elk getal vermenigvuldigen, dus \(-x_1\) is even goed als \(x_1\). De eigenvector \(x_2\) vind je dus pas als de combinatie \(-3q_1+q_2\) van de kolommen van \(Q_4\).</p></div>`,
    );
    ui.quiz(root, {
      q: "In Voorbeeld 9.2 convergeert de tweede kolom van \\(Q_k\\) niet naar \\(\\pm x_2\\). Is dat een fout?",
      opts: [
        "Ja, er is een afrondingsfout",
        "Nee, de kolommen blijven orthonormaal en \\(x_2\\) staat niet loodrecht op \\(x_1\\), dus enkel de opgespannen ruimte convergeert",
        "Ja, want \\(n\\) moet gelijk zijn aan \\(m\\)",
      ],
      correct: 1,
      why: "De QR-stap houdt \\(q_2\\) loodrecht op \\(q_1\\). Omdat \\(q_1\\to\\pm x_1\\), kan \\(q_2\\) nooit \\(x_2\\) zijn. De eigenvector \\(x_2\\) vind je via \\(Q^*AQ\\,y=\\lambda y\\) en \\(x_2=Qy\\).",
    });
  },
});
