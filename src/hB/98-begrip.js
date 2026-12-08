/* =====================================================================
   Bijlage B · oefenles: begripsvragen over de hele bijlage
   ===================================================================== */

lessons.push({
  id: 'hB-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Conditie' },
      { q: String.raw`Wat is het conditiegetal \(K(x)=\left|\dfrac{xf'(x)}{f(x)}\right|\) van \(f(x)=\sqrt x\)?`,
        opts: [String.raw`\(\tfrac12\), voor elke \(x\gt0\)`, String.raw`\(2\), voor elke \(x\gt0\)`, String.raw`\(\tfrac1{2\sqrt x}\)`, String.raw`Groot als \(x\) dicht bij 0 ligt`],
        correct: 0,
        why: String.raw`Met \(f'(x)=\tfrac1{2\sqrt x}\) is \(K(x)=\left|\dfrac{x/(2\sqrt x)}{\sqrt x}\right|=\tfrac12\). Een relatieve fout op \(x\) wordt dus gehalveerd. De vierkantswortel is overal goed geconditioneerd, ook dicht bij 0. De absolute verandering is daar wel groot, maar het conditiegetal meet relatieve fouten.` },
      { q: String.raw`Waarom is \(f(x)=x-a\) slecht geconditioneerd als \(x\) dicht bij \(a\) ligt?`,
        a: String.raw`Hier is \(K(x)=\left|\dfrac{x}{x-a}\right|\). Als \(x\) dicht bij \(a\) ligt, is de noemer klein en \(K\) groot. Een kleine relatieve fout op \(x\) geeft dan een grote relatieve fout op het verschil. Bij \(x=1.001\) en \(a=1\) is \(K\approx1000\). Een fout op het vierde cijfer van \(x\) verandert het eerste cijfer van \(x-a\). Dat is de aftrekking van bijna gelijke getallen. Geen enkel algoritme kan dat verhelpen, want het is een eigenschap van het probleem.` },
      { h: 'Stabiliteit' },
      { q: String.raw`Je vervangt een algoritme door een ander voor hetzelfde probleem. Wat kan daardoor veranderen?`,
        opts: [String.raw`Enkel de conditie`, String.raw`Enkel de stabiliteit`, String.raw`Zowel de conditie als de stabiliteit`, String.raw`Geen van beide`],
        correct: 1,
        why: String.raw`De conditie hoort bij het probleem. Ze zegt hoe gevoelig het exacte antwoord is voor fouten op de gegevens. De stabiliteit hoort bij het rekenrecept. Een ander algoritme kan dus stabieler of minder stabiel zijn, maar de conditie blijft dezelfde.` },
      { q: String.raw`Wat betekent het dat een algoritme achterwaarts stabiel is, en hoe groot is dan de fout op het antwoord?`,
        a: String.raw`Het berekende resultaat is het exacte resultaat voor een invoer \(\tilde x\) die relatief maar \(O(\epsilon_{\mathrm{mach}})\) van \(x\) verschilt. Het algoritme lost dus exact een probleem op dat vlak naast het jouwe ligt. De fout op het antwoord is dan ongeveer de conditie maal die achterwaartse fout, dus ongeveer \(K(x)\,\epsilon_{\mathrm{mach}}\). Bij een goed geconditioneerd probleem is het antwoord dan nauwkeurig. Bij een slecht geconditioneerd probleem niet, maar dat is niet de schuld van het algoritme.` },
      { q: String.raw`De formules \((1-\cos\delta)/\delta^2\) en \(2\sin^2(\delta/2)/\delta^2\) zijn wiskundig gelijk. Welke rekent nauwkeurig voor kleine \(\delta\), en waarom?`,
        opts: [String.raw`De eerste, want ze heeft minder bewerkingen`, String.raw`De tweede, want ze vermijdt de aftrekking van twee bijna gelijke getallen`, String.raw`Beide even nauwkeurig, want ze zijn gelijk`, String.raw`Geen van beide, want het probleem is slecht geconditioneerd`],
        correct: 1,
        why: String.raw`Voor kleine \(\delta\) is \(\cos\delta\) bijna 1. In \(1-\cos\delta\) vallen dan bijna alle cijfers weg, en de afrondingsfout van \(\cos\delta\) wordt enorm uitvergroot. Voor heel kleine \(\delta\) geeft de eerste formule zelfs exact 0. De tweede formule trekt niets af en blijft op machineprecisie juist. Het probleem zelf is goed geconditioneerd, enkel het eerste recept is instabiel.` },
    ]);
  },
});
