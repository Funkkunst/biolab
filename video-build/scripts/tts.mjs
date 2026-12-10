import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const BUILD = path.join(ROOT, "build");
const only = process.argv[2] || "";
const VOICE = "de-DE-KatjaNeural";
const RATE = "+4%";

function duration(file) {
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  return Math.round(parseFloat(out.trim()) * 1000) / 1000;
}

for (const v of videos) {
  if (only && v.id !== only) continue;
  const dir = path.join(BUILD, v.id);
  fs.mkdirSync(dir, { recursive: true });
  console.log("\n##", v.id);
  const durs = [];
  for (const scene of v.scenes) {
    const file = path.join(dir, scene.id + ".mp3");
    if (!scene.narr) { durs.push({ id: scene.id, duration: 0 }); continue; }
    if (fs.existsSync(file) && fs.statSync(file).size > 6000) {
      const d = duration(file);
      durs.push({ id: scene.id, duration: d });
      console.log("  skip", scene.id, d.toFixed(2) + "s");
      continue;
    }
    let ok = false;
    for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
      const r = spawnSync("python", ["-m", "edge_tts", "--voice", VOICE, "--rate=" + RATE, "--text", scene.narr, "--write-media", file], { encoding: "utf8" });
      if (r.status === 0 && fs.existsSync(file) && fs.statSync(file).size > 6000) ok = true;
      else {
        console.log("  retry", scene.id, String(r.stderr || r.stdout || "").slice(0, 160));
        if (fs.existsSync(file)) fs.unlinkSync(file);
      }
    }
    if (!ok) throw new Error("TTS fehlgeschlagen: " + v.id + "/" + scene.id);
    const d = duration(file);
    durs.push({ id: scene.id, duration: d });
    console.log("  voice", scene.id, d.toFixed(2) + "s");
  }
  fs.writeFileSync(path.join(dir, "vo-durations.json"), JSON.stringify(durs, null, 2), "utf8");
  const total = durs.reduce((n, d) => n + d.duration, 0);
  console.log("  Stimme gesamt:", total.toFixed(1), "s · mit Pausen ca.", (total + durs.length * 1.0).toFixed(1), "s");
}
