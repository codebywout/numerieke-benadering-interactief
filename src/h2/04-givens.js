/* =====================================================================
   Hoofdstuk 2 · stap 4: QR met Givens-rotaties (§2.3.3)
   ===================================================================== */
lessons.push({
  id: 'h2-givens', title: 'QR met Givens-rotaties',
  lead: 'Lees A = QR als Q*A = R: zoek unitaire transformaties die nullen maken onder de diagonaal. Een Givens-rotatie maakt er telkens één.',
  build(root) {
    add(root, tex`<div class="prose">
<p>De volledige QR-factorisatie (2.21) kan je schrijven als \(Q^*A=R\). Dat suggereert een andere aanpak dan Gram-Schmidt: vermenigvuldig \(A\) links met unitaire matrices die één voor één nullen maken onder de diagonaal. Elke stap bewaart normen en conditie, en dat maakt de methode stabiel.</p>
<h2>Eén rotatie in het vlak</h2>
<p>Neem \(x=[x_1\ x_2]^T\in\mathbb R^2\) met \(x_2\ne0\). Zoek een orthogonale \(G\) zodat \(G^T\) de tweede component op nul zet. Een orthogonale transformatie bewaart de norm, dus</p>
$$G^Tx=\begin{bmatrix}\pm\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}. \tag{2.25}$$
<p>Met het plusteken werkt</p>
$$\begin{gathered}G=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\\c=\frac{x_1}{\sqrt{x_1^2+x_2^2}},\qquad s=\frac{x_2}{\sqrt{x_1^2+x_2^2}}.\end{gathered} \tag{2.26}$$
<p>\(G\) is een rotatie: \(c\) en \(s\) zijn cosinus en sinus van de hoek tussen de positieve \(x_1\)-as en \(x\). \(G^T=G^{-1}\) draait \(x\) in wijzerzin tot op de positieve \(x_1\)-as.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, de juiste draaihoek vinden</h2>
<p><b>De vraag.</b> Neem \(x=[3\ \ 4]^T\). Een rotatie \(G\) over een hoek \(\varphi\) heeft \(c=\cos\varphi\) en \(s=\sin\varphi\) zoals in (2.26). Zoek de hoek \(\varphi\) waarvoor \(G^Tx\) op de positieve \(x_1\)-as ligt, dus met tweede component nul.</p>
<p><b>Wat je ziet.</b> De vector \(x\) (blauw) en het beeld \(G^Tx\) (oranje). \(G^T\) draait over \(\varphi\) in wijzerzin. De stippelcirkel toont dat de lengte gelijk blijft. De tabel geeft \(c\), \(s\) en de twee componenten van \(G^Tx\).</p>
<p><b>Probeer dit.</b> Verschuif \(\varphi\) tot de oranje pijl op de horizontale as ligt, rechts van de oorsprong. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const x = [3, 4], r = 5;
      const draw = ph => {
        const t = ph * Math.PI / 180, cc = Math.cos(t), ss = Math.sin(t);
        const y = [cc * x[0] + ss * x[1], -ss * x[0] + cc * x[1]], ok = Math.abs(y[1]) < 0.05 && y[0] > 0;
        const S = 22, cx = 140, cy = 130, X = u => cx + S * u, Y = v => cy - S * v;
        out.innerHTML = `<div class="split"><div><svg viewBox="0 0 280 260" style="max-width:280px;width:100%;display:block;margin:0 auto" role="img" aria-label="x en de gedraaide vector">
<defs><marker id="gv-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
<line x1="10" y1="${cy}" x2="270" y2="${cy}" stroke="var(--line)"/><line x1="${cx}" y1="10" x2="${cx}" y2="250" stroke="var(--line)"/>
<text x="266" y="${cy - 6}" text-anchor="end" style="fill:var(--muted);font-size:12px">x₁</text>
<circle cx="${cx}" cy="${cy}" r="${r * S}" fill="none" stroke="var(--line)" stroke-dasharray="3 4"/>
<line x1="${cx}" y1="${cy}" x2="${X(x[0])}" y2="${Y(x[1])}" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#gv-a)"/>
<line x1="${cx}" y1="${cy}" x2="${X(y[0])}" y2="${Y(y[1])}" stroke="${ok ? 'var(--ok)' : 'var(--warm)'}" stroke-width="2.5" marker-end="url(#gv-a)"/>
<text x="${X(x[0]) + 6}" y="${Y(x[1]) - 4}" style="fill:var(--accent);font-weight:600">x</text>
<text x="${X(y[0]) + (y[0] >= 0 ? 6 : -34)}" y="${Y(y[1]) + (y[1] >= 0 ? -6 : 16)}" style="fill:${ok ? 'var(--ok)' : 'var(--warm)'};font-weight:600">Gᵀx</text></svg></div>
<div><table class="data" aria-label="c, s en G transpose x"><tbody><tr><td style="text-align:left;font-family:inherit">c = cos φ</td><td>${nl(cc, 4)}</td></tr><tr><td style="text-align:left;font-family:inherit">s = sin φ</td><td>${nl(ss, 4)}</td></tr><tr><td style="text-align:left;font-family:inherit">(Gᵀx)₁ = cx₁ + sx₂</td><td>${nl(y[0], 3)}</td></tr><tr><td style="text-align:left;font-family:inherit">(Gᵀx)₂ = −sx₁ + cx₂</td><td>${nl(y[1], 3)}</td></tr></tbody></table></div></div>`
          + DEMO.note(ok
            ? `Gevonden. Bij φ ≈ ${ph}° is (Gᵀx)₂ bijna nul en (Gᵀx)₁ ≈ 5 = ‖x‖₂. Exact is φ = 53.13°, met c = 3/5 en s = 4/5.`
            : Math.abs(y[1]) < 0.05
              ? `De tweede component is nul, maar Gᵀx wijst naar links, (Gᵀx)₁ = ${nl(y[0], 2)}. Draai nog 180° verder.`
              : `Bij φ = ${ph}° is (Gᵀx)₂ = ${nl(y[1], 2)}. ${y[1] > 0 ? 'Draai verder in wijzerzin, maak φ groter.' : 'Je bent te ver, maak φ kleiner.'}`, ok);
      };
      const sl = ui.slider(c, { label: 'draaihoek φ', min: -180, max: 180, step: 1, value: -40, fmt: v => v + '°' }, draw);
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 53));
      draw(-40);
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> De juiste hoek is de hoek \(\theta\) tussen de positieve \(x_1\)-as en \(x\) zelf, hier \(53.13^\circ\). Dan is \(c=x_1/\|x\|_2=\tfrac35\) en \(s=x_2/\|x\|_2=\tfrac45\), precies (2.26). Je hoeft de hoek dus nooit uit te rekenen. Delen door de lengte volstaat. Bij \(\theta+180^\circ\) is de tweede component ook nul, maar dan ligt \(G^Tx\) op de negatieve as. Dat is het minteken in (2.25). Formule (2.26) kiest altijd het plusteken. De lengte blijft bij elke hoek gelijk, want \(G\) is orthogonaal.</p></div>`);

    add(root, B('voorbeeld', ': één rotatie bouwt een 2 × 2-QR', tex`<p><b>Gegeven.</b> \(A=\begin{bmatrix}3&1\\4&2\end{bmatrix}\).</p>
<h4>1. Rotatie uit de eerste kolom</h4>
<p>De eerste kolom \([3\ 4]^T\) heeft lengte 5, dus \(c=\tfrac35\), \(s=\tfrac45\).</p>
<h4>2. Toepassen op beide kolommen</h4>
$$G^T=\begin{bmatrix}c&s\\-s&c\end{bmatrix}=\frac15\begin{bmatrix}3&4\\-4&3\end{bmatrix},$$
$$G^T\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix},\qquad G^T\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}11/5\\2/5\end{bmatrix}.$$
<h4>3. Resultaat</h4>
$$R=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix},\qquad Q=G=\begin{bmatrix}3/5&-4/5\\4/5&3/5\end{bmatrix}.$$
<p><b>Controle.</b> \(\tfrac{11}5q_1+\tfrac25q_2=[1\ 2]^T\).</p>`));
    add(root, B('voorbeeld', ': Voorbeeld 2.6, een rotatie over 90°', tex`<p>Met \(x=[0\ 1]^T\) geeft (2.26) \(c=0\), \(s=1\):</p>
$$G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}.$$
<p>Deze orthogonale matrix heeft eigenwaarden \(\pm i=e^{\pm i\pi/2}\). \(G\) draait over 90° tegen wijzerzin, \(G^T\) in wijzerzin, en \(G^Tx=[1\ 0]^T\).</p>`));

    add(root, tex`<div class="prose"><h2>Givens-rotaties in \(\mathbb C^m\)</h2>
<p>Een Givens-rotatie \(G_{i,j}\in\mathbb C^{m\times m}\) is de eenheidsmatrix, behalve op de kruising van rijen en kolommen \(i\) en \(j\):</p>
$$(G_{i,j})_{ii}=c,\quad(G_{i,j})_{ij}=-\bar s,\quad(G_{i,j})_{ji}=s,\quad(G_{i,j})_{jj}=\bar c,$$
$$|c|^2+|s|^2=1. \tag{2.29}$$
<p>Kies, om component \(j\) van \(x\) te schrappen,</p>
$$c=\frac{x_i}{\sqrt{|x_i|^2+|x_j|^2}},\qquad s=\frac{x_j}{\sqrt{|x_i|^2+|x_j|^2}}. \tag{2.30}$$
<p>Dan verandert \(G_{i,j}^*x\) alleen de componenten \(i\) en \(j\):</p>
$$(G_{i,j}^*x)_i=\sqrt{|x_i|^2+|x_j|^2},\qquad(G_{i,j}^*x)_j=0. \tag{2.31}$$
<h3>Wat verandert er in een matrix?</h3>
<ul><li><b>Links</b> vermenigvuldigen met \(G_{i,j}^*\) verandert enkel rijen \(i\) en \(j\): nieuwe rij \(i\) is \(\bar c\cdot\)rij \(i+\bar s\cdot\)rij \(j\), nieuwe rij \(j\) is \(-s\cdot\)rij \(i+c\cdot\)rij \(j\).</li>
<li><b>Rechts</b> vermenigvuldigen met \(G_{i,j}\) verandert enkel kolommen \(i\) en \(j\): nieuwe kolom \(i\) is \(c\cdot\)kol \(i+s\cdot\)kol \(j\), nieuwe kolom \(j\) is \(-\bar s\cdot\)kol \(i+\bar c\cdot\)kol \(j\).</li></ul>
<p>Om element \((j,k)\) nul te maken, kies je een element \((i,k)\) in dezelfde kolom en</p>
$$c=\frac{a_{ik}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}},\qquad s=\frac{a_{jk}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}}. \tag{2.32}$$
<h3>De volgorde voor een 4 × 3-matrix</h3>
<p>Werk kolom per kolom, telkens van onder naar boven: \(G_{3,4}^{(1)}\), \(G_{2,3}^{(1)}\), \(G_{1,2}^{(1)}\) voor kolom 1, dan \(G_{3,4}^{(2)}\), \(G_{2,3}^{(2)}\) voor kolom 2, en \(G_{3,4}^{(3)}\) voor kolom 3. Zo blijven eerder gemaakte nullen staan: een rotatie op rijen \(i-1,i\) combineert in de vorige kolommen enkel nullen.</p>
$$\underbrace{G_{3,4}^{(3)*}G_{2,3}^{(2)*}G_{3,4}^{(2)*}G_{1,2}^{(1)*}G_{2,3}^{(1)*}G_{3,4}^{(1)*}}_{Q^*}A=R,$$
$$A=\big(G_{3,4}^{(1)}G_{2,3}^{(1)}G_{1,2}^{(1)}G_{3,4}^{(2)}G_{2,3}^{(2)}G_{3,4}^{(3)}\big)R=QR.$$</div>`);

    const alg = ui.algo('Algoritme 3 · QR met Givens-rotaties', ['Q = I,  R = A', 'for j = 1 to n do', '    for i = m downto j + 1 do', '        h = √(|rᵢ₋₁,ⱼ|² + |rᵢⱼ|²);  c = rᵢ₋₁,ⱼ / h,  s = rᵢⱼ / h', '        rᵢⱼ = 0,  rᵢ₋₁,ⱼ = h', '        for k = j + 1 to n do', '            [rᵢ₋₁,ₖ; rᵢₖ] = [c̄  s̄; −s  c] · [rᵢ₋₁,ₖ; rᵢₖ]', '        end for', '        for k = 1 to m do', '            [qₖ,ᵢ₋₁  qₖᵢ] = [qₖ,ᵢ₋₁  qₖᵢ] · [c  −s̄; s  c̄]', '        end for', '    end for', 'end for']);
    root.appendChild(alg);
    add(root, tex`<div class="prose"><p>Regels 6–8 zijn een bewerking op twee <em>rijen</em> van \(R\), regels 9–11 op twee <em>kolommen</em> van \(Q\). Je hoeft \(Q\) niet expliciet te vormen: de reeks getallen \((c,s)\) volstaat om later \(Q^*b\) of \(Qx\) uit te rekenen.</p></div>`);

    add(root, tex`<div class="prose"><h2>Demo, Voorbeeld 2.7 stap voor stap</h2>
<p><b>De vraag.</b> Algoritme 3 maakt de matrix (2.33) bovendriehoeks met zes rotaties. Voorspel bij elke stap welke twee rijen veranderen en welk element nul wordt. Waarom gaan de nullen van eerdere stappen niet verloren?</p>
<p><b>Wat je ziet.</b> Boven de huidige matrix. De twee rijen die veranderen zijn gekleurd, de nieuwe nul is groen. Daaronder de lijst van alle rotaties met hun \(c\) en \(s\). De huidige stap is omkaderd, latere stappen zijn vervaagd. In Algoritme 3 hierboven lichten de regels op die bij de stap horen.</p>
<p><b>Probeer dit.</b> Bekijk de vervaagde volgende stap en voorspel het resultaat. Druk dan op "Volgende".</p></div>`);
    {
      const snaps = givensSnapshots(A233);
      const fig = add(root, '<figure class="fig-plot"></figure>'), out = add(fig, '<div></div>');
      const rows = snaps.slice(1).map((s, k) => {
        const prev = snaps[k].R, [i, j] = s.zero, a = prev[i - 1][j], b = prev[i][j], h = Math.hypot(a, b);
        return [`${k + 1}`, `${i}, ${i + 1}`, `(${i + 1}, ${j + 1})`, nl(a / h, 4), nl(b / h, 4)];
      });
      ui.stepper(fig, snaps.length, i => {
        const s = snaps[i], end = i === snaps.length - 1;
        out.innerHTML = ui.matrix(s.R, { d: 4, label: i ? 'R =' : 'A =',
          cls: (r, k) => s.zero && r === s.zero[0] && k === s.zero[1] ? 'newzero' : (s.rows && s.rows.includes(r) ? 'chg' : '') })
          + DEMO.steps(['stap', 'rijen', 'nul in', 'c', 's'], rows, i - 1, 'rotaties van Algoritme 3')
          + DEMO.note(i === 0 ? 'Start met R = A. De eerste rotatie werkt op de onderste twee rijen van kolom 1.'
            : end ? 'Klaar. R is bovendriehoeks, met diagonaal 3.8730, 5.4711 en 6.0220. Merk op dat r₁₁ = √15, de lengte van de eerste kolom van A.'
            : `Rotatie ${i} combineert rijen ${s.rows[0] + 1} en ${s.rows[1] + 1} en maakt element (${s.zero[0] + 1}, ${s.zero[1] + 1}) nul. In de kolommen links ervan staan op die rijen al nullen, dus die blijven nul.`, end);
        alg.highlight(i === 0 ? 1 : [4, 5, 7]);
      }, { label: 'Rotatie' });
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> Elke rotatie verandert precies twee naburige rijen. Ze maakt het onderste element van het paar nul in de huidige kolom. Omdat je per kolom van onder naar boven werkt, zijn die twee rijen in alle vorige kolommen al nul. Een combinatie van nullen blijft nul. Elke rotatie bewaart ook de lengte van elke kolom. Daarom is \(r_{11}=\sqrt{1+1+4+9}=\sqrt{15}\approx3.8730\). Dat is een handige controle als je met de hand rekent.</p></div>`);

    add(root, B('voorbeeld', ': Givens-QR van een 3 × 2-matrix', tex`<p><b>Gegeven.</b> \(A=\begin{bmatrix}3&1\\4&2\\0&2\end{bmatrix}\).</p>
<h4>1. Kolom 1</h4>
<p>Element \((3,1)\) is al nul, dus \(G_{2,3}^{(1)}\) mag je overslaan. \(G_{1,2}\) met \(c=\tfrac35\), \(s=\tfrac45\):</p>
$$G_{1,2}^TA=\begin{bmatrix}5&11/5\\0&2/5\\0&2\end{bmatrix}.$$
<h4>2. Kolom 2</h4>
<p>Element \((3,2)=2\) moet weg, met \((2,2)=\tfrac25\) als partner:</p>
$$h=\sqrt{\big(\tfrac25\big)^2+4}=\frac{\sqrt{104}}5=\frac{2\sqrt{26}}5\approx2.0396 .$$
<p>Na \(G_{2,3}^T\) is \(r_{22}=2\sqrt{26}/5\) en \(r_{32}=0\).</p>
<h4>3. Controle met de kolomnorm</h4>
<p>Kolom 2 van \(A\) heeft norm \(\sqrt{1+4+4}=3\), en \(\big(\tfrac{11}5\big)^2+\big(\tfrac{2\sqrt{26}}5\big)^2=\tfrac{121+104}{25}=9\). ✓</p>
<p><b>Besluit.</b> Elke rotatie bewaart de lengte van elke kolom; dat is een handige controle bij handwerk.</p>`));

    add(root, tex`<div class="prose"><h2>Kenmerken</h2>
<ul><li>Algoritme 3 levert meteen een <b>volledige</b> QR-factorisatie: \(Q\) is een product van vierkante unitaire matrices.</li>
<li>Kost: enkel \(R\) (zonder regels 9–11) vraagt \(\sim3mn^2-n^3\) bewerkingen; met \(Q\) erbij
$$\sim6m^2n-n^3. \tag{2.35}$$
Handig om dat na te rekenen: \(\sum_{k=1}^nk\sim\tfrac12n^2\) en \(\sum_{k=1}^nk^2\sim\tfrac13n^3\).</li>
<li><b>Stabiel</b>: de berekende \(Q\) en \(R\) horen bij een perturbatie van \(A\) van de orde van de machineprecisie, en \(Q^*Q\approx I\) op machineprecisie. De sleutel: elke stap is unitair, met \(\kappa(G_{i,j})=1\).</li>
<li>Werkt ook als \(A\) niet van volle rang is of zeer kleine singuliere waarden heeft (numeriek lage rang).</li>
<li>Givens is ideaal als er maar weinig nullen te maken zijn, bijvoorbeeld bij een Hessenberg-matrix in het QR-algoritme van <a href="#h9-hessenberg">hoofdstuk 9</a>: daar is één rotatie per kolom genoeg.</li></ul></div>`);
    ui.quiz(root, { q: 'Waarom werkt Algoritme 3 per kolom van onder naar boven?',
      opts: ['Omdat de rotaties anders niet unitair zijn', 'Zodat een rotatie op rijen i−1 en i in de eerdere kolommen enkel nullen combineert, en gemaakte nullen blijven staan', 'Omdat het onderste element altijd het grootste is'], correct: 1,
      why: 'In kolommen 1, …, j−1 zijn rijen i−1 en i (met i−1 ≥ j) al nul. Een lineaire combinatie van nullen blijft nul, dus het werk van eerdere stappen wordt niet vernield.' });
  },
  kern: [
    tex`\(A=QR\) lees je als \(Q^*A=R\): vermenigvuldig links met unitaire matrices die nullen maken onder de diagonaal.`,
    tex`Givens-rotatie \(G_{i,j}\): identiteit behalve \(c,-\bar s,s,\bar c\) op rijen/kolommen \(i,j\), met \(|c|^2+|s|^2=1\) (2.29). Met \(c=x_i/h\), \(s=x_j/h\), \(h=\sqrt{|x_i|^2+|x_j|^2}\) maakt \(G_{i,j}^*\) component \(j\) nul en zet \(h\) op plaats \(i\) (2.30)–(2.31).`,
    tex`Links vermenigvuldigen verandert twee rijen; rechts vermenigvuldigen twee kolommen. Volgorde: kolom per kolom, van onder naar boven, zodat nullen blijven staan.`,
    tex`Kost \(\sim3mn^2-n^3\) voor \(R\), \(\sim6m^2n-n^3\) met \(Q\) (2.35). Achterwaarts stabiel, omdat elke stap unitair is.`,
    tex`Volledige QR, ook voor rangdeficiënte \(A\); bijzonder efficiënt als er maar enkele nullen nodig zijn (Hessenberg).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Geef de Givens-rotatie die \(x=[1\ \ {-1}]^T\) op de positieve \(x_1\)-as draait, en controleer.</p>`,
      a: tex`<p>\(h=\sqrt2\), \(c=\tfrac1{\sqrt2}\), \(s=-\tfrac1{\sqrt2}\). \(G^T=\begin{bmatrix}c&s\\-s&c\end{bmatrix}=\tfrac1{\sqrt2}\begin{bmatrix}1&-1\\1&1\end{bmatrix}\), en \(G^Tx=\tfrac1{\sqrt2}[2\ 0]^T=[\sqrt2\ 0]^T\). ✓</p>` },
    { t: 'reken', q: tex`<p>Bereken de QR-factorisatie van \(A=\begin{bmatrix}0&2\\1&1\end{bmatrix}\) met één Givens-rotatie.</p>`,
      a: tex`<p>Kolom 1 is \([0\ 1]^T\): \(c=0\), \(s=1\) (Voorbeeld 2.6). \(G^T=\begin{bmatrix}0&1\\-1&0\end{bmatrix}\), \(G^TA=\begin{bmatrix}1&1\\0&-2\end{bmatrix}=R\), \(Q=G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}\).</p>
<p>Controle: \(QR=\begin{bmatrix}0&2\\1&1\end{bmatrix}\). (Een negatieve \(r_{22}\) mag; wil je \(r_{22}\gt0\), vermenigvuldig dan de tweede kolom van \(Q\) en de tweede rij van \(R\) met \(-1\).)</p>` },
    { t: 'begrip', q: tex`<p>Hoeveel Givens-rotaties heb je nodig voor een \(m\times n\)-matrix (\(m\gt n\))? En voor een \(n\times n\) bovenste Hessenberg-matrix?</p>`,
      a: tex`<p>Kolom \(j\) heeft \(m-j\) elementen onder de diagonaal, dus \(\sum_{j=1}^n(m-j)=mn-\tfrac{n(n+1)}2\) rotaties. Bij een Hessenberg-matrix is er per kolom maar één subdiagonaalelement: \(n-1\) rotaties, en elk kost \(O(n)\), samen \(O(n^2)\).</p>` },
    { t: 'examen', q: tex`<p>Leid af dat Algoritme 3 zonder het opbouwen van \(Q\) ongeveer \(3mn^2-n^3\) bewerkingen kost.</p>`,
      a: tex`<p>Eén rotatie op twee rijen van lengte \(n-j\) (regel 7) kost per kolom \(k\) vier vermenigvuldigingen en twee optellingen: \(6(n-j)\). In kolom \(j\) zijn er \(m-j\) rotaties. Totaal</p>
$$\begin{aligned}&\sum_{j=1}^n6(m-j)(n-j)\\&\approx6\Big(mn^2-(m+n)\tfrac{n^2}2+\tfrac{n^3}3\Big)\\&=3mn^2-n^3 .\end{aligned}$$` },
  ],
});
