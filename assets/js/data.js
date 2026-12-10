/* =========================================================
   BioLab – Inhalte für Klasse 9 (G9)
   Zelle · Genetik · Evolution · Immunbiologie · Nerven & Hormone
   Alles statisch und lokal – keine API, keine Tracking-Dienste.
   ========================================================= */

window.BIOLOGIE = (function () {
  "use strict";

  const areas = {
    zelle: {
      id: "zelle",
      name: "Zelle",
      color: "#237a44",
      soft: "#e7f4ea",
      desc: "Zellen, Organellen und Zellteilung",
      span: "Mikroskop · Organellen · Mitose",
      icon: "cell"
    },
    genetik: {
      id: "genetik",
      name: "Genetik",
      color: "#6a3cc4",
      soft: "#efe9fb",
      desc: "DNA, Gene und Vererbung",
      span: "DNA · Mendel · Erbgänge",
      icon: "dna"
    },
    evolution: {
      id: "evolution",
      name: "Evolution",
      color: "#8a5c0d",
      soft: "#fbf1dd",
      desc: "Selektion, Belege und Humanevolution",
      span: "Variation · Auslese · Artbildung",
      icon: "leaf"
    },
    immun: {
      id: "immun",
      name: "Immunbiologie",
      color: "#a93226",
      soft: "#fbe9e7",
      desc: "Abwehr, Impfung und Allergien",
      span: "Antikörper · Gedächtnis · Schutz",
      icon: "shield"
    },
    nerven: {
      id: "nerven",
      name: "Nerven & Hormone",
      color: "#1f6390",
      soft: "#e6f1f8",
      desc: "Neuronen, Synapsen und Regelkreise",
      span: "Reiz · Botenstoff · Regelkreis",
      icon: "neuron"
    }
  };

  const topics = [
    /* ================= ZELLE ================= */
    {
      id: "zelle-bau",
      area: "zelle",
      title: "Die Zelle und ihre Organellen",
      short: "Was macht eine Zelle lebendig? Aufbau, Organellen und der Blick durchs Mikroskop.",
      intro: "Jedes Lebewesen besteht aus Zellen – vom Bakterium bis zum Menschen. Du lernst, wie du Zellen sichtbar machst, welche Aufgaben die Organellen haben und worin sich Tier- und Pflanzenzellen unterscheiden.",
      minutes: 26,
      level: 1,
      icon: "cell",
      goals: [
        "den Aufbau einer Zelle beschreiben",
        "die wichtigsten Organellen und ihre Aufgaben nennen",
        "Tier- und Pflanzenzelle vergleichen",
        "die Vergrößerung eines Mikroskops berechnen"
      ],
      merksatz: "Die Zelle ist die kleinste lebende Einheit. Ihre Organellen arbeiten arbeitsteilig – wie die Abteilungen eines Betriebs.",
      lessons: [
        {
          id: "mikroskop",
          title: "Zellen sichtbar machen",
          minutes: 12,
          blocks: [
            { t: "p", text: "Zellen sind so klein, dass du sie mit bloßem Auge nicht erkennen kannst. Eine menschliche Eizelle ist etwa 0,1 mm groß, eine Hautzelle nur rund 0,02 mm. Erst das Mikroskop macht diese Welt zugänglich. Mit einem Lichtmikroskop lassen sich Zellen bis etwa 0,2 µm auflösen – ein Elektronenmikroskop schafft sogar einzelne Moleküle." },
            { t: "def", term: "Zelle", text: "Die Zelle ist die kleinste selbstständig lebensfähige Einheit aller Lebewesen. Sie besitzt einen eigenen Stoffwechsel, kann sich teilen und reagiert auf Reize." },
            { t: "p", text: "Beim Mikroskopieren entsteht das Bild durch zwei Linsen: das Okular am Auge und das Objektiv direkt über dem Präparat. Die Gesamtvergrößerung ist das Produkt aus beiden. Ein 10-fach-Okular und ein 40-fach-Objektiv ergeben also eine 400-fache Vergrößerung." },
            { t: "formula", lines: ["V = V_Okular × V_Objektiv"], caption: "Gesamtvergrößerung eines Lichtmikroskops. 10 × 40 = 400." },
            { t: "example", title: "Vergrößerung berechnen", steps: ["Okular: 10-fach", "Objektiv: 40-fach", "V = 10 × 40", "V = 400"], result: "Das Präparat erscheint 400-mal größer als in Wirklichkeit." },
            { t: "list", items: ["Präparat dünn und flach anlegen, damit Licht hindurchgeht", "mit dem kleinsten Objektiv beginnen und scharf stellen", "erst grob, dann fein fokussieren", "Blende und Licht so einstellen, dass Kontraste sichtbar werden", "niemals mit Gewalt am Objektiv drehen"] },
            { t: "figure", kind: "microscope" },
            { t: "note", label: "Merke", text: "Die Vergrößerung sagt noch nichts über die Auflösung. Entscheidend ist, wie klein zwei Punkte sein dürfen, damit sie noch getrennt erscheinen." }
          ]
        },
        {
          id: "organellen",
          title: "Tier- und Pflanzenzelle",
          minutes: 14,
          blocks: [
            { t: "p", text: "Eine Zelle ist kein einfacher Beutel, sondern ein hoch organisierter Betrieb. Die Zellmembran grenzt sie nach außen ab, der Zellkern verwaltet die Erbinformation, und zahlreiche Organellen übernehmen jeweils eine klar umrissene Aufgabe." },
            { t: "def", term: "Organell", text: "Ein Organell ist ein abgegrenzter Bestandteil einer Zelle mit einer bestimmten Funktion – vergleichbar mit einem Organ im Körper." },
            { t: "figure", kind: "cell" },
            { t: "table", head: ["Organell", "Aufgabe"], rows: [["Zellkern", "enthält die DNA und steuert die Zellaktivitäten"], ["Mitochondrium", "Zellatmung: gewinnt Energie in Form von ATP"], ["Ribosom", "baut Proteine aus Aminosäuren zusammen"], ["Endoplasmatisches Retikulum", "Transport- und Produktionsnetz für Proteine und Lipide"], ["Golgi-Apparat", "verpackt und versendet Proteine"], ["Vakuole", "speichert Wasser und Stoffe, erzeugt Zellinnendruck"], ["Chloroplast", "Fotosynthese: wandelt Lichtenergie in Zucker um"], ["Zellwand", "stabilisiert die Pflanzenzelle aus Cellulose"]] },
            { t: "p", text: "Tier- und Pflanzenzellen haben viel gemeinsam: Zellmembran, Zellkern, Mitochondrien, Ribosomen, ER und Golgi. Der entscheidende Unterschied sind die Chloroplasten, die große Vakuole und die stabile Zellwand aus Cellulose – sie fehlen tierischen Zellen. Dafür besitzen Tierzellen Lysosomen und Zentriolen, die bei Pflanzenzellen fehlen oder anders aufgebaut sind." },
            { t: "list", items: ["Pflanzenzelle: Zellwand, Chloroplasten, große Zentralvakuole", "Tierzelle: keine Zellwand, keine Chloroplasten, kleine Vesikel", "beide: Zellkern, Mitochondrien, Ribosomen, ER, Golgi, Zellmembran", "Zellmembran ist selektiv permeabel – sie lässt nicht alles durch"] },
            { t: "note", label: "Merke", text: "Die Zellwand ist nicht dasselbe wie die Zellmembran: Die Membran ist die dünne, durchlässige Hülle, die Wand die feste Stützschicht außen." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Gesamtvergrößerung ergibt ein 10-fach-Okular mit einem 40-fach-Objektiv?", options: ["50-fach", "400-fach", "4-fach", "1000-fach"], a: 1, e: "V = 10 × 40 = 400. Die Vergrößerungen werden multipliziert, nicht addiert." },
        { q: "Welches Organell gewinnt durch Zellatmung Energie?", options: ["Chloroplast", "Zellkern", "Mitochondrium", "Vakuole"], a: 2, e: "Mitochondrien sind die „Kraftwerke“ der Zelle: Dort entsteht ATP aus Traubenzucker und Sauerstoff." },
        { q: "Was besitzt eine Pflanzenzelle, eine Tierzelle aber nicht?", options: ["Zellkern", "Mitochondrien", "Chloroplasten", "Ribosomen"], a: 2, e: "Chloroplasten für die Fotosynthese gibt es nur in Pflanzenzellen. Zellkern, Mitochondrien und Ribosomen haben beide." },
        { q: "Welche Aufgabe hat der Golgi-Apparat?", options: ["Er speichert die DNA", "Er verpackt und versendet Proteine", "Er baut Zellwände ab", "Er erzeugt ATP"], a: 1, e: "Der Golgi-Apparat modifiziert Proteine und packt sie in Vesikel, die in der Zelle oder nach außen transportiert werden." },
        { q: "Warum ist die Zellmembran „selektiv permeabel“?", options: ["Sie lässt alle Stoffe ungehindert durch", "Sie lässt nur bestimmte Stoffe durch", "Sie ist für Licht undurchlässig", "Sie besteht aus Cellulose"], a: 1, e: "Selektiv permeabel heißt: Die Membran wählt aus, welche Stoffe hinein- und hinausgelangen." }
      ]
    },
    {
      id: "zellteilung",
      area: "zelle",
      title: "Mitose und Meiose",
      short: "Wie Zellen sich teilen: Wachstum, Regeneration und die Entstehung von Geschlechtszellen.",
      intro: "Ohne Zellteilung gäbe es kein Wachstum, keine Heilung und keine Fortpflanzung. Mitose und Meiose sehen ähnlich aus, haben aber völlig verschiedene Ergebnisse – und genau das ist die wichtigste Prüfungsfrage.",
      minutes: 28,
      level: 2,
      icon: "cell",
      goals: [
        "die Phasen der Mitose beschreiben",
        "Mitose und Meiose vergleichen",
        "den Unterschied zwischen diploid und haploid erklären",
        "die Bedeutung der Rekombination verstehen"
      ],
      merksatz: "Mitose: aus einer Zelle werden zwei gleiche. Meiose: aus einer Zelle werden vier verschiedene mit halbem Chromosomensatz.",
      lessons: [
        {
          id: "mitose",
          title: "Mitose – Zellen vermehren sich",
          minutes: 14,
          blocks: [
            { t: "p", text: "Wenn du wächst, eine Wunde heilst oder ein Blatt nachwächst, entstehen neue Zellen durch Mitose. Dabei wird das Erbgut vorher verdoppelt und anschließend gleichmäßig auf zwei Tochterzellen verteilt." },
            { t: "def", term: "Mitose", text: "Die Mitose ist eine Kernteilung, bei der aus einer Zelle zwei genetisch identische Tochterzellen mit demselben Chromosomensatz entstehen." },
            { t: "list", items: ["Interphase: Die DNA wird verdoppelt, die Zelle wächst.", "Prophase: Chromosomen verdichten sich, die Kernhülle löst sich auf.", "Metaphase: Die Chromosomen ordnen sich in der Äquatorialebene an.", "Anaphase: Die Schwesterchromatiden werden zu den Polen gezogen.", "Telophase: Neue Kernhüllen bilden sich, die Zelle teilt sich."] },
            { t: "figure", kind: "mitosis" },
            { t: "p", text: "Der Mensch besitzt 46 Chromosomen in seinen Körperzellen – 23 Paare, je eines von der Mutter und eines vom Vater. Diese Zahl nennt man diploid (2n). Nach der Mitose hat jede Tochterzelle wieder 46 Chromosomen, denn vor der Teilung wurde jede DNA verdoppelt." },
            { t: "note", label: "Merke", text: "Mitose ist die Grundlage von Wachstum, Regeneration und ungeschlechtlicher Vermehrung. Das Ergebnis sind zwei diploide, genetisch identische Zellen." }
          ]
        },
        {
          id: "meiose",
          title: "Meiose – Geschlechtszellen entstehen",
          minutes: 14,
          blocks: [
            { t: "p", text: "Bei der geschlechtlichen Fortpflanzung müssen Ei- und Samenzelle jeweils nur den halben Chromosomensatz enthalten. Sonst hätte das Kind doppelt so viele Chromosomen wie die Eltern. Die Meiose halbiert den Satz – und sorgt zusätzlich für genetische Vielfalt." },
            { t: "def", term: "Meiose", text: "Die Meiose ist die Reifeteilung, bei der aus einer diploiden Zelle vier haploide Geschlechtszellen entstehen. Sie besteht aus zwei Teilungen." },
            { t: "figure", kind: "meiosis" },
            { t: "p", text: "In der ersten Reifeteilung werden die homologen Chromosomenpaare getrennt. Dabei können die Chromosomenabschnitte zwischen den Partnern ausgetauscht werden – das Crossing-over. In der zweiten Reifeteilung werden die Schwesterchromatiden getrennt, ähnlich wie bei der Mitose." },
            { t: "table", head: ["", "Mitose", "Meiose"], rows: [["Ergebnis", "2 Zellen", "4 Zellen"], ["Chromosomensatz", "diploid (2n)", "haploid (n)"], ["genetisch", "identisch", "verschieden"], ["Rekombination", "nein", "ja, durch Crossing-over"], ["Vorkommen", "Körperzellen", "Keimzellen"]] },
            { t: "list", items: ["Beim Mann entstehen vier Spermien.", "Bei der Frau entsteht eine Eizelle und drei Polkörperchen.", "Die haploide Zahl des Menschen ist 23.", "Befruchtung stellt den diploiden Satz von 46 wieder her.", "Crossing-over und zufällige Verteilung erzeugen Vielfalt."] },
            { t: "note", label: "Merke", text: "Meiose ist kein „doppelter Zufall“, sondern ein präziser Mechanismus: erst Trennung der homologen Paare, dann Trennung der Chromatiden." }
          ]
        }
      ],
      quiz: [
        { q: "Wie viele Chromosomen hat eine menschliche Körperzelle?", options: ["23", "46", "92", "12"], a: 1, e: "Körperzellen sind diploid: 23 Chromosomenpaare, also 46 Chromosomen." },
        { q: "Was ist das Ergebnis der Meiose?", options: ["Zwei identische diploide Zellen", "Vier haploide Zellen", "Eine diploide Zelle", "Zwei haploide Zellen"], a: 1, e: "Die Meiose besteht aus zwei Teilungen und ergibt vier haploide Geschlechtszellen." },
        { q: "In welcher Phase der Mitose werden die Chromatiden zu den Polen gezogen?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], a: 2, e: "In der Anaphase verkürzen sich die Spindelfasern und ziehen die Schwesterchromatiden auseinander." },
        { q: "Was bewirkt ein Crossing-over?", options: ["Die Verdopplung der DNA", "Den Austausch von Chromosomenabschnitten", "Die Teilung der Zellwand", "Die Bildung von Ribosomen"], a: 1, e: "Beim Crossing-over tauschen homologe Chromosomen Abschnitte aus. Dadurch entstehen neue Genkombinationen." },
        { q: "Warum ist die Meiose für die genetische Vielfalt wichtig?", options: ["Sie verdoppelt die Chromosomenzahl", "Sie mischt Erbanlagen durch Rekombination neu", "Sie verhindert Mutationen", "Sie macht alle Zellen gleich"], a: 1, e: "Durch Crossing-over und die zufällige Verteilung der Chromosomen entstehen viele verschiedene Kombinationen." }
      ]
    },

    /* ================= GENETIK ================= */
    {
      id: "dna-gene",
      area: "genetik",
      title: "DNA, Gene und Proteine",
      short: "Der Bauplan des Lebens: Doppelhelix, Basenpaarung und der Weg vom Gen zum Protein.",
      intro: "Die DNA ist der Speicher für alle Erbinformationen. Du lernst ihren Aufbau, wie die Basen zueinanderpassen und wie aus einem Gen ein Protein entsteht, das im Körper eine Aufgabe übernimmt.",
      minutes: 28,
      level: 1,
      icon: "dna",
      goals: [
        "den Aufbau der DNA beschreiben",
        "die Basenpaarung erklären",
        "Transkription und Translation unterscheiden",
        "die Bedeutung von Genen für Merkmale verstehen"
      ],
      merksatz: "Die DNA ist eine Doppelhelix. A paart mit T, G mit C – und je drei Basen ergeben eine Aminosäure.",
      lessons: [
        {
          id: "dna-bau",
          title: "Der Bau der DNA",
          minutes: 13,
          blocks: [
            { t: "p", text: "Die DNA (Desoxyribonukleinsäure) ist ein langes, fadenförmiges Molekül. Zwei Stränge winden sich umeinander zur berühmten Doppelhelix. 1953 beschrieben James Watson und Francis Crick dieses Modell – auf der Grundlage von Röntgenaufnahmen, die Rosalind Franklin erstellt hatte." },
            { t: "def", term: "DNA", text: "Die DNA ist der Träger der Erbinformation. Sie besteht aus zwei antiparallelen Strängen aus Nukleotiden, die über Wasserstoffbrücken zwischen den Basen verbunden sind." },
            { t: "p", text: "Ein Nukleotid setzt sich aus drei Bausteinen zusammen: einem Phosphatrest, dem Zucker Desoxyribose und einer von vier Basen. Die Basen heißen Adenin (A), Thymin (T), Guanin (G) und Cytosin (C). Die Reihenfolge dieser Basen ist die eigentliche Information – wie Buchstaben in einem Text." },
            { t: "list", items: ["A paart immer mit T (zwei Wasserstoffbrücken).", "G paart immer mit C (drei Wasserstoffbrücken).", "Die Stränge laufen antiparallel, also in entgegengesetzter Richtung.", "Die Basenfolge eines Strangs legt die des anderen fest.", "Im Zellkern liegt die DNA als Chromatin vor, verpackt mit Histonen."] },
            { t: "figure", kind: "dna" },
            { t: "example", title: "Gegenstrang ergänzen", steps: ["Gegeben: A – T – T – G – C", "A paart mit T", "T paart mit A", "T paart mit A", "G paart mit C", "C paart mit G"], result: "Der Gegenstrang lautet T – A – A – C – G." },
            { t: "note", label: "Merke", text: "Die Basenpaarung ist der Grund, warum sich die DNA vor jeder Zellteilung exakt kopieren lässt: Jeder Strang dient als Vorlage für einen neuen." }
          ]
        },
        {
          id: "gen-protein",
          title: "Vom Gen zum Protein",
          minutes: 15,
          blocks: [
            { t: "p", text: "Ein Gen ist ein Abschnitt der DNA, der die Information für ein Protein oder eine funktionelle RNA enthält. Proteine sind die eigentlichen Arbeiter der Zelle: Sie wirken als Enzyme, Baustoffe, Transportmoleküle oder Botenstoffe. Ob du braune oder blaue Augen hast, hängt letztlich davon ab, welche Proteine in deinen Zellen gebaut werden." },
            { t: "def", term: "Gen", text: "Ein Gen ist ein Abschnitt der DNA, der die Bauanleitung für ein Protein oder eine RNA enthält. Die Position eines Gens im Chromosom nennt man Genort (Locus)." },
            { t: "p", text: "Der Weg vom Gen zum Protein führt über zwei Schritte. Zuerst wird im Zellkern eine Abschrift der DNA hergestellt: die mRNA. Dieser Vorgang heißt Transkription. Danach wird die mRNA am Ribosom in eine Kette aus Aminosäuren übersetzt – die Translation." },
            { t: "list", items: ["Transkription: RNA-Polymerase liest den codogenen Strang ab.", "In der mRNA ersetzt Uracil (U) das Thymin (T).", "Translation: Das Ribosom liest die mRNA in Dreiergruppen (Codons).", "Jedes Codon steht für eine Aminosäure.", "Die tRNA bringt die passende Aminosäure zum Ribosom."] },
            { t: "figure", kind: "protein" },
            { t: "example", title: "Ein Codon lesen", steps: ["mRNA-Abschnitt: AUG – GCA – UUU", "AUG codiert Methionin (Start)", "GCA codiert Alanin", "UUU codiert Phenylalanin"], result: "Die Aminosäuresequenz beginnt mit Methionin–Alanin–Phenylalanin." },
            { t: "note", label: "Merke", text: "Der genetische Code ist nahezu bei allen Lebewesen gleich. Deshalb kann ein Bakterium ein menschliches Gen ablesen – ein starkes Argument für die gemeinsame Abstammung." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Base paart in der DNA mit Adenin?", options: ["Guanin", "Cytosin", "Thymin", "Uracil"], a: 2, e: "Adenin bildet mit Thymin zwei Wasserstoffbrücken. Uracil kommt nur in der RNA vor." },
        { q: "Aus welchen drei Bausteinen besteht ein Nukleotid?", options: ["Zucker, Phosphat, Base", "Aminosäure, Wasser, Salz", "Base, Ribosom, Enzym", "Zucker, Protein, Fett"], a: 0, e: "Ein Nukleotid besteht aus Desoxyribose, einem Phosphatrest und einer der vier Basen." },
        { q: "Wo findet die Transkription statt?", options: ["Am Ribosom", "Im Zellkern", "In den Mitochondrien", "Im Golgi-Apparat"], a: 1, e: "Die DNA liegt im Zellkern. Dort wird sie in mRNA umgeschrieben." },
        { q: "Wie viele Basen bilden ein Codon?", options: ["1", "2", "3", "4"], a: 2, e: "Drei Basen bilden ein Codon und stehen für eine Aminosäure." },
        { q: "Welche Aufgabe hat die tRNA?", options: ["Sie speichert die DNA", "Sie bringt Aminosäuren zum Ribosom", "Sie teilt die Zelle", "Sie bildet die Zellwand"], a: 1, e: "Die Transfer-RNA erkennt das Codon und liefert die passende Aminosäure an das Ribosom." }
      ]
    },
    {
      id: "mendel",
      area: "genetik",
      title: "Die Mendelschen Regeln",
      short: "Dominant, rezessiv und das Kreuzungsschema: So werden Merkmale vererbt.",
      intro: "Gregor Mendel züchtete Erbsen und entdeckte dabei die Grundregeln der Vererbung. Mit einem einfachen Kreuzungsschema kannst du vorhersagen, welche Merkmale die Nachkommen haben – und in welchem Verhältnis sie auftreten.",
      minutes: 26,
      level: 1,
      icon: "gene",
      goals: [
        "dominante und rezessive Allele unterscheiden",
        "Genotyp und Phänotyp auseinanderhalten",
        "ein Kreuzungsschema sicher ausfüllen",
        "die Spaltungsregel anwenden"
      ],
      merksatz: "Große Buchstaben stehen für dominante, kleine für rezessive Allele. Aa zeigt das dominante Merkmal, obwohl auch a vorhanden ist.",
      lessons: [
        {
          id: "dominant-rezessiv",
          title: "Dominant und rezessiv",
          minutes: 12,
          blocks: [
            { t: "p", text: "Mendel kreuzte reinerbige Erbsenpflanzen mit violett-blauen und weißen Blüten. Die erste Tochtergeneration war vollständig violett. Erst in der nächsten Generation tauchten wieder weiße Blüten auf – im Verhältnis 3 : 1. Daraus entwickelte er seine Regeln." },
            { t: "def", term: "Allel", text: "Ein Allel ist eine Variante eines Gens. Für ein Merkmal kann es mehrere Allele geben, zum Beispiel ein dominantes und ein rezessives." },
            { t: "list", items: ["Genotyp: die Kombination der Allele im Erbgut", "Phänotyp: das sichtbare Merkmal", "homozygot/reinerbig: beide Allele gleich (AA oder aa)", "heterozygot/mischerbig: zwei verschiedene Allele (Aa)", "dominant: setzt sich im Phänotyp durch (A)", "rezessiv: wird bei Heterozygotie überdeckt (a)"] },
            { t: "p", text: "Kreuzt man zwei reinerbige Eltern (AA und aa), so erhalten alle Nachkommen ein A und ein a. Sie sind heterozygot und sehen alle gleich aus – nämlich dominant. Das ist die erste Mendelsche Regel, die Uniformitätsregel." },
            { t: "figure", kind: "punnett" },
            { t: "example", title: "Reinerbig dominant × reinerbig rezessiv", steps: ["Eltern: AA (violett) × aa (weiß)", "Keimzellen: A und a", "Nachkommen: Aa, Aa, Aa, Aa", "Alle sind heterozygot und violett"], result: "Die F1-Generation ist uniform violett. Die Regel: AA × aa → 100 % Aa." },
            { t: "note", label: "Merke", text: "Rezessiv heißt nicht „schwach“. Ein rezessives Allel ist nur dann sichtbar, wenn kein dominantes Allel daneben liegt – also nur bei aa." }
          ]
        },
        {
          id: "kreuzungsschema",
          title: "Die Kreuzung im Quadrat",
          minutes: 14,
          blocks: [
            { t: "p", text: "Kreuzt man zwei heterozygote Pflanzen (Aa × Aa), entstehen vier mögliche Kombinationen: AA, Aa, Aa und aa. Drei davon zeigen das dominante Merkmal, eine das rezessive. Das ergibt das typische Verhältnis 3 : 1." },
            { t: "table", head: ["", "A", "a"], rows: [["A", "AA", "Aa"], ["a", "Aa", "aa"]] },
            { t: "p", text: "Im Kreuzungsschema stehen die Keimzellen der Eltern an den Rändern, in den Feldern die möglichen Nachkommen. Zähle die Phänotypen aus: AA und Aa sind violett, aa ist weiß. Also 3 violett : 1 weiß." },
            { t: "formula", lines: ["Aa × Aa → 1 AA : 2 Aa : 1 aa", "Phänotyp: 3 dominant : 1 rezessiv"], caption: "Zweite Mendelsche Regel (Spaltungsregel) für einen dominant-rezessiven Erbgang." },
            { t: "example", title: "Aa × Aa", steps: ["Keimzellen beider Eltern: A und a", "Vier Kombinationen: AA, Aa, Aa, aa", "Genotypen: 1 : 2 : 1", "Phänotypen: 3 violett : 1 weiß"], result: "25 % der Nachkommen sind reinerbig rezessiv und zeigen das Merkmal." },
            { t: "p", text: "Die dritte Regel, die Unabhängigkeitsregel, gilt für zwei Merkmale, deren Gene auf verschiedenen Chromosomen liegen. Dann werden die Anlagen unabhängig voneinander kombiniert – im dihybriden Fall entsteht das Verhältnis 9 : 3 : 3 : 1." },
            { t: "note", label: "Merke", text: "Das Kreuzungsschema zeigt Wahrscheinlichkeiten, keine Garantien. Bei vier Nachkommen kann das Verhältnis zufällig abweichen – erst bei vielen Nachkommen nähert es sich 3 : 1." }
          ]
        }
      ],
      quiz: [
        { q: "Was ist der Genotyp einer heterozygoten Pflanze?", options: ["AA", "Aa", "aa", "A"], a: 1, e: "Heterozygot bedeutet zwei verschiedene Allele: Aa." },
        { q: "Welches Verhältnis ergibt die Kreuzung Aa × Aa im Phänotyp?", options: ["1 : 1", "3 : 1", "9 : 3 : 3 : 1", "1 : 2 : 1"], a: 1, e: "Drei der vier Kombinationen zeigen das dominante Merkmal, eine das rezessive: 3 : 1." },
        { q: "Was bedeutet „rezessiv“?", options: ["Das Merkmal setzt sich immer durch", "Das Merkmal wird bei Heterozygotie überdeckt", "Das Merkmal tritt nur bei Jungen auf", "Das Merkmal ist immer krankhaft"], a: 1, e: "Rezessive Allele werden nur sichtbar, wenn kein dominantes Allel vorhanden ist." },
        { q: "Wie lautet die erste Mendelsche Regel?", options: ["Spaltungsregel", "Uniformitätsregel", "Unabhängigkeitsregel", "Regel der Dominanz"], a: 1, e: "Kreuzt man reinerbige Eltern, sind alle Nachkommen der F1-Generation gleich (uniform)." },
        { q: "Zwei reinerbige Eltern AA und aa werden gekreuzt. Wie sehen die Nachkommen aus?", options: ["Alle AA", "Alle aa", "Alle Aa", "Halb AA, halb aa"], a: 2, e: "Jedes Elternteil gibt ein Allel weiter. Alle Nachkommen erhalten A und a, sind also Aa." }
      ]
    },
    {
      id: "erbgaenge",
      area: "genetik",
      title: "Erbgänge, Stammbäume und Mutationen",
      short: "Vom Familienstammbaum zur Erbkrankheit: Wie Genetiker Vererbung entschlüsseln.",
      intro: "Nicht alle Merkmale folgen dem einfachen dominant-rezessiven Muster. Manche verschmelzen, manche liegen auf dem X-Chromosom, und manche entstehen durch Mutationen. Stammbäume helfen, den Erbgang zu erkennen.",
      minutes: 28,
      level: 2,
      icon: "gene",
      goals: [
        "einen Stammbaum lesen und beschriften",
        "intermediäre und kodominante Erbgänge erklären",
        "Mutationstypen unterscheiden",
        "den Erbgang einer Erbkrankheit bestimmen"
      ],
      merksatz: "Quadrat = Mann, Kreis = Frau, ausgefüllt = betroffen. Erst die Verteilung über Generationen verrät den Erbgang.",
      lessons: [
        {
          id: "stammbaum",
          title: "Stammbäume lesen",
          minutes: 13,
          blocks: [
            { t: "p", text: "Ein Stammbaum zeigt, wie ein Merkmal oder eine Krankheit durch eine Familie weitergegeben wird. Er ist das wichtigste Werkzeug der Humangenetik – und in Klassenarbeiten fast immer dabei." },
            { t: "def", term: "Stammbaum", text: "Ein Stammbaum ist ein Diagramm, das die Verwandtschaftsverhältnisse und die Merkmalsausprägung mehrerer Generationen darstellt." },
            { t: "list", items: ["Quadrat: männlich", "Kreis: weiblich", "ausgefüllt: Merkmal vorhanden", "leer: Merkmal nicht vorhanden", "waagerechte Linie: Partnerschaft", "senkrechte Linie: Nachkommen", "Generationen werden mit römischen Zahlen bezeichnet"] },
            { t: "figure", kind: "pedigree" },
            { t: "p", text: "Um den Erbgang zu bestimmen, prüfst du zuerst, ob das Merkmal in jeder Generation auftritt. Tritt es bei Eltern ohne Merkmal auf, ist es rezessiv. Sind nur Männer betroffen und kommt es nie von Vater zu Sohn, liegt es wahrscheinlich auf dem X-Chromosom." },
            { t: "example", title: "Rezessiv oder dominant?", steps: ["Gesunde Eltern haben ein betroffenes Kind.", "Das Merkmal muss bei beiden Eltern vorhanden, aber verdeckt sein.", "Also sind beide Eltern heterozygot (Aa).", "Das Merkmal ist rezessiv."], result: "Ein betroffenes Kind gesunder Eltern ist der klassische Hinweis auf einen rezessiven Erbgang." },
            { t: "note", label: "Merke", text: "Ein autosomal-rezessives Merkmal kann Generationen überspringen. Ein autosomal-dominantes Merkmal tritt meist in jeder Generation auf." }
          ]
        },
        {
          id: "mutationen",
          title: "Mutationen und Erbkrankheiten",
          minutes: 15,
          blocks: [
            { t: "p", text: "Mutationen sind Veränderungen der DNA. Sie entstehen spontan durch Kopierfehler oder durch Mutagene wie UV-Strahlung, radioaktive Strahlung und bestimmte Chemikalien. Die meisten Mutationen bleiben unbemerkt, manche verändern ein Merkmal – und einige lösen Krankheiten aus." },
            { t: "def", term: "Mutation", text: "Eine Mutation ist eine dauerhafte Veränderung der DNA-Sequenz. Sie kann einzelne Basen, Chromosomenabschnitte oder die Chromosomenzahl betreffen." },
            { t: "table", head: ["Typ", "Was verändert sich?", "Beispiel"], rows: [["Genmutation", "einzelne Basen oder kurze Abschnitte", "Sichelzellanämie, Mukoviszidose"], ["Chromosomenmutation", "Struktur eines Chromosoms", "Deletion, Duplikation"], ["Genommutation", "Anzahl der Chromosomen", "Trisomie 21"], ["Punktmutation", "eine einzelne Base", "Basenaustausch im Hämoglobin-Gen"]] },
            { t: "p", text: "Erbkrankheiten können autosomal oder gonosomal vererbt werden. Bei autosomal-rezessiven Krankheiten wie Mukoviszidose sind Eltern oft gesunde Träger. Bei X-chromosomalen Krankheiten wie Hämophilie sind Männer häufiger betroffen, weil sie nur ein X-Chromosom besitzen." },
            { t: "list", items: ["Mukoviszidose: autosomal rezessiv, zäher Schleim in Lunge und Bauchspeicheldrüse", "Sichelzellanämie: autosomal rezessiv, verformte rote Blutkörperchen", "Chorea Huntington: autosomal dominant, Nervenzellen sterben ab", "Hämophilie: X-chromosomal rezessiv, Blutgerinnung gestört", "Trisomie 21: drei Kopien von Chromosom 21"] },
            { t: "note", label: "Merke", text: "Mutationen sind nicht zielgerichtet. Sie entstehen zufällig – erst die Selektion entscheidet, ob sie sich in einer Population durchsetzen." }
          ]
        }
      ],
      quiz: [
        { q: "Wie wird ein männliches Familienmitglied im Stammbaum dargestellt?", options: ["Als Kreis", "Als Quadrat", "Als Dreieck", "Als Raute"], a: 1, e: "Quadrate stehen für männliche, Kreise für weibliche Personen." },
        { q: "Gesunde Eltern haben ein betroffenes Kind. Was deutet das an?", options: ["Dominanten Erbgang", "Rezessiven Erbgang", "Neue Mutation", "Geschlechtsgebundenen Erbgang"], a: 1, e: "Bei einem rezessiven Merkmal können beide Eltern Träger sein, ohne selbst betroffen zu sein." },
        { q: "Welche Krankheit ist X-chromosomal rezessiv?", options: ["Mukoviszidose", "Hämophilie", "Trisomie 21", "Chorea Huntington"], a: 1, e: "Die Bluterkrankheit Hämophilie liegt auf dem X-Chromosom und betrifft Männer häufiger." },
        { q: "Was ist eine Genommutation?", options: ["Eine einzelne Base wird ersetzt", "Ein Chromosomenabschnitt fehlt", "Die Chromosomenzahl verändert sich", "Ein Protein wird falsch gefaltet"], a: 2, e: "Bei einer Genommutation ändert sich die Anzahl ganzer Chromosomen, zum Beispiel bei Trisomie 21." },
        { q: "Warum sind Männer bei X-chromosomalen Erbkrankheiten häufiger betroffen?", options: ["Sie haben zwei X-Chromosomen", "Sie haben nur ein X-Chromosom", "Sie haben keine Chromosomen", "Das X-Chromosom fehlt bei ihnen"], a: 1, e: "Männer besitzen XY. Ein rezessives Allel auf dem einzigen X-Chromosom kann nicht durch ein gesundes Allel ausgeglichen werden." }
      ]
    },

    /* ================= EVOLUTION ================= */
    {
      id: "selektion",
      area: "evolution",
      title: "Darwin und die natürliche Selektion",
      short: "Warum gibt es so viele Arten? Variation, Konkurrenz und der Kampf ums Überleben.",
      intro: "Charles Darwin erklärte 1859, wie Arten sich verändern: Nicht durch einen Plan, sondern durch Auslese. Wer besser angepasst ist, hat mehr Nachkommen – und gibt seine Merkmale weiter.",
      minutes: 26,
      level: 1,
      icon: "leaf",
      goals: [
        "die Grundlagen der Selektion erklären",
        "Variation und Anpassung unterscheiden",
        "Beispiele für Selektion im Alltag nennen",
        "Missverständnisse über Evolution erkennen"
      ],
      merksatz: "Nicht der Stärkste überlebt, sondern der, der sich am erfolgreichsten fortpflanzt.",
      lessons: [
        {
          id: "variation-auslese",
          title: "Variation und Auslese",
          minutes: 13,
          blocks: [
            { t: "p", text: "Darwin beobachtete auf den Galápagos-Inseln Finken mit sehr unterschiedlichen Schnäbeln. Jede Insel hatte andere Nahrung, und jede Finkenart war an ihre Nahrung angepasst. Daraus entwickelte er die Theorie der natürlichen Selektion." },
            { t: "def", term: "Natürliche Selektion", text: "Natürliche Selektion ist die unterschiedliche Fortpflanzung von Individuen aufgrund erblicher Merkmale. Individuen, die besser an ihre Umwelt angepasst sind, hinterlassen im Mittel mehr Nachkommen." },
            { t: "list", items: ["Variation: Individuen einer Art sind unterschiedlich.", "Überproduktion: Es entstehen mehr Nachkommen, als überleben können.", "Konkurrenz: Nahrung, Platz und Partner sind begrenzt.", "Auslese: Wer besser angepasst ist, überlebt und pflanzt sich fort.", "Vererbung: Vorteilhafte Merkmale werden weitergegeben."] },
            { t: "figure", kind: "selection" },
            { t: "p", text: "Ein wichtiges Beispiel ist der Birkenspanner. Vor der Industrialisierung waren helle Falter auf hellen Birkenstämmen getarnt. Durch Ruß wurden die Stämme dunkel, und die dunklen Falter hatten einen Vorteil. Ihre Häufigkeit nahm zu – nicht weil sie sich aktiv veränderten, sondern weil sie weniger gefressen wurden." },
            { t: "note", label: "Merke", text: "Selektion wirkt auf den Phänotyp, verändert aber die Allelhäufigkeiten in der Population. Ein einzelnes Individuum evolviert nicht – Populationen tun es." }
          ]
        },
        {
          id: "anpassung-fitness",
          title: "Anpassung und Fitness",
          minutes: 13,
          blocks: [
            { t: "p", text: "Anpassung (Adaptation) ist das Ergebnis von Selektion über viele Generationen. Ein Merkmal ist dann eine Anpassung, wenn es die Überlebens- und Fortpflanzungschancen erhöht – und wenn es erblich ist." },
            { t: "def", term: "Fitness", text: "Fitness ist der Fortpflanzungserfolg eines Individuums im Verhältnis zu anderen. Sie wird nicht am Muskelumfang gemessen, sondern an der Zahl der Nachkommen, die selbst wieder Nachkommen haben." },
            { t: "table", head: ["Merkmal", "Vorteil", "Umwelt"], rows: [["dicker Schnabel", "harte Samen knacken", "trockene Inseln"], ["dünner Schnabel", "Insekten aus Spalten ziehen", "feuchte Inseln"], ["dunkle Fellfarbe", "Tarnung im Schatten", "dunkler Wald"], ["helle Fellfarbe", "Tarnung im Schnee", "Polarregion"], ["Resistenz gegen Antibiotika", "Überleben trotz Medikament", "Krankenhaus"]] },
            { t: "p", text: "Ein häufiges Missverständnis: Evolution führt nicht zwangsläufig zu „höheren“ oder „besseren“ Lebewesen. Sie ist keine Leiter, sondern ein verzweigter Baum. Anpassung ist immer relativ zur aktuellen Umwelt – ändert sich die Umwelt, kann ein Vorteil zum Nachteil werden." },
            { t: "list", items: ["Anpassung ist keine aktive Entscheidung des Individuums.", "Mutationen entstehen zufällig, Selektion wirkt gerichtet.", "Ein Merkmal kann neutral sein und trotzdem erhalten bleiben.", "Sexuelle Selektion kann Merkmale fördern, die beim Überleben hinderlich sind.", "Isolation verstärkt die Unterschiede zwischen Populationen."] },
            { t: "note", label: "Merke", text: "Fitness heißt Fortpflanzungserfolg. Ein Pfau mit prächtigem Gefieder ist vielleicht langsamer, aber attraktiver – und gibt dadurch mehr Gene weiter." }
          ]
        }
      ],
      quiz: [
        { q: "Was versteht man unter natürlicher Selektion?", options: ["Das gezielte Züchten durch Menschen", "Die unterschiedliche Fortpflanzung aufgrund erblicher Merkmale", "Das Aussterben aller schwachen Tiere", "Die Veränderung eines Individuums im Laufe seines Lebens"], a: 1, e: "Selektion bedeutet: Individuen mit vorteilhaften Merkmalen haben mehr Nachkommen." },
        { q: "Warum wurden dunkle Birkenspanner nach der Industrialisierung häufiger?", options: ["Sie veränderten ihre Farbe aktiv", "Sie waren auf dunklen Stämmen besser getarnt", "Sie fraßen mehr", "Sie waren größer"], a: 1, e: "Auf rußgeschwärzten Stämmen wurden dunkle Falter seltener gefressen und pflanzten sich häufiger fort." },
        { q: "Was bedeutet Fitness in der Evolution?", options: ["Muskelkraft", "Fortpflanzungserfolg", "Lebensdauer", "Körpergröße"], a: 1, e: "Fitness misst, wie viele fortpflanzungsfähige Nachkommen ein Individuum hinterlässt." },
        { q: "Welche Aussage über Mutationen ist richtig?", options: ["Sie entstehen gezielt zum Vorteil", "Sie sind immer schädlich", "Sie entstehen zufällig", "Sie betreffen nur Pflanzen"], a: 2, e: "Mutationen sind zufällig. Ob sie nützlich, neutral oder schädlich sind, entscheidet die Umwelt." },
        { q: "Warum ist Antibiotikaresistenz ein Beispiel für Selektion?", options: ["Bakterien lernen aus Erfahrung", "Resistente Bakterien überleben und vermehren sich", "Antibiotika erzeugen gezielt Resistenzen", "Alle Bakterien sterben sofort"], a: 1, e: "Zufällig resistente Bakterien überleben die Behandlung und geben ihre Resistenz weiter." }
      ]
    },
    {
      id: "belege",
      area: "evolution",
      title: "Belege und Humanevolution",
      short: "Fossilien, Homologien und DNA: Woran wir erkennen, dass Evolution stattgefunden hat.",
      intro: "Evolution ist keine Glaubensfrage: Fossilien, vergleichende Anatomie, Embryologie und Molekularbiologie liefern unabhängige Belege. Du lernst die wichtigsten davon kennen – und was sie über unsere eigene Herkunft verraten.",
      minutes: 28,
      level: 2,
      icon: "leaf",
      goals: [
        "Fossilien als Belege einordnen",
        "Homologie und Analogie unterscheiden",
        "molekulare Belege erklären",
        "die wichtigsten Stationen der Humanevolution nennen"
      ],
      merksatz: "Homologe Organe haben denselben Grundbau, analoge Organe dieselbe Funktion. Homologie verrät Verwandtschaft.",
      lessons: [
        {
          id: "belege-evolution",
          title: "Was Fossilien und Vergleich verraten",
          minutes: 14,
          blocks: [
            { t: "p", text: "Fossilien sind konservierte Überreste oder Abdrücke früherer Lebewesen. Sie zeigen, dass Arten sich im Laufe der Erdgeschichte verändert haben – und dass viele Arten heute nicht mehr existieren. Übergangsformen wie Archaeopteryx verbinden Merkmale verschiedener Gruppen: Federn und Flügel wie ein Vogel, Zähne und Knochenschwanz wie ein Dinosaurier." },
            { t: "def", term: "Homologie", text: "Homologe Organe haben denselben Grundbau und dieselbe embryonale Herkunft, können aber unterschiedliche Funktionen haben. Sie weisen auf einen gemeinsamen Vorfahren hin." },
            { t: "figure", kind: "homology" },
            { t: "table", head: ["Beleg", "Was er zeigt"], rows: [["Fossilien", "zeitliche Abfolge und Übergangsformen"], ["Homologie", "gemeinsamer Bauplan, gemeinsame Abstammung"], ["Analogie", "gleiche Funktion bei unterschiedlichem Bau"], ["rudimentäre Organe", "Reste früherer Funktionen"], ["Embryologie", "ähnliche frühe Entwicklungsstadien"], ["DNA-Vergleich", "Verwandtschaftsgrad über Sequenzähnlichkeit"], ["Biogeografie", "Verbreitung auf Inseln und Kontinenten"]] },
            { t: "p", text: "Analoge Organe wie der Flügel eines Vogels und der Flügel eines Insekts erfüllen dieselbe Funktion, sind aber völlig anders aufgebaut. Sie entstehen durch konvergente Evolution – ähnlicher Selektionsdruck, ähnliche Lösung, aber keine enge Verwandtschaft." },
            { t: "note", label: "Merke", text: "Homologie = gleicher Ursprung, verschiedene Funktion. Analogie = verschiedene Ursprünge, gleiche Funktion. Diese Unterscheidung ist eine beliebte Prüfungsfrage." }
          ]
        },
        {
          id: "humanevolution",
          title: "Vom gemeinsamen Vorfahren zum Homo sapiens",
          minutes: 14,
          blocks: [
            { t: "p", text: "Menschen sind keine Nachfahren heutiger Affen. Menschen und Schimpansen haben vielmehr einen gemeinsamen Vorfahren, der vor etwa sechs bis sieben Millionen Jahren lebte. Seitdem haben sich beide Linien getrennt weiterentwickelt." },
            { t: "def", term: "Humanevolution", text: "Humanevolution ist die stammesgeschichtliche Entwicklung des Menschen und seiner nächsten Verwandten innerhalb der Primaten." },
            { t: "table", head: ["Art", "Zeitraum", "Merkmale"], rows: [["Australopithecus afarensis", "vor ca. 3,9–2,9 Mio. Jahren", "aufrechter Gang, kleines Gehirn"], ["Homo habilis", "vor ca. 2,4–1,6 Mio. Jahren", "erste Steinwerkzeuge"], ["Homo erectus", "vor ca. 1,9–0,1 Mio. Jahren", "Feuer, große Wanderungen"], ["Homo neanderthalensis", "vor ca. 400.000–40.000 Jahren", "kräftiger Körper, Werkzeuge, Bestattungen"], ["Homo sapiens", "seit ca. 300.000 Jahren", "Sprache, Kunst, globale Ausbreitung"]] },
            { t: "figure", kind: "human-evolution" },
            { t: "p", text: "Wichtige Trends der Humanevolution sind der aufrechte Gang, die Vergrößerung des Gehirns, die freie Hand mit opponierbarem Daumen und die Entwicklung von Sprache und Kultur. Diese Merkmale entstanden nicht gleichzeitig und nicht geradlinig – der Stammbaum ist verzweigt, und mehrere Arten existierten parallel." },
            { t: "list", items: ["Der aufrechte Gang machte die Hände frei.", "Ein größeres Gehirn ermöglichte Werkzeuge und Sprache.", "Feuerkontrolle erweiterte Nahrung und Lebensraum.", "Homo sapiens wanderte aus Afrika in alle Kontinente aus.", "Neandertaler und moderne Menschen trafen aufeinander und vermischten sich."] },
            { t: "note", label: "Merke", text: "Die Evolution des Menschen ist keine Kette vom Affen zum Menschen. Sie ist ein verzweigter Stammbaum mit vielen Seitenlinien – einige davon sind ausgestorben." }
          ]
        }
      ],
      quiz: [
        { q: "Was sind homologe Organe?", options: ["Organe mit gleicher Funktion und unterschiedlichem Bau", "Organe mit gleichem Grundbau und unterschiedlicher Funktion", "Organe, die nicht mehr funktionieren", "Organe, die nur im Embryo vorkommen"], a: 1, e: "Homologe Organe stammen vom gleichen Grundbauplan ab, können aber unterschiedliche Aufgaben haben." },
        { q: "Was ist ein Beispiel für Analogie?", options: ["Menschlicher Arm und Affenarm", "Vogelflügel und Insektenflügel", "Walflosse und Menschenarm", "Katzenpfote und Fledermausflügel"], a: 1, e: "Vogel- und Insektenflügel erfüllen dieselbe Funktion, sind aber völlig unterschiedlich aufgebaut." },
        { q: "Was verrät ein Fossil wie Archaeopteryx?", options: ["Dass Vögel von Insekten abstammen", "Eine Übergangsform zwischen Dinosauriern und Vögeln", "Dass Fossilien immer vollständig sind", "Dass Evolution nicht stattfindet"], a: 1, e: "Archaeopteryx vereint Merkmale von Dinosauriern und Vögeln und belegt einen Übergang." },
        { q: "Wann trennten sich die Linien von Mensch und Schimpanse?", options: ["vor ca. 6–7 Millionen Jahren", "vor 300.000 Jahren", "vor 65 Millionen Jahren", "vor 10.000 Jahren"], a: 0, e: "Der gemeinsame Vorfahre lebte vor etwa sechs bis sieben Millionen Jahren." },
        { q: "Welche Aussage zur Humanevolution ist richtig?", options: ["Sie verlief geradlinig vom Affen zum Menschen", "Mehrere Menschenarten lebten zeitweise parallel", "Homo sapiens ist die einzige Menschenart, die je existierte", "Neandertaler waren keine Menschen"], a: 1, e: "Der Stammbaum ist verzweigt. Mehrere Arten wie Homo erectus und Neandertaler existierten gleichzeitig." }
      ]
    },

    /* ================= IMMUNBIOLOGIE ================= */
    {
      id: "immunsystem",
      area: "immun",
      title: "Das Immunsystem",
      short: "Wie der Körper sich gegen Krankheitserreger wehrt – angeboren und erworben.",
      intro: "Jeden Tag treffen wir auf Viren, Bakterien und Pilze. Das Immunsystem hält die meisten davon fern. Es arbeitet in zwei Etagen: einer schnellen, unspezifischen Abwehr und einer lernfähigen, spezifischen Antwort.",
      minutes: 27,
      level: 1,
      icon: "shield",
      goals: [
        "die angeborene Abwehr beschreiben",
        "die erworbene Immunantwort erklären",
        "Antigene und Antikörper unterscheiden",
        "die Rolle von Gedächtniszellen verstehen"
      ],
      merksatz: "Angeboren heißt schnell und unspezifisch. Erworben heißt langsam beim ersten Mal – aber danach mit Gedächtnis.",
      lessons: [
        {
          id: "angeboren",
          title: "Die angeborene Abwehr",
          minutes: 13,
          blocks: [
            { t: "p", text: "Die angeborene Immunabwehr ist von Geburt an vorhanden und reagiert innerhalb von Minuten. Sie erkennt nicht den einzelnen Erreger, sondern allgemeine Gefahrensignale – etwa Bestandteile von Bakterienwänden oder geschädigte Zellen." },
            { t: "def", term: "Angeborene Immunität", text: "Die angeborene Immunität ist eine unspezifische, schnell wirkende Abwehr. Sie besteht aus mechanischen Barrieren, chemischen Abwehrstoffen und Fresszellen." },
            { t: "list", items: ["Haut als mechanische Barriere", "Schleimhäute mit Flimmerhärchen", "Magensäure und Enzyme im Speichel", "Fresszellen (Makrophagen, Neutrophile)", "Natürliche Killerzellen", "Entzündung und Fieber als Reaktion auf Infektionen"] },
            { t: "figure", kind: "immune" },
            { t: "p", text: "Bei einer Entzündung weiten sich die Gefäße, die Durchblutung steigt, und Fresszellen wandern in das Gewebe ein. Das erklärt die typischen Zeichen Rötung, Wärme, Schwellung und Schmerz. Fieber ist eine gezielte Erhöhung der Körpertemperatur: Viele Erreger vermehren sich bei höheren Temperaturen schlechter, und die Immunzellen arbeiten schneller." },
            { t: "note", label: "Merke", text: "Die angeborene Abwehr ist unspezifisch: Sie behandelt viele Erreger ähnlich. Sie ist schnell, aber sie lernt nicht dazu." }
          ]
        },
        {
          id: "erworben",
          title: "Die erworbene Abwehr und Antikörper",
          minutes: 14,
          blocks: [
            { t: "p", text: "Die erworbene Immunantwort ist langsamer, dafür hochpräzise. Sie erkennt einzelne Antigene – also Strukturen auf der Oberfläche von Erregern – und bildet passende Antikörper. Beim ersten Kontakt dauert das mehrere Tage. Beim zweiten Kontakt geht es viel schneller, denn Gedächtniszellen sind bereits vorhanden." },
            { t: "def", term: "Antigen", text: "Ein Antigen ist eine Struktur, die vom Immunsystem als fremd erkannt wird und eine spezifische Immunantwort auslöst – zum Beispiel ein Protein auf der Hülle eines Virus." },
            { t: "def", term: "Antikörper", text: "Antikörper sind Y-förmige Proteine, die von Plasmazellen gebildet werden. Sie binden spezifisch an ein Antigen nach dem Schlüssel-Schloss-Prinzip." },
            { t: "figure", kind: "antibody" },
            { t: "p", text: "B-Lymphozyten tragen Rezeptoren, die zu einem bestimmten Antigen passen. Wird ein B-Lymphozyt aktiviert, vermehrt er sich und differenziert zu Plasmazellen, die Antikörper produzieren. Ein Teil wird zu Gedächtniszellen. T-Lymphozyten unterstützen die Aktivierung oder töten infizierte Körperzellen direkt ab." },
            { t: "table", head: ["Zelltyp", "Aufgabe"], rows: [["B-Lymphozyt", "erkennt Antigene und wird zur Plasmazelle"], ["Plasmazelle", "produziert Antikörper"], ["Gedächtniszelle", "ermöglicht eine schnelle Zweitantwort"], ["T-Helferzelle", "aktiviert B-Zellen und andere Immunzellen"], ["zytotoxische T-Zelle", "tötet infizierte Körperzellen ab"], ["Makrophage", "frisst Erreger und präsentiert Antigene"]] },
            { t: "note", label: "Merke", text: "Antikörper sind spezifisch: Ein Antikörper passt nur zu einem bestimmten Antigen. Genau deshalb dauert die erste Immunantwort so lange." }
          ]
        }
      ],
      quiz: [
        { q: "Welche Abwehr ist angeboren und unspezifisch?", options: ["Antikörper gegen Masern", "Fresszellen und Hautbarriere", "Gedächtniszellen", "Plasmazellen"], a: 1, e: "Haut, Schleimhäute und Fresszellen gehören zur angeborenen, unspezifischen Abwehr." },
        { q: "Welche Zellen produzieren Antikörper?", options: ["T-Helferzellen", "Plasmazellen", "Makrophagen", "Rote Blutkörperchen"], a: 1, e: "Aktivierte B-Lymphozyten differenzieren zu Plasmazellen, die Antikörper bilden." },
        { q: "Was ist ein Antigen?", options: ["Ein Antikörper", "Eine fremde Struktur, die eine Immunantwort auslöst", "Ein weißes Blutkörperchen", "Ein Enzym im Magen"], a: 1, e: "Antigene sind Strukturen auf Erregern oder fremden Zellen, die das Immunsystem erkennt." },
        { q: "Warum verläuft die zweite Infektion mit demselben Erreger meist milder?", options: ["Der Erreger ist dann schwächer", "Gedächtniszellen reagieren schneller", "Die Haut ist dann dicker", "Antibiotika wirken besser"], a: 1, e: "Gedächtniszellen erkennen den Erreger sofort und starten eine schnelle, starke Immunantwort." },
        { q: "Welche Aufgabe haben zytotoxische T-Zellen?", options: ["Sie produzieren Antikörper", "Sie töten infizierte Körperzellen ab", "Sie bilden die Hautbarriere", "Sie verdauen Nahrung"], a: 1, e: "Zytotoxische T-Zellen erkennen infizierte oder entartete Zellen und zerstören sie." }
      ]
    },
    {
      id: "impfung",
      area: "immun",
      title: "Impfung, Antibiotika und Allergien",
      short: "Wie Impfungen schützen, warum Antibiotika nicht gegen Viren helfen und was bei Allergien passiert.",
      intro: "Impfen nutzt das Gedächtnis des Immunsystems. Antibiotika bekämpfen Bakterien, aber keine Viren. Und manchmal reagiert die Abwehr auf Harmloses – dann spricht man von einer Allergie.",
      minutes: 26,
      level: 2,
      icon: "shield",
      goals: [
        "aktive und passive Immunisierung unterscheiden",
        "die Wirkung von Antibiotika erklären",
        "die Entstehung von Resistenzen verstehen",
        "Allergien und Autoimmunerkrankungen einordnen"
      ],
      merksatz: "Impfen trainiert die Abwehr, Antibiotika hemmen Bakterien – und Allergien sind eine übersteigerte Abwehr gegen Harmloses.",
      lessons: [
        {
          id: "impfung-antibiotika",
          title: "Impfen und Antibiotika",
          minutes: 14,
          blocks: [
            { t: "p", text: "Eine Impfung zeigt dem Immunsystem einen Erreger, ohne dass eine echte Krankheit ausbricht. Der Körper bildet Antikörper und Gedächtniszellen. Bei einem späteren Kontakt kann er den Erreger schnell abwehren." },
            { t: "def", term: "Aktive Immunisierung", text: "Bei der aktiven Immunisierung werden abgeschwächte oder abgetötete Erreger, Erregerbestandteile oder mRNA verabreicht. Der Körper bildet selbst Antikörper und Gedächtniszellen." },
            { t: "table", head: ["", "Aktive Impfung", "Passive Immunisierung"], rows: [["Was wird gegeben?", "Antigene oder mRNA", "fertige Antikörper"], ["Wer bildet Antikörper?", "der Körper selbst", "wird direkt zugeführt"], ["Schutz beginnt", "nach Tagen bis Wochen", "sofort"], ["Schutzdauer", "langfristig", "kurz, wenige Wochen"], ["Beispiel", "Masernimpfung", "Tetanus-Immunglobulin"]] },
            { t: "p", text: "Antibiotika wirken nur gegen Bakterien. Sie hemmen zum Beispiel den Aufbau der Bakterienzellwand oder die Proteinbiosynthese. Viren haben keinen eigenen Stoffwechsel und keine Zellwand – deshalb helfen Antibiotika bei einer Virusinfektion nicht. Wer sie unnötig einnimmt, fördert Resistenzen." },
            { t: "list", items: ["Antibiotika nur bei bakteriellen Infektionen einsetzen.", "Die verordnete Dosis und Dauer einhalten.", "Nicht ohne ärztliche Anweisung einnehmen.", "Resistenzen entstehen durch Selektion überlebender Bakterien.", "Herdenimmunität schützt auch Menschen, die nicht geimpft werden können."] },
            { t: "note", label: "Merke", text: "Antibiotika sind keine Grippemittel. Bei viralen Infektionen helfen sie nicht – sie schaden sogar, weil sie Resistenzen fördern." }
          ]
        },
        {
          id: "allergien",
          title: "Allergien und Autoimmunerkrankungen",
          minutes: 12,
          blocks: [
            { t: "p", text: "Normalerweise reagiert das Immunsystem nur auf gefährliche Erreger. Bei einer Allergie bekämpft es harmlose Stoffe wie Pollen, Hausstaub oder Nüsse. Diese Stoffe heißen Allergene. Die Reaktion kann von Niesen und Juckreiz bis zu Atemnot reichen." },
            { t: "def", term: "Allergie", text: "Eine Allergie ist eine übersteigerte, spezifische Immunreaktion gegen eigentlich harmlose Antigene. Sie wird oft durch IgE-Antikörper vermittelt." },
            { t: "p", text: "Beim ersten Kontakt mit einem Allergen bildet der Körper IgE-Antikörper, die sich an Mastzellen heften. Bei erneutem Kontakt setzen die Mastzellen Histamin frei. Das führt zu Rötung, Schwellung, Juckreiz und bei starken Reaktionen zu einem anaphylaktischen Schock." },
            { t: "def", term: "Autoimmunerkrankung", text: "Bei einer Autoimmunerkrankung richtet sich das Immunsystem gegen körpereigene Strukturen. Die Abwehr greift also den eigenen Körper an." },
            { t: "list", items: ["Typ-1-Diabetes: Immunsystem zerstört insulinbildende Zellen.", "Rheumatoide Arthritis: Entzündung der Gelenke.", "Multiple Sklerose: Angriff auf die Myelinscheiden der Nerven.", "Allergie Typ I: IgE-vermittelt, Histamin freisetzend.", "Hygiene-Hypothese: zu wenig Kontakt mit Erregern kann Allergien begünstigen."] },
            { t: "note", label: "Merke", text: "Allergie und Autoimmunerkrankung sind beides Fehlreaktionen – aber verschieden: Bei der Allergie greift das Immunsystem Fremdes an, bei Autoimmunität den eigenen Körper." }
          ]
        }
      ],
      quiz: [
        { q: "Was passiert bei einer aktiven Immunisierung?", options: ["Fertige Antikörper werden gespritzt", "Der Körper bildet selbst Antikörper und Gedächtniszellen", "Die Krankheit bricht immer aus", "Das Immunsystem wird abgeschaltet"], a: 1, e: "Bei der aktiven Impfung erkennt der Körper das Antigen und bildet eine eigene Immunantwort mit Gedächtnis." },
        { q: "Warum helfen Antibiotika nicht gegen Viren?", options: ["Viren sind zu groß", "Viren haben keinen eigenen Stoffwechsel, den Antibiotika angreifen", "Viren sind Bakterien", "Antibiotika wirken nur im Blut"], a: 1, e: "Antibiotika greifen bakterielle Strukturen an. Viren besitzen diese nicht." },
        { q: "Wie entstehen Antibiotikaresistenzen?", options: ["Bakterien lernen durch Beobachtung", "Zufällig resistente Bakterien überleben und vermehren sich", "Antibiotika verändern die DNA gezielt", "Menschen werden immun"], a: 1, e: "Resistente Bakterien haben einen Selektionsvorteil und geben ihre Resistenzgene weiter." },
        { q: "Was ist ein Allergen?", options: ["Ein Antikörper gegen Pollen", "Ein harmloser Stoff, der eine übersteigerte Immunreaktion auslöst", "Ein Bakterium, das Fieber auslöst", "Ein Medikament gegen Allergien"], a: 1, e: "Allergene sind eigentlich harmlose Antigene, auf die das Immunsystem überempfindlich reagiert." },
        { q: "Was kennzeichnet eine Autoimmunerkrankung?", options: ["Das Immunsystem greift körpereigene Strukturen an", "Das Immunsystem reagiert auf Pollen", "Bakterien werden resistent", "Antikörper fehlen vollständig"], a: 0, e: "Bei Autoimmunerkrankungen richtet sich die Abwehr gegen den eigenen Körper, zum Beispiel gegen Gelenke oder Nervenzellen." }
      ]
    },

    /* ================= NERVEN & HORMONE ================= */
    {
      id: "neuron",
      area: "nerven",
      title: "Neuron und Synapse",
      short: "Wie Nervenzellen Signale leiten und an der Synapse auf die nächste Zelle übertragen.",
      intro: "Nerven leiten Informationen in Bruchteilen von Sekunden. Möglich machen das spezialisierte Zellen mit langen Fortsätzen – und winzige Kontaktstellen, an denen chemische Botenstoffe die Übertragung übernehmen.",
      minutes: 27,
      level: 1,
      icon: "neuron",
      goals: [
        "den Aufbau eines Neurons beschreiben",
        "Ruhepotential und Aktionspotential erklären",
        "den Ablauf an einer Synapse schildern",
        "die Richtung der Erregungsleitung begründen"
      ],
      merksatz: "Im Neuron läuft das Signal elektrisch, an der Synapse wird es chemisch. Deshalb fließt die Erregung nur in eine Richtung.",
      lessons: [
        {
          id: "neuron-bau",
          title: "Der Bau eines Neurons",
          minutes: 13,
          blocks: [
            { t: "p", text: "Ein Neuron ist auf die Weiterleitung von Signalen spezialisiert. Dendriten nehmen Reize auf, das Soma bündelt sie, und das Axon leitet die Erregung über lange Strecken weiter. Manche Axone sind mit einer Myelinscheide umhüllt – das beschleunigt die Leitung." },
            { t: "def", term: "Neuron", text: "Ein Neuron ist eine Nervenzelle mit Dendriten, Zellkörper (Soma) und Axon. Sie leitet Erregungen und gibt sie über Synapsen an andere Zellen weiter." },
            { t: "figure", kind: "neuron" },
            { t: "list", items: ["Dendriten: nehmen Signale von anderen Zellen auf.", "Soma: Zellkörper mit Kern und Stoffwechsel.", "Axon: langer Fortsatz, der die Erregung weiterleitet.", "Myelinscheide: isolierende Hülle, beschleunigt die Leitung.", "Synapsen: Kontaktstellen zu anderen Zellen."] },
            { t: "p", text: "Im Ruhezustand ist das Innere eines Neurons negativ geladen, außen überwiegen positive Natriumionen. Dieses Ruhepotential beträgt etwa −70 mV. Es wird durch die Natrium-Kalium-Pumpe aufrechterhalten, die aktiv Ionen gegen ihren Konzentrationsgradienten transportiert." },
            { t: "formula", lines: ["Ruhepotential: ca. −70 mV", "Aktionspotential: bis ca. +30 mV"], caption: "Die Ladungsdifferenz entsteht durch ungleiche Ionenverteilung und die Natrium-Kalium-Pumpe." },
            { t: "note", label: "Merke", text: "Ein Reiz muss eine bestimmte Schwelle überschreiten, damit ein Aktionspotential entsteht. Darunter passiert nichts – das nennt man Alles-oder-nichts-Prinzip." }
          ]
        },
        {
          id: "synapse",
          title: "Die Synapse",
          minutes: 14,
          blocks: [
            { t: "p", text: "Neuronen berühren sich meist nicht direkt. Zwischen ihnen liegt der synaptische Spalt, der etwa 20 Nanometer breit ist. Hier wird das elektrische Signal in ein chemisches umgewandelt: Neurotransmitter werden ausgeschüttet und übertragen die Erregung auf die nächste Zelle." },
            { t: "def", term: "Synapse", text: "Eine Synapse ist eine Kontaktstelle zwischen einer Nervenzelle und einer anderen Zelle. Sie besteht aus der präsynaptischen Endigung, dem synaptischen Spalt und der postsynaptischen Membran." },
            { t: "figure", kind: "synapse" },
            { t: "list", items: ["Das Aktionspotential erreicht das synaptische Endknöpfchen.", "Calciumionen strömen ein.", "Vesikel verschmelzen mit der Membran und setzen Neurotransmitter frei.", "Die Botenstoffe binden an Rezeptoren der postsynaptischen Zelle.", "Ionenkanäle öffnen sich, ein neues elektrisches Signal entsteht.", "Enzyme oder Wiederaufnahme beenden das Signal."] },
            { t: "p", text: "Weil Neurotransmitter nur auf der postsynaptischen Seite Rezeptoren finden, kann die Erregung nur in eine Richtung weitergegeben werden. An der Synapse wird das Signal außerdem reguliert: Sie kann verstärken, abschwächen oder mehrere Signale summieren." },
            { t: "table", head: ["Stoff", "Wirkung"], rows: [["Acetylcholin", "erregt Muskeln und viele Neuronen"], ["Dopamin", "Belohnung, Bewegung, Motivation"], ["Serotonin", "Stimmung, Schlaf, Appetit"], ["GABA", "hemmt die Erregungsleitung"], ["Botulinumtoxin", "hemmt die Freisetzung von Acetylcholin"]] },
            { t: "note", label: "Merke", text: "An der Synapse wird das Signal chemisch. Deshalb sind Gifte und Medikamente, die dort ansetzen, besonders wirksam – sie können die Übertragung blockieren oder verstärken." }
          ]
        }
      ],
      quiz: [
        { q: "Welcher Teil des Neurons nimmt Signale auf?", options: ["Axon", "Dendrit", "Myelinscheide", "Synapsenspalt"], a: 1, e: "Dendriten sind die verzweigten Fortsätze, die Signale von anderen Zellen empfangen." },
        { q: "Wie hoch ist das Ruhepotential ungefähr?", options: ["+30 mV", "0 mV", "−70 mV", "−200 mV"], a: 2, e: "Im Ruhezustand ist das Zellinnere mit etwa −70 mV negativ geladen." },
        { q: "Was wird an einer chemischen Synapse freigesetzt?", options: ["Elektronen", "Neurotransmitter", "Antikörper", "Hormone aus der Schilddrüse"], a: 1, e: "Vesikel setzen Neurotransmitter in den synaptischen Spalt frei." },
        { q: "Warum läuft die Erregung an der Synapse nur in eine Richtung?", options: ["Weil das Axon zu kurz ist", "Weil nur die postsynaptische Seite Rezeptoren besitzt", "Weil keine Ionen fließen", "Weil die Myelinscheide blockiert"], a: 1, e: "Neurotransmitter finden nur auf der postsynaptischen Membran passende Rezeptoren." },
        { q: "Was bewirkt die Myelinscheide?", options: ["Sie hemmt alle Signale", "Sie beschleunigt die Erregungsleitung", "Sie bildet Neurotransmitter", "Sie speichert Erbinformation"], a: 1, e: "Die Myelinscheide isoliert das Axon und ermöglicht die schnelle saltatorische Erregungsleitung." }
      ]
    },
    {
      id: "hormone",
      area: "nerven",
      title: "Hormone und Regelkreise",
      short: "Botenstoffe im Blut, Blutzuckerregulation und das Prinzip der Gegenkopplung.",
      intro: "Hormone steuern Wachstum, Stoffwechsel, Stress und Fortpflanzung. Sie wirken langsamer als Nerven, dafür länger und im ganzen Körper. Am Beispiel des Blutzuckers lernst du, wie ein Regelkreis funktioniert.",
      minutes: 26,
      level: 2,
      icon: "neuron",
      goals: [
        "Hormone als Botenstoffe beschreiben",
        "Insulin und Glukagon vergleichen",
        "einen Regelkreis erklären",
        "Diabetes Typ 1 und Typ 2 unterscheiden"
      ],
      merksatz: "Ein Regelkreis misst den Istwert, vergleicht ihn mit dem Sollwert und korrigiert die Abweichung – meist durch Gegenkopplung.",
      lessons: [
        {
          id: "hormone-botenstoffe",
          title: "Hormone als Botenstoffe",
          minutes: 13,
          blocks: [
            { t: "p", text: "Hormone werden von endokrinen Drüsen ins Blut abgegeben und erreichen über den Blutkreislauf ihre Zielzellen. Dort binden sie an spezifische Rezeptoren – wie ein Schlüssel ins Schloss. Nur Zellen mit dem passenden Rezeptor reagieren." },
            { t: "def", term: "Hormon", text: "Ein Hormon ist ein Botenstoff, der in einer Drüse gebildet wird, über das Blut transportiert wird und in Zielzellen eine Reaktion auslöst." },
            { t: "table", head: ["Hormon", "Bildungsort", "Wirkung"], rows: [["Insulin", "Bauchspeicheldrüse", "senkt den Blutzucker"], ["Glukagon", "Bauchspeicheldrüse", "erhöht den Blutzucker"], ["Adrenalin", "Nebenniere", "Kampf- oder Fluchtreaktion"], ["Thyroxin", "Schilddrüse", "steigert den Stoffwechsel"], ["Testosteron", "Hoden", "männliche Geschlechtsmerkmale"], ["Östrogen", "Eierstöcke", "weibliche Geschlechtsmerkmale"], ["ADH", "Hypophyse", "fördert Wasseraufnahme in der Niere"]] },
            { t: "figure", kind: "feedback" },
            { t: "p", text: "Hormone wirken langsamer als Nervensignale, aber oft länger. Sie steuern Wachstum, Reifung, Stoffwechsel und Fortpflanzung. Viele Hormone werden selbst wieder durch übergeordnete Hormone reguliert – zum Beispiel die Schilddrüse durch die Hypophyse." },
            { t: "note", label: "Merke", text: "Hormone wirken nur auf Zellen mit dem passenden Rezeptor. Das erklärt, warum ein einziges Hormon im ganzen Körper nur bestimmte Organe beeinflusst." }
          ]
        },
        {
          id: "blutzucker",
          title: "Der Regelkreis Blutzucker",
          minutes: 13,
          blocks: [
            { t: "p", text: "Nach einer Mahlzeit steigt der Blutzucker. Die Bauchspeicheldrüse misst diesen Wert und schüttet Insulin aus. Insulin sorgt dafür, dass Glukose in die Zellen aufgenommen und in der Leber als Glykogen gespeichert wird. Der Blutzucker sinkt wieder." },
            { t: "def", term: "Regelkreis", text: "Ein Regelkreis ist ein System, das eine Größe mithilfe von Messfühlern, einem Regler und einem Stellglied konstant hält. Abweichungen vom Sollwert werden korrigiert." },
            { t: "figure", kind: "feedback-loop" },
            { t: "list", items: ["Sollwert: etwa 90 mg/dl Blutzucker", "Messfühler: Zellen der Bauchspeicheldrüse", "Regler: Insulin und Glukagon", "Stellglied: Leber, Muskeln, Fettgewebe", "Istwert: aktueller Blutzucker", "Störgröße: Nahrung, Sport, Stress"] },
            { t: "p", text: "Sinkt der Blutzucker, schüttet die Bauchspeicheldrüse Glukagon aus. Glukagon fördert den Abbau von Glykogen zu Glukose, die ins Blut abgegeben wird. Insulin und Glukagon wirken also entgegengesetzt – das ist das Prinzip der Gegenkopplung." },
            { t: "table", head: ["", "Diabetes Typ 1", "Diabetes Typ 2"], rows: [["Ursache", "Zerstörung der insulinbildenden Zellen", "Insulinresistenz der Zellen"], ["Beginn", "meist im Kindes- und Jugendalter", "meist im Erwachsenenalter"], ["Insulin", "fehlt", "vorhanden, wirkt aber schlecht"], ["Behandlung", "Insulin spritzen", "Bewegung, Ernährung, Medikamente"]] },
            { t: "note", label: "Merke", text: "Gegenkopplung heißt: Die Reaktion dämpft den ursprünglichen Reiz. Insulin senkt den Blutzucker – und ein niedriger Blutzucker stoppt die Insulinausschüttung." }
          ]
        }
      ],
      quiz: [
        { q: "Wo wird Insulin gebildet?", options: ["In der Schilddrüse", "In der Bauchspeicheldrüse", "In der Nebenniere", "In der Hypophyse"], a: 1, e: "Insulin entsteht in den Betazellen der Bauchspeicheldrüse." },
        { q: "Welche Wirkung hat Glukagon?", options: ["Es senkt den Blutzucker", "Es erhöht den Blutzucker", "Es hemmt die Verdauung", "Es steuert die Körpertemperatur"], a: 1, e: "Glukagon fördert den Glykogenabbau und gibt Glukose ins Blut ab." },
        { q: "Was ist ein Regelkreis?", options: ["Ein Kreislauf im Blut", "Ein System, das eine Größe über Messung und Korrektur konstant hält", "Eine Nervenbahn im Rückenmark", "Ein Hormon aus der Schilddrüse"], a: 1, e: "Ein Regelkreis vergleicht Ist- und Sollwert und korrigiert Abweichungen." },
        { q: "Was ist die Ursache von Diabetes Typ 1?", options: ["Die Zellen reagieren nicht mehr auf Insulin", "Die insulinbildenden Zellen werden zerstört", "Es wird zu viel Insulin gebildet", "Die Schilddrüse arbeitet zu schnell"], a: 1, e: "Beim Typ 1 zerstört das Immunsystem die Betazellen der Bauchspeicheldrüse. Insulin fehlt." },
        { q: "Was bedeutet Gegenkopplung?", options: ["Zwei Hormone verstärken sich gegenseitig", "Die Reaktion dämpft den ursprünglichen Reiz", "Der Regelkreis schaltet sich ab", "Hormone wirken nur lokal"], a: 1, e: "Bei der Gegenkopplung führt die Reaktion dazu, dass der auslösende Reiz abnimmt." }
      ]
    }
  ];

  /* ---------------- Prinzipien & Regeln ---------------- */

  const formulas = [
    { area: "zelle", name: "Zelltheorie", formula: "Alle Lebewesen bestehen aus Zellen.", vars: "Zelle = kleinste lebende Einheit", note: "Zellen entstehen immer aus bereits vorhandenen Zellen." },
    { area: "zelle", name: "Mikroskopische Vergrößerung", formula: "V = V_Okular × V_Objektiv", vars: "V: Gesamtvergrößerung", note: "10-fach-Okular und 40-fach-Objektiv ergeben 400-fach." },
    { area: "zelle", name: "Mitose", formula: "1 diploide Zelle → 2 diploide Zellen", vars: "2n: doppelter Chromosomensatz", note: "Ergebnis: genetisch identische Tochterzellen." },
    { area: "zelle", name: "Meiose", formula: "1 diploide Zelle → 4 haploide Zellen", vars: "n: einfacher Chromosomensatz", note: "Zwei Reifeteilungen; Crossing-over erzeugt Vielfalt." },

    { area: "genetik", name: "Basenpaarung", formula: "A – T, G – C", vars: "A: Adenin, T: Thymin, G: Guanin, C: Cytosin", note: "In der RNA ersetzt Uracil das Thymin." },
    { area: "genetik", name: "Genetischer Code", formula: "3 Basen = 1 Codon = 1 Aminosäure", vars: "Codon: Dreiergruppe der mRNA", note: "Der Code ist bei fast allen Lebewesen gleich." },
    { area: "genetik", name: "Uniformitätsregel", formula: "AA × aa → 100 % Aa", vars: "A: dominant, a: rezessiv", note: "Die F1-Generation ist uniform." },
    { area: "genetik", name: "Spaltungsregel", formula: "Aa × Aa → 3 : 1", vars: "Phänotyp-Verhältnis", note: "Genotypisch gilt 1 AA : 2 Aa : 1 aa." },
    { area: "genetik", name: "Unabhängigkeitsregel", formula: "AaBb × AaBb → 9 : 3 : 3 : 1", vars: "zwei Merkmale auf verschiedenen Chromosomen", note: "Gene werden unabhängig kombiniert." },

    { area: "evolution", name: "Natürliche Selektion", formula: "Variation + Auslese = Evolution", vars: "Variation: Unterschiede, Auslese: unterschiedlicher Fortpflanzungserfolg", note: "Selektion wirkt auf Populationen, nicht auf Individuen." },
    { area: "evolution", name: "Fitness", formula: "Fitness = Fortpflanzungserfolg", vars: "gemessen an überlebensfähigen Nachkommen", note: "Nicht Kraft oder Größe entscheiden, sondern Gene in der nächsten Generation." },
    { area: "evolution", name: "Homologie", formula: "gleicher Bauplan ≠ gleiche Funktion", vars: "Homologie: gemeinsamer Ursprung", note: "Analogie: gleiche Funktion, anderer Bauplan." },

    { area: "immun", name: "Antigen-Antikörper", formula: "Schlüssel – Schloss", vars: "Antigen: fremde Struktur, Antikörper: passendes Protein", note: "Die Bindung ist hochspezifisch." },
    { area: "immun", name: "Aktive Immunisierung", formula: "Antigen → Immunantwort → Gedächtnis", vars: "Impfung mit abgeschwächten Erregern oder mRNA", note: "Der Schutz baut sich über Tage bis Wochen auf." },
    { area: "immun", name: "Herdenimmunität", formula: "geschützte Population = geimpft + genesen", vars: "je ansteckender, desto höher muss die Quote sein", note: "Schützt auch Menschen, die nicht geimpft werden können." },

    { area: "nerven", name: "Ruhepotential", formula: "außen + / innen − (ca. −70 mV)", vars: "Natrium außen, Kalium innen", note: "Die Natrium-Kalium-Pumpe hält die Verteilung aufrecht." },
    { area: "nerven", name: "Aktionspotential", formula: "Schwelle → Depolarisation → Repolarisation", vars: "Alles-oder-nichts-Prinzip", note: "Die Stärke des Reizes codiert sich in der Frequenz, nicht in der Höhe." },
    { area: "nerven", name: "Regelkreis", formula: "Sollwert − Istwert = Regelabweichung", vars: "Messfühler, Regler, Stellglied", note: "Gegenkopplung verhindert, dass das System aufschaukelt." }
  ];

  /* ---------------- Glossar ---------------- */

  const glossary = [
    { t: "Aktionspotential", d: "Elektrisches Signal eines Neurons, das bei Überschreiten der Reizschwelle entsteht.", area: "nerven" },
    { t: "Allel", d: "Variante eines Gens, zum Beispiel dominant oder rezessiv.", area: "genetik" },
    { t: "Analogie", d: "Gleiche Funktion bei unterschiedlichem Bauplan, zum Beispiel Vogelflügel und Insektenflügel.", area: "evolution" },
    { t: "Antibiotikum", d: "Medikament, das Bakterien abtötet oder ihr Wachstum hemmt. Gegen Viren unwirksam.", area: "immun" },
    { t: "Antigen", d: "Struktur auf einem Erreger oder einer fremden Zelle, die eine Immunantwort auslöst.", area: "immun" },
    { t: "Antikörper", d: "Y-förmiges Protein der Plasmazellen, das spezifisch an ein Antigen bindet.", area: "immun" },
    { t: "Auslese", d: "Selektion: Individuen mit vorteilhaften Merkmalen pflanzen sich häufiger fort.", area: "evolution" },
    { t: "Autoimmunerkrankung", d: "Immunreaktion gegen körpereigene Strukturen, zum Beispiel Typ-1-Diabetes.", area: "immun" },
    { t: "Basenpaarung", d: "A paart mit T, G mit C. In der RNA ersetzt U das T.", area: "genetik" },
    { t: "Chloroplast", d: "Organell der Pflanzenzelle, in dem Fotosynthese stattfindet.", area: "zelle" },
    { t: "Chromosom", d: "Verpackte DNA mit Proteinen. Menschliche Körperzellen haben 46 Chromosomen.", area: "genetik" },
    { t: "Codon", d: "Dreiergruppe von Basen der mRNA, die für eine Aminosäure steht.", area: "genetik" },
    { t: "Crossing-over", d: "Austausch von Chromosomenabschnitten zwischen homologen Chromosomen in der Meiose.", area: "genetik" },
    { t: "diploid", d: "Doppelter Chromosomensatz (2n), zum Beispiel 46 Chromosomen beim Menschen.", area: "genetik" },
    { t: "DNA", d: "Desoxyribonukleinsäure, Träger der Erbinformation in Form einer Doppelhelix.", area: "genetik" },
    { t: "dominant", d: "Ein Allel, das sich im Phänotyp auch bei Heterozygotie durchsetzt.", area: "genetik" },
    { t: "Fitness", d: "Fortpflanzungserfolg eines Individuums im Verhältnis zu anderen.", area: "evolution" },
    { t: "Fossil", d: "Konservierter Überrest oder Abdruck eines früheren Lebewesens.", area: "evolution" },
    { t: "Gedächtniszelle", d: "Langlebige Immunzelle, die eine schnelle Reaktion bei erneutem Kontakt ermöglicht.", area: "immun" },
    { t: "Gen", d: "Abschnitt der DNA mit der Bauanleitung für ein Protein oder eine RNA.", area: "genetik" },
    { t: "Genotyp", d: "Die Kombination der Allele eines Lebewesens.", area: "genetik" },
    { t: "Glukagon", d: "Hormon der Bauchspeicheldrüse, das den Blutzucker erhöht.", area: "nerven" },
    { t: "haploid", d: "Einfacher Chromosomensatz (n), zum Beispiel 23 Chromosomen in menschlichen Keimzellen.", area: "genetik" },
    { t: "heterozygot", d: "Zwei verschiedene Allele für ein Merkmal (Aa).", area: "genetik" },
    { t: "homolog", d: "Organe mit gleichem Grundbau und gemeinsamer Herkunft, aber möglicherweise anderer Funktion.", area: "evolution" },
    { t: "homozygot", d: "Zwei gleiche Allele für ein Merkmal (AA oder aa).", area: "genetik" },
    { t: "Hormon", d: "Botenstoff einer Drüse, der über das Blut Zielzellen erreicht.", area: "nerven" },
    { t: "Immunisierung", d: "Aufbau einer Immunantwort durch Impfung oder überstandene Infektion.", area: "immun" },
    { t: "Insulin", d: "Hormon der Bauchspeicheldrüse, das den Blutzucker senkt.", area: "nerven" },
    { t: "Interphase", d: "Phase zwischen zwei Zellteilungen, in der die DNA verdoppelt wird.", area: "zelle" },
    { t: "Meiose", d: "Reifeteilung, bei der vier haploide Geschlechtszellen entstehen.", area: "zelle" },
    { t: "Mitochondrium", d: "Organell der Zellatmung, in dem ATP gebildet wird.", area: "zelle" },
    { t: "Mitose", d: "Kernteilung, bei der zwei genetisch identische diploide Zellen entstehen.", area: "zelle" },
    { t: "Mutation", d: "Dauerhafte Veränderung der DNA-Sequenz.", area: "genetik" },
    { t: "Myelinscheide", d: "Isolierende Hülle um Axone, die die Erregungsleitung beschleunigt.", area: "nerven" },
    { t: "Neurotransmitter", d: "Chemischer Botenstoff, der an einer Synapse die Erregung überträgt.", area: "nerven" },
    { t: "Organell", d: "Abgegrenzter Zellbestandteil mit einer bestimmten Funktion.", area: "zelle" },
    { t: "Phänotyp", d: "Das sichtbare Merkmal eines Lebewesens.", area: "genetik" },
    { t: "Plasmazelle", d: "Differenzierte B-Zelle, die Antikörper produziert.", area: "immun" },
    { t: "Regelkreis", d: "System, das eine Größe durch Messung und Korrektur konstant hält.", area: "nerven" },
    { t: "rezessiv", d: "Ein Allel, das nur bei Homozygotie im Phänotyp sichtbar wird.", area: "genetik" },
    { t: "Ribosom", d: "Zellbestandteil, an dem Proteine aus Aminosäuren aufgebaut werden.", area: "zelle" },
    { t: "Ruhepotential", d: "Ladungsdifferenz einer nicht erregten Nervenzelle, etwa −70 mV.", area: "nerven" },
    { t: "Selektion", d: "Unterschiedlicher Fortpflanzungserfolg aufgrund erblicher Merkmale.", area: "evolution" },
    { t: "Stammbaum", d: "Diagramm der Verwandtschaft und Merkmalsverteilung über Generationen.", area: "genetik" },
    { t: "Synapse", d: "Kontaktstelle zwischen Nervenzellen oder zwischen Nerv und Muskel.", area: "nerven" },
    { t: "Transkription", d: "Umschreiben der DNA in mRNA im Zellkern.", area: "genetik" },
    { t: "Translation", d: "Übersetzung der mRNA in eine Aminosäuresequenz am Ribosom.", area: "genetik" },
    { t: "Vakuole", d: "Speicherorganell der Pflanzenzelle, das Wasser und Stoffe enthält.", area: "zelle" },
    { t: "Zellmembran", d: "Selektiv durchlässige Hülle, die das Zellinnere abgrenzt.", area: "zelle" },
    { t: "Zellwand", d: "Feste Stützschicht aus Cellulose um pflanzliche Zellen.", area: "zelle" }
  ];

  const quotes = [
    { t: "Nichts in der Biologie ergibt Sinn – außer im Licht der Evolution.", s: "Theodosius Dobzhansky" },
    { t: "Die Zelle ist die kleinste lebende Einheit. Alles Weitere ist Arbeitsteilung.", s: "Zelltheorie" },
    { t: "Nicht der Stärkste überlebt, sondern der, der sich am besten fortpflanzt.", s: "Evolution in einem Satz" },
    { t: "Variation ist der Rohstoff, Selektion ist der Bildhauer.", s: "BioLab" },
    { t: "Das Immunsystem lernt durch Begegnung – Impfen ist organisierter Unterricht.", s: "Immunbiologie" }
  ];

  return {
    areas: areas,
    topics: topics,
    formulas: formulas,
    glossary: glossary,
    quotes: quotes
  };
})();
