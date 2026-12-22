/* =====================================================================
   Hoofdstuk 1 · stap 1: Wat is een benaderingsprobleem? (§1.1–1.2)
   ===================================================================== */
lessons.push({
  id: 'h1-vragen', title: 'Wat is een benaderingsprobleem?',
  lead: 'Waarover gaat deze cursus? Over het benaderen van functies en data met eenvoudige formules, en over de lineaire algebra om die benaderingen te berekenen. Vijf vragen keren daarbij steeds terug.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Context en motivatie</h2>
<p>De <b>basiswetenschappen</b>, zoals fysica en scheikunde, beschrijven de wereld met wiskunde. De <b>technologische disciplines</b>, zoals machinebouw en digitale communicatie, gebruiken die kennis om iets te maken. De <b>numerieke analyse</b> verbindt de twee. Ze stelt methodes op om wiskundige problemen met een computer op te lossen, analyseert ze en implementeert ze.</p>
<p>Van een ontwerpvraag, bijvoorbeeld een stillere windturbine, tot bruikbare software zijn er vijf stappen.</p>
<ol><li>Beschrijf het fysische probleem.</li>
<li>Stel een <b>wiskundig model</b> op.</li>
<li>Stel een <b>numeriek model</b> op, waarvan een computer de oplossing kan berekenen.</li>
<li>Stel de <b>numerieke methodes</b> op die de oplossing berekenen.</li>
<li>Implementeer ze in software.</li></ol>
<p>Deze cursus gaat vooral over stap 3 en 4. Stap 5 komt aan bod in de oefenzittingen en practica. Er zijn twee onderwerpen, die op dezelfde ideeën steunen.</p>
<ul><li><b>Benaderingstheorie.</b> Je benadert een functie die je kent, of een onbekende functie waarvan je enkel data hebt.</li>
<li><b>Numerieke methodes voor lineaire algebra.</b> Daarmee bereken je die benaderingen efficiënt en nauwkeurig.</li></ul><h2>De vijf vragen</h2>
<p>Bij elk benaderingsprobleem stel je dezelfde vijf vragen.</p>
<ol><li><b>Wat</b> wil je benaderen? Wat is de data, of de te benaderen functie?</li>
<li><b>Waarom</b> wil je benaderen? Wat is het doel, of de taak?</li>
<li><b>Waarmee</b> wil je benaderen? Welke benaderingsstrategie past bij het doel en bij de aard van de data?</li>
<li><b>Hoe beoordeel</b> je een benadering? Wat is het benaderingscriterium dat de beste kiest?</li>
<li><b>Hoe bereken</b> je de beste benadering? Welk algoritme, en hoe implementeer je het?</li></ol>
<p>Deze les gaat over de eerste twee vragen. Vraag 3 tot 5 vormen het grootste deel van de cursus.</p>
<h2>Vraag 1, wat wil je benaderen?</h2>
<p>Je kan data op vier manieren indelen.</p>
<ul><li><b>Continu of discreet.</b> Meetdata zijn bijna altijd discreet, zoals pixels of samples. Toch is het vaak zinvol om ze als een continue functie te zien. Soms is de data echt een continue functie, zoals \(e^x\).</li>
<li><b>De dimensie.</b> Een tijdsreeks is ééndimensionaal, een beeld tweedimensionaal, een filmpje driedimensionaal.</li>
<li><b>De toepassing.</b> Stelt de data een functie, een signaal of een beeld voor?</li>
<li><b>Exact of met ruis.</b></li></ul>
<p>Wiskundig stel je data altijd voor als een <b>vector</b>, een punt in een vaak zeer hoogdimensionale vectorruimte.</p><h2>Vraag 2, waarvoor dient de benadering?</h2>
<p>Het doel bepaalt welke keuzes je maakt. De cursus noemt vier soorten taken.</p></div>`);
    add(root, tex`<div class="scroll-x"><table class="overview" aria-label="de vier soorten taken"><thead><tr><th scope="col">taak</th><th scope="col">wat je doet</th><th scope="col">voorbeeld</th></tr></thead><tbody>
<tr><td>compressie en reconstructie</td><td>data met weinig coëfficiënten opslaan, en ze exact of benaderend terugvinden</td><td>een beeld opslaan en weer tonen</td></tr>
<tr><td>ruisverwijdering</td><td>het gladde verloop onder ruizige metingen vinden</td><td>een sensorsignaal</td></tr>
<tr><td>interpretatie</td><td>betekenis uit de data halen, bijvoorbeeld met <b>classificatie</b></td><td>staat er een kat op de foto?</td></tr>
<tr><td>manipulatie</td><td>bewerkingen uitvoeren, zoals een afgeleide, een integraal, interpolatie of extrapolatie (<b>predictie</b>)</td><td>het weer van morgen</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>De cursus gaat niet in op de ethische kant van datagedreven taken, zoals het bepalen van individuele gezondheidsrisico's voor een verzekering. Om daarover te oordelen heb je wel ook het technische kader nodig. Hoe betrouwbaar zijn de methodes, en wat is meetbaar?</p><h2>Een klein voorbeeld</h2>
</div><div class="voorbeeld vb"><p><b>Gegeven.</b> Honderd samples \(f_i\) van een trilling, met meetruis van grootte-orde \(10^{-2}\). Je wil een compacte formule om de amplitude te analyseren.</p>
<h4>1. Wat?</h4>
<p>Discrete data \(f\in\mathbb{R}^{100}\), een steekproef van een continue trilling.</p>
<h4>2. Waarom?</h4>
<p>Compressie en ruisverwijdering. Je hoeft geen enkel sample exact terug te vinden.</p>
<h4>3. Waarmee?</h4>
<p>Een veelterm van lage graad, of een som van enkele sinussen en cosinussen.</p>
<h4>4. Hoe beoordeel je?</h4>
<p>Met kleinste kwadraten op de samples.</p>
<h4>5. Hoe bereken je?</h4>
<p>Met het normaalstelsel of een QR-factorisatie, zie hoofdstuk 2.</p>
<p><b>Besluit.</b> Een interpolant door alle honderd punten past niet bij het doel uit stap 2, want die volgt ook de ruis.</p></div>`);

    ui.quiz(root, { q: 'Je wil uit 10 000 metingen van een zonnepaneel het gemiddelde rendement per maand halen. Welke taak is dat vooral?',
      opts: ['Compressie', 'Manipulatie, want je rekent met de benadering (een integraal of gemiddelde)', 'Classificatie'], correct: 1,
      why: 'Je gebruikt de benaderende functie om er een nieuwe grootheid uit te berekenen, een gemiddelde en dus een integraal. De cursus noemt precies dit voorbeeld bij manipulatie. Compressie kan een bijkomend voordeel zijn, maar is niet het doel.' });
  },
});
