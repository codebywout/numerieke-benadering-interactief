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
      tex`<div class="prose"><h2>De iteratie</h2>
<p>We itereren nu op een deelruimte, opgespannen door \(n\) orthonormale vectoren, met typisch \(n\ll m\). Zet ze in de kolommen van \(Q_k=[q_1^{(k)}\ \cdots\ q_n^{(k)}]\). Vanaf een beginmatrix \(Q_0\) is de iteratie</p>
$$P_k=A\,Q_{k-1},\qquad Q_kR_k=P_k,\qquad k=1,2,3,\dots \tag{9.5}$$
<p>De onvolledige QR-factorisatie vervangt de normalisatie uit (9.4). Ze brengt de lengtes terug tot 1 en maakt de kolommen opnieuw orthogonaal. Zonder die stap zouden alle kolommen naar \(x_1\) draaien.</p>
<h2>Waar convergeert de deelruimte naartoe?</h2>
<p>Als \(|\lambda_n|\gt|\lambda_{n+1}|\), convergeert ze voor bijna alle startvectoren naar de ruimte van de \(n\) dominante eigenvectoren.</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle x_1,\dots,x_n\rangle \tag{9.6}$$
<p>Waarom? Orthogonaliseren verandert de opgespannen ruimte niet, dus</p>
$$\langle q_1^{(k)},\dots,q_n^{(k)}\rangle=\langle A^kq_1^{(0)},\dots,A^kq_n^{(0)}\rangle .$$
<p>Ontbind een vector als \(q=\sum_{i=1}^m c_ix_i\). Dan is</p>
$$\frac{1}{c_n\lambda_n^k}A^kq=\sum_{i=1}^{n-1}\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i+x_n+\sum_{i=n+1}^m\frac{c_i}{c_n}\Big(\frac{\lambda_i}{\lambda_n}\Big)^kx_i .$$
<p>De componenten volgens \(x_1,\dots,x_n\) groeien of blijven even groot. Die volgens \(x_{n+1},\dots,x_m\) gaan naar nul. De dimensie blijft \(n\), dus blijft enkel \(\langle x_1,\dots,x_n\rangle\) over. De convergentie wordt bepaald door \(|\lambda_{n+1}|/|\lambda_n|\).</p>
<h2>Geneste convergentie</h2>
<p>Een QR-factorisatie bouwt een geneste basis op, zie (2.17). De eerste \(j\) kolommen van \(Q_k\) hangen enkel af van de eerste \(j\) kolommen van \(Q_{k-1}\).</p>
<ul>
<li>De eerste kolom volgt dus precies de methode van de machten.</li>
<li>De eerste twee kolommen volgen deelruimte-iteratie met twee startvectoren, enzovoort.</li>
</ul>
<p>Verschillen de \(n+1\) grootste eigenwaarden in modulus, dan geldt daarom ook</p>
$$\lim_{k\to\infty}\langle q_1^{(k)},\dots,q_j^{(k)}\rangle=\langle x_1,\dots,x_j\rangle,\qquad j=1,\dots,n-1 .$$
<p>Let op, dit gaat over ruimten en niet over aparte vectoren. De tweede kolom gaat dus meestal niet naar \(x_2\), want ze blijft loodrecht op de eerste.</p>
<h2>De eigenwaarden</h2>
<p>Stel dat de iteratie geconvergeerd is naar \(Q\), met \(\mathcal R(Q)=\langle x_1,\dots,x_n\rangle\). Elke dominante eigenvector is dan een combinatie van de kolommen, \(x_i=Qy_i\) met \(y_i\in\mathbb C^n\). Vul dat in in \(Ax_i=\lambda_ix_i\) en vermenigvuldig links met \(Q^*\).</p>
$$AQy_i=\lambda_iQy_i\quad\Longrightarrow\quad(Q^*AQ)\,y_i=\lambda_i\,y_i$$
<p>Het grote probleem van \(m\times m\) wordt zo een klein probleem van \(n\times n\).</p>
$$Q^*AQ\,y=\lambda y$$
<p>De eigenwaarden van \(Q^*AQ\) zijn de dominante eigenwaarden van \(A\), en de eigenvectoren vind je met \(x_i=Qy_i\). Voor convergentie geven de eigenwaarden van \(Q_k^*AQ_k\) benaderingen. Het kleine probleem los je op met het algoritme van §9.2.</p>
<p>Ook van inverse iteratie, eventueel met verschuiving, bestaan er deelruimte-varianten.</p>
<h2>Voorbeeld 9.2</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> \(n=2\), \(Q_0=[e_1\ \ e_2]\) en een matrix met eigenwaarden \(5\), \(1\) en \(0.1\).</p>
$$A=\begin{bmatrix}-22.2&-19.2&-11.6\\-19.6&-14.6&-9.8\\83.8&67.8&42.9\end{bmatrix},\quad x_1=\begin{bmatrix}0.2357\\0.2357\\-0.9428\end{bmatrix},\ x_2=\begin{bmatrix}0.4472\\0\\-0.8944\end{bmatrix}$$
<h4>1. Itereer</h4>
<p>\(P_1=AQ_0\) zijn de eerste twee kolommen van \(A\). Orthogonaliseer die, en herhaal.</p>
$$Q_1=\begin{bmatrix}-0.2498&0.6973\\-0.2205&-0.7166\\0.9429&0.0171\end{bmatrix},\ Q_2=\begin{bmatrix}-0.2391&0.7054\\-0.2323&-0.7088\\0.9428&0.0043\end{bmatrix},\ Q_4=\begin{bmatrix}-0.2358&0.7071\\-0.2356&-0.7072\\0.9428&0.0002\end{bmatrix}$$
<p>In de cursus staat die laatste matrix bij \(Q_3\). Nagerekend is het \(Q_4\).</p>
<h4>2. Bekijk de kolommen</h4>
<p>De eerste kolom gaat naar \(-x_1\). De tweede gaat niet naar \(\pm x_2\), maar ligt wel in \(\langle x_1,x_2\rangle\).</p>
$$Q_4\approx\big[-x_1\ \ \ {-3}x_1+\sqrt{10}\,x_2\big]$$
<h4>3. Bereken de eigenwaarden van \(Q_k^TAQ_k\)</h4>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left;font-family:inherit">\(k\)</th><th>benadering van \(\lambda_1\)</th><th>benadering van \(\lambda_2\)</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">1</td><td>5.06727</td><td>1.03380</td></tr>
<tr><td style="text-align:left;font-family:inherit">2</td><td>5.00127</td><td>1.00328</td></tr>
<tr><td style="text-align:left;font-family:inherit">3</td><td>5.00003</td><td>1.00033</td></tr>
<tr><td style="text-align:left;font-family:inherit">4</td><td>5.00000</td><td>1.00003</td></tr></tbody></table></div>
<p>De fout op \(\lambda_2\) wordt per stap ongeveer tien keer kleiner, want \(|\lambda_3|/|\lambda_2|=0.1\).</p>
<h4>4. Bereken de eigenvectoren met \(x=Q_4y\)</h4>
$$Q_4^TAQ_4\approx\begin{bmatrix}5&12\\0&1\end{bmatrix}$$
<ul>
<li>\(\lambda=5\) geeft \(y=[1\ \ 0]^T\), dus \(x=q_1\approx-x_1\).</li>
<li>\(\lambda=1\) geeft \(y=[-3\ \ 1]^T\), dus \(x=-3q_1+q_2\). Genormaliseerd is dat \(x_2\).</li>
</ul>
<p><b>Besluit.</b> De ruimte convergeert, en het kleine \(2\times2\)-probleem geeft daaruit de eigenwaarden \(5\) en \(1\) en de eigenvectoren \(x_1\) en \(x_2\).</p>`),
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
