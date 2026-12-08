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
const CHAPTERS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8', 'h9', 'h10', 'h11', 'h12', 'hA', 'hB', 'hE'];

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

function chapterScript(dir) {
  const files = fs.readdirSync(path.join(SRC, dir)).filter(f => f.endsWith('.js')).sort();
  if (!files.length) throw new Error(`Map src/${dir} bevat geen .js-bestanden.`);
  const body = files.map(f => `/* ---- ${dir}/${f} ---- */\n` + read(path.join(dir, f))).join('\n');
  return `/* ==== hoofdstuk ${dir} (${files.length} bestanden) ==== */\n(() => {\n${body}\n})();`;
}

const scripts = [
  '/* ---- linalg.js ---- */\n' + read('linalg.js'),
  '/* ---- num.js ---- */\n' + read('num.js'),
  '/* ---- core.js ---- */\n' + read('core.js'),
  '/* ---- demo.js ---- */\n' + read('demo.js'),
  ...CHAPTERS.map(chapterScript),
  'App.init();',
];

let html = read('shell.html');
const css = read('styles.css');
const js = scripts.join('\n\n');
if (js.includes('</script')) throw new Error('Een bronbestand bevat "</script": dat breekt de pagina.');
html = html.replace('/*STYLES*/', () => css).replace('/*SCRIPTS*/', () => js);

// Standalone: volledige pagina met doctype (de artifact-omgeving voegt dat zelf toe)
const standalone = process.argv.includes('--standalone') || process.env.STANDALONE === '1';
if (standalone) html = `<!doctype html>\n<html lang="nl">\n${html}\n</html>\n`;

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log(`dist/index.html geschreven (${(html.length / 1024).toFixed(0)} kB${standalone ? ', standalone' : ''})`);
