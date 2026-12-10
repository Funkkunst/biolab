# BioLab

Der Biologie-Stoff der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **11 Themen** – Zelle und Organellen, Mitose und Meiose, DNA und Gene, Mendelsche Regeln, Erbgänge, Selektion, Belege der Evolution, Immunsystem, Impfung und Antibiotika, Neuron und Synapse, Hormone und Regelkreise
- **22 Lektionen** mit Erklärungen, Definitionen, Abbildungen, Tabellen und Beispielen
- **55 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **5 Lernvideos** (4–5 Minuten) zu Zelle, Genetik, Evolution, Immunbiologie sowie Nerven & Hormonen – mit Grafiken, Sprecher und Musik von NoCopyrightSounds
- **3 Simulationen** – Zelllabor, Erbgangslabor, Nervenlabor
- **Prinzipiensammlung** mit 18 Regeln und Merksätzen
- **51 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Training** mit Schnellrunde, Bereichs-Training und Klassenarbeitssimulation (20 Fragen, 20 Minuten, Note)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js       # Themen, Lektionen, Quiz, Prinzipien, Glossar
assets/js/app.js        # Router, Quiz-Engine, Simulationen, Fortschritt
assets/js/labs.js       # gemeinsamer Lab-Netzwerk-Umschalter
serve.mjs               # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5509
```

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und deckt Zellbiologie, Genetik, Evolution, Immunbiologie sowie Nerven- und Hormonsystem ab. Je nach Bundesland können Schwerpunkte abweichen.

## Technik

Reines Vanilla-JS, keine Build-Tools, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.
