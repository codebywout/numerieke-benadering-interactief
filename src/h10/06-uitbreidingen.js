/* =====================================================================
   Hoofdstuk 10 · stap 6: Uitbreidingen, CNN's en regularisatie (§10.3)
   ===================================================================== */

/* de filter [1 −1] schuift over x; het venster staat op de sprong */
const H10_filter = () => {
  const x = [1, 1, 1, 5, 5, 5], C = 52, X = (k) => 70 + k * C;
  const vak = (px, py, t, kleur, dik) =>
    `<rect x="${px}" y="${py}" width="${C}" height="40" style="fill:var(--surface);stroke:${kleur};stroke-width:${dik}"/><text x="${px + C / 2}" y="${py + 26}" text-anchor="middle" style="fill:var(--ink);font-size:15px;font-family:var(--font-mono)">${t}</text>`;
  let h = H10_tekst(35, 46, "x") + H10_tekst(35, 156, "Dx");
  x.forEach((v, k) => (h += vak(X(k), 20, v, "var(--line)", 1.5)));
  x.slice(1).forEach((v, k) => (h += vak(X(k) + C / 2, 130, String(x[k] - v).replace("-", "−"), "var(--line)", 1.5)));
  h += vak(X(2), 20, 1, "var(--accent)", 3) + vak(X(3), 20, 5, "var(--accent)", 3) + vak(X(2) + C / 2, 130, "−4", "var(--accent)", 3);
  [[2, "· 1", -1], [3, "· (−1)", 1]].forEach(([k, t, r]) => {
    h += `<line x1="${X(k) + C / 2}" y1="62" x2="${X(3) + r * 6}" y2="127" style="stroke:var(--accent);stroke-width:2"/>` + H10_tekst(X(k) + C / 2 + r * 26, 98, t, "var(--accent)");
  });
  return H10_svg(420, 180, "de filter met gewichten 1 en −1 schuift over x en geeft enkel op de sprong een waarde die niet nul is, namelijk −4", h);
};

/* randen in een beeld van 0 en 1: verschil met de rechterbuur en met de onderbuur */
const H10_randen = () => {
  const N = 6, c = 27, beeld = (r, k) => (r >= 1 && r <= 4 && k >= 2 && k <= 4 ? 1 : 0);
  const paneel = (px, rijen, kol, f, t1, t2) => {
    let h = "";
    for (let r = 0; r < rijen; r++) for (let k = 0; k < kol; k++) {
      const v = f(r, k), X = px + k * c, Y = 30 + r * c;
      h += `<rect x="${X}" y="${Y}" width="${c}" height="${c}" style="fill:${v ? (v > 0 ? "var(--accent)" : "var(--warm)") : "var(--surface)"};fill-opacity:${v ? 0.55 : 1};stroke:var(--line);stroke-width:1"/>`
        + `<text x="${X + c / 2}" y="${Y + 18}" text-anchor="middle" style="fill:${v ? "var(--ink)" : "var(--muted)"};font-size:12.5px;font-family:var(--font-mono)">${String(v).replace("-", "−")}</text>`;
    }
    return h + H10_tekst(px + (kol * c) / 2, 18, t1) + H10_tekst(px + (kol * c) / 2, 214, t2);
  };
  const kader = (px, r, k, b, h) => `<rect x="${px + k * c}" y="${30 + r * c}" width="${b * c}" height="${h * c}" style="fill:none;stroke:var(--hot);stroke-width:3"/>`;
  return H10_svg(570, 222, "een beeld met een blok enen; het verschil met de rechterbuur geeft de staande randen, het verschil met de onderbuur de liggende randen",
    paneel(6, N, N, beeld, "beeld", "")
    + paneel(210, N, N - 1, (r, k) => beeld(r, k) - beeld(r, k + 1), "min rechterbuur", "staande randen")
    + paneel(402, N - 1, N, (r, k) => beeld(r, k) - beeld(r + 1, k), "min onderbuur", "liggende randen")
    + kader(6, 2, 1, 2, 1) + kader(210, 2, 1, 1, 1));
};

/* kost = fout + straf voor twee netwerken, met λ/N = 0.01 */
const H10_straf = () => {
  const M = 270, X0 = 150, H = 34;
  const rij = (y, t1, t2, fout, straf) => {
    const blok = (x, v, kleur) => v ? `<rect x="${x}" y="${y}" width="${v * M}" height="${H}" style="fill:${kleur};fill-opacity:.55;stroke:${kleur};stroke-width:1.5"/><text x="${x + (v * M) / 2}" y="${y + 22}" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-family:var(--font-mono)">${v.toFixed(2)}</text>` : "";
    return H10_tekst(70, y + 14, t1, "var(--ink)") + H10_tekst(70, y + 31, t2)
      + blok(X0, fout, "var(--accent)") + blok(X0 + fout * M, straf, "var(--warm)")
      + H10_tekst(X0 + (fout + straf) * M + 46, y + 22, "kost " + (fout + straf).toFixed(2), "var(--ink)");
  };
  const legende = (x, kleur, t) => `<rect x="${x}" y="122" width="13" height="13" style="fill:${kleur};fill-opacity:.55;stroke:${kleur}"/><text x="${x + 20}" y="133" style="fill:var(--muted);font-size:13px">${t}</text>`;
  return H10_svg(520, 142, "netwerk 1 met gewichten 6 en 8 heeft kost 1.00, netwerk 2 met gewichten 3 en 4 heeft kost 0.45",
    rij(8, "netwerk 1", "gewichten 6 en 8", 0, 1) + rij(62, "netwerk 2", "gewichten 3 en 4", 0.2, 0.25)
    + legende(X0, "var(--accent)", "fout op de data") + legende(X0 + 140, "var(--warm)", "straf"));
};

lessons.push({
  id: "h10-uitbreidingen",
  title: "Uitbreidingen, CNN's en regularisatie",
  lead: "Twee manieren om een neuraal netwerk beter te maken. Een convolutioneel netwerk heeft veel minder gewichten nodig. Regularisatie houdt de gewichten klein, zodat het netwerk beter veralgemeent.",
  build(root) {
    const sw = (w) => Array.from({ length: 201 }, (_, i) => -0.3 + i * 0.003).map((x) => [x, sigm(w * x)]);
    /* twee bijna gelijke punten; de rode balk is het verschil in uitvoer */
    const sprong = (w, kleur, titel) => {
      const a = sigm(-0.05 * w), b = sigm(0.05 * w);
      return `<div style="text-align:center;font-size:13.5px"><b>${titel}</b><br><span style="color:var(--hot)">verschil ${(b - a).toFixed(2)}</span>${ui.plot({
        x: [-0.3, 0.3], y: [0, 1.05], xlabel: "x", height: 200, aria: titel + ": het verschil in uitvoer tussen twee bijna gelijke punten",
        series: [
          { pts: sw(w), color: kleur },
          { pts: [[0.05, a], [0.05, b]], color: "var(--hot)", width: 4 },
          { pts: [[-0.05, a], [0.05, a]], color: "var(--hot)", width: 1.2, dash: "4 3" },
          { pts: [[-0.05, a], [0.05, b]], color: kleur, marker: true, r: 5, noLine: true },
        ],
      })}</div>`;
    };
    add(
      root,
      tex`<div class="prose"><h2>Het probleem: beelden zijn te groot</h2>
<p>Een kleurenbeeld van \(200\times200\) pixels heeft per pixel een rode, groene en blauwe waarde. De invoer is dus een vector met</p>
$$200\cdot200\cdot3=120\,000$$
<p>getallen. In een gewone laag heeft elk neuron een gewicht per invoer. Dan heeft <b>één</b> neuron van laag 2 al \(120\,000\) gewichten, en \(W^{[2]}\) heeft \(120\,000\) kolommen. Dat is onhaalbaar.</p>
<h2>Het idee: een kleine filter die schuift</h2>
<p>Een <b>convolutioneel neuraal netwerk</b> (CNN) gebruikt een kleine <b>filter</b>, of kernel, met maar enkele gewichten. Die schuift over de invoer en doet overal dezelfde berekening.</p></div><div class="voorbeeld vb"><p><b>Gegeven.</b> \(x=[1\ \ 1\ \ 1\ \ 5\ \ 5\ \ 5]^T\) en de filter met gewichten \(1\) en \(-1\).</p>
<h4>1. Schuif de filter over \(x\)</h4>
<p>Op elke plaats bereken je \(1\cdot x_k-1\cdot x_{k+1}\), het verschil tussen twee buren.</p><figure class="fig-plot">${H10_filter()}</figure>
<h4>2. Schrijf het als matrix</h4>
$$D=\begin{bmatrix}1&-1&&&&\\&1&-1&&&\\&&1&-1&&\\&&&1&-1&\\&&&&1&-1\end{bmatrix}\in\mathbb R^{5\times6} \tag{10.15}$$
<p>Elke rij bevat dezelfde twee gewichten, telkens één plaats verder. De rest is nul.</p>
<p><b>Besluit.</b> \(Dx=[0\ \ 0\ \ {-4}\ \ 0\ \ 0]^T\). De filter reageert enkel waar \(x\) springt.</p></div><div class="prose">
<p>Een CNN is dus een gewoon netwerk met een speciale \(W\): bijna overal nul, en met telkens dezelfde gewichten.</p>
<h2>In een beeld vindt de filter randen</h2>
<p>Een beeld is een rooster van getallen. Hier is \(1\) een blok, en \(0\) de achtergrond. Schuif dezelfde filter \([1\ \ {-1}]\) over elke rij: elke pixel min zijn rechterbuur.</p><figure class="fig-plot">${H10_randen()}</figure>
<ul>
<li><b>Geen rand:</b> twee buren zijn gelijk, dus het verschil is \(0\).</li>
<li><b>Wel een rand:</b> twee buren verschillen, dus je krijgt \(1\) of \(-1\). In het rode kader is dat \(0-1=-1\).</li>
<li><b>Andere richting:</b> schuif je de filter over de kolommen, dan vind je de liggende randen.</li>
</ul>
<p>Hier kozen we de gewichten \(1\) en \(-1\) zelf. In een CNN leg je enkel de grootte van de filter vast, en <b>leert het netwerk de gewichten</b> tijdens het trainen. Zo kan het ook filters vinden die reageren op krommen of kleurvlekken.</p>
<h2>Hoeveel gewichten spaar je uit?</h2></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Het kleurenbeeld van \(200\times200\) pixels, en 32 filters van \(3\times3\) pixels.</p>
<h4>1. Met filters</h4>
<p>Elke filter kijkt naar de 3 kleuren tegelijk, en heeft dus \(3\cdot3\cdot3=27\) gewichten.</p>
$$32\cdot27=864\ \text{gewichten}$$
<h4>2. Met 32 gewone neuronen</h4>
$$32\cdot120\,000=3\,840\,000\ \text{gewichten}$$
<p><b>Besluit.</b> Met filters heb je ruim 4000 keer minder gewichten. Voor een groter beeld blijven het er \(864\), want de filter schuift gewoon verder.</p></div><div class="prose">
<h2>Waarom "convolutioneel"?</h2>
<p>Zo'n schuivende filter is een <b>convolutie</b>. Voor \(x\in\mathbb R^p\) en een filter \(g_{1-p},\dots,g_{p-1}\) is component \(k\)</p>
$$y_k=\sum_{n=1}^{p}x_n\,g_{k-n}.$$
<p>In het voorbeeld is \(g_0=1\), \(g_{-1}=-1\), en al de rest nul. Enkel \(n=k\) en \(n=k+1\) blijven over:</p>
$$y_k=x_k\,g_0+x_{k+1}\,g_{-1}=x_k-x_{k+1}$$
<p>Voor beelden bestaat hetzelfde in meer dimensies. Het beeld is dan een driedimensionale tensor (hoogte, breedte, kleur) en de filter een kleine tensor. Zulke producten kan je heel snel berekenen met snelle transformaties.</p>
<h2>Overfitting vermijden met regularisatie</h2>
<p><b>Overfitting</b>: het netwerk volgt de trainingspunten perfect, maar werkt slecht op nieuwe punten. Vaak zijn de gewichten dan te groot.</p>
<h3>Groot gewicht, grote sprong</h3>
<p>Neem twee bijna gelijke punten, \(x=-0.05\) en \(x=0.05\). Hoeveel verschilt de uitvoer?</p><figure class="fig-plot"><div class="split"><div>${sprong(1, "var(--accent)", "klein gewicht, σ(x)")}</div><div>${sprong(50, "var(--warm)", "groot gewicht, σ(50x)")}</div></div></figure>
<p>Met een groot gewicht kan een nieuw punt, vlak naast een trainingspunt, dus een heel ander antwoord krijgen.</p>
<h3>De oplossing: een straf op de gewichten</h3>
<p>Tel bij de kost een straf op: \(\tfrac\lambda N\) keer de som van de kwadraten van alle gewichten. Met \(\tfrac\lambda N=0.01\):</p><figure class="fig-plot">${H10_straf()}</figure>
<p>Netwerk 1 maakt geen fout, maar krijgt een zware straf. <b>Netwerk 2 wint</b>: een kleine fout, met kleinere gewichten. In formulevorm:</p>
$$\mathrm{Kost}=\underbrace{\frac1N\sum_{i=1}^{N}\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2}_{\text{fout op de data}}+\underbrace{\frac{\lambda}{N}\sum_{l=2}^{L}\big\|W^{[l]}\big\|_2^2}_{\text{straf}} \tag{10.16}$$
<ul>
<li>\(\lambda\gt0\) is de <b>regularisatieparameter</b>: hoe groter, hoe zwaarder de straf.</li>
<li>\(\|W^{[l]}\|_2^2\) is hier de som van de kwadraten van alle gewichten in laag \(l\) (Frobeniusnorm).</li>
<li>Biases krijgen meestal geen straf: ze maken de sigmoïde niet steiler.</li>
</ul>
<h2>Het effect van \(\lambda\)</h2>
<p>Hier is een groter netwerk, met lagen van \(2\), \(6\), \(6\) en \(2\) neuronen, drie keer getraind op de elf punten van Figuur 10.5. \(\|W\|\) is de wortel uit de som van de kwadraten van alle gewichten.</p><figure class="fig-plot"><div class="h10-reg" style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px"></div></figure>
<p>Hoe groter \(\lambda\), hoe kleiner de gewichten. Is \(\lambda\) te groot, dan geeft het netwerk een punt op. Je kiest \(\lambda\) best met validatiedata, zoals in hoofdstuk 7.</p></div>`,
    );
    {
      const host = root.querySelector(".h10-reg");
      const X = NN_X.concat([NN_EXTRA]),
        L = NN_LAB.concat([1]),
        Y = L.map((l) => (l === 0 ? [1, 0] : [0, 1]));
      [0, 0.004, 0.007].forEach((lam) => {
        const p = NN.train([2, 6, 6, 2], 2, X, Y, 3000, 3000, 0.05, lam).at(
          -1,
        ).p;
        const w = Math.sqrt(p.W.flat(2).reduce((u, q) => u + q * q, 0));
        const pts = X.map((x, k) => {
          const F = NN.out(p, x);
          return [x[0], x[1], L[k], F[0] > F[1] === (L[k] === 0)];
        });
        const ok = pts.filter((q) => q[3]).length;
        add(
          host,
          `<div style="flex:1 1 150px;max-width:200px;text-align:center">${NN_region(p, pts, 300, 30)}<div style="font-size:13px">λ = ${lam}<br>‖W‖ = ${w.toFixed(1)}, ${ok} van ${X.length} juist</div></div>`,
        );
      });
    }
    add(
      root,
      P(tex`<p>De strafterm voegt aan de gradiënt één eenvoudige term toe:</p>$$\frac{\partial\,\mathrm{Kost}}{\partial W^{[l]}}=\frac{\partial\,\mathrm{Kost}_{\text{data}}}{\partial W^{[l]}}+\frac{2\lambda}{N}\,W^{[l]}$$
<p>Een gradiëntstap met stapgrootte \(\alpha\) wordt dan</p>
$$W\leftarrow\Big(1-\frac{2\alpha\lambda}{N}\Big)W-\alpha\,\nabla_{\!W}\mathrm{Kost}_{\text{data}} .$$
<p>Met \(\alpha=0.1\), \(\lambda=0.5\) en \(N=10\) is de factor \(0.99\). Elke stap maakt alle gewichten dus eerst \(1\%\) kleiner, en doet daarna de gewone stap. Dat kost bijna niets extra.</p>`, "Wat verandert er aan een gradiëntstap?"),
    );
    ui.quiz(root, {
      q: "Een convolutielaag past 16 filters van \\(5\\times5\\) toe op een grijswaardenbeeld met 1 kanaal. Hoeveel gewichten heeft die laag, zonder biases?",
      opts: ["\\(16\\)", "\\(400\\)", "\\(1200\\)"],
      correct: 1,
      why: "Elke filter heeft \\(5\\cdot5\\cdot1=25\\) gewichten, en 16 filters geven \\(16\\cdot25=400\\). Het aantal hangt niet af van de grootte van het beeld. Bij een kleurenbeeld zouden het er \\(16\\cdot75=1200\\) zijn.",
    });
  },
});
