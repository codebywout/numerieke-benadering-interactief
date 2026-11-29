/* =====================================================================
   Hoofdstuk 10 · studiehulp per les
   Fragment: build.js plakt alle bestanden uit src/h10/ in volgorde aan
   elkaar binnen één functie. Per les:
     kern:   samenvatting in genummerde kernpunten (onderaan)
     oefen:  "Test jezelf"-vragen met uitgewerkte oplossing (onderaan);
             t = 'begrip' | 'reken' | 'examen'
   ===================================================================== */

const STUDIE = {

  /* ------------------------------------------------------------------ */
  'h10-start': {
    kern: [
      tex`"Lineair" gaat over de <b>onbekende parameters</b>, niet over de vorm van de kromme. \(\sum_kc_k\phi_k(t)\) met gekende \(\phi_k\) is lineair in de \(c_k\), ook als de \(\phi_k\) sinussen of exponentiëlen zijn.`,
      tex`Zit een onbekende <b>in</b> een basisfunctie (een frequentie \(\omega_k\), een fase \(\varphi_k\), een vervalconstante \(\lambda_k\)), dan is het kleinste-kwadratenprobleem <b>niet-lineair</b>: Voorbeeld 10.1 (10.1)–(10.2) en Voorbeeld 10.2 (10.3).`,
      tex`Algemene vorm (10.6): \(c=\arg\min_cF(c)\), met \(F\) de kwadratensom van de residu's. Er is geen lineair stelsel meer; je zoekt iteratief (hoofdstuk 11).`,
      tex`Niet-lineaire problemen kunnen <b>veel lokale minima</b> hebben. De startwaarde bepaalt welk minimum een methode vindt.`,
      tex`Voorbeeld: bij een sinus op een rooster met stap \(\Delta t\) geven \(\omega\), \(\omega+2\pi/\Delta t\) en \(2\pi/\Delta t-\omega\) dezelfde waarden in de meetpunten (aliasing).`,
    ],
    oefen: [
      { t: 'begrip', q: tex`<p>Welke van deze modellen zijn lineair in hun onbekenden? (a) \(y=a\cos t+b\,t^2\), onbekend \(a,b\). (b) \(y=a\,e^{-\lambda t}+b\), onbekend \(a,b,\lambda\). (c) \(y=a\sin(2t+\varphi)\), onbekend \(a,\varphi\).</p>`,
        a: tex`<ul><li>(a) Lineair: \(\cos t\) en \(t^2\) zijn gekende basisfuncties.</li>
<li>(b) Niet-lineair, door \(\lambda\) in de exponent. Ligt \(\lambda\) vast, dan is het lineair in \(a\) en \(b\).</li>
<li>(c) Niet-lineair in \(\varphi\). Maar \(a\sin(2t+\varphi)\) \(=(a\cos\varphi)\sin2t\) \(+\,(a\sin\varphi)\cos2t\): met de nieuwe onbekenden \(p=a\cos\varphi\), \(q=a\sin\varphi\) wordt het lineair. Een onbekende fase bij gekende frequentie is dus te herschrijven; een onbekende frequentie niet.</li></ul>` },
      { t: 'reken', q: tex`<p>Je meet een signaal op \(t_i=0.25\,i\) en past \(y=a\sin(\omega t)\) aan. De echte frequentie is \(\omega=2\). Welke andere frequenties tussen 0 en 30 passen exact even goed?</p>`,
        a: tex`<p>Hier is \(2\pi/\Delta t=8\pi\approx25.13\). Op het rooster geven ook</p>
<ul><li>\(\omega+8\pi\approx27.13\) (dezelfde waarden), en</li>
<li>\(8\pi-\omega\approx23.13\) (tegengestelde waarden, het teken gaat in \(a\)).</li></ul>
<p>De residufunctie van \(\omega\) heeft dus minstens drie even diepe minima tussen 0 en 30.</p>` },
      { t: 'begrip', q: tex`<p>Waarom heeft een lineair kleinste-kwadratenprobleem geen startwaarde nodig, en een niet-lineair wel?</p>`,
        a: tex`<p>Lineair: de kwadratensom is een kwadratische, convexe functie van de onbekenden. Haar minimum volgt rechtstreeks uit één lineair stelsel (normaalstelsel of QR), zonder te zoeken.</p>
<p>Niet-lineair: de kwadratensom heeft geen vaste vorm meer en is meestal niet convex. Een iteratieve methode vertrekt ergens, daalt af en komt in het minimum terecht dat "het dichtst" bij de start ligt. Een andere startwaarde kan een ander (lokaal) minimum geven.</p>` },
      { t: 'examen', q: tex`<p>Schrijf voor Voorbeeld 10.1 met \(n=1\) (twee golven) de onbekenden en de te minimaliseren functie \(F(c)\) uit. Hoeveel onbekenden zijn er? Welke daarvan komen lineair voor?</p>`,
        a: tex`<p>Model \(y_1(t)=a_0\sin(\omega_0t+\varphi_0)\) \(+\,a_1\sin(\omega_1t+\varphi_1)\). Onbekenden \(c=(a_0,\omega_0,\varphi_0,a_1,\omega_1,\varphi_1)\): zes stuks.</p>
<p>\(F(c)=\sum_{i=1}^N\big|y_i-y_1(t_i)\big|^2\), zoals in (10.2).</p>
<p>Lineair: \(a_0\) en \(a_1\). Liggen de \(\omega_k\) en \(\varphi_k\) vast, dan blijft een lineair probleem in \(a_0,a_1\) over. Dat gebruikt variable projection (volgende les).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h10-exponentieel': {
    kern: [
      tex`Model (10.4): \(y=a\,e^{-\lambda t}\). Lineair in \(a\), niet-lineair in \(\lambda\).`,
      tex`Jacobiaan van \(r_i=y_i-a\,e^{-\lambda t_i}\): \(\partial r_i/\partial a=-e^{-\lambda t_i}\), \(\partial r_i/\partial\lambda=a\,t_i\,e^{-\lambda t_i}\). Liggen de \(t_i\) dicht bij elkaar, dan zijn de kolommen bijna evenwijdig.`,
      tex`<b>Log-truc</b> (10.5): \(\log y=\log a-\lambda t\) is lineair, maar minimaliseert fouten op \(\log y\), ongeveer <b>relatieve</b> fouten. Dat is niet de kleinste-kwadratenoplossing van (10.4) (Opmerking 10.1). Bruikbaar als startwaarde.`,
      tex`<b>Variable projection:</b> elimineer de lineaire parameters. Voor vaste \(\lambda\) is \(a(\lambda)=\phi^+y\); minimaliseer daarna enkel \(\|y-\phi\phi^+y\|\) over \(\lambda\). Minder onbekenden in het niet-lineaire zoekprobleem.`,
      tex`Opmerking 10.2: PCA zit tussen lineair en niet-lineair in: een lineaire benadering, gevolgd door een niet-lineaire keuze van de grootste termen.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Data \((t,y)=(0,3)\) en \((2,1)\), model \(y=a\,e^{-\lambda t}\), startwaarde \((a,\lambda)=(3,\tfrac12)\). Bereken het residu en de Jacobiaan.</p>`,
        a: tex`<p>Voorspellingen: \(3\) en \(3e^{-1}\approx1.104\). Residu \(r=(0,\ 1-1.104)=(0,\ -0.104)\).</p>
<p>Rij 1 (\(t=0\)): \([-1,\ 0]\). Rij 2 (\(t=2\)): \([-e^{-1},\ 3\cdot2\cdot e^{-1}]\) \(\approx[-0.368,\ 2.207]\).</p>
<p>Controle: per rij is de tweede kolom \(-a\,t_i\) maal de eerste, hier \(-6\cdot(-0.368)=2.207\).</p>` },
      { t: 'begrip', q: tex`<p>De data \((0,8)\), \((1,4)\), \((2,2)\) liggen exact op een dalende exponentiële. Geeft de log-fit hier de kleinste-kwadratenoplossing?</p>`,
        a: tex`<p>Ja. De punten liggen exact op \(8\cdot2^{-t}=8e^{-(\ln2)t}\), dus \(\log y\) ligt exact op een rechte. De log-fit vindt die rechte met residu nul, en dan is ook het echte residu nul: het kleinst mogelijke.</p>
<p>Het verschil tussen beide fits verschijnt pas als de data <b>ruis</b> bevatten. Dan wegen ze de fouten anders.</p>` },
      { t: 'reken', q: tex`<p>Data \((0,2)\) en \((1,1)\), model \(y=a\,e^{-\lambda t}\). Bereken voor vaste \(\lambda=1\) de beste \(a\) en de kwadratensom die overblijft (variable projection).</p>`,
        a: tex`<p>\(\phi=[1\ \ e^{-1}]^T\approx[1\ \ 0.368]^T\), \(y=[2\ \ 1]^T\).</p>
<p>\(\phi^Ty=2+0.368=2.368\) en \(\phi^T\phi=1+0.135=1.135\), dus \(a(1)=2.368/1.135\approx2.086\).</p>
<p>Kwadratensom: \(\|y\|^2-\dfrac{(\phi^Ty)^2}{\phi^T\phi}\) \(=5-\dfrac{2.368^2}{1.135}\) \(\approx0.062\).</p>
<p>Ter vergelijking: met \(\lambda=\ln2\) en \(a=2\) gaat de kromme exact door beide punten (kwadratensom 0). Dat is dus het minimum over \(\lambda\).</p>` },
      { t: 'examen', q: tex`<p>Leg uit waarom de log-fit kleine \(y\)-waarden zwaarder laat doorwegen. Gebruik een eerste-orde-benadering van \(\log(y+\Delta y)\).</p>`,
        a: tex`<p>\(\log(y+\Delta y)\approx\log y+\dfrac{\Delta y}{y}\). Een meetfout \(\Delta y\) wordt na de logaritme een fout \(\Delta y/y\).</p>
<p>De log-fit minimaliseert \(\sum_i(\Delta y_i/y_i)^2\): elke absolute fout krijgt gewicht \(1/y_i^2\). Een fout van \(0.5\) bij \(y=0.5\) telt even zwaar als een fout van \(4\) bij \(y=4\). Kleine waarden (vaak de minst betrouwbare, aan de staart van het verval) trekken de fit dus naar zich toe.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h10-activatie': {
    kern: [
      tex`Probleem (Figuur 10.1): punten in \(\mathbb{R}^2\) met label A of B; zoek een functie die nieuwe punten indeelt. Gelabelde trainingsdata: <b>gesuperviseerd leren</b>.`,
      tex`Een neuraal netwerk past herhaald een eenvoudige, niet-lineaire <b>activatiefunctie</b> toe: binaire stap (10.7), sigmoïde (10.8), \(\tanh\), \(\arctan\), ReLU.`,
      tex`Sigmoïde: \(\sigma(x)=1/(1+e^{-x})\) en \(\sigma'=\sigma(1-\sigma)\) (10.9). De afgeleide is gratis zodra \(\sigma(x)\) berekend is; maximaal \(\tfrac14\) in \(x=0\), bijna nul voor grote \(|x|\) (verzadiging).`,
      tex`\(f(ax+b)\): gewicht \(a\) bepaalt de steilheid, bias \(b\) de plaats. De overgang ligt bij \(x=-b/a\).`,
      tex`De binaire stap is onbruikbaar voor gradiëntmethodes (afgeleide overal nul). ReLU is in \(0\) niet differentieerbaar, maar elke waarde in \([0,1]\) is daar een subgradiënt.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Bekijk \(\sigma(2x-3)\). Waar ligt het midden van de overgang, en hoe groot is de helling daar?</p>`,
        a: tex`<p>Midden: \(2x-3=0\), dus \(x=1.5\). Helling: \(\dfrac{d}{dx}\sigma(2x-3)=2\,\sigma'(2x-3)\). In het midden is \(\sigma'(0)=\tfrac14\), dus de helling is \(2\cdot\tfrac14=\tfrac12\).</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat \(\tanh x=2\sigma(2x)-1\). Wat betekent dat voor een netwerk met \(\tanh\) in plaats van de sigmoïde?</p>`,
        a: tex`<p>\(2\sigma(2x)-1=\dfrac{2}{1+e^{-2x}}-1\) \(=\dfrac{1-e^{-2x}}{1+e^{-2x}}\). Vermenigvuldig teller en noemer met \(e^{x}\): \(\dfrac{e^x-e^{-x}}{e^x+e^{-x}}=\tanh x\).</p>
<p>\(\tanh\) is dus een geschaalde en verschoven sigmoïde. De factor 2 binnenin gaat in de gewichten, de factor 2 en de \(-1\) buiten in de gewichten en biases van de volgende laag. Beide netwerken kunnen dezelfde functies voorstellen; de training kan wel anders verlopen.</p>` },
      { t: 'reken', q: tex`<p>Bereken \(\sigma(-1)\), \(\sigma(0.5)\) en de bijbehorende afgeleiden.</p>`,
        a: tex`<p>\(\sigma(-1)=1/(1+e)\approx0.269\), \(\sigma'(-1)\approx0.269\cdot0.731\approx0.197\).</p>
<p>\(\sigma(0.5)\approx0.622\), \(\sigma'(0.5)\approx0.622\cdot0.378\approx0.235\).</p>
<p>Merk op: \(\sigma(-x)=1-\sigma(x)\), dus \(\sigma'(-x)=\sigma'(x)\): de afgeleide is symmetrisch.</p>` },
      { t: 'begrip', q: tex`<p>Waarom kan een neuron met een sigmoïde "verzadigen", en waarom is dat een probleem bij training?</p>`,
        a: tex`<p>Voor grote \(|z|\) is \(\sigma(z)\) bijna 0 of 1 en \(\sigma'(z)=\sigma(1-\sigma)\approx0\). In backpropagation wordt elke gradiënt door dat neuron vermenigvuldigd met \(\sigma'(z)\), dus de gewichten ervoor krijgen bijna geen bijsturing: het neuron leert traag. ReLU heeft dat probleem niet voor positieve \(z\) (afgeleide 1).</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h10-lagen': {
    kern: [
      tex`Eén laag (10.10): \(a=\sigma(Wx+b)\), met \(x\) de uitvoer van de vorige laag. Neuron \(i\) berekent \(\sigma\big(\sum_jw_{ij}x_j+b_i\big)\).`,
      tex`<b>Afmetingen:</b> \(W\) heeft rijen = neuronen in de huidige laag, kolommen = neuronen in de vorige laag; \(b\) heeft evenveel componenten als de huidige laag. Parameters: \(n_{\text{uit}}n_{\text{in}}+n_{\text{uit}}\).`,
      tex`Netwerk van Figuur 10.3: \(2\to2\to3\to2\), uitvoer \(F(x)\) zoals in (10.11), van binnen naar buiten uitgerekend (voorwaartse doorgang). Samen 23 parameters.`,
      tex`Zonder activatiefunctie zijn opeengestapelde lagen samen één affiene afbeelding \(Wx+b\). De niet-lineariteit maakt diepte zinvol.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>\(x=[0\ \ 1]^T\), \(W=\begin{bmatrix}2&-1\\1&1\end{bmatrix}\), \(b=[0\ \ 0.5]^T\). Bereken de uitvoer van de laag met ReLU en met de sigmoïde.</p>`,
        a: tex`<p>\(Wx=[-1\ \ 1]^T\), dus \(z=Wx+b=[-1\ \ 1.5]^T\).</p>
<p>ReLU: \([0\ \ 1.5]^T\). Sigmoïde: \([\sigma(-1)\ \ \sigma(1.5)]^T\approx[0.269\ \ 0.818]^T\).</p>` },
      { t: 'reken', q: tex`<p>Hoeveel parameters heeft een netwerk \(3\to5\to1\) met bias in elke laag na de invoer? En \(784\to100\to10\) (handgeschreven cijfers van \(28\times28\) pixels)?</p>`,
        a: tex`<p>\(3\to5\to1\): \((5\cdot3+5)+(1\cdot5+1)\) \(=20+6=26\).</p>
<p>\(784\to100\to10\): \((100\cdot784+100)+(10\cdot100+10)\) \(=78\,500+1\,010\) \(=79\,510\).</p>` },
      { t: 'begrip', q: tex`<p>Waarom heeft de invoerlaag van het netwerk in Figuur 10.3 twee neuronen, en de uitvoerlaag ook twee?</p>`,
        a: tex`<p>Invoer: elk datapunt heeft twee coördinaten, dus \(x\in\mathbb{R}^2\). Uitvoer: er zijn twee categorieën; \(F(x)\in\mathbb{R}^2\) wordt vergeleken met het label \([1\ 0]^T\) (A) of \([0\ 1]^T\) (B), zie (10.12). De verborgen lagen (2 en 3 neuronen) zijn een vrije keuze.</p>` },
      { t: 'examen', q: tex`<p>Iemand laat in het \(2\to2\to3\to2\) netwerk alle activatiefuncties weg. Welke functies kan het nog voorstellen, en hoeveel parameters zijn er dan "echt" nodig?</p>`,
        a: tex`<p>Zonder activatie is \(F(x)=W^{[4]}\big(W^{[3]}(W^{[2]}x+b^{[2]})\) \(+\,b^{[3]}\big)+b^{[4]}\) \(=Wx+b\), met \(W=W^{[4]}W^{[3]}W^{[2]}\in\mathbb{R}^{2\times2}\) en een \(b\in\mathbb{R}^2\). Het netwerk stelt dus enkel affiene afbeeldingen voor: \(4+2=6\) parameters volstaan, in plaats van 23.</p>
<p>Gevolg voor classificatie: de grens \(F_1=F_2\) is een rechte. De punten van Figuur 10.1 zijn niet door een rechte te scheiden, dus dat netwerk kan het probleem niet oplossen.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h10-trainen': {
    kern: [
      tex`Labels (10.12): \([1\ 0]^T\) voor A, \([0\ 1]^T\) voor B. Een nieuw punt gaat naar A als \(F_1(x)\gt F_2(x)\).`,
      tex`Kost (10.13)/(10.14): \(\frac1N\sum_i\frac12\|y(x^{\{i\}})-a^{[L]}(x^{\{i\}})\|_2^2\). Trainen = deze kost minimaliseren over alle gewichten en biases \(c\): een niet-lineair kleinste-kwadratenprobleem.`,
      tex`De kost is <b>niet convex</b> en heeft lokale minima. Het resultaat hangt af van de startwaarde; exhaustief zoeken is onmogelijk. Dat motiveert hoofdstuk 11.`,
      tex`<b>Backpropagation</b> berekent de gradiënt laag per laag terug: \(\delta^{[L]}=\sigma'(z^{[L]})\circ(a^{[L]}-y)\), \(\delta^{[l]}=\sigma'(z^{[l]})\circ(W^{[l+1]})^T\delta^{[l+1]}\), en \(\partial\mathrm{Kost}/\partial W^{[l]}=\delta^{[l]}(a^{[l-1]})^T\).`,
      tex`Meer neuronen geven snel veel meer parameters (\(2\to4\to4\to2\): 42). Met meer parameters dan labels dreigt overfitting.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Een punt van categorie B krijgt netwerkuitvoer \(F=[0.4\ \ 0.8]^T\). Bereken zijn bijdrage \(\frac12\|y-F\|_2^2\) en de voorspelde klasse.</p>`,
        a: tex`<p>\(y=[0\ \ 1]^T\). \(\tfrac12\big((0-0.4)^2+(1-0.8)^2\big)\) \(=\tfrac12(0.16+0.04)=0.1\). Omdat \(F_2\gt F_1\) voorspelt het netwerk B: juist, al is de kost niet nul.</p>` },
      { t: 'reken', q: tex`<p>Herneem het \(1\to1\to1\) netwerk uit de les (\(x=1\), \(W^{[1]}=W^{[2]}=1\), biases 0), maar nu met label \(y=1\). Bereken de kost, \(\delta^{[2]}\), \(\delta^{[1]}\) en de gradiënten naar \(W^{[2]}\) en \(W^{[1]}\). In welke richting gaan de gewichten?</p>`,
        a: tex`<p>Voorwaarts (zoals in de les): \(a^{[1]}\approx0.731\), \(a^{[2]}\approx0.675\). Kost \(\tfrac12(0.675-1)^2\approx0.053\).</p>
<p>\(\delta^{[2]}=(a^{[2]}-y)\,a^{[2]}(1-a^{[2]})\) \(\approx(-0.325)\cdot0.219\approx-0.071\).</p>
<p>\(\delta^{[1]}=W^{[2]}\delta^{[2]}\,a^{[1]}(1-a^{[1]})\) \(\approx-0.071\cdot0.197\approx-0.014\).</p>
<p>\(\partial\mathrm{Kost}/\partial W^{[2]}=\delta^{[2]}a^{[1]}\approx-0.052\) en \(\partial\mathrm{Kost}/\partial W^{[1]}=\delta^{[1]}x\approx-0.014\).</p>
<p>Beide gradiënten zijn negatief, dus een stap \(W\leftarrow W-\alpha\,\partial\mathrm{Kost}/\partial W\) <b>verhoogt</b> beide gewichten: de uitvoer stijgt richting het label 1.</p>` },
      { t: 'begrip', q: tex`<p>Waarom is \(\delta^{[1]}\) in zo'n netwerk meestal kleiner dan \(\delta^{[2]}\)?</p>`,
        a: tex`<p>Bij elke stap terug wordt vermenigvuldigd met \(\sigma'(z)\le\tfrac14\) (en met een gewicht). Zonder grote gewichten krimpt de gradiënt dus per laag. In diepe netwerken met sigmoïdes kan hij bijna verdwijnen ("vanishing gradient"); daarom gebruikt men vaak ReLU.</p>` },
      { t: 'examen', q: tex`<p>Toon aan dat de kost van het \(2\to2\to3\to2\) netwerk nooit één uniek minimum heeft. Hint: wissel twee neuronen van laag 3 om.</p>`,
        a: tex`<p>Wissel neuron 1 en 2 van laag 3: wissel rij 1 en 2 van \(W^{[3]}\) en van \(b^{[3]}\), en kolom 1 en 2 van \(W^{[4]}\). Laag 3 geeft dan dezelfde getallen in een andere volgorde, en \(W^{[4]}\) telt ze in de juiste volgorde op. \(F(x)\) verandert voor geen enkele \(x\), dus de kost ook niet.</p>
<p>Elk minimum \(c^*\) heeft dus een "gespiegeld" minimum met dezelfde kost, en meestal is dat een ander punt van \(\mathbb{R}^{23}\). Met 3 neuronen zijn er \(3!=6\) volgordes in laag 3 en \(2!=2\) in laag 2: tot 12 gelijkwaardige minima. Het probleem is dus zeker niet convex.</p>` },
    ],
  },

  /* ------------------------------------------------------------------ */
  'h10-uitbreidingen': {
    kern: [
      tex`Volle lagen schalen niet naar beelden: \(200\times200\times3=120\,000\) invoerwaarden, dus \(120\,000\) kolommen per gewichtsmatrix.`,
      tex`<b>CNN:</b> een kleine filter, op elke positie hergebruikt. De gewichtsmatrices zijn ijl en gestructureerd. Voorbeeld (10.15): \(D\) berekent verschillen van buren en detecteert randen.`,
      tex`1D-convolutie: \(y_k=\sum_nx_ng_{k-n}\). De filter \(g_0=1\), \(g_{-1}=-1\) geeft \(y_k=x_k-x_{k+1}\).`,
      tex`Parameters van een convolutielaag: (filterhoogte \(\times\) breedte \(\times\) kanalen) per filter, maal het aantal filters, plus één bias per filter. Onafhankelijk van de beeldgrootte.`,
      tex`<b>Regularisatie</b> (10.16): voeg \(\frac{\lambda}{N}\sum_l\|W^{[l]}\|^2\) toe aan de kost. De gradiënt krijgt \(+\frac{2\lambda}{N}W^{[l]}\): elke stap krimpt de gewichten met factor \(1-\frac{2\alpha\lambda}{N}\). Biases worden meestal niet gestraft.`,
    ],
    oefen: [
      { t: 'reken', q: tex`<p>Pas \(D\) uit (10.15) toe op \(x=[2\ \ 2\ \ 7\ \ 7\ \ 3\ \ 3]^T\). Waar liggen de randen?</p>`,
        a: tex`<p>De componenten zijn \(2-2\), \(2-7\), \(7-7\), \(7-3\) en \(3-3\), dus \(Dx=[0\ \ {-5}\ \ 0\ \ 4\ \ 0]^T\).</p>
<p>Randen tussen \(x_2\) en \(x_3\) (stijging met 5, dus negatief verschil) en tussen \(x_4\) en \(x_5\) (daling met 4).</p>` },
      { t: 'reken', q: tex`<p>Een convolutielaag krijgt een invoer met 32 kanalen en past 64 filters van \(3\times3\) toe. Hoeveel parameters? Vergelijk met de laag uit de les.</p>`,
        a: tex`<p>Per filter \(3\cdot3\cdot32=288\) gewichten. Met 64 filters: \(64\cdot288=18\,432\) gewichten, plus 64 biases: \(18\,496\) parameters.</p>
<p>In de les (3 kanalen, 32 filters): \(32\cdot27+32=896\). Het aantal kanalen telt mee in elke filter.</p>` },
      { t: 'reken', q: tex`<p>Met \(\alpha=0.05\), \(\lambda=1\) en \(N=100\): met welke factor krimpen de gewichten bij elke stap door de strafterm van (10.16)? Hoeveel blijft er na 1000 stappen van over als de datagradiënt nul zou zijn?</p>`,
        a: tex`<p>Factor \(1-\dfrac{2\alpha\lambda}{N}\) \(=1-\dfrac{2\cdot0.05\cdot1}{100}=0.999\).</p>
<p>Na 1000 stappen: \(0.999^{1000}\approx e^{-1}\approx0.37\). Zonder tegenkracht van de data zouden de gewichten dus exponentieel naar nul gaan.</p>` },
      { t: 'begrip', q: tex`<p>Waarom straft (10.16) de gewichten maar meestal niet de biases?</p>`,
        a: tex`<p>Grote gewichten maken een neuron gevoelig voor kleine veranderingen in zijn invoer: \(\sigma(Wx+b)\) verandert snel als \(\|W\|\) groot is. Dat geeft kronkelige grenzen die slecht veralgemenen.</p>
<p>Een bias verschuift enkel de drempel en verandert de gevoeligheid voor de invoer niet. Er is dus weinig reden om hem klein te houden.</p>` },
      { t: 'examen', q: tex`<p>Leg in eigen woorden uit hoe een CNN en Tikhonov-regularisatie elk overfitting tegengaan. Wat is het verschil in aanpak?</p>`,
        a: tex`<p><b>CNN:</b> legt vooraf <b>structuur</b> op. Veel gewichten zijn nul en de rest wordt gedeeld over alle posities. Er zijn gewoon minder vrije parameters, en die zijn lokaal te interpreteren (filters).</p>
<p><b>Tikhonov:</b> laat alle parameters vrij, maar bestraft grote gewichten in de kost. De effectieve vrijheid daalt, met \(\lambda\) als knop: \(\lambda=0\) laat overfitting toe, een grote \(\lambda\) geeft een gladde, mogelijk te eenvoudige grens. \(\lambda\) kies je met validatiedata (hoofdstuk 7).</p>` },
    ],
  },
};

lessons.forEach(l => { if (STUDIE[l.id]) Object.assign(l, STUDIE[l.id]); });
