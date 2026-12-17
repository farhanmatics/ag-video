import { CHEF_CAPTIONS } from "./chef-captions.js";
import { headChefSvg, loneChefSvg, miniCookSvg, fridgeSvg } from "./chef-characters.js";
import { markerHighlight, isometricPop } from "./styles/presets/dark-isometric-tech/motion.js";

// Inject SVG Characters
document.getElementById("s1-chef").innerHTML = headChefSvg("stressed", 240);
document.getElementById("s2-chef").innerHTML = headChefSvg("normal", 210);
document.getElementById("s4-chef").innerHTML = headChefSvg("normal", 190);
document.getElementById("s6-chef").innerHTML = loneChefSvg(230);
document.getElementById("s7-grid").innerHTML = Array(300).fill(miniCookSvg(36)).join("");
document.getElementById("s8-chef").innerHTML = headChefSvg("stressed", 220);
document.getElementById("s9-chef").innerHTML = headChefSvg("smug", 210);
document.getElementById("s10-fridge").innerHTML = fridgeSvg("panicking", 210);
document.getElementById("s11-chef").innerHTML = headChefSvg("smug", 170);
document.getElementById("s12-chef").innerHTML = headChefSvg("proud", 210);
document.getElementById("s13-chef").innerHTML = headChefSvg("proud", 200);

// Exact first-word timestamps from chef-voiceover.json
const SCENES = [
  { id: "#scene-1",  start: 0.00,  label: "CH 0<br/>HOOK",       step: 0, pct: 0 },
  { id: "#scene-2",  start: 6.00,  label: "CH 1<br/>TOKENS",     step: 0, pct: 25 },
  { id: "#scene-3",  start: 11.14, label: "CH 1<br/>TOKENS",     step: 0, pct: 50 },
  { id: "#scene-4",  start: 17.16, label: "CH 1<br/>NEXT WORD",  step: 0, pct: 75 },
  { id: "#scene-5",  start: 21.80, label: "CH 1<br/>LOOP",       step: 0, pct: 100 },
  { id: "#scene-6",  start: 28.22, label: "CH 2<br/>CPU",        step: 1, pct: 50 },
  { id: "#scene-7",  start: 34.96, label: "CH 2<br/>GPU",        step: 1, pct: 100 },
  { id: "#scene-8",  start: 40.58, label: "CH 3<br/>PROBLEM",    step: 2, pct: 50 },
  { id: "#scene-9",  start: 47.04, label: "CH 3<br/>KV CACHE",   step: 2, pct: 100 },
  { id: "#scene-10", start: 53.64, label: "CH 4<br/>MEMORY",     step: 3, pct: 35 },
  { id: "#scene-11", start: 64.18, label: "CH 4<br/>PAGED",      step: 3, pct: 70 },
  { id: "#scene-12", start: 72.66, label: "CH 4<br/>2-4x",       step: 3, pct: 100 },
  { id: "#scene-13", start: 80.42, label: "RECAP<br/>DONE",      step: 3, pct: 100 },
];

function buildChunks(words, size = 3) {
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    const slice = words.slice(i, i + size);
    chunks.push({ start: slice[0].start, end: slice[slice.length - 1].end, words: slice });
  }
  return chunks;
}

const CHUNKS = buildChunks(CHEF_CAPTIONS.words, 3);
const captionEl = document.getElementById("dt-caption");
const stepLabelEl = document.getElementById("dt-step-label");
const stepEls = Array.from(document.querySelectorAll(".dt-step"));

function syncChromeAndCaptions(t) {
  let active = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start - 0.12) active = sc;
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

  if (!captionEl) return;
  let activeChunk = CHUNKS[0];
  for (const ch of CHUNKS) {
    if (t >= ch.start - 0.05) activeChunk = ch;
  }
  if (!activeChunk || t > CHEF_CAPTIONS.duration) {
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

function cutSceneOnWord(tl, outTarget, inTarget, firstWordSec) {
  const outStart = Math.max(0, firstWordSec - 0.14);
  const inStart = Math.max(0, firstWordSec - 0.08);
  if (outTarget) tl.set(outTarget, { opacity: 0 }, outStart);
  tl.fromTo(inTarget, { opacity: 0, y: 20, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: "power3.out" }, inStart);
}

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncChromeAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 91.18);

// SCENE 1 — HOOK (0.00s)
tl.set("#scene-1", { opacity: 1 }, 0);
isometricPop(tl, "#s1-magic", 0);
tl.to("#s1-magic", { opacity: 0.35, textDecoration: "line-through", duration: 0.2 }, 2.2);
isometricPop(tl, "#s1-kitchen", 2.4);
markerHighlight(tl, "#s1-marker", 2.5);
isometricPop(tl, "#s1-chef", 2.7);
tl.to("#scene-1", { x: -8, duration: 0.06, repeat: 5, yoyo: true }, 3.4);
tl.set("#scene-1", { x: 0 }, 3.8);

// SCENE 2 — ORDER / PROMPT (6.00s)
cutSceneOnWord(tl, "#scene-1", "#scene-2", 6.00);
isometricPop(tl, "#s2-ticket", 6.3);
isometricPop(tl, "#s2-chef", 7.5);

// SCENE 3 — TOKENS (11.14s)
cutSceneOnWord(tl, "#scene-2", "#scene-3", 11.14);
markerHighlight(tl, "#s3-marker", 11.2);
isometricPop(tl, "#s3-word", 11.5);
isometricPop(tl, "#s3-chips", 13.0);
isometricPop(tl, "#s3-nums", 15.0);

// SCENE 4 — MATHS & PROBABILITIES (17.16s)
cutSceneOnWord(tl, "#scene-3", "#scene-4", 17.16);
isometricPop(tl, "#s4-chef", 17.3);
isometricPop(tl, "#s4-p1", 18.6);
isometricPop(tl, "#s4-p2", 19.3);
isometricPop(tl, "#s4-p3", 20.0);

// SCENE 5 — NEXT WORD LOOP (21.80s)
cutSceneOnWord(tl, "#scene-4", "#scene-5", 21.80);
isometricPop(tl, "#s5-w1", 22.0);
isometricPop(tl, "#s5-w2", 23.4);
isometricPop(tl, "#s5-w3", 24.8);
isometricPop(tl, "#s5-w4", 26.2);

// SCENE 6 — CPU (28.22s)
cutSceneOnWord(tl, "#scene-5", "#scene-6", 28.22);
markerHighlight(tl, "#s6-marker", 28.3);
isometricPop(tl, "#s6-chef", 29.0);
isometricPop(tl, "#s6-timer", 31.5);

// SCENE 7 — GPU (34.96s)
cutSceneOnWord(tl, "#scene-6", "#scene-7", 34.96);
markerHighlight(tl, "#s7-marker", 35.0);
isometricPop(tl, "#s7-grid", 35.5);

// SCENE 8 — RE-CHOPPING PROBLEM (40.58s)
cutSceneOnWord(tl, "#scene-7", "#scene-8", 40.58);
isometricPop(tl, "#s8-chef", 41.0);
isometricPop(tl, "#s8-count", 43.2);
tl.to("#scene-8", { x: -6, duration: 0.06, repeat: 5, yoyo: true }, 44.5);
tl.set("#scene-8", { x: 0 }, 44.9);

// SCENE 9 — KV CACHE (47.04s)
cutSceneOnWord(tl, "#scene-8", "#scene-9", 47.04);
markerHighlight(tl, "#s9-marker", 47.1);
isometricPop(tl, "#s9-chef", 47.6);
isometricPop(tl, "#s9-prep", 49.2);

// SCENE 10 — GIANT EMPTY SHELVES & FRIDGE FULL (53.64s)
cutSceneOnWord(tl, "#scene-9", "#scene-10", 53.64);
isometricPop(tl, "#s10-shelves", 55.5);
isometricPop(tl, "#s10-fridge", 59.5);

// SCENE 11 — PAGEDATTENTION (64.18s)
cutSceneOnWord(tl, "#scene-10", "#scene-11", 64.18);
markerHighlight(tl, "#s11-marker", 64.25);
isometricPop(tl, "#s11-boxes", 66.0);
isometricPop(tl, "#s11-clip", 69.5);

// SCENE 12 — 2-4x THROUGHPUT (72.66s)
cutSceneOnWord(tl, "#scene-11", "#scene-12", 72.66);
isometricPop(tl, "#s12-chef", 73.0);
tl.fromTo("#s12-stamp", { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.6)" }, 76.2);

// SCENE 13 — RECAP (80.42s -> 91.19s)
cutSceneOnWord(tl, "#scene-12", "#scene-13", 80.42);
isometricPop(tl, "#s13-c1", 80.7);
isometricPop(tl, "#s13-c2", 82.5);
isometricPop(tl, "#s13-c3", 84.2);
isometricPop(tl, "#s13-c4", 86.0);
isometricPop(tl, "#s13-chef", 87.5);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncChromeAndCaptions(0);
