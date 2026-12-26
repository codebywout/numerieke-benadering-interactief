/* =====================================================================
   Hoofdstuk 10 · stap 5: Trainen als niet-lineair optimalisatieprobleem (§10.2.4)
   ===================================================================== */

lessons.push({
  id: "h10-trainen",
  title: "Trainen, een niet-lineair kleinste-kwadratenprobleem",
  lead: "Hoe kies je de 23 gewichten en biases? Je meet met één getal hoe fout het netwerk zit, de kost. Daarna maak je die kost zo klein mogelijk. Dat heet trainen.",
  build(root) {
    const CASES = {
      f4: { t: "Figuur 10.4, tien punten", seed: 3, extra: false },
      f5: { t: "Figuur 10.5, extra kruisje", seed: 3, extra: true },
      lok: { t: "Andere start, lokaal minimum", seed: 1, extra: false },
    };
    const cache = {};
    const run = (k) => {
      if (cache[k]) return cache[k];
      const o = CASES[k];
      const X = NN_X.slice(),
        L = NN_LAB.slice();
      if (o.extra) {
        X.push(NN_EXTRA);
        L.push(1);
      }
      const Y = L.map((l) => (l === 0 ? [1, 0] : [0, 1]));
      return (cache[k] = {
        X,
        L,
        snaps: NN.train([2, 2, 3, 2], o.seed, X, Y, 4000, 20),
      });
    };
    /* kaart van het netwerk na 'it' iteraties, met de foute punten in rood en een regel tekst eronder */
    const kaart = (k, it, titel) => {
      const { X, L, snaps } = run(k), sn = snaps.find((q) => q.it === it);
      const pts = X.map((x, n) => { const F = NN.out(sn.p, x); return [x[0], x[1], L[n], F[0] > F[1] === (L[n] === 0)]; });
      const goed = pts.filter((q) => q[3]).length;
      const kost = sn.C >= 0.001 ? sn.C.toFixed(3) : sn.C.toFixed(6);
      return `<div style="text-align:center;font-size:13.5px;line-height:1.45"><b>${titel}</b>${NN_region(sn.p, pts)}<span style="color:var(--muted)">kost ${kost}<br>${goed} van ${X.length} juist</span></div>`;
    };
    const naast = (...k) => `<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(${k.length},minmax(0,1fr));gap:14px;max-width:${k.length * 230}px;margin:0 auto">${k.join("")}</div></figure>`;
    add(
      root,
      tex`<div class="prose"><h2>Wat moet het netwerk geven?</h2>
<p>Zet alle 23 gewichten en biases in één vector \(c\in\mathbb R^{23}\), en schrijf het netwerk als \(F(x;c)\). Hier is \(x\) het punt dat je invoert, en \(c\) wat je zoekt.</p>
<p>Voor elk van de tien punten \(x^{\{1\}},\dots,x^{\{10\}}\) van Figuur 10.1 ken je de gewenste uitvoer:</p>
$$y(x^{\{i\}})=\begin{cases}[1\ \ 0]^T&\text{als }x^{\{i\}}\text{ in categorie A ligt},\\ [0\ \ 1]^T&\text{als }x^{\{i\}}\text{ in categorie B ligt}.\end{cases} \tag{10.12}$$
<p>Een nieuw punt gaat naar A als \(F_1(x;c)\gt F_2(x;c)\), en naar B als \(F_1(x;c)\lt F_2(x;c)\).</p>
<h2>De kost: hoe fout zit het netwerk?</h2>
<p>Voor één punt neem je \(\tfrac12\|y-F\|_2^2\), het verschil tussen gewenst en gekregen. Voor een punt van A, dus \(y=[1\ \ 0]^T\), geeft dat bijvoorbeeld:</p>
<div class="scroll-x"><table class="data"><thead><tr><th style="text-align:left">\(F\)</th><th>keuze</th><th>\(\tfrac12\|y-F\|_2^2\)</th></tr></thead><tbody>
<tr><td style="text-align:left">\([0.9\ \ 0.1]^T\)</td><td>A, juist</td><td>\(\tfrac12(0.1^2+0.1^2)=0.01\)</td></tr>
<tr><td style="text-align:left">\([0.7\ \ 0.3]^T\)</td><td>A, juist</td><td>\(\tfrac12(0.3^2+0.3^2)=0.09\)</td></tr>
<tr><td style="text-align:left">\([0.2\ \ 0.8]^T\)</td><td>B, fout</td><td>\(\tfrac12(0.8^2+0.8^2)=0.64\)</td></tr></tbody></table></div>
<p>Een fout punt kost veel. Een juist punt kost ook nog iets, tot het netwerk helemaal zeker is.</p>
<p>De <b>kostfunctie</b> is het gemiddelde over de tien punten:</p>
$$\mathrm{Kost}(c)=\frac{1}{10}\sum_{i=1}^{10}\frac12\big\|y(x^{\{i\}})-F(x^{\{i\}};c)\big\|_2^2 \tag{10.13}$$
<p>De punten liggen vast, dus de kost hangt enkel af van \(c\). De factor \(\tfrac12\) valt weg bij het afleiden. De factor \(\tfrac1{10}\) verandert de waarde van de kost, maar niet de beste \(c\).</p>
<p>Voor \(N\) punten en een netwerk met \(L\) lagen, met uitvoer \(a^{[L]}\), wordt dat</p>
$$\mathrm{Kost}=\frac1N\sum_{i=1}^{N}\frac12\big\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\big\|_2^2 . \tag{10.14}$$
<h2>Trainen: maak de kost klein</h2>
<p><b>Trainen</b> is de \(c\) zoeken waarvoor de kost minimaal is. Dat is een kleinste-kwadratenprobleem, en het is niet-lineair omdat \(c\) binnen de sigmoïdes zit. Je hebt dus een iteratieve methode nodig: start met willekeurige gewichten, en verbeter ze stap voor stap.</p>
${naast(kaart("f4", 0, "start"), kaart("f4", 100, "na 100 iteraties"), kaart("f4", 200, "na 200 iteraties"))}
<p>In het blauwe gebied kiest het netwerk A. Rode punten liggen aan de verkeerde kant. Terwijl de kost daalt, schuift de grens naar de juiste plaats.</p>
<h2>Een punt erbij: Figuur 10.4 en 10.5</h2>
<p>Voeg een kruisje toe op \((0.3,\,0.7)\). Het eerste netwerk zou dat punt bij A zetten. Train je opnieuw met elf punten, dan verschuift de grens zodat ook het nieuwe punt juist ligt.</p>
${naast(kaart("f4", 4000, "Figuur 10.4, tien punten"), kaart("f5", 4000, "Figuur 10.5, elf punten"))}
<h2>Waarom trainen moeilijk is</h2>
<p>De kost is <b>niet convex</b>: ze heeft meerdere lokale minima, zoals de putjes in les 1. Waar je uitkomt, hangt af van de start. Hier zijn dezelfde tien punten getraind vanuit twee verschillende startwaarden:</p>
${naast(kaart("f4", 4000, "start 1"), kaart("lok", 4000, "start 2, blijft steken"))}
<ul>
<li>Je kan niet alle \(c\) uitproberen. Met maar \(10\) waarden per parameter zijn dat al \(10^{23}\) combinaties.</li>
<li>Je bent nooit zeker dat je het laagste minimum hebt.</li>
<li>Echte netwerken hebben geen 23 parameters, maar miljoenen tot miljarden.</li>
</ul>
<p>De cursus traint met <span class="mono">lsqnonlin</span> uit MATLAB, en ook die vindt niet altijd een goede oplossing. De figuren hier komen van een gradiëntmethode. Hoofdstuk 11 behandelt zulke methodes.</p></div>`,
    );
    /* animatie zonder knoppen: de drie situaties spelen na elkaar af en beginnen dan opnieuw */
    {
      add(root, tex`<div class="prose"><h2>Het trainen in beweging</h2><p>Links verschuift de grens, rechts daalt de kost. De drie situaties van hierboven komen na elkaar.</p></div>`);
      const out = add(root, '<figure class="fig-plot"></figure>');
      const VOLG = [["f4", "Figuur 10.4, tien punten"], ["f5", "Figuur 10.5, extra kruisje"], ["lok", "Andere start, blijft steken"]];
      const LAATSTE = 50, PAUZE = 22; /* 50 beelden van 20 iteraties, daarna even stilstaan */
      let nr = 0, k = 0, timer = null;
      const teken = () => {
        const { X, L, snaps } = run(VOLG[nr][0]), sn = snaps[Math.min(k, LAATSTE)];
        const pts = X.map((x, n) => { const F = NN.out(sn.p, x); return [x[0], x[1], L[n], F[0] > F[1] === (L[n] === 0)]; });
        const lijn = snaps.slice(0, Math.min(k, LAATSTE) + 1).map((q) => [q.it, q.C]);
        const kop = VOLG.map(([, t], i) => `<span style="padding:3px 10px;border-radius:99px;border:1px solid ${i === nr ? "var(--accent)" : "var(--line)"};color:${i === nr ? "var(--ink)" : "var(--muted)"}">${t}</span>`).join("");
        out.innerHTML = `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 8px;font-size:13px;margin-bottom:12px">${kop}</div>
          <div class="split"><div>${NN_region(sn.p, pts)}</div><div>${ui.plot({
            x: [0, 1000], y: [1e-5, 1], ylog: true, xlabel: "iteratie", ylabel: "kost", height: 240, aria: "de kost tijdens het trainen",
            series: [
              { pts: lijn, color: "var(--accent)" },
              { pts: [lijn[lijn.length - 1]], color: "var(--warm)", marker: true, r: 5, noLine: true },
            ],
          })}<p style="margin:6px 0 0;font-size:14px;text-align:center">iteratie ${sn.it}, kost ${sn.C.toFixed(4)}<br>${pts.filter((q) => q[3]).length} van ${X.length} punten juist</p></div></div>`;
      };
      const stap = () => {
        if (++k > LAATSTE + PAUZE) { k = 0; nr = (nr + 1) % VOLG.length; }
        if (k <= LAATSTE) teken();
      };
      teken();
      /* enkel afspelen als de figuur in beeld is */
      new IntersectionObserver((e) => {
        const zichtbaar = e[e.length - 1].isIntersecting;
        if (zichtbaar && !timer) timer = setInterval(stap, 110);
        if (!zichtbaar && timer) { clearInterval(timer); timer = null; }
      }).observe(out);
    }
    ui.quiz(root, {
      q: "Je traint hetzelfde netwerk twee keer op dezelfde data, met andere beginwaarden. Je krijgt een andere eindkost. Hoe kan dat?",
      opts: [
        "Door afrondingsfouten.",
        "De kost is niet-convex, dus vanuit een andere start kom je in een ander lokaal minimum.",
        "Omdat de factor \\(\\tfrac1N\\) de kost verandert.",
      ],
      correct: 1,
      why: "Bij een lineair kleinste-kwadratenprobleem is er één minimum. Hier is de kost een niet-convexe functie van 23 veranderlijken. Een iteratieve methode vindt een lokaal minimum dat afhangt van de start.",
    });
  },
});
