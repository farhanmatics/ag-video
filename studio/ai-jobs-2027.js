import { AI_JOBS_CAPTIONS } from "./ai-jobs-2027-captions.js";
import { popIn, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.00,   hud: "// ep 0/5 · hook · +1,000% role",      dot: 0, pct: 0 },
  { id: "#scene-2", start: 7.96,   hud: "// ep 0/5 · context · 5 new ai jobs",   dot: 0, pct: 12 },
  { id: "#scene-3", start: 21.36,  hud: "// 01/05 · ai engineer",                dot: 1, pct: 28 },
  { id: "#scene-4", start: 38.58,  hud: "// 02/05 · inference engineer",         dot: 2, pct: 44 },
  { id: "#scene-5", start: 53.76,  hud: "// 03/05 · forward deployed engineer",  dot: 3, pct: 60 },
  { id: "#scene-6", start: 72.92,  hud: "// 04/05 · ai evaluation engineer",     dot: 4, pct: 76 },
  { id: "#scene-7", start: 88.80,  hud: "// 05/05 · ai security engineer",       dot: 5, pct: 90 },
  { id: "#scene-8", start: 105.00, hud: "// ep 0/5 · vote 1-5 · @learn.with.han", dot: 5, pct: 100 },
];

function buildChunks(words, size = 3) {
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    const slice = words.slice(i, i + size);
    chunks.push({ start: slice[0].start, end: slice[slice.length - 1].end, words: slice });
  }
  return chunks;
}

const CHUNKS = buildChunks(AI_JOBS_CAPTIONS.words, 3);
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
  if (!activeChunk || t > 121.0) {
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

function animateBars(tl, selector, startSec) {
  tl.fromTo(
    selector,
    { scaleX: 0 },
    { scaleX: 1, duration: 0.55, stagger: 0.12, ease: "power3.out" },
    startSec
  );
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 122.49);

// Continuous background upward trend line + pulsing nodes
tl.to("#bg-trend-line", { strokeDashoffset: -1800, duration: 122.5, ease: "none" }, 0);
tl.to(".bg-node", { scale: 1.45, transformOrigin: "center center", duration: 1.4, yoyo: true, repeat: 85, stagger: 0.25, ease: "sine.inOut" }, 0);

// SCENE 1: HOOK (0.00s — Frame 1 shows headline + "AI will replace", then strikethrough -> "But..." -> +1,000% slam)
tl.set("#scene-1", { opacity: 1 }, 0);
tl.fromTo("#s1-strike-line", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 1.60);
popIn(tl, "#s1-but", 2.80);
popIn(tl, "#s1-slam", 3.50);
popIn(tl, "#s1-which", 5.20);

// SCENE 2: RELATABLE / CONTEXT (7.96s)
cutScene(tl, "#scene-1", "#scene-2", 7.96);
popIn(tl, "#s2-exp", 13.12);
popIn(tl, "#s2-card", 18.16);

// SCENE 3: 01 AI ENGINEER (21.36s)
cutScene(tl, "#scene-2", "#scene-3", 21.36);
popIn(tl, "#s3-phone", 23.92);
popIn(tl, "#s3-bars", 33.10);
animateBars(tl, "#s3-bars .aj-bar-fill", 33.25);

// SCENE 4: 02 INFERENCE ENGINEER (38.58s)
cutScene(tl, "#scene-3", "#scene-4", 38.58);
popIn(tl, "#s4-net", 40.84);
popIn(tl, "#s4-curve", 46.90);

// SCENE 5: 03 FORWARD DEPLOYED ENGINEER (53.76s)
cutScene(tl, "#scene-4", "#scene-5", 53.76);
popIn(tl, "#s5-illu", 56.22);
popIn(tl, "#s5-chart", 64.50);
animateBars(tl, "#s5-chart .aj-bar-fill", 64.65);

// SCENE 6: 04 AI EVALUATION ENGINEER (72.92s)
cutScene(tl, "#scene-5", "#scene-6", 72.92);
popIn(tl, "#s6-exam", 75.82);
popIn(tl, "#s6-orgs", 83.72);

// SCENE 7: 05 AI SECURITY ENGINEER (88.80s)
cutScene(tl, "#scene-6", "#scene-7", 88.80);
popIn(tl, "#s7-vault", 91.00);
popIn(tl, "#s7-chart", 97.92);
animateBars(tl, "#s7-chart .aj-bar-fill", 98.10);

// SCENE 8: TAKEAWAY & VOTE (105.00s -> 122.50s)
cutScene(tl, "#scene-7", "#scene-8", 105.00);
tl.set("#s8-takeaway", { opacity: 1 }, 105.00);
tl.set("#s8-vote", { opacity: 0 }, 105.00);
tl.set("#s8-takeaway", { opacity: 0 }, 114.20);
popIn(tl, "#s8-vote", 114.36);
staggerCards(tl, "#s8-vote .aj-vote-row", 114.50, 0.12);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
