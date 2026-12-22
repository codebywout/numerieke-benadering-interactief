/* =====================================================================
   Examenvragen · hoofdstuk 12: IJle representaties en benaderingen
   ===================================================================== */

examLes({
  id: 'hE-h12',
  title: 'Hoofdstuk 12 · IJle representaties',
  lead: 'Twee examenvragen over lage-rangbenaderingen, matrixnormen en PCA.',
  vragen: [
    {
      titel: 'Vraag 12.1 · Twee lage-rangbenaderingen',
      stem: tex`<p>Bespreek in detail twee methodes om een goede lage-rangbenadering van een matrix te bekomen. Vergelijk ze. Sta daarbij ook stil bij de hoeveelheid rekenwerk en de kwaliteit van de benadering.</p>`,
      les: [['h12-svd', 'De singulierewaardenontbinding'], ['h12-lagerang', 'Lage-rangbenaderingen']],
      delen: [
        {
          a: tex`<p>Je zoekt een matrix van rang \(k\) dicht bij \(A\in\mathbb C^{m\times n}\), geschreven als product van een \(m\times k\) en een \(k\times n\) factor. Dat kost \(k(m+n)\) getallen in plaats van \(mn\).</p>
<h4>1. QR-factorisatie met kolomverwisselingen</h4>
<p>Bereken</p>
$$AP=QR,\qquad\text{of}\qquad A=QRP^T, \tag{12.4}$$
<p>met \(P\) een permutatiematrix. Het is Householder-QR met één extra stap. Voor stap \(j\) breng je de kolom met de grootste norm (in de rijen \(j\) tot \(m\)) naar positie \(j\). Daardoor geldt</p>
$$|r_{11}|\ge|r_{22}|\ge\dots\ge|r_{nn}|,\qquad|r_{ii}|\ge|r_{ij}|,\quad i\le j. \tag{12.5}$$
<p>De eerste rijen van \(R\) dragen dus het meest bij tot \(A\). Houd enkel de eerste \(k\) kolommen van \(Q\) en de eerste \(k\) rijen van \(R\),</p>
$$\tilde A_k^{\mathrm{qr}}=Q_{:,1:k}\,R_{1:k,:}\,P^T.$$
<p>De fout is wat er in \(R_{k+1:n,k+1:n}\) overblijft.</p>
<p><b>Rekenwerk.</b> Zoals een QR-factorisatie, van orde \(mn^2\), plus de kolomnormen. Die moet je niet telkens opnieuw berekenen, je werkt ze per stap goedkoop bij. Belangrijk is dat je na \(k\) stappen mag stoppen. Dan kost het maar van orde \(mnk\).</p>
<h4>2. De singulierewaardenontbinding</h4>
<p>Met \(A=U\Sigma V^*\) neem je de eerste \(k\) termen,</p>
$$A_k^{\mathrm{swo}}=\sum_{i=1}^k\sigma_iu_iv_i^*. \tag{12.6}$$
<p>Volgens Stelling 12.2.1 (Eckart-Young-Mirsky) is dat de beste benadering van rang \(k\), zowel in de 2-norm als in de Frobeniusnorm, met fout</p>
$$\|A_k^{\mathrm{swo}}-A\|_2=\sigma_{k+1},\qquad\|A_k^{\mathrm{swo}}-A\|_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}. \tag{12.7}$$
<p><b>Rekenwerk.</b> Breng \(A\) eerst met Householder-spiegelingen links en rechts naar een vierkante bidiagonale \(A_0\). Links en rechts mogen verschillende transformaties zijn, want je moet geen gelijkvormigheid bewaren. Bereken daarna de eigenwaardenontbinding van</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix},$$
<p>met eigenwaarden \(\pm\sigma_i\). Dat is stabieler dan via \(A^*A\), omdat kwadrateren kleine singuliere waarden onnauwkeurig maakt. De eigenwaarden vind je met het impliciet verschoven QR-algoritme. Dat is een iteratief proces, en duurder dan een QR-factorisatie.</p>
<h4>3. Vergelijking</h4>
<ul><li><b>Kwaliteit.</b> De SVD is optimaal en de fout is meteen gekend uit de \(\sigma_i\). QR met kolomverwisselingen is in het algemeen iets slechter, maar meestal goed, want ook \(|r_{ii}|\) daalt snel.</li>
<li><b>Rekenwerk.</b> QR is goedkoper. Het is een eindig algoritme, je kan na \(k\) stappen stoppen, en je hoeft geen singuliere vectoren te berekenen.</li>
<li><b>Interpretatie.</b> Bij QR zijn de eerste \(k\) kolommen van \(AP\) echte kolommen van \(A\). Je ziet dus welke kolommen het belangrijkst zijn.</li></ul>
<h4>4. Voorbeeld</h4>
<p>Neem</p>
$$A=\begin{bmatrix}4&1&2\\2&3&1\\1&1&3\\3&2&2\end{bmatrix}.$$
<p>De singuliere waarden zijn \(\sigma=(7.4028,\ 2.1044,\ 1.9417)\), en \(\|A\|_F=7.9373\).</p>
<p>De kolomnormen in het kwadraat zijn 30, 15 en 18. QR met kolomverwisselingen kiest dus eerst kolom 1, dan kolom 3, dan kolom 2, en geeft \(|r_{11}|=5.4772\), \(|r_{22}|=2.4427\), \(|r_{33}|=2.2609\).</p>
<div class="scroll-x"><table class="tbl"><thead><tr><th style="text-align:left;font-family:inherit">fout</th><th>QR, \(k=1\)</th><th>SVD, \(k=1\)</th><th>QR, \(k=2\)</th><th>SVD, \(k=2\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">2-norm</td><td>2.6336</td><td>2.1044</td><td>2.2609</td><td>1.9417</td></tr>
<tr><td style="text-align:left;font-family:inherit">Frobeniusnorm</td><td>3.3665</td><td>2.8634</td><td>2.2609</td><td>1.9417</td></tr></tbody></table></div>
<p><b>Besluit.</b> De SVD wint telkens, zoals de stelling zegt, maar het verschil is beperkt. Bij \(k=2\) is de QR-fout precies \(|r_{33}|\), want er blijft maar één element van \(R\) over.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 12.2 · Normen en PCA',
      stem: tex`<p>Beantwoord de volgende vragen.</p>`,
      les: [['h12-svd', 'De singulierewaardenontbinding'], ['h12-pca', 'Principal component analysis'], ['h9-deelruimte', 'Deelruimte-iteratie']],
      delen: [
        {
          q: tex`Hoe zou je \(\|A\|_2\) berekenen? Hoe zou je \(\|A\|_F\) berekenen?`,
          a: tex`<h4>1. De 2-norm</h4>
<p>Dat is de grootste singuliere waarde, \(\|A\|_2=\sigma_1\). Je hebt dus maar één singuliere waarde nodig. Breng \(A\) naar bidiagonale vorm \(A_0\) en zoek de grootste eigenwaarde van</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}.$$
<p>De eigenwaarden van \(H\) zijn \(\pm\sigma_i\). De twee grootste in modulus zijn dus \(+\sigma_1\) en \(-\sigma_1\), even groot. De methode van de machten convergeert dan niet, want \(|\lambda_2/\lambda_1|=1\). Gebruik daarom deelruimte-iteratie met \(n=2\), die beide samen vangt, met factor \(\sigma_2/\sigma_1\). Voor een grote ijle matrix kan je ook Lanczos gebruiken, want \(H\) is symmetrisch en \(\sigma_1\) ligt aan de rand van het spectrum.</p>
<p>Via \(A^*A\) zou ook kunnen, want \(\|A\|_2^2\) is de grootste eigenwaarde van \(A^*A\). Maar kwadrateren kost nauwkeurigheid, vooral bij de kleine singuliere waarden.</p>
<h4>2. De Frobeniusnorm</h4>
<p>Die kan je rechtstreeks uit de elementen berekenen,</p>
$$\|A\|_F=\sqrt{\sum_{i,j}|a_{ij}|^2}=\sqrt{\sigma_1^2+\cdots+\sigma_r^2}.$$
<p>De tweede vorm volgt uit \(\|A\|_F^2=\operatorname{spoor}(A^*A)\) en de unitaire invariantie. Je hebt dus geen enkele singuliere waarde nodig. Dat kost maar \(2mn\) bewerkingen. De oorspronkelijke uitwerking stelt voor om alle singuliere waarden met het QR-algoritme te berekenen. Dat geeft hetzelfde antwoord, maar is veel duurder. In het voorbeeld van vraag 12.1 is de som van de kwadraten van de elementen 63, dus \(\|A\|_F=\sqrt{63}=7.9373\).</p>`,
        },
        {
          q: tex`Hoe wordt PCA toegepast voor datacompressie?`,
          a: tex`<h4>1. Centreer</h4>
<p>Vertrek van een datamatrix \(X\in\mathbb R^{m\times n}\). Elke rij \(x^{(i)}\) is één experiment, een punt in \(\mathbb R^n\). Centreer eerst, zodat elke kolom gemiddelde nul heeft (Veronderstelling 12.1).</p>
<h4>2. Zoek de hoofdcomponenten</h4>
<p>De hoofdcomponenten zijn orthonormale richtingen \(r_1,r_2,\ldots\). De eerste maximaliseert de spreiding van de projecties,</p>
$$r_1=\arg\max_{\|r\|_2=1}\|Xr\|_2^2,$$
<p>en elke volgende doet hetzelfde, loodrecht op de vorige. Met \(X=U\Sigma V^T\) en \(r=Vy\) is \(\|Xr\|_2^2=\sum_i\sigma_i^2y_i^2\) met \(\|y\|_2=1\). Het maximum geeft al het gewicht aan \(\sigma_1\), dus \(r_1=v_1\). Zo verder is \(r_i=v_i\). De hoofdcomponenten zijn de rechter singuliere vectoren, en \(\sigma_i^2\) meet de spreiding langs \(v_i\).</p>
<h4>3. Houd \(k\) termen</h4>
<p>Elk datapunt is dan</p>
$$x^{(j)}=(\sigma_1u_{1j})v_1+(\sigma_2u_{2j})v_2+\dots+(\sigma_nu_{nj})v_n. \tag{12.10}$$
<p>Compressie betekent dat je enkel de eerste \(k\) termen houdt. Elk punt wordt dan beschreven door \(k\) getallen \(\sigma_iu_{ij}\) in plaats van \(n\), plus de \(k\) gedeelde richtingen \(v_1,\ldots,v_k\). Dat is precies de afgeknotte SVD van vraag 12.1, dus de beste benadering van rang \(k\). De weggelaten spreiding is \(\sigma_{k+1}^2+\dots+\sigma_n^2\).</p>
<h4>4. Waarom werkt dat?</h4>
<p>Gemeten grootheden hangen vaak samen, en fysische processen zijn vaak inherent laagdimensionaal. De singuliere waarden dalen dan snel, en een paar richtingen bevatten bijna alle informatie.</p>
<h4>5. Waarom centreren?</h4>
<p>Centreren is nodig. Zonder centreren wijst \(v_1\) vooral naar het gemiddelde van de data, en meet \(\sigma_1\) vooral hoe ver de wolk van de oorsprong ligt, niet hoe de punten onderling verschillen.</p>`,
        },
      ],
    },
  ],
});
