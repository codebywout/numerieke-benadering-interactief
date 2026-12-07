/* =====================================================================
   Hoofdstuk 1 · stap 1: Wat is een benaderingsprobleem? (§1.1–1.2)
   ===================================================================== */
lessons.push({
  id: 'h1-vragen', title: 'Wat is een benaderingsprobleem?',
  lead: 'Waarover gaat deze cursus? Over het benaderen van functies en data met eenvoudige formules, en over de lineaire algebra om die benaderingen te berekenen. Vijf vragen keren daarbij steeds terug.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>Je hebt data, zoals meetpunten, een signaal of een beeld. Of je hebt een ingewikkelde functie. Je zoekt een <b>eenvoudige formule</b> met weinig parameters die er dicht bij ligt. Wat "eenvoudig" en "dicht bij" betekenen, hangt af van wat je met die formule wil doen.</p>
<p>Eén waarschuwing loopt door de hele cursus. Een kromme die door alle meetpunten gaat, volgt soms de ruis in plaats van het patroon. Meer nauwkeurig op de data is dus niet altijd beter.</p>

<h2>Context en motivatie</h2>
<p>Om in de ingenieurswetenschappen van idee tot product te komen, moet je veel kennis samenbrengen. Er zijn de <b>basiswetenschappen</b>, zoals thermodynamica, scheikunde, mechanica, fysica en elektromagnetisme. Ze beschrijven de wereld zoals de wetenschap die ontdekt heeft, en leiden vaak tot wiskundige beschrijvingen van wat we rondom ons zien. Daarnaast zijn er de <b>technologische disciplines</b>, zoals materiaalkunde, chemische proceskunde, machinebouw, bouwkunde, elektrische schakelingen, digitale communicatie en computerwetenschappen. Die gebruiken de wetenschappelijke kennis om iets te maken.</p>
<p>De numerieke analyse en de toegepaste wiskunde verbinden die twee. De <b>numerieke analyse</b> stelt methodes op om wiskundig geformuleerde problemen met een computer op te lossen. Ze analyseert die methodes en implementeert ze.</p>
<p>Neem een concreet doel, zoals een stillere windturbine of een nauwkeurigere scanner voor medische beeldvorming. De weg naar dat doel bestaat uit vijf stappen.</p>
<ol><li>Het fysische probleem beschrijven. Dat is de ontwerpvraag.</li>
<li>Een <b>wiskundig model</b> opstellen dat het systeem beschrijft.</li>
<li>Een <b>numeriek model</b> opstellen, waarvan je de oplossing op een computer kan berekenen.</li>
<li>De <b>numerieke methodes</b> opstellen om die oplossing effectief te berekenen.</li>
<li>Die methodes implementeren in software die ingenieurs in de toepassing kunnen gebruiken.</li></ol>
<p>Deze cursus gaat vooral over stap 3 en 4. Stap 5 komt aan bod in de oefenzittingen en practica. Er zijn twee onderwerpen.</p>
<ul><li><b>Benaderingstheorie.</b> Je stelt benaderingen op van functies. Soms is de functie gekend. Dat heet functiebenadering. Soms is ze ongekend en heb je enkel data die eruit voortkomen.</li>
<li><b>Numerieke methodes voor lineaire algebra.</b> Dat zijn de bouwstenen om die benaderingen efficiënt en nauwkeurig te berekenen.</li></ul>
<p>De cursus behandelt beide in één kader. Zo zie je dat onderwerpen die heel verschillend lijken, op dezelfde ideeën steunen. Dat dient twee doelen. Benaderingsproblemen duiken op in zowat elke ingenieursdiscipline. En de basisbegrippen van de benaderingstheorie zijn de hoeksteen van bijna alles in de numerieke analyse en de toegepaste wiskunde.</p>

<h2>De vijf vragen</h2>
<p>Bij elk benaderingsprobleem stel je dezelfde vijf vragen.</p>
<ol><li><b>Wat</b> wil je benaderen? Wat is de data, of de te benaderen functie?</li>
<li><b>Waarom</b> wil je benaderen? Wat is het doel, of de taak?</li>
<li><b>Waarmee</b> wil je benaderen? Welke benaderingsstrategie past bij het doel en bij de aard van de data?</li>
<li><b>Hoe beoordeel</b> je een benadering? Wat is het benaderingscriterium dat de beste kiest?</li>
<li><b>Hoe bereken</b> je de beste benadering? Welk algoritme, en hoe implementeer je het?</li></ol>
<p>Vraag 3 tot 5 vormen het grootste deel van de cursus. Deze les gaat over de eerste twee. De volgende les zet het kader, en daarna zie je met veeltermbenaderingen waarom de keuze van criterium en algoritme ertoe doet.</p>

<h2>Vraag 1, wat wil je benaderen?</h2>
<p>Benaderingsproblemen komen in veel vormen voor. De data kan <b>continu</b> of <b>discreet</b> zijn. Meetdata zijn bijna altijd discreet, bijvoorbeeld de pixels van een beeld of de samples van een tijdsreeks. Toch is het vaak zinvol om ze als een continue functie te zien, los van de resolutie waarmee ze opgemeten zijn. Soms is de data echt een continue functie, bijvoorbeeld een transcendente functie zoals \(e^x\) die je met veeltermen wil uitrekenen.</p>
<p>Je kan data ook indelen volgens de <b>dimensie</b>. Een tijdsreeks is een ééndimensionale functie. Een beeld is tweedimensionaal. Een filmpje, of de materiaalconstanten in een volume, zijn driedimensionaal. Of je deelt in volgens de <b>toepassing</b>. Stelt de data een functie voor, een signaal of een beeld? Al die informatie over de betekenis van de data speelt een rol bij de keuzes die je later maakt.</p>
<p>Wiskundig stel je de data altijd voor als een <b>vector</b>, een punt in een mogelijk zeer hoogdimensionale vectorruimte. Belangrijk is dan nog of de data <b>exact</b> is, of meetfouten en ruis bevat.</p>

<h2>Vraag 2, waarvoor dient de benadering?</h2>
<p>Als je veel data benadert door een functie, kan je dingen doen die met de ruwe data niet lukken. Het doel bepaalt welke keuzes je in het benaderingsproces maakt. De cursus noemt vier soorten taken.</p>
<p><b>Compressie en reconstructie.</b> Je wil de data compacter voorstellen. Dat heet <b>datacompressie</b>. Hangt de benaderende functie maar van een paar coëfficiënten af, dan heb je veel minder opslag nodig. Je moet de oorspronkelijke data dan wel kunnen terugvinden uit de gecomprimeerde data, exact of benaderend. Dat heet <b>reconstructie</b>.</p>
<p><b>Ruisverwijdering.</b> Of je exact of benaderend wil reconstrueren, hangt ook af van de ruis op de data. Een opgemeten tijdsreeks is door de meetruis vaak veel minder glad dan de functie die de data genereerde. De benadering moet dan het gladde verloop vinden. Les 4 van dit hoofdstuk toont een voorbeeld.</p>
<p><b>Interpretatie.</b> Je haalt informatie uit de data, je geeft betekenis aan de metingen. De cursus geeft twee voorbeelden. Je kan het surfgedrag van één surfer benaderen als een lineaire combinatie van een paar vooraf gekozen "profielen", om gericht advertenties te tonen. Of je zoekt voor een verzameling foto's een functie die als invoer een foto krijgt en als uitvoer zegt of er een kat op staat. Die laatste taak heet <b>classificatie</b>. Ze is heel belangrijk in machine learning.</p>
<p><b>Manipulatie.</b> Hier betekent manipuleren gewoon bewerkingen uitvoeren op de data, niet iemands mening ongemerkt beïnvloeden. Ruisverwijdering is al een voorbeeld. Met een benaderende functie kan je ook de afgeleide of de integraal berekenen, interpoleren, of zelfs extrapoleren. Dat laatste heet <b>predictie</b>. Denk aan het gemiddelde rendement van je zonnepanelen, het weer van morgen op basis van de afgelopen dagen, of het risico van een verzekeringnemer op basis van historische data over ziektepatronen.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="data" aria-label="de vier soorten taken"><thead><tr><th scope="col" style="text-align:left">taak</th><th scope="col" style="text-align:left">wat je doet</th><th scope="col" style="text-align:left">voorbeeld</th></tr></thead><tbody>
<tr><td style="text-align:left;font-family:inherit">compressie en reconstructie</td><td style="text-align:left;font-family:inherit">data met weinig coëfficiënten opslaan en terugvinden</td><td style="text-align:left;font-family:inherit">een beeld opslaan en weer tonen</td></tr>
<tr><td style="text-align:left;font-family:inherit">ruisverwijdering</td><td style="text-align:left;font-family:inherit">het gladde verloop onder ruizige metingen vinden</td><td style="text-align:left;font-family:inherit">een sensorsignaal</td></tr>
<tr><td style="text-align:left;font-family:inherit">interpretatie</td><td style="text-align:left;font-family:inherit">betekenis uit de data halen, bijvoorbeeld classificatie</td><td style="text-align:left;font-family:inherit">staat er een kat op de foto?</td></tr>
<tr><td style="text-align:left;font-family:inherit">manipulatie</td><td style="text-align:left;font-family:inherit">afgeleide, integraal, interpolatie, predictie</td><td style="text-align:left;font-family:inherit">het weer van morgen</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Een ingenieur die zulke datagedreven taken uitvoert, heeft dus best inzicht in de gebruikte technieken en in de wiskundige veronderstellingen erachter. Daarvoor legt deze cursus de basis.</p>
<p>De cursus gaat niet in op de ethische kant. Een voorbeeld. Als je uit grote hoeveelheden data individuele gezondheidsrisico's kan bepalen, rijst de vraag in welke mate het principe van een verzekering uitgehold wordt. Een verzekering maakt risico's collectief en spreidt het financiële risico. Om die vraag te beantwoorden zijn zowel het ethische als het technische kader belangrijk. Hoe betrouwbaar zijn de methodes? Wat is meetbaar?</p>

<h2>Een klein voorbeeld</h2>
<p>Neem honderd samples \(f_i\) van een trilling, met meetruis van grootte-orde \(10^{-2}\). Je wil een compacte formule om de amplitude te analyseren. Zo beantwoord je de vijf vragen.</p>
<ol><li>Je benadert discrete data \(f\in\mathbb{R}^{100}\). Je ziet ze als steekproef van een continue trilling.</li>
<li>Het doel is compressie en ruisverwijdering. Elk sample exact terugvinden hoeft niet.</li>
<li>Je benadert met een veelterm van lage graad, of met een som van enkele sinussen en cosinussen.</li>
<li>Je beoordeelt met kleinste kwadraten op de samples.</li>
<li>Je berekent de benadering met het normaalstelsel of met een QR-factorisatie. Dat is hoofdstuk 2.</li></ol>
<p>Een interpolant door alle honderd punten zou vraag 2 slecht beantwoorden, want die volgt de ruis.</p></div>`);

    ui.quiz(root, { q: 'Je wil uit 10 000 metingen van een zonnepaneel het gemiddelde rendement per maand halen. Welke taak is dat vooral?',
      opts: ['Compressie', 'Manipulatie, want je rekent met de benadering (een integraal of gemiddelde)', 'Classificatie'], correct: 1,
      why: 'Je gebruikt de benaderende functie om er een nieuwe grootheid uit te berekenen, een gemiddelde en dus een integraal. De cursus noemt precies dit voorbeeld bij manipulatie. Compressie kan een bijkomend voordeel zijn, maar is niet het doel.' });
  },
});
