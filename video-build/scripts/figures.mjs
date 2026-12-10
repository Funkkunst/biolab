/* Biologie-Grafiken für die Lernvideos – aus der Website übernommen. */
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function svgFig(inner, caption, cls) {
    return '<svg viewBox="0 0 640 300" role="img" aria-label="' + esc(caption || "") + '">' + inner + "</svg>";
  }

  const FIG = {
    ink: "#4a4035", muted: "#5c665d", line: "#cfc2aa", surface: "#fffdf8",
    green: "#237a44", greenSoft: "#e7f4ea",
    purple: "#6a3cc4", purpleSoft: "#efe9fb",
    amber: "#8a5c0d", amberSoft: "#fbf1dd",
    red: "#a93226", redSoft: "#fbe9e7",
    blue: "#1f6390", blueSoft: "#e6f1f8"
  };

  function figText(x, y, text, size, fill, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" font-family="Inter, sans-serif" font-size="' + (size || 12) + '" fill="' + (fill || FIG.ink) + '"' +
      (anchor ? ' text-anchor="' + anchor + '"' : "") + (weight ? ' font-weight="' + weight + '"' : "") + ">" + text + "</text>";
  }

  function figMicroscope() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<path d="M190 268h250" stroke="' + FIG.ink + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M300 268V92" stroke="' + FIG.ink + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M300 168h-92" stroke="' + FIG.ink + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="160" y="176" width="150" height="12" rx="5" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      '<rect x="196" y="170" width="52" height="8" rx="2" fill="#cfe6f5" stroke="' + FIG.blue + '" stroke-width="1.5"/>' +
      '<rect x="272" y="124" width="40" height="42" rx="8" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '" stroke-width="2.5"/>' +
      '<rect x="272" y="52" width="40" height="52" rx="8" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2.5"/>' +
      '<path d="M300 92v30M292 108h16" stroke="' + FIG.ink + '" stroke-width="2"/>' +
      '<circle cx="252" cy="238" r="16" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2.5"/>' +
      '<path d="M252 222v-34M240 198l12 12 12-12" stroke="' + FIG.amber + '" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/>' +
      figText(370, 60, "Okular", 13, FIG.muted) + '<path d="M312 66h50" stroke="' + FIG.muted + '" stroke-width="1.4"/>' +
      figText(370, 138, "Objektiv", 13, FIG.muted) + '<path d="M312 140h50" stroke="' + FIG.muted + '" stroke-width="1.4"/>' +
      figText(370, 186, "Objekttisch mit Präparat", 13, FIG.muted) + '<path d="M310 186h52" stroke="' + FIG.muted + '" stroke-width="1.4"/>' +
      figText(370, 244, "Lichtquelle", 13, FIG.muted) + '<path d="M268 240h88" stroke="' + FIG.muted + '" stroke-width="1.4"/>' +
      figText(300, 292, "Gesamtvergrößerung = Okular × Objektiv", 13, FIG.ink, "middle", 600),
      "Aufbau eines Lichtmikroskops: Okular, Objektiv, Objekttisch und Lichtquelle."
    );
  }

  function figCell() {
    return svgFig(
      '<ellipse cx="320" cy="150" rx="232" ry="122" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="3"/>' +
      '<ellipse cx="320" cy="150" rx="220" ry="110" fill="none" stroke="' + FIG.green + '" stroke-width="1.4" opacity=".55"/>' +
      '<circle cx="292" cy="142" r="50" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '" stroke-width="2.5"/>' +
      '<circle cx="292" cy="142" r="15" fill="' + FIG.purple + '" opacity=".75"/>' +
      '<circle cx="292" cy="142" r="50" fill="none" stroke="' + FIG.purple + '" stroke-width="5" opacity=".16"/>' +
      '<g fill="' + FIG.redSoft + '" stroke="' + FIG.red + '" stroke-width="2.4">' +
        '<ellipse cx="170" cy="92" rx="34" ry="17" transform="rotate(-18 170 92)"/>' +
        '<ellipse cx="442" cy="200" rx="36" ry="18" transform="rotate(16 442 200)"/>' +
      "</g>" +
      '<g stroke="' + FIG.red + '" stroke-width="2" fill="none" opacity=".8">' +
        '<path d="M146 102l12-10 12 10 12-10 12 10"/>' +
        '<path d="M414 210l14-10 14 10 14-10 14 10"/>' +
      "</g>" +
      '<path d="M238 200c-26 0-26-34 0-34s26 34 52 34 26-34 52-34" stroke="' + FIG.blue + '" stroke-width="2.6" fill="none"/>' +
      '<g stroke="' + FIG.amber + '" stroke-width="3" fill="none"><path d="M424 78a30 30 0 0 1 0 34M438 70a44 44 0 0 1 0 50M452 62a58 58 0 0 1 0 66"/></g>' +
      '<g fill="' + FIG.ink + '"><circle cx="214" cy="128" r="3"/><circle cx="214" cy="140" r="3"/><circle cx="226" cy="146" r="3"/><circle cx="240" cy="238" r="3"/><circle cx="252" cy="246" r="3"/><circle cx="374" cy="70" r="3"/><circle cx="388" cy="78" r="3"/></g>' +
      '<circle cx="196" cy="206" r="17" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2.4"/>' +
      figText(320, 26, "Tierzelle im Querschnitt", 14, FIG.ink, "middle", 700) +
      figText(292, 116, "Zellkern", 11, FIG.purple, "middle", 600) +
      figText(170, 62, "Mitochondrium", 11, FIG.red, "middle", 600) +
      figText(470, 152, "Golgi", 11, FIG.amber, "middle", 600) +
      figText(320, 236, "ER", 11, FIG.blue, "middle", 600) +
      figText(116, 206, "Lysosom", 11, FIG.amber, "middle", 600) +
      figText(320, 288, "Zellmembran", 11, FIG.green, "middle", 600),
      "Schematische Tierzelle mit Zellkern, Mitochondrien, ER, Golgi und Zellmembran."
    );
  }

  function figMitosis() {
    const stages = [
      { x: 92, label: "Ausgangszelle", chr: [[-12, -26, 12, 26], [12, -26, -12, 26]] },
      { x: 242, label: "Metaphase", chr: [[-18, 0, -18, 40], [0, 0, 0, 40], [18, 0, 18, 40]] },
      { x: 392, label: "Anaphase", chr: [[-26, 18, -26, 48], [-8, 18, -8, 48], [14, 18, 14, 48], [32, 18, 32, 48]] },
      { x: 542, label: "2 Tochterzellen", chr: [] }
    ];
    let inner = '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>';
    stages.forEach(function (st, i) {
      inner += '<circle cx="' + st.x + '" cy="126" r="58" fill="' + (i === 3 ? FIG.greenSoft : "#f7f3ec") + '" stroke="' + FIG.green + '" stroke-width="2.5"/>';
      if (i === 3) {
        inner += '<circle cx="' + (st.x - 24) + '" cy="126" r="26" fill="#fff" stroke="' + FIG.green + '" stroke-width="2"/>' +
          '<circle cx="' + (st.x + 24) + '" cy="126" r="26" fill="#fff" stroke="' + FIG.green + '" stroke-width="2"/>' +
          '<path d="M' + (st.x - 34) + ' 116q10 10 20 0M' + (st.x - 34) + ' 136q10 10 20 0M' + (st.x + 14) + ' 116q10 10 20 0M' + (st.x + 14) + ' 136q10 10 20 0" stroke="' + FIG.purple + '" stroke-width="2.4" fill="none"/>';
      } else {
        inner += '<circle cx="' + st.x + '" cy="126" r="38" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '" stroke-width="1.6" opacity=".9"/>';
        st.chr.forEach(function (c) {
          inner += '<path d="M' + (st.x + c[0]) + ' ' + (126 + c[1]) + ' ' + (st.x + c[2]) + ' ' + (126 + c[3]) + '" stroke="' + FIG.purple + '" stroke-width="5" stroke-linecap="round"/>';
        });
      }
      inner += figText(st.x, 212, st.label, 12, FIG.ink, "middle", 600);
      if (i < 3) inner += '<path d="M' + (st.x + 66) + ' 126h24" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m' + (st.x + 86) + ' 120 8 6-8 6" fill="' + FIG.muted + '"/>';
    });
    inner += figText(320, 252, "Die Chromosomen werden verdoppelt und gleichmäßig verteilt.", 12, FIG.muted, "middle");
    inner += figText(320, 274, "Ergebnis: zwei diploide, genetisch identische Zellen.", 12, FIG.ink, "middle", 600);
    return svgFig(inner, "Ablauf der Mitose in vier Schritten: Ausgangszelle, Metaphase, Anaphase, zwei Tochterzellen.");
  }

  function figMeiosis() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<circle cx="100" cy="130" r="54" fill="#f7f3ec" stroke="' + FIG.purple + '" stroke-width="2.5"/>' +
      '<g stroke="' + FIG.purple + '" stroke-width="4" stroke-linecap="round">' +
        '<path d="M78 112q8 14 0 30M92 108q8 18 0 36M108 112q8 14 0 30M122 108q8 18 0 36"/>' +
        '<path d="M78 156q8-14 0-30M92 160q8-18 0-36M108 156q8-14 0-30M122 160q8-18 0-36"/>' +
      "</g>" +
      figText(100, 208, "diploid (2n)", 12, FIG.ink, "middle", 600) +
      '<path d="M176 130h54" stroke="' + FIG.muted + '" stroke-width="2.6"/><path d="m224 123 10 7-10 7" fill="' + FIG.muted + '"/>' +
      '<g fill="#fff" stroke="' + FIG.purple + '" stroke-width="2.2">' +
        '<circle cx="290" cy="96" r="30"/><circle cx="290" cy="166" r="30"/>' +
      "</g>" +
      '<g stroke="' + FIG.purple + '" stroke-width="4" stroke-linecap="round"><path d="M278 84q8 10 0 22M298 80q8 14 0 26"/><path d="M278 154q8 10 0 22M298 150q8 14 0 26"/></g>' +
      figText(290, 218, "haploid (n)", 12, FIG.ink, "middle", 600) +
      '<path d="M336 130h48" stroke="' + FIG.muted + '" stroke-width="2.6"/><path d="m378 123 10 7-10 7" fill="' + FIG.muted + '"/>' +
      '<g fill="#fff" stroke="' + FIG.purple + '" stroke-width="2">' +
        '<circle cx="450" cy="70" r="24"/><circle cx="450" cy="122" r="24"/><circle cx="450" cy="174" r="24"/><circle cx="450" cy="226" r="24"/>' +
      "</g>" +
      '<g stroke="' + FIG.purple + '" stroke-width="3.6" stroke-linecap="round"><path d="M442 60q6 8 0 18M456 58q6 10 0 20"/><path d="M442 112q6 8 0 18M456 110q6 10 0 20"/><path d="M442 164q6 8 0 18M456 162q6 10 0 20"/><path d="M442 216q6 8 0 18M456 214q6 10 0 20"/></g>' +
      figText(540, 140, "4 haploide", 13, FIG.ink, "middle", 700) +
      figText(540, 158, "Geschlechtszellen", 13, FIG.ink, "middle", 700) +
      figText(540, 186, "durch Crossing-over", 11, FIG.muted, "middle") +
      figText(540, 202, "genetisch verschieden", 11, FIG.muted, "middle") +
      figText(320, 276, "Meiose: zwei Reifeteilungen halbieren den Chromosomensatz.", 12, FIG.muted, "middle"),
      "Meiose: Aus einer diploiden Zelle entstehen vier haploide Geschlechtszellen."
    );
  }

  function figDna() {
    let rungs = "";
    for (let i = 0; i < 10; i++) {
      const y = 56 + i * 21;
      const col = i % 2 === 0 ? FIG.green : FIG.purple;
      rungs += '<line x1="252" y1="' + y + '" x2="388" y2="' + y + '" stroke="' + col + '" stroke-width="5" opacity=".8"/>';
      if (i < 4) rungs += figText(i % 2 === 0 ? 316 : 322, y - 5, i % 2 === 0 ? "A – T" : "G – C", 10, FIG.ink, "middle", 700);
    }
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<path d="M252 40c-34 34 34 48 0 82s34 48 0 82 34 48 0 56" stroke="' + FIG.green + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M388 40c34 34-34 48 0 82s-34 48 0 82-34 48 0 56" stroke="' + FIG.purple + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      rungs +
      figText(320, 26, "Doppelhelix", 14, FIG.ink, "middle", 700) +
      figText(170, 120, "Zucker-Phosphat-", 12, FIG.green, "middle", 600) +
      figText(170, 138, "Rückgrat", 12, FIG.green, "middle", 600) +
      figText(486, 120, "Basenpaare", 12, FIG.purple, "middle", 600) +
      figText(486, 138, "A–T, G–C", 12, FIG.purple, "middle", 600) +
      '<path d="M238 130h-40M402 130h40" stroke="' + FIG.muted + '" stroke-width="1.4"/>' +
      figText(320, 284, "Die Basenfolge ist die Information – wie Buchstaben in einem Text.", 12, FIG.muted, "middle"),
      "Bau der DNA: zwei Stränge bilden eine Doppelhelix, die Basen A–T und G–C verbinden sie."
    );
  }

  function figProtein() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<rect x="34" y="70" width="130" height="86" rx="15" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '" stroke-width="2.5"/>' +
      figText(99, 102, "DNA", 14, FIG.purple, "middle", 700) + figText(99, 122, "im Zellkern", 11, FIG.muted, "middle") +
      '<path d="M172 113h34" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m200 106 9 7-9 7" fill="' + FIG.muted + '"/>' +
      '<path d="M214 92q18 20 0 40t0 40" stroke="' + FIG.blue + '" stroke-width="4" fill="none"/>' +
      figText(262, 76, "mRNA", 12, FIG.blue, "middle", 700) + figText(262, 196, "Transkription", 11, FIG.muted, "middle") +
      '<path d="M306 113h30" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m330 106 9 7-9 7" fill="' + FIG.muted + '"/>' +
      '<ellipse cx="386" cy="92" rx="42" ry="22" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      '<ellipse cx="386" cy="136" rx="30" ry="16" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      figText(386, 180, "Ribosom", 12, FIG.green, "middle", 700) + figText(386, 198, "Translation", 11, FIG.muted, "middle") +
      '<path d="M430 92h28" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m452 85 9 7-9 7" fill="' + FIG.muted + '"/>' +
      '<g><circle cx="482" cy="92" r="13" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2"/><circle cx="510" cy="76" r="13" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2"/><circle cx="538" cy="94" r="13" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2"/><circle cx="566" cy="78" r="13" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2"/></g>' +
      figText(524, 124, "Protein", 12, FIG.amber, "middle", 700) +
      '<path d="M470 40h110" stroke="' + FIG.line + '" stroke-width="1.2" stroke-dasharray="4 4"/>' +
      figText(320, 250, "DNA wird abgeschrieben, die mRNA am Ribosom übersetzt.", 12, FIG.muted, "middle") +
      figText(320, 272, "Die Aminosäurekette faltet sich zum fertigen Protein.", 12, FIG.ink, "middle", 600),
      "Vom Gen zum Protein: Transkription im Zellkern, Translation am Ribosom."
    );
  }

  function figPunnett() {
    const cell = function (x, y, label, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="86" height="70" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        figText(x + 43, y + 44, label, 20, stroke, "middle", 700);
    };
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      figText(320, 26, "Kreuzung: Aa × Aa", 14, FIG.ink, "middle", 700) +
      '<rect x="180" y="48" width="86" height="46" fill="' + FIG.surface + '" stroke="' + FIG.line + '" stroke-width="1.5"/>' + figText(223, 78, "A", 18, FIG.purple, "middle", 700) +
      '<rect x="266" y="48" width="86" height="46" fill="' + FIG.surface + '" stroke="' + FIG.line + '" stroke-width="1.5"/>' + figText(309, 78, "a", 18, FIG.purple, "middle", 700) +
      '<rect x="94" y="94" width="86" height="70" fill="' + FIG.surface + '" stroke="' + FIG.line + '" stroke-width="1.5"/>' + figText(137, 138, "A", 18, FIG.purple, "middle", 700) +
      '<rect x="94" y="164" width="86" height="70" fill="' + FIG.surface + '" stroke="' + FIG.line + '" stroke-width="1.5"/>' + figText(137, 208, "a", 18, FIG.purple, "middle", 700) +
      cell(180, 94, "AA", FIG.purple, FIG.purple) +
      cell(266, 94, "Aa", FIG.purpleSoft, FIG.purple) +
      cell(180, 164, "Aa", FIG.purpleSoft, FIG.purple) +
      cell(266, 164, "aa", FIG.surface, FIG.muted) +
      '<g font-family="Inter, sans-serif" font-size="12" fill="' + FIG.ink + '">' +
        '<rect x="400" y="96" width="18" height="18" fill="' + FIG.purple + '"/><text x="426" y="110">dominant (violett)</text>' +
        '<rect x="400" y="126" width="18" height="18" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '"/><text x="426" y="140">heterozygot (violett)</text>' +
        '<rect x="400" y="156" width="18" height="18" fill="' + FIG.surface + '" stroke="' + FIG.muted + '"/><text x="426" y="170">rezessiv (weiß)</text>' +
      "</g>" +
      figText(320, 262, "Phänotyp: 3 violett : 1 weiß", 13, FIG.ink, "middle", 700) +
      figText(320, 284, "Genotyp: 1 AA : 2 Aa : 1 aa", 12, FIG.muted, "middle"),
      "Kreuzungsschema Aa × Aa: Die vier Felder zeigen die möglichen Genotypen."
    );
  }

  function figPedigree() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      figText(70, 40, "I", 13, FIG.muted, "middle", 700) +
      figText(70, 118, "II", 13, FIG.muted, "middle", 700) +
      figText(70, 200, "III", 13, FIG.muted, "middle", 700) +
      '<rect x="250" y="22" width="38" height="38" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2.5"/>' +
      '<circle cx="350" cy="41" r="19" fill="' + FIG.redSoft + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      '<path d="M288 41h43M331 41h0" stroke="' + FIG.ink + '" stroke-width="2"/>' +
      '<path d="M300 60v24M300 84h-100M300 84h100M200 84v18M400 84v18" stroke="' + FIG.ink + '" stroke-width="2"/>' +
      '<rect x="181" y="102" width="38" height="38" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2.5"/>' +
      '<circle cx="300" cy="121" r="19" fill="' + FIG.red + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      '<rect x="381" y="102" width="38" height="38" fill="' + FIG.redSoft + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      '<path d="M200 140v26M200 166h-60M200 166h60M300 140v26M300 166h-40M300 166h80" stroke="' + FIG.ink + '" stroke-width="2"/>' +
      '<rect x="121" y="184" width="38" height="38" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2.5"/>' +
      '<circle cx="220" cy="203" r="19" fill="' + FIG.redSoft + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      '<rect x="261" y="184" width="38" height="38" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2.5"/>' +
      '<circle cx="360" cy="203" r="19" fill="' + FIG.red + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      '<g font-family="Inter, sans-serif" font-size="12" fill="' + FIG.muted + '">' +
        '<rect x="446" y="88" width="18" height="18" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2"/><text x="472" y="102">männlich</text>' +
        '<circle cx="455" cy="130" r="9" fill="#fff" stroke="' + FIG.ink + '" stroke-width="2"/><text x="472" y="135">weiblich</text>' +
        '<circle cx="455" cy="162" r="9" fill="' + FIG.red + '"/><text x="472" y="167">betroffen</text>' +
      "</g>" +
      figText(320, 258, "Gesunde Eltern, betroffenes Kind → rezessiver Erbgang.", 12, FIG.ink, "middle", 600) +
      figText(320, 280, "Die Auswertung beginnt immer bei den Eltern und ihren Kindern.", 11, FIG.muted, "middle"),
      "Stammbaum mit drei Generationen: Quadrate sind männlich, Kreise weiblich, gefüllte Symbole betroffen."
    );
  }

  function figSelection() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<rect x="40" y="70" width="240" height="150" fill="#efe6d4" stroke="' + FIG.line + '" stroke-width="2"/>' +
      '<rect x="356" y="70" width="240" height="150" fill="#5c5248" stroke="' + FIG.ink + '" stroke-width="2"/>' +
      '<g><ellipse cx="112" cy="132" rx="18" ry="12" fill="#f6efdf" stroke="' + FIG.amber + '" stroke-width="2"/><path d="M94 132h-12M130 132h12M104 120l-8-10M120 120l8-10M104 144l-8 10M120 144l8 10" stroke="' + FIG.amber + '" stroke-width="1.6"/></g>' +
      '<g><ellipse cx="202" cy="176" rx="18" ry="12" fill="#2f2a25" stroke="#111" stroke-width="2"/><path d="M184 176h-12M220 176h12M194 164l-8-10M210 164l8-10M194 188l-8 10M210 188l8 10" stroke="#111" stroke-width="1.6"/></g>' +
      '<g><ellipse cx="436" cy="128" rx="18" ry="12" fill="#f6efdf" stroke="' + FIG.amber + '" stroke-width="2"/><path d="M418 128h-12M454 128h12M428 116l-8-10M444 116l8-10M428 140l-8 10M444 140l8 10" stroke="' + FIG.amber + '" stroke-width="1.6"/></g>' +
      '<g><ellipse cx="524" cy="178" rx="18" ry="12" fill="#2f2a25" stroke="#111" stroke-width="2"/><path d="M506 178h-12M542 178h12M516 166l-8-10M532 166l8-10M516 190l-8 10M532 190l8 10" stroke="#111" stroke-width="1.6"/></g>' +
      figText(160, 52, "helle Rinde", 13, FIG.ink, "middle", 700) +
      figText(476, 52, "dunkle Rinde", 13, FIG.ink, "middle", 700) +
      figText(160, 100, "heller Käfer ist getarnt", 11, "#1f6b3a", "middle", 600) +
      figText(160, 210, "dunkler Käfer wird gefressen", 11, FIG.red, "middle", 600) +
      figText(476, 100, "heller Käfer wird gefressen", 11, "#ffb4a9", "middle", 600) +
      figText(476, 210, "dunkler Käfer ist getarnt", 11, "#c9f0a8", "middle", 600) +
      figText(320, 258, "Selektion verschiebt die Häufigkeit der Merkmale in der Population.", 12, FIG.ink, "middle", 600),
      "Natürliche Selektion am Beispiel von Käfern auf heller und dunkler Rinde."
    );
  }

  function figHomology() {
    const bone = function (x, y, w, h, fill, angle) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + FIG.ink + '" stroke-width="1.4" transform="rotate(' + angle + " " + (x + w / 2) + " " + (y + h / 2) + ')"/>';
    };
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      bone(96, 60, 18, 74, FIG.green, 8) + bone(82, 138, 12, 58, FIG.purple, -14) + bone(108, 138, 12, 58, FIG.amber, 14) +
      '<g fill="' + FIG.red + '" stroke="' + FIG.ink + '" stroke-width="1"><circle cx="84" cy="208" r="5"/><circle cx="96" cy="212" r="5"/><circle cx="108" cy="208" r="5"/><circle cx="120" cy="212" r="5"/></g>' +
      bone(246, 60, 18, 74, FIG.green, -6) + bone(232, 138, 12, 58, FIG.purple, -24) + bone(258, 138, 12, 58, FIG.amber, 24) +
      '<path d="M218 186q30 34 62 14 22-14 8-44" stroke="' + FIG.red + '" stroke-width="1.4" fill="' + FIG.redSoft + '"/>' +
      bone(390, 70, 16, 64, FIG.green, 4) + bone(376, 138, 11, 44, FIG.purple, -18) + bone(400, 138, 11, 44, FIG.amber, 18) +
      '<path d="M362 178q28 30 62 12" stroke="' + FIG.red + '" stroke-width="10" stroke-linecap="round" fill="none" opacity=".5"/>' +
      bone(536, 66, 16, 70, FIG.green, 0) + bone(524, 140, 10, 46, FIG.purple, -10) + bone(544, 140, 10, 46, FIG.amber, 10) +
      '<path d="M512 182q26 20 58 4" stroke="' + FIG.red + '" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      figText(108, 246, "Mensch", 12, FIG.ink, "middle", 700) + figText(258, 246, "Fledermaus", 12, FIG.ink, "middle", 700) +
      figText(398, 246, "Wal", 12, FIG.ink, "middle", 700) + figText(546, 246, "Vogel", 12, FIG.ink, "middle", 700) +
      '<g font-family="Inter, sans-serif" font-size="10" fill="' + FIG.muted + '"><rect x="220" y="270" width="12" height="12" fill="' + FIG.green + '"/><text x="238" y="280">Oberarm</text><rect x="306" y="270" width="12" height="12" fill="' + FIG.purple + '"/><text x="324" y="280">Elle</text><rect x="370" y="270" width="12" height="12" fill="' + FIG.amber + '"/><text x="388" y="280">Speiche</text><rect x="452" y="270" width="12" height="12" fill="' + FIG.red + '"/><text x="470" y="280">Hand/Finger</text></g>' +
      figText(320, 40, "Gleicher Grundbau, verschiedene Funktion", 13, FIG.ink, "middle", 700),
      "Homologe Gliedmaßen von Mensch, Fledermaus, Wal und Vogel: gleicher Grundbau, verschiedene Funktion."
    );
  }

  function figHumanEvolution() {
    const skull = function (cx, cy, r, jaw) {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 1.15) + '" fill="#f7f3ec" stroke="' + FIG.ink + '" stroke-width="2"/>' +
        '<path d="M' + (cx - r * 0.55) + ' ' + (cy + r * 0.65) + 'q' + (r * 0.55) + ' ' + jaw + ' ' + (r * 1.1) + ' 0" fill="none" stroke="' + FIG.ink + '" stroke-width="2"/>' +
        '<circle cx="' + (cx - r * 0.32) + '" cy="' + (cy - r * 0.12) + '" r="' + Math.max(2.5, r * 0.1) + '" fill="' + FIG.ink + '"/>' +
        '<circle cx="' + (cx + r * 0.32) + '" cy="' + (cy - r * 0.12) + '" r="' + Math.max(2.5, r * 0.1) + '" fill="' + FIG.ink + '"/>';
    };
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      skull(82, 120, 30, 16) + skull(198, 116, 34, 16) + skull(318, 112, 38, 18) + skull(442, 106, 42, 20) + skull(570, 100, 46, 18) +
      '<path d="M40 224h560" stroke="' + FIG.line + '" stroke-width="2"/><path d="m594 218 10 6-10 6" fill="' + FIG.muted + '"/>' +
      figText(82, 190, "Australopithecus", 10, FIG.muted, "middle", 600) + figText(82, 204, "vor 3,5 Mio.", 10, FIG.muted, "middle") +
      figText(198, 190, "H. habilis", 10, FIG.muted, "middle", 600) + figText(198, 204, "vor 2 Mio.", 10, FIG.muted, "middle") +
      figText(318, 190, "H. erectus", 10, FIG.muted, "middle", 600) + figText(318, 204, "vor 1 Mio.", 10, FIG.muted, "middle") +
      figText(442, 190, "Neandertaler", 10, FIG.muted, "middle", 600) + figText(442, 204, "vor 100.000", 10, FIG.muted, "middle") +
      figText(570, 190, "H. sapiens", 10, FIG.muted, "middle", 600) + figText(570, 204, "heute", 10, FIG.muted, "middle") +
      figText(320, 258, "Gehirnvolumen und Werkzeuge nehmen zu – der Stammbaum bleibt verzweigt.", 12, FIG.ink, "middle", 600) +
      figText(320, 280, "Keine lineare Kette: Mehrere Menschenarten lebten gleichzeitig.", 11, FIG.muted, "middle"),
      "Entwicklung der Menschenschädel von Australopithecus bis Homo sapiens."
    );
  }

  function figImmune() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<rect x="30" y="58" width="170" height="180" rx="16" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      '<path d="M62 58v180M92 58v180M122 58v180M152 58v180" stroke="' + FIG.green + '" stroke-width="2" opacity=".45"/>' +
      '<g fill="' + FIG.purple + '"><circle cx="78" cy="96" r="6"/><circle cx="138" cy="150" r="6"/><circle cx="100" cy="204" r="6"/></g>' +
      figText(115, 262, "Haut und Schleimhaut", 11, FIG.green, "middle", 600) +
      '<path d="M210 148h36" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m240 141 9 7-9 7" fill="' + FIG.muted + '"/>' +
      '<circle cx="310" cy="148" r="46" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2.5"/>' +
      '<circle cx="296" cy="140" r="10" fill="' + FIG.purple + '"/><circle cx="322" cy="156" r="9" fill="' + FIG.purple + '"/>' +
      figText(310, 218, "Fresszelle", 11, FIG.amber, "middle", 600) +
      '<path d="M362 148h34" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m390 141 9 7-9 7" fill="' + FIG.muted + '"/>' +
      '<circle cx="458" cy="148" r="40" fill="' + FIG.blueSoft + '" stroke="' + FIG.blue + '" stroke-width="2.5"/>' +
      '<circle cx="458" cy="148" r="15" fill="' + FIG.blue + '" opacity=".75"/>' +
      '<g stroke="' + FIG.blue + '" stroke-width="3" fill="none"><path d="M492 118l16-18M492 178l16 18M498 148h22"/></g>' +
      '<g fill="' + FIG.blue + '"><path d="M516 92l8-8 4 10 10-4-4 10 10 4-10 4 4 10-10-4-4 10-8-8z" opacity=".7"/></g>' +
      figText(458, 218, "B-Zelle bildet Antikörper", 11, FIG.blue, "middle", 600) +
      figText(320, 34, "Angeborene und erworbene Abwehr greifen ineinander.", 13, FIG.ink, "middle", 700) +
      figText(320, 278, "Barriere → Fresszelle → spezifische Antikörper", 11, FIG.muted, "middle"),
      "Immunabwehr: Hautbarriere, Fresszelle und B-Zelle mit Antikörpern."
    );
  }

  function figAntibody() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<path d="M320 236V150M320 150 260 70M320 150 380 70" stroke="' + FIG.blue + '" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<path d="M260 70l-14-12M380 70l14-12" stroke="' + FIG.blue + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M232 48l28 14-14 20-24-18z" fill="' + FIG.red + '" stroke="' + FIG.ink + '" stroke-width="1.4"/>' +
      '<path d="M408 48l-28 14 14 20 24-18z" fill="' + FIG.red + '" stroke="' + FIG.ink + '" stroke-width="1.4"/>' +
      '<path d="M300 236h40" stroke="' + FIG.blue + '" stroke-width="8" stroke-linecap="round"/>' +
      figText(320, 270, "Antikörper (Y-Form)", 12, FIG.blue, "middle", 700) +
      figText(210, 40, "Antigen", 12, FIG.red, "middle", 700) +
      figText(430, 40, "Antigen", 12, FIG.red, "middle", 700) +
      figText(470, 150, "Schlüssel-Schloss-", 12, FIG.ink, "middle", 600) +
      figText(470, 168, "Prinzip", 12, FIG.ink, "middle", 600) +
      figText(130, 150, "Y-förmiges Protein", 12, FIG.ink, "middle", 600) +
      figText(130, 168, "der Plasmazelle", 12, FIG.muted, "middle") +
      figText(320, 292, "Antikörper binden nur an das passende Antigen.", 11, FIG.muted, "middle"),
      "Antikörper mit zwei Bindungsstellen, die passende Antigene nach dem Schlüssel-Schloss-Prinzip binden."
    );
  }

  function figNeuron() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<g stroke="' + FIG.blue + '" stroke-width="4" fill="none" stroke-linecap="round">' +
        '<path d="M126 150 54 96M126 150 44 150M126 150 58 204M126 150 92 62M126 150 100 238"/>' +
        '<path d="M54 96 34 82M44 150 22 146M58 204 38 220M92 62 82 42M100 238 92 260"/>' +
      "</g>" +
      '<circle cx="146" cy="150" r="30" fill="' + FIG.blueSoft + '" stroke="' + FIG.blue + '" stroke-width="3"/>' +
      '<circle cx="146" cy="150" r="11" fill="' + FIG.blue + '" opacity=".7"/>' +
      '<path d="M176 150h58" stroke="' + FIG.blue + '" stroke-width="6"/>' +
      '<g fill="#fff" stroke="' + FIG.amber + '" stroke-width="2.5"><rect x="240" y="136" width="58" height="28" rx="14"/><rect x="308" y="136" width="58" height="28" rx="14"/><rect x="376" y="136" width="58" height="28" rx="14"/></g>' +
      '<path d="M298 150h10M366 150h10M434 150h10" stroke="' + FIG.blue + '" stroke-width="6"/>' +
      '<path d="M444 150h96M540 150l-18-22M540 150l-18 22M540 150l-8 26" stroke="' + FIG.blue + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<g fill="' + FIG.amber + '"><circle cx="516" cy="128" r="5"/><circle cx="524" cy="172" r="5"/><circle cx="536" cy="180" r="5"/></g>' +
      figText(146, 108, "Soma", 11, FIG.blue, "middle", 600) +
      figText(70, 72, "Dendriten", 11, FIG.blue, "middle", 600) +
      figText(340, 118, "Axon mit Myelinscheide", 11, FIG.amber, "middle", 600) +
      figText(560, 128, "Synapsen", 11, FIG.blue, "middle", 600) +
      figText(320, 250, "Die Erregung läuft vom Dendriten über das Axon zur Synapse.", 12, FIG.ink, "middle", 600) +
      figText(320, 274, "Myelin beschleunigt die Leitung – wie eine Isolierung am Kabel.", 11, FIG.muted, "middle"),
      "Aufbau eines Neurons mit Dendriten, Soma, myelinisiertem Axon und Synapsen."
    );
  }

  function figSynapse() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<path d="M40 76q60-26 120 0v148q-60 26-120 0z" fill="' + FIG.blueSoft + '" stroke="' + FIG.blue + '" stroke-width="2.5"/>' +
      '<g fill="' + FIG.amber + '" stroke="' + FIG.ink + '" stroke-width="1"><circle cx="82" cy="120" r="9"/><circle cx="116" cy="104" r="9"/><circle cx="122" cy="152" r="9"/><circle cx="80" cy="176" r="9"/></g>' +
      '<path d="M160 150h22M160 180h22M160 120h22" stroke="' + FIG.amber + '" stroke-width="2.5"/>' +
      '<path d="M240 50v200" stroke="' + FIG.muted + '" stroke-width="2" stroke-dasharray="5 5"/>' +
      '<path d="M300 50v200" stroke="' + FIG.green + '" stroke-width="4"/>' +
      '<g fill="' + FIG.amber + '"><circle cx="206" cy="112" r="6"/><circle cx="220" cy="140" r="6"/><circle cx="206" cy="168" r="6"/><circle cx="224" cy="190" r="6"/></g>' +
      '<g fill="' + FIG.green + '" stroke="' + FIG.green + '"><rect x="288" y="104" width="24" height="10" rx="4"/><rect x="288" y="138" width="24" height="10" rx="4"/><rect x="288" y="172" width="24" height="10" rx="4"/></g>' +
      '<path d="M312 109q18 8 0 16M312 143q18 8 0 16M312 177q18 8 0 16" stroke="' + FIG.green + '" stroke-width="2" fill="none"/>' +
      figText(110, 246, "präsynaptisch", 12, FIG.blue, "middle", 600) +
      figText(270, 274, "synaptischer Spalt", 11, FIG.muted, "middle", 600) +
      figText(380, 246, "postsynaptisch", 12, FIG.green, "middle", 600) +
      figText(320, 32, "Chemische Synapse", 14, FIG.ink, "middle", 700) +
      figText(470, 112, "Vesikel mit", 11, FIG.amber, "middle", 600) +
      figText(470, 128, "Neurotransmitter", 11, FIG.amber, "middle", 600) +
      figText(470, 166, "Rezeptoren", 11, FIG.green, "middle", 600) +
      figText(470, 182, "der Zielzelle", 11, FIG.green, "middle", 600),
      "Chemische Synapse: Vesikel setzen Neurotransmitter in den synaptischen Spalt frei."
    );
  }

  function figFeedback() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<rect x="230" y="34" width="180" height="58" rx="13" fill="' + FIG.blueSoft + '" stroke="' + FIG.blue + '" stroke-width="2.5"/>' +
      figText(320, 58, "Bauchspeicheldrüse", 12, FIG.blue, "middle", 700) + figText(320, 76, "misst den Blutzucker", 10, FIG.muted, "middle") +
      '<rect x="440" y="120" width="160" height="58" rx="13" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      figText(520, 144, "Insulin", 12, FIG.green, "middle", 700) + figText(520, 162, "wird freigesetzt", 10, FIG.muted, "middle") +
      '<rect x="230" y="208" width="180" height="58" rx="13" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2.5"/>' +
      figText(320, 232, "Zellen nehmen Glukose auf", 11, FIG.amber, "middle", 700) + figText(320, 250, "Leber speichert Glykogen", 10, FIG.muted, "middle") +
      '<rect x="40" y="120" width="160" height="58" rx="13" fill="' + FIG.purpleSoft + '" stroke="' + FIG.purple + '" stroke-width="2.5"/>' +
      figText(120, 144, "Blutzucker sinkt", 12, FIG.purple, "middle", 700) + figText(120, 162, "Richtung Sollwert", 10, FIG.muted, "middle") +
      '<path d="M412 63h48v50" stroke="' + FIG.muted + '" stroke-width="2.4" fill="none"/><path d="m454 106 6 9 6-9" fill="' + FIG.muted + '"/>' +
      '<path d="M520 178v22h-80" stroke="' + FIG.muted + '" stroke-width="2.4" fill="none"/><path d="m446 194-9 6 9 6" fill="' + FIG.muted + '"/>' +
      '<path d="M230 237h-30v-50" stroke="' + FIG.muted + '" stroke-width="2.4" fill="none"/><path d="m194 194 6-9 6 9" fill="' + FIG.muted + '"/>' +
      '<path d="M200 120V63h24" stroke="' + FIG.muted + '" stroke-width="2.4" fill="none"/><path d="m218 57 9 6-9 6" fill="' + FIG.muted + '"/>' +
      '<circle cx="120" cy="200" r="3" fill="' + FIG.muted + '"/>' +
      figText(320, 292, "Negatives Feedback: Die Reaktion dämpft den auslösenden Reiz.", 11, FIG.muted, "middle"),
      "Regelkreis des Blutzuckers: Bauchspeicheldrüse, Insulin, Zellen und Absinken des Blutzuckers."
    );
  }

  function figFeedbackLoop() {
    return svgFig(
      '<rect x="0" y="0" width="640" height="300" fill="' + FIG.surface + '"/>' +
      '<rect x="34" y="112" width="128" height="62" rx="12" fill="' + FIG.amberSoft + '" stroke="' + FIG.amber + '" stroke-width="2.5"/>' +
      figText(98, 138, "Mahlzeit", 12, FIG.amber, "middle", 700) + figText(98, 156, "Glukose steigt", 10, FIG.muted, "middle") +
      '<rect x="196" y="112" width="118" height="62" rx="12" fill="' + FIG.redSoft + '" stroke="' + FIG.red + '" stroke-width="2.5"/>' +
      figText(255, 138, "Blutzucker ↑", 12, FIG.red, "middle", 700) + figText(255, 156, "Istwert > Soll", 10, FIG.muted, "middle") +
      '<rect x="348" y="112" width="118" height="62" rx="12" fill="' + FIG.greenSoft + '" stroke="' + FIG.green + '" stroke-width="2.5"/>' +
      figText(407, 138, "Insulin", 12, FIG.green, "middle", 700) + figText(407, 156, "wird ausgeschüttet", 10, FIG.muted, "middle") +
      '<rect x="500" y="112" width="106" height="62" rx="12" fill="' + FIG.blueSoft + '" stroke="' + FIG.blue + '" stroke-width="2.5"/>' +
      figText(553, 138, "Zellen", 12, FIG.blue, "middle", 700) + figText(553, 156, "nehmen auf", 10, FIG.muted, "middle") +
      '<path d="M164 143h26M320 143h22M470 143h24" stroke="' + FIG.muted + '" stroke-width="2.4"/><path d="m184 137 9 6-9 6M336 137 345 143l-9 6M488 137l9 6-9 6" fill="' + FIG.muted + '"/>' +
      '<path d="M553 180v34H255v26" stroke="' + FIG.purple + '" stroke-width="2.4" fill="none" stroke-dasharray="6 4"/><path d="m249 234 6-9 6 9" fill="' + FIG.purple + '"/>' +
      figText(404, 222, "Blutzucker sinkt", 12, FIG.purple, "middle", 700) +
      figText(404, 240, "Insulinausschüttung wird gestoppt", 10, FIG.muted, "middle") +
      figText(320, 272, "Sollwert ca. 90 mg/dl · Regelabweichung wird ausgeglichen", 11, FIG.ink, "middle", 600),
      "Blutzucker-Regelkreis: Mahlzeit erhöht den Wert, Insulin senkt ihn wieder."
    );
  }

  function figureHTML(kind) {
    switch (kind) {
      case "microscope": return figMicroscope();
      case "cell": return figCell();
      case "mitosis": return figMitosis();
      case "meiosis": return figMeiosis();
      case "dna": return figDna();
      case "protein": return figProtein();
      case "punnett": return figPunnett();
      case "pedigree": return figPedigree();
      case "selection": return figSelection();
      case "homology": return figHomology();
      case "human-evolution": return figHumanEvolution();
      case "immune": return figImmune();
      case "antibody": return figAntibody();
      case "neuron": return figNeuron();
      case "synapse": return figSynapse();
      case "feedback": return figFeedback();
      case "feedback-loop": return figFeedbackLoop();
      default: return "";
    }
  }


export function figure(kind) { return figureHTML(kind); }
