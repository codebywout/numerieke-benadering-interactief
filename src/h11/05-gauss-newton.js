/* =====================================================================
   Hoofdstuk 11 · stap 5: De methode van Gauss-Newton (§11.4)
   ===================================================================== */

lessons.push({
  id: "h11-gauss-newton",
  title: "De methode van Gauss-Newton",
  lead: "Hoe fit je een model dat niet-lineair afhangt van zijn parameters? Maak het model lineair rond je huidige schatting, los dat op met gewone kleinste kwadraten, en herhaal.",
  build(root) {
    /* doorlopend voorbeeld: g(t, c) = c₁e^(−c₂t) door (0,4), (1,2), (2,1), start c = (4, 0) */
    const kromme = (c) => linspace(0, 2.2, 67).map((t) => [t, c[0] * Math.exp(-c[1] * t)]),
      punten = { pts: [[0, 4], [1, 2], [2, 1]], color: "var(--ink)", marker: true, r: 5.5, noLine: true, label: "metingen" },
      C1 = [23 / 6, 3 / 8],
      C2 = [3.9787, 0.63028];
    add(
      root,
      tex`<div class="prose"><h2>Het probleem</h2>
<p>Je hebt metingen \((t_i,y_i)\) en een model \(g\) met parameters \(c_1,\dots,c_n\). Je zoekt de parameters met de kleinste som van kwadraten:</p>$$\min_{c_1,\dots,c_n}\sum_{i=1}^m\big(y_i-g(t_i,c_1,\dots,c_n)\big)^2$$
<ul><li><b>Lineair in \(c\)</b>, zoals \(c_1+c_2t\): los je in één keer op met kleinste kwadraten (Voorbeeld 2.10).</li>
<li><b>Niet-lineair in \(c\)</b>, zoals \(c_1e^{-c_2t}\): dat gaat niet, want \(c_2\) zit in de exponent.</li></ul>
<p>Zet alle afwijkingen onder elkaar in één vector:</p>
$$F(c)=\begin{bmatrix}y_1-g(t_1,c_1,\dots,c_n)\\ \vdots\\ y_m-g(t_m,c_1,\dots,c_n)\end{bmatrix}$$
<p>Dan staat er</p>
$$\min_c\|F(c)\|_2^2 , \tag{11.20}$$
<p>met \(F:\mathbb R^n\to\mathbb R^m\) en \(m\gt n\): meer metingen dan parameters.</p>
<h2>Het idee</h2>
<p>Je hebt een schatting van \(c\), maar ze past nog niet goed. <b>Vervang het model door zijn lineaire benadering rond die schatting.</b> Dat lineaire model kan je wel in één keer fitten. Hier is dat voor \(c_1e^{-c_2t}\), met start \(c=(4,0)\):</p><figure class="fig-plot">${ui.plot({
        x: [0, 2.2], y: [0, 4.6], xticks: [0, 1, 2], xlabel: "t", ylabel: "y", height: 270, aria: "startmodel, beste lineaire benadering en nieuw model",
        series: [
          { pts: [[0, 4], [2.2, 4]], color: "var(--muted)", width: 2, label: "start" },
          { pts: [[0, 23 / 6], [2.2, 23 / 6 - 3.3]], color: "var(--warm)", width: 2, dash: "5 4", label: "lineair model, best gefit" },
          { pts: kromme(C1), color: "var(--accent)", width: 2.6, label: "nieuw model, zelfde parameters" },
          punten,
        ],
      })}</figure>
<p>De nieuwe parameters geven een veel beter model. Doe hetzelfde opnieuw rond die nieuwe schatting, tot er niets meer verandert.</p>
<h2>De methode</h2>
<p>Start met een schatting \(c^{(0)}\). Doe in stap \(k\):</p>
<ol><li><b>Lineariseer.</b> Bereken in \(c^{(k-1)}\) de afwijkingen \(F\) en de Jacobiaan \(J_F\) (les 1). Voor een kleine verandering \(p\) geldt \(F(c^{(k-1)}+p)\approx F(c^{(k-1)})+J_F(c^{(k-1)})\,p\).</li>
<li><b>Los het lineaire probleem op</b> naar \(p\):$$\min_p\Big\|F\big(c^{(k-1)}\big)+J_F\big(c^{(k-1)}\big)p\Big\|_2^2 \tag{11.21}$$</li>
<li><b>Pas de schatting aan:</b> \(c^{(k)}=c^{(k-1)}+p^{(k)}\).</li></ol>
<p>Punt 2 is een gewoon kleinste-kwadratenprobleem \(\min_p\|Ap-b\|_2^2\) (§2.4.2), met</p>
$$A=J_F\big(c^{(k-1)}\big),\qquad b=-F\big(c^{(k-1)}\big).$$
<p>Convergeert de iteratie, dan kom je uit in een (lokaal) minimum van (11.20). De analyse daarvan valt buiten de cursus.</p>
<h2>Voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het model \(g(t,c)=c_1e^{-c_2t}\), start \(c^{(0)}=(4,0)\), en drie metingen:</p>
<div class="scroll-x"><table class="data"><tbody><tr><th style="text-align:left">\(t_i\)</th><td>0</td><td>1</td><td>2</td></tr><tr><th style="text-align:left">\(y_i\)</th><td>4</td><td>2</td><td>1</td></tr></tbody></table></div>
<h4>1. De afwijkingen</h4>
<p>Met \(c_2=0\) voorspelt het model overal \(4\):</p>
$$F=\begin{bmatrix}4-4\\2-4\\1-4\end{bmatrix}=\begin{bmatrix}0\\-2\\-3\end{bmatrix}$$
<h4>2. De Jacobiaan</h4>
<p>Leid \(F_i=y_i-c_1e^{-c_2t_i}\) af naar \(c_1\) en \(c_2\). Dat geeft rij \(i\):</p>
$$\begin{bmatrix}-e^{-c_2t_i}&c_1t_ie^{-c_2t_i}\end{bmatrix}\quad\Rightarrow\quad J_F=\begin{bmatrix}-1&0\\-1&4\\-1&8\end{bmatrix}$$
<h4>3. Kleinste kwadraten</h4>
<p>Los de normaalvergelijkingen \(J_F^TJ_F\,p=-J_F^TF\) op:</p>
$$\begin{bmatrix}3&-12\\-12&80\end{bmatrix}p=\begin{bmatrix}-5\\32\end{bmatrix}\quad\Rightarrow\quad p^{(1)}=\begin{bmatrix}-1/6\\3/8\end{bmatrix}$$
<h4>4. De nieuwe schatting</h4>
$$c^{(1)}=\begin{bmatrix}4\\0\end{bmatrix}+\begin{bmatrix}-1/6\\3/8\end{bmatrix}\approx\begin{bmatrix}3.833\\0.375\end{bmatrix}$$
<h4>5. Herhaal</h4><figure class="fig-plot">${ui.plot({
        x: [0, 2.2], y: [0, 4.6], xticks: [0, 1, 2], xlabel: "t", ylabel: "y", width: 560, height: 230, aria: "het model na 0, 1 en 2 stappen",
        series: [
          { pts: [[0, 4], [2.2, 4]], color: "var(--muted)", width: 1.8, label: "start" },
          { pts: kromme(C1), color: "var(--accent)", width: 2.2, label: "na 1 stap" },
          { pts: kromme(C2), color: "var(--ok)", width: 2.2, label: "na 2 stappen" },
          punten,
        ],
      })}</figure>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">stap \(k\)</th><th>\(c_1^{(k)}\)</th><th>\(c_2^{(k)}\)</th><th>\(\|F\|_2^2\)</th></tr></thead><tbody>
<tr><td style="text-align:left">0</td><td>4</td><td>0</td><td>13</td></tr>
<tr><td style="text-align:left">1</td><td>3.833</td><td>0.375</td><td>1.09</td></tr>
<tr><td style="text-align:left">2</td><td>3.979</td><td>0.630</td><td>0.031</td></tr>
<tr><td style="text-align:left">3</td><td>3.999</td><td>0.690</td><td>0.00005</td></tr>
<tr><td style="text-align:left">4</td><td>4.000</td><td>0.693</td><td>\(2\cdot10^{-10}\)</td></tr></tbody></table></div>
<p><b>Besluit.</b> De methode vindt \(c=(4,\ln2)\), dus \(g(t)=4\cdot2^{-t}\). Dat gaat precies door de drie punten.</p></div><div class="prose"><h2>Je hebt een goede start nodig</h2>
<p>De lineaire benadering klopt enkel <b>dicht bij</b> je schatting. Start in \(c^{(0)}=(4,3)\), en kijk wat het model in \(t=1\) voorspelt als je \(c_2\) verandert:</p><figure class="fig-plot">${ui.plot({
        x: [-7, 4], y: [0, 5], xticks: [-6, -4, -2, 0, 3], xlabel: "c₂", ylabel: "voorspelling in t = 1", height: 260, aria: "de raaklijn in c₂ = 3 is bijna vlak en haalt de waarde 2 pas bij c₂ = −6",
        series: [
          { pts: [[-7, 2], [4, 2]], color: "var(--muted)", width: 1.4, dash: "3 4", label: "meting: 2" },
          { pts: linspace(-0.3, 4, 87).map((c) => [c, 4 * Math.exp(-c)]), color: "var(--accent)", width: 2.4, label: "echt model" },
          { pts: [-7, 4].map((c) => [c, 4 * Math.exp(-3) * (4 - c)]), color: "var(--warm)", width: 2, dash: "5 4", label: "lineaire benadering" },
          { pts: [[3, 4 * Math.exp(-3)]], color: "var(--ink)", marker: true, r: 5, noLine: true, label: "start" },
          { pts: [[4 - Math.exp(3) / 2, 2]], color: "var(--hot)", marker: true, r: 5.5, noLine: true, label: "volgens de benadering" },
          { pts: [[Math.LN2, 2]], color: "var(--ok)", marker: true, r: 5.5, noLine: true, label: "juist" },
        ],
      })}</figure>
<p>Bij de start is de curve bijna vlak. De benadering denkt daarom dat \(c_2\) enorm moet veranderen, tot ongeveer \(-6\). Met alle metingen samen geeft stap 1 \(c_2=-6.4\):</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">start \(c^{(0)}\)</th><th>\(c_2\) na stap 1</th><th>\(\|F\|_2^2\) na stap 1</th></tr></thead><tbody>
<tr><td style="text-align:left">\((4,\ 1)\)</td><td>0.62</td><td style="color:var(--ok)">0.05</td></tr>
<tr><td style="text-align:left">\((4,\ 3)\)</td><td>−6.4</td><td style="color:var(--hot)">\(2.5\cdot10^{12}\)</td></tr></tbody></table></div>
<p>Met \(c_2\lt0\) groeit het model exponentieel, en ontploft de fout. Kies dus een start die al ongeveer past, bijvoorbeeld de log-fit uit hoofdstuk 10.</p></div>`,
    );
    ui.quiz(root, {
      q: "Welk lineair kleinste-kwadratenprobleem los je op in één stap van Gauss-Newton?",
      opts: [
        "\\(\\min_p\\|J_F(c)p-F(c)\\|_2^2\\)",
        "\\(\\min_p\\|J_F(c)p+F(c)\\|_2^2\\)",
        "\\(\\min_p\\|F(c)p+J_F(c)\\|_2^2\\)",
      ],
      correct: 1,
      why: "Je lineariseert \\(F(c+p)\\approx F(c)+J_F(c)p\\) en minimaliseert de norm daarvan. Dat is (11.21), met \\(A=J_F(c)\\) en \\(b=-F(c)\\).",
    });
  },
});
