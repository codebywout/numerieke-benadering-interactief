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
      tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Een lineair kleinste-kwadratenprobleem kan je in één keer oplossen. Dat deed je in hoofdstuk 2 met een QR-factorisatie. Hangt het model niet-lineair af van de parameters, dan gaat dat niet meer.</p>
<p>Gauss-Newton maakt er toch telkens een lineair probleem van. Je hebt een schatting van de parameters. Rond die schatting benader je het model door zijn raakvlak, zoals je een kromme rond een punt benadert door haar raaklijn. Voor die lineaire benadering los je het kleinste-kwadratenprobleem op. De oplossing is je nieuwe schatting. Zo ga je verder tot de schattingen niet meer veranderen.</p>

<h2>Niet-lineaire kleinste kwadraten</h2>
<p>In Voorbeeld 2.10 vereffenden we meetgegevens \(\{(t_i,y_i)\}_{i=1}^m\) met een lineaire combinatie van \(n\) basisfuncties, met \(n\lt m\). Dat gaf een overgedetermineerd stelsel \(Ax=b\) met \(A\in\mathbb R^{m\times n}\).</p>
<p>Stel nu dat het model op een niet-lineaire manier afhangt van de parameters \(c_1,\dots,c_n\). Noem \(g(t_i,c_1,\dots,c_n)\) de voorspelling van \(y_i\). Om de parameters te bepalen, minimaliseer je opnieuw de som van de kwadraten van de afwijkingen.</p>
$$\min_{c_1,\dots,c_n}\sum_{i=1}^m\big(y_i-g(t_i,c_1,\dots,c_n)\big)^2$$
<p>Dat is een speciaal geval van het optimalisatieprobleem</p>
$$\min_c\|F(c)\|_2^2 , \tag{11.20}$$
<p>met \(F:\mathbb R^n\to\mathbb R^m\) en \(m\gt n\). Voor het vereffenen is \(c=[c_1\ \cdots\ c_n]^T\) en</p>
$$F(c)=\begin{bmatrix}y_1-g(t_1,c_1,\dots,c_n)\\ \vdots\\ y_m-g(t_m,c_1,\dots,c_n)\end{bmatrix}.$$
<p>Een voorbeeld is het model \(g(t,c)=c_1e^{-c_2t}\) uit Voorbeeld 10.2, met één stof. De parameter \(c_2\) zit in de exponent. Het probleem is dus niet-lineair in \(c_2\).</p>

<h2>De methode</h2>
<p>Je hebt een benadering \(c^{(k-1)}\) van een oplossing van (11.20). Binnen de norm vervang je \(F\) door haar linearisatie rond \(c^{(k-1)}\).</p>
$$F(c)\approx F\big(c^{(k-1)}\big)+J_F\big(c^{(k-1)}\big)\big(c-c^{(k-1)}\big)$$
<p>Hier is \(J_F\) de Jacobiaan van \(F\) uit les 1. Met \(p=c-c^{(k-1)}\) los je dan het volgende probleem op.</p>
$$\min_p\Big\|F\big(c^{(k-1)}\big)+J_F\big(c^{(k-1)}\big)p\Big\|_2^2 \tag{11.21}$$
<p>Noem de oplossing \(p^{(k)}\). Dan stel je \(c^{(k)}=c^{(k-1)}+p^{(k)}\).</p>
<p>Het deelprobleem (11.21) is een lineair kleinste-kwadratenprobleem met \(A=J_F(c^{(k-1)})\) en \(b=-F(c^{(k-1)})\). Je lost het op met de methode van §2.4.2. Convergeert de iteratie, dan kan men aantonen dat de limiet een lokaal minimum van (11.20) is. Een convergentieanalyse valt buiten de cursus.</p>

<h2>Een klein voorbeeld</h2>
<p>Neem \(F(c)=(c_1^2-c_2,\ c_1-1)^T\). Hier is \(m=n=2\). Het minimum is \(c=(1,1)\), want daar is \(F=0\). De Jacobiaan is</p>
$$J_F(c)=\begin{bmatrix}2c_1&-1\\1&0\end{bmatrix}.$$
<p>Start in \(c^{(0)}=(\tfrac12,0)\). Daar is \(F=(\tfrac14,-\tfrac12)\). De Jacobiaan heeft rijen \((1,-1)\) en \((1,0)\). Ze is vierkant en inverteerbaar, dus het minimum van (11.21) is nul, en je lost gewoon \(J_Fp=-F\) op. De tweede rij geeft \(p_1=\tfrac12\). De eerste rij geeft \(p_1-p_2=-\tfrac14\), dus \(p_2=\tfrac34\). Het nieuwe punt is \(c^{(1)}=(1,\tfrac34)\).</p>
<p>Daar is \(F=(\tfrac14,0)\). De norm daalde van \(\tfrac{\sqrt5}4\approx0.56\) naar \(0.25\). De Jacobiaan heeft nu rijen \((2,-1)\) en \((1,0)\). De tweede rij van \(J_Fp=-F\) geeft \(p_1=0\), de eerste \(-p_2=-\tfrac14\). Dus \(p_2=\tfrac14\) en \(c^{(2)}=(1,1)\). Na twee stappen is het minimum bereikt.</p>

<h2>Een exponentieel model fitten</h2>
<p>De speler past de methode toe op het model \(g(t,c)=c_1e^{-c_2t}\). Er zijn zeven metingen op \(t=0,\,0.5,\dots,3\), ongeveer van \(2e^{-1.2t}\) met wat ruis. De residu's zijn \(F_i(c)=y_i-c_1e^{-c_2t_i}\). De Jacobiaan heeft als rij \(i\)</p>
$$\left[\frac{\partial F_i}{\partial c_1}\ \ \frac{\partial F_i}{\partial c_2}\right]=\left[-e^{-c_2t_i}\ \ \ c_1t_ie^{-c_2t_i}\right].$$
<p>Elke stap van de speler lost (11.21) op met deze Jacobiaan. Kies boven de speler een startwaarde. Vanuit \((3,\,0.1)\) convergeert de methode in een vijftal stappen. Vanuit \((1,\,3)\) is de eerste linearisatie een slechte benadering. De eerste stap schiet dan veel te ver, en de iteratie convergeert niet. Daarom zegt de cursus voorzichtig dat de limiet een minimum is als de iteratie convergeert.</p></div>`,
    );
    /* speler: Gauss-Newton op c1·e^{−c2 t} met twee startwaarden */
    {
      const CASES = {
        goed: { t: "start (3, 0.1)", c0: [3, 0.1] },
        slecht: { t: "start (1, 3)", c0: [1, 3] },
      };
      const K = 6,
        runs = {};
      Object.keys(CASES).forEach((k) => (runs[k] = GN_run(CASES[k].c0, K)));
      const box = add(root, '<figure class="fig-plot"></figure>');
      const ctl = add(
        box,
        '<div class="controls" style="margin-bottom:10px"></div>',
      );
      const out = add(box, "<div></div>");
      const host = add(box, "<div></div>");
      let cur = "goed";
      const tt = linspace(0, 3, 121);
      const ss = (c) => GN_F(c).reduce((s, v) => s + v * v, 0);
      const show = (k) => {
        const path = runs[cur],
          kk = Math.min(k, path.length - 1),
          c = path[kk],
          ok = c.every(Number.isFinite) && Math.abs(c[1]) < 50;
        const model = ok
          ? tt.map((t) => [
              t,
              Math.max(-0.5, Math.min(3.5, c[0] * Math.exp(-c[1] * t))),
            ])
          : [];
        const v = ok ? ss(c) : NaN;
        out.innerHTML =
          ui.plot({
            x: [0, 3],
            y: [-0.5, 3.5],
            xlabel: "t",
            ylabel: "y",
            height: 220,
            series: [
              {
                pts: GN_T.map((t, i) => [t, GN_Y[i]]),
                color: "var(--warm)",
                marker: true,
                r: 4,
                noLine: true,
                label: "metingen",
              },
              {
                pts: model,
                color: "var(--accent)",
                width: 2.2,
                label: "model met c⁽ᵏ⁾",
              },
            ],
          }) +
          `<p style="margin:6px 0 0;font-size:14px">Na ${kk} ${kk === 1 ? "stap" : "stappen"} is c = (${nl(c[0], 4)}, ${nl(c[1], 4)}) en is de kwadratensom ${Number.isFinite(v) ? (v > 1e4 ? v.toExponential(2) : nl(v, 4)) : "oneindig"}.</p>`;
      };
      let st = null;
      const build = () => {
        host.innerHTML = "";
        st = ui.stepper(host, K + 1, show, { label: "stap", speed: 1100 });
      };
      ui.select(
        ctl,
        "startwaarde",
        Object.entries(CASES).map(([v, o]) => ({ v, t: o.t })),
        (v) => {
          cur = v;
          build();
        },
      );
      build();
    }
    add(
      root,
      tex`<div class="prose"><p>Vanuit \((3,\,0.1)\) is de kwadratensom na vijf stappen \(0.0039\), met \(c\approx(2.018,\ 1.212)\). Dat is de beste fit bij deze metingen. Ze ligt dicht bij \(2e^{-1.2t}\), waarvan de metingen kwamen. Vanuit \((1,\,3)\) springt \(c_2\) in de eerste stap naar ongeveer \(-3.6\). Het model groeit dan exponentieel, en de kwadratensom wordt enorm.</p></div>`,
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
