import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { videos } from "../data/videos.mjs";
import { graphic } from "./video-graphics.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const SITE = path.resolve(ROOT, "..");
const BUILD = path.join(ROOT, "build");
const PROJECTS = path.join(ROOT, "projects");
const FONTS = path.join(SITE, "assets", "fonts");
const GSAP = "C:/Users/Belloccc/Desktop/Code/Physik Übungen/video-build/projects/bewegung/assets/gsap.min.js";
const WHOOSH = "C:/Users/Belloccc/Desktop/Code/Physik Übungen/video-build/projects/bewegung/assets/audio/whoosh.mp3";
const only = process.argv[2] || "";

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const f2 = (n) => Number(n).toFixed(2);
const clock = (s) => Math.floor(s / 60) + ":" + String(Math.round(s % 60)).padStart(2, "0");

function copy(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function timingsFor(v) {
  const file = path.join(BUILD, v.id, "vo-durations.json");
  if (!fs.existsSync(file)) throw new Error("Erst TTS ausführen: " + v.id);
  const durs = JSON.parse(fs.readFileSync(file, "utf8"));
  const map = Object.fromEntries(durs.map((d) => [d.id, d.duration]));
  const voiced = v.scenes.filter((s) => s.narr);
  const voiceTotal = voiced.reduce((n, s) => n + (map[s.id] || 0), 0);
  const target = 245;
  const pad = Math.max(1.0, 1.0 + Math.max(0, target - voiceTotal - voiced.length) / Math.max(1, voiced.length));
  let t = 0;
  const timings = [];
  for (const s of v.scenes) {
    const voice = map[s.id] || 0;
    const dur = s.type === "credits" ? 9.5 : voice + pad;
    timings.push({ id: s.id, start: t, duration: dur, audioStart: voice ? t + 0.38 : null, audio: voice || 0 });
    t += dur;
  }
  return { total: t, timings, pad };
}

/* ---------------- Szenen ---------------- */

function sceneHead(v, s, i) {
  return '<div class="scene-index" data-layout-ignore>FOLGE ' + String(v.episode).padStart(2, "0") + " · " + (i + 1) + " / " + v.scenes.length + "</div>";
}

function graphicBlock(kind) {
  if (!kind) return "";
  const svg = graphic(kind);
  if (!svg) return "";
  return '<div class="diagram-wrap anim">' + svg + "</div>";
}

function sceneBody(v, s) {
  const k = (s.kicker || "") ? '<p class="kicker anim" data-layout-ignore>' + esc(s.kicker) + "</p>" : "";
  switch (s.type) {
    case "hero":
      return '<div class="stage hero-stage">' +
        '<div class="hero-copy">' + k +
          '<h1 class="display hero-title anim">' + esc(s.title) + "</h1>" +
          '<p class="hero-sub anim">' + esc(s.sub || "") + "</p>" +
          '<div class="hero-rule anim"></div>' +
          '<p class="hero-meta anim">BioLab · Klasse 9 · G9</p>' +
        "</div>" +
        '<div class="hero-graphic anim">' + (graphic(s.graphic) || "") + "</div>" +
        "</div>";
    case "chapter":
      return '<div class="stage chapter-stage">' +
        '<div class="chapter-num anim" data-layout-ignore>' + String(v.scenes.filter(x => x.type === "chapter").indexOf(s) + 1).padStart(2, "0") + "</div>" +
        k +
        '<h2 class="display chapter-title anim">' + esc(s.title) + "</h2>" +
        '<p class="chapter-sub anim">' + esc(s.sub || "") + "</p>" +
        '<div class="hero-rule anim"></div>' +
        "</div>";
    case "diagram":
      return '<div class="stage diagram-stage">' +
        '<div class="diagram-head">' + k + '<h2 class="display title anim">' + esc(s.title) + "</h2></div>" +
        graphicBlock(s.graphic) +
        (s.note ? '<p class="diagram-note anim">' + esc(s.note) + "</p>" : "") +
        "</div>";
    case "split":
      if (s.graphic) {
        return '<div class="stage feature-stage">' +
          '<div class="feature-head"><div>' + k + '<h2 class="display title anim">' + esc(s.title) + "</h2></div>" +
          '<p class="body anim">' + esc(s.body || "") + "</p></div>" +
          '<div class="feature-graphic anim">' + graphic(s.graphic) + "</div>" +
          "</div>";
      }
      return '<div class="stage split-stage">' +
        '<div class="copy">' + k +
          '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
          '<p class="body anim">' + esc(s.body || "") + "</p>" +
          (s.list ? '<ul class="dot-list anim">' + s.list.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
        "</div>" +
        '<div class="split-visual anim"><div class="mini-card"><span class="mini-mark">Bi</span><b>' + esc(s.title) + '</b><p>' + esc(s.sub || "BioLab") + "</p></div></div>" +
        "</div>";
    case "steps":
      return '<div class="stage steps-stage">' + k + '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
        '<div class="steps">' + s.points.map(function (p) {
          return '<div class="step anim"><span class="step-n">' + esc(p[0]) + '</span><div><b>' + esc(p[1]) + "</b><p>" + esc(p[2]) + "</p></div></div>";
        }).join("") + "</div></div>";
    case "stat":
      return '<div class="stage stat-stage">' +
        '<div class="copy">' + k + '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
          '<div class="big-row anim"><span class="big-number">' + esc(s.big) + '</span><span class="big-unit">' + esc(s.unit) + "</span></div>" +
          '<p class="formula-line anim">' + esc(s.note || "") + "</p>" +
        "</div>" +
        '<div class="stat-orbit anim" aria-hidden="true"><span></span><span></span><span></span></div>' +
        "</div>";
    case "compare":
      return '<div class="stage compare-stage">' + k + '<h2 class="display title anim">' + esc(s.title) + "</h2>" +
        '<div class="compare">' +
          '<div class="compare-col anim"><h3>' + esc(s.left.title) + "</h3><ul>" + s.left.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
          '<div class="compare-col alt anim"><h3>' + esc(s.right.title) + "</h3><ul>" + s.right.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
        "</div></div>";
    case "quote":
      return '<div class="stage quote-stage">' +
        '<div class="quote-mark anim" data-layout-ignore>„</div>' +
        '<blockquote class="anim">' + esc(s.text) + "</blockquote>" +
        '<cite class="anim">' + esc(s.source || "BioLab") + "</cite></div>";
    case "recap":
      return '<div class="stage recap-stage">' + k + '<h2 class="display title light anim">' + esc(s.title) + "</h2>" +
        '<div class="recap">' + s.points.map(function (p) {
          return '<div class="recap-row anim"><span class="recap-k">' + esc(p[0]) + '</span><div><b>' + esc(p[1]) + "</b><p>" + esc(p[2]) + "</p></div></div>";
        }).join("") + "</div></div>";
    case "credits":
      return '<div class="stage credits-stage">' +
        '<p class="kicker light anim" data-layout-ignore>BIOlab · KLASSE 9 · G9</p>' +
        '<h2 class="display title light anim">' + esc(s.title) + "</h2>" +
        '<p class="chapter-sub anim">' + esc(s.sub || "") + "</p>" +
        '<div class="credit-links anim"><span>biolab.funkkunst.de</span><span>Quiz · Simulationen · Prinzipien</span></div>' +
        '<div class="music-credits anim"><b>Music provided by NoCopyrightSounds (NCS)</b>' +
          v.music.map(function (m) {
            return '<span>' + esc(m.artist) + " – " + esc(m.title) + " [NCS Release] · " + esc(m.ncs) + "</span>";
          }).join("") +
        "</div></div>";
    default:
      return "";
  }
}

function sceneClass(s) {
  if (s.theme === "dark") return "scene clip theme-dark";
  return "scene clip theme-cream";
}

function renderScene(v, s, i, tm) {
  return '<section class="' + sceneClass(s) + '" id="' + s.id + '" data-start="' + f2(tm.start) + '" data-duration="' + f2(tm.duration) + '" data-track-index="0" data-hold>' +
    sceneHead(v, s, i) + sceneBody(v, s) + "</section>";
}

/* ---------------- HTML ---------------- */

const CSS = `
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-600.woff2") format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-700.woff2") format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-400.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-600.woff2") format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-800.woff2") format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("assets/fonts/instrument-serif-400-italic.woff2") format("woff2");font-weight:400;font-style:italic;font-display:swap}
:root{--cream:#f3f1e6;--paper:#fffdf8;--ink:#16241b;--muted:#5c665d;--line:rgba(22,36,27,.14);--accent:#237a44;--accent2:#6a3cc4;--lime:#d7ec9a;--display:"Space Grotesk",sans-serif;--sans:"Inter",sans-serif;--serif:"Instrument Serif",serif}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1280px;height:720px;overflow:hidden;background:var(--cream);color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased}
#root{position:relative;width:100%;height:100%;overflow:hidden}
.display{font-family:var(--display);font-weight:700;letter-spacing:-.04em;line-height:.98}
.scene{position:absolute;inset:0;overflow:hidden;padding:58px 72px 104px;z-index:1;background:var(--cream)}
.scene::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(22,36,27,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(22,36,27,.05) 1px,transparent 1px);background-size:38px 38px;opacity:.75;pointer-events:none;mask-image:radial-gradient(ellipse 76% 70% at 52% 46%,#000 18%,transparent 82%)}
.scene::after{content:"";position:absolute;width:520px;height:520px;border-radius:50%;right:-240px;top:-250px;border:1px solid rgba(22,36,27,.12);pointer-events:none}
.theme-dark{background:var(--ink);color:#f4f1e4}
.theme-dark::before{background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px)}
.theme-dark::after{border-color:rgba(215,236,154,.18)}
.scene-tag{position:absolute;left:72px;top:24px;font-size:10px;font-weight:800;letter-spacing:.17em;text-transform:uppercase;color:var(--muted);z-index:3}
.theme-dark .scene-tag{color:rgba(244,241,228,.55)}
.scene-index{position:absolute;right:72px;top:24px;font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--muted);z-index:3}
.theme-dark .scene-index{color:rgba(244,241,228,.5)}
.stage{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:center}
.kicker{display:inline-flex;align-items:center;gap:9px;width:max-content;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.7);border:1px solid var(--line);font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:18px}
.kicker::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none}
.kicker.light{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);color:#fff}
.kicker.light::before{background:var(--lime)}
.title{font-size:44px;max-width:900px;margin-bottom:16px}
.title.light{color:#fff}
.body{font-size:19px;line-height:1.55;color:var(--ink);max-width:560px}
.hero-stage{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:center}
.hero-title{font-size:82px;margin:6px 0 14px;line-height:.92}
.hero-sub{font-size:26px;line-height:1.25;color:var(--accent);font-family:var(--serif);font-style:italic}
.hero-rule{width:120px;height:5px;background:var(--accent);border-radius:99px;margin:20px 0 14px}
.hero-meta{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.hero-graphic{background:var(--paper);border:1px solid var(--line);border-radius:24px;padding:10px;box-shadow:12px 12px 0 rgba(22,36,27,.13)}
.hero-graphic svg{width:100%;height:auto;display:block;border-radius:16px}
.hero-graphic svg text{display:none}
.chapter-stage{justify-content:center;max-width:1000px}
.chapter-num{position:absolute;right:0;top:70px;font-family:var(--display);font-size:330px;font-weight:700;line-height:.8;color:rgba(215,236,154,.08);letter-spacing:-.08em}
.chapter-title{font-size:88px;color:#fff;max-width:900px;margin:8px 0 18px}
.chapter-sub{font-size:26px;color:rgba(244,241,228,.7);max-width:720px;line-height:1.4}
.diagram-stage{justify-content:center}
.diagram-head{display:flex;flex-direction:column;align-items:flex-start;margin-bottom:10px}
.diagram-wrap{width:min(100%,980px);margin:0 auto;background:var(--paper);border:1px solid var(--line);border-radius:22px;padding:12px;box-shadow:0 26px 60px -38px rgba(22,36,27,.5)}
.diagram-wrap svg{width:100%;height:auto;display:block;border-radius:14px}
.diagram-note{font-size:13px;color:var(--muted);text-align:center;margin-top:10px;font-weight:600}
.split-stage{display:grid;grid-template-columns:1.08fr .92fr;gap:48px;align-items:center}
.feature-stage{justify-content:center}
.feature-head{display:grid;grid-template-columns:1fr 1.05fr;gap:26px;align-items:end;margin-bottom:12px}
.feature-head .title{font-size:36px;margin:0}
.feature-head .body{font-size:13px;line-height:1.45;max-height:72px;overflow:hidden}
.feature-graphic{width:100%;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:10px;box-shadow:0 20px 44px -36px rgba(22,36,27,.45)}
.feature-graphic svg{width:100%;height:auto;display:block;border-radius:12px}
.split-visual{background:var(--paper);border:1px solid var(--line);border-radius:22px;padding:12px;box-shadow:12px 12px 0 rgba(22,36,27,.1)}
.split-visual svg{width:100%;height:auto;display:block;border-radius:14px}
.dot-list{margin-top:18px;display:grid;gap:10px;padding:0;list-style:none}
.dot-list li{position:relative;padding-left:26px;font-size:17px;line-height:1.45}
.dot-list li::before{content:"";position:absolute;left:0;top:8px;width:10px;height:10px;border-radius:50%;background:var(--accent)}
.mini-card{padding:40px 28px;text-align:center}
.mini-mark{width:64px;height:64px;display:grid;place-items:center;margin:0 auto 18px;border-radius:18px;background:var(--accent);color:#fff;font-family:var(--display);font-weight:700;font-size:26px}
.mini-card b{display:block;font-family:var(--display);font-size:24px;margin-bottom:8px}
.mini-card p{font-size:14px;color:var(--muted)}
.steps-stage{justify-content:center}
.steps{display:grid;gap:12px;margin-top:6px}
.step{display:flex;gap:18px;align-items:flex-start;padding:16px 20px;border:1px solid var(--line);border-radius:16px;background:var(--paper)}
.step-n{font-family:var(--display);font-size:18px;font-weight:700;color:var(--accent);min-width:38px}
.step b{display:block;font-family:var(--display);font-size:22px;letter-spacing:-.02em;margin-bottom:4px}
.step p{font-size:15px;line-height:1.45;color:var(--muted)}
.stat-stage{display:grid;grid-template-columns:1.15fr .85fr;gap:30px;align-items:center}
.big-row{display:flex;align-items:baseline;gap:16px;margin:10px 0 8px}
.big-number{font-family:var(--display);font-size:190px;font-weight:700;letter-spacing:-.08em;line-height:.8;color:var(--accent)}
.big-unit{font-family:var(--display);font-size:40px;font-weight:700;color:var(--ink)}
.formula-line{font-size:18px;color:var(--muted);border-left:4px solid var(--accent);padding:3px 0 3px 12px}
.stat-orbit{position:relative;height:360px}
.stat-orbit span{position:absolute;border-radius:50%;border:1px solid var(--line);inset:0;margin:auto}
.stat-orbit span:nth-child(1){width:340px;height:340px;border-color:rgba(35,122,68,.35)}
.stat-orbit span:nth-child(2){width:250px;height:250px;border-color:rgba(106,60,196,.28)}
.stat-orbit span:nth-child(3){width:150px;height:150px;background:var(--accent);border:0;opacity:.12}
.compare-stage{justify-content:center}
.compare{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:6px}
.compare-col{padding:24px 26px;border:1px solid var(--line);border-radius:20px;background:var(--paper)}
.compare-col.alt{background:rgba(35,122,68,.06);border-color:rgba(35,122,68,.3)}
.compare-col h3{font-family:var(--display);font-size:24px;margin-bottom:12px;color:var(--accent)}
.compare-col.alt h3{color:var(--accent2)}
.compare-col ul{display:grid;gap:9px;padding:0;list-style:none}
.compare-col li{position:relative;padding-left:24px;font-size:16px;line-height:1.4}
.compare-col li::before{content:"";position:absolute;left:0;top:7px;width:9px;height:9px;border-radius:50%;background:var(--accent)}
.compare-col.alt li::before{background:var(--accent2)}
.quote-stage{justify-content:center;max-width:980px}
.quote-mark{font-family:var(--serif);font-size:160px;line-height:.6;color:var(--lime);margin-bottom:6px}
blockquote{font-family:var(--serif);font-style:italic;font-size:56px;line-height:1.14;color:#fff;letter-spacing:-.02em;max-width:960px}
cite{display:block;margin-top:22px;font-style:normal;font-size:13px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--lime)}
.recap-stage{justify-content:center}
.recap{display:grid;gap:14px;margin-top:6px}
.recap-row{display:flex;gap:20px;align-items:flex-start;padding:17px 22px;border:1px solid rgba(255,255,255,.14);border-radius:16px;background:rgba(255,255,255,.04)}
.recap-k{font-family:var(--display);font-size:20px;font-weight:700;color:var(--lime);min-width:42px}
.recap-row b{display:block;font-family:var(--display);font-size:24px;letter-spacing:-.02em;color:#fff}
.recap-row p{margin-top:4px;font-size:16px;line-height:1.45;color:rgba(244,241,228,.68)}
.credits-stage{justify-content:center}
.credit-links{display:flex;gap:24px;margin:18px 0 26px;font-size:15px;font-weight:700;color:var(--lime)}
.music-credits{display:grid;gap:6px;padding-top:18px;border-top:1px solid rgba(255,255,255,.16);max-width:920px}
.music-credits b{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(244,241,228,.6);margin-bottom:2px}
.music-credits span{font-size:12px;line-height:1.45;color:rgba(244,241,228,.8)}
.hud{position:absolute;left:0;right:0;bottom:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:14px 34px 16px;background:rgba(22,36,27,.95);color:#f4f1e4;font-size:11px;letter-spacing:.06em}
.hud-brand{display:flex;align-items:center;gap:9px;font-family:var(--display);font-weight:700;font-size:14px;letter-spacing:-.02em;color:#fff}
.hud-brand .mark{width:24px;height:24px;display:grid;place-items:center;border-radius:7px;background:var(--lime);color:var(--ink);font-size:11px;font-weight:800}
.hud-label{color:rgba(244,241,228,.55)}
.progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.12)}
.progress i{display:block;height:100%;background:var(--accent);transform-origin:left center;transform:scaleX(0)}
`;

function renderHtml(v, timings) {
  const total = timings.total;
  const sceneHtml = v.scenes.map((s, i) => renderScene(v, s, i, timings.timings[i])).join("\n");
  const voice = v.scenes.map(function (s, i) {
    const tm = timings.timings[i];
    if (!tm.audio) return "";
    return '<audio id="vo-' + s.id + '" src="assets/audio/' + s.id + '.mp3" data-start="' + f2(tm.audioStart) + '" data-duration="' + f2(tm.audio) + '" data-volume="0.95" data-track-index="20"></audio>';
  }).join("\n");
  const whooshes = v.scenes.slice(1).map(function (s, i) {
    const tm = timings.timings[i + 1];
    return '<audio id="sw-' + s.id + '" src="assets/audio/whoosh.mp3" data-start="' + f2(Math.max(0, tm.start - 0.22)) + '" data-duration="0.7" data-volume="0.18" data-track-index="40"></audio>';
  }).join("\n");
  const scenesJson = timings.timings.map(t => ({ id: t.id, start: t.start, dur: t.duration }));
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1280, height=720">
<title>BioLab – ${esc(v.title)}</title>
<script src="assets/gsap.min.js"></script>
<style>${CSS}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1280" data-height="720" data-duration="${f2(total)}" style="--accent:${v.accent};--accent2:${v.accent2}">
${sceneHtml}
${voice}
<audio id="music" src="assets/audio/music.mp3" data-start="0" data-duration="${f2(total)}" data-volume="0.30" data-track-index="30"></audio>
${whooshes}
<div class="hud" data-layout-ignore><div class="hud-brand"><span class="mark">Bi</span>BioLab</div><div class="hud-label">Lernvideo · Folge ${String(v.episode).padStart(2, "0")} / 05 · ${esc(v.title)}</div><div class="progress"><i id="progressFill"></i></div></div>
</div>
<script>
(function(){
  var TOTAL = ${f2(total)};
  var SCENES = ${JSON.stringify(scenesJson)};
  var tl = gsap.timeline({ paused: true });
  tl.fromTo("#progressFill", { scaleX: 0 }, { scaleX: 1, duration: TOTAL, ease: "none" }, 0);
  SCENES.forEach(function (s) {
    var root = "#" + s.id;
    tl.fromTo(root + " .anim", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, stagger: 0.07, ease: "power3.out" }, s.start + 0.16);
    var graphic = document.querySelector(root + " .diagram-wrap, " + root + " .hero-graphic, " + root + " .split-visual");
    if (graphic) tl.fromTo(graphic, { scale: 0.965, opacity: 0.65 }, { scale: 1, opacity: 1, duration: 1.0, ease: "power2.out" }, s.start + 0.05);
    var big = document.querySelector(root + " .big-number");
    if (big) tl.fromTo(big, { scale: 0.82, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.5)" }, s.start + 0.35);
  });
  window.__timelines["main"] = tl;
  tl.seek(0);
})();
</script>
</body>
</html>`;
}

for (const v of videos) {
  if (only && v.id !== only) continue;
  const timings = timingsFor(v);
  const dir = path.join(PROJECTS, v.id);
  fs.mkdirSync(path.join(dir, "assets", "fonts"), { recursive: true });
  fs.mkdirSync(path.join(dir, "assets", "audio"), { recursive: true });
  for (const f of fs.readdirSync(FONTS)) copy(path.join(FONTS, f), path.join(dir, "assets", "fonts", f));
  copy(GSAP, path.join(dir, "assets", "gsap.min.js"));
  copy(WHOOSH, path.join(dir, "assets", "audio", "whoosh.mp3"));
  for (const scene of v.scenes) {
    const src = path.join(BUILD, v.id, scene.id + ".mp3");
    if (fs.existsSync(src)) copy(src, path.join(dir, "assets", "audio", scene.id + ".mp3"));
  }
  const musicSrc = path.join(ROOT, "assets", "music", v.id + ".mp3");
  if (fs.existsSync(musicSrc)) copy(musicSrc, path.join(dir, "assets", "audio", "music.mp3"));
  fs.writeFileSync(path.join(dir, "index.html"), renderHtml(v, timings), "utf8");
  fs.writeFileSync(path.join(dir, "timings.json"), JSON.stringify({ film: v.id, total: timings.total, pad: timings.pad, timings: timings.timings }, null, 2), "utf8");
  fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({
    "$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
    registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
    paths: { blocks: "compositions", components: "compositions/components", assets: "assets" },
    media: { autoProxy: true },
    authoringSkill: "hyperframes"
  }, null, 2), "utf8");
  console.log(v.id, "→", clock(timings.total), "·", timings.timings.length, "Szenen · pad", timings.pad.toFixed(2));
}
