import { AI_JOBS_CAPTIONS } from "./ai-jobs-2027-captions.js";
import { hardCut, isometricPop, markerHighlight } from "./styles/presets/dark-isometric-tech/motion.js";

const SCENES = [
  { id: "#scene-1", start: 0.00,   step: 0, fill: 100 },
  { id: "#scene-2", start: 7.96,   step: 1, fill: 100 },
  { id: "#scene-3", start: 21.36,  step: 2, fill: 20 },
  { id: "#scene-4", start: 38.58,  step: 2, fill: 40 },
  { id: "#scene-5", start: 53.76,  step: 2, fill: 60 },
  { id: "#scene-6", start: 72.92,  step: 2, fill: 80 },
  { id: "#scene-7", start: 88.80,  step: 2, fill: 100 },
  { id: "#scene-8", start: 105.00, step: 3, fill: 100 },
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
const captionEl = document.getElementById("caption-text");
const stepEls = Array.from(document.querySelectorAll(".dt-step"));

function syncHudAndCaptions(t) {
  let active = SCENES[0];
  for (const sc of SCENES) {
    if (t >= sc.start - 0.12) active = sc;
  }

  stepEls.forEach((el, idx) => {
    const fill = el.querySelector(".dt-step__fill");
    el.classList.toggle("is-active", idx === active.step);
    el.classList.toggle("is-done", idx < active.step);
    if (fill) {
      if (idx < active.step) fill.style.width = "100%";
      else if (idx === active.step) fill.style.width = `${active.fill}%`;
      else fill.style.width = "0%";
    }
  });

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

const tl = gsap.timeline({
  paused: true,
  onUpdate: () => syncHudAndCaptions(tl.time()),
});

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 122.49);

// SCENE 1: HOOK (0.00s)
tl.set("#scene-1", { opacity: 1 }, 0);
isometricPop(tl, "#s1-f1", 0.30);
isometricPop(tl, "#s1-f2", 1.20);
isometricPop(tl, "#s1-slam", 3.20);

// SCENE 2: RELATABLE / CONTEXT (7.96s)
hardCut(tl, "#scene-1", "#scene-2", 7.96);
isometricPop(tl, "#s2-exp", 13.12);
isometricPop(tl, "#s2-card", 18.16);
markerHighlight(tl, "#s2-mark", 18.40);

// SCENE 3: 01 AI ENGINEER (21.36s)
hardCut(tl, "#scene-2", "#scene-3", 21.36);
isometricPop(tl, "#s3-phone", 23.92);
isometricPop(tl, "#s3-chips", 33.10);

// SCENE 4: 02 INFERENCE ENGINEER (38.58s)
hardCut(tl, "#scene-3", "#scene-4", 38.58);
isometricPop(tl, "#s4-net", 40.84);
isometricPop(tl, "#s4-meter", 46.90);

// SCENE 5: 03 FORWARD DEPLOYED ENGINEER (53.76s)
hardCut(tl, "#scene-4", "#scene-5", 53.76);
isometricPop(tl, "#s5-illu", 56.22);
isometricPop(tl, "#s5-data", 64.50);

// SCENE 6: 04 AI EVALUATION ENGINEER (72.92s)
hardCut(tl, "#scene-5", "#scene-6", 72.92);
isometricPop(tl, "#s6-exam", 75.82);
isometricPop(tl, "#s6-orgs", 83.72);

// SCENE 7: 05 AI SECURITY ENGINEER (88.80s)
hardCut(tl, "#scene-6", "#scene-7", 88.80);
isometricPop(tl, "#s7-vault", 91.00);
isometricPop(tl, "#s7-data", 97.92);

// SCENE 8: TAKEAWAY & VOTE (105.00s -> 122.50s)
hardCut(tl, "#scene-7", "#scene-8", 105.00);
tl.set("#s8-takeaway", { opacity: 1 }, 105.00);
tl.set("#s8-vote", { opacity: 0 }, 105.00);
tl.set("#s8-takeaway", { opacity: 0 }, 114.20);
isometricPop(tl, "#s8-vote", 114.36);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
syncHudAndCaptions(0);
