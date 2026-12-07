/* =====================================================================
   Hoofdstuk 5 · stap 3: Eigenschappen van B-splines (§5.3.3)
   ===================================================================== */
lessons.push({
  id: 'h5-bspline-eig', title: 'Eigenschappen van B-splines',
  lead: 'B-splines zijn lokaal, positief, tellen op tot 1 en voldoen aan een eenvoudige recursie. Die eigenschappen maken ze tot de standaardbasis voor splines.',
  build(root) {
    add(root, tex`<div class="prose"><p>Met de differentietabel kan je B-splines evalueren, maar de eigenschappen hieronder geven een veel handiger weg. Steeds is \(k\ge1\) tenzij anders vermeld.</p></div>`);
    add(root, B('stelling', ' 5.1: orde 1 (graad 0)', tex`$$M_{i,1}(x)=\begin{cases}\dfrac1{t_{i+1}-t_i},&t_i\le x\lt t_{i+1},\\0,&\text{elders},\end{cases} \tag{5.23}$$
$$N_{i,1}(x)=\begin{cases}1,&t_i\le x\lt t_{i+1},\\0,&\text{elders}.\end{cases} \tag{5.24}$$`));
    add(root, P(tex`<p>Per definitie is \(M_{i,1}(x)=\dfrac{(t_{i+1}-x)_+^0-(t_i-x)_+^0}{t_{i+1}-t_i}\), met \((t-x)_+^0=1\) als \(t\gt x\) en \(0\) als \(t\le x\). Voor \(x\lt t_i\) zijn beide termen 1 (verschil 0), voor \(x\ge t_{i+1}\) beide 0, en voor \(t_i\le x\lt t_{i+1}\) is het verschil \(1-0\). Vermenigvuldig met \(t_{i+1}-t_i\) voor \(N_{i,1}\).</p>`));
    add(root, B('stelling', ' 5.2: lokale drager', tex`$$M_{i,k+1}(x)=0\quad\text{als }x\le t_i\text{ of }x\ge t_{i+k+1}. \tag{5.25}$$`));
    add(root, P(tex`<p>\(M_{i,k+1}(x)=\sum_{s=i}^{i+k+1}\lambda_s(t_s-x)_+^k\). Als \(x\ge t_{i+k+1}\), zijn alle \((t_s-x)_+^k\) nul. Als \(x\le t_i\), is \(t_s-x\ge0\) voor elke \(s\) en mag je het "+" weglaten: \(M_{i,k+1}(x)=\) \(\Delta_t^{k+1}(t_i..t_{i+k+1})(t-x)^k\), een differentie van orde \(k+1\) van een veelterm van graad \(k\) in \(t\), dus nul.</p>`));
    add(root, B('stelling', ' 5.3: recursie (Cox–de Boor)', tex`$$\begin{aligned}M_{i,k+1}(x)={}&\frac{x-t_i}{t_{i+k+1}-t_i}M_{i,k}(x)\\&+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}M_{i+1,k}(x),\end{aligned} \tag{5.26}$$
$$\begin{aligned}N_{i,k+1}(x)={}&\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)\\&+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x).\end{aligned} \tag{5.27}$$`));
    add(root, P(tex`<p>Schrijf \((t-x)_+^k=(t-x)_+^{k-1}\cdot(t-x)\) en pas Leibniz (5.18) toe met \(h(t)=t-x\). Omdat \(h\) lineair is in \(t\), zijn alle differenties van \(h\) van orde \(\ge2\) nul. Enkel de termen met \(r=i+k+1\) (\(h[t_{i+k+1}]=t_{i+k+1}-x\)) en \(r=i+k\) (\(h[t_{i+k},t_{i+k+1}]=1\)) blijven:</p>
$$\begin{aligned}M_{i,k+1}(x)&=\Delta_t^{k+1}(t_i..t_{i+k+1})(t-x)_+^{k-1}\cdot(t_{i+k+1}-x)\\&\quad+\Delta_t^{k}(t_i..t_{i+k})(t-x)_+^{k-1}\cdot1 .\end{aligned}$$
<p>De tweede term is \(M_{i,k}(x)\). In de eerste schrijf je de differentie van orde \(k+1\) met (5.11) als \(\dfrac{M_{i+1,k}(x)-M_{i,k}(x)}{t_{i+k+1}-t_i}\). Dus</p>
$$M_{i,k+1}=\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}\bigl(M_{i+1,k}-M_{i,k}\bigr)+M_{i,k},$$
<p>en omdat \(1-\frac{t_{i+k+1}-x}{t_{i+k+1}-t_i}=\frac{x-t_i}{t_{i+k+1}-t_i}\) is dat (5.26). Vul \(M_{i,k}=N_{i,k}/(t_{i+k}-t_i)\) in en vermenigvuldig met \(t_{i+k+1}-t_i\) voor (5.27).</p>`));
    add(root, B('intuitie', ': een gewogen gemiddelde van twee lagere B-splines', tex`<p>(5.27) mengt twee B-splines van één graad lager met gewichten die lineair zijn in \(x\): het eerste gewicht stijgt van 0 naar 1 over de drager van \(N_{i,k}\), het tweede daalt van 1 naar 0 over die van \(N_{i+1,k}\). Bij elke stap wordt de drager één interval breder en de functie één orde gladder. Start met de trapfuncties \(N_{i,1}\) en je bouwt alles op zonder ooit een differentietabel te maken.</p>`));
    add(root, B('voorbeeld', ': de recursie met de hand', tex`<p><b>Gegeven.</b> Knooppunten \(t_i=i\), \(i=0,1,2,3\).</p>
<h4>1. Lineair: N₁,₂(1.5)</h4>
$$N_{1,2}(x)=\frac{x-1}{2-1}N_{1,1}(x)+\frac{3-x}{3-2}N_{2,1}(x).$$
<p>In \(x=1.5\in[1,2)\) is \(N_{1,1}=1\) en \(N_{2,1}=0\), dus \(N_{1,2}(1.5)=0.5\). Op \([1,2]\) is \(N_{1,2}=x-1\): het stijgende stuk van een hoedje. Net zo is \(N_{0,2}(1.5)=\tfrac{2-1.5}{1}=0.5\).</p>
<h4>2. Kwadratisch: N₀,₃(1.5)</h4>
$$\begin{aligned}N_{0,3}(1.5)&=\frac{1.5-0}{2-0}N_{0,2}(1.5)+\frac{3-1.5}{3-1}N_{1,2}(1.5)\\&=0.75\cdot0.5+0.75\cdot0.5=0.75 .\end{aligned}$$
<p><b>Besluit.</b> In het midden van haar drager \([0,3]\) bereikt de uniforme kwadratische B-spline haar maximum \(\tfrac34\).</p>`));
    add(root, B('stelling', ' 5.4: positiviteit', tex`$$M_{i,k+1}(x)\gt0\quad\text{voor }t_i\lt x\lt t_{i+k+1}. \tag{5.28}$$`));
    add(root, P(tex`<p>Inductie op \(k\) met (5.26), geschreven als \(A\cdot B+C\cdot D\). Voor \(k=1\): \(A=\frac{x-t_i}{t_{i+2}-t_i}\gt0\) op \((t_i,\infty)\), \(B=M_{i,1}\gt0\) op \([t_i,t_{i+1})\), \(C\gt0\) op \((-\infty,t_{i+2})\), \(D=M_{i+1,1}\gt0\) op \([t_{i+1},t_{i+2})\). Op \((t_i,t_{i+2})\) is dus telkens een van beide producten positief en het andere nul of positief. Voor de inductiestap: \(B=M_{i,k}\gt0\) op \((t_i,t_{i+k})\) en \(D=M_{i+1,k}\gt0\) op \((t_{i+1},t_{i+k+1})\) (inductiehypothese), en die twee intervallen overdekken samen \((t_i,t_{i+k+1})\).</p>`));
    add(root, B('stelling', ' 5.5: gladde aansluiting op de rand', tex`$$M_{i,k+1}^{(j)}(t_i)=M_{i,k+1}^{(j)}(t_{i+k+1})=0, \tag{5.29}$$
<p>voor \(j=0,\dots,k-1\).</p>`));
    add(root, P(tex`<p>\(M_{i,k+1}\) is een spline, dus \(C^{k-1}\), en buiten \((t_i,t_{i+k+1})\) identiek nul (5.25). Door continuïteit zijn de afgeleiden tot orde \(k-1\) in de eindpunten van de drager dus nul.</p>`));
    add(root, B('stelling', ' 5.6: partitie van de eenheid', tex`$$\sum_{i=-k}^{n-1}N_{i,k+1}(x)=1\qquad\text{voor }x\in[t_0,t_n]. \tag{5.30}$$`));
    add(root, P(tex`<p>Neem \(x\in[t_j,t_{j+1})\). Door (5.25) zijn enkel \(N_{j-k,k+1},\dots,N_{j,k+1}\) niet nul. Vul (5.27) in en groepeer per \(N_{i,k}\):</p>
$$\begin{aligned}\sum_{i=j-k}^jN_{i,k+1}&=\frac{x-t_{j-k}}{t_j-t_{j-k}}N_{j-k,k}\\&\quad+\sum_{i=j-k+1}^j\Bigl(\frac{x-t_i}{t_{i+k}-t_i}+\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}\\&\quad+\frac{t_{j+k+1}-x}{t_{j+k+1}-t_{j+1}}N_{j+1,k}.\end{aligned}$$
<p>De haakjes zijn telkens 1. \(N_{j-k,k}\) (drager \([t_{j-k},t_j]\)) en \(N_{j+1,k}\) (drager \([t_{j+1},\dots]\)) zijn nul op \([t_j,t_{j+1})\). Dus \(\sum_{i=j-k}^jN_{i,k+1}=\sum_{i=j-k+1}^jN_{i,k}\). Herhaal tot \(\sum N_{i,1}=N_{j,1}(x)=1\). Voor \(x=t_n\) volgt het uit de continuïteit.</p>`));
    add(root, B('stelling', ' 5.7: afgeleide', tex`$$N_{i,k+1}'(x)=k\Bigl(\frac{N_{i,k}(x)}{t_{i+k}-t_i}-\frac{N_{i+1,k}(x)}{t_{i+k+1}-t_{i+1}}\Bigr). \tag{5.31}$$
<p>(Voor \(k=1\) in een knooppunt: de rechterafgeleide.)</p>`));
    add(root, P(tex`<p>Met \(\frac{\mathrm d}{\mathrm dx}(t-x)_+^k=-k(t-x)_+^{k-1}\) en omdat de differentie in \(t\) en de afgeleide naar \(x\) van plaats mogen wisselen:</p>
$$\begin{aligned}N_{i,k+1}'(x)&=-k\,(t_{i+k+1}-t_i)\\&\qquad\cdot\Delta_t^{k+1}(t_i..t_{i+k+1})(t-x)_+^{k-1}\\&=-k\bigl(\Delta_t^k(t_{i+1}..t_{i+k+1})\\&\qquad-\Delta_t^k(t_i..t_{i+k})\bigr)(t-x)_+^{k-1}\\&=-k\bigl(M_{i+1,k}(x)-M_{i,k}(x)\bigr),\end{aligned}$$
<p>en met \(M_{i,k}=N_{i,k}/(t_{i+k}-t_i)\) is dat (5.31).</p>`));
    add(root, B('voorbeeld', ': partitie van de eenheid en afgeleide, lineair', tex`<p><b>Gegeven.</b> Knooppunten \(t_i=i\), graad 1, \(x\in[1,2)\).</p>
<h4>1. Som</h4>
<p>Enkel \(N_{0,2}=2-x\) (dalend) en \(N_{1,2}=x-1\) (stijgend) zijn niet nul, en hun som is \(1\). ✓</p>
<h4>2. Afgeleide met (5.31)</h4>
<p>\(N_{1,2}'=1\cdot\bigl(\tfrac{N_{1,1}}{1}-\tfrac{N_{2,1}}{1}\bigr)=1-0=1\) op \([1,2)\) en \(0-1=-1\) op \([2,3)\). ✓</p>`));
    add(root, B('voorbeeld', ' 5.1: een niet-uniforme rij', tex`<p><b>Gegeven.</b> Knooppunten \(0,\ 0.1,\ 0.3,\ 0.5,\ 0.8,\ 1\), dus \(n=5\).</p>
<h4>1. Kwadratisch (k = 2)</h4>
<p>Dimensie \(n+k=7\). Vul aan met \(-0.2,-0.1\) en \(1.1,1.2\): \(n+2k+1=10\) knooppunten, die de 7 B-splines \(N_{-2,3},\dots,N_{4,3}\) bepalen.</p>
<h4>2. Kubisch (k = 3)</h4>
<p>Dimensie 8. Vul aan met \(-0.3,-0.2,-0.1\) en \(1.1,1.2,1.3\): 12 knooppunten, 8 B-splines \(N_{-3,4},\dots,N_{4,4}\).</p>
<h4>3. Wat je op de grafiek ziet</h4>
<p>Elke B-spline is niet nul op \(k+1\) intervallen en wordt bepaald door \(k+2\) knooppunten. In een punt dat geen knooppunt is, zijn er precies \(k+1\) niet nul; in een knooppunt maar \(k\). Enkel het stuk binnen \([0,1]\) telt.</p>`));

    add(root, tex`<div class="prose"><h2>Demo, een B-splinebasis bekijken</h2>
<p><b>De vraag.</b> In een punt \(x\) zijn hoogstens \(k+1\) B-splines van graad \(k\) niet nul. Zoek een \(x\) in \([0,1]\) waar er maar \(k\) niet nul zijn.</p>
<p><b>Wat je ziet.</b> Alle genormaliseerde B-splines van graad \(k\) voor de knooppunten van Voorbeeld 5.1, met \(k\) extra knooppunten aan elke kant op afstand 0.1, zoals in Figuren 5.3 tot 5.5. De zwarte streepjes zijn hun som, de zwarte stippen de knooppunten. De tabel toont welke B-splines in \(x\) niet nul zijn, en hun som.</p>
<p><b>Probeer dit.</b> Schuif \(x\) langzaam en tel de kolommen van de tabel. Lukt het niet, druk dan op "toon het antwoord".</p></div>`);
    {
      const { c, out } = DEMO.fig(root);
      const t = [0, 0.1, 0.3, 0.5, 0.8, 1];
      let k = 2, x = 0.42;
      const cols = ['var(--accent)', 'var(--warm)', 'var(--hot)', 'var(--ok)', 'var(--ink)', 'var(--muted)'];
      const draw = () => {
        const T = extend(t, k, 0.1), m = T.length - k - 1, xs = linspace(T[0], T[T.length - 1], 401);
        const ser = [];
        for (let j = 0; j < m; j++) ser.push({ pts: xs.map(z => [z, Nrec(T, j, k + 1, z)]), color: cols[j % cols.length], width: 1.8 });
        ser.push({ pts: xs.filter(z => z >= 0 && z <= 1).map(z => [z, Nall(T, k, z).reduce((s, v) => s + v, 0)]), color: 'var(--ink)', dash: '5 3', width: 1.5, label: 'som op [0, 1]' });
        ser.push({ pts: [[x, 0], [x, 1.05]], color: 'var(--muted)', dash: '2 4', width: 1 });
        ser.push({ pts: t.map(z => [z, 0]), color: 'var(--ink)', marker: true, r: 3, noLine: true, label: 'knooppunten' });
        const vals = Nall(T, k, x), nz = vals.map((v, j) => [j - k, v]).filter(q => q[1] > 1e-12), ok = nz.length === k;
        out.innerHTML = ui.plot({ x: [T[0], T[T.length - 1]], y: [0, 1.08], xlabel: 'x', height: 230, aria: 'B-splinebasis', series: ser })
          + `<div class="scroll-x"><table class="data" aria-label="B-splines die niet nul zijn in x"><tr><th>i</th>${nz.map(q => `<td>${q[0]}</td>`).join('')}<th>som</th></tr><tr><th>N<sub>i,${k + 1}</sub>(${nl(x, 2)})</th>${nz.map(q => `<td>${nl(q[1], 4)}</td>`).join('')}<td><b>${nl(vals.reduce((s, v) => s + v, 0), 4)}</b></td></tr></table></div>`
          + DEMO.note(ok
            ? `Gevonden. x = ${nl(x, 2)} is een knooppunt. Daar zijn maar ${k} B-splines niet nul, want de volgende begint er net met de waarde 0. De som is nog altijd 1.`
            : `In x = ${nl(x, 2)} zijn ${nz.length} B-splines niet nul, samen ${nl(vals.reduce((s, v) => s + v, 0), 4)}. De basis heeft dimensie n + k = ${m}.`, ok);
      };
      ui.slider(c, { label: 'graad k', min: 1, max: 4, step: 1, value: 2, fmt: v => String(v) }, v => { k = v; draw(); });
      const sl = ui.slider(c, { label: 'x', min: 0, max: 1, step: 0.01, value: 0.42, fmt: v => nl(v, 2) }, v => { x = v; draw(); });
      DEMO.answer(c, 'toon het antwoord', () => DEMO.setSlider(sl, 0.3));
      draw();
    }
    add(root, tex`<div class="prose"><p><b>Wat je leert.</b> In een knooppunt, bijvoorbeeld \(x=0.3\) of \(x=0.5\), zijn er maar \(k\) B-splines niet nul. Op elk ander punt zijn het er \(k+1\). Elke B-spline is niet nul op \(k+1\) intervallen en wordt bepaald door \(k+2\) knooppunten. Op \([0,1]\) is de som overal 1, de partitie van de eenheid. Buiten \([0,1]\) is dat niet zo, want daar ontbreken B-splines. Daarom zijn de \(k\) extra knooppunten aan elke kant nodig.</p></div>`);
    ui.quiz(root, { q: 'Op hoeveel deelintervallen is de kubische B-spline N₂,₄ niet nul?',
      opts: ['3', '4', '5'], correct: 1, why: 'De drager is [t₂, t₆]: k + 1 = 4 intervallen, bepaald door k + 2 = 5 knooppunten.' });
  },
  kern: [
    tex`\(N_{i,1}\) = indicator van \([t_i,t_{i+1})\). Drager van \(N_{i,k+1}\): \([t_i,t_{i+k+1}]\), en daarbinnen strikt positief.`,
    tex`Cox–de Boor: \(N_{i,k+1}=\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}\) \(+\,\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}\) (bewijs: Leibniz op \((t-x)_+^{k-1}(t-x)\)).`,
    tex`Partitie van de eenheid op \([t_0,t_n]\); in een punt zijn er hoogstens \(k+1\) niet nul.`,
    tex`Afgeleide: \(N_{i,k+1}'=k\bigl(N_{i,k}/(t_{i+k}-t_i)\) \(-\,N_{i+1,k}/(t_{i+k+1}-t_{i+1})\bigr)\).`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Bereken met de recursie \(N_{0,3}(x)\) op \([0,1)\) voor knooppunten \(t_i=i\).</p>`,
      a: tex`<p>Op \([0,1)\) is \(N_{0,2}=x\) en \(N_{1,2}=0\), dus \(N_{0,3}=\tfrac{x-0}{2-0}\cdot x=\tfrac{x^2}2\).</p>` },
    { t: 'reken', q: tex`<p>Controleer met (5.31) dat \(N_{0,3}'(1)\) van links en van rechts gelijk is (knooppunten \(t_i=i\)).</p>`,
      a: tex`<p>\(N_{0,3}'=2\bigl(\tfrac{N_{0,2}}2-\tfrac{N_{1,2}}2\bigr)\) \(=N_{0,2}-N_{1,2}\). Links van 1: \(N_{0,2}\to1\), \(N_{1,2}\to0\), dus 1. Rechts: \(N_{0,2}(1)=1\), \(N_{1,2}(1)=0\), dus 1. Continu, zoals een kwadratische spline moet zijn.</p>` },
    { t: 'begrip', q: tex`<p>Waarom is de partitie van de eenheid nuttig als je een spline \(\sum c_iN_{i,k+1}\) gebruikt om een kromme te ontwerpen?</p>`,
      a: tex`<p>Omdat de \(N_{i,k+1}\) positief zijn en optellen tot 1, is \(s(x)\) een gewogen gemiddelde van de coëfficiënten die in \(x\) meetellen: \(s\) ligt tussen hun minimum en maximum, en een coëfficiënt wijzigen verandert \(s\) enkel lokaal.</p>` },
    { t: 'examen', q: tex`<p>Bewijs de recursiebetrekking voor gewone B-splines en leid die voor genormaliseerde B-splines af.</p>`,
      a: tex`<p>Zie het bewijs van Stelling 5.3: Leibniz op \((t-x)_+^{k-1}\cdot(t-x)\) laat twee termen over, \(\Delta^{k+1}(t-x)_+^{k-1}\cdot(t_{i+k+1}-x)\) \(+M_{i,k}\); de eerste herschrijf je met de definitie van gedeelde differentie als \(\frac{M_{i+1,k}-M_{i,k}}{t_{i+k+1}-t_i}(t_{i+k+1}-x)\). Daarna \(N=(t_{i+k+1}-t_i)M\) invullen.</p>` },
  ],
});
