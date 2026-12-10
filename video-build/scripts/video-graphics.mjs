/* Zusätzliche Video-Grafiken im 16:9-Format (980 × 430). */

import { figure } from "./figures.mjs";

const C = {
  surface: "#fffdf8", ink: "#1a1c22", ink2: "#41464f", muted: "#6b6f6b",
  line: "#d8d0bf", green: "#237a44", greenSoft: "#e7f4ea",
  violet: "#6a3cc4", violetSoft: "#efe9fb", amber: "#8a5c0d", amberSoft: "#fbf1dd",
  red: "#a93226", redSoft: "#fbe9e7", blue: "#1f6390", blueSoft: "#e6f1f8"
};

function wrap(inner, label) {
  return '<svg viewBox="0 0 980 430" role="img" aria-label="' + label + '"><rect width="980" height="430" fill="' + C.surface + '"/>' + inner + "</svg>";
}
function t(x, y, s, size, fill, anchor, weight) {
  return '<text x="' + x + '" y="' + y + '" font-family="Inter, sans-serif" font-size="' + (size || 14) + '" fill="' + (fill || C.ink) + '"' +
    (anchor ? ' text-anchor="' + anchor + '"' : "") + (weight ? ' font-weight="' + weight + '"' : "") + ">" + s + "</text>";
}

const EXTRAS = {
  "plant-cell": () => wrap(
    '<rect x="30" y="30" width="430" height="350" rx="22" fill="' + C.greenSoft + '" opacity=".45"/>' +
    '<rect x="520" y="30" width="430" height="350" rx="22" fill="' + C.blueSoft + '" opacity=".45"/>' +
    // Tierzelle
    '<ellipse cx="245" cy="205" rx="165" ry="120" fill="#fff" stroke="' + C.green + '" stroke-width="4"/>' +
    '<circle cx="225" cy="195" r="42" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="3"/>' +
    '<circle cx="225" cy="195" r="11" fill="' + C.violet + '" opacity=".7"/>' +
    '<ellipse cx="145" cy="135" rx="28" ry="14" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="2.4"/>' +
    '<ellipse cx="330" cy="270" rx="30" ry="15" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="2.4"/>' +
    '<path d="M290 160c20 0 20 28 40 28s20-28 40-28" stroke="' + C.blue + '" stroke-width="3" fill="none"/>' +
    t(245, 362, "Tierzelle", 18, C.ink, "middle", 700) +
    t(245, 384, "keine Zellwand · keine Chloroplasten", 12, C.muted, "middle") +
    // Pflanzenzelle
    '<rect x="590" y="72" width="300" height="252" rx="8" fill="#fff" stroke="' + C.ink + '" stroke-width="10"/>' +
    '<rect x="606" y="88" width="268" height="220" rx="4" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="3"/>' +
    '<circle cx="700" cy="165" r="36" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="3"/>' +
    '<ellipse cx="780" cy="150" rx="52" ry="28" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3" opacity=".9"/>' +
    '<ellipse cx="660" cy="250" rx="24" ry="13" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2.4"/>' +
    '<ellipse cx="710" cy="265" rx="24" ry="13" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2.4"/>' +
    '<ellipse cx="820" cy="250" rx="24" ry="13" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2.4"/>' +
    t(740, 362, "Pflanzenzelle", 18, C.ink, "middle", 700) +
    t(740, 384, "Zellwand · Chloroplasten · große Vakuole", 12, C.muted, "middle") +
    t(70, 60, "Zusätzliche Strukturen der Pflanze", 12, C.muted) +
    t(560, 60, "Stabilität und Fotosynthese", 12, C.muted),
    "Tier- und Pflanzenzelle im Vergleich"
  ),

  "gene-chromosome": () => wrap(
    '<rect x="40" y="120" width="170" height="190" rx="18" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="2.5"/>' +
    '<path d="M125 150c-28 22 28 40 0 62s28 40 0 62" stroke="' + C.violet + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M125 150c28 22-28 40 0 62s-28 40 0 62" stroke="' + C.violet + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    t(125, 105, "Chromosom", 16, C.violet, "middle", 700) +
    '<path d="M215 215h55" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m262 208 10 7-10 7" fill="' + C.muted + '"/>' +
    // DNA-Abschnitt
    '<g stroke="' + C.green + '" stroke-width="5"><path d="M310 150c-28 18 28 32 0 50s28 32 0 50"/><path d="M450 150c28 18-28 32 0 50s-28 32 0 50"/></g>' +
    '<g stroke="' + C.amber + '" stroke-width="3">' +
      '<line x1="316" y1="166" x2="444" y2="166"/><line x1="306" y1="188" x2="454" y2="188"/>' +
      '<line x1="316" y1="210" x2="444" y2="210"/><line x1="306" y1="232" x2="454" y2="232"/>' +
      '<line x1="316" y1="254" x2="444" y2="254"/>' +
    "</g>" +
    '<rect x="298" y="198" width="164" height="42" rx="10" fill="none" stroke="' + C.violet + '" stroke-width="4" stroke-dasharray="7 5"/>' +
    t(380, 130, "DNA mit Genen", 16, C.green, "middle", 700) +
    t(380, 292, "Gen = Abschnitt mit Bauanleitung", 13, C.ink, "middle", 600) +
    '<path d="M465 215h55" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m512 208 10 7-10 7" fill="' + C.muted + '"/>' +
    // Protein
    '<g><circle cx="600" cy="190" r="16" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="2.4"/><circle cx="636" cy="170" r="16" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="2.4"/><circle cx="672" cy="192" r="16" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="2.4"/><circle cx="708" cy="170" r="16" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="2.4"/></g>' +
    '<path d="M586 220q60 52 130 20" stroke="' + C.amber + '" stroke-width="4" fill="none"/>' +
    t(660, 130, "Protein", 16, C.amber, "middle", 700) +
    t(660, 300, "Aminosäurekette", 13, C.muted, "middle") +
    t(490, 400, "Vom Chromosom über das Gen zum fertigen Protein", 13, C.muted, "middle"),
    "Vom Chromosom über das Gen zum Protein"
  ),

  "crispr": () => wrap(
    '<g stroke="' + C.green + '" stroke-width="7" stroke-linecap="round"><path d="M80 190c40-50-40-70 0-120M240 190c40-50-40-70 0-120M400 190c40-50-40-70 0-120M560 190c40-50-40-70 0-120M720 190c40-50-40-70 0-120M880 190c40-50-40-70 0-120"/></g>' +
    '<g stroke="' + C.amber + '" stroke-width="4"><line x1="88" y1="92" x2="232" y2="92"/><line x1="88" y1="124" x2="232" y2="124"/><line x1="248" y1="92" x2="392" y2="92"/><line x1="248" y1="124" x2="392" y2="124"/><line x1="408" y1="92" x2="552" y2="92"/><line x1="408" y1="124" x2="552" y2="124"/><line x1="568" y1="92" x2="712" y2="92"/><line x1="568" y1="124" x2="712" y2="124"/><line x1="728" y1="92" x2="872" y2="92"/><line x1="728" y1="124" x2="872" y2="124"/></g>' +
    '<path d="M500 250h120" stroke="' + C.ink + '" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M520 250l-14-22M520 250l-14 22M600 250l14-22M600 250l14 22" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="470" y="210" width="55" height="34" rx="16" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="3"/>' +
    '<rect x="585" y="210" width="55" height="34" rx="16" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="3"/>' +
    '<path d="M500 244l60 0" stroke="' + C.red + '" stroke-width="5" stroke-dasharray="8 6"/>' +
    t(560, 300, "Cas9 schneidet beide Stränge", 14, C.red, "middle", 700) +
    t(560, 330, "Guide-RNA führt das Enzym zur Zielsequenz", 12, C.muted, "middle") +
    '<rect x="80" y="330" width="300" height="60" rx="14" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="2"/>' +
    t(230, 366, "Ziel: eine bestimmte Basenfolge", 13, C.violet, "middle", 600) +
    t(490, 60, "CRISPR-Cas9: gezieltes Schneiden", 16, C.ink, "middle", 700),
    "CRISPR-Cas9 schneidet DNA an einer Zielsequenz"
  ),

  "tree-of-life": () => wrap(
    '<path d="M490 390V270" stroke="' + C.ink + '" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M490 290C420 250 360 230 250 200M490 290c80-20 140-40 240-70M490 270c-10-70-10-120-20-170M490 270c40-60 70-90 100-130M490 300c-70-20-120-20-190-10" stroke="' + C.ink + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<circle cx="250" cy="200" r="20" fill="' + C.green + '"/><circle cx="730" cy="220" r="20" fill="' + C.amber + '"/>' +
    '<circle cx="470" cy="100" r="20" fill="' + C.violet + '"/><circle cx="590" cy="140" r="20" fill="' + C.blue + '"/>' +
    '<circle cx="300" cy="290" r="20" fill="' + C.red + '"/>' +
    '<circle cx="545" cy="300" r="26" fill="#fff" stroke="' + C.ink + '" stroke-width="4"/>' +
    '<circle cx="545" cy="300" r="12" fill="' + C.ink + '"/>' +
    t(250, 170, "Pflanzen", 14, C.green, "middle", 700) +
    t(730, 190, "Pilze", 14, C.amber, "middle", 700) +
    t(470, 70, "Bakterien", 14, C.violet, "middle", 700) +
    t(590, 110, "Archaeen", 14, C.blue, "middle", 700) +
    t(300, 260, "Tiere", 14, C.red, "middle", 700) +
    t(545, 345, "Mensch", 14, C.ink, "middle", 700) +
    t(490, 410, "gemeinsame Wurzeln", 13, C.muted, "middle") +
    t(810, 90, "Verzweigung statt Leiter", 14, C.muted, "middle"),
    "Stammbaum des Lebens mit gemeinsamen Wurzeln"
  ),

  "finches": () => wrap(
    '<g>' +
      '<ellipse cx="190" cy="190" rx="62" ry="52" fill="' + C.amberSoft + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<path d="M245 190l80-20-22 34 22 34-80-20z" fill="' + C.amber + '" stroke="' + C.ink + '" stroke-width="2.4"/>' +
      t(190, 285, "harte Samen", 14, C.ink, "middle", 700) + t(190, 307, "kurzer, kräftiger Schnabel", 11, C.muted, "middle") +
    "</g>" +
    '<g>' +
      '<ellipse cx="430" cy="190" rx="62" ry="52" fill="' + C.greenSoft + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<path d="M485 190l92-12-28 26 28 26-92-12z" fill="' + C.green + '" stroke="' + C.ink + '" stroke-width="2.4"/>' +
      t(430, 285, "Insekten", 14, C.ink, "middle", 700) + t(430, 307, "mittlerer, spitzer Schnabel", 11, C.muted, "middle") +
    "</g>" +
    '<g>' +
      '<ellipse cx="670" cy="190" rx="62" ry="52" fill="' + C.blueSoft + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<path d="M725 190l108-6-36 22 36 22-108-6z" fill="' + C.blue + '" stroke="' + C.ink + '" stroke-width="2.4"/>' +
      t(670, 285, "Nektar", 14, C.ink, "middle", 700) + t(670, 307, "langer, dünner Schnabel", 11, C.muted, "middle") +
    "</g>" +
    t(490, 60, "Darwins Finken: Der Schnabel folgt der Nahrung", 18, C.ink, "middle", 700) +
    t(490, 380, "Unterschiedliche Inseln, unterschiedliche Anpassungen", 13, C.muted, "middle"),
    "Vier Finken mit unterschiedlichen Schnäbeln"
  ),

  "fossils": () => wrap(
    '<rect x="70" y="330" width="840" height="60" fill="#8b7355"/>' +
    '<rect x="70" y="250" width="840" height="80" fill="#b39a72"/>' +
    '<rect x="70" y="170" width="840" height="80" fill="#d4bd93"/>' +
    '<rect x="70" y="90" width="840" height="80" fill="#e9dcc0"/>' +
    '<g stroke="#fffdf8" stroke-width="2" opacity=".5"><path d="M70 250h840M70 170h840M70 90h840"/></g>' +
    '<path d="M300 370q20-30 60-30t60 30" stroke="#4a4035" stroke-width="5" fill="none"/>' +
    '<circle cx="330" cy="350" r="10" fill="none" stroke="#4a4035" stroke-width="4"/>' +
    '<path d="M540 300q30-18 60 0t-30 24-30-24z" fill="none" stroke="#4a4035" stroke-width="4"/>' +
    '<path d="M760 230l30-30M790 230l-30-30M770 200v60" stroke="#4a4035" stroke-width="5"/>' +
    '<path d="M200 150q40-26 80 0" stroke="#4a4035" stroke-width="5" fill="none"/>' +
    t(885, 380, "vor 500 Mio.", 12, "#fff", "end") +
    t(885, 300, "vor 250 Mio.", 12, C.ink2, "end") +
    t(885, 220, "vor 65 Mio.", 12, C.ink2, "end") +
    t(885, 140, "heute", 12, C.ink2, "end") +
    '<path d="M915 350V110" stroke="' + C.ink + '" stroke-width="3"/><path d="m909 118 6-12 6 12" fill="' + C.ink + '"/>' +
    t(80, 50, "Fossilien in Gesteinsschichten", 18, C.ink, "start", 700) +
    t(80, 410, "Tiefe Schichten sind älter – die Abfolge erzählt die Geschichte des Lebens.", 13, C.muted),
    "Fossilien in vier Gesteinsschichten"
  ),

  "barriers": () => wrap(
    '<rect x="40" y="80" width="280" height="270" rx="20" fill="' + C.redSoft + '" opacity=".5"/>' +
    '<rect x="70" y="110" width="220" height="50" rx="8" fill="#efc9b8" stroke="' + C.ink + '" stroke-width="2"/>' +
    '<rect x="70" y="160" width="220" height="60" rx="8" fill="#f3dccf" stroke="' + C.ink + '" stroke-width="2"/>' +
    '<rect x="70" y="220" width="220" height="60" rx="8" fill="#f8ece4" stroke="' + C.ink + '" stroke-width="2"/>' +
    '<path d="M110 110v-18M150 110v-26M190 110v-18M230 110v-26" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<g fill="' + C.violet + '"><circle cx="250" cy="130" r="6"/><circle cx="120" cy="200" r="6"/><circle cx="200" cy="260" r="6"/></g>' +
    t(180, 335, "Haut", 15, C.ink, "middle", 700) + t(180, 357, "mechanische Barriere", 11, C.muted, "middle") +
    '<rect x="360" y="80" width="260" height="270" rx="20" fill="' + C.blueSoft + '" opacity=".5"/>' +
    '<path d="M400 120h180M400 120v170M580 120v170M400 290h180" stroke="' + C.blue + '" stroke-width="4" fill="none"/>' +
    '<path d="M420 150c20-16 40 16 60 0s40 16 60 0 40 16 60 0" stroke="' + C.green + '" stroke-width="3" fill="none"/>' +
    '<g stroke="' + C.ink + '" stroke-width="2.4"><path d="M430 270v-40M460 270v-52M490 270v-36M520 270v-58M550 270v-42"/></g>' +
    '<g fill="' + C.violet + '"><circle cx="470" cy="100" r="5"/><circle cx="530" cy="108" r="5"/></g>' +
    t(490, 335, "Schleimhaut", 15, C.ink, "middle", 700) + t(490, 357, "Schleim und Flimmerhärchen", 11, C.muted, "middle") +
    '<rect x="660" y="80" width="280" height="270" rx="20" fill="' + C.amberSoft + '" opacity=".55"/>' +
    '<path d="M740 120h120v170H740z" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<path d="M760 160q20 20 0 40t0 40M800 160q-20 20 0 40t0 40" stroke="' + C.amber + '" stroke-width="4" fill="none"/>' +
    '<g fill="' + C.amber + '"><circle cx="790" cy="220" r="5"/><circle cx="830" cy="240" r="5"/><circle cx="860" cy="210" r="5"/></g>' +
    t(800, 335, "Magensäure", 15, C.ink, "middle", 700) + t(800, 357, "zerstört viele Erreger", 11, C.muted, "middle"),
    "Drei Barrieren: Haut, Schleimhaut und Magensäure"
  ),

  "antibody-titer": () => wrap(
    '<g stroke="' + C.line + '" stroke-width="1.4"><path d="M100 350H900M100 350V70"/></g>' +
    '<g stroke="' + C.muted + '" stroke-width="1" stroke-dasharray="5 5"><path d="M100 160H900"/></g>' +
    t(110, 60, "Antikörper im Blut", 15, C.ink, "start", 700) +
    t(870, 385, "Zeit", 13, C.muted, "end") +
    t(90, 164, "Schwelle", 11, C.muted, "end") +
    '<path d="M100 350C180 350 190 320 220 280s60-70 90-70 60 20 90 60" stroke="' + C.blue + '" stroke-width="6" fill="none"/>' +
    '<path d="M480 300C540 300 560 210 620 140s90-60 140-40 80 60 120 70" stroke="' + C.red + '" stroke-width="6" fill="none"/>' +
    '<path d="M480 300C540 300 560 260 620 240s90-30 140-20" stroke="' + C.blue + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>' +
    t(250, 260, "Erstkontakt", 12, C.blue, "middle", 700) +
    t(700, 130, "Zweitkontakt", 12, C.red, "middle", 700) +
    '<path d="M480 350V70" stroke="' + C.ink + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    t(490, 385, "zweite Begegnung", 11, C.muted, "start") +
    t(200, 385, "Tage nach dem Kontakt", 11, C.muted, "start") +
    '<rect x="640" y="250" width="260" height="70" rx="12" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2"/>' +
    t(770, 280, "Gedächtniszellen machen", 13, C.green, "middle", 700) +
    t(770, 300, "die Zweitantwort schnell und stark", 12, C.ink2, "middle"),
    "Antikörpertiter nach Erst- und Zweitkontakt"
  ),

  "herd-immunity": () => wrap(
    '<rect x="40" y="60" width="620" height="310" rx="20" fill="' + C.surface + '" stroke="' + C.line + '" stroke-width="2"/>' +
    (() => {
      let dots = "";
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 11; col++) {
          const x = 90 + col * 50, y = 110 + row * 42;
          const kind = (row * 11 + col) % 7 === 0 ? "inf" : ((row * 11 + col) % 3 === 0 ? "vac" : "none");
          const fill = kind === "vac" ? C.green : kind === "inf" ? C.red : "#d9d4c8";
          dots += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + fill + '"/>';
          if (kind === "inf") dots += '<circle cx="' + x + '" cy="' + y + '" r="19" fill="none" stroke="' + C.red + '" stroke-width="2" stroke-dasharray="4 4"/>';
        }
      }
      return dots;
    })() +
    '<g stroke="' + C.amber + '" stroke-width="2.4" stroke-dasharray="5 5"><path d="M140 110h50M140 152h50M140 194h50M240 110h50"/></g>' +
    t(350, 400, "Viele Geimpfte unterbrechen die Infektionskette", 13, C.muted, "middle") +
    '<g transform="translate(700,110)"><circle cx="20" cy="20" r="12" fill="' + C.green + '"/><text x="44" y="25" font-family="Inter, sans-serif" font-size="14" fill="' + C.ink + '">geimpft / immun</text><circle cx="20" cy="60" r="12" fill="#d9d4c8"/><text x="44" y="65" font-family="Inter, sans-serif" font-size="14" fill="' + C.ink + '">nicht immun</text><circle cx="20" cy="100" r="12" fill="' + C.red + '"/><text x="44" y="105" font-family="Inter, sans-serif" font-size="14" fill="' + C.ink + '">infiziert</text></g>' +
    t(850, 180, "Schutz", 20, C.green, "middle", 700) + t(850, 205, "für alle", 16, C.ink, "middle", 600) +
    t(850, 245, "auch für Menschen,", 12, C.muted, "middle") + t(850, 263, "die nicht geimpft", 12, C.muted, "middle") + t(850, 281, "werden können", 12, C.muted, "middle"),
    "Herdenimmunität als Schutz für die ganze Population"
  ),

  "allergy": () => wrap(
    '<circle cx="110" cy="130" r="26" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="3"/>' +
    '<g stroke="' + C.amber + '" stroke-width="2.4"><path d="M110 104v-14M110 156v14M84 130H70M136 130h14M92 112l-10-10M128 148l10 10M128 112l10-10M92 148l-10 10"/></g>' +
    t(110, 195, "Pollen", 14, C.amber, "middle", 700) +
    '<path d="M150 130h60" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m204 123 10 7-10 7" fill="' + C.muted + '"/>' +
    '<circle cx="260" cy="130" r="34" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3"/>' +
    t(260, 185, "B-Zelle", 13, C.blue, "middle", 700) +
    '<path d="M300 130h50" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m344 123 10 7-10 7" fill="' + C.muted + '"/>' +
    '<g stroke="' + C.violet + '" stroke-width="4" fill="none"><path d="M380 130v22M380 152l-16 24M380 152l16 24"/><path d="M364 176l-8 12M396 176l8 12"/></g>' +
    t(380, 205, "IgE", 13, C.violet, "middle", 700) +
    '<path d="M420 130h55" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m469 123 10 7-10 7" fill="' + C.muted + '"/>' +
    '<circle cx="550" cy="130" r="48" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="3"/>' +
    '<g fill="' + C.red + '"><circle cx="530" cy="118" r="5"/><circle cx="552" cy="110" r="5"/><circle cx="570" cy="126" r="5"/><circle cx="538" cy="142" r="5"/><circle cx="562" cy="148" r="5"/></g>' +
    '<g stroke="' + C.red + '" stroke-width="2"><path d="M580 100l18-10M590 120l22-2M585 145l20 8"/></g>' +
    t(550, 200, "Mastzelle", 13, C.red, "middle", 700) +
    '<path d="M600 130h55" stroke="' + C.muted + '" stroke-width="2.4"/><path d="m649 123 10 7-10 7" fill="' + C.muted + '"/>' +
    '<rect x="680" y="70" width="250" height="120" rx="14" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="2"/>' +
    t(805, 105, "Histamin", 16, C.red, "middle", 700) +
    t(805, 130, "Juckreiz · Niesen", 13, C.ink2, "middle") +
    t(805, 152, "Schwellung · Atemnot", 13, C.ink2, "middle") +
    t(805, 174, "im schlimmsten Fall Schock", 11, C.muted, "middle") +
    t(490, 330, "Harmloses Allergen löst eine übersteigerte Abwehr aus.", 14, C.ink, "middle", 600),
    "Allergiereaktion von Pollen über IgE bis Histamin"
  ),

  "action-potential": () => wrap(
    '<g stroke="' + C.line + '" stroke-width="1.4"><path d="M100 360H900M100 360V60"/></g>' +
    '<g stroke="' + C.muted + '" stroke-width="1" stroke-dasharray="5 5"><path d="M100 150H900"/></g>' +
    t(110, 50, "Membranspannung in mV", 14, C.ink, "start", 700) +
    t(880, 392, "Zeit", 13, C.muted, "end") +
    t(90, 366, "−70", 12, C.muted, "end") + t(90, 156, "+30", 12, C.muted, "end") +
    t(90, 260, "0", 12, C.muted, "end") +
    '<path d="M100 334h150c30 0 40-4 55-22 18-22 30-110 50-150 14-28 30-30 44-8 18 26 24 100 44 128 18 26 40 30 60 34h397" stroke="' + C.blue + '" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
    '<circle cx="305" cy="312" r="6" fill="' + C.red + '"/><circle cx="399" cy="162" r="6" fill="' + C.red + '"/><circle cx="503" cy="312" r="6" fill="' + C.red + '"/>' +
    t(305, 338, "Schwelle", 11, C.red, "middle", 700) +
    t(399, 140, "Depolarisation", 12, C.blue, "middle", 700) +
    t(503, 338, "Repolarisation", 12, C.blue, "middle", 700) +
    t(680, 300, "Ruhepotential", 13, C.muted, "middle", 600) +
    '<rect x="620" y="70" width="270" height="46" rx="10" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="2"/>' +
    t(755, 98, "Alles-oder-nichts-Prinzip", 13, C.blue, "middle", 700),
    "Aktionspotential mit Schwelle, Depolarisation und Repolarisation"
  ),

  "reflex-arc": () => wrap(
    '<path d="M70 250q30-50 60 0" stroke="' + C.ink + '" stroke-width="5" fill="none"/>' +
    '<rect x="50" y="250" width="110" height="34" rx="10" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="3"/>' +
    t(105, 315, "Herdplatte", 13, C.red, "middle", 700) +
    '<path d="M150 270h120l60-40" stroke="' + C.blue + '" stroke-width="5" fill="none"/>' +
    '<path d="M160 270h100l60 40" stroke="' + C.green + '" stroke-width="5" fill="none"/>' +
    '<ellipse cx="420" cy="210" rx="52" ry="72" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="3"/>' +
    t(420, 300, "Rückenmark", 13, C.violet, "middle", 700) +
    '<path d="M420 140V70" stroke="' + C.muted + '" stroke-width="2.4" stroke-dasharray="6 5"/>' +
    '<ellipse cx="420" cy="60" rx="46" ry="28" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3"/>' +
    t(420, 66, "Gehirn", 12, C.blue, "middle", 700) +
    t(480, 66, "(bewusst später)", 11, C.muted, "start") +
    '<path d="M480 230h150" stroke="' + C.green + '" stroke-width="5"/><path d="M625 230l22-14M625 230l22 14" stroke="' + C.green + '" stroke-width="4"/>' +
    '<path d="M650 210q28 20 0 40" stroke="' + C.ink + '" stroke-width="6" fill="none"/>' +
    t(680, 300, "Muskel zieht sich zusammen", 13, C.green, "middle", 700) +
    t(300, 90, "Reiz", 12, C.blue, "middle", 700) + t(300, 150, "sensorisch", 11, C.muted, "middle") +
    t(300, 330, "motorisch", 11, C.muted, "middle") +
    '<rect x="60" y="350" width="840" height="50" rx="12" fill="' + C.surface + '" stroke="' + C.line + '" stroke-width="1.5"/>' +
    t(480, 382, "Der Reflexbogen: Reiz → Rückenmark → Muskel, ohne Umweg über das Bewusstsein.", 13, C.ink, "middle", 600),
    "Reflexbogen von der heißen Herdplatte zum Muskel"
  ),

  "hormone-glands": () => wrap(
    '<circle cx="160" cy="130" r="46" fill="#f3e3d3" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<path d="M160 176v150M160 210h-70M160 210h70M160 270h-60M160 270h60" stroke="' + C.ink + '" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="160" cy="120" r="10" fill="' + C.violet + '"/>' +
    '<rect x="142" y="196" width="36" height="26" rx="8" fill="' + C.amber + '"/>' +
    '<circle cx="110" cy="286" r="12" fill="' + C.red + '"/><circle cx="210" cy="286" r="12" fill="' + C.red + '"/>' +
    '<rect x="200" y="250" width="34" height="22" rx="8" fill="' + C.blue + '"/>' +
    '<circle cx="160" cy="318" r="14" fill="' + C.green + '"/>' +
    '<g stroke="' + C.muted + '" stroke-width="1.4" stroke-dasharray="4 4">' +
      '<path d="M180 110h110"/><path d="M188 208h100"/><path d="M246 258h62"/><path d="M222 286h60"/><path d="M180 320h90"/>' +
    "</g>" +
    t(300, 115, "Hypophyse", 14, C.violet, "start", 700) + t(300, 133, "steuert andere Drüsen", 11, C.muted, "start") +
    t(300, 212, "Schilddrüse", 14, C.amber, "start", 700) + t(300, 230, "Stoffwechsel", 11, C.muted, "start") +
    t(320, 262, "Nebenniere", 14, C.red, "start", 700) + t(320, 280, "Adrenalin", 11, C.muted, "start") +
    t(300, 324, "Bauchspeicheldrüse", 14, C.blue, "start", 700) + t(300, 342, "Insulin und Glukagon", 11, C.muted, "start") +
    t(80, 390, "Hormondrüsen geben ihre Botenstoffe direkt ins Blut ab.", 13, C.muted),
    "Hormondrüsen im Körper"
  ),

  "punnett-3to1": () => wrap(
    '<g font-family="Inter, sans-serif">' +
      '<text x="70" y="52" font-size="18" font-weight="700" fill="' + C.ink + '">Aa × Aa</text>' +
      '<text x="70" y="76" font-size="13" fill="' + C.muted + '">Kreuzungsschema der F1-Generation</text>' +
    "</g>" +
    '<g stroke="' + C.line + '" stroke-width="2">' +
      '<rect x="70" y="100" width="70" height="54" fill="' + C.surface + '"/><rect x="140" y="100" width="90" height="54" fill="' + C.surface + '"/>' +
      '<rect x="230" y="100" width="90" height="54" fill="' + C.surface + '"/><rect x="140" y="154" width="90" height="90" fill="' + C.surface + '"/>' +
      '<rect x="230" y="154" width="90" height="90" fill="' + C.surface + '"/><rect x="70" y="154" width="70" height="90" fill="' + C.surface + '"/>' +
    "</g>" +
    '<g font-family="Inter, sans-serif" font-size="22" font-weight="700" text-anchor="middle">' +
      '<text x="175" y="136" fill="' + C.violet + '">A</text><text x="265" y="136" fill="' + C.violet + '">a</text>' +
      '<text x="105" y="190" fill="' + C.violet + '">A</text><text x="105" y="254" fill="' + C.violet + '">a</text>' +
      '<text x="185" y="212" fill="' + C.violet + '">AA</text><text x="275" y="212" fill="' + C.violet + '">Aa</text>' +
      '<text x="185" y="292" fill="' + C.violet + '">Aa</text><text x="275" y="292" fill="' + C.muted + '">aa</text>' +
    "</g>" +
    '<rect x="365" y="120" width="240" height="150" rx="18" fill="' + C.surface + '" stroke="' + C.line + '" stroke-width="2"/>' +
    '<rect x="390" y="150" width="150" height="42" rx="10" fill="' + C.violet + '"/>' +
    '<rect x="540" y="150" width="50" height="42" rx="10" fill="' + C.surface + '" stroke="' + C.muted + '" stroke-width="2"/>' +
    '<text x="465" y="178" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">3 violett</text>' +
    '<text x="565" y="178" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="' + C.muted + '" text-anchor="middle">1</text>' +
    '<text x="485" y="240" font-family="Inter, sans-serif" font-size="13" fill="' + C.muted + '" text-anchor="middle">Phänotyp-Verhältnis 3 : 1</text>' +
    '<text x="485" y="262" font-family="Inter, sans-serif" font-size="12" fill="' + C.muted + '" text-anchor="middle">genotypisch 1 : 2 : 1</text>' +
    '<text x="640" y="190" font-family="Inter, sans-serif" font-size="13" fill="' + C.muted + '">Nur aa blüht weiß.</text>' +
    '<text x="640" y="212" font-family="Inter, sans-serif" font-size="13" fill="' + C.muted + '">Drei von vier sind violett.</text>',
    "Kreuzungsschema Aa mal Aa mit dem Verhältnis 3 zu 1"
  ),

  "crossing-over": () => wrap(
    '<g stroke="' + C.violet + '" stroke-width="9" stroke-linecap="round" fill="none">' +
      '<path d="M210 90c-34 26 34 46 0 72s34 46 0 72 34 46 0 72"/>' +
      '<path d="M290 90c34 26-34 46 0 72s-34 46 0 72-34 46 0 72"/>' +
    "</g>" +
    '<g stroke="' + C.green + '" stroke-width="9" stroke-linecap="round" fill="none">' +
      '<path d="M530 90c-34 26 34 46 0 72s34 46 0 72 34 46 0 72"/>' +
      '<path d="M610 90c34 26-34 46 0 72s-34 46 0 72-34 46 0 72"/>' +
    "</g>" +
    '<g stroke="' + C.amber + '" stroke-width="8" stroke-linecap="round">' +
      '<path d="M330 150c40 16 80 16 120 0"/><path d="M450 250c-40-16-80-16-120 0"/>' +
    "</g>" +
    '<circle cx="390" cy="158" r="10" fill="' + C.amber + '"/><circle cx="390" cy="242" r="10" fill="' + C.amber + '"/>' +
    t(250, 70, "Chromosomenpaar 1", 13, C.violet, "middle", 700) +
    t(570, 70, "Chromosomenpaar 2", 13, C.green, "middle", 700) +
    t(390, 330, "Crossing-over: Abschnitte werden getauscht", 15, C.amber, "middle", 700) +
    t(390, 356, "Dadurch entstehen neue Allel-Kombinationen.", 13, C.muted, "middle") +
    t(390, 390, "Die Chromosomen sind danach nicht mehr identisch.", 13, C.ink, "middle", 600),
    "Crossing-over zwischen zwei homologen Chromosomen"
  ),

  "stem-cells": () => wrap(
    '<circle cx="150" cy="215" r="58" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="4"/>' +
    '<circle cx="150" cy="215" r="22" fill="' + C.violet + '" opacity=".7"/>' +
    t(150, 305, "Stammzelle", 15, C.violet, "middle", 700) +
    '<g stroke="' + C.muted + '" stroke-width="3" fill="none"><path d="M215 215h70M280 215 360 120M280 215 360 215M280 215 360 310"/></g>' +
    '<g fill="' + C.muted + '"><path d="m335 128 14-8-2 16zM335 207l14 8-14 8zM335 318l14 8-2-16z"/></g>' +
    '<rect x="375" y="75" width="130" height="90" rx="16" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="3"/>' +
    '<rect x="405" y="95" width="70" height="50" rx="18" fill="#f3c9c1" stroke="' + C.red + '" stroke-width="2.4"/>' +
    t(440, 190, "Muskelzelle", 12, C.red, "middle", 700) +
    '<rect x="375" y="170" width="130" height="90" rx="16" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3"/>' +
    '<circle cx="440" cy="215" r="22" fill="#fff" stroke="' + C.blue + '" stroke-width="2.4"/><path d="M462 215h20" stroke="' + C.blue + '" stroke-width="3"/>' +
    t(440, 285, "Nervenzelle", 12, C.blue, "middle", 700) +
    '<rect x="375" y="265" width="130" height="90" rx="16" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="3"/>' +
    '<ellipse cx="440" cy="310" rx="32" ry="20" fill="#f3b6ae" stroke="' + C.red + '" stroke-width="2.4"/>' +
    t(440, 380, "Blutzelle", 12, C.green, "middle", 700) +
    t(540, 130, "Aus einer Zelle", 14, C.ink, "start", 700) + t(540, 152, "werden viele", 14, C.ink, "start", 700) +
    t(540, 190, "Spezialisierung", 13, C.muted, "start") + t(540, 212, "durch Genregulation", 13, C.muted, "start") +
    t(540, 250, "Jede Zelle nutzt", 13, C.ink, "start", 600) + t(540, 272, "nur einen Teil", 13, C.ink, "start", 600) + t(540, 294, "ihrer Gene.", 13, C.ink, "start", 600),
    "Stammzelle differenziert zu Muskel-, Nerven- und Blutzelle"
  ),

  "x-chromosome": () => wrap(
    '<g stroke="' + C.violet + '" stroke-width="10" stroke-linecap="round" fill="none">' +
      '<path d="M150 120c-34 30 34 52 0 82s34 52 0 82"/><path d="M210 120c34 30-34 52 0 82s-34 52 0 82"/>' +
    "</g>" +
    '<circle cx="180" cy="200" r="12" fill="' + C.red + '"/>' +
    t(180, 350, "X-Chromosom", 15, C.violet, "middle", 700) +
    '<g stroke="' + C.blue + '" stroke-width="10" stroke-linecap="round" fill="none"><path d="M430 140v170"/><path d="M470 140l-24 60"/></g>' +
    t(450, 350, "Y-Chromosom", 15, C.blue, "middle", 700) +
    '<rect x="610" y="100" width="300" height="90" rx="14" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="2"/>' +
    t(760, 132, "XX = weiblich", 15, C.violet, "middle", 700) + t(760, 158, "zwei X-Chromosomen", 12, C.muted, "middle") +
    '<rect x="610" y="210" width="300" height="90" rx="14" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="2"/>' +
    t(760, 242, "XY = männlich", 15, C.blue, "middle", 700) + t(760, 268, "nur ein X-Chromosom", 12, C.muted, "middle") +
    t(760, 330, "Rezessives Allel auf dem X:", 13, C.red, "middle", 700) + t(760, 352, "Jungen sind häufiger betroffen.", 13, C.ink, "middle", 600),
    "X- und Y-Chromosom mit Erklärung zur geschlechtsgebundenen Vererbung"
  ),

  "mutation": () => wrap(
    '<g font-family="Inter, sans-serif" font-size="22" font-weight="700" text-anchor="middle">' +
      '<text x="170" y="120" fill="' + C.green + '">A</text><text x="230" y="120" fill="' + C.green + '">T</text><text x="290" y="120" fill="' + C.green + '">G</text><text x="350" y="120" fill="' + C.green + '">C</text><text x="410" y="120" fill="' + C.green + '">A</text><text x="470" y="120" fill="' + C.green + '">T</text>' +
      '<text x="170" y="210" fill="' + C.green + '">T</text><text x="230" y="210" fill="' + C.green + '">A</text><text x="290" y="210" fill="' + C.green + '">C</text><text x="350" y="210" fill="' + C.green + '">G</text><text x="410" y="210" fill="' + C.green + '">T</text><text x="470" y="210" fill="' + C.green + '">A</text>' +
    "</g>" +
    '<g stroke="' + C.line + '" stroke-width="3"><path d="M145 140h350M145 190h350"/></g>' +
    t(520, 126, "Original", 13, C.muted, "start", 600) + t(520, 216, "Gegenstrang", 13, C.muted, "start", 600) +
    '<rect x="272" y="88" width="36" height="46" rx="6" fill="none" stroke="' + C.red + '" stroke-width="4"/>' +
    '<rect x="272" y="232" width="36" height="46" rx="6" fill="none" stroke="' + C.red + '" stroke-width="4"/>' +
    '<path d="M290 84V60" stroke="' + C.red + '" stroke-width="3"/><path d="m283 68 7-10 7 10" fill="' + C.red + '"/>' +
    t(290, 48, "Basenaustausch", 13, C.red, "middle", 700) +
    '<rect x="620" y="90" width="300" height="130" rx="16" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="2"/>' +
    t(770, 125, "Punktmutation", 16, C.red, "middle", 700) +
    t(770, 152, "Eine Base wird ersetzt.", 13, C.ink, "middle") +
    t(770, 176, "Das Protein kann sich verändern.", 13, C.ink, "middle") +
    t(770, 200, "Oft folgenlos, manchmal krankhaft.", 12, C.muted, "middle") +
    '<rect x="620" y="250" width="300" height="90" rx="16" fill="' + C.surface + '" stroke="' + C.line + '" stroke-width="2"/>' +
    t(770, 282, "Mutationen sind zufällig.", 13, C.ink, "middle", 600) +
    t(770, 306, "Selektion entscheidet über Folgen.", 12, C.muted, "middle"),
    "Punktmutation: eine Base in der DNA wird ausgetauscht"
  ),

  "antibiotic-resistance": () => wrap(
    '<circle cx="300" cy="215" r="150" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="4"/>' +
    '<circle cx="300" cy="215" r="120" fill="none" stroke="' + C.amber + '" stroke-width="1.4" opacity=".4"/>' +
    '<circle cx="300" cy="215" r="22" fill="#fff" stroke="' + C.ink + '" stroke-width="2.4"/>' +
    '<g fill="' + C.violet + '"><circle cx="200" cy="140" r="6"/><circle cx="240" cy="110" r="6"/><circle cx="380" cy="150" r="6"/><circle cx="410" cy="230" r="6"/><circle cx="340" cy="300" r="6"/><circle cx="210" cy="290" r="6"/><circle cx="160" cy="210" r="6"/></g>' +
    '<g fill="' + C.red + '"><circle cx="300" cy="105" r="8"/><circle cx="390" cy="200" r="8"/><circle cx="270" cy="330" r="8"/></g>' +
    t(300, 400, "Petrischale mit Antibiotika-Plättchen", 13, C.muted, "middle") +
    '<g font-family="Inter, sans-serif" font-size="13"><circle cx="580" cy="110" r="8" fill="' + C.violet + '"/><text x="600" y="115" fill="' + C.ink + '">empfindliche Bakterien</text><circle cx="580" cy="145" r="8" fill="' + C.red + '"/><text x="600" y="150" fill="' + C.ink + '">resistente Mutanten</text></g>' +
    '<rect x="560" y="190" width="360" height="120" rx="16" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2"/>' +
    t(740, 222, "Überleben und vermehren sich", 14, C.green, "middle", 700) +
    t(740, 248, "Die Resistenz wird weitergegeben.", 12, C.ink, "middle") +
    t(740, 272, "Deshalb: Antibiotika nur wenn nötig.", 12, C.ink, "middle") +
    t(740, 294, "Und immer die volle Dosis.", 11, C.muted, "middle") +
    t(740, 350, "Evolution im Zeitraffer", 13, C.muted, "middle"),
    "Antibiotikaresistenz in einer Petrischale"
  ),

  "isolation": () => wrap(
    '<rect x="30" y="80" width="270" height="250" rx="24" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="3"/>' +
    '<rect x="680" y="80" width="270" height="250" rx="24" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3"/>' +
    '<path d="M330 200h320" stroke="' + C.blue + '" stroke-width="4" stroke-dasharray="10 8"/>' +
    t(490, 185, "Isolation", 15, C.blue, "middle", 700) + t(490, 230, "keine Vermischung", 12, C.muted, "middle") +
    '<g fill="' + C.green + '"><circle cx="110" cy="160" r="12"/><circle cx="150" cy="200" r="12"/><circle cx="110" cy="240" r="12"/><circle cx="180" cy="150" r="12"/></g>' +
    '<g fill="' + C.blue + '"><circle cx="790" cy="160" r="12"/><circle cx="830" cy="200" r="12"/><circle cx="790" cy="240" r="12"/><circle cx="870" cy="150" r="12"/></g>' +
    '<path d="M120 300q40-30 80 0" stroke="' + C.green + '" stroke-width="5" fill="none"/>' +
    '<path d="M790 300q40-50 80 0" stroke="' + C.blue + '" stroke-width="5" fill="none"/>' +
    t(165, 352, "Population A", 13, C.green, "middle", 700) + t(815, 352, "Population B", 13, C.blue, "middle", 700) +
    t(490, 330, "unterschiedliche Mutationen", 13, C.ink, "middle", 600) +
    t(490, 355, "unterschiedliche Anpassungen", 13, C.ink, "middle", 600) +
    t(490, 390, "Nach langer Zeit: zwei Arten", 13, C.muted, "middle"),
    "Artbildung durch räumliche Isolation"
  ),

  "inflammation": () => wrap(
    '<rect x="50" y="90" width="880" height="250" rx="22" fill="' + C.redSoft + '" stroke="' + C.red + '" stroke-width="2.4"/>' +
    '<g stroke="' + C.red + '" stroke-width="3" opacity=".55"><path d="M70 150h840M70 210h840M70 270h840"/></g>' +
    '<circle cx="250" cy="200" r="45" fill="#fff" stroke="' + C.red + '" stroke-width="3"/>' +
    '<circle cx="250" cy="200" r="14" fill="' + C.red + '" opacity=".65"/>' +
    '<g fill="' + C.violet + '"><circle cx="330" cy="160" r="9"/><circle cx="370" cy="220" r="9"/><circle cx="310" cy="250" r="9"/></g>' +
    '<g stroke="' + C.amber + '" stroke-width="3"><path d="M110 120l-16-16M90 200H68M110 280l-16 16"/></g>' +
    t(250, 300, "Gewebe", 13, C.muted, "middle") + t(350, 300, "Fresszellen", 13, C.violet, "middle", 700) +
    t(100, 350, "Rötung · Wärme · Schwellung · Schmerz", 14, C.red, "start", 700) +
    '<rect x="620" y="120" width="270" height="180" rx="16" fill="#fff" stroke="' + C.red + '" stroke-width="2"/>' +
    t(755, 155, "Entzündung", 16, C.red, "middle", 700) +
    t(755, 185, "Gefäße weiten sich.", 12, C.ink, "middle") +
    t(755, 208, "Fresszellen wandern ein.", 12, C.ink, "middle") +
    t(755, 231, "Fieber hemmt Erreger.", 12, C.ink, "middle") +
    t(755, 254, "Heilung wird eingeleitet.", 12, C.ink, "middle") +
    t(755, 280, "Keine Schwäche – Strategie.", 11, C.muted, "middle"),
    "Entzündungsreaktion im Gewebe mit einwandernden Fresszellen"
  ),

  "brain": () => wrap(
    '<path d="M250 90c60-38 150-22 170 35 28 4 52 28 44 58 22 26 8 62-22 72-6 40-48 62-84 48-28 26-76 18-90-12-36 4-64-24-58-56-30-16-30-56 0-72-10-38 18-64 40-73z" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="3"/>' +
    '<path d="M250 210c40-26 90-26 130 0M260 160c36-18 76-18 110 0M290 260c28-12 60-12 88 0" stroke="' + C.blue + '" stroke-width="2.4" fill="none" opacity=".55"/>' +
    '<path d="M330 300l-20 60M360 300l30 60" stroke="' + C.blue + '" stroke-width="4"/>' +
    '<ellipse cx="380" cy="330" rx="34" ry="24" fill="' + C.violetSoft + '" stroke="' + C.violet + '" stroke-width="2.4"/>' +
    t(60, 125, "Großhirn", 13, C.blue, "start", 700) + t(60, 205, "Denken, Sprache,", 11, C.muted, "start") + t(60, 222, "Erinnerung", 11, C.muted, "start") +
    '<path d="M185 120h35M185 205h30" stroke="' + C.muted + '" stroke-width="1.2"/>' +
    t(520, 280, "Kleinhirn", 13, C.violet, "start", 700) + t(520, 300, "Bewegung und Gleichgewicht", 11, C.muted, "start") +
    t(520, 350, "Hirnstamm", 13, C.ink, "start", 700) + t(520, 370, "Atmung, Herzschlag, Reflexe", 11, C.muted, "start") +
    '<path d="M500 276h15M500 346h15" stroke="' + C.muted + '" stroke-width="1.2"/>' +
    t(620, 120, "Die Zentrale", 15, C.ink, "start", 700) +
    t(620, 150, "100 Milliarden Neuronen", 13, C.blue, "start", 600) +
    t(620, 176, "arbeiten arbeitsteilig.", 12, C.muted, "start") +
    t(620, 205, "Verschiedene Areale", 12, C.ink, "start") + t(620, 226, "übernehmen verschiedene", 12, C.ink, "start") + t(620, 247, "Aufgaben.", 12, C.ink, "start"),
    "Gehirn im Querschnitt mit Großhirn, Kleinhirn und Hirnstamm"
  ),

  "diabetes": () => wrap(
    '<rect x="40" y="80" width="420" height="280" rx="20" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="2.4"/>' +
    t(250, 118, "Typ 1", 18, C.blue, "middle", 700) +
    '<circle cx="250" cy="210" r="52" fill="#fff" stroke="' + C.blue + '" stroke-width="3"/>' +
    '<path d="M220 210h60M250 180v60" stroke="' + C.red + '" stroke-width="5"/>' +
    t(250, 295, "Insulinbildende Zellen", 13, C.ink, "middle") + t(250, 318, "werden zerstört.", 13, C.ink, "middle") +
    t(250, 344, "Kein Insulin → Blutzucker steigt.", 12, C.muted, "middle") +
    '<rect x="520" y="80" width="420" height="280" rx="20" fill="' + C.amberSoft + '" stroke="' + C.amber + '" stroke-width="2.4"/>' +
    t(730, 118, "Typ 2", 18, C.amber, "middle", 700) +
    '<circle cx="730" cy="210" r="52" fill="#fff" stroke="' + C.amber + '" stroke-width="3"/>' +
    '<path d="M700 210h60M730 180v60" stroke="' + C.amber + '" stroke-width="3" opacity=".5"/>' +
    '<path d="M690 195l80 30" stroke="' + C.red + '" stroke-width="5"/>' +
    t(730, 295, "Zellen reagieren nicht", 13, C.ink, "middle") + t(730, 318, "mehr auf Insulin.", 13, C.ink, "middle") +
    t(730, 344, "Insulinresistenz → Blutzucker steigt.", 12, C.muted, "middle") +
    t(490, 395, "Beide Formen erhöhen den Blutzucker – aus unterschiedlichen Gründen.", 13, C.ink, "middle", 600),
    "Diabetes Typ 1 und Typ 2 im Vergleich"
  ),

  "blood-sugar": () => wrap(
    '<g stroke="' + C.line + '" stroke-width="1.4"><path d="M100 350H900M100 350V70"/></g>' +
    t(110, 55, "Blutzucker", 14, C.ink, "start", 700) +
    t(880, 385, "Zeit", 13, C.muted, "end") +
    '<g stroke="' + C.muted + '" stroke-width="1" stroke-dasharray="5 5"><path d="M100 190H900"/></g>' +
    t(90, 195, "Sollwert", 11, C.muted, "end") +
    '<path d="M100 250C200 250 230 140 320 130s130 30 170 90 90 60 130 40 90-40 140-30" stroke="' + C.red + '" stroke-width="6" fill="none"/>' +
    '<path d="M320 130c50 0 80-40 110-58 24-14 40 0 24 20-18 22-34 50-40 80" stroke="' + C.green + '" stroke-width="5" fill="none"/>' +
    '<path d="M490 220c30 16 50 62 80 78 24 12 40 0 20-18-20-18-34-40-40-66" stroke="' + C.blue + '" stroke-width="5" fill="none"/>' +
    t(140, 300, "Mahlzeit", 12, C.ink, "start", 700) +
    t(360, 100, "Insulin", 13, C.green, "middle", 700) +
    t(600, 330, "Glukagon", 13, C.blue, "middle", 700) +
    '<rect x="680" y="80" width="220" height="90" rx="12" fill="' + C.greenSoft + '" stroke="' + C.green + '" stroke-width="2"/>' +
    t(790, 110, "Insulin senkt", 13, C.green, "middle", 700) + t(790, 132, "den Blutzucker", 12, C.ink2, "middle") +
    '<rect x="680" y="190" width="220" height="90" rx="12" fill="' + C.blueSoft + '" stroke="' + C.blue + '" stroke-width="2"/>' +
    t(790, 220, "Glukagon hebt", 13, C.blue, "middle", 700) + t(790, 242, "ihn wieder an", 12, C.ink2, "middle"),
    "Blutzuckerkurve mit Insulin und Glukagon"
  ),

  "cell-types": () => wrap(
    '<rect x="50" y="80" width="270" height="270" rx="20" fill="' + C.redSoft + '" opacity=".45"/>' +
    '<rect x="120" y="130" width="130" height="170" rx="40" fill="#f3c9c1" stroke="' + C.red + '" stroke-width="4"/>' +
    '<g stroke="' + C.red + '" stroke-width="3" opacity=".65"><path d="M135 160h100M135 190h100M135 220h100M135 250h100"/></g>' +
    t(185, 335, "Muskelzelle", 15, C.ink, "middle", 700) + t(185, 357, "kontrahiert", 11, C.muted, "middle") +
    '<rect x="355" y="80" width="270" height="270" rx="20" fill="' + C.blueSoft + '" opacity=".45"/>' +
    '<circle cx="490" cy="205" r="40" fill="#fff" stroke="' + C.blue + '" stroke-width="4"/>' +
    '<path d="M530 205h90M620 205l-16-14M620 205l-16 14M530 205l-30-30M530 205l-30 30" stroke="' + C.blue + '" stroke-width="4" fill="none"/>' +
    t(490, 335, "Nervenzelle", 15, C.ink, "middle", 700) + t(490, 357, "leitet Signale", 11, C.muted, "middle") +
    '<rect x="660" y="80" width="270" height="270" rx="20" fill="' + C.greenSoft + '" opacity=".45"/>' +
    '<ellipse cx="795" cy="205" rx="78" ry="52" fill="#f3b6ae" stroke="' + C.red + '" stroke-width="4"/>' +
    '<ellipse cx="795" cy="205" rx="36" ry="22" fill="#e8998f" opacity=".7"/>' +
    t(795, 335, "Rote Blutzelle", 15, C.ink, "middle", 700) + t(795, 357, "transportiert Sauerstoff", 11, C.muted, "middle") +
    t(490, 55, "Spezialisierte Zellen übernehmen verschiedene Aufgaben", 16, C.ink, "middle", 700),
    "Drei spezialisierte Zelltypen"
  )
};

export function graphic(kind) {
  if (EXTRAS[kind]) return EXTRAS[kind]();
  return figure(kind);
}
