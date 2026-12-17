import { TOURISTA_CAPTIONS } from "./tourista-captions.js";
import { popIn, stampSlam, sceneTransition, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.0,   hud: "// 01 · hook · দুই স্বর্গ",    dot: 0, progress: 16.6, showWatermark: true },
  { id: "#scene-2", start: 4.00,  hud: "// 02 · maldives · নীল সমুদ্র", dot: 1, progress: 33.3, showWatermark: true },
  { id: "#scene-3", start: 8.96,  hud: "// 03 · sri lanka · সবুজ পাহাড়", dot: 2, progress: 50.0, showWatermark: true },
  { id: "#scene-4", start: 15.82, hud: "// 04 · included · সব প্যাকেজেই", dot: 3, progress: 66.6, showWatermark: true },
  { id: "#scene-5", start: 22.27, hud: "// 05 · offer · ৳৯৪,৫০০",       dot: 4, progress: 83.3, showWatermark: true },
  { id: "#scene-6", start: 26.76, hud: "// 06 · book now · tourista",   dot: 5, progress: 100.0, showWatermark: false },
];

function buildChunks(words, size = 4) {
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

const CHUNKS = buildChunks(TOURISTA_CAPTIONS.words, 4);
const captionEl = document.getElementById("caption-pill");
const hudEl = document.getElementById("hud-breadcrumb");
const progressEl = document.getElementById("top-progress-fill");
const watermarkEl = document.getElementById("tr-watermark");
const dotEls = Array.from(document.querySelectorAll(".hf-step-dot"));

function syncChromeAndCaptions(t) {
  let activeScene = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start) activeScene = sc;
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
  if (watermarkEl) {
    watermarkEl.style.opacity = activeScene.showWatermark ? "0.92" : "0";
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
tl.fromTo("#s1-title", { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.out" }, 0);
popIn(tl, "#s1-maldives", 0.35);
popIn(tl, "#s1-srilanka", 1.20);

// SCENE 2 — MALDIVES (4.00s -> 8.96s)
sceneTransition(tl, "#scene-1", "#scene-2", 3.86);
popIn(tl, "#s2-head", 4.00);
staggerCards(tl, "#s2-cards .feature-card", 4.35, 0.85);

// SCENE 3 — SRI LANKA (8.96s -> 15.82s)
sceneTransition(tl, "#scene-2", "#scene-3", 8.82);
popIn(tl, "#s3-head", 8.96);
staggerCards(tl, "#s3-cards .feature-card", 9.50, 1.35);

// SCENE 4 — WHAT'S INCLUDED (15.82s -> 22.27s)
sceneTransition(tl, "#scene-3", "#scene-4", 15.68);
popIn(tl, "#s4-head", 15.82);
popIn(tl, "#s4-card", 16.05);
staggerCards(tl, "#s4-card .check-item", 16.25, 0.90);

// SCENE 5 — PRICE (22.27s -> 26.76s)
sceneTransition(tl, "#scene-4", "#scene-5", 22.12);
popIn(tl, "#s5-head", 22.27);
tl.fromTo("#s5-price-card", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.7)" }, 22.70);
tl.fromTo("#s5-shine", { x: -120 }, { x: 1100, duration: 0.90, ease: "power2.inOut" }, 24.00);

// SCENE 6 — CALL TO ACTION (26.76s -> 33.87s)
sceneTransition(tl, "#scene-5", "#scene-6", 26.62);
popIn(tl, "#s6-endcard", 26.76);
stampSlam(tl, "#s6-urgent", 26.92, { rotation: -3 });
staggerCards(tl, "#s6-phones .phone-pill", 28.30, 0.35);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
