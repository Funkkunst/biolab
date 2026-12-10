/* =========================================================
   BioLab – App-Logik
   Reines Vanilla-JS. Alles läuft lokal im Browser.
   ========================================================= */

(function () {
  "use strict";

  const D = window.BIOLOGIE;
  const V = window.BIOLOGIE_VIDEOS || [];
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function fmt(n, d) {
    if (!isFinite(n)) return "–";
    const p = Math.pow(10, d == null ? 1 : d);
    return String(Math.round(n * p) / p).replace(".", ",");
  }
  function timeLabel(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }
  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  }
  function topicById(id) { return D.topics.find(function (t) { return t.id === id; }); }
  function areaOf(id) { return D.areas[id] || D.areas.zelle; }
  function areaVars(id) {
    const a = areaOf(id);
    return "--area:" + a.color + ";--area-soft:" + a.soft + ";";
  }
  function topicQuestions(t) {
    return t.quiz.map(function (q) {
      return Object.assign({}, q, { _topic: t.id, _topicTitle: t.title, _area: t.area });
    });
  }
  function allQuestions() {
    return D.topics.reduce(function (acc, t) { return acc.concat(topicQuestions(t)); }, []);
  }
  function totalQuestions() { return D.topics.reduce(function (n, t) { return n + t.quiz.length; }, 0); }
  function totalLessons() { return D.topics.reduce(function (n, t) { return n + t.lessons.length; }, 0); }
  function lessonKey(topicId, lessonId) { return topicId + "/" + lessonId; }
  function lessonsDone(t) {
    return t.lessons.filter(function (l) { return s.lessons[lessonKey(t.id, l.id)]; }).length;
  }
  function videoById(id) { return V.find(function (v) { return v.id === id; }); }
  function videoForTopic(topicId) { return V.find(function (v) { return v.topic === topicId; }); }
  function simForTopic(topicId) {
    const map = {
      "zelle-bau": "zelle",
      "zellteilung": "zelle",
      "mendel": "mendel",
      "erbgaenge": "mendel",
      "neuron": "reflex"
    };
    return map[topicId] || null;
  }

  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M7 3h11a2 2 0 0 1 2 2v12"/>',
    progress: '<path d="M4 19V5M4 19h16"/><path d="M8 16v-5M12 16V8M16 16v-9"/>',
    play: '<path d="M8 5.5v13l10-6.5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    reset: '<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 2 8.5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v6H4V5h6"/>',
    motion: '<path d="M2 17h8l2.5-9H17l2.5 9H21"/><circle cx="6" cy="18.5" r="1.6"/><circle cx="17" cy="18.5" r="1.6"/>',
    force: '<path d="M4 18 20 6"/><path d="m16 5 4 1-1 4"/><path d="M4 6v12h12"/>',
    newton: '<circle cx="12" cy="6" r="2.2"/><path d="M12 8.2v7M9 11h6M9 19l3-3.8 3 3.8"/>',
    energy: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    pressure: '<path d="M4 17h16M6 17V9h12v8"/><path d="m8 6 4-3 4 3M12 3v13"/>',
    circuit: '<path d="M4 7h6v10H4zM14 7h6v10h-6z"/><path d="M10 12h4M2 12h2M20 12h2"/>',
    resistor: '<path d="M3 12h4l2-4 3 8 3-8 2 4h4"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    light: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v4h6v-4a6 6 0 0 0-3-11z"/>',
    lens: '<path d="M12 3c4 4 4 14 0 18-4-4-4-14 0-18z"/><path d="M3 12h18"/>',
    heat: '<path d="M10 14V6a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0z"/><path d="M12 17V9"/>',
    ruler: '<path d="m4 20 16-16 2 2L6 22z"/><path d="m8 16 2 2M11 13l2 2M14 10l2 2M17 7l2 2"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
    wave: '<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',
    cell: '<ellipse cx="12" cy="12" rx="8" ry="7"/><circle cx="12" cy="12" r="2.6"/><path d="M5.5 8.5c1.5.8 3 .8 4.5 0"/>',
    dna: '<path d="M8 3c0 4 8 6 8 10s-8 6-8 8M16 3c0 4-8 6-8 10s8 6 8 8"/><path d="M9 6h6M9 10h6M9 14h6M9 18h6"/>',
    gene: '<path d="M7 3c0 5 10 5 10 10S7 21 7 21"/><path d="M17 3c0 5-10 5-10 10s10 8 10 8"/><path d="M9 7h6M9 13h6M9 17h6"/>',
    leaf: '<path d="M20 4C10 4 4 9 4 17c0 2 1 3 3 3 8 0 13-6 13-16z"/><path d="M4 20C8 14 12 10 18 6"/>',
    shield: '<path d="M12 3 5 6v6c0 5 3 8 7 9 4-1 7-4 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
    neuron: '<circle cx="6" cy="12" r="2.2"/><path d="M8 12h9M17 12l4-3M17 12l4 3M17 12h4M6 9V6M6 15v3"/>',
    microscope: '<path d="M9 20h10M12 20v-4M8 16h8l-2-4H10z"/><path d="M12 12V5a3 3 0 0 1 3-3"/><path d="M15 9 18 6"/>'
  };
  function icon(name, cls) {
    const body = ICONS[name] || ICONS.spark;
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* ---------------- Store ---------------- */

  const KEY = "biolab.v1";

  const BADGES = [
    { id: "first", mark: "01", name: "Erste Zelle", desc: "Erste Aufgabe gelöst", test: function (st) { return st.answered >= 1; } },
    { id: "ten", mark: "10", name: "Durchstarter", desc: "10 Aufgaben geschafft", test: function (st) { return st.answered >= 10; } },
    { id: "fifty", mark: "50", name: "Forscher", desc: "50 Aufgaben geschafft", test: function (st) { return st.answered >= 50; } },
    { id: "zelle", mark: "Z", name: "Zellforscher", desc: "5 richtige in Zelle", test: function () { return areaCorrect("zelle") >= 5; } },
    { id: "genetik", mark: "G", name: "Genetiker", desc: "5 richtige in Genetik", test: function () { return areaCorrect("genetik") >= 5; } },
    { id: "evolution", mark: "E", name: "Evolutionsforscher", desc: "5 richtige in Evolution", test: function () { return areaCorrect("evolution") >= 5; } },
    { id: "immun", mark: "I", name: "Immunologe", desc: "5 richtige in Immunbiologie", test: function () { return areaCorrect("immun") >= 5; } },
    { id: "nerven", mark: "N", name: "Neurowissenschaftler", desc: "5 richtige in Nerven & Hormone", test: function () { return areaCorrect("nerven") >= 5; } },
    { id: "sim", mark: "LAB", name: "Laborassistent", desc: "Zwei Simulationen ausprobiert", test: function (st) { return st.sims.length >= 2; } },
    { id: "pruefung", mark: "KA", name: "Prüfling", desc: "Eine Klassenarbeit simuliert", test: function (st) { return st.exams.length >= 1; } },
    { id: "streak3", mark: "3T", name: "Dreitagebart", desc: "3 Tage in Folge gelernt", test: function (st) { return st.streak >= 3 || st.bestStreak >= 3; } },
    { id: "perfect", mark: "100", name: "Perfekt", desc: "Eine Runde mit 100 %", test: function (st) { return st.perfectRuns >= 1; } },
    { id: "level5", mark: "L5", name: "Level 5", desc: "600 XP gesammelt", test: function (st) { return st.xp >= 600; } },
    { id: "allround", mark: "A", name: "Allrounder", desc: "In allen fünf Bereichen geübt", test: function () {
      return Object.keys(D.areas).every(function (a) {
        return D.topics.some(function (t) { return t.area === a && stat(t.id).t > 0; });
      });
    } }
  ];;

  const Store = {
    data: null,
    load: function () {
      const base = {
        xp: 0, answered: 0, correct: 0, streak: 0, bestStreak: 0, lastDay: "",
        combo: 0, bestCombo: 0, perfectRuns: 0, topics: {}, lessons: {}, badges: [],
        sims: [], videosWatched: [], glossaryKnown: [], exams: [], days: {},
        daily: { date: "", done: false, correct: false, pick: -1 }
      };
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) { this.data = base; return; }
        const parsed = JSON.parse(raw);
        this.data = Object.assign(base, parsed);
        this.data.topics = Object.assign({}, parsed.topics || {});
        this.data.lessons = Object.assign({}, parsed.lessons || {});
        this.data.days = Object.assign({}, parsed.days || {});
        this.data.badges = Array.isArray(parsed.badges) ? parsed.badges : [];
        this.data.sims = Array.isArray(parsed.sims) ? parsed.sims : [];
        this.data.videosWatched = Array.isArray(parsed.videosWatched) ? parsed.videosWatched : [];
        this.data.glossaryKnown = Array.isArray(parsed.glossaryKnown) ? parsed.glossaryKnown : [];
        this.data.exams = Array.isArray(parsed.exams) ? parsed.exams : [];
        this.data.daily = Object.assign(base.daily, parsed.daily || {});
      } catch (e) { this.data = base; }
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* Speicher voll oder gesperrt */ }
    }
  };
  const s = {};

  function stat(id) {
    if (!s.topics[id]) s.topics[id] = { t: 0, c: 0 };
    return s.topics[id];
  }
  function areaCorrect(areaId) {
    return D.topics.filter(function (t) { return t.area === areaId; }).reduce(function (n, t) { return n + stat(t.id).c; }, 0);
  }
  function touchDay() {
    const today = dayKey();
    if (s.lastDay !== today) {
      s.streak = s.lastDay === yesterdayKey() ? (s.streak || 0) + 1 : 1;
      s.bestStreak = Math.max(s.bestStreak || 0, s.streak);
      s.lastDay = today;
    }
    s.days[today] = s.days[today] || 0;
  }
  function addXp(n) {
    s.xp = (s.xp || 0) + n;
    Store.save();
    updateHeader();
  }
  function level() { return Math.floor(s.xp / 150) + 1; }
  function levelPct() { return Math.round(((s.xp % 150) / 150) * 100); }

  function recordAnswer(topicId, correct) {
    s.answered = (s.answered || 0) + 1;
    if (correct) {
      s.correct = (s.correct || 0) + 1;
      s.combo = (s.combo || 0) + 1;
      s.bestCombo = Math.max(s.bestCombo || 0, s.combo);
    } else {
      s.combo = 0;
    }
    if (topicId) {
      const st = stat(topicId);
      st.t += 1;
      if (correct) st.c += 1;
    }
    touchDay();
    s.days[dayKey()] = (s.days[dayKey()] || 0) + 1;
    addXp(correct ? 10 : 3);
    Store.save();
    checkBadges();
    updateHeader();
  }

  function checkBadges() {
    BADGES.forEach(function (b) {
      if (s.badges.indexOf(b.id) === -1 && b.test(s)) {
        s.badges.push(b.id);
        Store.save();
        toast("Abzeichen freigeschaltet: " + b.name, "badge", "✓");
        SFX.play("level");
      }
    });
  }

  function markLessonDone(topic, lesson) {
    const k = lessonKey(topic.id, lesson.id);
    if (s.lessons[k]) return false;
    s.lessons[k] = true;
    addXp(8);
    Store.save();
    checkBadges();
    toast("Lektion gelernt · +8 XP", "xp", "✓");
    SFX.play("level");
    return true;
  }
  function markVideoWatched(id) {
    if (s.videosWatched.indexOf(id) === -1) {
      s.videosWatched.push(id);
      addXp(10);
      Store.save();
      checkBadges();
      toast("Lernvideo gesehen · +10 XP", "xp", "▶");
    }
  }
  function markSimUsed(id) {
    if (s.sims.indexOf(id) === -1) {
      s.sims.push(id);
      addXp(5);
      Store.save();
      checkBadges();
    }
  }
  function markTermKnown(term) {
    if (s.glossaryKnown.indexOf(term) === -1) {
      s.glossaryKnown.push(term);
      addXp(2);
      Store.save();
    }
  }

  function overallPct() { return Math.min(100, Math.round(((s.answered || 0) / totalQuestions()) * 100)); }

  function updateHeader() {
    const st = $("#hdrStreak"); if (st) st.textContent = s.streak || 0;
    const xp = $("#hdrXp"); if (xp) xp.textContent = s.xp || 0;
  }

  /* ---------------- UI helpers ---------------- */

  function toast(msg, type, mark) {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.innerHTML = '<span class="t-ico">' + esc(mark || "✓") + "</span><span>" + esc(msg) + "</span>";
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; el.style.transform = "translateY(6px)"; }, 3400);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3900);
  }

  function confetti() {
    const canvas = $("#confetti");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#2f8f4e", "#7b4bd8", "#b07a18", "#c0392b", "#2472a4", "#ffffff"];
    const parts = [];
    for (let i = 0; i < 110; i++) {
      parts.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
        y: window.innerHeight * 0.36 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 9 - 2,
        size: 4 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    let raf = 0;
    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      parts.forEach(function (p) {
        p.vy += 0.22;
        p.vx *= 0.995;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        p.life -= 0.008;
        if (p.life <= 0 || p.y > window.innerHeight + 30) return;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (alive) raf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); cancelAnimationFrame(raf); }
    }
    cancelAnimationFrame(raf);
    frame();
  }

  /* ---------------- Figures ---------------- */

  function svgFig(inner, caption, cls) {
    return '<figure class="fig ' + (cls || "") + '"><svg viewBox="0 0 640 300" role="img" aria-label="' + esc(caption) + '">' + inner + '</svg><figcaption>' + esc(caption) + "</figcaption></figure>";
  }

  const FIG = {
    ink: "#4a4035", muted: "#7d7261", line: "#cfc2aa", surface: "#fffdf8",
    green: "#2f8f4e", greenSoft: "#e7f4ea",
    purple: "#7b4bd8", purpleSoft: "#efe9fb",
    amber: "#b07a18", amberSoft: "#fbf1dd",
    red: "#c0392b", redSoft: "#fbe9e7",
    blue: "#2472a4", blueSoft: "#e6f1f8"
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
      figText(160, 100, "heller Käfer ist getarnt", 11, FIG.green, "middle", 600) +
      figText(160, 210, "dunkler Käfer wird gefressen", 11, FIG.red, "middle", 600) +
      figText(476, 100, "heller Käfer wird gefressen", 11, FIG.red, "middle", 600) +
      figText(476, 210, "dunkler Käfer ist getarnt", 11, FIG.green, "middle", 600) +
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

  /* ---------------- Shared render pieces ---------------- */

  function topicCard(t) {
    const st = stat(t.id);
    const qp = pct(st.c, t.quiz.length);
    const lp = pct(lessonsDone(t), t.lessons.length);
    return '<a class="topic-card" href="#/thema/' + t.id + '" style="' + areaVars(t.area) + '">' +
      '<div class="topic-top"><span class="topic-icon">' + icon(t.icon) + '</span><span class="topic-years">' + esc(areaOf(t.area).name) + "</span></div>" +
      "<h3>" + esc(t.title) + "</h3>" +
      "<p>" + esc(t.short) + "</p>" +
      '<div class="topic-meta"><span>' + icon("clock") + t.minutes + " Min.</span><span>" + icon("book") + t.lessons.length + " Lektionen</span><span>" + icon("target") + t.quiz.length + " Fragen</span></div>" +
      '<div class="topic-progress"><i style="width:' + lp + '%"></i></div>' +
      '<div class="topic-mini"><span>' + lp + '% gelernt</span><span>' + qp + "% Quiz</span></div>" +
      '<span class="arrow">' + icon("chevron") + "</span>" +
      "</a>";
  }

  function videoCard(v) {
    const t = topicById(v.topic);
    const seen = s.videosWatched.indexOf(v.id) !== -1;
    return '<a class="video-card" href="#/video/' + v.id + '" style="' + areaVars(t ? t.area : "zelle") + '">' +
      '<div class="video-poster"><img src="' + v.poster + '" alt="" loading="lazy"><span class="video-play">' + icon("play") + '</span><span class="video-duration">' + esc(v.durationLabel) + "</span>" + (seen ? '<span class="video-seen">gesehen</span>' : "") + "</div>" +
      '<div class="video-body"><span class="video-ep">Folge ' + String(v.episode).padStart(2, "0") + " · " + esc(t ? t.title : "") + "</span><h3>" + esc(v.title) + "</h3><p>" + esc(v.subtitle) + '</p><span class="text-link">Video ansehen ' + icon("arrow") + "</span></div>" +
      "</a>";
  }

  function areaCard(id) {
    const a = areaOf(id);
    return '<a class="era-card" href="#/themen/' + id + '" style="' + areaVars(id) + '">' +
      "<b>" + esc(a.name) + "</b><small>" + esc(a.desc) + "</small><span>" + esc(a.span) + " →</span>" +
      "</a>";
  }

  function sectionHead(kicker, title, text, linkHref, linkText) {
    return '<div class="section-head"><div><p class="eyebrow">' + esc(kicker) + "</p><h2>" + title + "</h2></div>" +
      (text ? "<p>" + esc(text) + "</p>" : "") +
      (linkHref ? '<a class="text-link" href="' + linkHref + '">' + esc(linkText) + " " + icon("arrow") + "</a>" : "") +
      "</div>";
  }

  /* ---------------- Home ---------------- */

  function dailyQuestion() {
    const qs = allQuestions();
    return qs[dayOfYear() % qs.length];
  }

  function renderDaily() {
    const q = dailyQuestion();
    const done = s.daily && s.daily.date === dayKey() && s.daily.done;
    const options = q.options.map(function (o, i) {
      let cls = "daily-opt";
      if (done) {
        if (i === q.a) cls += " correct";
        if (i === s.daily.pick && i !== q.a) cls += " wrong";
      }
      return '<button class="' + cls + '" type="button" data-i="' + i + '"' + (done ? " disabled" : "") + ">" + esc(o) + "</button>";
    }).join("");
    return '<div class="daily-card" id="dailyCard">' +
      '<p class="eyebrow">Tagesfrage · ' + new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long" }) + "</p>" +
      '<p class="daily-q">' + esc(q.q) + "</p>" +
      '<div class="daily-opts">' + options + "</div>" +
      (done ? '<p class="daily-feedback">' + (s.daily.correct ? "Richtig! " : "Nicht ganz. ") + esc(q.e) + "</p>" : "") +
      "</div>";
  }

  function renderHome() {
    const qs = allQuestions();
    return '<div class="page">' +
      '<section class="hero"><div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow"><span class="pulse-dot"></span> Klasse 9 · Gymnasium · G9</p>' +
          "<h1>Biologie <em>verstehen</em>,<br>nicht nur auswendig lernen.</h1>" +
          '<p class="lead">Von der Zelle bis zum Regelkreis: Erklärungen, Simulationen, Prinzipien und Training – ruhig, anschaulich und ohne Anmeldung.</p>' +
          '<div class="hero-cta"><a class="btn btn-primary" href="#/themen">' + icon("play") + " Themen starten</a>" +
          '<a class="btn btn-ghost" href="#/simulationen">' + icon("cell") + " Simulationslabor</a></div>" +
          '<div class="hero-stats"><span><b>' + D.topics.length + "</b> Themen</span><span><b>" + totalLessons() + "</b> Lektionen</span><span><b>" + qs.length + "</b> Quizfragen</span><span><b>" + SIMS.length + "</b> Simulationen</span></div>" +
        "</div>" +
        '<div class="hero-visual">' +
          '<span class="chip chip-1">A – T · G – C</span><span class="chip chip-2">3 : 1</span><span class="chip chip-3">ATP</span>' +
          '<div class="messkarte"><div class="messkarte-head"><span class="lab-dots"><i></i><i></i><i></i></span> BioLab · Präparat 01 <span class="mess-status">live</span></div>' +
            '<div class="pendel-stage"><svg viewBox="0 0 300 230" aria-hidden="true">' +
              '<g class="helix-float">' +
                '<path d="M118 24c-22 22 22 34 0 56s22 34 0 56 22 34 0 56" stroke="#2f8f4e" stroke-width="6" fill="none" stroke-linecap="round"/>' +
                '<path d="M182 24c22 22-22 34 0 56s-22 34 0 56-22 34 0 56" stroke="#7b4bd8" stroke-width="6" fill="none" stroke-linecap="round"/>' +
                '<g stroke="#b07a18" stroke-width="4" opacity=".85">' +
                  '<line x1="124" y1="48" x2="176" y2="48"/><line x1="128" y1="80" x2="172" y2="80"/>' +
                  '<line x1="124" y1="112" x2="176" y2="112"/><line x1="128" y1="144" x2="172" y2="144"/>' +
                  '<line x1="124" y1="176" x2="176" y2="176"/><line x1="128" y1="204" x2="172" y2="204"/>' +
                "</g>" +
              "</g>" +
              '<text x="232" y="60" font-family="Inter, sans-serif" font-size="11" fill="#7d7261">A–T</text>' +
              '<text x="232" y="124" font-family="Inter, sans-serif" font-size="11" fill="#7d7261">G–C</text>' +
            "</svg></div>" +
            '<div class="mess-values"><div><b>46</b><span>Chromosomen</span></div><div><b>400×</b><span>Vergrößerung</span></div><div><b>3,2 Mrd.</b><span>Basenpaare</span></div></div>' +
          "</div>" +
          '<p class="hero-note">' + icon("check") + " Keine Anmeldung · Fortschritt bleibt in deinem Browser</p>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        sectionHead("Die fünf Bereiche", "Biologie ist <em>überall</em>", "Zelle, Genetik, Evolution, Immunbiologie und Nerven & Hormone – fünf Zugänge zum Leben.", "#/themen", "Alle Themen") +
        '<div class="era-strip">' + Object.keys(D.areas).map(areaCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Dein Lernweg", "Themen, die <em>aufeinander aufbauen</em>", "Jedes Thema verbindet Erklärung, Beispiele, Quiz und passende Simulationen.", "#/themen", "Alle Themen") +
        '<div class="topic-grid">' + D.topics.slice(0, 6).map(topicCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section alt"><div class="container">' +
        sectionHead("Simulationslabor", "Ausprobieren statt <em>nur lesen</em>", "Verändere Werte und beobachte sofort, was passiert. Keine Installation, kein Plugin.") +
        '<div class="sim-teaser">' +
          '<a class="sim-teaser-card" href="#/simulation/zelle" style="--area:#237a44"><span class="sim-ico">' + icon("cell") + "</span><b>Zelllabor</b><p>Tier- und Pflanzenzelle erkunden und die Aufgaben der Organellen entdecken.</p><span>Simulation öffnen →</span></a>" +
          '<a class="sim-teaser-card" href="#/simulation/mendel" style="--area:#6a3cc4"><span class="sim-ico">' + icon("gene") + "</span><b>Erbgangslabor</b><p>Eltern kreuzen und im Kreuzungsschema die Nachkommen vorhersagen.</p><span>Simulation öffnen →</span></a>" +
          '<a class="sim-teaser-card" href="#/simulation/reflex" style="--area:#1f6390"><span class="sim-ico">' + icon("neuron") + "</span><b>Nervenlabor</b><p>Myelinscheide und Synapsen verändern und die Reaktionszeit messen.</p><span>Simulation öffnen →</span></a>" +
        "</div>" +
      "</div></section>" +

      (V.length ? '<section class="section"><div class="container">' +
        sectionHead("Lernvideos", "In fünf Minuten <em>durch ein Thema</em>", "Fünf Filme mit Sprecher, vielen Grafiken und Musik von NoCopyrightSounds – ideal als Einstieg oder Wiederholung.", "#/videos", "Alle Videos") +
        '<div class="video-grid">' + V.map(videoCard).join("") + "</div>" +
      "</div></section>" : "") +

      '<section class="section"><div class="container">' +
        '<div class="daily-grid"><div id="dailyHost">' + renderDaily() + "</div>" +
          '<div class="daily-card dark quote-card"><div><div class="quote-mark">„</div><blockquote>' + esc(D.quotes[dayOfYear() % D.quotes.length].t) + '</blockquote></div><cite>' + esc(D.quotes[dayOfYear() % D.quotes.length].s) + "</cite></div>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        '<div class="cta-band"><div><p class="kicker light">Bereit für die Klassenarbeit?</p><h2>Prüfe dein Wissen in <em>20 Fragen</em>.</h2><p>Die Klassenarbeit simuliert 20 Minuten Prüfung mit Timer, Note und Auswertung. Ohne Anmeldung, direkt im Browser.</p></div><a class="btn btn-gold" href="#/training">Klassenarbeit starten ' + icon("arrow") + "</a></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountHome() {
    mountDaily();
  }

  function mountDaily() {
    const card = $("#dailyCard");
    if (!card) return;
    card.querySelectorAll(".daily-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const q = dailyQuestion();
        const pick = Number(btn.dataset.i);
        const ok = pick === q.a;
        s.daily = { date: dayKey(), done: true, correct: ok, pick: pick };
        Store.save();
        recordAnswer(q._topic, ok);
        SFX.play(ok ? "correct" : "wrong");
        if (ok) confetti();
        const host = $("#dailyHost");
        if (host) { host.innerHTML = renderDaily(); mountDaily(); }
      });
    });
  }

  /* ---------------- Themen ---------------- */

  let topicFilter = "all";

  function renderThemen(initialArea) {
    topicFilter = initialArea && (initialArea === "all" || D.areas[initialArea]) ? initialArea : "all";
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) {
      return { id: k, name: D.areas[k].name };
    })).map(function (c) {
      return '<button class="filter-chip' + (topicFilter === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Themen</span></div>' +
        '<p class="eyebrow">Klasse 9 · G9</p><h1>Alle Themen im <em>Überblick</em></h1>' +
        '<p class="lead">Elf Themen aus fünf Bereichen. Wähle einen Schwerpunkt oder filtere nach Bereich.</p>' +
        '<div class="filter-bar">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="topicSearch" type="search" placeholder="Thema suchen …" aria-label="Themen durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="row-between" style="margin-bottom:14px"><p class="small muted" id="topicCount">' + D.topics.length + " Themen</p><p class=\"small muted\">" + totalQuestions() + " Quizfragen</p></div>" +
        '<h2 class="sr-only">Alle Themen</h2><div class="topic-grid" id="topicGrid">' + D.topics.map(function (t) {
          return '<div class="topic-wrap" data-area="' + t.area + '" data-search="' + esc((t.title + " " + t.short + " " + areaOf(t.area).name).toLowerCase()) + '">' + topicCard(t) + "</div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="topicEmpty">Kein Thema gefunden. Ändere den Filter oder den Suchbegriff.</div>' +
      "</div></section>" +
    "</div>";
  }

  function mountThemen() {
    const grid = $("#topicGrid");
    const search = $("#topicSearch");
    let q = "";
    function apply() {
      let shown = 0;
      $$(".topic-wrap", grid).forEach(function (w) {
        const areaOk = topicFilter === "all" || w.dataset.area === topicFilter;
        const searchOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = areaOk && searchOk;
        w.hidden = !show;
        if (show) shown++;
      });
      $("#topicCount").textContent = shown + (shown === 1 ? " Thema" : " Themen");
      $("#topicEmpty").classList.toggle("hidden", shown > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        topicFilter = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------------- Topic page ---------------- */

  function renderTopic(t) {
    const a = areaOf(t.area);
    const st = stat(t.id);
    const qp = pct(st.c, t.quiz.length);
    const lp = pct(lessonsDone(t), t.lessons.length);
    const idx = D.topics.indexOf(t);
    const prev = D.topics[(idx - 1 + D.topics.length) % D.topics.length];
    const next = D.topics[(idx + 1) % D.topics.length];
    const simId = simForTopic(t.id);
    const video = videoForTopic(t.id);
    const areaFormulas = D.formulas.filter(function (f) { return f.area === t.area; }).slice(0, 5);
    return '<div class="page" style="' + areaVars(t.area) + '">' +
      '<section class="topic-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/themen">Themen</a><span class="sep">/</span><span>' + esc(t.title) + "</span></div>" +
        '<div class="topic-hero-grid"><div>' +
          '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · Klasse 9</p>" +
          "<h1>" + esc(t.title) + "</h1><h2 class=\"sr-only\">Thema " + esc(t.title) + "</h2>" +
          '<p class="lead">' + esc(t.intro) + "</p>" +
          '<div class="topic-facts"><span class="fact-pill">' + icon("clock") + t.minutes + " Minuten</span><span class=\"fact-pill\">" + icon("book") + t.lessons.length + " Lektionen</span><span class=\"fact-pill\">" + icon("target") + t.quiz.length + " Quizfragen</span><span class=\"fact-pill\">" + icon("progress") + "Level " + t.level + "</span></div>" +
          '<div class="hero-cta"><a class="btn btn-primary" href="#/lektion/' + t.id + "/" + t.lessons[0].id + '">Erste Lektion starten ' + icon("arrow") + "</a>" +
          (video ? '<a class="btn btn-ghost" href="#/video/' + video.id + '">' + icon("play") + " Lernvideo</a>" : "") +
          (simId ? '<a class="btn btn-quiet" href="#/simulation/' + simId + '">' + icon("microscope") + " Simulation</a>" : "") + "</div>" +
        "</div>" +
        '<aside class="topic-aside"><h3>Das kannst du danach</h3><ul class="goal-list">' + t.goals.map(function (g, i) {
          return "<li><i>" + (i + 1) + "</i><span>" + esc(g) + "</span></li>";
        }).join("") + '</ul><div class="progress-row"><div class="pr-top"><span>Lektionen</span><b>' + lp + '%</b></div><div class="progress-bar"><i style="width:' + lp + '%"></i></div><div class="pr-top" style="margin-top:8px"><span>Quiz</span><b>' + qp + '%</b></div><div class="progress-bar"><i style="width:' + qp + '%"></i></div></div></aside>' +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container lesson-layout"><h2 class="sr-only">Thema und Lektionen</h2>' +
        '<div class="lesson-main">' +
          '<div class="lesson-list">' + t.lessons.map(function (l, i) {
            const done = !!s.lessons[lessonKey(t.id, l.id)];
            return '<a class="lesson-row' + (done ? " done" : "") + '" href="#/lektion/' + t.id + "/" + l.id + '"><span class="lesson-num">' + (done ? "✓" : i + 1) + '</span><span class="lesson-txt"><b>' + esc(l.title) + "</b><small>" + l.minutes + " Minuten · " + l.blocks.length + " Bausteine</small></span>" + icon("chevron") + "</a>";
          }).join("") + "</div>" +
          '<div class="merksatz"><b>Merke</b><p>' + esc(t.merksatz) + "</p></div>" +
          '<article class="lesson-card" id="quiz"><div class="quiz-head"><h3>Quiz zu diesem Thema</h3><span class="quiz-count" id="lessonQuizCount">' + t.quiz.length + " Fragen</span></div><div id=\"lessonQuiz\"></div></article>" +
          '<div class="row-between" style="margin-top:6px"><a class="btn btn-quiet small" href="#/thema/' + prev.id + '">← ' + esc(prev.title) + '</a><a class="btn btn-ghost small" href="#/thema/' + next.id + '">' + esc(next.title) + " →</a></div>" +
        "</div>" +
        '<aside class="lesson-side">' +
          '<div class="side-card"><h3>Lektionen</h3><nav class="side-nav">' + t.lessons.map(function (l, i) {
            return '<a href="#/lektion/' + t.id + "/" + l.id + '"><i></i>' + esc(l.title) + "</a>";
          }).join("") + '<a href="#quiz" data-scroll="quiz"><i></i>Quiz</a></nav></div>' +
          (video ? '<div class="side-card"><h3>Lernvideo</h3><p class="small muted">' + esc(video.subtitle) + ' · ' + esc(video.durationLabel) + '</p><a class="text-link" style="margin-top:8px" href="#/video/' + video.id + '">Video ansehen ' + icon("arrow") + "</a></div>" : "") +
          (simId ? '<div class="side-card"><h3>Simulation</h3><p class="small muted">Probiere die passende Simulation aus und verändere die Werte selbst.</p><a class="text-link" style="margin-top:8px" href="#/simulation/' + simId + '">Zum Labor ' + icon("arrow") + "</a></div>" : "") +
          '<div class="side-card"><h3>Prinzipien</h3>' + areaFormulas.map(function (f) {
            return '<p class="side-formula"><b>' + esc(f.name) + '</b><code>' + esc(f.formula) + "</code></p>";
          }).join("") + '<a class="text-link" style="margin-top:10px" href="#/prinzipien">Alle Prinzipien ' + icon("arrow") + "</a></div>" +
        "</aside>" +
      "</div></section>" +
    "</div>";
  }

  function mountTopic(t) {
    $$("[data-scroll]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        const el = document.getElementById(a.dataset.scroll);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });
    const root = $("#lessonQuiz");
    if (!root) return;
    root.innerHTML = '<div class="quiz-result" style="padding:22px 8px"><div class="big">' + t.quiz.length + '</div><h3>Fragen warten auf dich</h3><p>Beantworte die Fragen und merke dir die Begründungen. Falsche Antworten kosten nichts – sie zeigen dir, wo du nachlesen solltest.</p><button class="btn btn-primary" id="startLessonQuiz" type="button">' + icon("play") + " Quiz starten</button></div>";
    $("#startLessonQuiz").addEventListener("click", function () {
      SFX.play("click");
      startQuiz(root, topicQuestions(t), { mode: "topic", topicId: t.id, title: t.title, total: t.quiz.length });
    });
  }

  /* ---------------- Lesson page ---------------- */

  function blockHTML(b) {
    switch (b.t) {
      case "p":
        return "<p>" + esc(b.text) + "</p>";
      case "def":
        return '<div class="def-box"><span class="def-label">Definition</span><p><b>' + esc(b.term) + "</b> – " + esc(b.text) + "</p></div>";
      case "note":
        return '<aside class="note-box"><span class="note-icon">' + icon("spark") + "</span><div><b>" + esc(b.label || "Merke") + "</b><p>" + esc(b.text) + "</p></div></aside>";
      case "list":
        return '<ul class="lesson-list-ul">' + b.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      case "formula":
        return '<div class="formula-box"><div class="formula-lines">' + b.lines.map(function (l) { return "<code>" + esc(l) + "</code>"; }).join("") + "</div>" + (b.caption ? "<small>" + esc(b.caption) + "</small>" : "") + "</div>";
      case "example":
        return '<div class="example-box"><h3>' + icon("target") + "<span>" + esc(b.title) + "</span></h3><ol>" + b.steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ol><div class="example-result"><b>Ergebnis</b><span>' + esc(b.result) + "</span></div></div>";
      case "figure":
        return figureHTML(b.kind) + (b.caption ? "" : "");
      case "table":
        return '<table class="data-table"><thead><tr>' + b.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
      default:
        return "";
    }
  }

  function renderLesson(t, lesson) {
    const a = areaOf(t.area);
    const idx = t.lessons.indexOf(lesson);
    const prev = idx > 0 ? t.lessons[idx - 1] : null;
    const next = idx < t.lessons.length - 1 ? t.lessons[idx + 1] : null;
    const done = !!s.lessons[lessonKey(t.id, lesson.id)];
    return '<div class="page" style="' + areaVars(t.area) + '">' +
      '<section class="page-hero" style="padding-bottom:20px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/themen">Themen</a><span class="sep">/</span><a href="#/thema/' + t.id + '">' + esc(t.title) + '</a><span class="sep">/</span><span>Lektion ' + (idx + 1) + "</span></div>" +
        '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · " + esc(t.title) + "</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.6vw,56px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(lesson.title) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + lesson.minutes + " Minuten · " + t.lessons.length + " Lektionen im Thema</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container lesson-layout"><h2 class="sr-only">Thema und Lektionen</h2>' +
        '<div class="lesson-main">' +
          '<article class="lesson-card">' + lesson.blocks.map(blockHTML).join("") + "</article>" +
          '<div class="lesson-actions"><button class="btn ' + (done ? "btn-quiet" : "btn-primary") + '" id="markLesson" type="button" data-topic="' + t.id + '" data-lesson="' + lesson.id + '">' + (done ? icon("check") + " Gelernt" : icon("check") + " Lektion abschließen") + "</button>" +
          (next ? '<a class="btn btn-ghost" href="#/lektion/' + t.id + "/" + next.id + '">Nächste Lektion ' + icon("arrow") + "</a>" : '<a class="btn btn-primary" href="#/thema/' + t.id + '">Zum Quiz ' + icon("arrow") + "</a>") + "</div>" +
          '<div class="row-between lesson-nav-row">' + (prev ? '<a class="lesson-nav-link" href="#/lektion/' + t.id + "/" + prev.id + '">← <span><small>Vorherige Lektion</small><b>' + esc(prev.title) + "</b></span></a>" : "<span></span>") +
          '<a class="lesson-nav-link right" href="#/thema/' + t.id + '"><span><small>Zurück zum Thema</small><b>' + esc(t.title) + "</b></span> →</a></div>" +
        "</div>" +
        '<aside class="lesson-side">' +
          '<div class="side-card"><h3>In diesem Thema</h3><nav class="side-nav">' + t.lessons.map(function (l, i) {
            const d = !!s.lessons[lessonKey(t.id, l.id)];
            return '<a href="#/lektion/' + t.id + "/" + l.id + '"' + (l.id === lesson.id ? ' class="active"' : "") + '><i></i>' + (d ? "✓ " : "") + esc(l.title) + "</a>";
          }).join("") + "</nav></div>" +
          '<div class="side-card"><h3>Merksatz</h3><p class="side-quote">„' + esc(t.merksatz) + "“</p></div>" +
          '<div class="side-card"><h3>Weiterüben</h3><p class="small muted">Teste dich mit den ' + t.quiz.length + " Fragen zu diesem Thema.</p><a class=\"text-link\" style=\"margin-top:8px\" href=\"#/thema/" + t.id + '">Zum Quiz ' + icon("arrow") + "</a></div>" +
        "</aside>" +
      "</div></section>" +
    "</div>";
  }

  function mountLesson(t, lesson) {
    const btn = $("#markLesson");
    if (btn) btn.addEventListener("click", function () {
      const was = !!s.lessons[lessonKey(t.id, lesson.id)];
      if (was) { toast("Diese Lektion hast du schon abgeschlossen.", "xp", "✓"); return; }
      markLessonDone(t, lesson);
      btn.className = "btn btn-quiet";
      btn.innerHTML = icon("check") + " Gelernt";
    });
  }

  /* ---------------- Quiz engine ---------------- */

  let activeTimer = null;

  function clearActiveTimer() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  function gradeFor(p) {
    if (p >= 92) return 1;
    if (p >= 81) return 2;
    if (p >= 66) return 3;
    if (p >= 50) return 4;
    if (p >= 30) return 5;
    return 6;
  }
  function gradeLabel(g) {
    return { 1: "sehr gut", 2: "gut", 3: "befriedigend", 4: "ausreichend", 5: "mangelhaft", 6: "ungenügend" }[g];
  }

  function startQuiz(root, questions, opts) {
    clearActiveTimer();
    opts = opts || {};
    const total = questions.length;
    const state = { i: 0, score: 0, answers: [], done: false, remaining: opts.seconds || 0 };
    let timerEl = null;

    function drawTimer() {
      if (!timerEl) return;
      const m = Math.floor(state.remaining / 60);
      const sec = state.remaining % 60;
      timerEl.textContent = String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      timerEl.classList.toggle("warn", state.remaining <= 60);
    }

    function startTimer() {
      if (!opts.seconds) return;
      activeTimer = setInterval(function () {
        state.remaining -= 1;
        drawTimer();
        if (state.remaining <= 0) { clearActiveTimer(); finish(true); }
      }, 1000);
    }

    function draw() {
      if (state.done) return;
      const q = questions[state.i];
      const letters = ["A", "B", "C", "D"];
      root.innerHTML = '<div class="quiz-card" style="' + (q._area ? areaVars(q._area) : "") + '">' +
        '<div class="quiz-head"><h3>' + esc(opts.title || "Training") + '</h3><div style="display:flex;align-items:center;gap:9px"><span class="quiz-count">Frage ' + (state.i + 1) + " / " + total + "</span>" + (opts.seconds ? '<span class="timer" id="quizTimer">--:--</span>' : "") + "</div></div>" +
        '<div class="quiz-progress"><i style="width:' + Math.round((state.i / total) * 100) + '%"></i></div>' +
        '<p class="q-text">' + esc(q.q) + "</p>" +
        '<div class="options">' + q.options.map(function (o, i) {
          return '<button class="opt" type="button" data-i="' + i + '"><span class="key">' + letters[i] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="explain" id="quizExplain" hidden></div>' +
        '<div class="quiz-foot"><span class="hint" id="quizHint">Antippen, um zu antworten.</span><button class="btn btn-primary small" id="quizNext" type="button" hidden>Weiter ' + icon("arrow") + "</button></div>" +
        "</div>";
      timerEl = $("#quizTimer");
      drawTimer();
      let answered = false;
      $$(".opt", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const pick = Number(btn.dataset.i);
          const ok = pick === q.a;
          $$(".opt", root).forEach(function (b, i) {
            b.disabled = true;
            if (i === q.a) b.classList.add("correct");
            if (i === pick && !ok) b.classList.add("wrong");
          });
          state.answers.push({ q: q, pick: pick, ok: ok });
          if (ok) state.score++;
          recordAnswer(q._topic || opts.topicId, ok);
          SFX.play(ok ? "correct" : "wrong");
          const ex = $("#quizExplain");
          ex.hidden = false;
          ex.textContent = (ok ? "Richtig. " : "Richtig ist: " + q.options[q.a] + ". ") + q.e;
          const next = $("#quizNext");
          next.hidden = false;
          next.innerHTML = (state.i === total - 1 ? "Ergebnis ansehen " : "Weiter ") + icon("arrow");
          next.addEventListener("click", function () {
            SFX.play("click");
            state.i++;
            if (state.i >= total) finish(false);
            else draw();
          });
          $("#quizHint").textContent = ok ? "Stark! Weiter geht's." : "Kurz nachlesen lohnt sich.";
        });
      });
    }

    function finish(timeUp) {
      if (state.done) return;
      state.done = true;
      clearActiveTimer();
      const correct = state.score;
      const p = pct(correct, total);
      const grade = gradeFor(p);
      const wrong = state.answers.filter(function (a) { return !a.ok; });
      if (p === 100) { s.perfectRuns = (s.perfectRuns || 0) + 1; }
      if (opts.mode === "exam") {
        s.exams.push({ date: new Date().toISOString(), pct: p, correct: correct, total: total, grade: grade });
        if (s.exams.length > 12) s.exams = s.exams.slice(-12);
      }
      addXp(20 + (p >= 80 ? 20 : 0));
      Store.save();
      checkBadges();
      if (p >= 80) { confetti(); SFX.play("finish"); }
      else SFX.play("click");
      const title = p >= 92 ? "Sehr stark!" : p >= 66 ? "Das sitzt schon gut." : p >= 50 ? "Bestanden – mit Lücken." : "Noch eine Runde?";
      root.innerHTML = '<div class="quiz-card" style="' + (opts.mode === "exam" ? areaVars("zelle") : "") + '"><div class="quiz-result">' +
        '<div class="big">' + p + "%</div>" +
        "<h3>" + title + "</h3>" +
        "<p>" + (timeUp ? "Die Zeit ist abgelaufen. " : "") + "Du hast " + correct + " von " + total + " Fragen richtig beantwortet." + (opts.mode === "exam" ? " Note: <b>" + grade + " (" + gradeLabel(grade) + ")</b>." : "") + "</p>" +
        '<div class="score-line"><div><b>' + correct + "</b><span>richtig</span></div><div><b>" + (total - correct) + "</b><span>falsch</span></div><div><b>+" + (20 + (p >= 80 ? 20 : 0)) + "</b><span>XP</span></div></div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><button class="btn btn-primary" id="quizAgain" type="button">' + icon("reset") + ' Nochmal</button><a class="btn btn-ghost" href="#/themen">Zu den Themen</a><a class="btn btn-quiet" href="#/fortschritt">Fortschritt</a></div>' +
        (wrong.length ? '<div class="review-list"><h4 style="font-family:var(--display);font-size:13px;margin:6px 0 2px">Das solltest du nachlesen</h4>' + wrong.map(function (a) {
          return '<div class="review-item"><b>' + esc(a.q.q) + '</b><span class="no">Deine Antwort: ' + esc(a.q.options[a.pick]) + '</span><br><span class="ok">Richtig: ' + esc(a.q.options[a.q.a]) + "</span></div>";
        }).join("") + "</div>" : "") +
        "</div></div>";
      const again = $("#quizAgain");
      if (again) again.addEventListener("click", function () { startQuiz(root, questions, opts); });
    }

    draw();
    startTimer();
  }

  /* ---------------- Videos ---------------- */

  function renderVideos() {
    if (!V.length) {
      return '<div class="page">' +
        '<section class="page-hero"><div class="container">' +
          '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Videos</span></div>' +
          '<p class="eyebrow">Lernvideos</p><h1>Biologie in <em>Bewegung</em></h1>' +
          '<p class="lead">Die Lernfilme zu BioLab sind gerade in Arbeit. Bis dahin findest du alle Themen als Lektion mit Abbildungen, Quiz und Simulation.</p>' +
        "</div></section>" +
        '<section class="section tight"><div class="container">' +
          '<h2 class="sr-only">Lernvideos</h2>' +
          '<div class="panel" style="text-align:center;padding:48px 24px"><span class="sim-ico" style="margin:0 auto 14px">' + icon("play") + "</span>" +
          "<h3>Demnächst: kurze Filme zu Zelle, Genetik und Evolution</h3>" +
          '<p class="small muted" style="max-width:52ch;margin:10px auto 18px">Jeder Film wird Kapitelmarken und ein Transkript bekommen – wie in den anderen Labs. Solange lernst du am besten mit den Lektionen und Simulationen.</p>' +
          '<a class="btn btn-primary small" href="#/themen">Zu den Themen ' + icon("arrow") + "</a></div>" +
        "</div></section>" +
      "</div>";
    }
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Videos</span></div>' +
        '<p class="eyebrow">Lernvideos</p><h1>Biologie in <em>Bewegung</em></h1>' +
        '<p class="lead">Fünf Lernfilme mit deutscher Sprecherstimme, vielen Grafiken und Musik von NoCopyrightSounds. Jeder Film dauert vier bis fünf Minuten – ideal als Einstieg, Wiederholung oder für eine Vertretungsstunde.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><h2 class="sr-only">Alle Lernvideos</h2><div class="video-grid large">' + V.map(videoCard).join("") + "</div>" +
        '<div class="video-note"><span class="video-note-ico">' + icon("play") + '</span><div><b>So funktionieren die Filme</b><p>Jeder Film hat Kapitelmarken und ein vollständiges Transkript. Du kannst direkt zu einer Stelle springen oder den Film einfach laufen lassen. Die Musik stammt von NoCopyrightSounds (NCS) und ist auf jeder Videoseite mit Titel und Künstler nachgewiesen.</p></div></div>' +
      "</div></section>" +
    "</div>";
  }

  function renderVideo(id) {
    const v = videoById(id);
    if (!v) return null;
    const t = topicById(v.topic);
    return '<div class="page" style="' + areaVars(t ? t.area : "zelle") + '">' +
      '<section class="page-hero" style="padding-bottom:18px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/videos">Videos</a><span class="sep">/</span><span>' + esc(v.title) + "</span></div>" +
        '<p class="eyebrow" style="color:' + (t ? areaOf(t.area).color : "var(--oxblood)") + '">Folge ' + String(v.episode).padStart(2, "0") + " · " + esc(t ? areaOf(t.area).name : "Biologie") + "</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.8vw,58px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(v.title) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + esc(v.subtitle) + " · " + esc(v.durationLabel) + " Minuten</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="video-player-wrap"><video id="videoPlayer" controls preload="metadata" poster="' + v.poster + '"><source src="' + v.src + '" type="video/mp4"></video></div>' +
        '<div class="video-layout">' +
          '<div class="video-main"><div class="video-description"><h2>Worum geht es?</h2><p>' + esc(v.description) + "</p></div>" +
            '<div class="panel"><h3>Kapitel</h3><div class="chapter-list">' + v.chapters.map(function (c, i) {
              return '<button class="chapter-row" type="button" data-t="' + c.t + '"><span class="chapter-no">' + String(i + 1).padStart(2, "0") + '</span><span class="chapter-txt"><b>' + esc(c.title) + "</b><small>" + esc(c.label) + " · " + timeLabel(c.t) + "</small></span><span class=\"chapter-time\">" + timeLabel(c.t) + "</span></button>";
            }).join("") + "</div></div>" +
            '<details class="panel transcript"><summary>Transkript anzeigen</summary><div class="transcript-body">' + v.chapters.map(function (c) {
              return "<p><b>" + esc(c.title) + ".</b> " + esc(c.text) + "</p>";
            }).join("") + "</div></details>" +
          "</div>" +
          '<aside class="video-side">' +
            '<div class="side-card"><h3>Passendes Thema</h3><p class="small muted">' + esc(t ? t.short : "") + '</p><a class="text-link" style="margin-top:8px" href="#/thema/' + v.topic + '">Zum Thema ' + icon("arrow") + "</a></div>" +
            ((v.music && v.music.length) ? '<div class="side-card"><h3>Musik</h3><ul class="credit-list">' + v.music.map(function (m) {
              return "<li><b>" + esc(m.artist) + " – " + esc(m.title) + "</b><span>NoCopyrightSounds (NCS)</span><a href=\"" + esc(m.ncs) + "\" target=\"_blank\" rel=\"noopener\">Free Download ↗</a> · <a href=\"" + esc(m.youtube) + "\" target=\"_blank\" rel=\"noopener\">YouTube ↗</a></li>";
            }).join("") + '</ul><p class="small muted" style="margin-top:8px">Music provided by NoCopyrightSounds. Freie Nutzung mit Namensnennung.</p></div>' : "") +
            ((v.credits && v.credits.length) ? '<div class="side-card"><h3>Bildnachweise</h3><ul class="credit-list">' + v.credits.map(function (c) {
              return "<li><b>" + esc(c.artist) + "</b><span>" + esc(c.license) + '</span><a href="' + esc(c.page) + '" target="_blank" rel="noopener">Wikimedia Commons ↗</a></li>';
            }).join("") + "</ul></div>" : "") +
            '<div class="side-card"><h3>Weiterlernen</h3><p class="small muted">Teste dein Wissen mit den Quizfragen zu diesem Thema.</p><a class="text-link" style="margin-top:8px" href="#/thema/' + v.topic + '">Zum Quiz ' + icon("arrow") + "</a></div>" +
          "</aside>" +
        "</div>" +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/videos">← Alle Videos</a><a class="btn btn-primary small" href="#/thema/' + v.topic + '">Thema öffnen ' + icon("arrow") + "</a></div>" +
      "</div></section></div>";
  }

  function mountVideo(id) {
    const v = videoById(id);
    const player = $("#videoPlayer");
    if (!v || !player) return;
    let marked = false;
    function seen() {
      if (marked) return;
      marked = true;
      markVideoWatched(v.id);
    }
    player.addEventListener("play", seen);
    player.addEventListener("ended", seen);
    $$(".chapter-row").forEach(function (b) {
      b.addEventListener("click", function () {
        const t = Number(b.dataset.t);
        if (isFinite(t)) {
          player.currentTime = t;
          player.play().catch(function () {});
          seen();
          SFX.play("click");
        }
      });
    });
  }

  /* ---------------- Simulations ---------------- */

  let activeCleanup = null;

  const SIMS = [
    { id: "zelle", area: "zelle", name: "Zelllabor", icon: "cell", desc: "Tier- und Pflanzenzelle erkunden: Organellen antippen und ihre Aufgaben lesen.", topic: "zelle-bau" },
    { id: "mendel", area: "genetik", name: "Erbgangslabor", icon: "gene", desc: "Eltern kreuzen und im Kreuzungsschema sehen, welche Merkmale die Nachkommen haben.", topic: "mendel" },
    { id: "reflex", area: "nerven", name: "Nervenlabor", icon: "neuron", desc: "Reiz auslösen und beobachten, wie Myelinscheide und Synapsen die Reaktionszeit verändern.", topic: "neuron" }
  ];

  function renderSims() {
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Simulationen</span></div>' +
        '<p class="eyebrow">Simulationslabor</p><h1>Biologie zum <em>Anfassen</em></h1>' +
        '<p class="lead">Tippe Organellen an, kreuze Erbsen oder verfolge ein Nervensignal. Die Simulationen laufen komplett in deinem Browser – ohne Installation und ohne Datenübertragung.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><h2 class="sr-only">Alle Simulationen</h2><div class="sim-grid">' + SIMS.map(function (sim) {
        return '<a class="sim-card" href="#/simulation/' + sim.id + '" style="' + areaVars(sim.area) + '"><span class="sim-card-top"><span class="sim-ico">' + icon(sim.icon) + "</span>" + (s.sims.indexOf(sim.id) !== -1 ? '<span class="sim-done">ausprobiert</span>' : "") + "</span><h3>" + esc(sim.name) + "</h3><p>" + esc(sim.desc) + '</p><span class="text-link">Labor öffnen ' + icon("arrow") + "</span></a>";
      }).join("") + "</div></div></section>" +
    "</div>";
  }

  function cellSimSvg() {
    return '<svg viewBox="0 0 640 420" role="img" aria-label="Interaktive Zelle">' +
      '<ellipse class="plant-only" cx="320" cy="210" rx="304" ry="194" fill="none" stroke="#1f6b3a" stroke-width="12" opacity=".55"/>' +
      '<ellipse class="cell-org" data-org="membrane" cx="320" cy="210" rx="282" ry="174" fill="#e7f4ea" stroke="#2f8f4e" stroke-width="3.5"/>' +
      '<ellipse class="plant-only" cx="320" cy="210" rx="270" ry="162" fill="none" stroke="#2f8f4e" stroke-width="1.4" opacity=".5"/>' +
      '<circle class="cell-org" data-org="nucleus" cx="286" cy="196" r="62" fill="#efe9fb" stroke="#7b4bd8" stroke-width="3"/>' +
      '<circle cx="286" cy="196" r="19" fill="#7b4bd8" opacity=".7" pointer-events="none"/>' +
      '<circle cx="286" cy="196" r="62" fill="none" stroke="#7b4bd8" stroke-width="7" opacity=".14" pointer-events="none"/>' +
      '<g class="cell-org" data-org="mito"><ellipse cx="446" cy="286" rx="46" ry="23" transform="rotate(18 446 286)" fill="#fbe9e7" stroke="#c0392b" stroke-width="3"/><path d="M414 286l14-10 14 10 14-10 14 10 14-10" stroke="#c0392b" stroke-width="2.4" fill="none"/></g>' +
      '<g class="cell-org" data-org="mito"><ellipse cx="152" cy="122" rx="42" ry="21" transform="rotate(-16 152 122)" fill="#fbe9e7" stroke="#c0392b" stroke-width="3"/><path d="M124 122l12-9 12 9 12-9 12 9 12-9" stroke="#c0392b" stroke-width="2.2" fill="none"/></g>' +
      '<path class="cell-org" data-org="er" d="M350 236c-30 0-30-40 0-40s30 40 60 40 30-40 60-40" stroke="#2472a4" stroke-width="3" fill="none"/>' +
      '<g class="cell-org" data-org="golgi"><path d="M430 108a36 36 0 0 1 0 42M446 98a50 50 0 0 1 0 62M462 88a64 64 0 0 1 0 82" stroke="#b07a18" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
      '<g class="cell-org" data-org="ribo" fill="#211c16"><circle cx="196" cy="268" r="4"/><circle cx="210" cy="278" r="4"/><circle cx="186" cy="284" r="4"/><circle cx="390" cy="128" r="4"/><circle cx="404" cy="136" r="4"/><circle cx="380" cy="142" r="4"/></g>' +
      '<circle class="cell-org animal-only" data-org="lysosome" cx="196" cy="332" r="23" fill="#fbf1dd" stroke="#b07a18" stroke-width="3"/>' +
      '<ellipse class="cell-org plant-only" data-org="vacuole" cx="330" cy="296" rx="132" ry="66" fill="#e6f1f8" stroke="#2472a4" stroke-width="3" opacity=".9"/>' +
      '<g class="cell-org plant-only" data-org="chloroplast"><ellipse cx="176" cy="230" rx="30" ry="16" transform="rotate(24 176 230)" fill="#d9f0df" stroke="#1f6b3a" stroke-width="2.6"/><ellipse cx="482" cy="196" rx="30" ry="16" transform="rotate(-20 482 196)" fill="#d9f0df" stroke="#1f6b3a" stroke-width="2.6"/></g>' +
      '<ellipse class="plant-only" cx="320" cy="210" rx="304" ry="194" fill="none" stroke="#1f6b3a" stroke-width="12" opacity=".55" pointer-events="none"/>' +
      '<g font-family="Inter, sans-serif" font-size="11" fill="#4a4035" pointer-events="none">' +
        '<text x="286" y="200" text-anchor="middle" font-weight="700" fill="#7b4bd8">Zellkern</text>' +
        '<text x="446" y="291" text-anchor="middle" fill="#c0392b">Mitochondrium</text>' +
        '<text x="438" y="60" text-anchor="middle" fill="#b07a18">Golgi</text>' +
        '<text x="368" y="326" text-anchor="middle" fill="#2472a4">ER</text>' +
        '<text x="196" y="364" text-anchor="middle" fill="#b07a18">Lysosom</text>' +
        '<text class="plant-only" x="330" y="300" text-anchor="middle" fill="#2472a4">Vakuole</text>' +
      "</g>" +
      '<text x="320" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#7d7261">Organell antippen</text>' +
    "</svg>";
  }

  const CELL_INFO = {
    membrane: { name: "Zellmembran", text: "Grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen. Sie ist selektiv permeabel." },
    wall: { name: "Zellwand", text: "Feste Stützschicht aus Cellulose. Sie gibt der Pflanzenzelle Halt und schützt vor Druck." },
    nucleus: { name: "Zellkern", text: "Enthält die DNA und steuert über die Proteinbiosynthese alle Vorgänge der Zelle." },
    mito: { name: "Mitochondrium", text: "Ort der Zellatmung: Hier wird aus Glukose und Sauerstoff ATP gewonnen – die Energiewährung der Zelle." },
    ribo: { name: "Ribosom", text: "Baut Proteine aus Aminosäuren zusammen. Die Bauanleitung kommt als mRNA aus dem Zellkern." },
    er: { name: "Endoplasmatisches Retikulum", text: "Transportnetz für Proteine und Lipide. Am rauen ER sitzen Ribosomen." },
    golgi: { name: "Golgi-Apparat", text: "Modifiziert, sortiert und verpackt Proteine in Vesikel für den Transport." },
    vacuole: { name: "Vakuole", text: "Große Speicherblase der Pflanzenzelle. Sie speichert Wasser und erzeugt den Zellinnendruck (Turgor)." },
    chloroplast: { name: "Chloroplast", text: "Ort der Fotosynthese. Mit Chlorophyll wird Lichtenergie in chemische Energie umgewandelt." },
    lysosome: { name: "Lysosom", text: "Verdauungsorganell der Tierzelle. Es zerlegt Stoffe mit Enzymen." }
  };

  function renderSim(id) {
    const sim = SIMS.find(function (x) { return x.id === id; });
    if (!sim) return null;
    const a = areaOf(sim.area);
    let body = "";
    if (id === "zelle") {
      body = '<div class="sim-layout"><div class="sim-stage sim-stage-pad"><div id="cellHost" class="cell-host">' + cellSimSvg() + "</div></div>" +
        '<aside class="sim-panel"><h3>Zelle erkunden</h3>' +
          '<div class="sim-tabs" id="cellKind"><button class="filter-chip active" type="button" data-kind="tier">Tierzelle</button><button class="filter-chip" type="button" data-kind="pflanze">Pflanzenzelle</button></div>' +
          '<div class="org-info"><span class="org-label">Organell</span><h4 id="orgName">Zellkern</h4><p id="orgText">' + esc(CELL_INFO.nucleus.text) + "</p></div>" +
          '<div class="pill-row" id="orgChips">' + Object.keys(CELL_INFO).map(function (k) {
            return '<button class="filter-chip" type="button" data-org="' + k + '"' + (k === "vacuole" || k === "chloroplast" || k === "wall" ? ' data-plant="1"' : "") + '>' + esc(CELL_INFO[k].name) + "</button>";
          }).join("") + "</div>" +
          '<p class="small muted">Tippe im Bild auf ein Organell oder wähle einen Namen. Wechsle zwischen Tier- und Pflanzenzelle, um die Unterschiede zu sehen.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Jede Zelle ist arbeitsteilig aufgebaut. Der Zellkern enthält die Baupläne, Mitochondrien liefern Energie, Ribosomen bauen Proteine, und Membranen regeln den Stoffaustausch. Pflanzenzellen besitzen zusätzlich Zellwand, Chloroplasten und eine große Vakuole – deshalb sind sie stabiler und können Fotosynthese betreiben.</p></div>';
    } else if (id === "mendel") {
      body = '<div class="sim-layout"><div class="sim-stage sim-stage-pad"><div id="mendelHost" class="mendel-host"></div></div>' +
        '<aside class="sim-panel"><h3>Kreuzung einstellen</h3>' +
          '<p class="sim-label">Pflanze 1</p><div class="sim-tabs gen-pick" data-parent="1"><button class="filter-chip" type="button" data-geno="AA">AA</button><button class="filter-chip active" type="button" data-geno="Aa">Aa</button><button class="filter-chip" type="button" data-geno="aa">aa</button></div>' +
          '<p class="sim-label">Pflanze 2</p><div class="sim-tabs gen-pick" data-parent="2"><button class="filter-chip" type="button" data-geno="AA">AA</button><button class="filter-chip active" type="button" data-geno="Aa">Aa</button><button class="filter-chip" type="button" data-geno="aa">aa</button></div>' +
          '<div class="sim-readout"><div><span>Genotypen</span><b id="roGeno">1 AA : 2 Aa : 1 aa</b></div><div><span>Phänotypen</span><b id="roPheno">3 violett : 1 weiß</b></div></div>' +
          '<p class="small muted">A ist dominant (violett), a ist rezessiv (weiß). Das Kreuzungsschema zeigt alle möglichen Kombinationen der Keimzellen.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Jede Elternpflanze gibt genau ein Allel pro Gen weiter. Bei Aa × Aa entstehen die Kombinationen AA, Aa, Aa und aa. Drei davon enthalten mindestens ein A und blühen violett, nur aa blüht weiß. Bei AA × aa sind dagegen alle Nachkommen Aa und damit uniform violett.</p></div>';
    } else if (id === "reflex") {
      body = '<div class="sim-layout"><div class="sim-stage"><canvas id="nerveCanvas" width="900" height="420"></canvas></div>' +
        '<aside class="sim-panel"><h3>Nervenbahn steuern</h3>' +
          '<label class="sim-control"><span>Myelinscheide <b id="myelinOut">70 %</b></span><input id="myelin" type="range" min="0" max="100" step="5" value="70"></label>' +
          '<label class="sim-control"><span>Synapsen <b id="synOut">2</b></span><input id="synapses" type="range" min="1" max="4" step="1" value="2"></label>' +
          '<div class="sim-buttons"><button class="btn btn-primary small" id="simFire" type="button">' + icon("play") + ' Reiz auslösen</button></div>' +
          '<div class="sim-readout"><div><span>Leitungsgeschwindigkeit</span><b id="roSpeed">70 m/s</b></div><div><span>Reaktionszeit</span><b id="roTime">31 ms</b></div></div>' +
          '<p class="small muted">Je dicker die Myelinscheide, desto schneller springt die Erregung von Schnürring zu Schnürring. Jede Synapse kostet zusätzlich Zeit.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Ein Reiz löst am Axonhügel ein Aktionspotential aus. Bei markhaltigen Nervenfasern springt die Erregung saltatorisch von einem Schnürring zum nächsten – das ist deutlich schneller als die kontinuierliche Leitung bei marklosen Fasern. An jeder Synapse wird das Signal chemisch übertragen, was einige Millisekunden Verzögerung kostet. So entsteht die Reaktionszeit zwischen Reiz und Muskelantwort.</p></div>';
    }
    return '<div class="page" style="' + areaVars(sim.area) + '">' +
      '<section class="page-hero" style="padding-bottom:20px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/simulationen">Simulationen</a><span class="sep">/</span><span>' + esc(sim.name) + "</span></div>" +
        '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · Interaktiv</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.8vw,58px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(sim.name) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + esc(sim.desc) + "</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container"><h2 class="sr-only">Simulation</h2>' + body +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/simulationen">← Alle Simulationen</a><a class="btn btn-primary small" href="#/thema/' + sim.topic + '">Passendes Thema ' + icon("arrow") + "</a></div>" +
      "</div></section></div>";
  }

  function mountSim(id) {
    markSimUsed(id);
    if (id === "zelle") mountCellSim();
    if (id === "mendel") mountMendelSim();
    if (id === "reflex") mountReflexSim();
  }

  function mountCellSim() {
    const host = $("#cellHost");
    if (!host) return;
    let kind = "tier";
    function setOrg(key) {
      const info = CELL_INFO[key];
      if (!info) return;
      $("#orgName").textContent = info.name;
      $("#orgText").textContent = info.text;
      $$(".cell-org", host).forEach(function (g) { g.classList.toggle("active", g.dataset.org === key); });
      $$("#orgChips [data-org]").forEach(function (b) { b.classList.toggle("active", b.dataset.org === key); });
      SFX.play("tap");
    }
    function setKind(next) {
      kind = next;
      $$("#cellKind .filter-chip").forEach(function (b) { b.classList.toggle("active", b.dataset.kind === kind); });
      $$("#orgChips [data-plant]").forEach(function (b) { b.hidden = kind !== "pflanze"; });
      host.querySelectorAll(".plant-only").forEach(function (el) { el.style.display = kind === "pflanze" ? "" : "none"; });
      host.querySelectorAll(".animal-only").forEach(function (el) { el.style.display = kind === "pflanze" ? "none" : ""; });
      if (kind === "pflanze") setOrg("chloroplast");
      else setOrg("nucleus");
      SFX.play("click");
    }
    $$("#cellKind .filter-chip").forEach(function (b) { b.addEventListener("click", function () { setKind(b.dataset.kind); }); });
    $$("#orgChips [data-org]").forEach(function (b) {
      b.hidden = !!b.dataset.plant;
      b.addEventListener("click", function () { setOrg(b.dataset.org); });
    });
    $$(".cell-org", host).forEach(function (g) {
      g.addEventListener("click", function () { setOrg(g.dataset.org); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOrg(g.dataset.org); } });
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
    });
    setOrg("nucleus");
  }

  function mountMendelSim() {
    const host = $("#mendelHost");
    if (!host) return;
    let p1 = "Aa";
    let p2 = "Aa";

    function draw() {
      const alleles1 = p1.split("");
      const alleles2 = p2.split("");
      const combos = [alleles1[0] + alleles2[0], alleles1[0] + alleles2[1], alleles1[1] + alleles2[0], alleles1[1] + alleles2[1]].map(function (g) {
        return g.split("").sort().join("");
      });
      const cells = combos.map(function (g) {
        const dom = g.indexOf("A") !== -1;
        return '<div class="pn-cell' + (dom ? " dom" : "") + '">' + g + "</div>";
      });
      host.innerHTML = '<div class="punnett-title">' + p1 + " × " + p2 + "</div>" +
        '<div class="punnett">' +
          '<div class="pn-corner"></div><div class="pn-head">' + alleles2[0] + '</div><div class="pn-head">' + alleles2[1] + "</div>" +
          '<div class="pn-head">' + alleles1[0] + "</div>" + cells[0] + cells[1] +
          '<div class="pn-head">' + alleles1[1] + "</div>" + cells[2] + cells[3] +
        "</div>";
      const counts = { AA: 0, Aa: 0, aa: 0 };
      combos.forEach(function (g) { counts[g] = (counts[g] || 0) + 1; });
      const geno = ["AA", "Aa", "aa"].filter(function (g) { return counts[g]; }).map(function (g) { return counts[g] + " " + g; }).join(" : ");
      const violett = combos.filter(function (g) { return g.indexOf("A") !== -1; }).length;
      const weiss = 4 - violett;
      $("#roGeno").textContent = geno;
      $("#roPheno").textContent = violett + " violett : " + weiss + " weiß";
    }

    $$(".gen-pick").forEach(function (group) {
      const parent = group.dataset.parent;
      $$(".filter-chip", group).forEach(function (b, i) {
        if (i === 0) b.dataset.geno = "AA";
        b.addEventListener("click", function () {
          $$(".filter-chip", group).forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active");
          if (parent === "1") p1 = b.dataset.geno; else p2 = b.dataset.geno;
          draw();
          SFX.play("tap");
        });
      });
    });
    draw();
  }

  function mountReflexSim() {
    const canvas = $("#nerveCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const myelinEl = $("#myelin"), synEl = $("#synapses");
    const outM = $("#myelinOut"), outS = $("#synOut");
    const roSpeed = $("#roSpeed"), roTime = $("#roTime");
    let firing = false, raf = 0, started = 0, progress = 0;

    function speedFor(m) { return 3 + m * 0.97; }
    function updateReadout() {
      const m = Number(myelinEl.value), syn = Number(synEl.value);
      outM.textContent = m + " %";
      outS.textContent = syn;
      roSpeed.textContent = fmt(speedFor(m), 0) + " m/s";
      roTime.textContent = fmt(1000 / speedFor(m) + syn * 2 + 12, 0) + " ms";
    }

    function draw(p) {
      const W = canvas.width, H = canvas.height;
      const m = Number(myelinEl.value) / 100;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#f7f3ec"; ctx.fillRect(24, 24, W - 48, H - 48);
      ctx.font = "12px Inter, sans-serif"; ctx.fillStyle = "#7d7261"; ctx.textAlign = "left";
      ctx.fillText("Reiz", 36, 54); ctx.fillText("Axon", 390, 120); ctx.fillText("Synapse", 730, 120); ctx.fillText("Muskel", 800, 176);

      // soma
      ctx.fillStyle = "#e6f1f8"; ctx.strokeStyle = "#2472a4"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(96, 250, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2472a4"; ctx.beginPath(); ctx.arc(96, 250, 11, 0, Math.PI * 2); ctx.fill();
      // dendrites
      ctx.strokeStyle = "#2472a4"; ctx.lineWidth = 4;
      [[96, 216, 60, 170], [96, 216, 120, 158], [70, 250, 36, 234], [96, 284, 56, 316]].forEach(function (l) {
        ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(l[2], l[3]); ctx.stroke();
      });
      // axon
      ctx.strokeStyle = "#2472a4"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(130, 250); ctx.lineTo(700, 250); ctx.stroke();
      // myelin segments
      const segs = 1 + Math.round(m * 6);
      const startX = 170, endX = 680, span = (endX - startX) / segs;
      ctx.fillStyle = "#fbf1dd"; ctx.strokeStyle = "#b07a18"; ctx.lineWidth = 2.4;
      for (let i = 0; i < segs; i++) {
        const x = startX + i * span;
        ctx.beginPath(); ctx.roundRect(x + 4, 232, Math.max(8, span - 8), 36, 12); ctx.fill(); ctx.stroke();
      }
      // terminal + muscle
      ctx.strokeStyle = "#2472a4"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(700, 250); ctx.lineTo(748, 250); ctx.stroke();
      ctx.fillStyle = "#fbe9e7"; ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(770, 208, 100, 84, 20); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(790, 232); ctx.lineTo(850, 232); ctx.moveTo(786, 252); ctx.lineTo(854, 252); ctx.moveTo(790, 272); ctx.lineTo(850, 272); ctx.stroke();

      // pulse
      if (firing) {
        const pos = 96 + Math.min(1, p / 0.82) * 604;
        const synPhase = p > 0.82 && p < 0.94;
        const musclePhase = p >= 0.94;
        if (!synPhase && !musclePhase) {
          ctx.fillStyle = "#c0392b";
          ctx.beginPath(); ctx.arc(pos, 250, 11 + 4 * Math.sin(p * 30), 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = .2;
          ctx.beginPath(); ctx.arc(pos, 250, 22, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        } else if (synPhase) {
          ctx.fillStyle = "#b07a18";
          [[740, 226], [756, 244], [738, 264], [756, 278]].forEach(function (pt) {
            ctx.beginPath(); ctx.arc(pt[0], pt[1], 5, 0, Math.PI * 2); ctx.fill();
          });
        } else if (musclePhase) {
          ctx.strokeStyle = "rgba(192,57,43,.8)"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(820, 250, 60 + 12 * Math.sin((p - 0.94) * 60), 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.textAlign = "center"; ctx.font = "600 13px Inter, sans-serif"; ctx.fillStyle = "#4a4035";
      ctx.fillText("Myelinscheide: " + Number(myelinEl.value) + " %", W / 2, 368);
      ctx.font = "12px Inter, sans-serif"; ctx.fillStyle = "#7d7261";
      ctx.fillText("Die Erregung springt von Schnürring zu Schnürring.", W / 2, 390);
    }

    function frame(ts) {
      if (!firing) return;
      if (!started) started = ts;
      const dur = 900 + (1 - Number(myelinEl.value) / 100) * 900;
      progress = Math.min(1, (ts - started) / dur);
      draw(progress);
      if (progress < 1) raf = requestAnimationFrame(frame);
      else {
        firing = false;
        setTimeout(function () { if (!firing) { progress = 0; draw(0); } }, 500);
      }
    }

    function fire() {
      if (firing) return;
      firing = true; started = 0; progress = 0;
      SFX.play("whoosh");
      raf = requestAnimationFrame(frame);
    }

    myelinEl.addEventListener("input", function () { updateReadout(); if (!firing) draw(progress); });
    synEl.addEventListener("input", updateReadout);
    $("#simFire").addEventListener("click", fire);
    activeCleanup = function () { firing = false; cancelAnimationFrame(raf); };
    updateReadout();
    draw(0);
  }

  /* ---------------- Formeln ---------------- */

  let formulaArea = "all";

  function renderFormeln() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) { return { id: k, name: D.areas[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (formulaArea === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Prinzipien</span></div>' +
        '<p class="eyebrow">Prinzipiensammlung</p><h1>Die Regeln, die <em>zählen</em></h1>' +
        '<p class="lead">' + D.formulas.length + ' Prinzipien aus fünf Bereichen – von der Zelltheorie über die Mendelschen Regeln bis zum Regelkreis. Durchsuchbar und nach Bereich filterbar.</p>' +
        '<div class="filter-bar">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="formulaSearch" type="search" placeholder="Prinzip oder Begriff suchen …" aria-label="Prinzipien durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><h2 class="sr-only">Alle Prinzipien</h2><div class="formula-grid" id="formulaGrid">' + D.formulas.map(function (f) {
        return '<div class="formula-card" data-area="' + f.area + '" data-search="' + esc((f.name + " " + f.formula + " " + f.vars).toLowerCase()) + '" style="' + areaVars(f.area) + '"><span class="formula-area">' + esc(areaOf(f.area).name) + '</span><h3>' + esc(f.name) + '</h3><div class="formula-main"><code>' + esc(f.formula) + '</code></div><p class="formula-vars">' + esc(f.vars) + '</p><p class="formula-note">' + esc(f.note) + "</p></div>";
      }).join("") + '</div><div class="empty-note hidden" id="formulaEmpty">Kein Prinzip gefunden.</div></div></section>' +
    "</div>";
  }

  function mountFormeln() {
    let q = "";
    function apply() {
      let n = 0;
      $$(".formula-card").forEach(function (c) {
        const areaOk = formulaArea === "all" || c.dataset.area === formulaArea;
        const qOk = !q || c.dataset.search.indexOf(q) !== -1;
        const show = areaOk && qOk;
        c.hidden = !show;
        if (show) n++;
      });
      $("#formulaEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        formulaArea = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    const search = $("#formulaSearch");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------------- Glossary / flashcards ---------------- */

  let glossArea = "all";
  let glossLetter = "all";
  let flashIndex = 0;
  let flashRevealed = false;

  function renderBegriffe() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) { return { id: k, name: D.areas[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (glossArea === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Begriffe</span></div>' +
        '<p class="eyebrow">Fachsprache</p><h1>Begriffe, die <em>tragen</em></h1>' +
        '<p class="lead">' + D.glossary.length + ' Fachbegriffe aus Zelle, Genetik, Evolution, Immunbiologie und Nerven & Hormonen. Lerne sie als Liste oder im Karteikartenmodus.</p>' +
        '<div class="glossary-tools">' + chips + '<button class="btn btn-ghost small" id="flashToggle" type="button">' + icon("cards") + ' Karteikarten</button><div class="search-wrap">' + icon("search") + '<input id="glossSearch" type="search" placeholder="Begriff suchen …" aria-label="Begriffe durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div id="glossList">' +
          '<div class="alpha-index" id="alphaIndex">' + letters.map(function (l) {
            const has = D.glossary.some(function (g) { return g.t.charAt(0).toUpperCase() === l; });
            return '<button type="button" data-letter="' + l + '"' + (has ? "" : " disabled") + ">" + l + "</button>";
          }).join("") + "</div>" +
          '<div class="glossary-grid" id="glossGrid">' + D.glossary.map(function (g) {
            return '<div class="term-wrap" data-area="' + g.area + '" data-letter="' + esc(g.t.charAt(0).toUpperCase()) + '" data-search="' + esc((g.t + " " + g.d).toLowerCase()) + '" style="' + areaVars(g.area) + '"><div class="term-card"><b>' + esc(g.t) + "</b><p>" + esc(g.d) + '</p><span class="term-era">' + esc(areaOf(g.area).name) + "</span></div></div>";
          }).join("") + "</div>" +
          '<div class="empty-note hidden" id="glossEmpty">Kein Begriff gefunden.</div>' +
        "</div>" +
        '<div id="flashMode" class="hidden"><div class="flash-wrap"><div class="flashcard" id="flashcard"><span class="fc-label">Karteikarte · <span id="flashCounter">1 / ' + D.glossary.length + '</span></span><div class="fc-term" id="flashTerm">–</div><div class="fc-def" id="flashDef" hidden></div><span class="fc-hint" id="flashHint">Antippen, um die Definition zu zeigen</span></div></div>' +
          '<div class="flash-controls"><button class="btn btn-quiet small" id="flashPrev" type="button">← Zurück</button><button class="btn btn-ghost small" id="flashKnow" type="button">' + icon("check") + ' Gewusst</button><button class="btn btn-primary small" id="flashNext" type="button">Weiter ' + icon("arrow") + "</button></div>" +
          '<p class="center small muted mt-16"><button class="text-link" id="flashExit" type="button" style="background:none;border:0">Zur Liste zurück</button></p>' +
        "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountGlossary() {
    let q = "";
    function apply() {
      let n = 0;
      $$(".term-wrap").forEach(function (w) {
        const areaOk = glossArea === "all" || w.dataset.area === glossArea;
        const letterOk = glossLetter === "all" || w.dataset.letter === glossLetter;
        const qOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = areaOk && letterOk && qOk;
        w.hidden = !show;
        if (show) n++;
      });
      $("#glossEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        glossArea = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    $$("#alphaIndex button").forEach(function (b) {
      b.addEventListener("click", function () {
        glossLetter = glossLetter === b.dataset.letter ? "all" : b.dataset.letter;
        $$("#alphaIndex button").forEach(function (x) {
          x.style.background = x === b && glossLetter !== "all" ? "var(--ink)" : "";
          x.style.color = x === b && glossLetter !== "all" ? "#fff" : "";
        });
        apply();
      });
    });
    const search = $("#glossSearch");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });

    function drawFlash() {
      const g = D.glossary[flashIndex % D.glossary.length];
      $("#flashCounter").textContent = (flashIndex % D.glossary.length + 1) + " / " + D.glossary.length;
      $("#flashTerm").textContent = g.t;
      $("#flashDef").textContent = g.d;
      $("#flashDef").hidden = !flashRevealed;
      $("#flashHint").textContent = flashRevealed ? "Antippen, um die Definition zu verbergen" : "Antippen, um die Definition zu zeigen";
      $("#flashcard").style.setProperty("--area", areaOf(g.area).color);
    }
    function showFlash(on) {
      $("#glossList").classList.toggle("hidden", on);
      $("#flashMode").classList.toggle("hidden", !on);
      if (on) { flashRevealed = false; drawFlash(); }
      $("#flashToggle").innerHTML = on ? icon("book") + " Zur Liste" : icon("cards") + " Karteikarten";
    }
    $("#flashToggle").addEventListener("click", function () {
      showFlash($("#flashMode").classList.contains("hidden"));
      SFX.play("click");
    });
    $("#flashExit").addEventListener("click", function () { showFlash(false); });
    $("#flashcard").addEventListener("click", function () { flashRevealed = !flashRevealed; drawFlash(); SFX.play("tap"); });
    $("#flashPrev").addEventListener("click", function () { flashIndex = (flashIndex - 1 + D.glossary.length) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashNext").addEventListener("click", function () { flashIndex = (flashIndex + 1) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashKnow").addEventListener("click", function () {
      const g = D.glossary[flashIndex % D.glossary.length];
      markTermKnown(g.t);
      SFX.play("coin");
      flashIndex = (flashIndex + 1) % D.glossary.length;
      flashRevealed = false;
      drawFlash();
    });
    apply();
  }

  /* ---------------- Training ---------------- */

  function renderTraining() {
    const areaChips = Object.keys(D.areas).map(function (k) {
      return '<button class="filter-chip" type="button" data-area="' + k + '">' + esc(D.areas[k].name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Training</span></div>' +
        '<p class="eyebrow">Üben & Prüfen</p><h1>Dein Wissen <em>auf die Probe</em></h1>' +
        '<p class="lead">Drei Modi: eine kurze Runde, ein Training pro Bereich oder die große Klassenarbeit mit Timer und Note.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container training-shell" id="trainingStage"><h2 class="sr-only">Trainingsmodus wählen</h2>' +
        '<div class="mode-grid">' +
          '<button class="mode-card" type="button" data-mode="quick"><span class="mode-tag">10 Fragen</span><h3>Schnellrunde</h3><p>Zehn zufällige Fragen aus allen Bereichen. Ideal für zwischendurch – ohne Timer.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 4 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="area"><span class="mode-tag">12 Fragen</span><h3>Bereichs-Training</h3><p>Konzentriere dich auf Zelle, Genetik, Evolution, Immunbiologie oder Nerven & Hormone. Wähle unten deinen Schwerpunkt.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 5 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="exam"><span class="mode-tag">Klassenarbeit</span><h3>Prüfungssimulation</h3><p>20 Fragen, 20 Minuten, Note und Auswertung. Wie in der Schule – nur ohne Nervosität.</p><span class="mode-meta"><span>20 Fragen</span><span>20 Min.</span></span></button>' +
        "</div>" +
        '<div class="panel mt-16" id="areaPicker"><div class="row-between"><h3 style="margin-bottom:0">Bereich wählen</h3><span class="pill">Für das Bereichs-Training</span></div><div class="pill-row mt-8" id="areaChips">' + areaChips + '</div></div>' +
        '<div class="exam-intro mt-16"><span><b>So funktioniert\'s:</b> Antwort antippen, Begründung lesen, weiter.</span><span><b>Tipp:</b> Erst raten, dann nachlesen bringt mehr als nur lesen.</span></div>' +
        '<div class="panel mt-24"><h3>Deine letzten Ergebnisse</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-4).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + " · " + e.correct + "/" + e.total + " richtig</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Klassenarbeit geschrieben. Starte oben mit der Prüfungssimulation.</p>') + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountTraining() {
    let area = Object.keys(D.areas)[0];
    $$(".filter-chip[data-area]").forEach(function (b) {
      b.addEventListener("click", function () {
        area = b.dataset.area;
        $$(".filter-chip[data-area]").forEach(function (x) { x.classList.toggle("active", x === b); });
      });
    });
    $$(".mode-card").forEach(function (b) {
      b.addEventListener("click", function () {
        const mode = b.dataset.mode;
        const stage = $("#trainingStage");
        SFX.play("whoosh");
        if (mode === "quick") {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 10), { mode: "quick", title: "Schnellrunde", total: 10 });
        } else if (mode === "area") {
          const qs = shuffle(allQuestions().filter(function (q) { return q._area === area; })).slice(0, 12);
          startQuiz(stage, qs, { mode: "area", title: "Bereichs-Training · " + areaOf(area).name, total: 12 });
        } else {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 20), { mode: "exam", title: "Klassenarbeit", total: 20, seconds: 20 * 60 });
        }
        window.scrollTo({ top: stage.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
      });
    });
    const first = $$(".filter-chip[data-area]")[0];
    if (first) first.classList.add("active");
  }

  /* ---------------- Progress ---------------- */

  function renderProgress() {
    const acc = s.answered ? Math.round((s.correct / s.answered) * 100) : 0;
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      week.push({ key: dayKey(d), label: d.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", ""), n: s.days[dayKey(d)] || 0, today: i === 0 });
    }
    const max = Math.max.apply(null, week.map(function (w) { return w.n; }).concat([1]));
    const known = s.glossaryKnown.length;
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Fortschritt</span></div>' +
        '<p class="eyebrow">Dein Lernstand</p><h1>Was du schon <em>kannst</em></h1>' +
        '<p class="lead">Alles bleibt lokal in deinem Browser gespeichert. Kein Konto, keine Übertragung.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><h2 class="sr-only">Dein Lernstand</h2>' +
        '<div class="stat-grid">' +
          '<div class="stat-card"><span class="sc-label">Level</span><div class="sc-value">' + level() + '</div><div class="sc-sub">' + s.xp + " XP · noch " + (150 - (s.xp % 150)) + " bis Level " + (level() + 1) + '</div><div class="progress-bar mt-8"><i style="width:' + levelPct() + '%;background:var(--area, #2f8f4e)"></i></div></div>' +
          '<div class="stat-card"><span class="sc-label">Aufgaben</span><div class="sc-value">' + (s.answered || 0) + '</div><div class="sc-sub">' + totalQuestions() + " insgesamt</div></div>" +
          '<div class="stat-card"><span class="sc-label">Trefferquote</span><div class="sc-value">' + acc + '%</div><div class="sc-sub">' + (s.correct || 0) + " richtige Antworten</div></div>" +
          '<div class="stat-card"><span class="sc-label">Serie</span><div class="sc-value">' + (s.streak || 0) + '</div><div class="sc-sub">Tage · Bestwert ' + (s.bestStreak || 0) + " Tage</div></div>" +
        "</div>" +
        '<div class="progress-cols"><div class="panel"><h3>Themen im Überblick</h3><div class="mastery-list">' + D.topics.map(function (t) {
          const lp = pct(lessonsDone(t), t.lessons.length);
          const qp = pct(stat(t.id).c, t.quiz.length);
          return '<div class="mastery-item" style="' + areaVars(t.area) + '"><div class="mastery-top"><b>' + esc(t.title) + "</b><span>" + lp + "% gelernt · " + qp + '% Quiz</span></div><div class="progress-bar"><i style="width:' + lp + '%"></i></div></div>';
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Deine Woche</h3><div class="week-chart">' + week.map(function (w) {
          return '<div class="week-col' + (w.today ? " today" : "") + '"><b>' + (w.n || "") + '</b><i style="height:' + Math.max(4, Math.round((w.n / max) * 88)) + '%"></i><span>' + w.label + "</span></div>";
        }).join("") + '</div><p class="small muted mt-16">' + (s.streak ? "Aktuelle Serie: " + s.streak + " Tag" + (s.streak === 1 ? "" : "e") + ". Dranbleiben lohnt sich." : "Beantworte eine Frage, um deine Serie zu starten.") + "</p></div></div>" +
        '<div class="progress-cols mt-16"><div class="panel"><h3>Abzeichen</h3><div class="badge-grid">' + BADGES.map(function (b) {
          const on = s.badges.indexOf(b.id) !== -1;
          return '<div class="badge' + (on ? " on" : "") + '" title="' + esc(b.desc) + '"><span class="b-mark">' + esc(b.mark) + "</span><b>" + esc(b.name) + '</b><span>' + esc(b.desc) + "</span></div>";
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Labor, Videos & Begriffe</h3><p class="small muted">Simulationen ausprobiert: <b>' + s.sims.length + " / " + SIMS.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(s.sims.length, SIMS.length) + '%;background:var(--area, #2f8f4e)"></i></div>' +
        (V.length ? '<p class="small muted mt-16">Lernvideos gesehen: <b>' + s.videosWatched.length + " / " + V.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(s.videosWatched.length, V.length) + '%;background:#2563c9"></i></div>' : "") +
        '<p class="small muted mt-16">Begriffe gewusst: <b>' + known + " / " + D.glossary.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(known, D.glossary.length) + '%;background:#7b4bd8"></i></div>' +
        '<div class="divider"></div><h3 style="margin-bottom:8px">Klassenarbeiten</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-3).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + "</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Simulation.</p>') +
        '<div class="divider"></div><button class="btn btn-quiet danger small" id="resetProgress" type="button">' + icon("reset") + " Fortschritt löschen</button></div></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountProgress() {
    const btn = $("#resetProgress");
    if (btn) btn.addEventListener("click", function () {
      if (window.confirm("Wirklich allen Fortschritt löschen? Das kann nicht rückgängig gemacht werden.")) {
        try { localStorage.removeItem(KEY); } catch (e) {}
        location.reload();
      }
    });
  }

  /* ---------------- Routing ---------------- */

  let currentRoute = "";

  function parseRoute() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    return raw.split("/").filter(Boolean);
  }

  function setNav(path) {
    $$(".nav a").forEach(function (a) {
      const nav = a.getAttribute("data-nav");
      const active = nav === path;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function handleRoute() {
    clearActiveTimer();
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    const parts = parseRoute();
    const path = parts[0] || "";
    const app = $("#app");
    if (!app) return;
    setNav(path === "" ? "/" : "/" + path);
    const nav = $("#mainNav");
    if (nav) nav.classList.remove("open");
    const menuBtn = $("#menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");

    let html = "";
    let mount = function () {};
    let title = "BioLab – Biologie verstehen, nicht nur auswendig lernen";

    if (path === "") {
      html = renderHome();
      mount = mountHome;
    } else if (path === "themen") {
      html = renderThemen(parts[1] || "all");
      mount = mountThemen;
      title = "Themen – BioLab";
    } else if (path === "thema" && parts[1]) {
      const t = topicById(parts[1]);
      if (!t) { html = renderNotFound(); title = "Nicht gefunden – BioLab"; }
      else {
        html = renderTopic(t);
        mount = function () { mountTopic(t); };
        title = t.title + " – BioLab";
      }
    } else if (path === "lektion" && parts[1] && parts[2]) {
      const t = topicById(parts[1]);
      const lesson = t ? t.lessons.find(function (l) { return l.id === parts[2]; }) : null;
      if (!t || !lesson) { html = renderNotFound(); title = "Nicht gefunden – BioLab"; }
      else {
        html = renderLesson(t, lesson);
        mount = function () { mountLesson(t, lesson); };
        title = lesson.title + " – BioLab";
      }
    } else if (path === "videos") {
      html = renderVideos();
      title = "Lernvideos – BioLab";
    } else if (path === "video" && parts[1]) {
      html = renderVideo(parts[1]);
      if (!html) { html = renderNotFound(); title = "Nicht gefunden – BioLab"; }
      else {
        const vid = parts[1];
        mount = function () { mountVideo(vid); };
        title = (videoById(vid) || {}).title + " – BioLab";
      }
    } else if (path === "simulationen") {
      html = renderSims();
      title = "Simulationen – BioLab";
    } else if (path === "simulation" && parts[1]) {
      html = renderSim(parts[1]);
      if (!html) { html = renderNotFound(); title = "Nicht gefunden – BioLab"; }
      else {
        const sid = parts[1];
        mount = function () { mountSim(sid); };
        title = (SIMS.find(function (x) { return x.id === sid; }) || {}).name + " – BioLab";
      }
    } else if ((path === "formeln" || path === "prinzipien")) {
      html = renderFormeln();
      mount = mountFormeln;
      title = "Prinzipien – BioLab";
    } else if (path === "begriffe") {
      html = renderBegriffe();
      mount = mountGlossary;
      title = "Begriffe – BioLab";
    } else if (path === "training") {
      html = renderTraining();
      mount = mountTraining;
      title = "Training – BioLab";
    } else if (path === "fortschritt") {
      html = renderProgress();
      mount = mountProgress;
      title = "Fortschritt – BioLab";
    } else {
      html = renderNotFound();
      title = "Nicht gefunden – BioLab";
    }

    app.innerHTML = html;
    document.title = title;
    mount();
    updateHeader();
    if (currentRoute !== location.hash) {
      window.scrollTo(0, 0);
      currentRoute = location.hash;
    }
    app.focus({ preventScroll: true });
  }

  function renderNotFound() {
    return '<div class="page"><section class="page-hero"><div class="container center" style="padding:60px 0"><p class="eyebrow">404</p><h1>Diese Seite gibt es <em>nicht</em>.</h1><p class="lead" style="margin:14px auto 22px">Vielleicht wurde der Link falsch geschrieben. Zurück zum Anfang?</p><a class="btn btn-primary" href="#/">Zur Startseite</a></div></section></div>';
  }

  /* ---------------- Init ---------------- */

  function init() {
    Store.load();
    Object.keys(s).forEach(function (k) { delete s[k]; });
    Object.assign(s, Store.data);
    Store.data = s;

    const soundOn = localStorage.getItem("biolab.sound") !== "off";
    SFX.setMuted(!soundOn);
    const soundBtn = $("#soundToggle");
    if (soundBtn) {
      soundBtn.classList.toggle("off", !soundOn);
      soundBtn.setAttribute("aria-pressed", String(soundOn));
      soundBtn.addEventListener("click", function () {
        const muted = !SFX.isMuted();
        SFX.setMuted(muted);
        localStorage.setItem("biolab.sound", muted ? "off" : "on");
        soundBtn.classList.toggle("off", muted);
        soundBtn.setAttribute("aria-pressed", String(!muted));
        if (!muted) SFX.play("pop");
      });
    }

    const menuBtn = $("#menuBtn");
    const nav = $("#mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    document.addEventListener("click", function (e) {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href") && a.getAttribute("href").indexOf("#/") === 0) {
        SFX.play("click");
      }
    });

    window.addEventListener("hashchange", handleRoute);
    if (!location.hash) history.replaceState(null, "", "#/");
    handleRoute();
    updateHeader();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
