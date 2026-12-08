/* =====================================================================
   Hoofdstuk 6 · oefenles: begripsvragen over het hele hoofdstuk
   ===================================================================== */

lessons.push({
  id: 'h6-begrip',
  title: 'Begrip toetsen',
  lead: BEGRIP_LEAD,
  build(root) {
    ui.practice(root, BEGRIP_INTRO, [
      { h: 'Veeltermen door meetpunten' },
      { q: String.raw`Het discreet scalair product \((f,g)=\sum_iw_if(x_i)g(x_i)\) gebruikt de punten \(x_i=-1,0,1\). Waarom zijn \(x\) en \(x^3\) in die ruimte dezelfde vector?`,
        opts: [String.raw`Omdat ze allebei oneven zijn`, String.raw`Omdat hun waarden in \(-1\), \(0\) en \(1\) gelijk zijn`, String.raw`Omdat hun scalair product nul is`, String.raw`Ze zijn niet dezelfde vector`],
        correct: 1,
        why: String.raw`Het scalair product kijkt enkel naar de waarden in de meetpunten. In \(-1\), \(0\) en \(1\) geven \(x\) en \(x^3\) dezelfde waarden \(-1\), \(0\) en \(1\). Hun verschil heeft dus norm nul. Daarom kan je met \(N\) verschillende punten hoogstens graad \(N-1\) gebruiken. Daarboven is de beste benadering niet meer uniek.` },
      { q: String.raw`Je hebt 6 metingen, maar twee ervan zijn in dezelfde \(x\) gedaan. Tot welke graad is de kleinste-kwadratenveelterm uniek bepaald?`,
        opts: [String.raw`Graad 3`, String.raw`Graad 4`, String.raw`Graad 5`, String.raw`Graad 6`],
        correct: 1,
        why: String.raw`Er zijn maar 5 verschillende abscissen. Een veelterm van graad 5 kan nul zijn in alle 5 punten zonder de nulveelterm te zijn. Dan wordt de grammatrix singulier. Tot graad 4 zijn de basisfuncties in de punten lineair onafhankelijk. Bij graad 4 interpoleert de veelterm het gemiddelde van de dubbele meting en de andere vier waarden.` },
      { h: 'De methode van Forsythe' },
      { q: String.raw`Waarom bewaart de methode van Forsythe de orthogonale veeltermen als hun waarden in de meetpunten, en niet als coëfficiënten bij \(1,x,x^2,\dots\)?`,
        a: String.raw`Alles wat je nodig hebt, zijn scalaire producten in de meetpunten en de waarden van de benadering daar. De recursie voor \(\varphi_{k+1}\) vraagt \(x_i\varphi_k(x_i)\), \(\varphi_k(x_i)\) en \(\varphi_{k-1}(x_i)\). Dat zijn vectoren van lengte \(N\). Omrekenen naar machten van \(x\) is overbodig, en het zou je terugbrengen naar de slecht geconditioneerde monomiale basis. Wil je de benadering ergens anders evalueren, dan gebruik je de recursiecoëfficiënten, met het rekenschema van Smith.` },
      { q: String.raw`Je gebruikt Forsythe met \(N\) verschillende meetpunten. Waarom loopt de recursie vast bij \(\varphi_N\)?`,
        opts: [String.raw`De gewichten worden negatief`, String.raw`Het residu wordt dan groter`, String.raw`\(\varphi_N\) is een veelterm van graad \(N\) die nul is in alle \(N\) punten, dus \((\varphi_N,\varphi_N)=0\) en je deelt door nul`, String.raw`De recursie heeft dan vier termen nodig`],
        correct: 2,
        why: String.raw`Een monische veelterm van graad \(N\) die orthogonaal is op alle lagere graden in \(N\) punten, is \((x-x_1)\cdots(x-x_N)\). Die is nul in elk meetpunt. In de discrete ruimte is hij dus de nulvector. Met \(\varphi_{N-1}\) heb je al de interpolerende veelterm, met residu nul.` },
      { q: String.raw`Een meting heeft spreiding \(s_i^2=0.25\), de andere hebben \(s_i^2=1\). Welk gewicht geef je het nauwkeurige punt tegenover de andere?`,
        opts: [String.raw`Vier keer kleiner`, String.raw`Even groot`, String.raw`Twee keer groter`, String.raw`Vier keer groter`],
        correct: 3,
        why: String.raw`Op statistische gronden neem je \(w_i=1/s_i^2\). Een kleine spreiding geeft een groot gewicht, hier \(1/0.25=4\) tegenover \(1\). De benadering sluit dan dichter aan bij het nauwkeurige punt.` },
      { h: 'Splines en oppervlakken' },
      { q: String.raw`Je fit een kubische spline door meetdata en plaatst veel knooppunten in een stuk waar geen meetpunten liggen. Wat loopt er mis?`,
        a: String.raw`Een B-spline waarvan de drager geen enkel meetpunt bevat, is nul in alle \(x_r\). Haar coëfficiënt komt dan in geen enkele vergelijking voor en is niet bepaald. De normaalmatrix \(G\) is singulier. De voorwaarde van Schoenberg en Whitney eist dat je aan elke B-spline een eigen meetpunt in haar drager kan toewijzen, in stijgende volgorde. Plaats knooppunten dus waar de functie snel verandert, maar enkel waar er genoeg data is.` },
      { q: String.raw`Waarom wordt een benadering op een rechthoekig rooster met een separabel gewicht een herhaalde eendimensionale benadering?`,
        a: String.raw`Met \(w_{i,j}=w_i^{(1)}w_j^{(2)}\) en basisfuncties \(p_k(x)q_l(y)\) valt elk scalair product uiteen in een product van een som over \(i\) en een som over \(j\). Kies je \(p_k\) orthogonaal in de \(x_i\) en \(q_l\) orthogonaal in de \(y_j\), dan is de grammatrix diagonaal. De coëfficiënten bereken je dan in twee stappen. Eerst fit je langs elke rij, daarna fit je de gevonden coëfficiënten langs de kolommen. Zo los je nooit een groot tweedimensionaal stelsel op.` },
    ]);
  },
});
