import { YESMAN_CAPTIONS } from "./yesman-captions.js";
import { popIn, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

const SCENES = [
  { id: "#scene-1",  start: 0.00,  hud: "// 01 · hook · yes-man ai",   dot: 0, pct: 0 },
  { id: "#scene-2",  start: 9.54,  hud: "// 02 · setup · 5 prompts",    dot: 0, pct: 10 },
  { id: "#scene-3",  start: 15.28, hud: "// 03 · 1/5 · devil's advocate", dot: 1, pct: 25 },
  { id: "#scene-4",  start: 22.50, hud: "// 04 · 2/5 · pre-mortem",     dot: 2, pct: 40 },
  { id: "#scene-5",  start: 30.44, hud: "// 05 · 3/5 · red team",       dot: 3, pct: 55 },
  { id: "#scene-6",  start: 36.92, hud: "// 06 · 4/5 · expose",         dot: 4, pct: 70 },
  { id: "#scene-7",  start: 43.70, hud: "// 07 · 5/5 · brutal honesty", dot: 5, pct: 85 },
  { id: "#scene-8",  start: 49.74, hud: "// 08 · warning · reasoning",  dot: 5, pct: 90 },
  { id: "#scene-9",  start: 56.66, hud: "// 09 · pro tip · settings",   dot: 5, pct: 95 },
  { id: "#scene-10", start: 62.00, hud: "// 10 · close · save & follow", dot: 5, pct: 100 },
];

function buildChunks(words, size = 3) {
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    const slice = words.slice(i, i + size);
    chunks.push({ start: slice[0].start, end: slice[slice.length - 1].end, words: slice });
  }
  return chunks;
}

const CHUNKS = buildChunks(YESMAN_CAPTIONS.words, 3);
const captionEl = document.getElementById("caption-pill");
const hudEl = document.getElementById("hud-breadcrumb");
const progressEl = document.getElementById("top-progress-fill");
const dotEls = Array.from(document.querySelectorAll(".hf-step-dot"));

function syncChromeAndCaptions(t) {
  let active = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start - 0.12) active = sc;
  }
  if (hudEl && hudEl.textContent !== active.hud) {
    hudEl.textContent = active.hud;
  }
  dotEls.forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx < active.dot);
  });
  if (progressEl) {
    progressEl.style.width = `${active.pct}%`;
  }

  if (!captionEl) return;
  let activeChunk = CHUNKS[0];
  for (const ch of CHUNKS) {
    if (t >= ch.start - 0.05) activeChunk = ch;
  }
  if (!activeChunk || t > 71.32) {
    captionEl.style.opacity = "0";
    return;
  }
  captionEl.style.opacity = "1";

  captionEl.innerHTML = activeChunk.words
    .map((w) => {
      let cls = "is-upcoming";
      if (t >= w.start && t <= w.end + 0.08) cls = "is-active";
      else if (t > w.end + 0.08) cls = "is-spoken";
      return `<span class="${cls}">${w.word}</span>`;
    })
    .join(" ");
}

function cutSceneOnWord(tl, outTarget, inTarget, firstWordSec) {
  const outStart = Math.max(0, firstWordSec - 0.14);
  const inStart = Math.max(0, firstWordSec - 0.08);
  if (outTarget) tl.set(outTarget, { opacity: 0 }, outStart);
  tl.fromTo(inTarget, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power3.out" }, inStart);
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 72.81);

// SCENE 1 (0.00s)
tl.set("#scene-1", { opacity: 1 }, 0);
staggerCards(tl, "#s1-bubbles .ym-bubble-chip", 0.2, 0.45);
popIn(tl, "#s1-news", 2.52);

// SCENE 2 (9.54s)
cutSceneOnWord(tl, "#scene-1", "#scene-2", 9.54);
popIn(tl, "#s2-save", 13.72);

// SCENE 3 (15.28s)
cutSceneOnWord(tl, "#scene-2", "#scene-3", 15.28);
popIn(tl, "#s3-card", 15.32);

// SCENE 4 (22.50s)
cutSceneOnWord(tl, "#scene-3", "#scene-4", 22.50);
popIn(tl, "#s4-card", 22.54);

// SCENE 5 (30.44s)
cutSceneOnWord(tl, "#scene-4", "#scene-5", 30.44);
popIn(tl, "#s5-card", 30.48);

// SCENE 6 (36.92s)
cutSceneOnWord(tl, "#scene-5", "#scene-6", 36.92);
popIn(tl, "#s6-card", 36.96);

// SCENE 7 (43.70s)
cutSceneOnWord(tl, "#scene-6", "#scene-7", 43.70);
popIn(tl, "#s7-card", 43.74);

// SCENE 8 (49.74s)
cutSceneOnWord(tl, "#scene-7", "#scene-8", 49.74);
popIn(tl, "#s8-card", 50.20);

// SCENE 9 (56.66s)
cutSceneOnWord(tl, "#scene-8", "#scene-9", 56.66);
popIn(tl, "#s9-win", 56.80);
popIn(tl, "#s9-box", 57.80);
popIn(tl, "#s9-save", 59.80);

// SCENE 10 (62.00s -> 72.82s)
cutSceneOnWord(tl, "#scene-9", "#scene-10", 62.00);
staggerCards(tl, "#s10-grid .ym-recap-row", 62.30, 0.14);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
