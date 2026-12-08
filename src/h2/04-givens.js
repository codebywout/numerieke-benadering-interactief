/* =====================================================================
   Hoofdstuk 2 · stap 4: QR met Givens-rotaties (§2.3.3)
   ===================================================================== */
lessons.push({
  id: 'h2-givens', title: 'QR met Givens-rotaties',
  lead: 'Kan je de QR-factorisatie stabiel berekenen? Ja, door \\(A\\) links te vermenigvuldigen met kleine rotaties. Elke rotatie maakt één element onder de diagonaal nul. Omdat rotaties unitair zijn, worden fouten niet uitvergroot.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Gram-Schmidt bouwt \(Q\) kolom per kolom op en verliest daarbij soms orthogonaliteit. Givens werkt omgekeerd. Je laat \(A\) staan en draait haar rijen tot er onder de diagonaal enkel nullen staan. Wat overblijft, is \(R\). Het product van alle draaiingen is \(Q\).</p>
<p>Eén draaiing werkt op twee rijen tegelijk. Je kiest de hoek zo dat het onderste van twee getallen nul wordt. Een draaiing verandert geen lengtes en vergroot dus geen fouten. Daarom is de methode stabiel.</p>

<h2>Eén rotatie in het vlak</h2>
<p>Je kan de volledige QR-factorisatie (2.21) schrijven als \(Q^*A=R\). Dat suggereert een methode. Zoek een unitaire transformatie die in \(A\) nullen maakt onder de diagonaal. Je bouwt die transformatie op als een product van eenvoudige unitaire transformaties.</p>
<p>Vertrek van een vector \(x=[x_1\ x_2]^T\in\mathbb{R}^2\) met \(x_2\ne0\). Zoek een orthogonale matrix \(G\in\mathbb{R}^{2\times2}\) zodat \(G^T\) de tweede component van \(x\) nul maakt. Je schrijft \(G^T\) en niet \(G\), om aan te sluiten bij de gebruikelijke notatie in de literatuur. Een orthogonale transformatie bewaart de Euclidische norm, dus</p>
$$G^Tx=\begin{bmatrix}\pm\sqrt{x_1^2+x_2^2}\\0\end{bmatrix}. \tag{2.25}$$
<p>De matrix</p>
$$G=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\qquad c=\frac{x_1}{\sqrt{x_1^2+x_2^2}},\quad s=\frac{x_2}{\sqrt{x_1^2+x_2^2}} \tag{2.26}$$
<p>is orthogonaal en voldoet aan (2.25) met het plusteken. Ga het na. Omdat \(c^2+s^2=1\) is \(G^TG=I\). En \(G^Tx=(cx_1+sx_2,\,-sx_1+cx_2)\). De eerste component is \((x_1^2+x_2^2)/\sqrt{x_1^2+x_2^2}=\sqrt{x_1^2+x_2^2}\). De tweede is \((-x_2x_1+x_1x_2)/\sqrt{x_1^2+x_2^2}=0\).</p>
<p>Meetkundig is \(G\) een rotatie in het vlak. De getallen \(c\) en \(s\) zijn de cosinus en sinus van de draaihoek. Die hoek is de hoek tussen de positieve \(x_1\)-as en de vector \(x\). De afbeelding \(G^T=G^{-1}\) draait \(x\) in wijzerzin tot hij op de positieve \(x_1\)-as ligt.</p></div>`);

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


    add(root, tex`<div class="prose"><h2>Voorbeeld 2.6, een rotatie over 90°</h2>
<p>Met \(x=[0\ 1]^T\) wordt (2.26)</p>
$$G=\begin{bmatrix}0&-1\\1&0\end{bmatrix}. \tag{2.27}$$
<p>Deze orthogonale matrix heeft eigenwaarden \(\pm i=e^{\pm\frac\pi2i}\). De matrix \(G\) draait een vector over 90° tegen wijzerzin, \(G^T\) draait over 90° in wijzerzin. Er geldt \(G^Tx=[1\ 0]^T\).</p>
<p>Met één rotatie maak je ook al een QR-factorisatie van een \(2\times2\)-matrix. Neem \(A=\begin{bmatrix}3&1\\4&2\end{bmatrix}\). De eerste kolom heeft lengte 5, dus \(c=\tfrac35\) en \(s=\tfrac45\). Dan is \(G^T\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix}\) en \(G^T\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}11/5\\2/5\end{bmatrix}\). Dus \(R=\begin{bmatrix}5&11/5\\0&2/5\end{bmatrix}\) en \(Q=G=\tfrac15\begin{bmatrix}3&-4\\4&3\end{bmatrix}\).</p>

<h2>Givens-rotaties in \(\mathbb{C}^m\)</h2>
<p>Je kan dit algebraïsch veralgemenen naar \(\mathbb{C}^m\) met \(m\ge2\). Een \(m\)-dimensionale <b>Givens-rotatie</b> is een unitaire matrix \(G_{i,j}\in\mathbb{C}^{m\times m}\). Ze is gelijk aan de eenheidsmatrix, behalve op de kruisingen van de rijen en kolommen \(i\) en \(j\). Daar is</p>
$$(G_{i,j})_{ii}=c,\qquad(G_{i,j})_{ij}=-\overline{s},\qquad(G_{i,j})_{ji}=s,\qquad(G_{i,j})_{jj}=\overline{c}, \tag{2.28}$$
<p>met</p>
$$|c|^2+|s|^2=1. \tag{2.29}$$
<p>Neem een vector</p>
$$x=[x_1\ \ldots\ x_{i-1}\ x_i\ x_{i+1}\ \ldots\ x_{j-1}\ x_j\ x_{j+1}\ \ldots\ x_m]^T\in\mathbb{C}^m.$$
<p>Je kan \(G_{i,j}\) zo bouwen dat de \(j\)-de component van \(G_{i,j}^*x\) nul is. Kies daarvoor</p>
$$c=\frac{x_i}{\sqrt{|x_i|^2+|x_j|^2}}\qquad\text{en}\qquad s=\frac{x_j}{\sqrt{|x_i|^2+|x_j|^2}}. \tag{2.30}$$
<p>Dat geeft</p>
$$\begin{aligned}G_{i,j}^*x=\bigl[&x_1\ \ldots\ x_{i-1}\ \sqrt{|x_i|^2+|x_j|^2}\ x_{i+1}\ \ldots\\&x_{j-1}\ 0\ x_{j+1}\ \ldots\ x_m\bigr]^T.\end{aligned} \tag{2.31}$$
<p>Vermenigvuldig je een vector \(y\) vooraan met \(G_{i,j}^*\), dan blijven alle componenten behalve \(i\) en \(j\) ongewijzigd. Voor die twee is</p>
$$(G_{i,j}^*y)_i=\overline{c}\,y_i+\overline{s}\,y_j\qquad\text{en}\qquad(G_{i,j}^*y)_j=-s\,y_i+c\,y_j.$$
<p>Bij een matrix \(A\) werkt dat per rij en per kolom.</p>
<ul><li>Vooraan vermenigvuldigen met \(G_{i,j}^*\) laat alle rijen behalve \(i\) en \(j\) ongewijzigd. Rij \(i\) van \(G_{i,j}^*A\) is \(\overline{c}\) keer rij \(i\) van \(A\) plus \(\overline{s}\) keer rij \(j\) van \(A\). Rij \(j\) van \(G_{i,j}^*A\) is \(-s\) keer rij \(i\) van \(A\) plus \(c\) keer rij \(j\) van \(A\).</li>
<li>Achteraan vermenigvuldigen met \(G_{i,j}\) laat alle kolommen behalve \(i\) en \(j\) ongewijzigd. Kolom \(i\) van \(AG_{i,j}\) is \(c\) keer kolom \(i\) van \(A\) plus \(s\) keer kolom \(j\) van \(A\). Kolom \(j\) van \(AG_{i,j}\) is \(-\overline{s}\) keer kolom \(i\) van \(A\) plus \(\overline{c}\) keer kolom \(j\) van \(A\).</li></ul>
<p>Met Givens-rotaties maak je dus op een gekozen plaats in een matrix een nul. Stel dat je het element op plaats \((j,k)\) nul wil maken. Kies een element in dezelfde kolom, bijvoorbeeld op plaats \((i,k)\), en bouw \(G_{i,j}\) met</p>
$$c=\frac{a_{ik}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}},\qquad s=\frac{a_{jk}}{\sqrt{|a_{ik}|^2+|a_{jk}|^2}}. \tag{2.32}$$
<p>Dan heeft \(G_{i,j}^*A\) een nul op plaats \((j,k)\).</p>

<h2>Van \(A\) naar \(R\)</h2>
<p>Door \(A\in\mathbb{C}^{m\times n}\) vooraan te vermenigvuldigen met Givens-rotaties, maak je er een bovendriehoeksmatrix \(R\) van. Voor een \(4\times3\)-matrix gaat dat zo. Een \(\times\) is een element dat niet nul hoeft te zijn.</p>
$$\begin{aligned}A=\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\\times&\times&\times\end{bmatrix}&\xrightarrow{G_{3,4}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\\times&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{2,3}^{(1)*}}\begin{bmatrix}\times&\times&\times\\\times&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\xrightarrow{G_{1,2}^{(1)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&\times&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&\times&\times\\0&0&\times\end{bmatrix}\xrightarrow{G_{2,3}^{(2)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&\times\end{bmatrix}\\[4pt]&\xrightarrow{G_{3,4}^{(3)*}}\begin{bmatrix}\times&\times&\times\\0&\times&\times\\0&0&\times\\0&0&0\end{bmatrix}=:R\end{aligned}$$
<p>Je werkt kolom per kolom, telkens van onder naar boven. Zo blijven de nullen van vorige stappen staan. Een rotatie op twee rijen combineert in de vorige kolommen enkel nullen, en een combinatie van nullen blijft nul. Er geldt dus</p>
$$G_{3,4}^{(3)*}G_{2,3}^{(2)*}G_{3,4}^{(2)*}G_{1,2}^{(1)*}G_{2,3}^{(1)*}G_{3,4}^{(1)*}A=R.$$
<p>Omdat alle matrices \(G_{i,j}\) unitair zijn, volgt</p>
$$A=\bigl(G_{3,4}^{(1)}G_{2,3}^{(1)}G_{1,2}^{(1)}G_{3,4}^{(2)}G_{2,3}^{(2)}G_{3,4}^{(3)}\bigr)R:=QR.$$
<p>In pseudocode wordt dat Algoritme 3. Twee opmerkingen. Regels 6 tot 8 en regels 9 tot 11 kan je schrijven en implementeren als bewerkingen op rijen, respectievelijk kolommen. En Algoritme 3 berekent \(Q\) expliciet. Je kan \(Q\) ook in gefactoriseerde vorm bewaren, door enkel de opeenvolgende waarden van \(c\) en \(s\) op te slaan.</p></div>`);
    const alg = ui.algo('Algoritme 3 · QR met Givens-rotaties', ['Q = I,  R = A', 'for j = 1 to n do', '    for i = m downto j + 1 do', '        h = √(|rᵢ₋₁,ⱼ|² + |rᵢⱼ|²);  c = rᵢ₋₁,ⱼ / h,  s = rᵢⱼ / h', '        rᵢⱼ = 0,  rᵢ₋₁,ⱼ = h', '        for k = j + 1 to n do', '            [rᵢ₋₁,ₖ; rᵢₖ] = [c̄  s̄; −s  c] · [rᵢ₋₁,ₖ; rᵢₖ]', '        end for', '        for k = 1 to m do', '            [qₖ,ᵢ₋₁  qₖᵢ] = [qₖ,ᵢ₋₁  qₖᵢ] · [c  −s̄; s  c̄]', '        end for', '    end for', 'end for']);
    root.appendChild(alg);

    add(root, tex`<div class="prose"><h2>Voorbeeld 2.7</h2>
<p>Bekijk de reële matrix</p>
$$A=\begin{bmatrix}1&-2&3\\1&-3&5\\2&3&1\\-3&4&2\end{bmatrix}. \tag{2.33}$$
<p>Alle bewerkingen gebeuren nu met reële getallen, en de unitaire transformaties worden orthogonale transformaties. Je maakt de nullen één voor één. Na de zes rotaties vind je (2.34) van de cursus,</p>
$$R=\begin{bmatrix}3.8730&-2.8402&1.0328\\0&5.4711&-1.2916\\0&0&6.0220\\0&0&0\end{bmatrix}.$$
<p>De tussenstappen zie je in de demo hieronder.</p></div>`);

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


    add(root, tex`<div class="prose"><h2>Kenmerken</h2>
<ul><li>Algoritme 3 berekent vanzelf een volledige QR-factorisatie. De matrix \(Q\) wordt opgebouwd als product van vierkante unitaire matrices.</li>
<li>Zonder regels 9 tot 11, als je enkel \(R\) wil, vraagt Algoritme 3 \(\sim(3mn^2-n^3)\) elementaire bewerkingen. Met regels 9 tot 11 zijn het er
$$\sim(6m^2n-n^3). \tag{2.35}$$
Daarbij tellen we enkel de termen met de hoogste totale graad in \(m\) en \(n\). We veronderstellen ook dat een vierkantswortel een aantal bewerkingen kost dat begrensd is door een constante. Om dit na te rekenen zijn deze reeksen nuttig.
$$\begin{aligned}1+2+\cdots+n&=\frac{n(n+1)}2\sim\tfrac12n^2,\\1^2+2^2+\cdots+n^2&=\frac{n(n+1)(2n+1)}6\sim\tfrac13n^3\end{aligned}$$</li>
<li>Net als bij een achterwaarts stabiel algoritme horen de berekende \(Q\) en \(R\) bij een factorisatie van een matrix die maar een relatieve fout van de orde van de machineprecisie van \(A\) verschilt. Bovendien is \(Q^*Q\approx I\), met een fout van de orde van de machineprecisie. De sleutel tot die stabiliteit is dat het algoritme enkel uit unitaire transformaties bestaat, met \(\kappa(G_{i,j})=1\).</li>
<li>Algoritme 3 werkt ook als \(A\) niet van volle rang is, of als \(A\) zeer kleine singuliere waarden heeft. In dat laatste geval zeg je dat \(A\) numeriek van lage rang is.</li></ul>
<p>Waar komt \(3mn^2-n^3\) vandaan? In kolom \(j\) zijn er \(m-j\) rotaties. Elke rotatie past een \(2\times2\)-matrix toe op twee rijen van lengte ongeveer \(n-j\). Dat kost ongeveer \(6(n-j)\) bewerkingen. Samen is dat \(\sum_j6(m-j)(n-j)\). Werk het product uit en gebruik de twee reeksen. Je krijgt \(6mn\cdot n-6(m+n)\tfrac{n^2}2+6\tfrac{n^3}3=3mn^2-n^3\).</p></div>`);
    ui.quiz(root, { q: 'Waarom werkt Algoritme 3 per kolom van onder naar boven?',
      opts: ['Omdat dat minder rotaties vraagt.', 'Zodat een nieuwe rotatie in de vorige kolommen enkel nullen combineert, en eerder gemaakte nullen dus blijven staan.', 'Omdat \\(c\\) en \\(s\\) anders niet gedefinieerd zijn.'], correct: 1,
      why: 'Een rotatie op rijen \\(i-1\\) en \\(i\\) mengt die twee rijen. In de kolommen links van de huidige staan op beide rijen al nullen. Een combinatie van nullen blijft nul.' });
  },
});
