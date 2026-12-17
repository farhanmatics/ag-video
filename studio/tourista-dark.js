import { TOURISTA_CAPTIONS } from "./tourista-captions.js";
import { hardCut, markerHighlight, isometricPop, wireframeDraw } from "./styles/presets/dark-isometric-tech/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.0,   label: "এক সফরে<br/>দুই স্বর্গ", step: 0, pct: 100, showWatermark: true },
  { id: "#scene-2", start: 4.00,  label: "পর্ব ০১<br/>মালদ্বীপ",     step: 1, pct: 100, showWatermark: true },
  { id: "#scene-3", start: 8.96,  label: "পর্ব ০২<br/>শ্রীলঙ্কা",   step: 2, pct: 100, showWatermark: true },
  { id: "#scene-4", start: 15.82, label: "প্যাকেজ<br/>বিস্তারিত",    step: 3, pct: 50,  showWatermark: true },
  { id: "#scene-5", start: 22.27, label: "অফার<br/>মূল্য",           step: 3, pct: 85,  showWatermark: true },
  { id: "#scene-6", start: 26.76, label: "বুকিং<br/>চলছে",           step: 3, pct: 100, showWatermark: false },
];

function buildChunks(words, size = 3) {
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    const slice = words.slice(i, i + size);
    chunks.push({
      start: slice[0].start,
      end: slice[slice.length - 1].end,
      words: slice,
    });
  }
  return chunks;
}

const CHUNKS = buildChunks(TOURISTA_CAPTIONS.words, 3);
const captionEl = document.getElementById("dt-caption");
const stepLabelEl = document.getElementById("dt-step-label");
const watermarkEl = document.getElementById("dt-watermark");
const stepEls = Array.from(document.querySelectorAll(".dt-step"));

function syncChromeAndCaptions(t) {
  let active = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start) active = sc;
  }
  if (stepLabelEl && stepLabelEl.innerHTML !== active.label) {
    stepLabelEl.innerHTML = active.label;
  }
  stepEls.forEach((el, idx) => {
    const fill = el.querySelector(".dt-step__fill");
    el.classList.toggle("is-active", idx === active.step);
    el.classList.toggle("is-done", idx < active.step);
    if (fill) {
      if (idx < active.step) fill.style.width = "100%";
      else if (idx === active.step) fill.style.width = `${active.pct}%`;
      else fill.style.width = "0%";
    }
  });
  if (watermarkEl) {
    watermarkEl.style.opacity = active.showWatermark ? "0.88" : "0";
  }

  if (!captionEl) return;
  if (t >= 31.87) {
    captionEl.style.opacity = "0";
    return;
  }
  captionEl.style.opacity = "1";

  let activeChunk = CHUNKS[0];
  for (const ch of CHUNKS) {
    if (t >= ch.start - 0.05) activeChunk = ch;
  }
  if (!activeChunk) {
    captionEl.innerHTML = "";
    return;
  }

  captionEl.innerHTML = activeChunk.words
    .map((w) => {
      let cls = "is-upcoming";
      if (t >= w.start && t <= w.end + 0.08) cls = "is-active";
      else if (t > w.end + 0.08) cls = "is-spoken";
      return `<span class="${cls}">${w.word}</span>`;
    })
    .join(" ");
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 33.86);

// SCENE 1 — HOOK (0.00s -> 4.00s)
tl.set("#scene-1", { opacity: 1 }, 0);
isometricPop(tl, "#s1-title", 0);
markerHighlight(tl, "#s1-marker", 0.25);
isometricPop(tl, "#s1-maldives", 0.55);
isometricPop(tl, "#s1-srilanka", 1.35);

// SCENE 2 — MALDIVES (4.00s -> 8.96s)
hardCut(tl, "#scene-1", "#scene-2", 4.00);
markerHighlight(tl, "#s2-marker", 4.05);
isometricPop(tl, "#s2-f1", 4.35);
isometricPop(tl, "#s2-f2", 5.30);
isometricPop(tl, "#s2-f3", 6.40);
wireframeDraw(tl, "#s2-wave", 4.50, { length: 700, duration: 1.2 });

// SCENE 3 — SRI LANKA (8.96s -> 15.82s)
hardCut(tl, "#scene-2", "#scene-3", 8.96);
markerHighlight(tl, "#s3-marker", 9.02);
isometricPop(tl, "#s3-f1", 9.50);
isometricPop(tl, "#s3-f2", 11.20);
isometricPop(tl, "#s3-f3", 13.00);
wireframeDraw(tl, "#s3-route", 12.60, { length: 700, duration: 1.4 });

// SCENE 4 — WHAT'S INCLUDED (15.82s -> 22.27s)
hardCut(tl, "#scene-3", "#scene-4", 15.82);
markerHighlight(tl, "#s4-marker", 15.88);
isometricPop(tl, "#s4-c1", 16.20);
isometricPop(tl, "#s4-c2", 17.10);
isometricPop(tl, "#s4-c3", 18.10);
isometricPop(tl, "#s4-c4", 19.20);
isometricPop(tl, "#s4-c5", 20.40);

// SCENE 5 — PRICE (22.27s -> 26.76s)
hardCut(tl, "#scene-4", "#scene-5", 22.27);
isometricPop(tl, "#s5-card", 22.35);
markerHighlight(tl, "#s5-marker", 22.65);

// SCENE 6 — CALL TO ACTION (26.76s -> 33.87s)
hardCut(tl, "#scene-5", "#scene-6", 26.76);
isometricPop(tl, "#s6-card", 26.82);
markerHighlight(tl, "#s6-marker", 27.00);
isometricPop(tl, "#s6-p1", 28.20);
isometricPop(tl, "#s6-p2", 28.70);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
