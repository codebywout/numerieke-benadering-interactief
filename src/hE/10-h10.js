/* =====================================================================
   Examenvragen · hoofdstuk 10: Niet-lineaire benaderingsproblemen
   ===================================================================== */

/* Tekening van het netwerk 2-3-2 (lagen 1, 2, 3) */
function h10Net() {
  const X = [70, 230, 390], H = 220;
  const lagen = [[75, 145], [45, 110, 175], [75, 145]];
  const kleur = ['var(--accent)', 'var(--warm)', 'var(--ok)'];
  let s = '';
  for (let l = 0; l < 2; l++)
    for (const y1 of lagen[l]) for (const y2 of lagen[l + 1])
      s += `<line x1="${X[l]}" y1="${y1}" x2="${X[l + 1]}" y2="${y2}" stroke="var(--muted)" stroke-width="1.3" opacity=".7"/>`;
  lagen.forEach((ys, l) => ys.forEach((y, i) => {
    s += `<circle cx="${X[l]}" cy="${y}" r="17" fill="color-mix(in srgb, ${kleur[l]} 18%, var(--bg, #fff))" stroke="${kleur[l]}" stroke-width="2"/>`;
    s += `<text x="${X[l]}" y="${y + 4.5}" text-anchor="middle" font-size="12.5" fill="currentColor">${l === 0 ? 'x' + (i + 1) : (l === 1 ? 'a' : 'F') + (i + 1)}</text>`;
  }));
  const lab = ['laag 1 · invoer', 'laag 2 · 3 neuronen', 'laag 3 · uitvoer'];
  X.forEach((x, l) => { s += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--muted)">${lab[l]}</text>`; });
  s += `<text x="150" y="20" text-anchor="middle" font-size="12" fill="var(--muted)">W[2], b[2]</text><text x="310" y="20" text-anchor="middle" font-size="12" fill="var(--muted)">W[3], b[3]</text>`;
  return `<figure class="fig-plot"><svg viewBox="0 0 460 ${H}" style="max-width:460px;width:100%;height:auto" role="img" aria-label="neuraal netwerk met 2 invoerneuronen, 3 neuronen in de middelste laag en 2 uitvoerneuronen, elke laag volledig verbonden met de volgende">${s}</svg><figcaption>Elk neuron is verbonden met alle neuronen van de vorige laag.</figcaption></figure>`;
}

examLes({
  id: 'hE-h10',
  title: 'Hoofdstuk 10 · Neurale netwerken',
  lead: 'Eén examenvraag over een klein neuraal netwerk, voorwaartse propagatie en training.',
  vragen: [
    {
      titel: 'Vraag 10.1 · Een diep neuraal netwerk',
      stem: tex`<p>Beschouw een diep neuraal netwerk.</p>`,
      les: [['h10-lagen', 'Lagen en voorwaartse doorgang'], ['h10-trainen', 'Een netwerk trainen'], ['h11-steilste', 'Steilste afdaling'], ['h11-stochastisch', 'Stochastische gradiënt']],
      delen: [
        {
          q: tex`Teken een neuraal netwerk van 3 lagen met 2 inputs, 3 neuronen in de middelste laag en 2 outputs.`,
          a: () => tex`${h10Net()}
<p>Laag 1 is de invoer \(x\in\mathbb R^2\). Laag 2 heeft drie neuronen, laag 3 twee. Elke pijl draagt een gewicht, en elk neuron van laag 2 en 3 heeft een bias.</p>`,
        },
        {
          q: tex`Beschrijf in formulevorm de voorwaartse propagatie door dit netwerk. Let erop dat de dimensies van alle objecten duidelijk te benoemen zijn.`,
          a: tex`<h4>1. Laag per laag</h4>
<p>Elke laag past een affiene afbeelding toe en daarna de activatiefunctie \(\sigma\), element per element (10.10),</p>
$$\begin{aligned}a^{[1]}&=x\in\mathbb R^2,\\a^{[2]}&=\sigma\bigl(W^{[2]}a^{[1]}+b^{[2]}\bigr)\in\mathbb R^3,\\a^{[3]}&=\sigma\bigl(W^{[3]}a^{[2]}+b^{[3]}\bigr)\in\mathbb R^2.\end{aligned}$$
<p>Samen is dat</p>
$$F(x)=\sigma\Bigl(W^{[3]}\,\sigma\bigl(W^{[2]}x+b^{[2]}\bigr)+b^{[3]}\Bigr).$$
<h4>2. Dimensies</h4>
<p>De dimensies volgen uit het aantal neuronen. \(W^{[l]}\) heeft een rij per neuron van laag \(l\) en een kolom per neuron van laag \(l-1\).</p>
<div class="scroll-x"><table class="tbl"><thead><tr><th style="text-align:left;font-family:inherit">object</th><th>dimensie</th><th>parameters</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">\(W^{[2]}\)</td><td>\(3\times2\)</td><td>6</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(b^{[2]}\)</td><td>\(3\times1\)</td><td>3</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(W^{[3]}\)</td><td>\(2\times3\)</td><td>6</td></tr>
<tr><td style="text-align:left;font-family:inherit">\(b^{[3]}\)</td><td>\(2\times1\)</td><td>2</td></tr>
<tr><td style="text-align:left;font-family:inherit">totaal</td><td></td><td>17</td></tr></tbody></table></div>
<p>Er zijn dus 17 parameters, samen in een vector \(c\in\mathbb R^{17}\). Als activatiefunctie gebruikt de cursus de sigmoïde \(\sigma(z)=1/(1+e^{-z})\), met afgeleide \(\sigma'(z)=\sigma(z)\bigl(1-\sigma(z)\bigr)\) (10.9).</p>`,
        },
        {
          q: tex`Met welke methode zou je dit neuraal netwerk trainen als je heel veel datapunten ter beschikking hebt? Leg uit welke hyperparameters (methodeparameters) je nog moet kiezen.`,
          a: tex`<h4>1. De kostfunctie</h4>
<p>Trainen betekent de 17 parameters zo kiezen dat de kostfunctie minimaal is,</p>
$$\text{Kost}(c)=\frac1N\sum_{i=1}^{N}\frac12\big\|y(x^{\{i\}})-a^{[3]}(x^{\{i\}})\big\|_2^2. \tag{10.14}$$
<p>Dat is een niet-lineair kleinste-kwadratenprobleem. De basismethode is steilste afdaling,</p>
$$c^{(k+1)}=c^{(k)}-\eta\,\nabla\text{Kost}\big(c^{(k)}\big). \tag{11.22}$$
<h4>2. Stochastische gradiënt</h4>
<p>Bij heel veel datapunten kost één gradiënt een doorgang door alle \(N\) punten. Daarom gebruik je de stochastische gradiëntmethode. Je neemt in elke stap een willekeurige mini-batch van \(m\ll N\) punten,</p>
$$c^{(k+1)}=c^{(k)}-\eta\,\frac1m\sum_{i=1}^m\nabla C_{x^{\{k_i\}}}\big(c^{(k)}\big). \tag{11.27}$$
<h4>3. Hyperparameters</h4>
<ul><li>De leersnelheid \(\eta\), eventueel afnemend tijdens de training.</li>
<li>De grootte \(m\) van een mini-batch, en of je trekt met of zonder teruglegging.</li>
<li>Het aantal iteraties of epochs, of een stopcriterium.</li>
<li>De beginwaarden van de gewichten, meestal willekeurig klein.</li>
<li>Bij regularisatie ook \(\lambda\) uit (10.16).</li></ul>
<p>De architectuur zelf, het aantal lagen, neuronen en de activatiefunctie, is ook een keuze, maar die ligt hier vast.</p>`,
        },
        {
          q: tex`Wat is backpropagation en waarom wordt het zo vaak gebruikt?`,
          a: tex`<h4>1. Wat het is</h4>
<p>Backpropagation is een efficiënte manier om de gradiënt van de kost naar alle gewichten en biases te berekenen. Het is de kettingregel, systematisch toegepast van de uitvoer naar de invoer. Je doorloopt een gelineariseerde versie van het netwerk achterwaarts.</p>
<h4>2. De formules</h4>
<p>Eerst doe je een voorwaartse doorgang en bewaar je \(z^{[l]}=W^{[l]}a^{[l-1]}+b^{[l]}\) en \(a^{[l]}\). Dan bereken je de fout in de laatste laag en geef je die laag per laag terug,</p>
$$\delta^{[3]}=\sigma'(z^{[3]})\circ(a^{[3]}-y),\qquad\delta^{[2]}=\sigma'(z^{[2]})\circ\bigl(W^{[3]T}\delta^{[3]}\bigr),$$
<p>met \(\circ\) het product element per element. De afgeleiden volgen meteen,</p>
$$\frac{\partial C}{\partial W^{[l]}}=\delta^{[l]}a^{[l-1]T},\qquad\frac{\partial C}{\partial b^{[l]}}=\delta^{[l]}.$$
<h4>3. Waarom zo populair?</h4>
<p>Eén achterwaartse doorgang kost ongeveer evenveel als één voorwaartse. Je krijgt dus de hele gradiënt, voor alle parameters samen, voor de prijs van twee doorgangen. Eindige differenties zouden per parameter een extra doorgang vragen, en netwerken hebben miljoenen parameters. Die goedkope gradiënt maakt steilste afdaling bruikbaar voor neurale netwerken.</p>
<p>De cursus benoemt backpropagation, maar werkt het niet uit. De formules hierboven zijn de standaardvorm, voor de kost van één datapunt \(C=\tfrac12\|y-a^{[3]}\|_2^2\).</p>`,
        },
        {
          q: tex`Waarom zou je de stochastische versie van steilste afdaling gebruiken?`,
          a: tex`<h4>1. De volledige gradiënt is duur</h4>
<p>De gradiënt van de kost is een gemiddelde over alle datapunten,</p>
$$\nabla\text{Kost}(c)=\frac1N\sum_{i=1}^N\nabla C_{x^{\{i\}}}(c). \tag{11.24}$$
<p>Bij miljoenen datapunten is één exacte gradiënt al heel duur, en je hebt er duizenden nodig.</p>
<h4>2. Een schatting volstaat</h4>
<p>Een stochastische stap gebruikt maar één punt of een kleine mini-batch. Het gemiddelde van die schatting is de echte gradiënt, dus je gaat gemiddeld de goede richting uit, voor een fractie van de prijs.</p>
<h4>3. Nadelen</h4>
<p>Eén stap verlaagt de totale kost niet altijd, zelfs niet met een kleine \(\eta\). Mini-batches maken de schatting minder ruisig, en een dalende leersnelheid laat de iteratie toch tot rust komen.</p>
<p>De ruis kan ook helpen om uit een slecht lokaal minimum te ontsnappen. Zo schaalt de training naar heel grote datasets en netwerken.</p>`,
        },
      ],
    },
  ],
});
