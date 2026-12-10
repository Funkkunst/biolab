import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SITE = path.resolve(ROOT, "..");
const OUT = path.join(ROOT, "out");
const VIDEOS = path.join(SITE, "assets", "videos");
const only = process.argv[2] || "";

fs.mkdirSync(VIDEOS, { recursive: true });
const entries = [];

for (const v of videos) {
  if (only && v.id !== only) continue;
  const mp4 = path.join(OUT, v.id + ".mp4");
  const timingsFile = path.join(ROOT, "projects", v.id, "timings.json");
  if (!fs.existsSync(mp4)) { console.log("noch nicht gerendert:", v.id); continue; }
  if (!fs.existsSync(timingsFile)) continue;
  const tm = JSON.parse(fs.readFileSync(timingsFile, "utf8"));
  const destMp4 = path.join(VIDEOS, v.id + ".mp4");
  fs.copyFileSync(mp4, destMp4);
  const poster = path.join(VIDEOS, v.id + ".jpg");
  execFileSync("ffmpeg", ["-y", "-ss", "2.5", "-i", destMp4, "-frames:v", "1", "-q:v", "3", poster], { stdio: "ignore" });
  const chapters = v.scenes.filter(s => s.narr).map(function (s) {
    const t = tm.timings.find(x => x.id === s.id);
    return { t: Math.round((t.start + 0.38) * 10) / 10, title: s.title || s.kicker || "", label: s.kicker || "Szene", text: s.narr };
  });
  const duration = Math.round(tm.total);
  entries.push({
    id: v.id,
    episode: v.episode,
    title: v.title,
    subtitle: v.subtitle,
    topic: v.topic,
    description: v.description,
    duration: tm.total,
    durationLabel: Math.floor(duration / 60) + ":" + String(duration % 60).padStart(2, "0"),
    src: "assets/videos/" + v.id + ".mp4",
    poster: "assets/videos/" + v.id + ".jpg",
    chapters: chapters,
    music: v.music,
    credits: []
  });
  console.log(v.id, "→", entries[entries.length - 1].durationLabel, chapters.length, "Kapitel");
}

if (!only || entries.length) {
  const all = only
    ? (() => {
        const file = path.join(SITE, "assets", "js", "videos.js");
        const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
        const m = old.match(/window\.BIOLOGIE_VIDEOS\s*=\s*(\[[\s\S]*?\]);/);
        const prev = m ? JSON.parse(m[1]) : [];
        const byId = Object.fromEntries(prev.map(x => [x.id, x]));
        for (const e of entries) byId[e.id] = e;
        return videos.map(v => byId[v.id]).filter(Boolean);
      })()
    : entries;
  fs.writeFileSync(path.join(SITE, "assets", "js", "videos.js"), "window.BIOLOGIE_VIDEOS = " + JSON.stringify(all, null, 2) + ";\n", "utf8");
  console.log("videos.js:", all.length, "Filme");
}
