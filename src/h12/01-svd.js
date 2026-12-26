/* =====================================================================
   Hoofdstuk 12 · stap 1: De singuliere-waardenontbinding (§12.1)
   Doorlopend voorbeeld: A = [3 0; 4 5], σ₁ = √45, σ₂ = √5,
   v₁ = (1,1)/√2, v₂ = (−1,1)/√2, u₁ = (1,3)/√10, u₂ = (−3,1)/√10
   ===================================================================== */

lessons.push({
  id: 'h12-svd', title: 'De singuliere-waardenontbinding',
  lead: 'Een matrix draait een vector en rekt hem uit. De singuliere-waardenontbinding (SVD) splitst dat op in drie eenvoudige stappen: draaien, uitrekken, draaien.',
  build(root) {
    const r2 = Math.SQRT2, r10 = Math.sqrt(10), s1 = Math.sqrt(45), s2 = Math.sqrt(5);
    const V1 = [1 / r2, 1 / r2], V2 = [-1 / r2, 1 / r2], U1 = [1 / r10, 3 / r10], U2 = [-3 / r10, 1 / r10], maal = (a, v) => v.map(x => a * x);
    const label = (x, y, t, kl, an = 'middle', fs = 14) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}" style="font-size:${fs}px;font-weight:600;fill:${kl};paint-order:stroke;stroke:var(--surface);stroke-width:4px">${t}</text>`;

    /* cirkel of ellips met halve assen p en q; R = halve breedte van het venster */
    const paneel = ({ titel, onder, p, q, R, np, nq }) => {
      const X = x => 100 + x / R * 92, Y = y => 100 - y / R * 92, punt = v => `${X(v[0]).toFixed(1)},${Y(v[1]).toFixed(1)}`;
      const rand = linspace(0, 2 * Math.PI, 91).map(t => punt([0, 1].map(i => Math.cos(t) * p[i] + Math.sin(t) * q[i]))).join(' ');
      const pijl = (v, kl, naam) => {
        const d = Math.hypot(...v), tx = X(v[0]) + 14 * v[0] / d, ty = Y(v[1]) - 14 * v[1] / d + 5, kant = Math.abs(v[0]) / d < 0.2 ? 'middle' : v[0] > 0 ? 'start' : 'end';
        return `<line x1="100" y1="100" x2="${X(v[0]).toFixed(1)}" y2="${Y(v[1]).toFixed(1)}" style="stroke:${kl};stroke-width:2.6" marker-end="url(#h12s)"/>` + label(tx - (kant === 'start' ? 6 : kant === 'end' ? -6 : 0), ty, naam, kl, kant);
      };
      const e = v => { const d = Math.hypot(...v); return [v[0] / d, -v[1] / d]; }, a = e(p), b = e(q), hk = (s, t) => `${(100 + 9 * (s * a[0] + t * b[0])).toFixed(1)},${(100 + 9 * (s * a[1] + t * b[1])).toFixed(1)}`;
      return `<div style="text-align:center;font-size:14.5px;line-height:1.45"><b>${titel}</b><svg viewBox="-24 0 248 200" style="width:100%;max-width:270px;display:block;margin:4px auto" role="img" aria-label="${titel}: ${onder}"><defs><marker id="h12s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:context-stroke"/></marker></defs>`
        + `<polygon points="${rand}" style="fill:var(--accent);fill-opacity:.08;stroke:var(--muted);stroke-width:1.5"/><polyline points="${hk(1, 0)} ${hk(1, 1)} ${hk(0, 1)}" style="fill:none;stroke:var(--ink);stroke-width:1.3"/>${pijl(p, 'var(--accent)', np)}${pijl(q, 'var(--warm)', nq)}</svg>${onder}</div>`;
    };
    const rij = (min, ...k) => `<figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${min}px,1fr));gap:16px 10px">${k.join('')}</div></figure>`;
    const EL = 7.4, CI = 1.3;
    const begin = titel => paneel({ titel, onder: 'lengte 1 en 1', p: V1, q: V2, R: CI, np: 'v₁', nq: 'v₂' });
    const einde = titel => paneel({ titel, onder: 'lengte 6.71 en 2.24', p: maal(s1, U1), q: maal(s2, U2), R: EL, np: 'σ₁u₁', nq: 'σ₂u₂' });

    /* nullen maken in een 4×3-matrix; nieuwe nullen in kleur */
    const patroon = (titel, M) => `<div style="text-align:center;font-size:14px;line-height:1.4"><svg viewBox="0 0 108 124" style="width:100%;max-width:118px;display:block;margin:0 auto 4px" role="img" aria-label="${titel}"><path d="M10,4H3V120H10M98,4H105V120H98" style="fill:none;stroke:var(--muted);stroke-width:1.6"/>`
      + M.map((r, i) => [...r].map((c, j) => label(24 + 30 * j, 24 + 28 * i, c === 'x' ? '×' : '0', c === 'n' ? 'var(--hot)' : c === '0' ? 'var(--muted)' : 'var(--ink)', 'middle', c === 'n' ? 18 : 16)).join('')).join('') + `</svg>${titel}</div>`;

    /* logaritmische as van 10⁻²⁰ tot 1: ligt de gezochte eigenwaarde boven de rekenfout? */
    const ruis = () => {
      const X = e => 540 + e * 26;
      return `<svg viewBox="0 0 560 150" style="width:100%;max-width:620px;display:block;margin:0 auto" role="img" aria-label="via A*A ligt de gezochte 10⁻¹⁸ onder de rekenfout 10⁻¹⁶, via H ligt 10⁻⁹ er ver boven">`
        + `<rect x="${X(-20)}" y="22" width="${X(-16) - X(-20)}" height="96" style="fill:var(--hot);fill-opacity:.14"/>` + label((X(-20) + X(-16)) / 2, 14, 'rekenfout', 'var(--hot)')
        + [[48, -18, '10⁻¹⁸', 'via A*A: verdwijnt in de rekenfout', 'var(--hot)'], [96, -9, '10⁻⁹', 'via H: goed zichtbaar', 'var(--ok)']].map(([y, e, g, t, kl]) => `<line x1="${X(-20)}" x2="${X(0)}" y1="${y}" y2="${y}" style="stroke:var(--line);stroke-width:1.4"/><circle cx="${X(e)}" cy="${y}" r="6" style="fill:${kl}"/>` + label(X(e), y - 12, g, kl) + label(e === -18 ? X(-15) : X(-8), y - 10, t, kl, 'start')).join('')
        + label(X(-16), 138, '10⁻¹⁶', 'var(--muted)', 'middle', 13) + label(X(0), 138, '1', 'var(--muted)', 'middle', 13) + '</svg>';
    };

    add(root, tex`<div class="prose"><h2>Waar gaat dit hoofdstuk over?</h2>
<p>Een grote matrix met data bevat vaak weinig echte informatie. Na een goede ontbinding zijn enkele getallen belangrijk en is de rest bijna nul. Dat heet een <b>ijle</b> structuur. Je bewaart enkel de belangrijke getallen.</p>
<p>De SVD is daarvoor het belangrijkste gereedschap.</p>
<h2>Het idee</h2>
<p>Neem de matrix</p>
$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}.$$
<p>Twee vectoren die loodrecht op elkaar staan, blijven dat meestal niet:</p>
$$A\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix},\quad A\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0\\5\end{bmatrix}$$
<p>Hun inwendig product is \(3\cdot0+4\cdot5=20\), dus niet nul.</p>
<p>Maar er is altijd een paar dat <b>wel</b> loodrecht blijft. Hier is dat:</p>
$$A\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}3\\9\end{bmatrix},\quad A\begin{bmatrix}-1\\1\end{bmatrix}=\begin{bmatrix}-3\\1\end{bmatrix}$$
<p>Nu is het inwendig product \(3\cdot(-3)+9\cdot1=0\).</p>
<p>Geef ze lengte 1 en noem ze \(v_1\) en \(v_2\). De matrix maakt van de cirkel een ellips, en van dit paar de assen (de ellips is verkleind getekend):</p>${rij(200, begin('Invoer'), einde('Uitvoer'))}
<ul><li>\(v_1,v_2\): de <b>invoerrichtingen</b>.</li>
<li>\(u_1,u_2\): de <b>uitvoerrichtingen</b>, ook met lengte 1.</li>
<li>\(\sigma_1\approx6.71\) en \(\sigma_2\approx2.24\): hoe sterk \(A\) in elke richting <b>uitrekt</b>.</li></ul>
<p>Kort: \(Av_1=\sigma_1u_1\) en \(Av_2=\sigma_2u_2\).</p>
<h2>Definitie</h2>
<p>Zet de richtingen als kolommen in \(V\) en \(U\), en de rekfactoren op de diagonaal van \(\Sigma\). Dan is \(AV=U\Sigma\), of \(A=U\Sigma V^T\):</p>
$$\underbrace{\begin{bmatrix}3&0\\4&5\end{bmatrix}}_{A}=\underbrace{\frac1{\sqrt{10}}\begin{bmatrix}1&-3\\3&1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}6.71&0\\0&2.24\end{bmatrix}}_{\Sigma}\underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\-1&1\end{bmatrix}}_{V^T}$$
<p>Dat kan voor elke matrix, ook als ze niet vierkant is:</p></div>`);
    add(root, B('definitie', ': singuliere-waardenontbinding', tex`<p>De singuliere-waardenontbinding van \(A\in\mathbb C^{m\times n}\) is een ontbinding</p>
$$A=U\Sigma V^*,$$
<p>met \(U\in\mathbb C^{m\times m}\) en \(V\in\mathbb C^{n\times n}\) unitair, en \(\Sigma\in\mathbb R^{m\times n}\) een rechthoekige diagonaalmatrix met op de diagonaal</p>
$$\sigma_1\ge\sigma_2\ge\dots\ge\sigma_p\ge0,\qquad p=\min(m,n).$$
<p>De kolommen \(u_i\) van \(U\) heten <b>linker singuliere vectoren</b>, de kolommen \(v_i\) van \(V\) <b>rechter singuliere vectoren</b>, en de \(\sigma_i\) <b>singuliere waarden</b>.</p>`));
    add(root, tex`<div class="prose"><ul><li><b>Unitair</b> betekent dat de kolommen lengte 1 hebben en loodrecht op elkaar staan. Dus \(U^*U=I_m\) en \(V^*V=I_n\).</li>
<li><b>De ster</b> is transponeren en complex toevoegen. Is \(A\) reëel, dan kan je \(U\) en \(V\) reëel kiezen, en is \(V^*=V^T\).</li>
<li><b>De rang</b> \(r\) van \(A\) is het aantal singuliere waarden dat niet nul is.</li></ul>
<p>\(\Sigma\) heeft dezelfde vorm als \(A\). Is \(A\) niet vierkant, dan komen er nulrijen of nulkolommen bij:</p>
$$m>n:\ \begin{bmatrix}\sigma_1&0\\0&\sigma_2\\0&0\end{bmatrix}\qquad\qquad m\lt n:\ \begin{bmatrix}\sigma_1&0&0\\0&\sigma_2&0\end{bmatrix}$$
<h2>Drie stappen na elkaar</h2>
<p>Lees \(Ax=U\Sigma V^Tx\) van rechts naar links. Eerst werkt \(V^T\), dan \(\Sigma\), dan \(U\). Hier zijn \(e_1=(1,0)\) en \(e_2=(0,1)\) de assen:</p>${rij(200,
      begin('Start'),
      paneel({ titel: '1. Vᵀ draait', onder: 'v₁ en v₂ komen op de assen', p: [1, 0], q: [0, 1], R: CI, np: 'e₁', nq: 'e₂' }),
      paneel({ titel: '2. Σ rekt uit', onder: 'de cirkel wordt een ellips', p: [s1, 0], q: [0, s2], R: EL, np: 'σ₁e₁', nq: 'σ₂e₂' }),
      paneel({ titel: '3. U draait', onder: 'de ellips komt op haar plaats', p: maal(s1, U1), q: maal(s2, U2), R: EL, np: 'σ₁u₁', nq: 'σ₂u₂' }))}
<p>\(U\) en \(V^T\) draaien of spiegelen enkel, de lengtes blijven gelijk. <b>Al het uitrekken zit in \(\Sigma\).</b></p>
<p>Voor een vector \(x\) betekent dat: splits \(x\) op langs \(v_1\) en \(v_2\), rek elk stuk uit, en zet het langs \(u_1\) en \(u_2\).</p></div>`);
    add(root, B('eigenschap', ': de SVD als drie stappen', tex`$$Ax=\sum_{i=1}^r\underbrace{\sigma_i}_{\text{uitrekken}}\;\underbrace{(v_i^*x)}_{\text{stuk van }x\text{ langs }v_i}\;\underbrace{u_i}_{\text{nieuwe richting}}$$`));
    add(root, tex`<div class="prose"><h2>Zelf een SVD berekenen</h2>
<p>De sleutel is de matrix \(A^TA\). Haar eigenvectoren zijn de \(v_i\), en haar eigenwaarden zijn \(\sigma_i^2\):</p>
<ol><li>Bereken \(A^TA\) en haar eigenwaarden. De wortels zijn de \(\sigma_i\).</li>
<li>De eigenvectoren met lengte 1 zijn de \(v_i\).</li>
<li>Bereken \(u_i=\dfrac{Av_i}{\sigma_i}\).</li></ol></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> De matrix van hierboven.</p>
$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$$
<h4>1. Singuliere waarden</h4>
$$A^TA=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}$$
<p>Uit \((25-\lambda)^2-20^2=0\) volgt \(\lambda_1=45\) en \(\lambda_2=5\). Dus</p>
$$\sigma_1=\sqrt{45}\approx6.71,\qquad\sigma_2=\sqrt5\approx2.24 .$$
<h4>2. Rechter singuliere vectoren</h4>
<p>Los \((A^TA-\lambda I)v=0\) op en deel door de lengte:</p>
$$\begin{aligned}\lambda_1=45:&\ \begin{bmatrix}-20&20\\20&-20\end{bmatrix}v=0&&\Rightarrow\ v_1=\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}\\\lambda_2=5:&\ \begin{bmatrix}20&20\\20&20\end{bmatrix}v=0&&\Rightarrow\ v_2=\frac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix}\end{aligned}$$
<h4>3. Linker singuliere vectoren</h4>
$$\begin{aligned}u_1&=\frac{Av_1}{\sigma_1}=\frac1{\sqrt{45}\sqrt2}\begin{bmatrix}3\\9\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}1\\3\end{bmatrix}\\u_2&=\frac{Av_2}{\sigma_2}=\frac1{\sqrt5\sqrt2}\begin{bmatrix}-3\\1\end{bmatrix}=\frac1{\sqrt{10}}\begin{bmatrix}-3\\1\end{bmatrix}\end{aligned}$$
<h4>4. Schrijf als som</h4>
<p>Elke singuliere waarde geeft één laag \(\sigma_iu_iv_i^T\), een matrix van rang 1:</p>
$$\begin{bmatrix}3&0\\4&5\end{bmatrix}=\underbrace{\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}}_{\sigma_1u_1v_1^T}+\underbrace{\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}}_{\sigma_2u_2v_2^T}$$
<p><b>Besluit.</b> De eerste laag draagt het meeste, want \(\sigma_1\) is het grootst. In de volgende les laat je de kleine lagen weg.</p></div><div class="voorbeeld vb">
<p><b>Gegeven.</b> Een matrix met een singuliere waarde nul.</p>
$$A=\begin{bmatrix}0&2\\0&0\end{bmatrix}$$
<h4>1. Singuliere waarden en \(v_i\)</h4>
$$A^TA=\begin{bmatrix}0&0\\2&0\end{bmatrix}\begin{bmatrix}0&2\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\0&4\end{bmatrix}$$
<p>De grootste eigenwaarde is \(4\), met eigenvector \(e_2\). De andere is \(0\), met eigenvector \(e_1\). Dus \(\sigma_1=2\), \(\sigma_2=0\), \(v_1=e_2\) en \(v_2=e_1\).</p>
<h4>2. De \(u_i\)</h4>
<p>\(u_1=Av_1/2=e_1\). Voor \(u_2\) kan je niet delen door \(\sigma_2=0\). Kies dan een vector met lengte 1 die loodrecht op \(u_1\) staat: \(u_2=e_2\).</p>
$$A=\underbrace{\begin{bmatrix}1&0\\0&1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}2&0\\0&0\end{bmatrix}}_{\Sigma}\underbrace{\begin{bmatrix}0&1\\1&0\end{bmatrix}}_{V^T}$$
<p><b>Besluit.</b> De rang is 1. De richting \(v_2=e_1\) verdwijnt, want \(Ae_1=0\). De uitvoer ligt altijd langs \(u_1=e_1\).</p></div><div class="prose">
<h2>Wat lees je eruit af?</h2>
<p>Het laatste voorbeeld toont het al: de SVD zegt welke invoer verdwijnt en welke uitvoer mogelijk is.</p>
<div class="scroll-x"><table class="overview"><thead><tr><th>vraag</th><th>antwoord</th></tr></thead><tbody>
<tr><td>Wat is de rang?</td><td>het aantal \(\sigma_i>0\)</td></tr>
<tr><td>Welke invoer verdwijnt?</td><td>de \(v_i\) met \(\sigma_i=0\)</td></tr>
<tr><td>Welke uitvoer is mogelijk?</td><td>combinaties van de \(u_i\) met \(\sigma_i>0\)</td></tr>
<tr><td>Hoe sterk rekt \(A\) maximaal uit?</td><td>\(\sigma_1\)</td></tr></tbody></table></div>
<p>In de cursus staat dat zo:</p></div>`);
    add(root, B('eigenschap', ': wat je uit de SVD afleest', tex`<ul><li><b>Kolomruimte en rijruimte.</b> De eerste \(r\) kolommen van \(U\) vormen een orthonormale basis van de kolomruimte \(\mathcal R(A)\). De eerste \(r\) rijen van \(V^*\) vormen een orthonormale basis van de rijruimte.</li>
<li><b>Nulruimte.</b> De laatste \(n-r\) kolommen van \(V\) vormen een orthonormale basis van \(\mathcal N(A)\).</li>
<li><b>Som van lagen.</b> \(A\) is een som van \(r\) matrices van rang 1:
$$A=\sum_{i=1}^r\sigma_iu_iv_i^*$$
Dus \(A=YZ^*\), bijvoorbeeld met \(Y=[\sigma_1u_1\ \cdots\ \sigma_ru_r]\in\mathbb C^{m\times r}\) en \(Z=[v_1\ \cdots\ v_r]\in\mathbb C^{n\times r}\).</li>
<li><b>Verband met \(A^*A\).</b> Uit
$$A^*AV=V\Sigma^*\Sigma \tag{12.1}$$
volgt dat elke \(v_i\) een eigenvector is van \(A^*A\). De eigenwaarde is \(\sigma_i^2\) voor \(i\le r\), en 0 voor \(i>r\).</li>
<li><b>Uniek?</b> \(\Sigma\) wel. Zijn \(\sigma_1>\dots>\sigma_r\) verschillend, dan is ook elke \(v_i\) met \(i\le r\) uniek, op een factor met modulus 1 na (reëel: op het teken na). Daarna ligt \(u_i\) vast door
$$Av_i=\sigma_iu_i. \tag{12.2}$$</li>
<li><b>Normen.</b> \(\|A\|_2=\sigma_1\) en \(\|A\|_F=\sqrt{\sigma_1^2+\dots+\sigma_r^2}\).</li></ul>`));
    add(root, P(tex`<p>Alles volgt uit \(A=U\Sigma V^*\).</p>
<p><b>Som van lagen.</b> Kolom \(i\) van \(U\Sigma\) is \(\sigma_iu_i\), en rij \(i\) van \(V^*\) is \(v_i^*\). Kolom maal rij geeft \(A=\sum_i\sigma_iu_iv_i^*\).</p>
<p><b>Kolomruimte.</b> Volgens die som is \(Ax\) altijd een combinatie van \(u_1,\dots,u_r\). Omgekeerd ligt elke \(u_i=Av_i/\sigma_i\) in de kolomruimte.</p>
<p><b>Nulruimte.</b> Voor \(i>r\) is \(Av_i=0\). Dat zijn \(n-r\) vectoren, precies de dimensie van de nulruimte.</p>
<p><b>Formule (12.1).</b> Omdat \(U^*U=I\), is \(A^*A=V\Sigma^*U^*U\Sigma V^*=V\Sigma^*\Sigma V^*\). Vermenigvuldig rechts met \(V\).</p>
<p><b>Normen.</b> Neem \(x\) met lengte 1. Dan heeft ook \(y=V^*x\) lengte 1, en is \(\|Ax\|_2^2=\|\Sigma y\|_2^2=\sum_i\sigma_i^2|y_i|^2\le\sigma_1^2\). Voor \(x=v_1\) geldt gelijkheid. Unitaire matrices veranderen ook de Frobeniusnorm niet, dus \(\|A\|_F=\|\Sigma\|_F\).</p>`, 'Waarom klopt dit?'));
    add(root, tex`<div class="prose"><p><b>In het voorbeeld</b> is \(\|A\|_F^2=3^2+4^2+5^2=50\), en ook \(\sigma_1^2+\sigma_2^2=45+5=50\).</p>
<h2>Hoe doet een computer het?</h2>
<p>Neem \(m\ge n\). Is dat niet zo, dan werk je met \(A^*\). Het gaat in twee fasen.</p>
<p><b>Fase 1: maak zo veel mogelijk nullen.</b> Vermenigvuldig links en rechts met orthogonale matrices. Dat verandert de singuliere waarden niet. Voor een \(4\times3\)-matrix, met de nieuwe nullen in het rood:</p><figure class="fig-plot"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:16px 10px">${patroon('links:<br>kolom 1', ['xxx', 'nxx', 'nxx', 'nxx'])}${patroon('rechts:<br>rij 1', ['xxn', '0xx', '0xx', '0xx'])}${patroon('links:<br>kolom 2', ['xx0', '0xx', '0nx', '0nx'])}${patroon('links:<br>kolom 3', ['xx0', '0xx', '00x', '00n'])}</div></figure>
<p>Er blijft een <b>bidiagonale</b> matrix \(A_0\) over: enkel de diagonaal en de lijn erboven zijn niet nul.</p>
$$Q_l^*AQ_r=\begin{bmatrix}A_0\\0\end{bmatrix}$$
<p>Bij eigenwaarden (§9.2.1) lukte dat niet. Daar moet links en rechts dezelfde \(Q\) staan, en dan raak je maar tot een Hessenberg-matrix. Hier mag je \(Q_l\) en \(Q_r\) <b>apart kiezen</b>.</p>
<p><b>Fase 2: bereken de SVD van \(A_0\)</b> met een iteratief algoritme:</p>
$$A_0=U_0\Sigma_0V_0^* \tag{12.3}$$
<p>Zet dat terug in fase 1, dan heb je de SVD van \(A\):</p>
$$A=\underbrace{Q_l\begin{bmatrix}U_0\\0\end{bmatrix}}_{U}\,\Sigma_0\,\underbrace{V_0^*Q_r^*}_{V^*}$$
<p>Hier is \(U\) maar \(m\times n\), want de nulrijen van \(\Sigma\) zijn weggelaten. Dat heet de <b>dunne SVD</b>.</p>
<h2>Waarom niet via \(A^*A\)?</h2>
<p>Met de hand gebruik je \(A^TA\). Een computer doet dat beter niet, want <b>kwadrateren maakt kleine getallen nog kleiner</b>.</p>
<p>Neem \(\sigma_1=1\) en \(\sigma_2=10^{-9}\). Een computer maakt op elke eigenwaarde een fout van ongeveer \(10^{-16}\) keer de norm van de matrix:</p><figure class="fig-plot">${ruis()}</figure>
<ul><li><b>Via \(A_0^*A_0\)</b> zoek je \(\sigma_2^2=10^{-18}\). Dat is honderd keer kleiner dan de fout, dus \(\sigma_2\) is verloren.</li>
<li><b>Via een matrix \(H\)</b> met eigenwaarden \(\pm\sigma_i\) zoek je \(10^{-9}\) zelf. Dan blijven er ongeveer 7 juiste cijfers over.</li></ul>
<p>Die matrix is</p>
$$H=\begin{bmatrix}0&A_0^*\\A_0&0\end{bmatrix}.$$
<p>Je hoeft er geen matrices voor te vermenigvuldigen. Haar eigenvectoren bevatten meteen de \(v_i\) en de \(u_i\):</p>
$$H\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}=\begin{bmatrix}V_0&V_0\\U_0&-U_0\end{bmatrix}\begin{bmatrix}\Sigma_0&0\\0&-\Sigma_0\end{bmatrix}$$
${P(tex`<p>Neem één kolom. Uit \(A_0v_i=\sigma_iu_i\) en \(A_0^*u_i=\sigma_iv_i\) volgt</p>
$$H\begin{bmatrix}v_i\\u_i\end{bmatrix}=\begin{bmatrix}A_0^*u_i\\A_0v_i\end{bmatrix}=\sigma_i\begin{bmatrix}v_i\\u_i\end{bmatrix}.$$
<p>Met \((v_i,-u_i)\) krijg je op dezelfde manier \(-\sigma_i\). De eigenwaarden van \(H\) zijn dus \(\pm\sigma_1,\dots,\pm\sigma_n\).</p>`, 'Waarom klopt dit?')}</div>`);
    ui.quiz(root, { q: 'Een 5×3-matrix heeft singuliere waarden 4, 1 en 0. Wat is de dimensie van de nulruimte, en wat is ‖A‖_F?',
      opts: ['1 en √17', '2 en 5', '1 en 4', '3 en √17'], correct: 0,
      why: 'Er zijn twee singuliere waarden verschillend van nul, dus de rang is 2. De nulruimte heeft dimensie n − r = 3 − 2 = 1. Verder is ‖A‖_F = √(16 + 1) = √17.' });
  },
});
