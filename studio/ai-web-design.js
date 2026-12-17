import { AI_WEB_CAPTIONS } from "./ai-web-captions.js";
import { popIn, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.00,  hud: "// 01 · hook · ai website clones", dot: 0, pct: 0 },
  { id: "#scene-2", start: 8.28,  hud: "// 02 · 1/4 · taste skill",         dot: 1, pct: 20 },
  { id: "#scene-3", start: 17.80, hud: "// 03 · 2/4 · impeccable",          dot: 2, pct: 40 },
  { id: "#scene-4", start: 28.72, hud: "// 04 · 3/4 · awesome design.md",   dot: 3, pct: 60 },
  { id: "#scene-5", start: 39.32, hud: "// 05 · 4/4 · img2threejs",         dot: 4, pct: 80 },
  { id: "#scene-6", start: 48.78, hud: "// 06 · tested · before vs after",  dot: 4, pct: 92 },
  { id: "#scene-7", start: 53.70, hud: "// 07 · close · @learn.with.han",   dot: 4, pct: 100 },
];

function buildChunks(words, size = 3) {
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    const slice = words.slice(i, i + size);
    chunks.push({ start: slice[0].start, end: slice[slice.length - 1].end, words: slice });
  }
  return chunks;
}

const CHUNKS = buildChunks(AI_WEB_CAPTIONS.words, 3);
const captionEl = document.getElementById("caption-pill");
const hudEl = document.getElementById("hud-breadcrumb");
const progressEl = document.getElementById("top-progress-fill");
const dotEls = Array.from(document.querySelectorAll(".hf-step-dot"));

function syncChromeAndCaptions(t) {
  let active = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start - 0.12) active = sc;
  }
  if (hudEl && hudEl.textContent !== active.hud) hudEl.textContent = active.hud;
  dotEls.forEach((dot, idx) => dot.classList.toggle("is-active", idx < active.dot));
  if (progressEl) progressEl.style.width = `${active.pct}%`;

  if (!captionEl) return;
  let activeChunk = CHUNKS[0];
  for (const ch of CHUNKS) {
    if (t >= ch.start - 0.05) activeChunk = ch;
  }
  if (!activeChunk || t > 57.31) {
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

function cutScene(tl, outTarget, inTarget, startSec) {
  const outStart = Math.max(0, startSec - 0.14);
  const inStart = Math.max(0, startSec - 0.08);
  if (outTarget) tl.set(outTarget, { opacity: 0 }, outStart);
  tl.fromTo(inTarget, { opacity: 0, y: 22, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power3.out" }, inStart);
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 58.80);

// SCENE 1: HOOK + SPIDERMAN MEME (0.00s)
tl.set("#scene-1", { opacity: 1 }, 0);
popIn(tl, "#s1-meme", 0.15);
staggerCards(tl, "#s1-clones .aw-clone-card", 2.90, 0.35);

// SCENE 2: TASTE SKILL (8.28s)
cutScene(tl, "#scene-1", "#scene-2", 8.28);
popIn(tl, "#s2-hero", 8.40);
popIn(tl, "#s2-split", 9.96);

// SCENE 3: IMPECCABLE (17.80s)
cutScene(tl, "#scene-2", "#scene-3", 17.80);
tl.set("#s3-img", { opacity: 1 }, 17.80);
tl.set("#s3-vid", { opacity: 0 }, 17.80);
tl.set("#s3-img", { opacity: 0 }, 21.95);
tl.set("#s3-vid", { opacity: 1 }, 22.00);
popIn(tl, "#s3-beige", 25.08);

// SCENE 4: AWESOME DESIGN.MD (28.72s)
cutScene(tl, "#scene-3", "#scene-4", 28.72);
popIn(tl, "#s4-hero", 28.88);
popIn(tl, "#s4-drop", 35.90);

// SCENE 5: IMG2THREEJS (39.32s)
cutScene(tl, "#scene-4", "#scene-5", 39.32);
tl.set("#s5-img", { opacity: 1 }, 39.32);
tl.set("#s5-vid", { opacity: 0 }, 39.32);
tl.set("#s5-img", { opacity: 0 }, 42.80);
tl.set("#s5-vid", { opacity: 1 }, 42.86);

// SCENE 6: BEFORE / AFTER (48.78s)
cutScene(tl, "#scene-5", "#scene-6", 48.78);
staggerCards(tl, "#s6-ba .aw-ba-col", 48.90, 0.45);
popIn(tl, "#s6-cta", 52.40);

// SCENE 7: CLOSE (53.70s -> 58.81s)
cutScene(tl, "#scene-6", "#scene-7", 53.70);
staggerCards(tl, "#s7-recap .aw-recap-row", 53.90, 0.12);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
