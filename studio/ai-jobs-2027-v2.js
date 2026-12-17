import { AI_JOBS_CAPTIONS } from "./ai-jobs-2027-v2-captions.js";
import { popIn, staggerCards } from "./styles/presets/neo-brutalist-paper/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.00,  hud: "// ep 0/5 · intro · +1,000% role",     dot: 0, pct: 0 },
  { id: "#scene-2", start: 8.05,  hud: "// ep 0/5 · context · 5 new ai jobs",   dot: 0, pct: 12 },
  { id: "#scene-3", start: 21.00, hud: "// 01/05 · ai engineer",                dot: 1, pct: 28 },
  { id: "#scene-4", start: 37.10, hud: "// 02/05 · inference engineer",         dot: 2, pct: 44 },
  { id: "#scene-5", start: 51.10, hud: "// 03/05 · forward deployed engineer",  dot: 3, pct: 60 },
  { id: "#scene-6", start: 69.55, hud: "// 04/05 · ai evaluation engineer",     dot: 4, pct: 76 },
  { id: "#scene-7", start: 84.60, hud: "// 05/05 · ai security engineer",       dot: 5, pct: 90 },
  { id: "#scene-8", start: 99.15, hud: "// ep 0/5 · vote 1-5 · @learn.with.han", dot: 5, pct: 100 },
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
  if (!activeChunk || t > 119.50) {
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
tl.to({}, { duration: 0.01 }, 120.99);

// Continuous background upward trend line + pulsing nodes
tl.to("#bg-trend-line", { strokeDashoffset: -1800, duration: 121.0, ease: "none" }, 0);
tl.to(".bg-node", { scale: 1.45, transformOrigin: "center center", duration: 1.4, yoyo: true, repeat: 84, stagger: 0.25, ease: "sine.inOut" }, 0);

// SCENE 1: HOOK (0.00s -> 8.05s)
tl.set("#scene-1", { opacity: 1 }, 0);
tl.fromTo("#s1-strike-line", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 1.60);
popIn(tl, "#s1-but", 3.20);
popIn(tl, "#s1-slam", 4.60);
popIn(tl, "#s1-which", 6.00);

// SCENE 2: RELATABLE / CONTEXT (8.05s -> 21.00s)
cutScene(tl, "#scene-1", "#scene-2", 8.05);
popIn(tl, "#s2-exp", 12.94);
popIn(tl, "#s2-card", 17.92);

// SCENE 3: 01 AI ENGINEER (21.00s -> 37.10s)
cutScene(tl, "#scene-2", "#scene-3", 21.00);
popIn(tl, "#s3-phone", 23.36);
{
  const feed = document.getElementById("s3-chat-feed");
  const track = document.getElementById("s3-chat-track");
  const msgs = ["#s3-m1", "#s3-m2", "#s3-m3", "#s3-m4", "#s3-m5", "#s3-m6"].map((s) => document.querySelector(s));
  const feedH = feed ? feed.clientHeight : 228;
  const scrollFor = (el) => (el ? -Math.max(0, el.offsetTop + el.offsetHeight - feedH) : 0);

  tl.set(["#s3-m2", "#s3-m3", "#s3-m4", "#s3-m5", "#s3-m6", "#s3-typing"], { opacity: 0 }, 0);
  tl.set(track, { y: 0 }, 0);

  // Typing -> AI reply 1
  tl.set("#s3-typing", { opacity: 1 }, 24.50);
  tl.set("#s3-typing", { opacity: 0 }, 25.55);
  popIn(tl, "#s3-m2", 25.55);

  // User follow-up 2 -> Typing -> AI reply 2
  popIn(tl, "#s3-m3", 27.60);
  tl.to(track, { y: scrollFor(msgs[2]), duration: 0.25, ease: "power2.out" }, 27.60);
  tl.set("#s3-typing", { opacity: 1 }, 28.80);
  tl.set("#s3-typing", { opacity: 0 }, 29.85);
  popIn(tl, "#s3-m4", 29.85);
  tl.to(track, { y: scrollFor(msgs[3]), duration: 0.25, ease: "power2.out" }, 29.85);

  // User follow-up 3 -> Typing -> AI reply 3 (keeps chat live until 37.10s cut)
  popIn(tl, "#s3-m5", 33.10);
  tl.to(track, { y: scrollFor(msgs[4]), duration: 0.25, ease: "power2.out" }, 33.10);
  tl.set("#s3-typing", { opacity: 1 }, 34.25);
  tl.set("#s3-typing", { opacity: 0 }, 35.30);
  popIn(tl, "#s3-m6", 35.30);
  tl.to(track, { y: scrollFor(msgs[5]), duration: 0.25, ease: "power2.out" }, 35.30);

  // Continuous typing dot pulse
  tl.to("#s3-typing span", { y: -4, opacity: 0.45, duration: 0.28, stagger: 0.09, yoyo: true, repeat: 48, ease: "sine.inOut" }, 24.40);
}
popIn(tl, "#s3-bars", 32.50);
animateBars(tl, "#s3-bars .aj-bar-fill", 32.65);

// SCENE 4: 02 INFERENCE ENGINEER (37.10s -> 51.10s)
cutScene(tl, "#scene-3", "#scene-4", 37.10);
popIn(tl, "#s4-net", 39.28);
popIn(tl, "#s4-curve", 45.04);

// SCENE 5: 03 FORWARD DEPLOYED ENGINEER (51.10s -> 69.55s)
cutScene(tl, "#scene-4", "#scene-5", 51.10);
popIn(tl, "#s5-illu", 54.24);
popIn(tl, "#s5-chart", 61.92);
animateBars(tl, "#s5-chart .aj-bar-fill", 62.08);

// SCENE 6: 04 AI EVALUATION ENGINEER (69.55s -> 84.60s)
cutScene(tl, "#scene-5", "#scene-6", 69.55);
popIn(tl, "#s6-exam", 72.48);
popIn(tl, "#s6-orgs", 80.00);

// SCENE 7: 05 AI SECURITY ENGINEER (84.60s -> 99.15s)
cutScene(tl, "#scene-6", "#scene-7", 84.60);
popIn(tl, "#s7-vault", 89.04);
popIn(tl, "#s7-chart", 95.54);
animateBars(tl, "#s7-chart .aj-bar-fill", 95.70);

// SCENE 8: TAKEAWAY & VOTE (99.15s -> 121.00s)
cutScene(tl, "#scene-7", "#scene-8", 99.15);
tl.set("#s8-takeaway", { opacity: 1 }, 99.15);
tl.set("#s8-vote", { opacity: 0 }, 99.15);
tl.set("#s8-takeaway", { opacity: 0 }, 108.20);
popIn(tl, "#s8-vote", 108.32);
staggerCards(tl, "#s8-vote .aj-vote-row", 108.45, 0.12);
popIn(tl, "#s8-follow-cta", 112.80);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
