/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén iteratiestap van het QR-algoritme (§9.2.2.2)
   ===================================================================== */

/* de uitstulping schuift langs de diagonaal naar buiten (m = 5, ℓ = 1) */
function uitstulpingFiguur() {
  const s = 15;
  let h = "";
  [["start", null], ["Q₁", [2, 0]], ["Q₂,₃", [3, 1]], ["Q₃,₄", [4, 2]], ["Q₄,₅", null]].forEach(([titel, u], k) => {
    const x = 4 + k * 99;
    h += hesRooster(x, 34, 5, s, titel, (i, j) => (u && i === u[0] && j === u[1] ? ["var(--hot)", "+", "var(--hot)"] : i > j + 1 ? [null] : ["var(--accent)"]));
    if (k < 4) h += cvLijn(x + 79, 72, x + 90, 72, "stroke:var(--muted)") + `<polygon points="${x + 97},72 ${x + 89},68 ${x + 89},76" style="fill:var(--muted)"/>`;
  });
  return cvSvg(136, "de eerste reflectie maakt een uitstulping in kolom 1, de volgende schuiven ze naar kolom 2 en 3, en de laatste duwt ze uit de matrix",
    h + cvTekst(142, 130, "maakt ze", "var(--hot)") + cvTekst(290, 130, "schuift ze op", "var(--hot)") + cvTekst(438, 130, "weg", "var(--accent)"));
}

/* demo: zoek alle eigenwaarden van een 4 × 4 matrix, beweging per beweging */
function qrJacht(root) {
  const START = [[4, 3, 1, 2], [2, 9, 0, 2], [0, 2, 8, 3], [0, 0, 2, 5]], m = 4, TOL = 1e-6;
  const f3 = (v) => (Number.isInteger(v) ? String(v) : Math.abs(v) < 5e-4 ? "≈ 0" : v.toFixed(3)).replace("-", "−");
  const klein = (v) => {
    if (v >= 0.01) return v.toFixed(3);
    const e = Math.floor(Math.log10(v));
    return (v / 10 ** e).toFixed(1) + "·10" + String(e).replace(/[-\d]/g, (c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]));
  };

  /* alle schermen vooraf berekenen */
  const S = [], gevonden = [];
  let H = LA.clone(START), hi = m - 1;
  while (hi > 0) {
    let hist = [Math.abs(H[hi][hi - 1])];
    for (let k = 1; hist[hist.length - 1] >= TOL; k++) {
      const R = LA.implicitQRStep(H, 0, hi, 1), rho = H[hi][hi];
      const basis = { hi, k, gevonden: [...gevonden] };
      S.push({ ...basis, fase: 0, H, hist, tekst: `Neem het hoekelement als verschuiving: <b>ρ = ${f3(rho)}</b>.` });
      R.frames.slice(1).forEach((f, i, rij) => {
        const laatste = i === rij.length - 1, [a, b] = f.range;
        const bult = laatste ? null : [i + 2, i];
        const na = Math.abs(R.H[hi][hi - 1]), voor = hist[hist.length - 1];
        let t = `Een reflectie mengt rij en kolom ${a + 1} en ${b + 1}. `;
        if (i === 0) t += bult ? `Op een plaats waar een nul hoort, verschijnt <b style="color:var(--hot)">${f3(f.H[2][0])}</b>. Dat is de uitstulping.` : "Het blok is maar 2×2, dus er is geen plaats voor een uitstulping.";
        else t += bult ? `De uitstulping in kolom ${i} wordt nul, en duikt op in kolom ${i + 1}: <b style="color:var(--hot)">${f3(f.H[i + 2][i])}</b>.` : "Er is geen volgende rij meer, dus de uitstulping is weg.";
        if (laatste) t += ` Het oranje getal ging van ${klein(voor)} naar <b style="color:var(--warm)">${klein(na)}</b>.`;
        S.push({ ...basis, fase: i === 0 ? 1 : 2, H: f.H, hist: laatste ? [...hist, na] : hist, band: f.range, bult, tekst: t });
      });
      H = R.H;
      hist = [...hist, Math.abs(H[hi][hi - 1])];
    }
    gevonden.push(H[hi][hi]);
    if (hi === 1) gevonden.push(H[0][0]);
    S.push({ hi: hi - 1, k: 0, fase: 3, H, hist, gevonden: [...gevonden],
      tekst: `Het oranje getal is zo goed als nul. Het hoekelement <b style="color:var(--ok)">${H[hi][hi].toFixed(3)}</b> is dus een eigenwaarde. `
        + (hi > 1 ? `Schrap die rij en kolom, en ga verder met het ${hi}×${hi}-blok.` : `Wat overblijft, <b style="color:var(--ok)">${H[0][0].toFixed(3)}</b>, is de laatste eigenwaarde. Je hebt ze allemaal.`) });
    hi--;
  }

  const fig = add(root, `<figure class="fig-plot qr-jacht">
<div data-r="fasen" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px"></div>
<div style="display:flex;flex-wrap:wrap;gap:16px 28px;justify-content:center;align-items:flex-start">
<div data-r="matrix" style="flex:1 1 280px;max-width:330px"></div>
<div style="flex:1 1 240px;max-width:330px;font-size:14.5px">
<p data-r="tekst" aria-live="polite" style="margin:0 0 14px;min-height:7.6em;line-height:1.55"></p>
<div data-r="meter" style="min-height:9.5em"></div></div></div>
<div data-r="gevonden" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:14px 0"></div>
<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
<button class="btn" type="button" data-a="terug">Vorige</button>
<button class="btn primary" type="button" data-a="verder">Volgende beweging</button>
<button class="btn" type="button" data-a="stap">Hele stap ineens</button>
<button class="btn" type="button" data-a="opnieuw">Opnieuw</button></div></figure>`);
  const deel = (r) => fig.querySelector(`[data-r="${r}"]`), knop = (a) => fig.querySelector(`[data-a="${a}"]`);

  const tekenMatrix = (z) => {
    const c = 66, o = 4, W = 2 * o + m * c;
    let g = `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="de matrix na deze beweging" style="display:block;width:100%;height:auto">`;
    if (z.band) {
      const [a, b] = z.band, n = z.hi + 1, d = (b - a + 1) * c;
      g += `<rect x="${o}" y="${o + a * c}" width="${n * c}" height="${d}" style="fill:var(--warm);fill-opacity:0.16"/><rect x="${o + a * c}" y="${o}" width="${d}" height="${n * c}" style="fill:var(--warm);fill-opacity:0.16"/>`;
    }
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < m; j++) {
        const v = z.H[i][j], weg = i > z.hi || j > z.hi, klaar = weg && i === j || z.gevonden.length === m && i === j;
        if (weg && !klaar) continue;
        const nul = i > j + 1 && Math.abs(v) < 1e-10, bult = z.bult && i === z.bult[0] && j === z.bult[1];
        const let_op = !klaar && z.fase !== 3 && i === z.hi && j === z.hi - 1, rho = z.fase === 0 && i === z.hi && j === z.hi;
        const kl = klaar ? "var(--ok)" : bult ? "var(--hot)" : let_op ? "var(--warm)" : "var(--accent)";
        const x = o + j * c, y = o + i * c;
        g += `<rect x="${x + 4}" y="${y + 4}" width="${c - 8}" height="${c - 8}" rx="7" style="fill:${nul ? "none" : kl};fill-opacity:${bult ? 0.85 : 0.2};stroke:${nul ? "var(--line)" : kl};stroke-width:${let_op || rho || klaar ? 3 : 1}"/>`
          + `<text x="${x + c / 2}" y="${y + c / 2 + 5}" text-anchor="middle" style="fill:${bult ? "#fff" : nul ? "var(--muted)" : "var(--ink)"};font-size:15px;font-weight:${bult || let_op || klaar || rho ? 700 : 500}">${nul ? "0" : f3(v)}</text>`;
        if (rho) g += cvTekst(x + c - 13, y + 20, "ρ", "var(--accent)");
      }
    }
    return g + "</svg>";
  };

  const pil = (t, kl, aan) => `<span style="padding:4px 12px;border-radius:99px;font-size:13.5px;font-weight:700;border:1.5px solid ${aan ? kl : "var(--line)"};color:${aan ? kl : "var(--muted)"}">${t}</span>`;
  let nu = 0;
  const toon = () => {
    const z = S[nu], blok = z.fase === 3 ? z.hi + 2 : z.hi + 1;
    deel("fasen").innerHTML = ["1. Kies ρ", "2. Verstoor", "3. Herstel", "Splits af"].map((t, i) => pil(t, ["var(--accent)", "var(--hot)", "var(--warm)", "var(--ok)"][i], z.fase === i)).join("");
    deel("matrix").innerHTML = tekenMatrix(z);
    deel("tekst").innerHTML = z.tekst;
    deel("meter").innerHTML = `<div style="font-weight:700;color:var(--warm);margin-bottom:6px">Oranje getal in het ${blok}×${blok}-blok</div>`
      + z.hist.map((v, i) => `<div style="display:grid;grid-template-columns:4em 1fr 5em;gap:8px;align-items:center;font-size:13px;margin:3px 0"><span style="color:var(--muted)">${i ? "stap " + i : "start"}</span><span style="height:9px;border-radius:9px;background:var(--warm);width:${Math.max(2, Math.min(100, (Math.log10(v) + 9) * 10.5)).toFixed(0)}%"></span><span style="text-align:right">${klein(v)}</span></div>`).join("");
    deel("gevonden").innerHTML = '<span style="font-weight:700">Eigenwaarden:</span>' + Array.from({ length: m }, (_, i) => pil(i < z.gevonden.length ? z.gevonden[i].toFixed(3) : "?", "var(--ok)", i < z.gevonden.length)).join("");
    knop("terug").disabled = nu === 0;
    knop("verder").disabled = knop("stap").disabled = nu === S.length - 1;
  };
  fig.addEventListener("click", (e) => {
    const a = e.target.closest("button")?.dataset.a;
    if (!a) return;
    if (a === "terug") nu = Math.max(0, nu - 1);
    if (a === "verder") nu = Math.min(S.length - 1, nu + 1);
    if (a === "opnieuw") nu = 0;
    if (a === "stap") {
      /* naar de volgende keuze van ρ, of naar het afsplitsen */
      do nu++; while (nu < S.length - 1 && S[nu].fase !== 0 && S[nu].fase !== 3);
    }
    toon();
  });
  toon();
}

lessons.push({
  id: "h9-qr-stap",
  title: "Eén stap van het impliciet verschoven QR-algoritme",
  lead: "Hoe zet je één stap van het QR-algoritme? Je verstoort de Hessenberg-vorm eerst een beetje en herstelt ze dan weer. Daarna ligt de matrix dichter bij een vorm waarin je een eigenwaarde kan aflezen.",
  build(root) {
    add(
      root,
      tex`<div class="prose"><h2>Het idee</h2>
<p>Je hebt een Hessenberg-matrix \(A\). Op de laatste rij staan maar twee getallen: het hoekelement en het getal links ervan. Wordt dat linkse getal nul, dan is het hoekelement een eigenwaarde. Na enkele QR-stappen is dat zo. Eén stap bestaat uit drie bewegingen.</p>
<ol>
<li><b>Kies</b> een verschuiving \(\rho\), een schatting van een eigenwaarde.</li>
<li><b>Verstoor</b> de matrix met een reflectie die van \(\rho\) afhangt. Er verschijnt een getal waar een nul hoort: de <b>uitstulping</b>.</li>
<li><b>Herstel</b> de Hessenberg-vorm met de volgende reflecties.</li>
</ol>
<p>Elke reflectie \(P\) pas je links én rechts toe, dus \(A\) wordt \(P^TAP\). Zo blijven de eigenwaarden altijd dezelfde.</p>
<h2>Eerst een klein voorbeeld</h2></div>`,
    );
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De matrix uit de vorige les, met eigenwaarden \(1\), \(2\) en \(5\).</p>
$$A=\begin{bmatrix}4&1&1\\2&2&1\\0&1&2\end{bmatrix}$$
<h4>1. Kies de verschuiving</h4>
<p>Neem het element rechtsonder, dus \(\rho=2\).</p>
<h4>2. Neem de eerste kolom van \(A-\rho I\)</h4>
<p>Schaal ze tot lengte 1 en noem ze \(x\).</p>
$$A-2I=\begin{bmatrix}\color{orange}{2}&1&1\\\color{orange}{2}&0&1\\\color{orange}{0}&1&0\end{bmatrix}\quad\Rightarrow\quad x=\tfrac1{\sqrt2}\begin{bmatrix}1\\1\\0\end{bmatrix}$$
<h4>3. Verstoor: een reflectie met \(x\) als eerste kolom</h4>
$$Q_1=\tfrac1{\sqrt2}\begin{bmatrix}\color{orange}{1}&1&0\\\color{orange}{1}&-1&0\\\color{orange}{0}&0&\sqrt2\end{bmatrix},\qquad Q_1^TAQ_1=\begin{bmatrix}4.5&1.5&1.414\\0.5&1.5&0\\\color{red}{0.707}&-0.707&2\end{bmatrix}$$
<p>Linksonder stond een \(0\), en nu staat er \(0.707\). Dat is de uitstulping.</p>
<h4>4. Herstel: maak de uitstulping weer nul</h4>
<p>Neem een reflectie \(Q_{2,3}\) op rij en kolom 2 en 3 die \([0.5\ \ 0.707]^T\) op \([0.866\ \ 0]^T\) legt. Dat is precies wat je in Algoritme 8 deed.</p>
$$Q_{2,3}^T\,(Q_1^TAQ_1)\,Q_{2,3}=\begin{bmatrix}4.5&2.021&0.408\\0.866&1.5&-0.707\\0&0&2\end{bmatrix}$$
<p><b>Besluit.</b> De matrix is weer Hessenberg, en de laatste rij is \([0\ \ 0\ \ 2]\). De eigenwaarde \(2\) splitst af.</p>`),
    );
    add(
      root,
      tex`<div class="prose"><p>Hier lukt het in één stap, omdat \(\rho=2\) toevallig precies een eigenwaarde is. Meestal is \(\rho\) maar een schatting. Dan herhaal je de stap enkele keren, telkens met een nieuwe \(\rho\), tot het getal bijna nul is.</p>
<h2>Drie vragen</h2>
<h3>Waarom net die eerste kolom?</h3>
<p>In de vorige les gebruikte elke stap de volledige matrix \(p(A)=A-\rho I\), met een product en een QR-factorisatie. Dat is duur. De volgende les bewijst dat enkel de eerste kolom ervan telt. Zorg dat \(Q\) met die kolom begint en dat het resultaat weer Hessenberg is, en de rest volgt vanzelf. Omdat je \(p(A)\) nooit volledig gebruikt, heet het algoritme <b>impliciet</b> verschoven.</p>
<h3>Waar komt de uitstulping vandaan?</h3>
<p>Rechts vermenigvuldigen met \(Q_1\) mengt kolom 1 en 2. Kolom 2 heeft een getal op rij 3, hier \(a_{32}=1\). Een stuk daarvan komt in kolom 1 terecht: \(1\cdot\tfrac1{\sqrt2}=0.707\).</p>
<h3>Maakt het herstel de eerste kolom niet kapot?</h3>
<p>Nee. \(Q_{2,3}\) mengt enkel kolom 2 en 3. De eerste kolom van \(Q=Q_1Q_{2,3}\) is dus nog altijd \(x\).</p>
<h2>Grotere matrices</h2>
<p>Bij een grotere matrix is de uitstulping niet meteen weg. De reflectie \(Q_{2,3}\) mengt kolom 2 en 3, en om dezelfde reden als daarnet verschijnt er een nieuwe uitstulping, één plaats verder. Je duwt ze telkens op, tot ze uit de matrix valt. Voor \(m=5\):</p>
${uitstulpingFiguur()}
<p>Elke reflectie raakt maar twee rijen en twee kolommen. Een volledige stap kost daarom \(\mathcal O(m^2)\) bewerkingen, in plaats van \(\mathcal O(m^3)\) in de vorige les.</p>
<h2>Vind zelf alle eigenwaarden</h2>
<p>Hieronder staat een \(4\times4\) Hessenberg-matrix. Klik op <b>Volgende beweging</b> en volg twee getallen.</p>
<ul>
<li><b>Rood</b> is de uitstulping. Ze verschijnt, schuift op en verdwijnt, in elke stap opnieuw.</li>
<li><b>Oranje</b> is het getal dat nul moet worden. Dan staat er in de hoek een eigenwaarde.</li>
</ul>
<p>De gele band toont welke rijen en kolommen de reflectie mengt. Heb je de drie bewegingen door, klik dan op <b>Hele stap ineens</b>.</p></div>`,
    );
    qrJacht(root);
    add(root, tex`<div class="prose"><h2>Voorbeeld 9.7</h2></div>`);
    add(
      root,
      V(tex`<p><b>Gegeven.</b> De Hessenberg-matrix \(H\) uit Voorbeeld 9.6, hier afgerond op twee cijfers, en \(\ell=1\). De verschuiving is het element rechtsonder, \(\rho=H_{44}=2.375984\).</p>
$$A^{(0)}=H\approx\begin{bmatrix}3.35&-1.56&-0.23&1.40\\-7.23&2.38&6.44&2.61\\0&-1.17&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<h4>1. De vector \(x\)</h4>
<p>Normaliseer de eerste kolom van \(A^{(0)}-\rho I\).</p>
$$\begin{bmatrix}0.98\\-7.23\\0\\0\end{bmatrix}\quad\Longrightarrow\quad x\approx\begin{bmatrix}0.13\\-0.99\\0\\0\end{bmatrix}$$
<h4>2. De eerste reflectie maakt een uitstulping</h4>
<p>\(Q_1\) mengt rij en kolom 1 en 2. De uitstulping is het element \(-1.17\) uit kolom 2, maal \(-0.99\), het tweede element van \(x\).</p>
$$Q_1^TA^{(0)}Q_1\approx\begin{bmatrix}3.57&-7.20&-6.41&-2.40\\-1.53&2.17&-0.64&-1.74\\\color{red}{1.16}&0.16&2.88&1.73\\0&0&0.19&2.38\end{bmatrix}$$
<h4>3. De uitstulping schuift op</h4>
<p>\(Q_{2,3}\) mengt rij en kolom 2 en 3. De \(1.16\) wordt nul, en in kolom 2 verschijnt \(0.11\).</p>
$$Q_{2,3}^TQ_1^TA^{(0)}Q_1Q_{2,3}\approx\begin{bmatrix}3.57&1.86&-9.46&-2.40\\1.92&2.66&0.81&2.43\\0&0.01&2.39&0.32\\0&\color{red}{0.11}&0.15&2.38\end{bmatrix}$$
<h4>4. De uitstulping verdwijnt</h4>
<p>\(Q_{3,4}\) mengt rij en kolom 3 en 4. De \(0.11\) wordt nul. Er is geen rij 5, dus er komt geen nieuwe uitstulping.</p>
$$A^{(1)}\approx\begin{bmatrix}3.57&1.86&3.48&9.12\\1.92&2.66&-2.51&-0.52\\0&-0.11&2.43&0.14\\0&0&0.32&2.34\end{bmatrix}$$
<p>Het getal links van de hoek ging van \(0.19\) naar \(0.32\). Eén stap volstaat hier dus niet. In de volgende les zie je dat het na zes stappen nul is.</p>
<p><b>Besluit.</b> \(A^{(1)}\) is weer een Hessenberg-matrix met dezelfde eigenwaarden. De eerste kolom van \(Q^{(1)}=Q_1Q_{2,3}Q_{3,4}\) is \(x\).</p>
$$Q^{(1)}\approx\begin{bmatrix}0.13&0.79&0.07&0.59\\-0.99&0.11&0.01&0.08\\0&0.60&-0.09&-0.79\\0&0&-0.99&0.12\end{bmatrix}$$`),
    );
    add(
      root,
      tex`<div class="prose"><h2>Algemeen: met \(\ell\) verschuivingen</h2>
<p>Hierboven nam je één verschuiving. De cursus beschrijft de stap voor \(\ell\) verschuivingen tegelijk, met \(m\gt\ell\). Het idee blijft hetzelfde, maar de uitstulping is wat groter. Iteratie \(k\) vertrekt van \(A^{(k-1)}\) en gebruikt</p>
$$p^{(k)}(z)=(z-\rho_1^{(k)})\cdots(z-\rho_\ell^{(k)}).$$
<p>Ze berekent</p>
$$A^{(k)}={Q^{(k)}}^*A^{(k-1)}Q^{(k)}, \tag{9.18}$$
<p>met drie eigenschappen.</p>
<ol>
<li>\(A^{(k)}\) heeft <b>dezelfde eigenwaarden</b> als \(A^{(k-1)}\).</li>
<li>\(A^{(k)}\) is <b>opnieuw een Hessenberg-matrix</b>.</li>
<li><b>De eerste kolom van \(Q^{(k)}\)</b> is \(\gamma\,p^{(k)}(A^{(k-1)})e_1\), met \(\gamma\gt0\) een schaalfactor.</li>
</ol>
<p>Zonder de index \(k\) ziet de berekening er zo uit.</p>
<p><b>1. De vector \(x\).</b> Vermenigvuldig \(e_1\) met één factor per keer, en schaal tot lengte 1.</p>
$$x=\gamma\,(A-\rho_1I)(A-\rho_2I)\cdots(A-\rho_\ell I)\,e_1$$
<p>Elke factor voegt hoogstens één element toe, want \(A\) is Hessenberg. Voor \(m=5\) en \(\ell=2\) is dat</p>
$$\begin{bmatrix}\times\\0\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_2I}\begin{bmatrix}\times\\\times\\0\\0\\0\end{bmatrix}\xrightarrow{A-\rho_1I}\begin{bmatrix}\times\\\times\\\times\\0\\0\end{bmatrix}.$$
<p>Enkel de eerste \(\ell+1\) elementen zijn dus verschillend van nul. Noem die samen \(\tilde x\in\mathbb C^{\ell+1}\).</p>
<p><b>2. Verstoor.</b> Kies een Householder-transformatie met \(Q_{1,\ell+1}^*\tilde x=e_1\), en vul aan met de eenheidsmatrix. De eerste kolom van \(Q_1\) is dan \(x\).</p>
$$Q_1=\begin{bmatrix}Q_{1,\ell+1}&0\\0&I_{m-(\ell+1)}\end{bmatrix}$$
<p>In \(Q_1^*AQ_1\) verschijnt de uitstulping. Voor \(\ell=1\) is dat één element, voor \(\ell=2\) zijn het er drie.</p>
<p><b>3. Herstel.</b> De volgende reflecties duwen de uitstulping naar buiten. Hun product is</p>
$$Q_2=Q_{2,\ell+2}\,Q_{3,\ell+3}\cdots Q_{m-1,m} ,$$
<p>waarbij je elke tweede index begrenst op \(m\). Al die reflecties beginnen pas bij rij 2, dus \(Q_2e_1=e_1\). Voor \(Q=Q_1Q_2\) klopt de eerste kolom dan nog altijd:</p>
$$Qe_1=Q_1(Q_2e_1)=Q_1e_1=x=\gamma\,p(A)e_1 .$$</div>`,
    );
    ui.quiz(root, {
      q: "Waarom zijn bij \\(\\ell=1\\) enkel de eerste twee elementen van \\(x=\\gamma(A^{(k-1)}-\\rho I)e_1\\) verschillend van nul?",
      opts: [
        "Omdat \\(\\rho\\) een eigenwaarde is",
        "Omdat de eerste kolom van een Hessenberg-matrix enkel elementen heeft op de eerste twee rijen",
        "Omdat \\(x\\) genormaliseerd is",
      ],
      correct: 1,
      why: "\\((A-\\rho I)e_1\\) is de eerste kolom van \\(A-\\rho I\\). Bij een Hessenberg-matrix staan daar nullen vanaf de derde rij. Elke extra factor schuift dat één rij op, zodat er \\(\\ell+1\\) elementen overblijven.",
    });
  },
});
