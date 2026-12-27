# Numerieke benadering · interactief

Interactieve uitleg bij de cursus *Numerieke benadering met toepassing in de datawetenschappen*, stap voor stap, met demo's die live in de browser rekenen.

## Lokaal bekijken

```
node serve.js
```

Open daarna http://localhost:8765. Stoppen met Ctrl+C.

## Een nieuwe versie online zetten

```
git add -A
git commit -m "Korte beschrijving van de wijziging"
git push
```

GitHub Actions bouwt de site dan automatisch (`node build.js --standalone`) en zet ze op GitHub Pages. Dat duurt ongeveer een minuut; de voortgang zie je in het tabblad **Actions** van de repository.

## Opbouw

| Pad | Inhoud |
|---|---|
| `src/core.js` | navigatie, inhoudstafel van de cursus, woordenlijst, bouwstenen (kaders, demo's, grafieken, quiz) |
| `src/linalg.js` | rekenkern: QR, Householder, Arnoldi, impliciet verschoven QR-algoritme |
| `src/styles/` | opmaak, in volgorde van de nummers: tokens, basis, venster, componenten, wiskunde, pagina's, druk. `donker.txt` bevat de waarden van het donkere thema |
| `src/iconen.js` | Fluent-iconen, `icoon('naam')` |
| `src/fluent.js` | contextmenu, dialoog, melding, kopieerknop en aflezing in grafieken |
| `src/shell.html` | paginaschil |
| `src/h9/` | hoofdstuk 9, één bestand per stap |
| `src/hO/` | oefenzittingen 1 tot 8 met uitgewerkte oplossingen, één bestand per zitting |
| `build.js` | voegt alles samen tot `dist/index.html` |
| `serve.js` | lokale server |
| `test/venster.js` | test van alle lessen, de bediening en de schermgroottes |

Kleuren, maten en schaduwen staan enkel in `src/styles/01-tokens.css` en `donker.txt`. Gebruik in lessen altijd de variabelen (`var(--accent)`, `var(--warm)`, …), dan klopt een figuur in beide thema's.

## Testen

```
node build.js --standalone
node test/venster.js
```

De test gebruikt Playwright als dat geïnstalleerd is (`npm install -g playwright`); de site zelf heeft geen afhankelijkheden. Zonder internet geef je met `MATHJAX_DIR` een lokale kopie van het pakket `mathjax` op.

## Een hoofdstuk toevoegen

1. Maak `src/hNN/` aan met dezelfde opbouw als `src/h9/` (`00-gemeenschappelijk.js`, één bestand per stap, `99-registreren.js`).
2. Zet `'hNN'` in de lijst `CHAPTERS` in `build.js`.
3. Geef het hoofdstuk een `id` in `COURSE` in `src/core.js`.
