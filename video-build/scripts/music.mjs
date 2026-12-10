import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const MUSIC = path.join(ROOT, "assets", "music");
const PROJECTS = path.join(ROOT, "projects");
const only = process.argv[2] || "";

const TRACKS = {
  flares: "V-mP3VU0DCg",
  breeze: "abYP-NPLTbw",
  wherewestarted: "U9pGr6KMdyg",
  adventure: "f2xGxd9xPYA",
  tgoa: "yHU6g3-35IU",
  safeandsound: "13ARO0HDZsQ"
};

function slug(url) {
  const map = {
    "https://ncs.io/flares": "flares",
    "https://ncs.io/breeze": "breeze",
    "https://ncs.io/wherewestarted": "wherewestarted",
    "https://ncs.io/adventure": "adventure",
    "https://ncs.io/tgoa": "tgoa",
    "https://ncs.io/safeandsound": "safeandsound"
  };
  return map[url] || "";
}

fs.mkdirSync(MUSIC, { recursive: true });
for (const [name, id] of Object.entries(TRACKS)) {
  const file = path.join(MUSIC, name + ".mp3");
  if (fs.existsSync(file) && fs.statSync(file).size > 500000) { console.log("skip", name); continue; }
  console.log("download", name);
  const r = spawnSync("yt-dlp", ["--no-warnings", "-x", "--audio-format", "mp3", "--audio-quality", "192", "-o", file.replace(/\.mp3$/, ".%(ext)s"), "https://www.youtube.com/watch?v=" + id], { encoding: "utf8" });
  if (r.status !== 0) console.log(String(r.stderr || r.stdout).slice(0, 300));
}

for (const v of videos) {
  if (only && v.id !== only) continue;
  const timingsFile = path.join(PROJECTS, v.id, "timings.json");
  if (!fs.existsSync(timingsFile)) { console.log("kein Projekt:", v.id); continue; }
  const total = JSON.parse(fs.readFileSync(timingsFile, "utf8")).total;
  const a = path.join(MUSIC, slug(v.music[0].ncs) + ".mp3");
  const b = path.join(MUSIC, slug(v.music[1].ncs) + ".mp3");
  if (!fs.existsSync(a) || !fs.existsSync(b)) { console.log("Musik fehlt:", v.id, a, b); continue; }
  const d1 = total * 0.56 + 3;
  const d2 = total * 0.44 + 3;
  const out = path.join(MUSIC, v.id + ".mp3");
  console.log("mix", v.id, Math.round(total) + "s");
  const args = [
    "-y", "-stream_loop", "-1", "-i", a, "-stream_loop", "-1", "-i", b,
    "-filter_complex",
    "[0:a]atrim=0:" + d1.toFixed(2) + ",asetpts=PTS-STARTPTS,afade=t=in:st=0:d=2[a];" +
    "[1:a]atrim=0:" + d2.toFixed(2) + ",asetpts=PTS-STARTPTS,afade=t=out:st=" + Math.max(0, d2 - 3).toFixed(2) + ":d=3[b];" +
    "[a][b]acrossfade=d=6:c1=tri:c2=tri[m];[m]loudnorm=I=-16:TP=-2[out]",
    "-map", "[out]", "-t", total.toFixed(2), "-ar", "44100", "-b:a", "160k", out
  ];
  const r = spawnSync("ffmpeg", args, { encoding: "utf8" });
  if (r.status !== 0) { console.log("ffmpeg Fehler", String(r.stderr).slice(-400)); continue; }
  const proj = path.join(PROJECTS, v.id, "assets", "audio", "music.mp3");
  fs.copyFileSync(out, proj);
  console.log("  →", proj);
}
