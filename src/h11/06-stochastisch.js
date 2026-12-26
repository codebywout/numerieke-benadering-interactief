/* =====================================================================
   Hoofdstuk 11 · stap 6: Optimalisatie bij neurale netwerktraining (§11.5)
   ===================================================================== */

lessons.push({
  id: "h11-stochastisch",
  title: "Optimalisatie bij neurale netwerktraining",
  lead: "Een netwerk train je met steilste afdaling. Bij miljoenen trainingspunten is één stap dan heel duur. Schat de gradiënt daarom met één punt of een klein groepje punten.",
  build(root) {
    /* simulatie: een rechte c₀ + c₁x fitten aan 40 punten, 15 epochs, met m = 1, 5 en 40 */
    const N = 40,
      r0 = rng(21),
      xd = Array.from({ length: N }, () => 2 * r0() - 1),
      yd = xd.map((x) => 0.5 + 1.5 * x + 0.3 * gauss(r0));
    const cost = (c) => xd.reduce((q, x, i) => q + (yd[i] - c[0] - c[1] * x) ** 2, 0) / N;
    const grad = (c, idx) => {
      let g0 = 0,
        g1 = 0;
      idx.forEach((i) => {
        const e = c[0] + c[1] * xd[i] - yd[i];
        g0 += 2 * e;
        g1 += 2 * e * xd[i];
      });
      return [g0 / idx.length, g1 / idx.length];
    };
    const sx = xd.reduce((a, b) => a + b, 0) / N,
      sy = yd.reduce((a, b) => a + b, 0) / N,
      sxx = xd.reduce((a, x) => a + (x - sx) ** 2, 0),
      sxy = xd.reduce((a, x, i) => a + (x - sx) * (yd[i] - sy), 0);
    const opt = [sy - (sxy / sxx) * sx, sxy / sxx],
      fopt = cost(opt);
    const E = 15,
      eta = 0.1,
      all = [...Array(N).keys()],
      MS = [1, 5, 40];
    const run = (bs, seed) => {
      const r = rng(seed);
      let c = [-1.5, -1];
      const path = [c.slice()];
      for (let e = 1; e <= E; e++) {
        const perm = all.slice();
        for (let i = N - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          [perm[i], perm[j]] = [perm[j], perm[i]];
        }
        for (let s = 0; s < N; s += bs) {
          const g = grad(c, perm.slice(s, s + bs));
          c = [c[0] - eta * g[0], c[1] - eta * g[1]];
          path.push(c.slice());
        }
      }
      return path;
    };
    const runs = MS.map((m, i) => run(m, [5, 8, 12][i]));
    /* verwijzing met de figuur zelf in de uitlegballon */
    const fig103 = `<span class="term" style="white-space:nowrap" tabindex="0" role="button" aria-label="Figuur 10.3: toon de figuur">Figuur 10.3<span class="tip" hidden>${ui.netwerk([2, 2, 3, 2]).replaceAll("stroke:var(--line)", "stroke:var(--muted)")}<span style="display:block;text-align:center;margin-top:4px">16 gewichten (lijnen) + 7 biases = <b>23</b><br>Laag 1 is de invoer en heeft geen bias.</span></span></span>`;
    /* één epoch met 12 punten: elk kader is één stap */
    const epoch = () => {
      let t = '<svg viewBox="0 0 560 132" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="één epoch met 12 punten: 1, 3 of 12 stappen">';
      [["alle 12 samen", 12, "1 precieze stap", "var(--ok)"], ["groepjes van 4", 4, "3 stappen", "var(--accent)"], ["punt per punt", 1, "12 ruwe stappen", "var(--warm)"]].forEach(([naam, m, st, kl], i) => {
        const y = 24 + i * 42, X = (j) => 132 + j * 25;
        t += `<text x="4" y="${y + 4}" style="font-size:13px;fill:var(--ink)">${naam}</text>`;
        for (let j = 0; j < 12; j += m) t += `<rect x="${X(j) - 10}" y="${y - 13}" width="${(m - 1) * 25 + 20}" height="26" rx="7" style="fill:none;stroke:${kl};stroke-width:1.8"/>`;
        for (let j = 0; j < 12; j++) t += `<circle cx="${X(j)}" cy="${y}" r="4.5" style="fill:${kl}"/>`;
        t += `<text x="556" y="${y + 4}" text-anchor="end" style="font-size:13px;font-weight:700;fill:${kl}">${st}</text>`;
      });
      return t + "</svg>";
    };
    /* stappen op f(t) = t² vanuit t = 3, zonder assen: enkel het dal, de sprongen en het minimum */
    const parabool = (eta, stappen, titel, kleur, onder) => {
      const X = (t) => 110 + 22 * t, Y = (t) => 148 - 6.6 * t * t, ts = [3], id = "h11lr" + String(eta).replace(".", "");
      for (let k = 0; k < stappen; k++) ts.push(ts[k] * (1 - 2 * eta));
      const sprong = ts.slice(1).map((t, k) => {
        const x1 = X(ts[k]), y1 = Y(ts[k]), dx = X(t) - x1, dy = Y(t) - y1, d = Math.hypot(dx, dy), pijl = d > 26, q = pijl ? (d - 6) / d : 1;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1 + q * dx).toFixed(1)}" y2="${(y1 + q * dy).toFixed(1)}" style="stroke:${kleur};stroke-width:2.2"${pijl ? ` marker-end="url(#${id})"` : ""}/>`;
      }).join("");
      const T = (x, y, t, kl, an) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:13px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
      return `<div style="text-align:center;font-size:14.5px;line-height:1.45"><b style="color:${kleur}">${titel}</b><svg viewBox="0 0 220 176" style="width:100%;max-width:260px;display:block;margin:4px auto" role="img" aria-label="${titel}: ${ts.map((t) => nl(t, 2)).join(", ")}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs><polyline points="${linspace(-4.55, 4.55, 61).map((t) => `${X(t).toFixed(1)},${Y(t).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>${sprong}${ts.slice(1).map((t) => `<circle cx="${X(t).toFixed(1)}" cy="${Y(t).toFixed(1)}" r="4" style="fill:${kleur}"/>`).join("")}<circle cx="${X(0)}" cy="${Y(0)}" r="3.5" style="fill:var(--muted)"/><circle cx="${X(3)}" cy="${Y(3)}" r="5" style="fill:var(--ink)"/>${T(X(3) + 9, Y(3) + 6, "start", "var(--ink)", "start")}${T(X(0), 169, "minimum", "var(--muted)", "middle")}</svg>${onder}</div>`;
    };
    /* drie gradiënten (1,4), (4,0), (1,−1) en hun gemiddelde (2,1), schaal 40 per eenheid */
    const gemiddelde = () => {
      const O = [90, 176], pijl = (g, kl, w) => `<line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + 40 * g[0]}" y2="${O[1] - 40 * g[1]}" style="stroke:${kl};stroke-width:${w}" marker-end="url(#h11gm)"/>`,
        T = (x, y, t, kl) => `<text x="${x}" y="${y}" style="font-size:14px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
      return `<svg viewBox="0 0 340 232" style="width:100%;max-width:360px;display:block;margin:0 auto" role="img" aria-label="de gradiënten van drie punten en hun gemiddelde"><defs><marker id="h11gm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>${[[1, 4], [4, 0], [1, -1]].map((g) => pijl(g, "var(--muted)", 2)).join("")}${pijl([2, 1], "var(--accent)", 4)}<circle cx="${O[0]}" cy="${O[1]}" r="4" style="fill:var(--ink)"/>${T(138, 26, "punt 1", "var(--muted)")}${T(258, 181, "punt 2", "var(--muted)")}${T(138, 224, "punt 3", "var(--muted)")}${T(178, 134, "gemiddelde", "var(--accent)")}</svg>`;
    };
    /* vier trekkingen uit de punten 1 tot 4, met en zonder teruglegging */
    const trekking = () => {
      const T = (x, y, t, kl, an = "start") => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${kl}">${t}</text>`;
      return '<svg viewBox="0 0 560 108" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="met teruglegging: 3, 1, 3, 4, dus 3 dubbel en 2 nooit; zonder teruglegging: 2, 4, 1, 3, elk punt één keer">'
        + [["met teruglegging", [3, 1, 3, 4], "3 dubbel, 2 nooit", "var(--warm)"], ["zonder teruglegging", [2, 4, 1, 3], "elk punt één keer", "var(--ok)"]].map(([naam, rij, gevolg, kl], i) => {
          const y = 26 + i * 54;
          return T(4, y + 5, naam, "var(--ink)") + rij.map((n, k) => {
            const vet = i === 1 || n === 3;
            return `<circle cx="${190 + k * 50}" cy="${y}" r="17" style="fill:none;stroke:${vet ? kl : "var(--muted)"};stroke-width:${vet ? 2.2 : 1.4}"/>` + T(190 + k * 50, y + 5, n, "var(--ink)", "middle");
          }).join("") + T(556, y + 5, gevolg, kl, "end");
        }).join("") + "</svg>";
    };
    /* 12 punten in willekeurige volgorde, verdeeld in 3 mini-batches van 4 */
    const batches = () => {
      const T = (x, y, t, kl, fs = 13) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${fs}px;font-weight:600;fill:${kl}">${t}</text>`;
      return '<svg viewBox="0 0 560 84" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="12 punten verdeeld in 3 mini-batches van 4, elke mini-batch is één stap">'
        + [[5, 2, 9, 11], [7, 12, 1, 4], [10, 3, 8, 6]].map((rij, b) => {
          const x = 4 + b * 188;
          return `<rect x="${x}" y="4" width="176" height="48" rx="10" style="fill:none;stroke:var(--accent);stroke-width:2"/>` + rij.map((n, k) => `<circle cx="${x + 28 + k * 40}" cy="28" r="15" style="fill:none;stroke:var(--muted);stroke-width:1.4"/>` + T(x + 28 + k * 40, 32.5, n, "var(--ink)")).join("") + T(x + 88, 76, `stap ${b + 1}`, "var(--accent)", 14);
        }).join("") + "</svg>";
    };
    /* pad van (c₀, c₁) over de hoogtelijnen van de kost, zonder assen */
    const pad3 = (i, naam, kl, onder) => {
      const X = (a) => 30 + ((a + 2) / 3.6) * 184, Y = (b) => 6 + ((0.25 - b) / 3.6) * 184 + 96,
        T = (p, dy, t, kleur) => `<text x="${X(p[0]).toFixed(1)}" y="${(Y(p[1]) + dy).toFixed(1)}" text-anchor="middle" style="font-size:12.5px;font-weight:600;fill:${kleur};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
      return `<div style="text-align:center;font-size:14.5px;line-height:1.45"><b style="color:${kl}">${naam}</b>${contourSVG({
        f: (a, b) => cost([a, b]), x: [-2, 1.6], yc: 0.25, W: 220, H: 220, levels: levelsFor(fopt, cost([-1.5, -1]) * 1.2, 6),
        paths: [{ pts: runs[i], color: kl, width: 1.6, marker: i === 2 }],
        points: [{ at: [-1.5, -1], color: "var(--ink)" }, { at: opt, color: "var(--ok)", r: 4.5 }], aria: "pad met " + naam.toLowerCase(),
      }).replace(/<text[\s\S]*?<\/text>/g, "").replace('viewBox="0 0 220 220"', 'viewBox="29 5 186 194"').replace("</svg>", T([-1.5, -1], 20, "start", "var(--ink)") + T(opt, -14, "minimum", "var(--ok)") + "</svg>")}${onder}</div>`;
    };
    /* C₁ = ½(c − 1)², C₂ = ½(c − 3)², η = ½: volledige gradiënt en om beurt één punt */
    const vol = [0], om = [0];
    for (let k = 0; k < 10; k++) {
      vol.push(vol[k] - 0.5 * (vol[k] - 2));
      om.push(om[k] - 0.5 * (om[k] - (k % 2 ? 3 : 1)));
    }
    /* c per stap: alle punten samen gaat naar 2, om beurt één punt blijft rond 2 schommelen */
    const slinger = () => {
      const X = (k) => 40 + 36 * k, Y = (c) => 190 - 56 * c,
        T = (x, y, t, kl, an = "start") => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`,
        streep = (c, kl, w, d) => `<line x1="${X(0)}" x2="${X(10) + 8}" y1="${Y(c)}" y2="${Y(c)}" style="stroke:${kl};stroke-width:${w}${d ? `;stroke-dasharray:${d}` : ""}"/>`,
        pad = (v, kl) => `<polyline points="${v.map((c, k) => `${X(k)},${Y(c).toFixed(1)}`).join(" ")}" style="fill:none;stroke:${kl};stroke-width:2.2"/>` + v.map((c, k) => `<circle cx="${X(k)}" cy="${Y(c).toFixed(1)}" r="3.6" style="fill:${kl}"/>`).join("");
      return `<svg viewBox="0 0 540 214" style="width:100%;max-width:600px;display:block;margin:0 auto" role="img" aria-label="met alle punten gaat c naar 2, met één punt per stap blijft c rond 2 schommelen">${streep(1, "var(--line)", 1.4, "4 4")}${streep(3, "var(--line)", 1.4, "4 4")}${streep(2, "var(--ok)", 1.6)}${pad(vol, "var(--accent)")}${pad(om, "var(--warm)")}<circle cx="${X(0)}" cy="${Y(0)}" r="5" style="fill:var(--ink)"/>`
        + T(X(10) + 16, Y(3) + 5, "punt 2 wil 3", "var(--muted)") + T(X(10) + 16, Y(2) + 5, "minimum 2", "var(--ok)") + T(X(10) + 16, Y(1) + 5, "punt 1 wil 1", "var(--muted)") + T(X(0) + 10, Y(0) + 5, "start", "var(--ink)")
        + T(X(4) + 6, Y(2.42), "één punt per stap", "var(--warm)") + T(X(1) - 8, Y(1.2), "alle punten", "var(--accent)", "end") + T(X(10), 210, "stap →", "var(--muted)", "end") + "</svg>";
    };
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>Je traint een netwerk met 12 trainingspunten. Elk punt geeft een eigen gradiënt: die zegt hoe je de gewichten best aanpast voor dat ene punt. De gradiënt van de kost is het <b>gemiddelde van die 12</b>.</p>
<p>Je hoeft niet op alle 12 te wachten voor je een stap zet. Met hetzelfde rekenwerk kan je kiezen (elk kader is één stap):</p><figure class="fig-plot">${epoch()}</figure>
<p><b>Minder punten per stap: minder precies, maar meer stappen.</b> Bij een miljoen punten is dat een groot verschil: anders moet je ze allemaal langs voor één stap.</p>
<h2>Steilste afdaling op de kost</h2>
<p>Zet alle gewichten en biases in één vector \(c\in\mathbb R^n\). Voor het netwerk van ${fig103} is \(n=23\). De kost (10.14) heet dan \(\mathrm{Kost}(c)\), met \(\mathrm{Kost}:\mathbb R^n\to\mathbb R\). Bij diepe netwerken gebruikt men vooral steilste afdaling, of varianten daarop:</p>$$c^{(k+1)}=c^{(k)}-\eta\,\nabla\mathrm{Kost}\big(c^{(k)}\big) \tag{11.22}$$
<ul><li>\(\eta\) is een kleine, vaste stapgrootte: de <b>learning rate</b> of leersnelheid. Je doet dus geen lijnzoeken.</li>
<li>Je stopt bij een stopcriterium, of na een maximaal aantal iteraties.</li>
<li>De gradiënt bereken je efficiënt met <b>backpropagation</b>: de kettingregel, van achter naar voor door het netwerk. De cursus legt dat niet verder uit.</li></ul>
<h2>Hoe groot mag de learning rate zijn?</h2>
<p>De learning rate \(\eta\) bepaalt hoe groot je stappen zijn. Te klein, en het gaat traag. Te groot, en je springt steeds verder van het minimum weg. Bekijk het op \(f(t)=t^2\), met minimum \(t=0\) en start \(t=3\).</p>
<p>De helling is \(f'(t)=2t\), dus in de start \(6\). Met \(\eta=0.25\) is de eerste stap:</p>
$$t=3-0.25\cdot6=1.5$$
<p>Zo ga je verder, telkens met de helling in je nieuwe punt:</p><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px 12px">${parabool(0.05, 5, "η = 0.05, te klein", "var(--warm)", "3 → 2.7 → 2.43 → …<br>elke stap × 0.9")}${parabool(0.25, 4, "η = 0.25, goed", "var(--ok)", "3 → 1.5 → 0.75 → …<br>elke stap × 0.5")}${parabool(1.1, 2, "η = 1.1, te groot", "var(--hot)", "3 → −3.6 → 4.32 → …<br>elke stap × (−1.2)")}</div></figure>
<p>Je vermenigvuldigt \(t\) dus telkens met hetzelfde getal. Dat zie je ook in de formule:</p>
$$t-\eta\cdot2t=(1-2\eta)\,t$$
<p>Je komt enkel dichter bij \(0\) als die factor tussen \(-1\) en \(1\) ligt. Hier is dat voor \(0\lt\eta\lt1\).</p>
<p><b>Bij een netwerk</b> ken je die grens niet, want ze hangt af van hoe steil het dal is. Daar probeer je \(\eta\) dus uit.</p>
<h2>De gradiënt is een gemiddelde</h2>
<p><b>Elk trainingspunt heeft een eigen fout.</b> Stel dat het netwerk \((0.9,\ 0.2)\) geeft, terwijl het \((1,\ 0)\) moest zijn. De fout is dan het kwadraat van de afstand: \(0.1^2+0.2^2=0.05\). Voor trainingspunt \(x^{\{i\}}\) schrijf je dat zo:</p>
$$C_{x^{\{i\}}}=\big\|\underbrace{y(x^{\{i\}})}_{\text{wat het moest zijn}}-\underbrace{a^{[L]}(x^{\{i\}})}_{\text{wat het netwerk geeft}}\big\|_2^2 \tag{11.23}$$
<p><b>Elk punt heeft dus ook een eigen gradiënt</b>, en de gradiënt van de kost is het gemiddelde ervan. Bijvoorbeeld met 3 punten en 2 parameters:</p><figure class="fig-plot">${gemiddelde()}</figure>
$$\frac13\left(\begin{bmatrix}1\\4\end{bmatrix}+\begin{bmatrix}4\\0\end{bmatrix}+\begin{bmatrix}1\\-1\end{bmatrix}\right)=\begin{bmatrix}2\\1\end{bmatrix}$$
<p>Met \(N\) punten wordt dat:</p>
$$\nabla\mathrm{Kost}(c)=\frac1N\sum_{i=1}^N\nabla C_{x^{\{i\}}}(c) \tag{11.24}$$
<p><b>Dat is duur.</b> Bij een miljoen punten bereken je een miljoen gradiënten voor één enkele stap.</p>
<h2>De stochastische gradiëntmethode</h2>
<p>Wacht niet op het gemiddelde. Neem de gradiënt van <b>één willekeurig punt</b> en zet meteen een stap:</p><ol><li>Kies een willekeurig geheel getal \(i\) uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk \(c\) bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{i\}}}\big(c^{(k)}\big). \tag{11.25}$$</li></ol>
<p>Een stap is nu \(N\) keer goedkoper. Maar je volgt telkens maar één punt, en dat trekt niet altijd de goede kant op.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Eén parameter \(c\) en twee trainingspunten. Punt 1 wil \(c=1\), punt 2 wil \(c=3\):</p>
$$C_1(c)=\tfrac12(c-1)^2,\qquad C_2(c)=\tfrac12(c-3)^2$$
<p>De kost is het gemiddelde, met minimum ertussen: \(c^*=2\). Start in \(c=0\) met \(\eta=\tfrac12\).</p>
<h4>1. Met alle punten</h4>
<p>De gradiënten zijn \(c-1\) en \(c-3\), met gemiddelde \(c-2\). De eerste stap is</p>
$$0-\tfrac12\,(0-2)=1 .$$
<p>Je staat dan halfweg naar \(2\). Elke stap halveert de afstand opnieuw: \(0,\ 1,\ 1.5,\ 1.75,\ \dots\)</p>
<h4>2. Met één punt per stap</h4>
<p>Nu ga je telkens halfweg naar wat <b>dat ene punt</b> wil. Neem voor het gemak om beurt punt 1 en punt 2:</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">stap</th><th>punt</th><th>berekening</th><th>afstand tot \(2\)</th></tr></thead><tbody>
<tr><td style="text-align:left">1</td><td>1</td><td>\(0-\tfrac12(0-1)=0.5\)</td><td>\(1.5\)</td></tr>
<tr><td style="text-align:left">2</td><td>2</td><td>\(0.5-\tfrac12(0.5-3)=1.75\)</td><td>\(0.25\)</td></tr>
<tr><td style="text-align:left">3</td><td>1</td><td>\(1.75-\tfrac12(1.75-1)=1.375\)</td><td style="color:var(--hot)">\(0.625\), verder weg</td></tr></tbody></table></div>
<p>In stap 3 trekt punt 1 je terug naar \(1\), weg van het minimum.</p>
<h4>3. Vergelijk</h4><figure class="fig-plot">${slinger()}</figure>
<p><b>Besluit.</b> Met één punt per stap kom je snel in de buurt van het minimum, maar met een vaste \(\eta\) blijf je eromheen schommelen.</p></div><div class="prose">
<p>De kost daalt dus niet gegarandeerd in elke stap, zelfs niet met een kleine \(\eta\). Daarom zegt de cursus stochastische <b>gradiënt</b>, en niet stochastische steilste <b>afdaling</b>.</p>
<h2>Met of zonder teruglegging</h2>
<p>In elke stap trek je één punt, zoals een genummerd balletje uit een zak. Leg je het daarna terug of niet? Vier stappen met \(N=4\) punten:</p><figure class="fig-plot">${trekking()}</figure>
<p><b>Met teruglegging</b> is elk punt in elke stap even waarschijnlijk. Zo werkt (11.25). Je kan een punt dus dubbel trekken en een ander overslaan.</p>
<p><b>Zonder teruglegging</b> komt elk punt precies één keer aan de beurt. Die \(N\) stappen samen heten een <b>epoch</b>:</p><ol><li>Zet de indices \(\{1,2,3,\dots,N\}\) in een willekeurige volgorde \(\{k_1,k_2,k_3,\dots,k_N\}\). In de figuur is dat \(\{2,4,1,3\}\).</li>
<li>Doorloop ze in die volgorde. Voor \(i=1\) tot \(N\):
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big) \tag{11.26}$$</li></ol>
<h2>Mini-batches</h2>
<p>Eén punt per stap is goedkoop maar ruw. Alle punten samen is precies maar duur. Het compromis is het gemiddelde over <b>een klein groepje</b> punten, een <b>mini-batch</b>.</p>
<p>Trek je bijvoorbeeld de punten 5, 2, 9 en 11, dan is de stap:</p>
$$c-\eta\cdot\tfrac14\big(\nabla C_{x^{\{5\}}}+\nabla C_{x^{\{2\}}}+\nabla C_{x^{\{9\}}}+\nabla C_{x^{\{11\}}}\big)$$
<p>In het algemeen, met \(m\) punten per stap en \(m\) veel kleiner dan \(N\):</p><ol><li>Kies \(m\) indices \(k_1,k_2,\dots,k_m\) uniform en willekeurig uit \(\{1,2,3,\dots,N\}\).</li>
<li>Werk bij met
$$c^{(k+1)}=c^{(k)}-\eta\,\frac1m\sum_{i=1}^m\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.27}$$</li></ol>
<p><b>Ook dit kan zonder teruglegging.</b> Verdeel alle punten willekeurig in groepjes en doorloop die na elkaar. Met \(N=12\) punten en \(m=4\):</p><figure class="fig-plot">${batches()}</figure>
<p>Na 3 stappen is elk punt één keer gebruikt. Algemeen is \(N=Km\): je hebt \(K\) mini-batches, dus een epoch telt \(K\) stappen.</p>
<h2>De drie vergeleken</h2>
<p>Je past een rechte \(c_0+c_1x\) aan 40 punten aan. Elke methode mag <b>600 gradiënten</b> berekenen, dus elk punt 15 keer gebruiken. Het rekenwerk is dan gelijk, maar het aantal stappen niet:</p></div><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px 12px">${pad3(0, "Eén punt", "var(--warm)", "<b>600 stappen</b><br>snel bij het minimum,<br>maar blijft schommelen")}${pad3(1, "Groepjes van 5", "var(--accent)", "<b>120 stappen</b><br>komt aan en<br>schommelt weinig")}${pad3(2, "Alle 40 punten", "var(--ink)", "<b>15 stappen</b><br>geen geschommel,<br>maar nog niet aangekomen")}</div></figure><div class="prose">
<p><b>De mini-batch combineert het beste van beide:</b> genoeg stappen om aan te komen, en elke stap is precies genoeg om weinig te schommelen.</p>
<h2>Keuzes in de praktijk</h2>
<p>Het netwerk leert zijn gewichten en biases zelf. De instellingen van de training kies jij. Ze heten <b>hyperparameters</b>:</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">keuze</th><th style="text-align:left">te klein</th><th style="text-align:left">te groot</th></tr></thead><tbody>
<tr><td style="text-align:left">learning rate \(\eta\)</td><td style="text-align:left">traag</td><td style="text-align:left">springt weg</td></tr>
<tr><td style="text-align:left">grootte \(m\) van de mini-batch</td><td style="text-align:left">schommelt</td><td style="text-align:left">weinig stappen</td></tr></tbody></table></div>
<p>Je kiest ook of je de punten met of zonder teruglegging trekt.</p>
<p><b>Hoe kies je?</b></p>
<ul><li><b>Kijk naar je computer.</b> Die bepaalt vaak welke \(m\) en welke manier van trekken het vlotst rekenen.</li>
<li><b>Probeer uit.</b> Train met verschillende combinaties en hou de beste.</li>
<li><b>Pas aan tijdens het trainen</b>, bijvoorbeeld \(\eta\), om sneller te convergeren.</li></ul></div>`,
    );
    ui.quiz(root, {
      q: "Je hebt \\(N=10^6\\) trainingspunten en gebruikt mini-batches van \\(m=100\\) zonder teruglegging. Hoeveel keer werk je \\(c\\) bij in één epoch?",
      opts: ["\\(1\\)", "\\(100\\)", "\\(10^4\\)", "\\(10^6\\)"],
      correct: 2,
      why: "Een epoch doorloopt elk trainingspunt één keer, verdeeld over \\(K=N/m=10^4\\) mini-batches. Elke mini-batch geeft één stap (11.27).",
    });
  },
});
