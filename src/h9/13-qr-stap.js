/* =====================================================================
   Hoofdstuk 9 · stap 13: Eén QR-stap: bulge chasing
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   13. Eén QR-stap: bulge chasing
   ================================================================= */
lessons.push({
  id: 'h9-qr-stap', title: 'Eén stap van het impliciet verschoven QR-algoritme', lead: 'Maak een uitstulping, en jaag ze langs de diagonaal naar buiten.',
  build(root) {
    add(root, tex`<div class="prose"><p>Gegeven: Hessenberg-matrix \(A^{(k-1)}\). Gevraagd: een gelijkvormige Hessenberg-matrix \(A^{(k)}\).</p><ol>
<li><b>Verschuivingen</b> \(\rho_1^{(k)},\dots,\rho_\ell^{(k)}\) en \(p^{(k)}(z)=\prod(z-\rho_i^{(k)})\).</li>
<li><b>De vector</b> \(x=\gamma\,p^{(k)}(A^{(k-1)})e_1\) met \(\|x\|_2=1\). Goedkoop: door de Hessenberg-structuur zijn enkel de eerste \(\ell+1\) elementen niet nul (\(\tilde x\)).</li>
<li><b>Eerste Householder</b> \(Q_{1,\ell+1}\) met \(Q_{1,\ell+1}^*\tilde x=e_1\), ingebed in \(Q_1\). Bereken \(Q_1^*A^{(k-1)}Q_1\): dat verstoort de Hessenberg-vorm met een <b>uitstulping (bulge)</b>.</li>
<li><b>Bulge chasing:</b> \(Q_2=Q_{2,\ell+2}Q_{3,\ell+3}\cdots Q_{m-1,m}\) (tweede index hoogstens \(m\)) herstelt kolom per kolom de Hessenberg-vorm. Elke reflectie duwt de bulge één plaats verder. \(Q_2\) raakt de eerste rij niet: \(Q_2e_1=e_1\).</li></ol></div>`);
    const d = ui.demo(root, 'Voorbeeld 9.7', 'Bulge chasing');
    ui.info(d, 'Rood: de bulge (niet-nul elementen onder de subdiagonaal). Blauw: elementen die in deze stap veranderd zijn. De eerste kolom van Q<sup>(1)</sup> is ±x. De tekens kunnen verschillen van de cursus door een andere tekenconventie bij de reflecties; de matrices zijn dezelfde op tekens van rijen en kolommen na.');
    const c = add(d, '<div class="controls"></div>'), view = add(d, '<div></div>'), holder = add(d, '<div></div>');
    let res, st;
    const setup = (which) => {
      const M = which === '99' ? A99 : H96, ell = which === '2' || which === '99' ? 2 : 1;
      res = LA.implicitQRStep(M, 0, M.length - 1, ell);
      if (st) st.remove();
      st = ui.stepper(holder, res.frames.length, i => {
        const f = res.frames[i], prev = res.frames[Math.max(0, i - 1)].H;
        const cls = (r, cc, v) => {
          if (r > cc + 1 && Math.abs(v) > 1e-12) return 'bulge';
          if (i > 0 && Math.abs(v - prev[r][cc]) > 1e-10) return 'chg';
          return '';
        };
        const shifts = res.shift.shifts.map(z => fmtC(z, 6)).join(' en ');
        let note;
        if (i === 0) note = `Start: Hessenberg-matrix A<sup>(0)</sup>. Verschuiving(en) uit het ${res.shift.ell}×${res.shift.ell} blok rechtsonder: ${shifts}. x = p(A)e₁ genormaliseerd heeft ${res.shift.ell + 1} niet-nul elementen.`;
        else if (i === 1) note = `Na Q₁*A Q₁: de Hessenberg-vorm is verstoord. Rood = bulge (niet-nul onder de subdiagonaal).`;
        else if (i < res.frames.length - 1) note = `Na ${f.note}: kolom ${f.col + 1} is hersteld, maar de bulge is één plaats naar rechtsonder geschoven.`;
        else note = 'De bulge is onderaan uit de matrix geduwd: A<sup>(1)</sup> is weer Hessenberg en gelijkvormig met A<sup>(0)</sup>.';
        view.innerHTML = `<p style="margin-top:0"><b>${note}</b></p>${ui.matrix(f.H, { d: 6, cls })}
          ${i === 0 ? `<div style="margin-top:8px">${ui.matrix(res.x.map(v => [v]), { d: 6, label: 'x =' })}</div>` : ''}
          ${i === res.frames.length - 1 ? `<div style="margin-top:8px">${ui.matrix(res.Qb, { d: 6, label: 'Q<sup>(1)</sup> =' })}</div>` : ''}`;
      }, { speed: 1300 });
    };
    ui.select(c, 'Geval', [{ v: '1', t: 'Voorbeeld 9.7: H uit 9.6, ℓ = 1' }, { v: '2', t: 'H uit 9.6, ℓ = 2' }, { v: '99', t: 'Voorbeeld 9.9 (5×5), ℓ = 2' }], v => setup(v));
    setup('1');
    add(root, B('samenvatting', ': één stap in drie eigenschappen', tex`$$A^{(k)}=Q^{(k)*}A^{(k-1)}Q^{(k)},\qquad Q^{(k)}=Q_1Q_2 \tag{9.18}$$<ul>
<li>\(A^{(k)}\) is gelijkvormig met \(A^{(k-1)}\): dezelfde eigenwaarden.</li><li>\(A^{(k)}\) is opnieuw Hessenberg.</li>
<li>De eerste kolom van \(Q^{(k)}\) is \(Q_1(Q_2e_1)=Q_1e_1=x\), dus (op een schaalfactor na) \(p^{(k)}(A^{(k-1)})e_1\).</li></ul>
<p>\(p^{(k)}(A^{(k-1)})\) zelf wordt nooit berekend, enkel de eerste kolom ervan. Daarom heet het algoritme <em>impliciet</em> verschoven.</p>`));
    ui.quiz(root, { q: 'Hoeveel elementen van \\(x=p(A)e_1\\) zijn niet nul als \\(A\\) Hessenberg is en \\(\\ell=2\\)?',
      opts: ['2', '3', 'alle \\(m\\)'], correct: 1,
      why: 'Elke vermenigvuldiging met een Hessenberg-matrix schuift de niet-nul elementen één plaats naar beneden: \\(e_1\\to\\) 2 elementen \\(\\to\\) 3 elementen. In het algemeen \\(\\ell+1\\).' });
  },
});
