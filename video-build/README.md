# BioLab – Lernvideos

Fünf Lernfilme (ca. 4–5 Minuten) für Klasse 9:

1. **Die Zelle** – Organellen, Tier- und Pflanzenzelle, Mitose und Meiose
2. **Genetik** – DNA, Proteinbiosynthese, Mendels Regeln, Stammbäume, CRISPR
3. **Evolution** – Selektion, Belege, Humanevolution, Artbildung
4. **Das Immunsystem** – angeborene und erworbene Abwehr, Impfung, Allergien
5. **Nerven und Hormone** – Neuron, Synapse, Reflexbogen, Regelkreise, Blutzucker

## Pipeline

```
data/videos.mjs             Drehbücher: Szenen, Sprechertext, Grafiken, Musik
scripts/figures.mjs         Grafiken aus der Website (SVG)
scripts/video-graphics.mjs  zusätzliche Video-Grafiken im 16:9-Format
scripts/tts.mjs             deutsche Sprecherstimme (Edge TTS, lokal/online)
scripts/build-projects.mjs  erzeugt projects/<id>/index.html + Timings
scripts/music.mjs           lädt NCS-Tracks und baut den Musikteppich
scripts/export-site.mjs     schreibt ../../assets/js/videos.js + Poster
projects/<id>/              vollständiges HyperFrames-Projekt
out/<id>.mp4                gerenderte Filme
```

## Sprecher erzeugen

```bash
node scripts/tts.mjs            # alle Filme
node scripts/tts.mjs zelle      # nur ein Film
```

Die Stimme ist `de-DE-KatjaNeural` (Edge TTS). Die MP3s liegen unter
`build/<id>/`, die Dauern in `vo-durations.json`.

## Projekte bauen

```bash
node scripts/build-projects.mjs
node scripts/music.mjs
```

## Rendern

```bash
cd projects/zelle
node "C:\Users\Belloccc\.config\opencode\skills\hyperframes\scripts\plugin-cli.mjs" \
  render --quality standard --crf 24 --max-bitrate 2M -o ../../out/zelle.mp4 .
```

## Website exportieren

```bash
node scripts/export-site.mjs
```

Kopiert die MP4s nach `../../assets/videos/`, erzeugt Poster und schreibt
`../../assets/js/videos.js` mit Kapiteln, Transkript und Musiknachweisen.

## Musik

Die Musik stammt von **NoCopyrightSounds (NCS)** und wird unter den
NCS-Lizenzbedingungen mit Namensnennung verwendet:

- NIVIRO – Flares
- Elektronomia – Breeze
- Lost Sky feat. Jex – Where We Started
- JJD – Adventure
- NIVIRO – The Guardian Of Angels
- Different Heaven – Safe And Sound

Die Nachweise stehen auf jeder Videoseite und auf der Endkarte im Film.
