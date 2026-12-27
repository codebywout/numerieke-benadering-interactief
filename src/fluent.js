/* =====================================================================
   Gedeelde interacties van het venster: contextmenu, dialoog, melding,
   kopieerknop en de aflezing in grafieken. De opmaak staat in src/styles/.
   ===================================================================== */
const Fluent = {
  /* contextmenu. items: { t, ic, doe, aan (vinkje), gevaar } of '-' (scheidingslijn).
     bij: een element (het menu komt eronder) of { x, y } (de muis). */
  menu(bij, items, naam = 'Menu') {
    this.sluitMenu();
    const terug = document.activeElement, keuze = items.some(i => i.aan !== undefined);
    const m = document.createElement('div');
    m.className = 'menu'; m.setAttribute('role', 'menu'); m.setAttribute('aria-label', naam);
    m.innerHTML = items.map((i, k) => i === '-' ? '<hr role="separator">'
      : `<button type="button" tabindex="-1" data-k="${k}" class="${i.gevaar ? 'gevaar' : ''}" ${i.aan !== undefined ? `role="menuitemradio" aria-checked="${i.aan}"` : 'role="menuitem"'}>${i.ic ? icoon(i.ic) : keuze ? '<span class="ic"></span>' : ''}<span>${i.t}</span>${i.aan ? icoon('vink', 'aan') : ''}</button>`).join('');
    document.body.appendChild(m);
    const r = bij.getBoundingClientRect ? bij.getBoundingClientRect() : null, W = document.documentElement.clientWidth, H = innerHeight, w = m.offsetWidth, h = m.offsetHeight;
    let x = r ? r.right - w : bij.x, y = r ? r.bottom + 4 : bij.y;
    if (y + h > H - 8) y = r ? r.top - h - 4 : y - h;
    m.style.left = Math.max(8, Math.min(x, W - w - 8)) + 'px'; m.style.top = Math.max(8, y) + 'px';
    const bs = [...m.querySelectorAll('button')], naar = k => bs[(k + bs.length) % bs.length].focus({ preventScroll: true });
    const sluit = focus => {
      if (!m.isConnected) return;
      m.remove(); this._menu = null; if (r) bij.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', buiten, true); window.removeEventListener('scroll', weg, true); window.removeEventListener('resize', weg);
      if (focus && terug && terug.isConnected) terug.focus({ preventScroll: true });
    };
    const buiten = e => { if (!m.contains(e.target) && !(r && bij.contains(e.target))) sluit(false); };
    const weg = () => sluit(false);
    m.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sluit(true); items[+b.dataset.k].doe(); });
    m.addEventListener('contextmenu', e => e.preventDefault());
    m.addEventListener('keydown', e => {
      const k = bs.indexOf(document.activeElement), d = { ArrowDown: k + 1, ArrowUp: k < 0 ? -1 : k - 1, Home: 0, End: -1 }[e.key];
      if (d !== undefined) naar(d);
      else if (e.key === 'Escape' || e.key === 'Tab') sluit(true);
      else if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; // Enter en spatie: gewone klik
      e.preventDefault(); e.stopPropagation();
    });
    document.addEventListener('pointerdown', buiten, true); window.addEventListener('scroll', weg, true); window.addEventListener('resize', weg);
    if (r) bij.setAttribute('aria-expanded', 'true');
    this._menu = sluit; naar(Math.max(0, bs.findIndex(b => b.getAttribute('aria-checked') === 'true')));
  },
  sluitMenu() { if (this._menu) this._menu(false); },

  /* dialoog voor een stap die iets wist; de veilige knop heeft de focus */
  dialoog({ titel, tekst, ja, nee = 'Annuleren', doe }) {
    const terug = document.activeElement, d = document.createElement('dialog');
    d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dlg-t');
    d.innerHTML = `<div class="dlg-in"><h2 id="dlg-t">${titel}</h2><p>${tekst}</p></div><div class="dlg-voet"><button type="button" class="btn primary gevaar">${ja}</button><button type="button" class="btn" autofocus>${nee}</button></div>`;
    document.body.appendChild(d);
    const [bj, bn] = d.querySelectorAll('button');
    bj.addEventListener('click', () => { d.close(); doe(); });
    bn.addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('keydown', e => e.stopPropagation());
    d.addEventListener('close', () => { d.remove(); if (terug && terug.isConnected) terug.focus({ preventScroll: true }); });
    d.showModal();
  },

  /* korte melding rechtsonder */
  melding(tekst) {
    let vak = document.querySelector('.meldingen');
    if (!vak) { vak = document.createElement('div'); vak.className = 'meldingen'; vak.setAttribute('role', 'status'); document.body.appendChild(vak); }
    vak.innerHTML = `<div class="melding">${icoon('gedaan')}<span>${tekst}</span></div>`;
    clearTimeout(this._mt); this._mt = setTimeout(() => { vak.innerHTML = ''; }, 3200);
  },

  kopieer(tekst, gelukt) {
    const klaar = ok => this.melding(ok ? gelukt : 'Kopiëren is niet gelukt');
    if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(() => klaar(true), () => klaar(false)); else klaar(false);
  },

  /* Interactieve figuren krijgen de vorm van een werkvlak (.viz) en codeblokken een kopieerknop. */
  werkvlakken(root) {
    root.querySelectorAll('figure').forEach(f => { if (f.querySelector('input, select, button')) f.classList.add('viz'); });
    root.querySelectorAll('.oz-code').forEach(f => {
      f.insertAdjacentHTML('beforeend', `<button type="button" class="ibtn copy-btn" title="Code kopiëren" aria-label="Code kopiëren">${icoon('kopieer')}</button>`);
      f.lastElementChild.addEventListener('click', () => this.kopieer(f.querySelector('code').textContent, 'Code gekopieerd'));
    });
  },

  /* Aflezen in een grafiek van ui.plot: een verticale lijn met de waarde van elke curve bij die x.
     Leest enkel de punten die al getekend zijn; er wordt niets herrekend. */
  initAflezen() {
    let box = null, tip = null;
    const weg = () => { if (box) { box.querySelector('.hv')?.remove(); tip.remove(); box = null; } };
    const getal = v => { const a = Math.abs(v); return (a !== 0 && (a < 1e-3 || a >= 1e5) ? v.toExponential(2) : String(+v.toPrecision(4))).replace(/-/g, '−'); };
    const stijgt = p => p.length > 2 && p.every((q, i) => !i || q[0] >= p[i - 1][0]) && p[p.length - 1][0] > p[0][0];
    const op = e => {
      if (e.pointerType !== 'mouse' || e.buttons) return weg();
      const b = e.target.closest?.('.plot-box'), r = b && ui._pw.get(b), svg = r && b.querySelector(':scope > svg.plot');
      if (!svg || !svg.dataset.geo) return weg();
      const g = JSON.parse(svg.dataset.geo), R = svg.getBoundingClientRect(), s = g.W / R.width;
      const px = (e.clientX - R.left) * s, py = (e.clientY - R.top) * s;
      if (px < g.ml || px > g.ml + g.pw || py < g.mt || py > g.mt + g.ph) return weg();
      const x = g.x0 + (px - g.ml) / g.pw * (g.x1 - g.x0);
      let ax = null; const rij = [];
      (r.o.series || []).forEach(se => {
        if (se.noLine || !stijgt(se.pts) || x < se.pts[0][0] || x > se.pts[se.pts.length - 1][0]) return;
        const p = se.pts.reduce((a, q) => Math.abs(q[0] - x) < Math.abs(a[0] - x) ? q : a);
        if (!Number.isFinite(p[1])) return;
        rij.push([se, p]); if (ax === null || Math.abs(p[0] - x) < Math.abs(ax - x)) ax = p[0];
      });
      if (!rij.length || rij.length > 8) return weg();
      if (box !== b) { weg(); box = b; tip = document.createElement('div'); tip.className = 'plot-tip'; tip.setAttribute('aria-hidden', 'true'); b.appendChild(tip); }
      const X = v => g.ml + (v - g.x0) / (g.x1 - g.x0) * g.pw, ty = v => g.log ? Math.log10(Math.max(v, 1e-300)) : v, Y = v => g.mt + g.ph - (ty(v) - g.y0) / (g.y1 - g.y0) * g.ph;
      let h = svg.querySelector('.hv'); if (!h) { h = document.createElementNS('http://www.w3.org/2000/svg', 'g'); h.setAttribute('class', 'hv'); h.setAttribute('pointer-events', 'none'); svg.appendChild(h); }
      h.innerHTML = `<line class="hv-lijn" x1="${X(ax)}" x2="${X(ax)}" y1="${g.mt}" y2="${g.mt + g.ph}"/>` + rij.map(([se, p]) => { const y = Y(p[1]); return y < g.mt - 1 || y > g.mt + g.ph + 1 ? '' : `<circle cx="${X(p[0])}" cy="${y}" r="4.5" style="fill:${se.color || 'var(--accent)'};stroke:var(--surface);stroke-width:2"/>`; }).join('');
      tip.innerHTML = `<b>${r.o.xlabel || 'x'} = ${getal(ax)}</b>` + rij.map(([se, p]) => `<span><i style="background:${se.color || 'var(--accent)'}"></i><span>${se.label || (rij.length === 1 && r.o.ylabel) || ''}</span><em>${getal(p[1])}</em></span>`).join('');
      const w = tip.offsetWidth, sx = X(ax) / s, links = sx + 14 + w > R.width;
      tip.style.transform = `translate(${Math.round(links ? sx - w - 14 : sx + 14)}px, ${Math.round(g.mt / s + 6)}px)`;
    };
    document.addEventListener('pointermove', op, { passive: true });
    document.addEventListener('pointerdown', weg, true);
    document.addEventListener('pointerleave', weg);
    window.addEventListener('scroll', weg, { passive: true });
  },
};
