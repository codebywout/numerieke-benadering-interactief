/* =====================================================================
   Hoofdstuk 11 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

/* p(λ) = (1 − λ)(1 − λ/5.5)(1 − λ/10): graad 3, met een nulpunt in elk van de 3 groepjes */
const groepjes = (() => {
  const X = (l) => 40 + 44 * l, Y = (p) => 104 - 76 * p, p = (l) => (1 - l) * (1 - l / 5.5) * (1 - l / 10),
    T = (x, y, t, kl, an) => `<text x="${x}" y="${y}" text-anchor="${an}" style="font-size:14px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;
  return `<svg viewBox="0 0 560 172" role="img" aria-label="een veelterm van graad 3 die in 0 de waarde 1 heeft en een nulpunt in elk van de drie groepjes eigenwaarden" style="display:block;width:100%;max-width:560px;height:auto;margin:12px auto"><line x1="${X(0)}" x2="${X(10.7)}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--muted);stroke-width:1.2"/><polyline points="${linspace(0, 10.5, 106).map((l) => `${X(l).toFixed(1)},${Y(p(l)).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--accent);stroke-width:2.4"/>${[1, 5.5, 10].map((c) => [-0.2, -0.1, 0, 0.1, 0.2].map((d) => `<circle cx="${X(c + d).toFixed(1)}" cy="${Y(0)}" r="4" style="fill:var(--warm)"/>`).join("")).join("")}<circle cx="${X(0)}" cy="${Y(1)}" r="5" style="fill:var(--ink)"/>`
    + T(X(0) + 12, Y(1) + 5, "p(0) = 1", "var(--ink)", "start") + T(X(8), Y(0.78), "veelterm van graad 3", "var(--accent)", "middle") + [1, 5.5, 10].map((c, i) => T(X(c) + [12, 22, 6][i], Y(0) + [-12, 24, -12][i], "groepje " + (i + 1), "var(--warm)", i === 1 ? "middle" : "start")).join("") + "</svg>";
})();

lessons.push({
  id: "h11-begrip",
  title: "Begrip toetsen",
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: "Minima en steilste afdaling" },
      { q: String.raw`Voor \(f(x,y)=x^4+y^2\) is \(\nabla f(0,0)=0\) en is de Hessiaan in de oorsprong \(\operatorname{diag}(0,2)\). Wat zegt Stelling 11.1.2 hierover?`,
        opts: [String.raw`De oorsprong is een geïsoleerd lokaal minimum`, String.raw`De oorsprong is een zadelpunt`, String.raw`Niets, want de Hessiaan is niet positief definiet`, String.raw`De oorsprong is een maximum`],
        correct: 2,
        why: String.raw`De stelling geeft een voldoende voorwaarde, een positief definiete Hessiaan. Hier is één eigenwaarde nul, dus de stelling is niet van toepassing. De oorsprong is hier wel een minimum, want \(x^4+y^2\ge0\). Maar voor \(-x^4+y^2\) is de Hessiaan dezelfde, en daar is de oorsprong geen minimum. De Hessiaan alleen beslist het dus niet.` },
      { q: String.raw`Waarom staat bij steilste afdaling met exacte lijnzoek elke stap loodrecht op de vorige?`,
        a: String.raw`Bij een exacte lijnzoek stop je in het minimum van \(F(\alpha)=f(x^{(k-1)}+\alpha p^{(k)})\). Daar is \(F'(\alpha^{(k)})=0\). Volgens de kettingregel is \(F'(\alpha^{(k)})=\nabla f(x^{(k)})^Tp^{(k)}\). De nieuwe gradiënt staat dus loodrecht op de vorige richting. De volgende richting is min die gradiënt, dus ook loodrecht. Bij langgerekte ellipsen geeft dat een zigzagpad dat traag naar het minimum kruipt.` },
      { q: String.raw`Je minimaliseert \(f(t)=t^2\) met \(t\leftarrow t-\eta f'(t)\), vanuit \(t=3\), met learning rate \(\eta=0.75\). Wat gebeurt er?`,
        opts: [String.raw`Je kruipt van één kant naar het minimum`, String.raw`Je springt heen en weer rond 0, maar convergeert toch`, String.raw`Je springt eindeloos tussen 3 en \(-3\)`, String.raw`De methode loopt weg`],
        correct: 1,
        why: String.raw`Een stap geeft \(t\leftarrow t-2\eta t=(1-2\eta)t\). Met \(\eta=0.75\) is de factor \(-0.5\). Het teken wisselt elke stap, maar de grootte halveert. Bij \(\eta=1\) is de factor \(-1\) en blijf je springen. Voor \(\eta\gt1\) loopt de methode weg.` },
      { h: "Toegevoegde gradiënten" },
      { q: String.raw`Waarom convergeren de toegevoegde gradiënten snel als de eigenwaarden van \(A\) in enkele kleine groepjes liggen?`,
        a: String.raw`<b>Omdat één stap een heel groepje tegelijk kan aanpakken.</b> Dat zie je zo:
<ol><li>Splits de startfout in stukken, één per eigenwaarde \(\lambda\) van \(A\).</li>
<li>Na \(k\) stappen is elk stuk vermenigvuldigd met \(\hat p(\lambda)\). Daarbij is \(\hat p\) een veelterm van graad \(k\) met \(\hat p(0)=1\). De methode kiest zelf de beste.</li>
<li>Een veelterm van graad \(k\) heeft \(k\) nulpunten. Ligt er een nulpunt in een groepje, dan is \(\hat p(\lambda)\) klein voor <b>alle</b> eigenwaarden van dat groepje.</li></ol>
Bij 3 groepjes volstaan dus 3 nulpunten om alle stukken klein te maken, na 3 stappen:${groepjes}Zijn er maar \(k\) verschillende eigenwaarden, dan liggen de nulpunten er precies op. De fout is dan nul na \(k\) stappen.` },
      { q: String.raw`Wat probeert een preconditioner \(D\) te bereiken bij het stelsel \((D^{-1}AD^{-T})y=D^{-1}b\)?`,
        opts: [String.raw`Een kleiner stelsel`, String.raw`Eigenwaarden van \(D^{-1}AD^{-T}\) die beter geclusterd zijn dan die van \(A\)`, String.raw`Een matrix die niet meer symmetrisch is`, String.raw`Een andere oplossing \(x\)`],
        correct: 1,
        why: String.raw`Het nieuwe stelsel heeft dezelfde oplossing \(x=D^{-T}y\), en de matrix blijft symmetrisch positief definiet. Zo blijven de toegevoegde gradiënten bruikbaar. Zijn de eigenwaarden van \(D^{-1}AD^{-T}\) beter geclusterd, dan convergeert de methode sneller, zoals volgt uit (11.18).` },
      { h: "Gauss-Newton en stochastische gradiënten" },
      { q: String.raw`Waarom kan Gauss-Newton mislopen als je ver van de oplossing start?`,
        a: String.raw`Elke stap vervangt \(F(c)\) door de linearisatie \(F(c^{(k-1)})+J_F(c^{(k-1)})\,p\) en lost daarvoor een lineair kleinste-kwadratenprobleem op. Die linearisatie is enkel goed dicht bij \(c^{(k-1)}\). Ver van de oplossing kan de stap \(p\) veel te ver schieten, naar een punt waar de kwadratensom groter is. Daarom heb je een goede startwaarde nodig. Bij \(g(t,c)=c_1e^{-c_2t}\) kan je die bijvoorbeeld uit een log-fit halen.` },
      { q: String.raw`Bij de stochastische gradiëntmethode daalt de kost niet bij elke stap. Waarom niet?`,
        opts: [String.raw`Omdat de learning rate te klein is`, String.raw`Omdat je de gradiënt schat met één punt of een kleine mini-batch, en die richting niet altijd een daalrichting is voor de hele kost`, String.raw`Omdat de kost geen gemiddelde is`, String.raw`Omdat je een exacte lijnzoek doet`],
        correct: 1,
        why: String.raw`De kost is een gemiddelde over alle trainingspunten, en zijn gradiënt dus ook. Een mini-batch geeft een goedkope schatting van dat gemiddelde. Een stap die goed is voor die paar punten, kan de kost op de andere punten even laten stijgen. Gemiddeld over veel stappen daalt de kost wel, tegen een fractie van de rekenkost.` },
    ]);
  },
});
