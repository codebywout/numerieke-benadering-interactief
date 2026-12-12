/* =====================================================================
   Hoofdstuk 3 · stap 1: Metrische ruimte en afstand (§3.1)
   ===================================================================== */
/* Twee afstanden uit de meetkunde: |x − y| op de getallenlijn (3.1) en de afstand tussen twee punten in het vlak (3.2). */
const afstandKlassiekFig = (root) => {
  const fig = add(root, '<figure style="margin:10px 0 10px max(0px,calc((min(68ch,100%) - 540px) / 2));max-width:540px;display:flex;flex-wrap:wrap;gap:12px"></figure>');
  const T = (x, y, t, c, an = "middle", sz = 14, st = "") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ";font-size:" + sz + "px;font-weight:600;" + st + '">' + t + "</text>";
  const L = (x1, y1, x2, y2, st) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + st + '"/>';
  let g = "", h = "";
  // links: de getallenlijn, x = 1 en y = 4
  const X = (v) => 30 + 54 * v, ly = 120;
  g += L(14, ly, 300, ly, "stroke:var(--muted);stroke-width:1.6");
  for (let v = 0; v <= 5; v++) g += L(X(v), ly - 5, X(v), ly + 5, "stroke:var(--muted);stroke-width:1.4") + T(X(v), ly + 22, v, "var(--muted)", "middle", 12);
  g += L(X(1), ly, X(4), ly, "stroke:var(--accent);stroke-width:4;stroke-linecap:round");
  g += '<circle cx="' + X(1) + '" cy="' + ly + '" r="6.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.4"/><circle cx="' + X(4) + '" cy="' + ly + '" r="6.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.4"/>';
  g += T(X(1), ly - 14, "x", "var(--ink)", "middle", 15, "font-style:italic") + T(X(4), ly - 14, "y", "var(--ink)", "middle", 15, "font-style:italic");
  g += T(14, 24, "ρ(x, y) = 3", "var(--accent)", "start", 14);
  // rechts: het vlak, p₁ = (1,1) en p₂ = (5,4)
  const S = 34, PX = (v) => 350 + S * v, PY = (v) => 205 - S * v;
  h += L(PX(0), PY(0), PX(6.3), PY(0), "stroke:var(--muted);stroke-width:1.4") + L(PX(0), PY(0), PX(0), PY(4.2), "stroke:var(--muted);stroke-width:1.4");
  h += T(PX(6.3), PY(0) + 16, "x", "var(--muted)", "end", 13, "font-style:italic") + T(PX(0) + 8, PY(4.2) + 4, "y", "var(--muted)", "start", 13, "font-style:italic");
  h += L(PX(1), PY(1), PX(5), PY(1), "stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4") + L(PX(5), PY(1), PX(5), PY(4), "stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4");
  h += '<polyline points="' + [[4.65, 1], [4.65, 1.35], [5, 1.35]].map(([a, b]) => PX(a) + "," + PY(b)).join(" ") + '" style="fill:none;stroke:var(--muted);stroke-width:1.3"/>';
  h += L(PX(1), PY(1), PX(5), PY(4), "stroke:var(--accent);stroke-width:4;stroke-linecap:round");
  h += '<circle cx="' + PX(1) + '" cy="' + PY(1) + '" r="6.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.4"/><circle cx="' + PX(5) + '" cy="' + PY(4) + '" r="6.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.4"/>';
  h += T(PX(1) - 10, PY(1) + 20, "p₁(x₁, y₁)", "var(--ink)", "middle", 13) + T(PX(5) + 8, PY(4) - 10, "p₂(x₂, y₂)", "var(--ink)", "middle", 13);
  h += T((PX(1) + PX(5)) / 2, PY(1) + 18, "|x₁ − x₂|", "var(--muted)", "middle", 13) + T(PX(5) + 8, (PY(1) + PY(4)) / 2 + 4, "|y₁ − y₂|", "var(--muted)", "start", 13);
  h += T(350, 24, "ρ(p₁, p₂) = 5", "var(--accent)", "start", 14);
  // twee aparte, omkaderde afbeeldingen; de basisbreedtes houden beide op dezelfde schaal
  const panel = (vb, w, aria, inhoud) => '<div style="flex:' + w + " 1 " + Math.round(0.7 * w) + 'px;min-width:0;display:flex;align-items:center;border:1px solid var(--line);border-radius:var(--radius);padding:8px"><svg viewBox="' + vb + '" width="100%" style="display:block" role="img" aria-label="' + aria + '">' + inhoud + "</svg></div>";
  fig.innerHTML = panel("0 0 315 230", 315, "De afstand |x − y| = 3 tussen twee getallen op de getallenlijn", g) + panel("335 0 250 230", 250, "De afstand tussen twee punten in het vlak als de schuine zijde van een rechthoekige driehoek", h);
};

/* Figuurtjes bij de niet-klassieke afstanden (HTML-strings, vast, zonder achtergrond). */
const AF = (() => {
  const T = (x, y, t, c, an = "middle", sz = 14, st = "") => '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" style="fill:' + c + ";font-size:" + sz + "px;font-weight:600;" + st + '">' + t + "</text>";
  const L = (x1, y1, x2, y2, st) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="' + st + '"/>';
  const C = (x, y, r, st) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="' + st + '"/>';
  const wrap = (w, h, aria, g) => '<div style="margin:8px 0 12px"><svg viewBox="0 0 ' + w + " " + h + '" style="display:block;margin:0 auto;width:' + w + 'px;max-width:100%" role="img" aria-label="' + aria + '">' + g + "</svg></div>";
  const dot = "fill:var(--surface);stroke:var(--ink);stroke-width:2.2";
  const bol = (az, kantel) => {
    const R = 80, cx = 200, cy = 120, a = (az * Math.PI) / 180, e = (kantel * Math.PI) / 180;
    // draaien rond de verticale as, dan orthogonaal projecteren
    const draai = (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    const pr = (x, y, h) => { const [u, v] = draai(x, y); return [cx + R * u, cy - R * (h * Math.cos(e) + v * Math.sin(e))]; };
    const beeld = ([x, y]) => { const n = x * x + y * y; return pr((2 * x) / (n + 1), (2 * y) / (n + 1), (n - 1) / (n + 1)); };
    const z = [[1.5, -0.6], [-0.55, -0.45]], q = z.map((t) => pr(t[0], t[1], 0)), w = z.map(beeld), N = pr(0, 0, 1);
    const hoek = [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]].map(([x, y]) => pr(x, y, 0).join(",")).join(" ");
    let g = '<polygon points="' + hoek + '" style="fill:var(--muted);fill-opacity:.09;stroke:var(--muted);stroke-width:1.2"/>';
    const c = pr(-1.35, -1.35, 0);
    g += T(c[0], c[1] + 5, "ℂ", "var(--muted)", "middle", 16, "font-style:italic");
    g += C(cx, cy, R, "fill:var(--accent);fill-opacity:.1;stroke:var(--accent);stroke-width:2");
    // evenaar: de achterste helft gestippeld
    for (let i = 0; i < 72; i++) {
      const hk = [i, i + 1].map((j) => (j * Math.PI) / 36), [s1, s2] = hk.map((t) => pr(Math.cos(t), Math.sin(t), 0));
      const achter = draai(Math.cos((hk[0] + hk[1]) / 2), Math.sin((hk[0] + hk[1]) / 2))[1] > 0;
      if (!achter || i % 3 < 2) g += L(s1[0], s1[1], s2[0], s2[1], "stroke:var(--accent);stroke-width:1.4;stroke-opacity:" + (achter ? ".6" : "1"));
    }
    // elke projectielijn loopt van N tot het verste van z en zijn beeld
    z.forEach((t, i) => { const v = Math.hypot(...t) > 1 ? q[i] : w[i]; g += L(N[0], N[1], v[0], v[1], "stroke:var(--muted);stroke-width:1.3;stroke-dasharray:5 3"); });
    g += L(w[0][0], w[0][1], w[1][0], w[1][1], "stroke:var(--hot);stroke-width:3.6;stroke-linecap:round");
    // label van een punt: van het middelpunt van de bol weg
    const label = (v, t, kleur) => { const dx = v[0] - cx, dy = v[1] - cy, l = Math.hypot(dx, dy) || 1; return T(v[0] + (15 * dx) / l, v[1] + (15 * dy) / l + 5, t, kleur, "middle", 14, "font-style:italic"); };
    w.forEach((v, i) => { g += C(v[0], v[1], 5, "fill:var(--hot)") + label(v, "P" + "₁₂"[i], "var(--hot)"); });
    q.forEach((v, i) => { g += C(v[0], v[1], 5, dot) + label(v, "z" + "₁₂"[i], "var(--ink)"); });
    return g + C(N[0], N[1], 4.5, "fill:var(--ink)") + T(N[0], N[1] - 11, "N", "var(--ink)", "middle", 14, "font-style:italic");
  };
  // bouwstenen voor de functiefiguren: x in [0, 1], waarden in [0, 1]
  const FX = (x) => 30 + 300 * x, FY = (y) => 130 - 115 * y;
  const punten = (f) => Array.from({ length: 101 }, (_, i) => FX(i / 100).toFixed(1) + "," + FY(f(i / 100)).toFixed(1));
  const curve = (f, st) => '<polyline points="' + punten(f).join(" ") + '" style="fill:none;' + st + '"/>';
  const vlak = (f, h, c) => '<polygon points="' + punten(f).concat(punten(h).reverse()).join(" ") + '" style="fill:' + c + ';fill-opacity:.25;stroke:none"/>';
  const assen = () => L(FX(0), FY(0), FX(1), FY(0), "stroke:var(--muted);stroke-width:1.4") + L(FX(0), FY(0), FX(0), FY(1.05), "stroke:var(--muted);stroke-width:1.4") + T(FX(0), FY(0) + 17, "a", "var(--muted)", "middle", 13, "font-style:italic") + T(FX(1), FY(0) + 17, "b", "var(--muted)", "middle", 13, "font-style:italic");
  const naam = (x, y, t, c) => T(FX(x), FY(y), t, c, "middle", 14, "font-style:italic");
  // twee algemene functies met één duidelijke uitschieter in het verschil
  const F = (x) => 0.62 + 0.2 * Math.sin(5 * x), V = (x) => 0.07 + 0.3 * Math.exp(-(((x - 0.68) / 0.13) ** 2)), G = (x) => F(x) - V(x);
  const paar = () => curve(F, "stroke:var(--ink);stroke-width:2.2") + curve(G, "stroke:var(--accent);stroke-width:2.2") + naam(0.12, F(0.12) + 0.09, "f", "var(--ink)") + naam(0.12, G(0.12) - 0.13, "g", "var(--accent)");
  const onder = (t) => '<div style="text-align:center;font-size:13px;color:var(--muted);margin:-6px 0 12px">' + t + "</div>";
  const nul = () => 0;
  const basis = () => L(FX(0), FY(0), FX(1), FY(0), "stroke:var(--muted);stroke-width:1.4") + L(FX(0), FY(0), FX(0), FY(1.05), "stroke:var(--muted);stroke-width:1.4");
  return {
    // (3.8): eerst het kwadraat van het verschil, dan de oppervlakte eronder
    kwadratisch() {
      const Q = (x) => 4 * V(x) ** 2;
      const boven = assen() + vlak(F, G, "var(--muted)") + paar();
      const beneden = assen() + vlak(Q, nul, "var(--hot)") + curve(Q, "stroke:var(--hot);stroke-width:2.2") + T(FX(0.3), FY(0.3), "|f − g|²", "var(--hot)", "middle", 14);
      return wrap(360, 155, "Twee functies f en g en het verschil ertussen", boven) + wrap(360, 155, "Het kwadraat van het verschil, met de oppervlakte eronder gekleurd", beneden)
        + onder("ρ(f, g) is de wortel van de rode oppervlakte (hier met w = 1, verticaal uitvergroot).");
    },
    // (3.9): hoe groter p, hoe meer de grootste afwijking doorweegt
    lp() {
      const m = V(0.68), P = (p) => (x) => 0.9 * (V(x) / m) ** p;
      let g = assen();
      [[1, "var(--warm)", 0.12], [2, "var(--accent)", 0.3], [8, "var(--hot)", 0.48]].forEach(([p, c, x]) => { g += curve(P(p), "stroke:" + c + ";stroke-width:2.2") + L(FX(0.04), FY(1.08 - x), FX(0.1), FY(1.08 - x), "stroke:" + c + ";stroke-width:3") + T(FX(0.12), FY(1.08 - x) + 5, "p = " + p, c, "start", 13); });
      return wrap(360, 155, "Het verschil tot de macht p voor p gelijk aan 1, 2 en 8: bij grotere p blijft alleen de piek over", g)
        + onder("|f − g|ᵖ, herschaald naar dezelfde hoogte.");
    },
    // (3.11): het grootste verticale verschil
    chebyshev() {
      const x = Array.from({ length: 201 }, (_, i) => i / 200).reduce((a, b) => (V(b) > V(a) ? b : a));
      let g = assen() + paar() + L(FX(x), FY(F(x)), FX(x), FY(G(x)), "stroke:var(--hot);stroke-width:3.6;stroke-linecap:round");
      g += C(FX(x), FY(F(x)), 4.5, "fill:var(--hot)") + C(FX(x), FY(G(x)), 4.5, "fill:var(--hot)") + T(FX(x) + 10, FY((F(x) + G(x)) / 2) + 5, "ρ(f, g)", "var(--hot)", "start", 14);
      return wrap(360, 155, "Twee functies f en g met het grootste verticale verschil gemarkeerd", g);
    },
    // het voorbeeld f(x) = x en g(x) = x²
    voorbeeld() {
      const f = (x) => x, h = (x) => x * x;
      let g = L(FX(0), FY(0), FX(1), FY(0), "stroke:var(--muted);stroke-width:1.4") + L(FX(0), FY(0), FX(0), FY(1.05), "stroke:var(--muted);stroke-width:1.4") + T(FX(0), FY(0) + 17, "0", "var(--muted)", "middle", 12) + T(FX(1), FY(0) + 17, "1", "var(--muted)", "middle", 12);
      g += vlak(f, h, "var(--accent)") + curve(f, "stroke:var(--ink);stroke-width:2.2") + curve(h, "stroke:var(--accent);stroke-width:2.2");
      g += L(FX(0.5), FY(0.5), FX(0.5), FY(0.25), "stroke:var(--hot);stroke-width:3.6;stroke-linecap:round") + T(FX(0.5) - 8, FY(0.5) - 8, "¼", "var(--hot)", "middle", 15);
      g += naam(0.8, 0.9, "f", "var(--ink)") + naam(0.86, 0.6, "g", "var(--accent)");
      return wrap(360, 155, "De functies x en x kwadraat op het interval van 0 tot 1, met het grootste verschil een kwart in het midden", g)
        + onder('<span style="color:var(--hot)">maximumafstand 0.25</span> · kwadratische afstand ≈ 0.183');
    },
    // (3.13): twee functies die in één punt verschillen
    eenPunt() {
      const x0 = 0.55, y0 = F(x0);
      let g = assen() + curve(F, "stroke:var(--accent);stroke-width:2.6") + L(FX(x0), FY(y0), FX(x0), FY(0.12), "stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3");
      g += C(FX(x0), FY(0.12), 5, "fill:var(--hot)") + C(FX(x0), FY(y0), 5, dot) + T(FX(x0), FY(0) + 17, "x₀", "var(--muted)", "middle", 13);
      g += naam(0.14, F(0.14) + 0.1, "f = g", "var(--accent)") + T(FX(x0) + 10, FY(0.12) + 5, "g(x₀)", "var(--hot)", "start", 13) + T(FX(x0) + 6, FY(y0) - 10, "f(x₀)", "var(--ink)", "start", 13);
      return wrap(360, 155, "Twee functies f en g die overal gelijk zijn behalve in het punt x nul", g);
    },
    // maat nul in twee stappen: eerst elk punt bedekken, dan de intervallen naast elkaar leggen en vergelijken met ε
    maatNul() {
      const x0 = 40, eps = 240, w = eps / 8;
      const stuk = (x, y) => '<rect x="' + x + '" y="' + (y - 7) + '" width="' + w + '" height="14" style="fill:var(--hot);fill-opacity:.35;stroke:var(--hot);stroke-width:1.5"/>';
      let g = T(10, 16, "1. Bedek elk punt met een interval van lengte ε/8", "var(--ink)", "start", 13) + L(20, 48, 340, 48, "stroke:var(--muted);stroke-width:1.6");
      [50, 125, 225, 300].forEach((x, i) => { g += T(x - w / 2 - 2, 34, "a" + "₁₂₃₄"[i], "var(--hot)", "middle", 12, "font-style:italic") + T(x + w / 2 + 2, 34, "b" + "₁₂₃₄"[i], "var(--hot)", "middle", 12, "font-style:italic"); g += stuk(x - w / 2, 48) + C(x, 48, 3.5, "fill:var(--ink)") + T(x, 74, "x" + "₁₂₃₄"[i], "var(--ink)", "middle", 13, "font-style:italic"); });
      g += T(10, 108, "2. Leg de vier intervallen naast elkaar", "var(--ink)", "start", 13);
      for (let i = 0; i < 4; i++) g += stuk(x0 + i * w, 136) + T(x0 + (i + 0.5) * w, 122 + 36, "ε/8", "var(--hot)", "middle", 11);
      // de maatlat van lengte ε eronder
      g += L(x0, 176, x0 + eps, 176, "stroke:var(--ink);stroke-width:2") + L(x0, 170, x0, 182, "stroke:var(--ink);stroke-width:2") + L(x0 + eps, 170, x0 + eps, 182, "stroke:var(--ink);stroke-width:2");
      g += T(x0 + eps / 2, 196, "ε", "var(--ink)", "middle", 15) + L(x0 + eps / 2, 126, x0 + eps / 2, 176, "stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 3");
      g += T(x0 + eps / 2 + 12, 141, "samen maar ε/2", "var(--hot)", "start", 13);
      return wrap(360, 204, "Vier punten, elk bedekt door een interval van lengte epsilon gedeeld door acht. Naast elkaar gelegd zijn de intervallen samen maar half zo lang als epsilon", g);
    },
    // (3.15)/(3.16): waarden in een eindig stel punten, met het grootste verschil in het rood
    discreet() {
      const f = [0.55, 0.8, 0.72, 0.9, 0.6], h = [0.4, 0.62, 0.3, 0.74, 0.5];
      const d = f.map((v, i) => Math.abs(v - h[i])), m = d.indexOf(Math.max(...d));
      let g = basis();
      f.forEach((v, i) => {
        const x = 0.1 + 0.2 * i;
        g += L(FX(x), FY(v), FX(x), FY(h[i]), "stroke:" + (i === m ? "var(--hot);stroke-width:4" : "var(--muted);stroke-width:2"));
        g += C(FX(x), FY(v), 5, "fill:var(--ink)") + C(FX(x), FY(h[i]), 5, "fill:var(--accent)") + T(FX(x), FY(0) + 17, "x" + "₁₂₃₄₅"[i], "var(--muted)", "middle", 13, "font-style:italic");
      });
      g += naam(0.03, f[0] + 0.05, "f", "var(--ink)") + naam(0.03, h[0] - 0.1, "g", "var(--accent)");
      return wrap(360, 155, "De waarden van f en g in vijf punten met het verschil per punt, het grootste verschil in het rood", g) + onder('(3.15) telt alle staafjes mee, (3.16) neemt <span style="color:var(--hot)">het langste</span>.');
    },
    // f(x) = x en g = 0: drie roosterpunten tegenover het hele interval
    rooster() {
      const Y = (v) => 75 - 52 * v;
      const pts = Array.from({ length: 101 }, (_, i) => FX(i / 100).toFixed(1) + "," + Y(Math.sin((2 * Math.PI * i) / 100)).toFixed(1)).join(" ");
      let g = L(FX(0), Y(1.2), FX(0), Y(-1.2), "stroke:var(--muted);stroke-width:1.4") + L(FX(0), Y(0), FX(1), Y(0), "stroke:var(--accent);stroke-width:2.6");
      g += '<polyline points="' + pts + '" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>';
      [0, 0.5, 1].forEach((x, i) => { g += C(FX(x), Y(0), 6, "fill:var(--hot)") + T(FX(x) + (i === 1 ? -12 : i ? 0 : 12), Y(0) + 22, ["0", "½", "1"][i], "var(--muted)", "middle", 13); });
      g += T(FX(0.25), Y(1) - 6, "f", "var(--ink)", "middle", 14, "font-style:italic") + T(FX(0.75), Y(0) - 8, "g = 0", "var(--accent)", "middle", 14, "font-style:italic");
      return wrap(360, 150, "De functie sinus van 2 pi x en de nulfunctie vallen samen in de roosterpunten 0, een half en 1, maar verschillen ertussen", g);
    },
    // l^p en l^∞: de eerste verschillen van de oneindige rij 1, 1/2, 1/3, …
    rijen() {
      let g = basis();
      for (let i = 1; i <= 8; i++) {
        const x = FX(0.06 + 0.1 * (i - 1)), y = FY(0.9 / i), c = i === 1 ? "var(--hot)" : "var(--accent)";
        g += L(x, FY(0), x, y, "stroke:" + c + ";stroke-width:4") + C(x, y, 4.5, "fill:" + c) + T(x, FY(0) + 17, i, "var(--muted)", "middle", 12);
        if (i <= 4) g += T(x, y - 10, ["1", "½", "⅓", "¼"][i - 1], c, "middle", 13);
      }
      g += T(FX(0.9), FY(0.05), "…", "var(--muted)", "middle", 18) + T(FX(0.06) + 16, FY(0.9) + 5, "de langste", "var(--hot)", "start", 13);
      return wrap(360, 155, "De rij 1, een half, een derde, een vierde enzovoort als steeds kortere staafjes, de eerste is de langste", g);
    },
    // twee keuzes voor c naast elkaar: de grootste fout is het kleinst bij c = 1/2
    constante() {
      let g = "";
      [[30, 0.25, "c = ¼", "grootste fout ¾"], [220, 0.5, "c = ½", "grootste fout ½"]].forEach(([x0, c, titel, fout], k) => {
        const X = (x) => x0 + 140 * x, Y = (y) => 150 - 110 * y, kleur = k ? "var(--ok)" : "var(--hot)";
        g += T(X(0.5), 18, titel, "var(--accent)", "middle", 14);
        g += L(X(0), Y(0), X(1), Y(0), "stroke:var(--muted);stroke-width:1.4") + L(X(0), Y(0), X(0), Y(1.05), "stroke:var(--muted);stroke-width:1.4");
        g += L(X(0), Y(0), X(1), Y(1), "stroke:var(--ink);stroke-width:2.2") + L(X(0), Y(c), X(1), Y(c), "stroke:var(--accent);stroke-width:2.2");
        g += L(X(0), Y(0), X(0), Y(c), "stroke:" + kleur + ";stroke-width:" + (k ? 4 : 2)) + L(X(1), Y(c), X(1), Y(1), "stroke:" + kleur + ";stroke-width:4");
        g += T(X(0) - 6, Y(c / 2) + 4, k ? "½" : "¼", "var(--ink)", "end", 13) + T(X(1) + 6, Y((1 + c) / 2) + 4, k ? "½" : "¾", kleur, "start", 13);
        g += T(X(0.86), Y(1) + 4, "f", "var(--ink)", "middle", 14, "font-style:italic") + T(X(0.5), 172, fout, kleur, "middle", 13);
      });
      return wrap(400, 182, "Links c gelijk aan een kwart met grootste fout drie kwart, rechts c gelijk aan een half met grootste fout een half", g);
    },
    // de bol van Riemann, draaibaar (zie draaiBol): het vlak ℂ door de evenaar, de noordpool N en de koorde tussen de beelden P₁ en P₂
    chordaal() {
      return '<div data-bol style="margin:8px auto 12px;max-width:400px;text-align:center">'
        + '<svg viewBox="0 0 400 240" tabindex="0" style="display:block;width:100%;cursor:grab;touch-action:pan-y;user-select:none" role="img" aria-label="De bol van Riemann: twee complexe getallen in het vlak, verbonden met de noordpool, hun beelden op de bol en de koorde daartussen. Draai met de pijltjestoetsen.">' + bol(0, 20) + "</svg>"
        + '<div style="font-size:13px;font-weight:600;color:var(--hot)">koorde P₁P₂ = ρ(z₁, z₂)</div>';
    },
    // slepen of pijltjestoetsen: horizontaal draaien rond de as door N, verticaal kantelen
    draaiBol(el) {
      const svg = el.querySelector("svg");
      let az = 0, kantel = 20, vorige = null;
      const draai = (da, dk) => { az += da; kantel = Math.min(40, Math.max(5, kantel + dk)); svg.innerHTML = bol(az, kantel); };
      svg.addEventListener("pointerdown", (ev) => { ev.preventDefault(); svg.setPointerCapture(ev.pointerId); svg.style.cursor = "grabbing"; vorige = [ev.clientX, ev.clientY]; });
      svg.addEventListener("pointermove", (ev) => { if (!vorige) return; draai((ev.clientX - vorige[0]) * 0.6, (ev.clientY - vorige[1]) * 0.3); vorige = [ev.clientX, ev.clientY]; });
      ["pointerup", "pointercancel"].forEach((n) => svg.addEventListener(n, () => { vorige = null; svg.style.cursor = "grab"; }));
      svg.addEventListener("keydown", (ev) => {
        const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[ev.key];
        if (d) { ev.preventDefault(); draai(...d); }
      });
    },
    // (x − y)² als oppervlakte: het grote vierkant tegenover de twee kleine van de omweg via z = ½
    kwadraat() {
      const S = 120, by = 148;
      let g = "";
      const vak = (x, zijde, c, t) => '<rect x="' + x + '" y="' + (by - zijde) + '" width="' + zijde + '" height="' + zijde + '" style="fill:' + c + ";fill-opacity:.22;stroke:" + c + ';stroke-width:2"/>' + T(x + zijde / 2, by - zijde / 2 + 5, t, c, "middle", 15);
      const as = (x0, punten) => { g += L(x0, by, x0 + S, by, "stroke:var(--muted);stroke-width:1.6"); punten.forEach(([v, t]) => { g += C(x0 + S * v, by, 5, dot) + T(x0 + S * v, by + 21, t, "var(--ink)", "middle", 13); }); };
      g += T(80, 18, "rechtstreeks", "var(--muted)", "middle", 13) + vak(20, S, "var(--hot)", "1");
      as(20, [[0, "y = 0"], [1, "x = 1"]]);
      g += T(290, 18, "omweg via z", "var(--muted)", "middle", 13) + vak(230, S / 2, "var(--accent)", "¼") + vak(290, S / 2, "var(--accent)", "¼");
      as(230, [[0, "y = 0"], [0.5, "z = ½"], [1, "x = 1"]]);
      g += T(185, 105, ">", "var(--ink)", "middle", 26);
      return wrap(380, 176, "Het kwadraat van de afstand als oppervlakte: het vierkant op het hele interval heeft oppervlakte 1, de twee vierkanten op de halve intervallen samen maar een half", g);
    },
    // de triviale afstand: drie getallen die ver van elkaar of dicht bij elkaar liggen, telkens afstand 1
    triviaal() {
      const X = (v) => 40 + 56 * v, by = 118;
      let g = L(20, by, 396, by, "stroke:var(--muted);stroke-width:1.6");
      // boog tussen twee getallen, met de gewone en de triviale afstand
      const boog = (u, v, h, onder) => {
        const m = (X(u) + X(v)) / 2, y = onder ? by + 30 : by - 12, top = onder ? y + h : y - h;
        g += '<path d="M ' + X(u) + " " + y + " Q " + m + " " + (2 * top - y) + " " + X(v) + " " + y + '" style="fill:none;stroke:var(--accent);stroke-width:2"/>';
        g += T(m, onder ? top + 18 : top - 7, "ρ = 1", "var(--accent)", "middle", 14);
      };
      boog(0, 1, 18);
      boog(1, 6, 52);
      boog(0, 6, 34, true);
      [[0, "x = 0"], [1, "y = 1"], [6, "z = 6"]].forEach(([v, t]) => { g += C(X(v), by, 6, dot) + T(X(v), by + 23, t, "var(--ink)", "middle", 13); });
      return wrap(420, 208, "De getallen 0, 1 en 6 op een getallenlijn. Elk paar heeft triviale afstand 1, ook al liggen ze niet even ver uit elkaar", g);
    },
    // Silverman: de elementen die in juist één van de twee verzamelingen zitten
    silverman() {
      let g = '<defs><clipPath id="af-clipA"><circle cx="105" cy="70" r="55"/></clipPath></defs>';
      g += C(105, 70, 55, "fill:var(--accent);fill-opacity:.28;stroke:var(--accent);stroke-width:2") + C(175, 70, 55, "fill:var(--accent);fill-opacity:.28;stroke:var(--accent);stroke-width:2");
      g += '<circle cx="175" cy="70" r="55" clip-path="url(#af-clipA)" style="fill:var(--surface);stroke:var(--accent);stroke-width:2"/>';
      g += T(70, 22, "A", "var(--accent)", "middle", 16, "font-style:italic") + T(210, 22, "B", "var(--accent)", "middle", 16, "font-style:italic");
      [[75, 58, 1, 1], [80, 88, 2, 1], [140, 52, 3, 0], [140, 88, 4, 0], [205, 70, 5, 1]].forEach(([x, y, n, on]) => { g += C(x, y, 11, on ? "fill:var(--hot);fill-opacity:.9" : "fill:none;stroke:var(--muted);stroke-width:1.4") + T(x, y + 5, n, on ? "var(--surface)" : "var(--muted)", "middle", 13); });
      g += T(250, 60, "ρ(A, B) = 3", "var(--hot)", "start", 14);
      return wrap(380, 140, "Twee verzamelingen A en B. De elementen in juist een van beide zijn gemarkeerd, het aantal is de Silverman-afstand 3", g);
    },
    // Hamming: de plaatsen waar twee koppels verschillen
    hamming() {
      const x = [1, 0, 0, 1, 1, 0, 1], y = [0, 1, 0, 1, 0, 1, 1], w = 36;
      let g = T(10, 33, "x", "var(--ink)", "start", 15, "font-style:italic") + T(10, 93, "y", "var(--ink)", "start", 15, "font-style:italic");
      x.forEach((b, i) => {
        const d = b !== y[i], X = 40 + i * w;
        const st = "fill:" + (d ? "var(--hot)" : "var(--surface)") + ";fill-opacity:" + (d ? ".28" : "1") + ";stroke:" + (d ? "var(--hot)" : "var(--muted)") + ";stroke-width:1.5";
        g += '<rect x="' + X + '" y="14" width="' + (w - 4) + '" height="28" rx="4" style="' + st + '"/>' + T(X + (w - 4) / 2, 34, b, "var(--ink)", "middle", 16);
        g += '<rect x="' + X + '" y="74" width="' + (w - 4) + '" height="28" rx="4" style="' + st + '"/>' + T(X + (w - 4) / 2, 94, y[i], "var(--ink)", "middle", 16);
        if (d) g += L(X + (w - 4) / 2, 44, X + (w - 4) / 2, 72, "stroke:var(--hot);stroke-width:2");
      });
      g += T(40, 128, "4 plaatsen verschillen, dus ρ(x, y) = 4", "var(--hot)", "start", 14);
      return wrap(300, 140, "Twee binaire koppels van lengte 7 onder elkaar, de vier plaatsen waar ze verschillen zijn rood", g);
    },
    // Frobenius: A, B en het kwadraat van het verschil per element
    frobenius() {
      const A = [[1, 2], [3, 4]], B = [[1, 0], [3, 1]], D = A.map((r, i) => r.map((v, j) => (v - B[i][j]) ** 2));
      const mat = (M, nm, c) => '<span style="display:inline-flex;align-items:center;gap:6px"><span style="font-style:italic;font-weight:600;color:' + c + '">' + nm + '</span><span style="display:inline-grid;grid-template-columns:repeat(2,auto);gap:1px 10px;padding:2px 8px;border-left:2px solid var(--ink);border-right:2px solid var(--ink);border-radius:5px;font-variant-numeric:tabular-nums;text-align:right">' + M.map((r) => r.map((v) => "<span>" + v + "</span>").join("")).join("") + "</span></span>";
      return '<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 16px;margin:8px 0 12px;font-size:15px">' + mat(A, "A", "var(--accent)") + mat(B, "B", "var(--warm)") + "<span>→</span>" + mat(D, "|A−B|²", "var(--hot)") + '<span>→ ρ(A, B) = √(0 + 4 + 0 + 9) = √13 ≈ 3,61</span></div>';
    },
  };
})();

lessons.push({
  id: 'h3-afstand', title: 'Afstand en metrische ruimten',
  lead: 'Hoe ver liggen twee functies uit elkaar? Dat hangt af van de afstand die je kiest. Een afstand is elke functie die aan vier eenvoudige eisen voldoet, en voor functies zijn er veel goede keuzes.',
  build(root) {
    add(root, tex`<div class="prose"><h2>Het idee in gewone woorden</h2>
<p>In hoofdstuk 2 benaderde je vectoren uit \(\mathbb R^n\) en \(\mathbb C^n\). Nu wil je hetzelfde doen met functies. Je zoekt bijvoorbeeld de veelterm die het best op \(e^x\) lijkt. Daarvoor moet je eerst zeggen wat "lijkt op" betekent. Je hebt dus een afstand tussen functies nodig.</p>
<p>Dit hoofdstuk bouwt dat stap voor stap op. Eerst een <b>afstand</b>, die zegt hoe ver twee dingen uit elkaar liggen. Dan een <b>norm</b>, een lengte in een vectorruimte. Tot slot een <b>scalair product</b>, waarmee je over loodrecht kan spreken. Elke stap legt meer structuur op. Een norm geeft vanzelf een afstand, en een scalair product geeft vanzelf een norm. In de laatste stap, de unitaire ruimten, werkt alles uit hoofdstuk 2 opnieuw, ook voor functies.</p>
<p>De cursus legt uit waarom die abstracte aanpak loont. Onderwerpen die weinig met elkaar te maken lijken te hebben, krijgen één behandeling. Stellingen worden korter en je ziet beter waarom ze gelden. En je ziet welke voorwaarden echt nodig zijn, zodat een methode op meer problemen past. De resultaten gelden voor elke ruimte die aan de voorwaarden voldoet. De voorbeelden komen vooral uit functieruimten. Een belangrijk probleem is het benaderen van een functie door een lineaire combinatie van gekende basisfuncties. Daarom heet het hoofdstuk "Benaderen van functies".</p>
<h2>Wat is een ruimte?</h2>
<p>Het woord ruimte heeft in de wiskunde geen vaste definitie. Het staat meestal voor een verzameling met een structuur die een meetkundige interpretatie toelaat. Daarom heten de elementen vaak punten. Die structuur kan algebraïsch zijn, zoals bij een vectorruimte, waar je kan optellen en vermenigvuldigen. Ze kan ook topologisch zijn, zoals bij een metrische ruimte, waar je afstanden kan meten.</p>
<h2>Het begrip afstand</h2>
<p>Uit de meetkunde ken je twee afstanden. Tussen twee reële getallen is dat</p>
$$\rho(x,y)=|x-y|. \tag{3.1}$$
<p>Tussen twee punten \(p_1(x_1,y_1)\) en \(p_2(x_2,y_2)\) in het vlak is dat</p>
$$\rho(p_1,p_2)=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}. \tag{3.2}$$
</div>`);
    afstandKlassiekFig(root);
    add(root, tex`<div class="prose">
<p>Voor een functieruimte heb je een algemene definitie nodig. Je houdt enkel de belangrijkste eigenschappen van een afstand over en neemt die als axioma's. De twee afstanden hierboven moeten eraan voldoen. En de definitie moet sterk genoeg zijn om er de nuttige eigenschappen van een afstand uit af te leiden.</p></div>`);
    add(root, B('definitie', ' 3.1.1: afstand', tex`<p>Over een verzameling \(A\) is een <b>afstand</b> gedefinieerd als met elk paar \(x,y\in A\) een reëel getal \(\rho(x,y)\) overeenstemt dat voldoet aan</p>
$$\begin{aligned}&1.\ \ \rho(x,y)\ge0,\\&2.\ \ \rho(x,y)=0\ \text{als en slechts als}\ x=y,\\&3.\ \ \rho(x,y)=\rho(y,x),\\&4.\ \ \rho(x,y)\le\rho(z,x)+\rho(z,y).\end{aligned} \tag{3.3}$$`));
    add(root, tex`<div class="prose"><p>Een afstand is dus een functionaal van \(A\times A\) naar \(\mathbb R\). De afstand is altijd eindig, want "oneindig" is geen reëel getal. De eerste twee eisen zeggen dat de afstand positief definiet is. De derde zegt dat ze symmetrisch is in \(x\) en \(y\). De vierde heet de <b>driehoeksongelijkheid</b>. Een omweg langs een derde punt \(z\) is nooit korter dan de rechtstreekse weg (Figuur 3.1 van de cursus).</p>
<p>Een klein voorbeeld toont waarom de vierde eis niet vanzelf geldt. Neem \(\rho(x,y)=(x-y)^2\) op \(\mathbb R\). De eerste drie eisen kloppen. Maar met \(x=1\), \(y=0\) en \(z=\tfrac12\) is \(\rho(1,0)=1\), terwijl \(\rho(\tfrac12,1)+\rho(\tfrac12,0)=\tfrac14+\tfrac14=\tfrac12\). De omweg is hier korter, dus \((x-y)^2\) is geen afstand. Daarom neem je straks bij de kwadratische afstand de wortel.</p>
${AF.kwadraat()}
<h2>Het begrip beste benadering</h2>
<p>Eerst wat namen.</p>
<ul><li>Een verzameling \(A\) met een afstand \(\rho\) heet een <b>metrische ruimte</b>. De afstand heet ook de <b>metriek</b> van de ruimte. Op dezelfde verzameling kan je verschillende afstanden definiëren. Dan schrijf je de ruimte als \((A,\rho)\), eventueel met een omschrijving van \(\rho\).</li>
<li>Als \(\rho(x,y)\lt\rho(x,z)\), dan ligt \(x\) <b>dichter</b> bij \(y\) dan bij \(z\).</li>
<li>Zij \(D\) een deelverzameling van \((A,\rho)\). De afstand van een punt \(x\in A\) tot \(D\) is
$$\rho(x,D)=\inf\{\rho(x,y):y\in D\}. \tag{3.4}$$</li></ul></div>`);
    add(root, B('definitie', ' 3.1.2: beste benadering', tex`<p>Zij \(D\) een deelverzameling van een metrische ruimte \((A,\rho)\). Een element \(d\in D\) is een <b>beste benadering</b> van \(x\in A\) als geen enkel ander element van \(D\) dichter bij \(x\) ligt dan \(d\).</p>`));
    add(root, tex`<div class="prose"><p>Voor een beste benadering \(d\) wordt het infimum in (3.4) dus bereikt.</p>
$$\rho(x,D)=\min\{\rho(x,y):y\in D\}=\rho(x,d). \tag{3.5}$$
<p>Zo'n beste benadering bestaat niet altijd. Neem \(D=(0,1)\) in \(\mathbb R\) en \(x=2\). Dan is \(\rho(x,D)=1\). Maar geen enkel punt \(y\in(0,1)\) heeft \(\rho(y,2)=1\), want het open interval bevat zijn rand 1 niet. Het punt 2 heeft dus geen beste benadering in \((0,1)\). Met het gesloten interval \([0,1]\) is \(d=1\) wel een beste benadering.</p>
<p>Een beste benadering is ook niet altijd uniek. Alle punten van de eenheidscirkel liggen even ver van de oorsprong. Ze zijn dus allemaal een beste benadering van \((0,0)\) in de cirkel. Wanneer een beste benadering bestaat en uniek is, is de rode draad van dit hoofdstuk.</p>

<h2>Voorbeelden van afstanden</h2>
<p>De functies (3.1) en (3.2) voldoen aan de definitie. We noemen (3.1) de <b>klassieke afstand</b> in \(\mathbb R\). Ook voor complexe getallen is (3.1), de modulus van het verschil, een klassieke afstand.</p>
<h3>Enkele niet-klassieke afstanden</h3>
<ul><li>In de complexe functieleer gebruikt men soms de <b>chordale afstand</b>. Dat is de lengte van de koorde tussen twee complexe getallen op de bol van Riemann.${AF.chordaal()}</li>
<li>Elke niet-lege verzameling kan je metriseren met de <b>triviale afstand</b>
$$\rho(x,y)=1\quad\text{als }x\ne y. \tag{3.6}$$
Praktische toepassingen heeft ze niet. Ze is wel nuttig als voorbeeld of tegenvoorbeeld.${AF.triviaal()}</li>
<li>Zij \(S\) een verzameling van eindige verzamelingen \(A,B,\dots\) Dan is
$$\rho(A,B)=\#\bigl((A\cup B)\setminus(A\cap B)\bigr) \tag{3.7}$$
een afstand, de <b>Silverman-afstand</b>. Ze telt de elementen die in juist één van beide verzamelingen zitten.${AF.silverman()}</li>
<li>In de codetheorie telt de <b>Hamming-afstand</b> tussen twee \(n\)-koppels het aantal plaatsen waar ze verschillen. Bijvoorbeeld
$$\rho\bigl((1,0,0,1,1,0,1),(0,1,0,1,0,1,1)\bigr)=4.$$
${AF.hamming()}</li>
<li>Voor complexe \(n\times n\)-matrices bestaat de <b>Frobenius-afstand</b>
$$\rho(A,B)=\Bigl(\sum_{i=1}^n\sum_{j=1}^n|A_{ij}-B_{ij}|^2\Bigr)^{1/2}.$$${AF.frobenius()}</li></ul>

<h3>Afstanden tussen continue functies</h3>
<p>Als we \(1\le p\lt\infty\) schrijven, is \(p\) een reëel getal.</p>
<ul><li><b>De kwadratische afstand.</b> Zij \(w(x)\) een positieve gewichtsfunctie die begrensd is op \([a,b]\). Dan is</p>
$$\rho(f,g)=\Bigl(\int_a^bw(x)\,|f(x)-g(x)|^2\,\mathrm dx\Bigr)^{1/2} \tag{3.8}$$
<p>een afstand in \(C[a,b]\), de verzameling van alle continue reële functies op \([a,b]\). De metrische ruimte die zo ontstaat, noteert men vaak als \(C([a,b],w(x))\).</p>
${AF.kwadratisch()}</li>
<li><b>De \(L^p\)-afstand.</b> De kwadratische afstand is het geval \(p=2\) van</p>
$$\rho(f,g)=\Bigl(\int_a^bw(x)\,|f(x)-g(x)|^p\,\mathrm dx\Bigr)^{1/p},\quad1\le p\lt\infty. \tag{3.9}$$
${AF.lp()}</li>
<li><b>De Chebyshev-afstand.</b> Ze heet ook gelijkmatige afstand of maximumafstand. In \(B[a,b]\), de begrensde reële functies op \([a,b]\), is ze</p>
$$\rho(f,g)=\sup_{x\in[a,b]}|f(x)-g(x)|. \tag{3.10}$$
<p>In \(C[a,b]\) wordt het supremum een maximum.</p>
$$\rho(f,g)=\max_{x\in[a,b]}|f(x)-g(x)|. \tag{3.11}$$
${AF.chebyshev()}</li></ul>
<p>Een voorbeeld met \(f(x)=x\) en \(g(x)=x^2\) op \([0,1]\), met \(w\equiv1\). De kwadratische afstand is</p>
$$\int_0^1(x-x^2)^2\,\mathrm dx=\tfrac13-\tfrac12+\tfrac15=\tfrac1{30},$$
<p>dus \(\rho(f,g)=1/\sqrt{30}\approx0.183\). De maximumafstand is het maximum van \(x-x^2\), en dat is \(\tfrac14\) in \(x=\tfrac12\). Twee afstanden geven dus twee verschillende getallen voor hetzelfde paar functies.</p>
${AF.voorbeeld()}

<h3>Functies die niet continu zijn</h3>
<ul><li><b>Het probleem.</b> Neem nu alle reële functies \(f\) waarvoor de integraal</p>
$$\int_a^b|f(x)|^p\,\mathrm dx,\quad1\le p\lt\infty, \tag{3.12}$$
<p>bestaat, dat wil zeggen een eindige waarde heeft. In die verzameling is</p>
$$\rho(f,g)=\Bigl(\int_a^b|f(x)-g(x)|^p\,\mathrm dx\Bigr)^{1/p} \tag{3.13}$$
<p><b>geen</b> afstand. Verschillen \(f\) en \(g\) in één punt, dan is \(\rho(f,g)=0\), terwijl toch \(f\ne g\). De tweede eis faalt dus.</p>
${AF.eenPunt()}</li>
<li><b>Functieklassen.</b> De oplossing is het begrip functie aan te passen. Je maakt geen onderscheid meer tussen functies die maar in een "klein" aantal punten verschillen. Ze worden vertegenwoordigers van dezelfde functieklasse. Wiskundig identificeer je functies die enkel verschillen op een verzameling met <b>maat nul</b>. Ruwweg is dat een verzameling punten met totale "lengte" nul.</p></li>
<li><b>Maat nul.</b> De precieze definitie staat in een voetnoot van de cursus. Zij \(I_k=(a_k,b_k)\), \(k=1,2,\dots\), een rij open intervallen in \(\mathbb R\). De totale lengte van de rij is \(\sum_{k=1}^\infty(b_k-a_k)\). Een verzameling \(E\subset\mathbb R\) heeft maat nul als je voor elke \(\varepsilon\gt0\) een rij intervallen met totale lengte kleiner dan \(\varepsilon\) kan vinden die \(E\) bedekt, dus \(E\subset\bigcup_kI_k\). Een eindig aantal punten heeft zeker maat nul. Bedek elk van de \(N\) punten met een interval van lengte \(\varepsilon/(2N)\).</p>
${AF.maatNul()}</li>
<li><b>De ruimte \(L^p\).</b> Gelijkheid van twee functies betekent nu</p>
$$f=g\ \text{als en slechts als}\ f(x)=g(x)\ \text{b.o.} \tag{3.14}$$
<p>Hier staat b.o. voor "bijna overal", in het Engels a.e. (almost everywhere). Om zulke functies te integreren volstaat de Riemann-integraal niet. Je hebt een algemenere integraal nodig, de Lebesgue-integraal. Voor deze cursus volstaat het te weten dat je het integraalbegrip kan uitbreiden. Dan kan je ook functies met oneindig veel discontinuïteiten integreren. De verzameling functieklassen die zo ontstaat, noteert men \(L^p[a,b]\). Het is de verzameling van alle "functies" waarvan de \(p\)-de macht Lebesgue-integreerbaar is. Met (3.13) is het een metrische ruimte. Ook hier kan je een gewichtsfunctie \(w(x)\) invoeren.</p></li></ul>
<p>Dat (3.8), (3.9) en (3.13) echt aan de definitie van afstand voldoen, is in dit stadium niet eenvoudig te bewijzen. De driehoeksongelijkheid vraagt werk. De cursus komt erop terug bij normen (ongelijkheid van Minkowski) en bij scalaire producten (Cauchy-Schwarz).</p>

<h3>Afstanden tussen discrete functies</h3>
<ul><li><b>De discrete afstand.</b> Neem alle reële functies die enkel gedefinieerd zijn in een eindig stel punten \(x_1,x_2,\dots,x_n\). Zo'n functie \(f\) ligt volledig vast door haar waarden \(f_1,f_2,\dots,f_n\). In die verzameling van discrete functies is</p>
$$\rho(f,g)=\Bigl(\sum_{i=1}^n|f_i-g_i|^p\Bigr)^{1/p},\quad1\le p\lt\infty, \tag{3.15}$$
<p>een afstand. Ook hier zijn \(p=1\), \(p=2\) en de limiet \(p\to\infty\) het belangrijkst. Die limiet geeft de <b>discrete Chebyshev-afstand</b></p>
$$\rho(f,g)=\max_i|f_i-g_i|. \tag{3.16}$$
${AF.discreet()}</li>
<li><b>Opgelet.</b> De afstanden (3.15) en (3.16) kijken alleen naar de roosterpunten. Wat een functie tussen die punten doet, zien ze niet. Op de continue functies over \([x_1,x_n]\) zijn het daarom <b>geen</b> afstanden: twee verschillende functies die in alle roosterpunten samenvallen, krijgen afstand nul, en dat schendt de tweede eis.</p>
<p>Neem bijvoorbeeld \(f(x)=\sin(2\pi x)\) en \(g=0\) op het rooster \(\{0,\tfrac12,1\}\). In de drie roosterpunten zijn beide functies nul, dus de discrete kwadratische afstand is 0, hoewel \(f\ne g\). De continue kwadratische afstand op \([0,1]\) ziet het verschil wel:</p>
$$\Bigl(\int_0^1\sin^2(2\pi x)\,\mathrm dx\Bigr)^{1/2}=\frac1{\sqrt2}.$$
${AF.rooster()}</li>
<li><b>Rijen.</b> Een oneindige rij \(x=(x_1,x_2,x_3,\dots)\) is als een vector met oneindig veel componenten. De afstand tussen twee rijen \(f\) en \(g\) bereken je zoals in (3.15), maar nu loopt de som eindeloos door:</p>
$$\rho(f,g)=\Bigl(\sum_{i=1}^\infty|f_i-g_i|^p\Bigr)^{1/p},\quad1\le p\lt\infty. \tag{3.17}$$
<p>Zo'n oneindige som kan ook oneindig groot worden, en een afstand moet eindig zijn. Daarom laat je alleen de rijen toe die <b>\(p\)-sommeerbaar</b> zijn:</p>
$$\sum_{i=1}^\infty|x_i|^p\lt\infty.$$
<p>Die verzameling rijen heet \(l^p\). In de limiet \(p\to\infty\) tel je niets meer op, je kijkt enkel naar het grootste verschil:</p>
$$\rho(f,g)=\sup_i|f_i-g_i|. \tag{3.18}$$
<p>De bijhorende ruimte \(l^\infty\) bevat alle begrensde rijen.</p>
<p>Een voorbeeld: neem \(f=(1,\tfrac12,\tfrac13,\tfrac14,\dots)\) en \(g=(0,0,0,\dots)\). De verschillen zijn de staafjes hieronder.</p>
${AF.rijen()}
<p>Met \(p=2\) is \(\rho(f,g)=\sqrt{1+\tfrac14+\tfrac19+\dots}=\pi/\sqrt6\approx1.28\). Met (3.18) is \(\rho(f,g)=1\), het langste staafje. Met \(p=1\) wordt de som \(1+\tfrac12+\tfrac13+\dots\) oneindig groot, dus deze rij zit niet in \(l^1\).</p></li></ul>
<p><b>Welke afstand je kiest, bepaalt welke benadering de beste is.</b> Zoek bijvoorbeeld de constante \(c\) die het dichtst bij \(f(x)=x\) op \([0,1]\) ligt. In de maximumafstand telt alleen de grootste fout, en die zit aan een van de uiteinden: in \(x=0\) is de fout \(c\), in \(x=1\) is ze \(1-c\) (voor \(0\le c\le1\)). Maak je \(c\) groter, dan wordt de ene fout kleiner maar de andere groter. Het best is dus dat ze gelijk zijn: \(c=1-c\), of \(c=\tfrac12\).</p>
${AF.constante()}
<p>Voor \(f(x)=x^2\) geeft de maximumafstand ook \(c=\tfrac12\), maar de kwadratische afstand geeft \(c=\tfrac13\). Dat kan je zelf zien in de demo.</p></div>`);
    AF.draaiBol(root.querySelector('[data-bol]'));

    add(root, tex`<div class="prose"><h2>Demo, welke constante ligt het dichtst bij \(f\)?</h2>
<p>Schuif \(c\) en kies een functie \(f\). De gearceerde strook is de fout \(|f-c|\), de rode streep de grootste fout. Voor welke \(c\) is de afstand het kleinst? Is dat voor \(L^1\), \(L^2\) en de maximumafstand dezelfde \(c\)? Het kaartje van een afstand wordt groen zodra ze minimaal is, en de knop eronder springt naar die \(c\).</p></div>`);
    {
      const { box, c, out } = DEMO.fig(root);
      const fs = { x2: [x => x * x, 'x²'], x: [x => x, 'x'], sq: [x => Math.sqrt(x), '√x'], stap: [x => (x < 0.7 ? 0 : 1), 'stap'] };
      const norms = [[1, 'var(--warm)', 'L¹'], [2, 'var(--accent)', 'L²'], [Infinity, 'var(--hot)', 'maximum']];
      const cs = linspace(-0.1, 1.1, 97), xs = linspace(0, 1, 201), arcering = linspace(0.005, 0.995, 67);
      let fk = 'x2', cc = 0.6, cache = {}, sl;
      const info = k => {
        if (cache[k]) return cache[k];
        const f = fs[k][0], curves = norms.map(([p]) => cs.map(t => [t, distP(f, () => t, 0, 1, p)]));
        const refine = (p, lo, hi) => { for (let i = 0; i < 40; i++) { const m1 = lo + (hi - lo) * 0.382, m2 = lo + (hi - lo) * 0.618; if (distP(f, () => m1, 0, 1, p) < distP(f, () => m2, 0, 1, p)) hi = m2; else lo = m1; } return (lo + hi) / 2; };
        const best = norms.map(([p], i) => { const b0 = curves[i].reduce((a, b) => (b[1] < a[1] ? b : a)); return Math.max(0, refine(p, b0[0] - 0.02, b0[0] + 0.02)); });
        const min = norms.map(([p], i) => distP(f, () => best[i], 0, 1, p));
        return (cache[k] = { f, curves, best, min });
      };
      /* een kaartje per afstand: waarde, minimum, balk en een knop naar de beste c */
      box.insertAdjacentHTML('beforeend', '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">' + norms.map(([, col, lab]) =>
        `<div data-kaart style="flex:1 1 170px;min-width:0;border:2px solid var(--line);border-top:5px solid ${col};border-radius:var(--radius);padding:8px 10px;font-size:14px"><b style="color:${col}">${lab}</b><div data-waarde style="font-size:20px;font-weight:700;font-variant-numeric:tabular-nums"></div><div style="height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin:4px 0"><div data-balk style="height:100%;background:${col}"></div></div><div data-min style="color:var(--muted);margin-bottom:6px"></div><button type="button" class="pbtn" style="padding:3px 9px"></button></div>`).join('') + '</div>');
      const kaarten = [...box.lastElementChild.children];
      const draw = () => {
        const { f, curves, best, min } = info(fk), ds = norms.map(([p]) => distP(f, () => cc, 0, 1, p)), op = best.map(b => Math.abs(cc - b) < 0.0051);
        const xm = xs.reduce((a, b) => (Math.abs(f(b) - cc) > Math.abs(f(a) - cc) ? b : a));
        out.innerHTML = `<div class="split"><div>${ui.plot({ x: [0, 1], y: [-0.1, 1.1], xlabel: 'x', ylabel: 'f(x)', height: 240, aria: 'f, de constante c en de fout ertussen',
          series: [...arcering.map(x => ({ pts: [[x, cc], [x, f(x)]], color: 'color-mix(in srgb, var(--accent) 30%, transparent)', width: 2.5 })),
            { pts: xs.map(x => [x, f(x)]), color: 'var(--ink)', width: 2.4, label: 'f(x) = ' + fs[fk][1] }, { pts: [[0, cc], [1, cc]], color: 'var(--accent)', width: 2.4, label: `c = ${nl(cc, 2)}` },
            { pts: [[xm, cc], [xm, f(xm)]], color: 'var(--hot)', width: 4, label: 'grootste fout' }] })}</div><div>${ui.plot({ x: [-0.1, 1.1], y: [0, 1.2], xlabel: 'c', ylabel: 'ρ(f, c)', height: 240, aria: 'drie afstanden als functie van c',
          series: [{ pts: [[cc, 0], [cc, 1.2]], color: 'var(--muted)', width: 1.4, dash: '5 4' }, ...norms.map(([, col, lab], i) => ({ pts: curves[i], color: col, width: 2.2, label: lab })),
            ...norms.map(([, col], i) => ({ pts: [[best[i], min[i]]], noLine: true, marker: true, open: true, r: 5, color: col })),
            ...norms.map(([, col], i) => ({ pts: [[cc, ds[i]]], noLine: true, marker: true, r: 5, color: col }))] })}</div></div>`;
        kaarten.forEach((k, i) => {
          k.style.borderColor = op[i] ? 'var(--ok)' : 'var(--line)';
          k.style.borderTopColor = norms[i][1];
          k.querySelector('[data-waarde]').textContent = 'ρ = ' + nl(ds[i], 3);
          k.querySelector('[data-balk]').style.width = Math.min(100, (100 * ds[i]) / 1.1) + '%';
          k.querySelector('[data-min]').textContent = op[i] ? '✓ minimum bereikt' : `minimum ${nl(min[i], 3)}`;
          k.querySelector('button').textContent = 'beste c = ' + nl(best[i], 2);
        });
      };
      sl = ui.slider(c, { label: 'c', min: 0, max: 1, step: 0.01, value: 0.6, fmt: v => v.toFixed(2) }, v => { cc = v; draw(); });
      ui.select(c, 'f', Object.entries(fs).map(([v, [, t]]) => ({ v, t })), v => { fk = v; draw(); }, 'x2');
      kaarten.forEach((k, i) => k.querySelector('button').addEventListener('click', () => DEMO.setSlider(sl, Math.round(info(fk).best[i] * 100) / 100)));
      draw();
    }
    ui.quiz(root, { q: 'Welke van deze functies is een afstand op ℝ?',
      opts: ['ρ(x, y) = (x − y)²', 'ρ(x, y) = |x − y| / (1 + |x − y|)', 'ρ(x, y) = x − y'], correct: 1,
      why: 'De eerste schendt de driehoeksongelijkheid, de derde is niet positief en niet symmetrisch. De tweede voldoet aan alle vier de eisen (t/(1+t) is stijgend en subadditief), maar komt, zoals je in de volgende les ziet, niet van een norm.' });
  },
});
