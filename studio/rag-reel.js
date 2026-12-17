import { CAPTIONS } from "./captions-data.js";
import { popIn, stampSlam, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

// Exact first-word timestamps from rag-captions.json
const SCENES = [
  { id: "#scene-1", start: 0.0,   hud: "// 01 · hook · 6 types of RAG", dot: 0, progress: 0 },
  { id: "#scene-2", start: 2.42,  hud: "// 02 · 1/6 · semantic rag",     dot: 1, progress: 16.6 },
  { id: "#scene-3", start: 8.84,  hud: "// 03 · 2/6 · hybrid rag",       dot: 2, progress: 33.3 },
  { id: "#scene-4", start: 19.54, hud: "// 04 · 3/6 · graph rag",       dot: 3, progress: 50.0 },
  { id: "#scene-5", start: 31.82, hud: "// 05 · 4/6 · corrective rag",  dot: 4, progress: 66.6 },
  { id: "#scene-6", start: 42.80, hud: "// 06 · 5/6 · self-rag",        dot: 5, progress: 83.3 },
  { id: "#scene-7", start: 53.36, hud: "// 07 · 6/6 · agentic rag",     dot: 6, progress: 100.0 },
  { id: "#scene-8", start: 64.20, hud: "// 08 · recap · comment below", dot: 7, progress: 100.0 },
];

// 3 words per chunk so 56px captions fit cleanly on 1-2 lines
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

const CHUNKS = buildChunks(CAPTIONS.words, 3);
const captionEl = document.getElementById("caption-pill");
const hudEl = document.getElementById("hud-breadcrumb");
const progressEl = document.getElementById("top-progress-fill");
const dotEls = Array.from(document.querySelectorAll(".hf-step-dot"));

function syncChromeAndCaptions(t) {
  let activeScene = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start - 0.12) activeScene = sc;
  }
  if (hudEl && hudEl.textContent !== activeScene.hud) {
    hudEl.textContent = activeScene.hud;
  }
  dotEls.forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === activeScene.dot);
  });
  if (progressEl) {
    progressEl.style.width = `${activeScene.progress}%`;
  }

  if (!captionEl) return;
  let activeChunk = CHUNKS[0];
  for (const ch of CHUNKS) {
    if (t >= ch.start - 0.05) activeChunk = ch;
  }
  if (!activeChunk || t > CAPTIONS.duration) {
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

/**
 * Zero-lag scene switch: outgoing fades out right BEFORE the first word,
 * incoming is already visible ON the exact first word of its sentence.
 */
function cutSceneOnWord(tl, outTarget, inTarget, firstWordSec) {
  const outStart = Math.max(0, firstWordSec - 0.18);
  const inStart = Math.max(0, firstWordSec - 0.12);
  if (outTarget) {
    tl.to(outTarget, { opacity: 0, scale: 0.94, y: -20, duration: 0.16, ease: "power2.in" }, outStart);
  }
  tl.fromTo(
    inTarget,
    { opacity: 0, y: 24, scale: 0.97 },
    { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power3.out" },
    inStart
  );
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 68.62);

// =========================================================================
// SCENE 1 — HOOK (0.00s -> 2.42s)
// =========================================================================
tl.set("#scene-1", { opacity: 1 }, 0);
tl.fromTo("#s1-title", { scale: 1.38, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "power3.out" }, 0);
staggerCards(tl, "#s1-grid .rag-tile", 0.22, 0.06);
popIn(tl, "#s1-kicker", 0.72);
popIn(tl, "#s1-pipe", 1.15);

// =========================================================================
// SCENE 2 — SEMANTIC RAG (first word: 2.42s)
// =========================================================================
cutSceneOnWord(tl, "#scene-1", "#scene-2", 2.42);
popIn(tl, "#s2-query", 3.5);
popIn(tl, "#s2-vector", 4.58);
tl.fromTo("#s2-retriever", { scale: 0.94 }, { scale: 1.02, duration: 0.25, ease: "back.out(1.7)" }, 5.3);
staggerCards(tl, "#s2-docs .doc-card", 6.12, 0.18);
tl.to("#s2-flow-1", { y: 30, duration: 0.45, ease: "power1.inOut", repeat: 2 }, 4.7);

// =========================================================================
// SCENE 3 — HYBRID RAG (first word: 8.84s)
// =========================================================================
cutSceneOnWord(tl, "#scene-2", "#scene-3", 8.84);
popIn(tl, "#s3-query", 10.1);
popIn(tl, "#s3-lane-vector", 11.2);
popIn(tl, "#s3-lane-bm25", 12.8);
stampSlam(tl, "#s3-x-badge", 14.3, { rotation: -6 });
stampSlam(tl, "#s3-check-badge", 15.62, { rotation: 3 });
popIn(tl, "#s3-merge", 17.32);

// =========================================================================
// SCENE 4 — GRAPH RAG (first word: 19.54s) — animated node/edge/cluster formation
// =========================================================================
cutSceneOnWord(tl, "#scene-3", "#scene-4", 19.54);
staggerCards(tl, "#s4-graph .g-node", 20.6, 0.12);
tl.fromTo("#s4-graph .g-edge", { strokeDashoffset: 220 }, { strokeDashoffset: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" }, 21.5);
staggerCards(tl, "#s4-clusters .cluster-card", 24.12, 0.32);
popIn(tl, "#s4-llm", 26.2);
popIn(tl, "#s4-answer", 28.4);

// =========================================================================
// SCENE 5 — CORRECTIVE RAG (first word: 31.82s)
// =========================================================================
cutSceneOnWord(tl, "#scene-4", "#scene-5", 31.82);
popIn(tl, "#s5-evaluator", 33.16);
popIn(tl, "#s5-good", 36.28);
popIn(tl, "#s5-bad", 39.12);
popIn(tl, "#s5-web", 40.56);

// =========================================================================
// SCENE 6 — SELF-RAG (first word: 42.80s)
// =========================================================================
cutSceneOnWord(tl, "#scene-5", "#scene-6", 42.80);
popIn(tl, "#s6-llm", 43.8);
popIn(tl, "#s6-tok-1", 45.8);
popIn(tl, "#s6-tok-2", 47.44);
popIn(tl, "#s6-tok-3", 49.5);
popIn(tl, "#s6-tok-4", 51.2);

// =========================================================================
// SCENE 7 — AGENTIC RAG (first word: 53.36s) — animated loop arrow
// =========================================================================
cutSceneOnWord(tl, "#scene-6", "#scene-7", 53.36);
popIn(tl, "#s7-agent", 54.74);
staggerCards(tl, "#s7-tools .tool-box", 56.36, 0.25);
tl.fromTo("#s7-loop-path", { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut", repeat: 2 }, 57.2);
popIn(tl, "#s7-loop", 59.98);
popIn(tl, "#s7-answer", 61.74);

// =========================================================================
// SCENE 8 — RECAP & CTA (first word: 64.20s -> 68.63s)
// =========================================================================
cutSceneOnWord(tl, "#scene-7", "#scene-8", 64.20);
staggerCards(tl, "#s8-grid .rag-tile", 64.5, 0.08);
popIn(tl, "#s8-cta", 65.8);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
