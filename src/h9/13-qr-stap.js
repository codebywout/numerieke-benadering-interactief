/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén iteratiestap van het QR-algoritme (§9.2.2.2)
   ===================================================================== */

lessons.push({
  id: "h9-qr-stap",
  title: "Eén stap van het impliciet verschoven QR-algoritme",
  lead: "Hoe zet je één stap van het QR-algoritme? Een eerste reflectie verstoort de Hessenberg-vorm met een uitstulping, en volgende reflecties duwen die uitstulping langs de diagonaal naar buiten.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>De eerste reflectie</h2>
<p>Gegeven een Hessenberg-matrix \(A^{(k-1)}\), berekenen we een nieuwe Hessenberg-matrix \(A^{(k)}\). We veronderstellen dat \(m\gt\ell\). Kies \(\ell\) verschuivingen \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\), en definieer \(p^{(k)}(z)=(z-\rho_1^{(k)})\cdots(z-\rho_\ell^{(k)})\). Bereken eerst</p>
$$x=\gamma\,\big(A^{(k-1)}-\rho_1^{(k)}I\big)\big(A^{(k-1)}-\rho_2^{(k)}I\big)\cdots\big(A^{(k-1)}-\rho_\ell^{(k)}I\big)\,e_1 ,$$
<p>met \(e_1\) de eerste eenheidsvector en \(\gamma\gt0\) een schaalfactor zodat \(\|x\|_2=1\). Door de Hessenberg-structuur zijn enkel de eerste \(\ell+1\) elementen van \(x\) verschillend van nul. Die vormen een vector \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<h3>Voorbeeld met \(\ell=2\)</h3>
<p>Neem de Hessenberg-matrix</p>
$$A=\begin{bmatrix}1&2&0&0&0\\3&4&5&0&0\\0&6&7&8&0\\0&0&9&10&11\\0&0&0&12&13\end{bmatrix},\qquad \rho_1=1,\quad \rho_2=2.$$
<p>Eén vermenigvuldiging met \(A\) kan de vector hoogstens één positie verder naar beneden uitbreiden:</p>
$$Ae_1=\begin{bmatrix}1\\3\\0\\0\\0\end{bmatrix},\qquad
A^2e_1=\begin{bmatrix}7\\15\\18\\0\\0\end{bmatrix}.$$
<p>Voor deze verschuivingen is \(p(A)=(A-I)(A-2I)=A^2-3A+2I\). Dus</p>
$$p(A)e_1=\begin{bmatrix}7\\15\\18\\0\\0\end{bmatrix}
-3\begin{bmatrix}1\\3\\0\\0\\0\end{bmatrix}
+2\begin{bmatrix}1\\0\\0\\0\\0\end{bmatrix}
=\begin{bmatrix}6\\6\\18\\0\\0\end{bmatrix}.$$
<p>De norm is \(6\sqrt{11}\), dus \(\gamma=1/(6\sqrt{11})\) en</p>
$$x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\\0\\0\end{bmatrix},\qquad
\tilde x=\frac{1}{\sqrt{11}}\begin{bmatrix}1\\1\\3\end{bmatrix}.$$
<p>Er zijn \(m=5\) rijen en \(\ell+1=3\) mogelijk niet-nulle componenten: de laatste twee blijven nul. De eerste drie vormen precies de vector waarop de Householder-reflectie werkt.</p>
<p>In het algemene geval bepaal je nu een Householder-transformatie \(Q_{1,\ell+1}\in\mathbb C^{(\ell+1)\times(\ell+1)}\) zodat \(Q_{1,\ell+1}^*\tilde x=e_1\), en stel je</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}.$$
<p>Bereken dan de matrix \(Q_1^*A^{(k-1)}Q_1\), die gelijkvormig is met \(A^{(k-1)}\). De matrix \(Q_1^*\) combineert de eerste \(\ell+1\) rijen, en \(Q_1\) de eerste \(\ell+1\) kolommen. Voor \(m\gt\ell+1\) zijn daardoor in het algemeen alle elementen van het blok met de eerste \(\ell+2\) rijen en kolommen verschillend van nul. Dat verstoort de Hessenberg-structuur.</p>
<h2>De uitstulping wegwerken</h2>
<p>Een tweede unitaire transformatie \(Q_2\) herstelt de Hessenberg-structuur, zodat</p>
$$A^{(k)}=Q_2^*Q_1^*A^{(k-1)}Q_1Q_2 .$$
<p>Je kan \(Q_2\) kiezen als een reeks Householder-transformaties.</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\,Q_{4,\ell+4}\cdots Q_{m-1,m}$$
<p>Daarbij lees je elke tweede index als het minimum van die index en \(m\). De transformatie \(Q_{2,\ell+2}\) maakt nullen in de eerste kolom, \(Q_{3,\ell+3}\) in de tweede kolom, enzovoort. Omdat \(Q_2\) de eerste rij niet aanraakt, is \(Q_2e_1=e_1\).</p>
<h2>De eerste kolom van \(Q^{(k)}\)</h2>
<p>Stel \(Q^{(k)}=Q_1Q_2\). Dan is</p>
$$\begin{aligned}Q^{(k)}e_1=Q_1(Q_2e_1)=Q_1e_1&=\begin{bmatrix}Q_{1,\ell+1}e_1\\0\\\vdots\\0\end{bmatrix}=\begin{bmatrix}\tilde x\\0\\\vdots\\0\end{bmatrix}\\&=x=\gamma\,p^{(k)}(A^{(k-1)})\,e_1 .\end{aligned}$$
<p>De eerste kolom van \(Q^{(k)}\) is dus, op de schaalfactor na, gelijk aan \(p^{(k)}(A^{(k-1)})e_1\).</p>
<h2>Samengevat</h2>
<p>We hebben de Hessenberg-matrix \(A^{(k-1)}\) omgevormd tot</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)} . \tag{9.18}$$
<p>Die matrix is gelijkvormig met \(A^{(k-1)}\) en heeft dus dezelfde eigenwaarden. Ze is ook een Hessenberg-matrix. En de eerste kolom van \(Q^{(k)}\) is gelijk aan \(p^{(k)}(A^{(k-1)})e_1\).</p>
<h2>Voorbeeld 9.7</h2>
<p>We gaan verder met Voorbeeld 9.6. Stel \(A^{(0)}=H\), en kies \(\ell=1\) met als verschuiving het element rechtsonder, \(H_{44}\).</p>
$$p^{(1)}(z)=z-H_{44}=z-2.375984$$
<p>Dan is \(x\) de genormaliseerde eerste kolom van \(H-2.375984\,I\). Na de eerste reflectie zie je een element verschijnen op positie \((3,1)\), onder de subdiagonaal.</p>
$$x=\begin{bmatrix}0.134248\\-0.990948\\0\\0\end{bmatrix},$$
$$Q_1^TA^{(0)}Q_1=\begin{bmatrix}3.570562&-7.195990&-6.413080&-2.398342\\-1.531702&2.168478&-0.635257&-1.741772\\1.162000&0.157421&2.884976&1.726883\\0&0&0.185358&2.375984\end{bmatrix}$$
<p>De Hessenberg-structuur is verloren. Een Householder-transformatie maakt opnieuw een nul in de eerste kolom.</p>
$$Q_{2,3}^TQ_1^TA^{(0)}Q_1Q_{2,3}=\begin{bmatrix}3.570562&1.856928&-9.458419&-2.398342\\1.922591&2.660293&0.805711&2.431362\\0&0.013032&2.393162&0.323070\\0&0.112029&0.147672&2.375984\end{bmatrix}$$
<p>Daardoor ben je wel een nul in de tweede kolom kwijt, op positie \((4,2)\). De uitstulping, of <b>bulge</b>, is dus een plaats opgeschoven langs de diagonaal. Een tweede Householder-transformatie werkt ze weg. Met \(Q_2=Q_{2,3}Q_{3,4}\) is dan \(A^{(1)}=Q_2^TQ_1^TA^{(0)}Q_1Q_2\).</p>
$$A^{(1)}=\begin{bmatrix}3.570562&1.856928&3.475144&9.117955\\1.922590&2.660293&-2.508172&-0.519385\\0&-0.112785&2.430241&0.143359\\0&0&0.318757&2.338905\end{bmatrix}$$
<p>De totale transformatie is</p>
$$Q^{(1)}=Q_1Q_2=\begin{bmatrix}0.134248&0.789475&0.069202&0.594910\\-0.990948&0.106953&0.009375&0.080595\\0&0.604393&-0.092052&-0.791351\\0&0&-0.993302&0.115544\end{bmatrix},$$
<p>en haar eerste kolom is inderdaad \(x\).</p></div>`,
    );
    ui.quiz(root, {
      q: "Waarom zijn bij \\(\\ell=1\\) enkel de eerste twee elementen van \\(x=\\gamma(A^{(k-1)}-\\rho I)e_1\\) verschillend van nul?",
      opts: [
        "Omdat \\(\\rho\\) een eigenwaarde is",
        "Omdat de eerste kolom van een Hessenberg-matrix enkel elementen heeft op de eerste twee rijen",
        "Omdat \\(x\\) genormaliseerd is",
      ],
      correct: 1,
      why: "\\((A-\\rho I)e_1\\) is de eerste kolom van \\(A-\\rho I\\). Bij een Hessenberg-matrix staan daar nullen vanaf de derde rij. Elke extra factor schuift dat één rij op, zodat er \\(\\ell+1\\) elementen overblijven.",
    });
  },
});
