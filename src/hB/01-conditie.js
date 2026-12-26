/* =====================================================================
   Bijlage B · stap 1: Conditie (§B.1)
   ===================================================================== */
lessons.push({
  id: 'hB-conditie', title: 'Conditie van een probleem',
  lead: 'Hoe gevoelig is het antwoord voor een kleine fout in de gegevens? Dat meet je met het conditiegetal.',
  build(root) {
    /* dezelfde kleine fout op x, een kleine of een grote fout op f(x) */
    const gevoelig = () => {
      const paneel = (x0, titel, R, kl) => T(x0 + 115, 16, titel, 'var(--ink)') + lijn(x0 + 30, 65, x0 + 190, 84 - R, 'var(--line)', 1.6) + lijn(x0 + 30, 103, x0 + 190, 84 + R, 'var(--line)', 1.6)
        + `<circle cx="${x0 + 30}" cy="84" r="19" style="fill:var(--accent);fill-opacity:.16;stroke:var(--accent);stroke-width:2"/>` + stip(x0 + 30, 84, 'var(--accent)') + T(x0 + 30, 160, 'x', 'var(--accent)', 'middle', 16)
        + `<circle cx="${x0 + 190}" cy="84" r="${R}" style="fill:${kl};fill-opacity:.16;stroke:${kl};stroke-width:2"/>` + stip(x0 + 190, 84, kl) + T(x0 + 190, 160, 'f(x)', kl, 'middle', 16);
      return fig(170, 'dezelfde fout op x geeft links een kleine en rechts een grote fout op f(x)', paneel(10, 'goed geconditioneerd', 11, 'var(--ok)') + paneel(290, 'slecht geconditioneerd', 54, 'var(--hot)'));
    };
    /* twee rechten: loodrecht en bijna evenwijdig; één rechte verschuift een beetje */
    const snijden = () => {
      const paneel = (cx, titel, rico) => {
        /* rechte 1: y = -rico·x, rechte 2: y = +rico·x, verschoven rechte 2: 14 hoger */
        const L = rico > 0.5 ? 56 : 118, cy = 100, sx = -14 / (2 * rico) / 1;
        return T(cx, 16, titel, 'var(--ink)') + lijn(cx - L, cy - rico * L, cx + L, cy + rico * L, 'var(--accent)', 2.2) + lijn(cx - L, cy + rico * L, cx + L, cy - rico * L, 'var(--accent)', 2.2)
          + lijn(cx - L, cy + rico * L - 14, cx + L, cy - rico * L - 14, 'var(--warm)', 1.8, '5 4') + stip(cx, cy, 'var(--accent)', 5.5) + stip(cx + sx, cy + rico * sx, 'var(--warm)', 5.5);
      };
      return fig(178, 'twee rechten die loodrecht snijden, en twee bijna evenwijdige rechten', paneel(130, 'goed: snijpunt schuift weinig', 1) + paneel(410, 'slecht: snijpunt schuift ver', 0.085));
    };
    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>Je rekent met een getal dat een klein beetje fout is. Hoe fout wordt het antwoord? Neem twee functies en maak \(x\) telkens iets groter:</p>
<div class="scroll-x"><table class="data"><thead><tr><th>functie</th><th>\(x\)</th><th>antwoord</th><th>fout op \(x\)</th><th>fout op \(f(x)\)</th></tr></thead><tbody>
<tr><td>\(\sqrt x\)</td><td>\(4\to4.04\)</td><td>\(2\to2.01\)</td><td>\(1\%\)</td><td>\(0.5\%\)</td></tr>
<tr><td>\(x-1\)</td><td>\(1.001\to1.002\)</td><td>\(0.001\to0.002\)</td><td>\(0.1\%\)</td><td>\(100\%\)</td></tr></tbody></table></div>
<p>Bij \(\sqrt x\) wordt de fout half zo groot. Bij \(x-1\) wordt ze ongeveer 1000 keer groter.</p>${gevoelig()}
<p>Die versterking is het <b>conditiegetal</b>. Ze hoort bij het <b>probleem</b> zelf, niet bij het algoritme waarmee je het oplost.</p>
<h2>Het conditiegetal</h2>
<p>Schrijf het probleem als een functie \(f\). Ze maakt van een gegeven \(x\in X\) een resultaat \(f(x)\in Y\). Een kleine storing \(\delta x\) verandert het resultaat met \(\delta f(x)=f(x+\delta x)-f(x)\).</p></div>`);
    add(root, B('definitie', ': conditiegetal voor de relatieve fout', tex`$$K=\lim_{\delta\to0^+}\ \sup_{\|\delta x\|\le\delta}\ \frac{\|\delta f(x)\|\,/\,\|f(x)\|}{\|\delta x\|\,/\,\|x\|}$$
<p>Het probleem is <b>goed geconditioneerd</b> als \(K\) klein is, en <b>slecht geconditioneerd</b> als \(K\) groot is.</p>`));
    add(root, tex`<div class="prose"><p>Lees de formule van binnen naar buiten:</p>
<ul><li><b>De breuk</b> is de relatieve fout op het resultaat, gedeeld door die op het gegeven.</li>
<li><b>Het supremum</b> neemt de slechtste storing.</li>
<li><b>De limiet</b> kijkt enkel naar heel kleine storingen.</li></ul>
<p>\(K\) hangt af van \(x\). Het probleem heet goed geconditioneerd op een verzameling \(\Omega\subseteq X\) als dat zo is voor elke \(x\in\Omega\).</p>
<h3>Als \(f\) afleidbaar is</h3>
<p>Voor een functie van één veranderlijke is \(\delta f(x)\approx f'(x)\,\delta x\). Dan wordt</p>
$$K=\left|\frac{x\,f'(x)}{f(x)}\right|.$$
<p>Voor de twee functies van daarnet:</p>
$$\sqrt x:\ K=\frac{x}{2\sqrt x\cdot\sqrt x}=\frac12,\qquad x-1:\ K=\left|\frac{x}{x-1}\right|=\frac{1.001}{0.001}=1001$$
<p>\(\sqrt x\) is overal goed geconditioneerd. \(x-1\) is slecht geconditioneerd dicht bij \(x=1\): je trekt dan twee bijna gelijke getallen van elkaar af.</p>
<p>Voor \(f\) van \(\mathbb R^n\) naar \(\mathbb R^m\) neemt de Jacobiaan \(J_f(x)\in\mathbb R^{m\times n}\) de plaats in van de afgeleide:</p>
$$K=\frac{\|J_f(x)\|\,\|x\|}{\|f(x)\|}$$
<h2>Voorbeeld B.1, een matrix maal een vector</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(y=Ax\). De matrix ligt vast, \(x\) is het gegeven en \(y\) het resultaat. Reken met de 2-norm.</p>
$$A=\begin{bmatrix}10&0\\0&0.1\end{bmatrix}$$
<h4>1. Bepaal \(K\)</h4>
<p>De fout op het resultaat is \(A(x+\delta x)-Ax=A\,\delta x\). De grootste versterking daarvan is \(\|A\|_2\), hier \(10\):</p>
$$K=\lim_{\delta\to0^+}\sup_{\|\delta x\|\le\delta}\frac{\|A(x+\delta x)-Ax\|_2}{\|\delta x\|_2}\,\frac{\|x\|_2}{\|Ax\|_2}=\frac{\|A\|_2\,\|x\|_2}{\|Ax\|_2} \tag{B.1}$$
<h4>2. Vul twee vectoren in</h4>
$$x=\begin{bmatrix}1\\0\end{bmatrix}:\ K=\frac{10\cdot1}{10}=1,\qquad x=\begin{bmatrix}0\\1\end{bmatrix}:\ K=\frac{10\cdot1}{0.1}=100$$
<p><b>Besluit.</b> Dezelfde matrix geeft een goed of een slecht geconditioneerd probleem. Het hangt af van \(x\).</p></div><div class="prose">
<h3>Het conditiegetal van een matrix</h3>
<p>Je wil een grens die voor <b>elke</b> \(x\) geldt. Heeft \(A\) volle kolomrang, dan is \(x=A^+Ax\), met \(A^+\) de pseudo-inverse (A.2). Vul dat in:</p>
$$K=\frac{\|A\|_2\,\|A^+(Ax)\|_2}{\|Ax\|_2}\le\frac{\|A\|_2\,\|A^+\|_2\,\|Ax\|_2}{\|Ax\|_2}=\kappa(A)$$
<p>Dat is het <b>conditiegetal van de matrix</b>, de grootste gedeeld door de kleinste singuliere waarde:</p>
$$\kappa(A):=\|A\|_2\,\|A^+\|_2=\frac{\sigma_1}{\sigma_n}$$
<p>In het voorbeeld is \(\kappa(A)=10/0.1=100\), het slechtste geval van daarnet. Voor een vierkante matrix (\(m=n\)) is \(\kappa(A)=\|A\|_2\,\|A^{-1}\|_2\).</p>
<h2>Voorbeeld B.2, een stelsel oplossen</h2>
<p>Een stelsel met twee onbekenden is het snijpunt van twee rechten. Verschuif één rechte een beetje (oranje):</p>${snijden()}
<p>Zijn de rechten bijna evenwijdig, dan verschuift het snijpunt ver. De matrix is dan bijna singulier en \(\kappa(A)\) is groot.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Twee bijna evenwijdige rechten, met \(\kappa(A)\approx402\).</p>
$$\begin{bmatrix}1&1\\1&1.01\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}2\\2.01\end{bmatrix}\quad\Rightarrow\quad x=\begin{bmatrix}1\\1\end{bmatrix}$$
<h4>1. Verander \(b\) een klein beetje</h4>
$$\begin{bmatrix}1&1\\1&1.01\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}2\\2.02\end{bmatrix}\quad\Rightarrow\quad x=\begin{bmatrix}0\\2\end{bmatrix}$$
<h4>2. Vergelijk de relatieve fouten</h4>
$$\frac{\|\delta b\|_2}{\|b\|_2}=\frac{0.01}{2.84}\approx0.35\%,\qquad\frac{\|\delta x\|_2}{\|x\|_2}=\frac{\sqrt2}{\sqrt2}=100\%$$
<p><b>Besluit.</b> De fout wordt ongeveer 284 keer groter. Dat blijft onder de grens \(\kappa(A)\approx402\).</p></div><div class="prose">
<p>In het algemeen, met een storing op \(A\) én op \(b\) (uit de cursus Numerieke Wiskunde):</p>
$$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)\,\frac{\|\delta A\|_2}{\|A\|_2}+\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}$$
<p>\(\kappa(A)\) is dus een bovengrens voor het conditiegetal van het probleem, voor een storing op \(A\) of op \(b\) apart.</p>
${P(tex`<p>Voor een storing op \(b\) reken je het zo na. Uit \(A(x+\delta x)=b+\delta b\) volgt \(\delta x=A^{-1}\delta b\), dus</p>
$$\|\delta x\|_2\le\|A^{-1}\|_2\,\|\delta b\|_2.$$
<p>Uit \(b=Ax\) volgt \(\|b\|_2\le\|A\|_2\,\|x\|_2\), dus</p>
$$\frac1{\|x\|_2}\le\frac{\|A\|_2}{\|b\|_2}.$$
<p>Vermenigvuldig beide:</p>
$$\frac{\|\delta x\|_2}{\|x\|_2}\le\|A\|_2\,\|A^{-1}\|_2\,\frac{\|\delta b\|_2}{\|b\|_2}=\kappa(A)\,\frac{\|\delta b\|_2}{\|b\|_2}$$`, 'Waar komt die grens vandaan?')}
<p><b>Vuistregel.</b> Is \(\kappa(A)\approx10^k\), dan verlies je hoogstens ongeveer \(k\) juiste cijfers.</p>
<h2>Waarom unitaire matrices zo goed zijn</h2>
<p>Een conditiegetal van een matrix is altijd minstens 1. Een unitaire matrix haalt dat minimum:</p>
$$U^*U=I\quad\Rightarrow\quad\kappa(U)=1$$
<p>Ze rekt niets uit, dus al haar singuliere waarden zijn 1. <b>Ze maakt fouten dus niet groter.</b> Daarom werken numerieke algoritmen zo graag met unitaire transformaties.</p></div>`);
    ui.quiz(root, { q: 'A is 3×3 met singuliere waarden 10, 1 en 0.001. Hoeveel cijfers kan je verliezen bij het oplossen van Ax = b met een stabiel algoritme?',
      opts: ['ongeveer 4', 'ongeveer 1', 'ongeveer 3', 'geen, het algoritme is stabiel'], correct: 0,
      why: 'κ(A) = σ₁/σ₃ = 10/0.001 = 10⁴. In het slechtste geval verlies je dus ongeveer 4 cijfers. Dat ligt aan het probleem, een stabiel algoritme verandert daar niets aan.' });
  },
});
