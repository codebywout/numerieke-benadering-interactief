/* =====================================================================
   Hoofdstuk 8 · stap 1: PageRank (§8.1)
   ===================================================================== */
const PR_GRAPHS = {
  vb81: { t: 'Voorbeeld 8.1 (6 pagina\'s)', n: 6, E: [[0, 1], [0, 2], [2, 0], [2, 1], [2, 4], [3, 4], [3, 5], [4, 3], [4, 5], [5, 3]],
    pos: [[0.05, 0.25], [0.4, 0.02], [0.18, 0.95], [0.95, 0.55], [0.6, 0.98], [0.8, 0.05]] },
  drie: { t: 'Drie pagina\'s', n: 3, E: [[0, 1], [1, 0], [1, 2], [2, 0]], pos: [[0.1, 0.5], [0.9, 0.15], [0.9, 0.85]] },
  dangl: { t: 'Drie pagina\'s, 3 dangling', n: 3, E: [[0, 1], [1, 0], [1, 2]], pos: [[0.1, 0.5], [0.9, 0.15], [0.9, 0.85]] },
  ster: { t: 'Ster: alles wijst naar 1', n: 5, E: [[1, 0], [2, 0], [3, 0], [4, 0], [0, 1]], pos: [[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.9, 0.9], [0.1, 0.9]] },
};
/* Â uit de lijst van links (rij i = uitgaande links van pagina i) */
function googleMatrix(n, E, alpha) {
  const A = Array.from({ length: n }, () => new Array(n).fill(0));
  E.forEach(([i, j]) => { A[i][j] = 1; });
  return A.map(r => { const s = r.reduce((a, b) => a + b, 0); return r.map(v => (1 - alpha) * (s ? v / s : 1 / n) + alpha / n); });
}
const prStep = (Ah, p) => p.map((_, j) => Ah.reduce((s, r, i) => s + r[j] * p[i], 0)); // Âᵀp

lessons.push({
  id: 'h8-pagerank', title: 'PageRank',
  lead: 'Welke webpagina is belangrijk? Schrijf het web als een matrix van kansen, maak die een beetje "zachter", en de scores zijn de eigenvector bij eigenwaarde 1. De methode van de machten berekent hem.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het web als matrix</h2>
<p>Crawlers brengen in kaart welke pagina's naar welke verwijzen. Elke pagina \(P_i\) is een knoop; er is een pijl van \(i\) naar \(j\) als \(P_i\) een link naar \(P_j\) bevat. Met \(N_i\) het aantal links op \(P_i\) is</p>
$$A_{ij}=\begin{cases}1/N_i&\text{als }P_i\text{ naar }P_j\text{ linkt},\\0&\text{anders},\end{cases}$$
<p>een gewogen verbindingsmatrix. Ze heeft ook een <b>Markov</b>-interpretatie: rij \(i\) geeft de kansen waarmee een surfer die willekeurig op links klikt van \(P_i\) naar elke andere pagina gaat.</p>
<p><b>Voorbeeld 8.1</b> (zes pagina's, uit [LM05]; zie de demo onderaan):</p>
$$A=\begin{bmatrix}0&\frac12&\frac12&0&0&0\\0&0&0&0&0&0\\\frac13&\frac13&0&0&\frac13&0\\0&0&0&0&\frac12&\frac12\\0&0&0&\frac12&0&\frac12\\0&0&0&1&0&0\end{bmatrix}. \tag{8.1}$$
<p>Rij 1: vanuit pagina 1 kom je met kans 50% op pagina 2 en 50% op pagina 3. Rij 2 is nul: pagina 2 heeft geen links (een <b>dangling node</b>).</p></div>`);
    add(root, B('voorbeeld', ': een Markov-matrix op drie pagina\'s', tex`<p><b>Gegeven.</b> Links \(1\to2\), \(2\to1\), \(2\to3\), \(3\to1\).</p>
<p>Pagina 1 heeft één link (kans 1), pagina 2 twee (elk \(\tfrac12\)), pagina 3 één:</p>
$$A=\begin{bmatrix}0&1&0\\\frac12&0&\frac12\\1&0&0\end{bmatrix}.$$
<p><b>Besluit.</b> Elke rij met minstens één link is een kansverdeling (som 1). Een nulrij, zoals rij 2 van (8.1), breekt die interpretatie.</p>`));

    add(root, tex`<div class="prose"><h2>De scores</h2>
<p>We zoeken een score \(r(P_i)\ge0\) per pagina, volgens drie principes:</p>
<ul><li>veel pagina's die naar \(P_i\) verwijzen: goed voor \(P_i\);</li>
<li>een verwijzende pagina met een hoge score: goed voor \(P_i\);</li>
<li>een verwijzende pagina met weinig links: goed voor \(P_i\) (de "stem" wordt niet verdund).</li></ul>
<p>Dat geeft, met \(B_i\) de pagina's die naar \(P_i\) verwijzen,</p>
$$r(P_i)\approx\sum_{j\in B_i}\frac{r(P_j)}{N_j},\qquad i=1,\dots,N. \tag{8.2}$$
<p>Met de <b>PageRank-vector</b> \(\Pi=[r(P_1)\ \cdots\ r(P_N)]^T\) is dat \(\Pi^T\approx\Pi^TA\), of</p>
$$A^T\Pi\approx\Pi. \tag{8.3}$$
<p>Waarom \(\approx\)? Elke score hangt af van de andere, en met gelijkheid kan het stelsel inconsistent zijn of enkel de nuloplossing hebben. Twee kleine aanpassingen van \(A\) lossen dat op.</p>
<ol><li><b>Dangling nodes.</b> \(\tilde A\) ontstaat uit \(A\) door elke nulrij te vervangen door \(\tfrac1N\mathbf 1^T\): een pagina zonder links krijgt virtuele links naar alle pagina's. Nu zijn alle elementen \(\ge0\) en alle rijsommen 1: \(\tilde A\) is <b>rij-stochastisch</b>.</li>
<li><b>Teleportatie.</b> Met een kleine \(\alpha\in(0,1)\):
$$\hat A=(1-\alpha)\tilde A+\alpha\,\frac1N\mathbf 1\mathbf 1^T.$$
Dat zijn virtuele links met een klein gewicht tussen elk paar pagina's: de surfer springt met kans \(\alpha\) naar een willekeurige pagina. \(\hat A\) blijft rij-stochastisch en wordt bovendien <b>irreduceerbaar</b>: de graaf is <b>sterk geconnecteerd</b> (elke knoop bereikt elke andere, met de richting van de pijlen), of equivalent, geen permutatie maakt er een blok-driehoeksmatrix van met meer dan één diagonaalblok.</li></ol></div>`);
    add(root, B('stelling', ' 8.1.1', tex`<p>Als \(\hat A\) een irreduceerbare rij-stochastische matrix is, dan is de dominante eigenwaarde enkelvoudig en gelijk aan 1. De bijhorende eigenvector van \(\hat A^T\) kan zo gekozen worden dat alle elementen \(\ge0\) zijn.</p>`));
    add(root, tex`<div class="prose"><p>PageRank vervangt (8.3) daarom door</p>
$$\hat A^T\Pi=1\cdot\Pi. \tag{8.4}$$
<p>\(\hat A\) en \(\hat A^T\) hebben dezelfde eigenwaarden, dus de stelling garandeert dat (8.4) een oplossing heeft, uniek op een schaalfactor na, met elementen van hetzelfde teken. Die kan je dus ordenen. Het is een eigenvector bij de <b>dominante</b> eigenwaarde, en die berekent men met (varianten van) de <b>methode van de machten</b> (§9.1.1). Men noemt (8.4) wel "het grootste eigenwaardeprobleem ter wereld".</p>
<p>In de praktijk vorm je \(\hat A\) (vol!) nooit. Is \(\mathbf 1^T\Pi=1\), dan is</p>
$$\hat A^T\Pi=(1-\alpha)\tilde A^T\Pi+\frac\alpha N\mathbf 1,$$
<p>en \(\tilde A^T\Pi\) is een product met de ijle linkmatrix plus een correctie voor de dangling nodes. De convergentiefactor van de methode van de machten is \(|\lambda_2|/|\lambda_1|=|\lambda_2|\), en men kan aantonen dat \(|\lambda_2|\le1-\alpha\): een grotere \(\alpha\) convergeert sneller, maar verandert de ranking meer.</p></div>`);
    add(root, B('opmerking', ' 8.1', tex`<p>Zie \(\hat A\) als transitiematrix van een Markovketen. Dan is \(\Pi\), genormaliseerd met de 1-norm, een <b>stationaire verdeling</b>: een kansverdeling over de knopen die niet verandert in de (discrete) tijd. \(\Pi_i\) is de fractie van de tijd die een eindeloos surfende gebruiker op pagina \(i\) doorbrengt.</p>`));
    add(root, B('voorbeeld', ': dangling node en teleportatie op 2×2', tex`<p><b>Gegeven.</b> Eén link \(1\to2\) (rij 2 dangling), \(N=2\), \(\alpha=\tfrac12\).</p>
<h4>1. Dangling node</h4>
<p>Rij 2 wordt \((\tfrac12,\tfrac12)\): \(\tilde A\) heeft rijen \((0,1)\) en \((\tfrac12,\tfrac12)\).</p>
<h4>2. Teleportatie</h4>
<p>\(\hat A=\tfrac12\tilde A+\tfrac12\cdot\tfrac12\mathbf 1\mathbf 1^T\) heeft rijen \((\tfrac14,\tfrac34)\) en \((\tfrac12,\tfrac12)\). Elke rij sommeert tot 1.</p>
<h4>3. Oplossen</h4>
<p>De eerste vergelijking van \(\hat A^T\Pi=\Pi\): \(\tfrac14\Pi_1+\tfrac12\Pi_2=\Pi_1\), dus \(\Pi_2=\tfrac32\Pi_1\). Met \(\Pi_1+\Pi_2=1\): \(\Pi=(\tfrac25,\tfrac35)^T\).</p>
<h4>4. Rechts of links?</h4>
<p>\(\hat A\mathbf 1=(\tfrac14+\tfrac34,\ \tfrac12+\tfrac12)^T=\mathbf 1\): elke rij-stochastische matrix heeft de <b>rechter</b>-eigenvector \(\mathbf 1\) bij \(\lambda=1\). Die zegt niets. De scores zitten in de eigenvector van \(\hat A^T\), de <b>linker</b>-eigenvector van \(\hat A\).</p>
<p><b>Besluit.</b> Pagina 2 krijgt de enige echte link en de hoogste score.</p>`));
    add(root, B('voorbeeld', ' 8.2: de zes pagina\'s', tex`<p><b>Gegeven.</b> \(A\) uit (8.1), \(\alpha=0.1\), \(N=6\).</p>
<h4>1. Dangling node</h4>
<p>Rij 2 van \(\tilde A\) wordt \((\tfrac16,\dots,\tfrac16)\); de andere rijen blijven.</p>
<h4>2. Eén element met de hand</h4>
<p>\(\hat A_{12}=(1-\alpha)\tilde A_{12}+\dfrac\alpha N\) \(=0.9\cdot\tfrac12+\tfrac{0.1}6\) \(=\tfrac{27}{60}+\tfrac1{60}=\tfrac7{15}\). Een nul van \(\tilde A\) wordt \(\tfrac{\alpha}{N}=\tfrac1{60}\); een \(\tfrac13\) wordt \(\tfrac{18}{60}+\tfrac1{60}=\tfrac{19}{60}\); de 1 in rij 6 wordt \(\tfrac{54}{60}+\tfrac1{60}=\tfrac{11}{12}\).</p>
<h4>3. PageRank-vector</h4>
<p>De eigenvector van \(\hat A^T\) bij eigenwaarde 1, met som 1:</p>
$$\Pi\approx(0.037,\ 0.054,\ 0.042,\ 0.375,\ 0.206,\ 0.286)^T.$$
<h4>4. Een zoekopdracht</h4>
<p>Term 1 staat op pagina's 1, 4, 6; term 2 op 1, 3. Volgens \(\Pi\) toont de zoekmachine: pagina 4, 6, 3, 1.</p>
<p><b>Besluit.</b> Pagina's 4, 5, 6 verwijzen enkel naar elkaar: wie daar binnenkomt, raakt er enkel uit door te teleporteren. Ze krijgen samen 87% van de score.</p>`));
    add(root, B('letop', ': eigenvector van Âᵀ', tex`<p>De cursus spreekt bij Voorbeeld 8.2 over "de dominante eigenvector van \(\hat A\)". Bedoeld is die van \(\hat A^T\), zoals in (8.4): de dominante eigenvector van \(\hat A\) zelf is \(\mathbf 1\).</p>`));
    add(root, B('voorbeeld', ': zuivere teleportatie', tex`<p><b>Gegeven.</b> \(\hat A=\tfrac1N\mathbf 1\mathbf 1^T\) (\(\alpha=1\), geen links).</p>
<p>\(\hat A^T=\hat A\) en \(\Pi=\mathbf 1/N\) voldoet. \(\hat A\) heeft rang 1, dus alle andere eigenwaarden zijn 0: de methode van de machten convergeert in één stap.</p>
<p><b>Besluit.</b> Zonder netwerkstructuur is de ranking uniform.</p>`));

    const d = ui.demo(root, 'PageRank', 'De methode van de machten op Âᵀ',
      tex`Start met \(\Pi_0=\mathbf 1/N\) en herhaal \(\Pi_{k+1}=\hat A^T\Pi_k\). De oppervlakte van elke knoop is evenredig met zijn score. Met \(\alpha=0\) zie je waarom teleportatie nodig is.`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    let g = 'vb81', alpha = 0.1, k = 3;
    const draw = () => {
      const G = PR_GRAPHS[g], Ah = googleMatrix(G.n, G.E, alpha);
      let p = new Array(G.n).fill(1 / G.n); const hist = [p];
      for (let i = 0; i < 400; i++) { p = prStep(Ah, p); hist.push(p); }
      const pi = hist[400], pk = hist[Math.min(k, 400)];
      const err = hist.slice(0, 41).map((q, i) => [i, Math.max(q.reduce((s, v, j) => s + Math.abs(v - pi[j]), 0), 1e-16)]);
      const order = pi.map((v, i) => i).sort((a, b) => pi[b] - pi[a]);
      out.innerHTML = `<div class="split"><div>${drawGraph({ pos: G.pos, edges: G.E, directed: true, r: i => 9 + 40 * Math.sqrt(pk[i]), aria: 'webgraaf' })}<p class="caption">knoopgrootte ∝ √Π${SUBk(k)}</p></div>`
        + `<div>${bars(pk, { max: Math.max(...pi, ...pk), aria: 'scores' })}<p class="caption">Π${SUBk(k)} per pagina</p></div></div>`
        + ui.plot({ x: [0, 40], y: [1e-16, 2], ylog: true, xlabel: 'k', ylabel: '‖Πₖ − Π‖₁', height: 170,
          series: [{ pts: err, color: 'var(--accent)', marker: true, r: 2, label: 'fout' }, { pts: err.map(([i]) => [i, Math.max((1 - alpha) ** i, 1e-16)]), color: 'var(--hot)', dash: '4 3', label: '(1 − α)ᵏ' }, { pts: [[k, 1e-16], [k, 2]], color: 'var(--muted)', dash: '2 4' }] })
        + `<div class="readout"><span class="chip"><b>ranking</b>${order.map(i => i + 1).join(' › ')}</span><span class="chip"><b>Π</b>(${pi.map(v => nl(v, 3)).join(', ')})</span></div>`;
    };
    const SUBk = n => String(n).replace(/\d/g, q => '₀₁₂₃₄₅₆₇₈₉'[q]);
    ui.select(c, 'graaf', Object.keys(PR_GRAPHS).map(v => ({ v, t: PR_GRAPHS[v].t })), v => { g = v; draw(); }, 'vb81');
    ui.slider(c, { label: 'teleportatie α', min: 0, max: 0.6, step: 0.01, value: 0.1, fmt: v => nl(v, 2) }, v => { alpha = v; draw(); });
    ui.slider(c, { label: 'iteratie k', min: 0, max: 40, step: 1, value: 3 }, v => { k = v; draw(); });
    draw();
    ui.info(d, 'Bij Voorbeeld 8.1 en α = 0.1 krijg je de vector van Voorbeeld 8.2. Zet α op 0: pagina\'s 1, 2, 3 krijgen score 0, want wie in {4, 5, 6} belandt, komt er nooit meer uit. De rode lijn (1 − α)ᵏ is een bovengrens voor de convergentiesnelheid; de echte |λ₂| kan kleiner zijn. Bij de ster met α = 0 springt de surfer eeuwig heen en weer: de fout daalt niet (periodieke keten, |λ₂| = 1).');
    ui.quiz(root, { q: 'Waarom zoekt PageRank een eigenvector van Âᵀ en niet van Â?',
      opts: ['Omdat Â niet vierkant is', 'Omdat de rechter-eigenvector van Â bij 1 altijd 𝟙 is', 'Omdat Âᵀ symmetrisch is'], correct: 1,
      why: 'Â is rij-stochastisch, dus Â𝟙 = 𝟙 voor elk web: die vector bevat geen informatie. (8.2) zegt Πᵀ ≈ ΠᵀA: de score komt binnen langs de kolommen, dus is Π een linker-eigenvector van Â.' });
  },
  kern: [
    tex`\(A_{ij}=1/N_i\) als \(P_i\to P_j\); scores \(\Pi\) met \(A^T\Pi\approx\Pi\) (8.3).`,
    tex`\(\tilde A\): nulrijen \(\to\tfrac1N\mathbf 1^T\) (rij-stochastisch); \(\hat A=(1-\alpha)\tilde A+\tfrac\alpha N\mathbf 1\mathbf 1^T\) (irreduceerbaar).`,
    tex`Stelling 8.1.1: dominante eigenwaarde 1, enkelvoudig, eigenvector \(\ge0\). Los \(\hat A^T\Pi=\Pi\) (8.4) op met de methode van de machten.`,
    tex`Genormaliseerde \(\Pi\) = stationaire verdeling van de Markovketen.`,
  ],
  oefen: [
    { t: 'reken', q: tex`<p>Links \(1\to2\), \(2\to1\), \(2\to3\); pagina 3 heeft geen links. Bouw \(A\), \(\tilde A\) en \(\hat A\) met \(\alpha=\tfrac15\) en los \(\hat A^T\Pi=\Pi\) op met \(\Pi_1+\Pi_2+\Pi_3=1\).</p>`,
      a: tex`<p>\(A\): rijen \((0,1,0)\), \((\tfrac12,0,\tfrac12)\), \((0,0,0)\). \(\tilde A\): rij 3 wordt \((\tfrac13,\tfrac13,\tfrac13)\). \(\hat A=\tfrac45\tilde A+\tfrac1{15}\mathbf 1\mathbf 1^T\) heeft rijen \(\tfrac1{15}(1,13,1)\), \(\tfrac1{15}(7,1,7)\), \(\tfrac13(1,1,1)\). Door de symmetrie tussen 1 en 3 is \(\Pi_1=\Pi_3\). De tweede vergelijking: \(\tfrac{13}{15}\Pi_1+\tfrac1{15}\Pi_2+\tfrac13\Pi_3=\Pi_2\), dus \(\tfrac{18}{15}\Pi_1=\tfrac{14}{15}\Pi_2\), \(\Pi_2=\tfrac97\Pi_1\). Met som 1: \(\Pi=(\tfrac7{23},\tfrac9{23},\tfrac7{23})\) \(\approx(0.304,0.391,0.304)\).</p>` },
    { t: 'reken', q: tex`<p>Bereken in Voorbeeld 8.2 het element \(\hat A_{35}\) en \(\hat A_{64}\).</p>`,
      a: tex`<p>\(\hat A_{35}=0.9\cdot\tfrac13+\tfrac{0.1}6\) \(=\tfrac{18}{60}+\tfrac1{60}=\tfrac{19}{60}\). \(\hat A_{64}=0.9\cdot1+\tfrac1{60}=\tfrac{55}{60}=\tfrac{11}{12}\).</p>` },
    { t: 'begrip', q: tex`<p>Wat loopt er mis als je (8.3) met \(A\) zelf (zonder aanpassingen) oplost voor Voorbeeld 8.1?</p>`,
      a: tex`<p>Rij 2 is nul, dus \(A\) is niet stochastisch: \(\mathbf 1^TA^T\Pi\ne\mathbf 1^T\Pi\) en er hoeft geen eigenwaarde 1 te zijn. Zelfs na de dangling-fix is \(\tilde A\) reduceerbaar: \(\{4,5,6\}\) is gesloten, zodat pagina's 1, 2, 3 score 0 krijgen. Pas met teleportatie is \(\hat A\) irreduceerbaar en is de positieve oplossing uniek.</p>` },
    { t: 'examen', q: tex`<p>Beschrijf het PageRank-algoritme: de matrix, de twee aanpassingen en hun reden, het eigenwaardeprobleem en hoe je het oplost.</p>`,
      a: tex`<p>\(A_{ij}=1/N_i\) bij een link \(i\to j\). Principes (8.2) geven \(A^T\Pi\approx\Pi\). (1) Nulrijen vervangen door \(\tfrac1N\mathbf 1^T\): \(\tilde A\) rij-stochastisch. (2) \(\hat A=(1-\alpha)\tilde A+\tfrac\alpha N\mathbf 1\mathbf 1^T\): irreduceerbaar. Stelling 8.1.1: eigenwaarde 1 is dominant en enkelvoudig, met een niet-negatieve eigenvector van \(\hat A^T\). Los \(\hat A^T\Pi=\Pi\) op met de methode van de machten, zonder \(\hat A\) te vormen: \(\Pi\leftarrow(1-\alpha)\tilde A^T\Pi+\tfrac\alpha N\mathbf 1\). Convergentie met factor \(|\lambda_2|\le1-\alpha\).</p>` },
  ],
});
