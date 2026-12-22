/* =====================================================================
   Hoofdstuk 11 · stap 5: De methode van Gauss-Newton (§11.4)
   ===================================================================== */

/* metingen van een dalende exponentiële, zoals Voorbeeld 10.2: ongeveer 2e^{−1.2t} plus wat ruis */
const GN_T = [0, 0.5, 1, 1.5, 2, 2.5, 3];
const GN_Y = [2.03, 1.06, 0.62, 0.36, 0.16, 0.11, 0.04];
const GN_F = (c) => GN_T.map((t, i) => GN_Y[i] - c[0] * Math.exp(-c[1] * t));
const GN_run = (c0, K) => {
  const out = [c0.slice()];
  let c = c0.slice();
  for (let k = 0; k < K; k++) {
    const F = GN_F(c);
    const J = GN_T.map((t) => [
      -Math.exp(-c[1] * t),
      c[0] * t * Math.exp(-c[1] * t),
    ]);
    const p = LA.lstsq(
      J,
      F.map((v) => -v),
    );
    c = [c[0] + p[0], c[1] + p[1]];
    if (!c.every(Number.isFinite)) break;
    out.push(c);
  }
  return out;
};

lessons.push({
  id: "h11-gauss-newton",
  title: "De methode van Gauss-Newton",
  lead: "Hoe fit je een model dat niet-lineair afhangt van zijn parameters? Je vervangt het model rond de huidige schatting door een lineaire benadering. Die los je op als een gewoon kleinste-kwadratenprobleem, en dat herhaal je.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Niet-lineaire kleinste kwadraten</h2>
<p>In Voorbeeld 2.10 vereffenden we meetgegevens \(\{(t_i,y_i)\}_{i=1}^m\) met een lineaire combinatie van \(n\) basisfuncties. Dat gaf een overgedetermineerd stelsel, dat je in één keer oplost.</p>
<p>Nu hangt het model \(g(t_i,c_1,\dots,c_n)\) niet-lineair af van zijn parameters. Je minimaliseert opnieuw de som van de kwadraten van de afwijkingen.</p>$$\min_{c_1,\dots,c_n}\sum_{i=1}^m\big(y_i-g(t_i,c_1,\dots,c_n)\big)^2$$
<p>Dat is een speciaal geval van het optimalisatieprobleem</p>
$$\min_c\|F(c)\|_2^2 , \tag{11.20}$$
<p>met \(F:\mathbb R^n\to\mathbb R^m\) en \(m\gt n\). Voor het vereffenen is \(c=[c_1\ \cdots\ c_n]^T\) en</p>
$$F(c)=\begin{bmatrix}y_1-g(t_1,c_1,\dots,c_n)\\ \vdots\\ y_m-g(t_m,c_1,\dots,c_n)\end{bmatrix}.$$
<p>Een voorbeeld is \(g(t,c)=c_1e^{-c_2t}\) uit Voorbeeld 10.2. De parameter \(c_2\) zit in de exponent, dus het probleem is niet-lineair.</p><h2>De methode</h2>
<p>Je hebt een benadering \(c^{(k-1)}\) van een oplossing van (11.20). Binnen de norm vervang je \(F\) door haar linearisatie rond \(c^{(k-1)}\).</p>
$$F(c)\approx F\big(c^{(k-1)}\big)+J_F\big(c^{(k-1)}\big)\big(c-c^{(k-1)}\big)$$
<p>Hier is \(J_F\) de Jacobiaan van \(F\) uit les 1. Met \(p=c-c^{(k-1)}\) los je op</p>$$\min_p\Big\|F\big(c^{(k-1)}\big)+J_F\big(c^{(k-1)}\big)p\Big\|_2^2 \tag{11.21}$$
<p>Noem de oplossing \(p^{(k)}\), en stel \(c^{(k)}=c^{(k-1)}+p^{(k)}\).</p>
<p>Dat is een lineair kleinste-kwadratenprobleem \(\min_p\|Ap-b\|_2^2\) met \(A=J_F(c^{(k-1)})\) en \(b=-F(c^{(k-1)})\). Je lost het op met de methode van §2.4.2.</p>
<figure class="fig-plot">${ui.plot({ x: [0.8, 2.3], y: [-1, 4.5], width: 460, height: 220, xlabel: "c", ylabel: "F(c)", xticks: [1, 1.25, 2],
  series: [
    { pts: Array.from({ length: 41 }, (_, i) => { const c = 0.8 + 0.0375 * i; return [c, c * c - 1]; }), label: "F" },
    { pts: [[1, -1], [2.3, 4.2]], color: "var(--warm)", dash: "5 4", label: "linearisatie" },
    { pts: [[2, 3]], color: "var(--muted)", marker: true, r: 5, label: "huidige schatting" },
    { pts: [[1.25, 0]], color: "var(--hot)", marker: true, r: 5, label: "nieuwe schatting" },
  ] })}<figcaption>Eén parameter, met \(F(c)=c^2-1\). De raaklijn in \(c^{(0)}=2\) is nul in \(c^{(1)}=1.25\), al dichter bij het minimum \(c=1\) van \(F^2\).</figcaption></figure>
<p>Convergeert de iteratie, dan is de limiet een lokaal minimum van (11.20). Een convergentieanalyse valt buiten de cursus.</p><h2>Een klein voorbeeld</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een functie met minimum in \(c=(1,1)\), want daar is \(F=0\). Start in \(c^{(0)}=(\tfrac12,0)\).</p>
$$F(c)=\begin{bmatrix}c_1^2-c_2\\c_1-1\end{bmatrix},\qquad J_F(c)=\begin{bmatrix}2c_1&-1\\1&0\end{bmatrix}$$
<p>Hier is \(J_F\) vierkant en inverteerbaar. Je lost dus gewoon \(J_Fp=-F\) op.</p>
<h4>1. Eerste stap</h4>
$$\begin{bmatrix}1&-1\\1&0\end{bmatrix}p=\begin{bmatrix}-1/4\\1/2\end{bmatrix}\;\Rightarrow\;p=\begin{bmatrix}1/2\\3/4\end{bmatrix},\quad c^{(1)}=\begin{bmatrix}1\\3/4\end{bmatrix}$$
<h4>2. Tweede stap</h4>
$$\begin{bmatrix}2&-1\\1&0\end{bmatrix}p=\begin{bmatrix}-1/4\\0\end{bmatrix}\;\Rightarrow\;p=\begin{bmatrix}0\\1/4\end{bmatrix},\quad c^{(2)}=\begin{bmatrix}1\\1\end{bmatrix}$$
<p><b>Besluit.</b> De norm \(\|F\|_2\) daalt van \(0.56\) naar \(0.25\) naar \(0\). Na twee stappen is het minimum bereikt.</p></div><div class="prose"><h2>Een exponentieel model fitten</h2>
<p>De demo past de methode toe op \(g(t,c)=c_1e^{-c_2t}\), met zeven metingen op \(t=0,\,0.5,\dots,3\) van ongeveer \(2e^{-1.2t}\). De residu's zijn \(F_i(c)=y_i-c_1e^{-c_2t_i}\). Rij \(i\) van de Jacobiaan is</p>$$\left[\frac{\partial F_i}{\partial c_1}\ \ \frac{\partial F_i}{\partial c_2}\right]=\left[-e^{-c_2t_i}\ \ \ c_1t_ie^{-c_2t_i}\right].$$
<p>De linearisatie is enkel goed dicht bij \(c^{(k-1)}\). Start je ver van de oplossing, dan kan de eerste stap veel te groot zijn.</p><h2>Demo, waar mag je starten?</h2>
<p><b>De vraag.</b> Start Gauss-Newton in \(c^{(0)}=(1,\,c_2^{(0)})\). Zoek de grootste startwaarde \(c_2^{(0)}\) waarbij de methode nog naar de beste fit convergeert.</p>
<p><b>Wat je ziet.</b> Links de zeven metingen (oranje) en het model \(c_1e^{-c_2t}\) na elke stap. Vroege stappen zijn licht, latere donkerder. De dikke blauwe curve is de laatste stap. Rechts de kwadratensom \(\|F(c^{(k)})\|_2^2\) na elke stap, op een logaritmische schaal. De tabel geeft \(c^{(k)}\) per stap.</p>
<p><b>Probeer dit.</b> Begin bij \(c_2^{(0)}=1\). Maak \(c_2^{(0)}\) stap voor stap groter en kijk wanneer het misloopt. Lukt het niet, druk dan op "toon het antwoord".</p></div>`,
    );
    {
      const K = 8;
      const box = add(root, '<figure class="fig-plot"></figure>');
      const ctl = add(box, '<div class="controls"></div>'),
        out = add(box, "<div></div>");
      const tt = linspace(0, 3, 121),
        ss = (c) => GN_F(c).reduce((s, v) => s + v * v, 0),
        best = [2.018, 1.212];
      const draw = (c2) => {
        const path = GN_run([1, c2], K),
          last = path[path.length - 1],
          ok = Math.abs(last[0] - best[0]) < 0.01 && Math.abs(last[1] - best[1]) < 0.01,
          n = ok ? path.findIndex((c) => Math.abs(c[0] - last[0]) < 1e-4 && Math.abs(c[1] - last[1]) < 1e-4) : -1,
          bad = path.findIndex((c) => c[1] < 0);
        const curves = path.map((c, k) => ({
          pts: tt.map((t) => [t, Math.max(-0.5, Math.min(3.5, c[0] * Math.exp(-c[1] * t)))]),
          color: k === path.length - 1 ? "var(--accent)" : `color-mix(in srgb, var(--accent) ${Math.round(15 + (60 * k) / path.length)}%, transparent)`,
          width: k === path.length - 1 ? 2.6 : 1.3,
        }));
        const rows = path.map((c, k) => {
          const v = ss(c);
          return [k, nl(c[0], 3), nl(c[1], 3), v > 1e4 ? v.toExponential(1) : nl(v, 4)];
        });
        const hit = Math.abs(c2 - 2.25) < 1e-9;
        const note = ok
          ? hit
            ? `Gevonden. Vanuit (1, 2.25) convergeert de methode nog, in ${n} stappen, naar c ≈ (2.018, 1.212). Vanuit (1, 2.5) loopt ze al weg.`
            : `Vanuit (1, ${nl(c2, 2)}) convergeert de methode in ${n} stappen naar de beste fit c ≈ (2.018, 1.212). Probeer een grotere startwaarde.`
          : `Vanuit (1, ${nl(c2, 2)}) loopt het mis. ${bad >= 0 ? `In stap ${bad} wordt c₂ negatief. Het model groeit dan exponentieel, en de kwadratensom ontploft.` : "De iteratie komt niet bij de beste fit uit."} Maak c₂⁽⁰⁾ kleiner.`;
        out.innerHTML =
          `<div class="split"><div>${ui.plot({
            x: [0, 3],
            y: [-0.5, 3.5],
            xlabel: "t",
            ylabel: "y",
            width: 400,
            height: 240,
            aria: "metingen en model na elke stap",
            series: [...curves, { pts: GN_T.map((t, i) => [t, GN_Y[i]]), color: "var(--warm)", marker: true, r: 4.5, noLine: true, label: "metingen" }],
          })}</div><div>${ui.plot({
            x: [0, K],
            y: [1e-3, 1e8],
            ylog: true,
            xlabel: "stap k",
            ylabel: "kwadratensom",
            width: 400,
            height: 240,
            aria: "kwadratensom per stap",
            series: [{ pts: path.map((c, k) => [k, Math.min(Math.max(ss(c), 1e-3), 1e8)]), color: ok ? "var(--accent)" : "var(--hot)", width: 2, marker: true, r: 3 }],
          })}</div></div>` +
          stepTable(["k", "c₁⁽ᵏ⁾", "c₂⁽ᵏ⁾", "kwadratensom"], rows, rows.length - 1, "iteraties van Gauss-Newton") +
          noteP(note, hit);
      };
      const sl = ui.slider(ctl, { label: "c₂⁽⁰⁾", min: -1, max: 4, step: 0.25, value: 1, fmt: (v) => nl(v, 2) }, draw);
      answerBtn(ctl, "toon het antwoord", () => setSlider(sl, 2.25));
      draw(1);
    }
    add(
      root,
      tex`<div class="prose"><p><b>Wat je leert.</b> Tot \(c_2^{(0)}=2.25\) vindt de methode in drie tot zeven stappen dezelfde fit, \(c\approx(2.018,\ 1.212)\). Vanaf \(c_2^{(0)}=2.5\) is het model bij de start zo plat dat de eerste stap veel te groot is. Dan wordt \(c_2\) negatief en convergeert de methode niet meer. Gauss-Newton heeft dus een goede startwaarde nodig.</p></div>`,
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
