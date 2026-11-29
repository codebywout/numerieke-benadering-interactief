/* Lokale server voor de cursussite.
   Gebruik:  node serve.js      (bouwt eerst, en opent dan http://localhost:8765)
   Stoppen:  Ctrl+C */
const http = require('http');
const fs = require('fs');
const path = require('path');

process.env.STANDALONE = '1'; // volledige pagina, zoals op GitHub Pages
require('./build.js');        // altijd eerst opnieuw bouwen

const PORT = 8765;
const file = path.join(__dirname, 'dist', 'index.html');

http.createServer((req, res) => {
  if (req.url.split('?')[0] !== '/' && !req.url.startsWith('/index.html')) {
    res.writeHead(404); return res.end('Niet gevonden');
  }
  const body = fs.readFileSync(file);
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': body.length, 'Cache-Control': 'no-store' });
  res.end(body);
}).listen(PORT, () => console.log(`Cursussite draait op http://localhost:${PORT}  (stoppen: Ctrl+C)`));
