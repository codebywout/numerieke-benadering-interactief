/* =====================================================================
   Bijlage B · stap 2: Stabiliteit (§B.2)
   ===================================================================== */
lessons.push({
  id: 'hB-stabiliteit', title: 'Stabiliteit van een algoritme',
  lead: 'Een computer rondt af bij elke stap. Wanneer is een algoritme dan toch goed? Als het antwoord exact klopt voor gegevens vlak naast de jouwe.',
  build(root) {
    /* x en x̃ links, f(x) en f̃(x) rechts */
    const schema = () => fig(182, 'links de achterwaartse fout tussen x en x-tilde, rechts de voorwaartse fout tussen f(x) en het berekende antwoord', T(140, 18, 'invoer', 'var(--muted)') + T(400, 18, 'antwoord', 'var(--muted)')
      + lijn(152, 72, 388, 52, 'var(--accent)', 2) + lijn(152, 108, 388, 146, 'var(--accent)', 2) + lijn(152, 74, 388, 144, 'var(--warm)', 2, '6 4') + T(270, 48, 'exact', 'var(--accent)') + T(292, 96, 'algoritme', 'var(--warm)', 'start')
      + lijn(140, 72, 140, 108, 'var(--hot)', 3.4) + lijn(400, 52, 400, 146, 'var(--hot)', 3.4) + [[140, 72], [140, 108], [400, 52], [400, 146]].map(([x, y]) => stip(x, y, 'var(--ink)', 5)).join('')
      + T(128, 68, 'x', 'var(--ink)', 'end', 16) + T(128, 122, 'x̃', 'var(--ink)', 'end', 16) + T(118, 95, 'achterwaartse fout', 'var(--hot)', 'end', 13) + T(412, 52, 'f(x)', 'var(--ink)', 'start', 16) + T(412, 156, 'f̃(x) = f(x̃)', 'var(--ink)', 'start', 16) + T(412, 104, 'voorwaartse fout', 'var(--hot)', 'start', 13));
    add(root, tex`<div class="prose"><h2>Het idee</h2>
<p>Bereken \(\sqrt2=1.41421\ldots\) met drie cijfers. Je krijgt \(1.41\). Hoe fout is dat? Je kan het op twee manieren bekijken:</p>
<ul><li><b>Voorwaarts:</b> hoe ver ligt het antwoord van het juiste antwoord?
$$\frac{|1.41-1.41421|}{1.41421}\approx0.3\%$$</li>
<li><b>Achterwaarts:</b> voor welke invoer is \(1.41\) wél exact juist? Voor \(1.41^2=1.9881\). Hoe ver ligt dat van \(2\)?
$$\frac{|1.9881-2|}{2}\approx0.6\%$$</li></ul>
<p>In de vorige les zag je dat \(K=\tfrac12\) voor \(\sqrt x\). En inderdaad: \(0.3\%\approx\tfrac12\cdot0.6\%\).</p>
<h2>Rekenen met afronding</h2>
<p>Een computer kent maar een eindig aantal getallen. Die verzameling heet \(\mathcal O_{\mathrm{real}}\). Na elke bewerking rondt hij af. De relatieve fout daarvan is hoogstens de <b>machineprecisie</b> \(\epsilon_{\mathrm{mach}}\), ongeveer \(10^{-16}\) in dubbele precisie.</p>
<p>Je wil \(f(x)\) berekenen, maar door de afrondingen krijg je iets anders. Dat berekende antwoord noem je \(\tilde f(x)\).</p>
<h2>Voorwaarts stabiel</h2></div>`);
    add(root, B('definitie', 'B.2.1', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>(voorwaarts) stabiel</b> als voor alle \(x\in X\) geldt dat</p>
$$\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.2}$$`, 'voorwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>Het antwoord is dan bijna op machineprecisie juist. Dat is wat je wil, maar <b>weinig algoritmen halen het</b>. Is het probleem slecht geconditioneerd, dan worden zelfs de kleinste afrondingen in de eerste stappen sterk vergroot.</p>
<p>Je kan dat een algoritme niet verwijten. Daarom stel je een eerlijkere eis.</p>
<h2>Achterwaarts stabiel</h2></div>`);
    add(root, B('definitie', 'B.2.2', tex`<p>Algoritme \(\tilde f\) voor probleem \(f\) is <b>achterwaarts stabiel</b> als er voor elke \(x\in X\) een element \(\tilde x\in X\) bestaat zodat</p>
$$\tilde f(x)=f(\tilde x)\quad\text{en}\quad\frac{\|\tilde x-x\|}{\|\tilde x\|}=O(\epsilon_{\mathrm{mach}}). \tag{B.3}$$
<p>Hier is \(\tilde x-x\) de <b>achterwaartse fout</b>.</p>`, 'achterwaartse stabiliteit'));
    add(root, tex`<div class="prose"><p>In woorden: <b>het berekende antwoord is het exacte antwoord voor gegevens die bijna gelijk zijn aan de jouwe.</b></p>${schema()}
<h3>Hoe groot is dan de fout op het antwoord?</h3>
<p>De conditie zegt hoeveel de fout van links naar rechts groeit:</p>
$$\underbrace{\frac{\|\tilde f(x)-f(x)\|}{\|f(x)\|}}_{\text{voorwaartse fout}}=O\bigl(\underbrace{K(x)}_{\text{conditie}}\cdot\underbrace{\epsilon_{\mathrm{mach}}}_{\text{achterwaartse fout}}\bigr)$$
<p>Bijvoorbeeld met \(K(x)=10^{10}\) en \(\epsilon_{\mathrm{mach}}\approx10^{-16}\) is de fout ongeveer \(10^{-6}\). Je mag dan zes juiste cijfers verwachten, geen zestien.</p>
<p>De eis past zich dus aan het probleem aan: bij een slechte conditie mag de fout groter zijn, bij een goede conditie niet.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th></th><th>hoort bij</th><th>vraag</th></tr></thead><tbody>
<tr><td>conditie</td><td>het probleem</td><td>Hoe sterk groeit een fout op de gegevens?</td></tr>
<tr><td>stabiliteit</td><td>het algoritme</td><td>Hoeveel fout voegt het rekenen zelf toe?</td></tr></tbody></table></div>
<p>Let op: voor een gegeven \(x\) bestaat er niet altijd een \(\tilde x\) met \(\tilde f(x)=f(\tilde x)\). Bestaat ze wel, dan is ze niet altijd uniek.</p>
<h2>Hoe bewijs je dat een algoritme achterwaarts stabiel is?</h2>
<p>Je neemt aan dat de invoer exact voorgesteld is. Elke bewerking gebeurt eerst exact, en wordt dan afgerond. Dat geeft een factor \((1+\epsilon)\) met \(|\epsilon|\le\epsilon_{\mathrm{mach}}\).</p>
<p>Het bewijs gaat altijd zo:</p>
<ol><li>Schrijf bij elke bewerking een factor \((1+\epsilon)\).</li>
<li><b>Schuif die factoren naar de gegevens.</b></li>
<li>Kijk of de gegevens maar een beetje veranderd zijn.</li></ol>
<p>Producten van fouten zijn verwaarloosbaar klein, dus je mag rekenen met</p>
$$(1+\epsilon_1)(1+\epsilon_2)\approx1+\epsilon_1+\epsilon_2,\qquad1+\epsilon\approx\frac1{1-\epsilon}.$$
<h2>Voorbeeld B.3, het inwendig product</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(z=x^Ty\) met \(x,y\in\mathbb R^m\), term per term van links naar rechts berekend. Eerst voor \(m=2\).</p>
<h4>1. Schrijf de fouten op</h4>
<p>Elke vermenigvuldiging geeft een fout \(\eta_i\), de optelling een fout \(\epsilon_2\):</p>
$$\tilde z=\bigl[x_1y_1(1+\eta_1)+x_2y_2(1+\eta_2)\bigr](1+\epsilon_2)$$
<h4>2. Schuif ze naar \(y\)</h4>
$$\tilde z\approx x_1\underbrace{y_1(1+\eta_1+\epsilon_2)}_{\tilde y_1}+x_2\underbrace{y_2(1+\eta_2+\epsilon_2)}_{\tilde y_2}$$
<h4>3. Doe hetzelfde voor \(m\) termen</h4>
$$\begin{aligned}\tilde z=\Bigl[\cdots\bigl[&(x_1y_1)(1+\eta_1)+(x_2y_2)(1+\eta_2)\bigr](1+\epsilon_2)\\&+\dots+(x_my_m)(1+\eta_m)\Bigr](1+\epsilon_m)\end{aligned}$$
<p>Term \(i\) krijgt haar eigen fout \(\eta_i\), en een fout van elke optelling die nog volgt:</p>
$$\begin{aligned}\tilde z&\approx x_1y_1(1+\eta_1+\epsilon_2+\dots+\epsilon_m)\\&\quad+x_2y_2(1+\eta_2+\epsilon_2+\dots+\epsilon_m)\\&\quad+\dots+x_my_m(1+\eta_m+\epsilon_m)\end{aligned}$$
<p><b>Besluit.</b> \(\tilde z\) is het <b>exacte</b> inwendig product van \(x\) met een vector \(\tilde y\). Elke \(\tilde y_i\) wijkt relatief hoogstens \(m\,\epsilon_{\mathrm{mach}}\) af van \(y_i\). Het algoritme is dus achterwaarts stabiel.</p></div><div class="prose">
<h2>Voorbeeld B.4, een driehoekig stelsel</h2>
<p>Je lost \(Rx=b\) op met achterwaartse substitutie, van de laatste rij naar de eerste:</p>
$$\begin{bmatrix}r_{11}&r_{12}&\cdots&r_{1m}\\&r_{22}&\cdots&r_{2m}\\&&\ddots&\vdots\\&&&r_{mm}\end{bmatrix}\begin{bmatrix}x_1\\x_2\\\vdots\\x_m\end{bmatrix}=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}$$
<p>Schuif nu alle fouten naar \(R\).</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> \(R\in\mathbb R^{m\times m}\) en \(b\in\mathbb R^m\). Alle \(\eta_i\) en \(\epsilon_i\) zijn in absolute waarde hoogstens \(\epsilon_{\mathrm{mach}}\).</p>
<h4>1. De laatste onbekende: één deling</h4>
$$\tilde x_m=\frac{b_m}{r_{mm}}(1+\eta_1)\approx\frac{b_m}{r_{mm}(1-\eta_1)}$$
<p>Noem de noemer \(\tilde r_{mm}=r_{mm}(1-\eta_1)\). Dan geldt, op verwaarloosbare termen na:</p>
$$\tilde r_{mm}\tilde x_m=b_m,\qquad\frac{|\tilde r_{mm}-r_{mm}|}{|r_{mm}|}\le\epsilon_{\mathrm{mach}}. \tag{B.4}$$
<h4>2. De voorlaatste onbekende: drie bewerkingen</h4>
<p>De vermenigvuldiging geeft \(\eta_2\), de aftrekking \(\epsilon_1\) en de deling \(\eta_3\):</p>
$$\begin{aligned}\tilde x_{m-1}&=\frac{\bigl(b_{m-1}-r_{m-1,m}\tilde x_m(1+\eta_2)\bigr)(1+\epsilon_1)}{r_{m-1,m-1}}(1+\eta_3)\\&\approx\frac{b_{m-1}-r_{m-1,m}(1+\eta_2)\,\tilde x_m}{r_{m-1,m-1}(1-\epsilon_1-\eta_3)}\end{aligned}$$
<p>Noem \(\tilde r_{m-1,m-1}=r_{m-1,m-1}(1-\epsilon_1-\eta_3)\) en \(\tilde r_{m-1,m}=r_{m-1,m}(1+\eta_2)\). Dan is</p>
$$\tilde r_{m-1,m-1}\tilde x_{m-1}+\tilde r_{m-1,m}\tilde x_m=b_{m-1}, \tag{B.5}$$
$$\frac{|\tilde r_{m-1,m-1}-r_{m-1,m-1}|}{|r_{m-1,m-1}|}\le2\epsilon_{\mathrm{mach}},\qquad\frac{|\tilde r_{m-1,m}-r_{m-1,m}|}{|r_{m-1,m}|}\le\epsilon_{\mathrm{mach}}$$
<h4>3. Ga zo door tot de eerste rij</h4>
<p>Alle rijen samen geven</p>
$$(R+\delta R)\,\tilde x=b.$$
<p>De relatieve fout \(|\delta r_{ij}|/|r_{ij}|\) is, element per element, hoogstens \(\epsilon_{\mathrm{mach}}\) keer het getal op dezelfde plaats in</p>
$$\begin{bmatrix}m&1&2&\cdots&m-1\\&m-1&1&\cdots&m-2\\&&\ddots&\ddots&\vdots\\&&&2&1\\&&&&1\end{bmatrix}.$$
<p>De onderste twee rijen zijn die van stap 1 en 2.</p>
<p><b>Besluit.</b> \(\tilde x\) is de <b>exacte</b> oplossing voor de invoer \((R+\delta R,\ b)\), en \(\delta R\) is heel klein. Het algoritme is dus achterwaarts stabiel.</p></div><div class="prose">
<p><b>Opmerking B.1.</b> Beide algoritmen zijn ook achterwaarts stabiel met complexe getallen. Het bewijs is dan ingewikkelder, want complexe bewerkingen bestaan uit meerdere reële bewerkingen.</p></div>`);
    ui.quiz(root, { q: 'Een achterwaarts stabiel algoritme in dubbele precisie lost een probleem met κ = 10⁶ op. Hoeveel juiste beduidende cijfers mag je ongeveer verwachten?',
      opts: ['ongeveer 10', 'ongeveer 16', 'ongeveer 6', 'geen'], correct: 0,
      why: 'De voorwaartse fout is ongeveer κ · ε ≈ 10⁶ · 10⁻¹⁶ = 10⁻¹⁰. Dat zijn ongeveer tien juiste cijfers.' });
  },
});
