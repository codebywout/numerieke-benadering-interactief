/* =====================================================================
   Gedeelde bouwstenen voor demo's (h1–h10, bijlagen), zoals in h11 en h12:
   één vraag per demo, een knop die het antwoord toont en een vetgedrukte
   zin onder de figuur die meeverandert (groen zodra het doel bereikt is).
   De uitleg (De vraag / Wat je ziet / Probeer dit / Wat je leert) staat
   als gewone tekst rond de figuur.
   ===================================================================== */
const DEMO = {
  /* figuur met bediening bovenaan en een uitvoervak eronder */
  fig(root) {
    root.insertAdjacentHTML('beforeend', '<figure class="fig-plot"><div class="controls"></div><div></div></figure>');
    const box = root.lastElementChild;
    return { box, c: box.children[0], out: box.children[1] };
  },
  /* de meeveranderende zin onder de figuur */
  note(txt, ok) {
    return `<p class="demo-note" style="margin:8px 0 6px;font-weight:600;${ok ? 'color:var(--ok)' : ''}">${txt}</p>`;
  },
  /* knop die het antwoord toont */
  answer(parent, label, fn) {
    parent.insertAdjacentHTML('beforeend', `<button type="button" class="pbtn" style="padding:4px 10px">${label || 'toon het antwoord'}</button>`);
    parent.lastElementChild.addEventListener('click', fn);
  },
  /* schuifregelaar op een waarde zetten en de figuur bijwerken */
  setSlider(sl, v) {
    sl.querySelector('input').value = v;
    sl.init();
  },
  /* keuze (knoppenrij of keuzelijst van ui.select) op een waarde zetten */
  setSelect(node, v) {
    const b = node.querySelector(`.seg button[data-v="${v}"]`);
    if (b) return b.click();
    const s = node.querySelector('select');
    if (s) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); }
  },
  /* kleine tabel met stappen: huidige rij omkaderd, latere rijen vervaagd */
  steps(head, rows, cur, aria) {
    return `<div class="scroll-x"><table class="data" aria-label="${aria || 'stappen'}" style="margin:6px auto"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows
      .map((r, i) => `<tr style="${i === cur ? 'outline:2.5px solid var(--accent);outline-offset:-2px;background:var(--accent-soft)' : cur !== undefined && i > cur ? 'opacity:0.35' : ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
  },
  /* gestapelde balk: delen naast elkaar (bv. behouden en verloren) */
  bar(parts, aria) {
    const tot = parts.reduce((s, p) => s + Math.max(0, p.v), 0) || 1;
    return `<div role="img" aria-label="${aria || ''}" style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin:6px 0;background:var(--line)">${parts
      .map(p => `<div title="${p.t || ''}" style="width:${(100 * Math.max(0, p.v)) / tot}%;background:${p.color}"></div>`).join('')}</div>`;
  },
};
