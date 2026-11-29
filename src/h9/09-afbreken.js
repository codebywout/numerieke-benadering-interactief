/* =====================================================================
   Hoofdstuk 9 · stap 9: Afbreken
   Fragment: build.js plakt alle bestanden uit src/h9/ in volgorde aan
   elkaar binnen één functie. Gedeelde hulpmiddelen en cursusvoorbeelden
   staan in 00-gemeenschappelijk.js.
   ===================================================================== */

/* =================================================================
   9. Afbreken
   ================================================================= */
lessons.push({
  id: 'h9-afbreken', title: 'Afbreken van de iteratie', lead: 'Wat als h_{k+1,k} = 0? Dan heb je exacte eigenwaarden gevonden.',
  build(root) {
    add(root, tex`<div class="prose"><p>Stel \(h_{21}\neq0,\dots,h_{k,k-1}\neq0\) maar \(h_{k+1,k}=0\) met \(k \lt m\). Dan kan je in regel 9 niet delen: <b>prematuur afbreken</b>. De laatste term van (9.8) valt weg, \(AQ_k=Q_kH_k\): elke \(Aq_j\) ligt weer in \(\langle q_1,\dots,q_k\rangle\). Dus \(\mathcal{K}_k(A,b)\) is een <b>\(A\)-invariante deelruimte</b> \((A\mathcal{D}\subseteq\mathcal{D})\).</p>
<ul><li>Elke \(A\)-invariante deelruimte wordt opgespannen door eigenvectoren (en eventueel hoofdvectoren). Met \(A\) diagonaliseerbaar: $$\mathcal{K}_k(A,b)=\langle v_1,\dots,v_k\rangle \tag{9.9}$$ met \(v_i\) eigenvectoren, en de bijhorende eigenwaarden zijn precies de Ritz-waarden.</li>
<li>Omdat \(b\in\mathcal{K}_k\): \(b=\sum_{i=1}^kd_iv_i\). Afbreken kan dus <em>enkel</em> als \(b\) maar componenten heeft volgens \(k \lt m\) eigenvectoren. Bij een willekeurige startvector is die kans nul.</li></ul>
<p>Afbreken is dus <b>goed nieuws</b>: de Ritz-waarden die je op dat moment hebt, zijn exacte eigenwaarden. Het nadeel is enkel dat je met deze \(b\) de andere eigenwaarden nooit te zien krijgt.</p></div>`);
    add(root, B('voorbeeld', ': afbreken na twee stappen met de hand', tex`<p>Neem weer \(A=\operatorname{diag}(1,2,3,4)\), maar nu \(b=[1\ 1\ 0\ 0]^T\). Deze \(b\) heeft enkel componenten langs de eigenvectoren \(e_1\) en \(e_2\).</p>
<h4>Stap \(j=1\)</h4>
<p>\(q_1=\tfrac{1}{\sqrt2}[1\ 1\ 0\ 0]^T\), \(v_1=Aq_1=\tfrac{1}{\sqrt2}[1\ 2\ 0\ 0]^T\), \(h_{11}=\tfrac12(1+2)=1.5\).<br>
\(v_1-1.5\,q_1=\tfrac{1}{\sqrt2}[-0.5\ \ 0.5\ \ 0\ \ 0]^T\), dus \(h_{21}=0.5\) en \(q_2=\tfrac{1}{\sqrt2}[-1\ 1\ 0\ 0]^T\).</p>
<h4>Stap \(j=2\)</h4>
<p>\(v_2=Aq_2=\tfrac{1}{\sqrt2}[-1\ 2\ 0\ 0]^T\), \(h_{12}=\tfrac12(-1+2)=0.5\), \(h_{22}=\tfrac12(1+2)=1.5\).</p>
$$v_2-0.5\,q_1-1.5\,q_2=\tfrac{1}{\sqrt2}\big[-1-0.5+1.5\ \ \ 2-0.5-1.5\ \ \ 0\ \ \ 0\big]^T=0,$$
<p>dus \(h_{32}=0\): <b>afbreken</b>.</p>
<h4>Besluit</h4>
$$H_2=\begin{bmatrix}1.5&0.5\\0.5&1.5\end{bmatrix}\quad\Longrightarrow\quad\theta=1.5\pm0.5=1\ \text{ en }\ 2.$$
<p>Exact de eigenwaarden 1 en 2. De Krylov-ruimte \(\mathcal{K}_2=\langle e_1,e_2\rangle\) is \(A\)-invariant. De eigenwaarden 3 en 4 ziet Arnoldi met deze \(b\) nooit. In het experiment hieronder kan je dit zelf narekenen voor andere keuzes.</p>`));
    const d = ui.demo(root, 'Experiment', 'Kies welke eigenvectoren in b zitten');
    add(d, tex`<p class="small">\(A=\operatorname{diag}(1,2,\dots,8)\), dus de eigenvectoren zijn \(e_1,\dots,e_8\). Vink aan welke componenten van \(b\) niet nul zijn.</p>`);
    const c = add(d, '<div class="controls"></div>'), out = add(d, '<div></div>');
    const sel = new Set([2, 4, 7]);
    for (let i = 1; i <= 8; i++) {
      const id = 'bk' + i;
      const lab = el(`<label for="${id}"><input type="checkbox" id="${id}" ${sel.has(i) ? 'checked' : ''}> e<sub>${i}</sub></label>`);
      $('input', lab).addEventListener('change', e => { e.target.checked ? sel.add(i) : sel.delete(i); draw(); });
      c.appendChild(lab);
    }
    const dd = [1, 2, 3, 4, 5, 6, 7, 8];
    const draw = () => {
      if (!sel.size) { out.innerHTML = '<p class="caption">Kies minstens één component.</p>'; return; }
      const b = dd.map((_, i) => sel.has(i + 1) ? 1 + 0.3 * i : 0);
      const { H, breakdown } = LA.arnoldi(diagOp(dd), b, 8);
      const k = breakdown > 0 ? breakdown : 8;
      const Hk = H.slice(0, k).map(r => r.slice(0, k));
      const T = Hk.map((r, i) => r.map((v, j) => (v + Hk[j][i]) / 2));
      const ev = LA.eigSym(T);
      const hs = []; for (let j = 0; j < k; j++) hs.push(H[j + 1][j]);
      out.innerHTML = `<div class="readout">${hs.map((h, j) => `<span class="chip ${h < 1e-10 ? 'hot' : ''}"><b>h${j + 2},${j + 1}</b>${h < 1e-10 ? '0 (afbreken)' : h.toFixed(4)}</span>`).join('')}</div>
        <div class="split" style="margin-top:10px"><div>${ui.matrix(Hk, { d: 3, label: `H<sub>${k}</sub> =`, cls: (i, j, v) => Math.abs(v) < 1e-12 ? 'zero' : '' })}</div>
        <div><p style="margin-top:0"><b>Ritz-waarden:</b> ${ev.map(v => v.toFixed(6)).join(', ')}</p><p class="caption">${k < 8 ? `De iteratie breekt af na k = ${k} stappen: precies het aantal gekozen componenten. De Ritz-waarden zijn exact de eigenwaarden ${[...sel].sort((a2, b2) => a2 - b2).join(', ')}.` : 'Alle componenten aanwezig: geen premature afbraak; na m = 8 stappen is de Krylov-ruimte heel ℂ⁸.'}</p></div></div>`;
    };
    draw();
    ui.quiz(root, { q: 'Arnoldi breekt af na 3 stappen bij een \\(1000\\times1000\\) matrix. Wat weet je?',
      opts: ['Het algoritme is mislukt; herstart met een andere \\(b\\).', 'De 3 Ritz-waarden zijn exacte eigenwaarden van \\(A\\), en \\(b\\) ligt in de ruimte van 3 eigenvectoren.', 'De matrix heeft maar 3 verschillende eigenwaarden.'], correct: 1,
      why: '\\(\\mathcal{K}_3\\) is dan \\(A\\)-invariant en wordt opgespannen door 3 eigenvectoren (9.9). Wil je nog andere eigenwaarden, dan heb je wel een startvector met andere componenten nodig.' });
  },
});
