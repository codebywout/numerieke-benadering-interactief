/* Bouwt dist/index.html: één zelfstandig bestand met alle CSS en JS ingevoegd.
   Gebruik:  node build.js                 (voor de Claude-artifact)
             node build.js --standalone    (volledige HTML-pagina, voor GitHub Pages)

   Elk hoofdstuk is een map in src/ (bv. src/h9/) met één bestand per stap:
     00-gemeenschappelijk.js   gedeelde data en hulpfuncties
     01-…js t.e.m. NN-…js      de stappen, in volgorde van de bestandsnaam
     99-registreren.js         registerChapter(...)
   De bestanden worden in alfabetische volgorde aan elkaar geplakt binnen
   één functie, zodat ze elkaars constanten kunnen gebruiken.

   Een hoofdstuk toevoegen: maak src/hNN/ aan (kopieer de opbouw van src/h9/),
   zet de map in CHAPTERS hieronder en geef het hoofdstuk in COURSE (src/core.js) een id. */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const CHAPTERS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8', 'h9', 'h10', 'h11', 'h12', 'hA', 'hB', 'hO', 'hE'];

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

function chapterScript(dir) {
  const files = fs.readdirSync(path.join(SRC, dir)).filter(f => f.endsWith('.js')).sort();
  if (!files.length) throw new Error(`Map src/${dir} bevat geen .js-bestanden.`);
  const body = files.map(f => `/* ---- ${dir}/${f} ---- */\n` + read(path.join(dir, f))).join('\n');
  return `/* ==== hoofdstuk ${dir} (${files.length} bestanden) ==== */\n(() => {\n${body}\n})();`;
}

/* Verwijzingen: elke genummerde vergelijking (\tag{2.4} in een $$-blok) en elke genummerde
   stelling, definitie of eigenschap (B('stelling', ' 2.4.1: …', tex`…`)) met de les waarin ze staat.
   core.js (ui.xrefs) maakt van "(2.4)" en "Stelling 2.4.1" in de tekst een link met voorvertoning.
   Het eerste voorkomen telt; hE (examenvoorbereiding) staat achteraan in CHAPTERS. */
function refIndex() {
  const eq = {}, st = {};
  for (const dir of CHAPTERS) {
    for (const f of fs.readdirSync(path.join(SRC, dir)).filter(f => f.endsWith('.js')).sort()) {
      const s = read(path.join(dir, f));
      const starts = [...s.matchAll(/lessons\.push\(\{\s*id:\s*(['"])([^'"]+)\1/g)].map(m => [m.index, m[2]]);
      const lessonAt = i => { let id = null; for (const [at, x] of starts) if (at < i) id = x; return id; };
      for (const m of s.matchAll(/\$\$([\s\S]*?)\$\$/g)) {
        const body = m[1], tags = [...body.matchAll(/\\tag\{([^}]+)\}/g)].map(t => t[1]);
        const l = lessonAt(m.index); if (!tags.length || !l || body.includes('${')) continue;
        const t = tags.length === 1 && !tags[0].includes('–') ? body.replace(/\\tag\{[^}]+\}/, '').trim().replace(/[.,;]$/, '').trim() : body.trim();
        for (const n of tags) for (const x of n.split('–')) if (!eq[x]) eq[x] = { t: n.includes('–') ? body.trim() : t, l };
      }
      const RE = /B\(\s*(['"])(stelling|definitie|eigenschap)\1,\s*(['"])\s*([\dAB]+(?:\.\d+)+)\s*(?::\s*|\(([^)'"]*)\)\s*)?([^'"]*)\3,\s*tex`/g;
      for (const m of s.matchAll(RE)) {
        const l = lessonAt(m.index); if (!l) continue;
        let i = m.index + m[0].length, out = '', depth = 0;
        for (; i < s.length; i++) { // tot de afsluitende backtick, ${…} overslaan
          const c = s[i];
          if (depth) { if (c === '{') depth++; else if (c === '}') depth--; continue; }
          if (c === '`') break;
          if (c === '$' && s[i + 1] === '{') { depth = 1; i++; continue; }
          out += c;
        }
        const sub = /^`\s*,\s*(['"])([^'"]*)\1\s*,?\s*\)/.exec(s.slice(i)); // B(type, nr, tex`…`, 'titel')
        const n = m[4], title = (m[5] || m[6] || (sub && sub[2]) || '').trim();
        if (!st[n]) st[n] = { k: { stelling: 'Stelling', definitie: 'Definitie', eigenschap: 'Eigenschap' }[m[2]], title, h: out.trim(), l };
      }
      // als lopende tekst: <p><b>Stelling 11.1.1 (titel).</b> …</p> (ui.promoteStatements maakt er een kaart van)
      for (const m of s.matchAll(/<p><b>(Stelling|Eigenschap|Definitie)\s+([\dAB]+(?:\.\d+)+)\.?\s*(?:\(([^)]*)\))?\.?<\/b>\s*([\s\S]*?)<\/p>/g)) {
        const l = lessonAt(m.index); if (!l || st[m[2]] || m[4].includes('${')) continue;
        let h = `<p>${m[4].trim()}</p>`;
        if (!/[.!?]$/.test(m[4].trim().replace(/\\\)$/, '').trim())) { // de formule erna hoort er nog bij
          const f = /^\s*(\$\$[\s\S]*?\$\$)/.exec(s.slice(m.index + m[0].length)); if (f) h += f[1];
        }
        st[m[2]] = { k: m[1], title: (m[3] || '').trim(), h, l };
      }
    }
  }
  return { eq, st };
}

const scripts = [
  '/* ---- verwijzingen (gegenereerd door build.js) ---- */\nconst REFS = ' + JSON.stringify(refIndex()) + ';',
  '/* ---- linalg.js ---- */\n' + read('linalg.js'),
  '/* ---- num.js ---- */\n' + read('num.js'),
  '/* ---- iconen.js ---- */\n' + read('iconen.js'),
  '/* ---- fluent.js ---- */\n' + read('fluent.js'),
  '/* ---- core.js ---- */\n' + read('core.js'),
  '/* ---- demo.js ---- */\n' + read('demo.js'),
  ...CHAPTERS.map(chapterScript),
  'App.init();',
];

let html = read('shell.html');
// opmaak: src/styles/NN-….css in volgorde; de donkere tokens staan één keer in donker.txt
const donker = read('styles/donker.txt').trim().replace(/\n/g, '\n    ');
const css = fs.readdirSync(path.join(SRC, 'styles')).filter(f => f.endsWith('.css')).sort()
  .map(f => read('styles/' + f)).join('\n').replaceAll('/*DONKER*/', () => donker);
const js = scripts.join('\n\n');
if (js.includes('</script')) throw new Error('Een bronbestand bevat "</script": dat breekt de pagina.');
html = html.replace('/*STYLES*/', () => css).replace('/*SCRIPTS*/', () => js);

// Standalone: volledige pagina met doctype (de artifact-omgeving voegt dat zelf toe)
const standalone = process.argv.includes('--standalone') || process.env.STANDALONE === '1';
if (standalone) html = `<!doctype html>\n<html lang="nl">\n${html}\n</html>\n`;

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log(`dist/index.html geschreven (${(html.length / 1024).toFixed(0)} kB${standalone ? ', standalone' : ''})`);
