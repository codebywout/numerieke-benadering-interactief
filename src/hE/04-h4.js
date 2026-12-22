/* =====================================================================
   Examenvragen · hoofdstuk 4: Benadering door middel van veeltermen
   ===================================================================== */
examLes({
  id: 'hE-h4',
  title: 'Hoofdstuk 4 · Veeltermbenadering',
  lead: 'Eén examenvraag over de nulpunten van orthogonale veeltermen en interpolatie in Chebyshev-punten.',
  vragen: [
    {
      titel: 'Vraag 4.1 · Nulpunten van orthogonale veeltermen',
      stem: tex`<p>Beschouw een orthogonale rij veeltermen \(\{\phi_0(x),\phi_1(x),\phi_2(x),\ldots\}\) voor een scalair product \((f,g)=\int_a^bw(x)f(x)g(x)\,dx\) met \(w(x)>0\) op \([a,b]\).</p>`,
      les: [['h4-orthogonaal', 'Orthogonale veeltermen'], ['h4-recursie', 'De drietermsrecursie'], ['h4-klassiek', 'Klassieke orthogonale veeltermen']],
      delen: [
        {
          q: tex`Wat kan je zeggen over het aantal nulpunten van \(\phi_n\) en hun ligging? Een bewijs is niet nodig.`,
          a: tex`<p><b>Antwoord.</b> \(\phi_n\) heeft \(n\) enkelvoudige reële nulpunten, en ze liggen allemaal in het open interval \((a,b)\) (Stelling 4.2.4).</p>
<p>Orthogonale veeltermen schommelen dus sterk binnen \([a,b]\) en stijgen of dalen monotoon daarbuiten. De randpunten zijn nooit een nulpunt. Daarom is een normalisatie zoals \(\phi_n(b)=1\) altijd mogelijk.</p>`,
        },
        {
          q: tex`Bewijs dat de nulpunten van \(\phi_n\) de eigenwaarden zijn van de tridiagonale matrix
$$A=\begin{bmatrix}\alpha_1&\mu_1\\\nu_1&\alpha_2&\mu_2\\&\ddots&\ddots&\ddots\\&&\nu_{n-2}&\alpha_{n-1}&\mu_{n-1}\\&&&\nu_{n-1}&\alpha_n\end{bmatrix}.$$
Hint. De recursie kan geschreven worden als$$\nu_{k-1}\phi_{k-2}(x)+\alpha_k\phi_{k-1}(x)+\mu_k\phi_k(x)=x\phi_{k-1}(x).$$`,
          a: tex`<h4>1. Schrijf de recursie als matrix</h4>
<p>Neem \(\phi_{-1}\equiv0\). De hint geldt dan voor \(k=1,\ldots,n\). Zet de eerste \(n\) veeltermen in een vector</p>
$$\Phi(x)=[\phi_0(x)\ \ \phi_1(x)\ \cdots\ \phi_{n-1}(x)]^T.$$
<p>Rij \(k\) van \(A\Phi(x)\) is \(\nu_{k-1}\phi_{k-2}+\alpha_k\phi_{k-1}+\mu_k\phi_k\), en dat is \(x\phi_{k-1}\) volgens de hint. Alleen in de laatste rij ontbreekt de term \(\mu_n\phi_n\), want \(\phi_n\) zit niet in \(\Phi\). Dus</p>
$$A\Phi(x)=x\,\Phi(x)-\mu_n\phi_n(x)\,e_n.$$
<h4>2. Vul een nulpunt in</h4>
<p>Vul nu een nulpunt \(\xi\) van \(\phi_n\) in. De laatste term valt weg en</p>
$$A\Phi(\xi)=\xi\,\Phi(\xi).$$
<p>\(\Phi(\xi)\) is niet de nulvector, want \(\phi_0=\lambda_0\neq0\). Dus \(\xi\) is een eigenwaarde van \(A\) met eigenvector \(\Phi(\xi)\).</p>
<h4>3. Tel de eigenwaarden</h4>
<p>Uit vraag a weet je dat \(\phi_n\) precies \(n\) verschillende nulpunten heeft. Een \(n\times n\) matrix heeft hoogstens \(n\) eigenwaarden, dus de nulpunten zijn precies alle eigenwaarden. In de notatie van de cursus is \(\nu_k=\beta_{k+1}\) en \(\mu_k=1/\lambda_k\) (Stelling 4.2.5).</p>
<h4>4. Controle met de monische Legendre-veeltermen</h4>
<p>In Voorbeeld 4.2 is \(\alpha_k=0\), \(\lambda_k=1\), \(\beta_2=\tfrac13\) en \(\beta_3=\tfrac4{15}\). Voor \(n=3\) is</p>
$$A=\begin{bmatrix}0&1&0\\\tfrac13&0&1\\0&\tfrac4{15}&0\end{bmatrix},\qquad \det(\lambda I-A)=\lambda^3-\tfrac35\lambda=P_3(\lambda).$$
<p>De eigenwaarden zijn \(0\) en \(\pm\sqrt{3/5}=\pm0.7746\), de nulpunten van \(P_3\). In de praktijk bereken je ze met het QR-algoritme van hoofdstuk 9. De matrix is al tridiagonaal, dus al in Hessenberg-vorm.</p>`,
        },
        {
          q: tex`Ik wil een gegeven functie benaderen door een veelterm van een bepaalde graad. Ik bepaal de coëfficiënten door te interpoleren in de nulpunten van een Chebyshev-veelterm. Is dat een goede aanpak? Leg uit.`,
          a: tex`<p><b>Antwoord.</b> Ja, voor een gladde functie op \([-1,1]\) is dat een heel goede aanpak, als je een kleine maximale fout wil.</p>
<h4>1. Dicht bij de beste benadering (§4.4.3.3)</h4>
<p>De fout van de kleinste-kwadraten Chebyshev-benadering van graad \(n\) is ongeveer de volgende term van de reeks,</p>
$$r_n(x)\approx-a_{n+1}T_{n+1}(x).$$
<p>\(T_{n+1}\) heeft op \([-1,1]\) precies \(n+2\) extrema die afwisselen tussen \(+1\) en \(-1\). Volgens de equioscillatiestelling (Stelling 4.4.8) kenmerkt dat net de beste minimaxbenadering.</p>
<p>De Chebyshev-benadering ligt dus dicht bij de minimaxbenadering. Hetzelfde geldt voor de veelterm die interpoleert in de \(n+1\) nulpunten van \(T_{n+1}\). Daar is de fout nul, en daartussen schommelt ze ongeveer zoals \(T_{n+1}\).</p>
<h4>2. Snel te berekenen</h4>
<p>Er bestaan snelle algoritmen op basis van de FFT om te wisselen tussen functiewaarden in Chebyshev-punten en coëfficiënten in de Chebyshev-basis. Daarom gebruikt software zoals Chebfun deze aanpak.</p>
<h4>3. Voorbeeld</h4>
<p>Interpoleer \(1/(1+25x^2)\) met graad 10. In 11 gelijk verdeelde punten is de maximale fout 1.92. In de 11 nulpunten van \(T_{11}\) is ze 0.109. De Chebyshev-punten liggen dichter bij de randen, net waar gelijk verdeelde punten grote schommelingen geven.</p>
<h4>4. Twee kanttekeningen</h4>
<ul><li>Wil je de kleinste-kwadratenfout met gewicht \(w(x)=1\) minimaal, dan is de Legendre-benadering de beste en niet de Chebyshev-interpolant.</li>
<li>Als de functie in verschillende delen van het interval heel anders verloopt, of een knik heeft, dan moet de graad hoog worden. Dan zijn splines beter (hoofdstuk 5).</li></ul>`,
        },
      ],
    },
  ],
});
