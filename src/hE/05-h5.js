/* =====================================================================
   Examenvragen · hoofdstuk 5: Benaderen door middel van splinefuncties
   ===================================================================== */

/* Kubische B-splines op de knopen 0,1,…,5, aangevuld met -3,-2,-1 en 6,7,8 */
const H5_T = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8];
function h5BsplineFig(metSom) {
  const xs = range(0, 4.999, 251);
  const series = [];
  for (let i = 0; i < 8; i++) series.push({ pts: xs.map(x => [x, bspl(H5_T, i, 3, x)]), color: KLEUR[i % 4], width: 2 });
  if (metSom) series.push({ pts: xs.map(x => [x, H5_T.slice(0, 8).reduce((s, _, i) => s + bspl(H5_T, i, 3, x), 0)]), color: 'var(--muted)', width: 1.6, dash: '5 4', label: 'som van alle B-splines' });
  return tex`<figure class="fig-plot">${ui.plot({ x: [0, 5], y: [0, 1.05], width: 560, height: 200, xticks: [0, 1, 2, 3, 4, 5], yticks: [0, 0.5, 1], aria: 'kubische B-splines op de knopen 0 tot 5', series })}
<figcaption>De 8 kubische B-splines \(N_{-3,4},\ldots,N_{4,4}\) op \([0,5]\) met knopen \(t_i=i\). Elke B-spline leeft op 4 intervallen, is daar positief en elders nul.${metSom ? ' Samen tellen ze op tot 1.' : ''}</figcaption></figure>`;
}
function h5MachtFig() {
  const xs = range(0, 5, 251), knopen = [1, 2, 3, 4];
  const series = knopen.map((t, i) => ({ pts: xs.map(x => [x, Math.max(0, x - t) ** 3]), color: KLEUR[i], width: 2, label: `\\((x-${t})_+^3\\)` }));
  return tex`<figure class="fig-plot">${ui.plot({ x: [0, 5], y: [0, 8], width: 560, height: 200, xticks: [0, 1, 2, 3, 4, 5], aria: 'afgeknotte machten van graad 3', series })}
<figcaption>Afgeknotte machten \((x-t_i)_+^3\) voor \(t_i=1,2,3,4\). Ze zijn nul links van \(t_i\) en groeien rechts ervan als een derdemachtsveelterm. Samen met \(1,x,x^2,x^3\) vormen ze een basis, maar ze zijn bijna afhankelijk.</figcaption></figure>`;
}
/* Spaarsheidspatroon van de matrix A (10 meetpunten, knopen 0..4, kubisch) en van AᵀA */
function h5Patroon() {
  const t = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
  const xr = [0.2, 0.6, 1.1, 1.5, 1.9, 2.3, 2.8, 3.1, 3.5, 3.9];
  const A = xr.map(x => Array.from({ length: 7 }, (_, i) => bspl(t, i, 3, x)));
  const G = Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, j) => xr.reduce((s, _, r) => s + A[r][i] * A[r][j], 0)));
  const spy = (M, aria) => `<table class="spy" aria-label="${aria}"><tbody>${M.map(r => `<tr>${r.map(v => `<td>${Math.abs(v) > 1e-12 ? '•' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return tex`<div class="spy-pair"><div>${spy(A, 'patroon van A, 10 bij 7')}<p>\(A\), \(10\times7\)</p></div><div>${spy(G, 'patroon van de normaalmatrix, 7 bij 7')}<p>\(A^TA\), \(7\times7\)</p></div></div>`;
}

examLes({
  id: 'hE-h5',
  title: 'Hoofdstuk 5 · Splinefuncties',
  lead: 'Twee examenvragen over kubische splines, B-splines en het algoritme van de Boor.',
  vragen: [
    {
      titel: 'Vraag 5.1 · Kubische splinefuncties',
      stem: tex`<p>Bespreek het begrip kubische splinefunctie.</p>`,
      les: [['h5-splines', 'Splinefuncties'], ['h5-bspline-def', 'B-splines'], ['h6-splinefit', 'Discrete benadering met splines']],
      delen: [
        {
          q: tex`Geef een definitie.`,
          a: tex`<p>Neem knooppunten \(a=t_0<t_1<\cdots<t_n=b\). Een kubische splinefunctie met die knooppunten is een functie \(s\) op \([a,b]\) met twee eigenschappen.</p>
<ol><li>Op elk deelinterval \([t_{i-1},t_i]\) is \(s\) een veelterm van graad 3 of lager.</li>
<li>\(s\), \(s'\) en \(s''\) zijn continu op \([a,b]\).</li></ol>
<p>Het is het geval \(k=3\) van Definitie 5.2.1. In de inwendige knooppunten mag enkel de derde afgeleide springen. Zo krijg je een kromme zonder zichtbare knikken, want het oog ziet sprongen in de kromming en die zijn er niet.</p>`,
        },
        {
          q: tex`Wat is de dimensie van de bijhorende splineruimte? Bewijs die formule.`,
          a: tex`<p><b>Antwoord.</b> De dimensie is \(n+3\), en in het algemeen \(n+k\) voor graad \(k\) (Stelling 5.2.1).</p>
<h4>1. Tel de vrijheidsgraden</h4>
<p>Er zijn \(n\) deelintervallen met elk een veelterm met 4 coëfficiënten, dus \(4n\) getallen. In elk van de \(n-1\) inwendige knooppunten leg je 3 voorwaarden op, namelijk continuïteit van \(s\), \(s'\) en \(s''\). Er blijven</p>
$$4n-3(n-1)=n+3$$
<p>vrijheidsgraden over.</p>
<h4>2. De voorwaarden zijn onafhankelijk</h4>
<p>Dat de voorwaarden onafhankelijk zijn, zie je door een basis te maken. Op \([t_0,t_1)\) is \(s\) een veelterm \(a_0+a_1x+a_2x^2+a_3x^3\). Op \([t_1,t_2)\) tel je er een correctie \(q(x)\) bij. Die moet nul zijn links van \(t_1\), een kubische veelterm rechts ervan, en samen met \(q'\) en \(q''\) nul in \(t_1\). Dan is \(q(x)=c_1(x-t_1)_+^3\) met één vrije constante. Zo verder voor elk knooppunt geeft</p>
$$s(x)=\sum_{i=0}^3a_ix^i+\sum_{i=1}^{n-1}c_i(x-t_i)_+^3.$$
<p><b>Besluit.</b> Dat zijn \(4+(n-1)=n+3\) lineair onafhankelijke functies die elke kubische spline voortbrengen.</p>`,
        },
        {
          q: tex`Definieer en teken een basis van afgeknotte machtsfuncties en een basis van B-splines.`,
          a: () => tex`<h4>1. Afgeknotte machten</h4>
$$(x-t)_+^3=\begin{cases}0&x\le t\\(x-t)^3&x>t.\end{cases}$$
<p>Een basis is \(1,x,x^2,x^3,(x-t_1)_+^3,\ldots,(x-t_{n-1})_+^3\).</p>
${h5MachtFig()}
<h4>2. B-splines</h4>
<p>Voor de B-spline-basis voeg je 3 knopen links van \(t_0\) en 3 rechts van \(t_n\) toe. Dat geeft \(n+3\) B-splines \(N_{i,4}\) met \(i=-3,\ldots,n-1\). Je berekent ze met de recursie (5.27), vertrekkend van \(N_{i,1}=1\) op \([t_i,t_{i+1})\) en 0 elders,</p>
$$N_{i,k+1}(x)=\frac{x-t_i}{t_{i+k}-t_i}N_{i,k}(x)+\frac{t_{i+k+1}-x}{t_{i+k+1}-t_{i+1}}N_{i+1,k}(x).$$
${h5BsplineFig(false)}
<h4>3. Het verschil</h4>
<p>Het grote verschil is lokaliteit. Een afgeknotte macht is nul links van haar knoop maar groeit rechts ervan onbegrensd, dus ze speelt mee op het hele rechterdeel. De basis is bijna afhankelijk en geeft slecht geconditioneerde stelsels. Een B-spline is enkel niet nul op 4 opeenvolgende intervallen.</p>`,
        },
        {
          q: tex`Leg gedetailleerd uit hoe je de B-spline-basis zou gebruiken om een experimenteel gemeten functie te benaderen.`,
          a: tex`<p>Je hebt meetpunten \((x_r,f_r)\), \(r=1,\ldots,N\), met eventueel gewichten \(w_r\) die zeggen hoe nauwkeurig elke meting is.</p>
<ol><li>Kies de graad, bijna altijd 3.</li>
<li>Kies het aantal en de ligging van de knopen \(t_0<\cdots<t_n\). Meer knopen waar de functie snel verandert, minder waar ze vlak is. Veel minder knopen dan meetpunten, anders volg je de ruis.</li>
<li>Vul de knopenrij aan met 3 knopen links en 3 rechts.</li>
<li>Zoek \(s(x)=\sum_{i=-3}^{n-1}c_iN_{i,4}(x)\) die \(\sum_rw_r\bigl(f_r-s(x_r)\bigr)^2\) minimaliseert (6.21).</li>
<li>Los op. Ofwel het normaalstelsel \(Gc=b\) met \(g_{ij}=\sum_rw_rN_{i,4}(x_r)N_{j,4}(x_r)\) en \(b_i=\sum_rw_rN_{i,4}(x_r)f_r\). Die matrix is symmetrisch en heeft een bandstructuur, met \(g_{ij}=0\) als \(|i-j|>3\). Cholesky voor bandmatrices lost dat goedkoop op. Ofwel, stabieler, het overgedetermineerde stelsel \(DAc=Df\) met een QR-factorisatie met Givens-rotaties die de ijlheid uitbuit.</li></ol>
<p>Er is één voorwaarde. De normaalmatrix is pas inverteerbaar als in het gebied van elke B-spline minstens één meetpunt ligt (Schoenberg-Whitney, (6.23)). Anders is die coëfficiënt niet bepaald.</p>`,
        },
        {
          q: tex`Illustreer met een voorbeeld hoe het lineaire stelsel eruitziet. Het spaarsheidspatroon volstaat, de waarden zijn niet nodig.`,
          a: () => tex`<p>Neem knopen \(0,1,2,3,4\), dus \(n=4\) en 7 kubische B-splines \(N_{-3,4},\ldots,N_{3,4}\). Neem 10 meetpunten \(0.2,\ 0.6,\ 1.1,\ 1.5,\ 1.9,\ 2.3,\ 2.8,\ 3.1,\ 3.5,\ 3.9\). Rij \(r\) van \(A\) bevat \(N_{i,4}(x_r)\). Een bolletje is een element dat niet nul is.</p>
${h5Patroon()}
<p>Elke rij van \(A\) heeft precies 4 niet-nullen op opeenvolgende plaatsen, want in een punt dat geen knoop is zijn precies \(k+1=4\) B-splines niet nul. Bij stijgende \(x_r\) schuift het blok naar rechts en nooit terug naar links. De normaalmatrix \(A^TA\) is symmetrisch en heeft bandbreedte 3, want twee B-splines die meer dan 3 plaatsen uit elkaar liggen hebben geen gemeenschappelijk gebied.</p>`,
        },
      ],
    },
    {
      titel: 'Vraag 5.2 · B-splines en de Boor',
      stem: tex`<p>Bespreek B-splines.</p>`,
      les: [['h5-bspline-def', 'B-splines'], ['h5-bspline-eig', 'Eigenschappen van B-splines'], ['h5-deboor', 'Het algoritme van de Boor'], ['h5-uitbreidingen', 'Uitbreidingen']],
      delen: [
        {
          q: tex`Geef de definitie van genormaliseerde B-splines en teken een basis van B-splines. Zorg dat de belangrijkste eigenschappen zichtbaar zijn op je tekening.`,
          a: () => tex`<p>De gewone B-spline van graad \(k\) is een gedeelde differentie van orde \(k+1\), naar de variabele \(t\), van de afgeknotte macht.</p>
$$M_{i,k+1}(x)=\Delta_t^{k+1}(t_i,\ldots,t_{i+k+1})\,(t-x)_+^k.$$
<p>De genormaliseerde B-spline is \(N_{i,k+1}(x)=(t_{i+k+1}-t_i)\,M_{i,k+1}(x)\). Je rekent ze in de praktijk uit met de recursie (5.27), vertrekkend van de stapfuncties \(N_{i,1}\).</p>
${h5BsplineFig(true)}
<p>Wat je op de tekening moet zien.</p>
<ul><li>\(N_{i,k+1}\) is nul buiten \([t_i,t_{i+k+1}]\). Ze leeft op \(k+1\) intervallen en hangt af van \(k+2\) knopen (Eigenschap 5.2).</li>
<li>Binnen dat gebied is ze strikt positief (Eigenschap 5.4).</li>
<li>Op \([t_0,t_n]\) tellen alle B-splines op tot 1 (Eigenschap 5.6).</li>
<li>In een punt dat geen knoop is, zijn precies \(k+1\) B-splines niet nul. In een knoop zijn het er \(k\).</li>
<li>Ze zijn \(k-1\) keer continu afleidbaar in enkelvoudige knopen. Bij gelijke afstanden zijn ze verschoven kopieën van elkaar.</li></ul>`,
        },
        {
          q: tex`Hoe worden deze B-splines gecombineerd tot de algemene splinefunctie \(s(x)\)?`,
          a: tex`<p>Met de knopen \(t_0,\ldots,t_n\) en de \(2k\) extra knopen \(t_{-k},\ldots,t_{-1}\) en \(t_{n+1},\ldots,t_{n+k}\) heb je \(n+k\) B-splines. Dat is precies de dimensie van de splineruimte, en ze vormen een basis. Elke spline van graad \(k\) is dus</p>
$$s(x)=\sum_{i=-k}^{n-1}c_i\,N_{i,k+1}(x). \tag{5.32}$$
<p>De coëfficiënten \(c_i\) heten ook controlepunten. Omdat de B-splines lokaal zijn, verandert een \(c_i\) de spline enkel op \([t_i,t_{i+k+1}]\).</p>`,
        },
        {
          q: tex`Leg uit en bewijs hoe je deze splinefunctie efficiënt kan evalueren.`,
          a: tex`<h4>1. Het algoritme</h4>
<p>Met het algoritme van de Boor (Stelling 5.3.3). Zij \(x\in[t_j,t_{j+1})\). Stel \(c_i^{[0]}=c_i\) en reken voor \(r=1,\ldots,k\)</p>
$$c_i^{[r]}=\alpha_{i,r}\,c_i^{[r-1]}+(1-\alpha_{i,r})\,c_{i-1}^{[r-1]},\qquad \alpha_{i,r}=\frac{x-t_i}{t_{i+k+1-r}-t_i}.$$
<p>Dan is \(s(x)=c_j^{[k]}\).</p>
<h4>2. Bewijs</h4>
<p>Vul in (5.32) de recursie (5.27) in. Je krijgt twee sommen, een met \(N_{i,k}\) en een met \(N_{i+1,k}\). Verschuif de index in de tweede som, zodat beide over \(N_{i,k}\) lopen. De termen voor \(i=-k\) en \(i=n\) vallen weg omdat die B-splines op \([t_0,t_n]\) nul zijn. Wat overblijft is</p>
$$\begin{aligned}s(x)&=\sum_{i=-(k-1)}^{n-1}\Bigl(c_i\frac{x-t_i}{t_{i+k}-t_i}+c_{i-1}\frac{t_{i+k}-x}{t_{i+k}-t_i}\Bigr)N_{i,k}(x)\\&=\sum_{i=-(k-1)}^{n-1}c_i^{[1]}N_{i,k}(x).\end{aligned}$$
<p>Je hebt de graad met één verlaagd en nieuwe coëfficiënten \(c_i^{[1]}\) gekregen. Herhaal dit \(k\) keer, dan blijft \(s(x)=\sum_ic_i^{[k]}N_{i,1}(x)\) over. Voor \(x\in[t_j,t_{j+1})\) is enkel \(N_{j,1}(x)=1\) niet nul. Dus \(s(x)=c_j^{[k]}\).</p>
<h4>3. Waarom efficiënt?</h4>
<p>Je hebt enkel de \(k+1\) coëfficiënten \(c_{j-k},\ldots,c_j\) nodig, en de tabel vraagt \(k(k+1)/2\) bewerkingen van de vorm \(\alpha a+(1-\alpha)b\). Dat is onafhankelijk van \(n\). Je moet de B-splines niet apart uitrekenen.</p>
<p>Omdat \(0\le\alpha_{i,r}\le1\) zijn het convexe combinaties, wat het algoritme ook stabiel maakt.</p>
<h4>4. Voorbeeld</h4>
<p>Neem \(k=2\), knopen \(t_i=i\), \(c_0=1\), \(c_1=3\), \(c_2=2\) en \(x=2.5\in[t_2,t_3)\).</p>
$$\begin{aligned}c_1^{[1]}&=0.75\cdot3+0.25\cdot1=2.5,\\c_2^{[1]}&=0.25\cdot2+0.75\cdot3=2.75,\\c_2^{[2]}&=0.5\cdot2.75+0.5\cdot2.5=2.625.\end{aligned}$$
<p>Ter controle is \(N_{0,3}(2.5)=0.125\), \(N_{1,3}(2.5)=0.75\) en \(N_{2,3}(2.5)=0.125\), en \(1\cdot0.125+3\cdot0.75+2\cdot0.125=2.625\).</p>`,
        },
        {
          q: tex`Wat verandert er als er samenvallende knooppunten gebruikt worden? Wanneer zou je dat gebruiken?`,
          a: tex`<h4>1. Pas de definitie aan</h4>
<p>Je past eerst de definitie van de gedeelde differentie aan. Bij samenvallende punten gebruik je de afgeleide,</p>
$$f[x_i,\ldots,x_j]=\frac{f^{(j-i)}(x_i)}{(j-i)!}\quad\text{als }x_i=\cdots=x_j. \tag{5.38}$$
<p>Met die definitie blijven de B-splines, de recursie en het algoritme van de Boor gewoon werken.</p>
<h4>2. De gladheid verandert</h4>
<ul><li>In een enkelvoudige knoop zijn de afgeleiden tot orde \(k-1\) continu.</li>
<li>In een \(l\)-voudige knoop met \(l\le k\) zijn ze continu tot orde \(k-l\).</li>
<li>In een \((k+1)\)-voudige knoop mag de spline zelf springen.</li>
<li>Meervoudigheid \(k+2\) of hoger geeft een B-spline die overal nul is, dat sluit je uit.</li></ul>
<h4>3. Wanneer gebruik je dat?</h4>
<p>Bij een kubische spline geeft een dubbele knoop dus een sprong in de kromming, een drievoudige een knik en een viervoudige een sprong. Je gebruikt dit om functies of krommen te modelleren met een knik of een sprong op een bekende plaats, zoals een signaal dat plots verandert.</p>`,
        },
      ],
    },
  ],
});
