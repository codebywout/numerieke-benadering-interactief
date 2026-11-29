/* =====================================================================
   Hoofdstuk 1 · stap 1: Wat is een benaderingsprobleem? (§1.1–1.2)
   ===================================================================== */
lessons.push({
  id: 'h1-vragen', title: 'Wat is een benaderingsprobleem?',
  lead: 'Een benadering is een eenvoudige formule die dicht bij een functie of bij meetpunten ligt. Vijf vragen bepalen welke benadering je kiest.',
  build(root) {
    add(root, B('intuitie', ': waar gaat deze cursus over?', tex`<p>Je hebt data (meetpunten, een signaal, een beeld) of een ingewikkelde functie. Je zoekt een <b>eenvoudige formule</b> met weinig parameters die er dicht bij ligt. Wat "eenvoudig" en "dicht bij" betekenen, hangt af van wat je met de benadering wil doen.</p>
<p>Eén waarschuwing loopt door de hele cursus: een kromme die door <em>alle</em> meetpunten gaat, volgt soms de ruis in plaats van het patroon.</p>`));
    add(root, tex`<div class="prose">
<h2>Van ontwerpvraag tot software</h2>
<p>Van een idee (een stillere windturbine, een nauwkeurigere medische scanner) naar een product verloopt in stappen:</p>
<ol><li>het fysische probleem beschrijven (de ontwerpvraag);</li>
<li>een <b>wiskundig model</b> opstellen;</li>
<li>een <b>numeriek model</b> opstellen, waarvan de oplossing op een computer te berekenen is;</li>
<li>de <b>numerieke methodes</b> opstellen om die oplossing effectief te berekenen;</li>
<li>die methodes implementeren in bruikbare software.</li></ol>
<p>Deze cursus gaat vooral over stap 3 en 4 (en in de practica over stap 5), voor twee onderwerpen: <b>benaderingstheorie</b> (functies of data benaderen) en <b>numerieke lineaire algebra</b> (de bouwstenen om die benaderingen efficiënt en nauwkeurig te berekenen).</p>
<h2>De vijf vragen</h2>
<p>Bij elk benaderingsprobleem stel je dezelfde vragen:</p>
<ol><li><b>Wat</b> wil je benaderen? (de data of de functie)</li>
<li><b>Waarom</b> wil je benaderen? (het doel)</li>
<li><b>Waarmee</b> benader je? (de klasse van benaderende functies)</li>
<li><b>Hoe beoordeel</b> je een benadering? (het criterium, meestal een norm)</li>
<li><b>Hoe bereken</b> je de beste benadering? (het algoritme)</li></ol>
<p>Vragen 3 tot 5 vormen het grootste deel van de cursus. Hieronder gaan we in op de eerste twee.</p></div>`);

    add(root, tex`<div class="prose"><h2>Vraag 1: wat benader je?</h2>
<ul><li><b>Continu of discreet.</b> Meetdata zijn bijna altijd discreet (pixels, samples van een tijdsreeks). Toch is het vaak zinvol ze te zien als een continue functie, los van de resolutie waarmee ze gemeten zijn. Soms is het object zelf continu, zoals een transcendente functie \(e^x\) die je met veeltermen wil uitrekenen.</li>
<li><b>Dimensie.</b> Een tijdsreeks is 1D, een beeld 2D, een filmpje of een materiaalconstante in een volume 3D.</li>
<li><b>Betekenis.</b> Is het een functie, een signaal, een beeld? Dat stuurt de keuzes verderop.</li>
<li><b>Exact of met ruis.</b> Bevat de data meetfouten? Dat bepaalt of je exact moet reconstrueren.</li></ul>
<p>Wiskundig is de data altijd een <b>vector</b>: een punt in een (mogelijk zeer hoogdimensionale) vectorruimte.</p>
<h2>Vraag 2: waarvoor dient de benadering?</h2></div>`);
    add(root, tex`<div class="scroll-x"><table class="data"><thead><tr><th>taak</th><th>wat het betekent</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>compressie</td><td>data voorstellen met weinig coëfficiënten</td><td>een beeld opslaan</td></tr>
<tr><td>reconstructie</td><td>de data (exact of benaderend) terugvinden uit de compressie</td><td>het beeld weer tonen</td></tr>
<tr><td>ruisverwijdering</td><td>het zachte verloop onder ruizige metingen vinden</td><td>een sensorsignaal</td></tr>
<tr><td>interpretatie</td><td>betekenis uit de data halen; classificatie</td><td>staat er een kat op de foto?</td></tr>
<tr><td>manipulatie</td><td>afgeleide, integraal, interpolatie, predictie</td><td>het weer van morgen</td></tr></tbody></table></div>`);
    add(root, tex`<div class="prose"><p>Het doel bepaalt de keuzes. Wie wil comprimeren, zoekt weinig coëfficiënten; wie ruis wil verwijderen, wil juist <em>niet</em> elk meetpunt exact volgen. De cursus gaat niet in op de ethische kant (bijvoorbeeld individuele gezondheidsrisico's en verzekeringen), maar wel op het technische kader: hoe betrouwbaar zijn de methodes?</p></div>`);

    add(root, B('voorbeeld', ': de vijf vragen bij een ruizige tijdsreeks', tex`<p><b>Gegeven.</b> Honderd samples \(f_i\) van een trilling, met meetruis van grootte-orde \(10^{-2}\). Doel: een compacte formule om de amplitude te analyseren.</p>
<h4>Uitwerking</h4>
<ol><li><b>Wat:</b> discrete data \(f\in\mathbb{R}^{100}\), te zien als steekproef van een continue trilling.</li>
<li><b>Waarom:</b> compressie en ruisverwijdering, niet exacte reconstructie van elk sample.</li>
<li><b>Waarmee:</b> een veelterm van lage graad, of een som van enkele sinussen en cosinussen.</li>
<li><b>Hoe beoordelen:</b> kleinste kwadraten op de samples, eventueel later een testfout op nieuwe samples.</li>
<li><b>Hoe berekenen:</b> het normaalstelsel, of QR op het overgedetermineerde stelsel (hoofdstuk 2).</li></ol>
<p><b>Besluit.</b> Een interpolant door alle 100 punten beantwoordt vraag 2 slecht: die volgt de ruis.</p>`));

    ui.quiz(root, { q: 'Je wil uit 10 000 metingen van een zonnepaneel het gemiddelde rendement per maand halen. Welke taak is dat vooral?',
      opts: ['Compressie', 'Manipulatie: je rekent met de benadering (een integraal of gemiddelde)', 'Classificatie'], correct: 1,
      why: 'Je gebruikt de benaderende functie om er een nieuwe grootheid uit te berekenen (een gemiddelde, dus een integraal). Dat valt onder manipulatie. Compressie kan een bijkomend voordeel zijn, maar is niet het doel.' });
  },
  kern: [
    tex`Een benadering is een eenvoudige formule (weinig parameters) die dicht bij een functie of data ligt.`,
    tex`De vijf vragen: <b>wat</b> (data), <b>waarom</b> (doel), <b>waarmee</b> (klasse van functies), <b>hoe beoordelen</b> (criterium, norm), <b>hoe berekenen</b> (algoritme).`,
    tex`Data kan continu of discreet zijn, van verschillende dimensie, exact of met ruis. Wiskundig is ze een vector.`,
    tex`Doelen: compressie en reconstructie, ruisverwijdering, interpretatie (bv. classificatie), manipulatie (afgeleide, integraal, predictie).`,
    tex`Het doel bepaalt de keuzes: wie ruis wil verwijderen, interpoleert niet.`,
  ],
  oefen: [
    { t: 'begrip', q: tex`<p>Geef voor "een foto van \(1000\times1000\) pixels comprimeren tot een klein bestand" een antwoord op elk van de vijf vragen.</p>`,
      a: tex`<ol><li>Wat: een discrete 2D-functie, een vector met \(10^6\) (of \(3\cdot10^6\) bij kleur) componenten.</li>
<li>Waarom: compressie, met een reconstructie die voor het oog niet te onderscheiden is van het origineel.</li>
<li>Waarmee: een basis waarin beelden compact zijn, bv. cosinussen of wavelets (hoofdstuk 12).</li>
<li>Criterium: bv. de kwadratische fout per pixel, onder een vast aantal coëfficiënten.</li>
<li>Algoritme: een snelle transformatie en dan de grootste coëfficiënten bewaren.</li></ol>` },
    { t: 'begrip', q: tex`<p>Waarom kan het zinvol zijn om discrete meetdata als een continue functie te beschouwen?</p>`,
      a: tex`<p>Dan denk je na over het object zelf (bv. de temperatuur als functie van de tijd), los van de resolutie waarmee het gemeten is. Zo kan je waarden tussen de meetpunten schatten, afgeleiden en integralen berekenen, of metingen met verschillende resolutie vergelijken.</p>` },
    { t: 'examen', q: tex`<p>Leg uit waarom het antwoord op vraag 2 (het doel) invloed heeft op vraag 4 (het criterium). Gebruik een voorbeeld met ruizige data.</p>`,
      a: tex`<p>Bij ruizige metingen is het doel meestal het onderliggende zachte verloop te vinden. Een criterium "fout nul in elk meetpunt" (interpolatie) is dan verkeerd: het beloont het volgen van de ruis. Een kleinste-kwadratencriterium met een beperkt aantal parameters middelt de ruis weg. Is de data daarentegen exact (bv. een tabel van een gekende functie) en wil je tussenliggende waarden, dan kan interpolatie wel het juiste criterium zijn.</p>` },
  ],
});
