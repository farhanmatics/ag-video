import {
  popIn,
  sceneTransition,
  staggerCards,
  drawConnector,
  activateNode,
} from "./styles/presets/clean-system-design/motion.js";

const tl = gsap.timeline({ paused: true });

tl.set("#root", { opacity: 1 }, 0);
tl.to({}, { duration: 0.01 }, 9.99);

// SCENE 1: HOOK (0.00s - 3.30s)
tl.set("#s1", { opacity: 1 }, 0);
popIn(tl, "#s1-card", 0.25);
popIn(tl, "#s1-sub", 1.20);

// SCENE 2: HNSW GRAPH (3.30s - 6.80s)
sceneTransition(tl, "#s1", "#s2", 3.30);
popIn(tl, "#s2-card", 3.55);
drawConnector(tl, "#hnsw-path-1", 4.10, { length: 440, duration: 0.55 });
activateNode(tl, "#n-l2-b", 4.20, { bg: "#2563eb" });
activateNode(tl, "#n-l1-a", 4.65, { bg: "#2563eb" });

drawConnector(tl, "#hnsw-path-2", 5.05, { length: 360, duration: 0.55 });
activateNode(tl, "#n-l1-b", 5.15, { bg: "#dc2626" });
activateNode(tl, "#n-l0-hit", 5.60, { bg: "#16a34a" });

// SCENE 3: COMPARISON & SAVE CTA (6.80s - 10.00s)
sceneTransition(tl, "#s2", "#s3", 6.80);
staggerCards(tl, "#s3 .csd-compare-card", 7.05, 0.14);
popIn(tl, "#s3-save", 7.80);
popIn(tl, "#s3-saved-pill", 8.30);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
