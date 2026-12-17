/**
 * CLEAN SYSTEM DESIGN — MOTION & TRANSITION PRESETS (GSAP / HyperFrames)
 * Derived from vectordb_reel_sample_60s.mp4 (1080x1920, 30 fps, 60.50s):
 * - White-canvas scenes transition smoothly via slide/scale/fade (zero harsh cuts).
 * - Hard cuts are reserved strictly for full-bleed dark B-roll overlays (e.g. 30.37s / 33.27s).
 */

export const PACING = {
  fps: 30,
  sceneTransitionSec: 0.34,
  microEventSec: 0.38,
  brollCutSec: 0.01,
};

/**
 * Clean Apple/Linear-style card or pill entrance (smooth deceleration, no bounce).
 */
export function popIn(tl, target, position = "+=0", opts = {}) {
  const { duration = 0.28, y = 20, scale = 0.96, ease = "power3.out" } = opts;
  return tl.fromTo(
    target,
    { opacity: 0, y, scale },
    { opacity: 1, y: 0, scale: 1, duration, ease },
    position
  );
}

/**
 * Smooth white-canvas scene transition: outgoing fades/scales down, incoming glides up.
 */
export function sceneTransition(tl, outTarget, inTarget, position = "+=0") {
  if (outTarget) {
    tl.to(
      outTarget,
      { opacity: 0, scale: 0.96, y: -20, duration: 0.22, ease: "power2.in" },
      position
    );
  }
  return tl.fromTo(
    inTarget,
    { opacity: 0, y: 24, scale: 0.97 },
    { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" },
    outTarget ? ">-0.08" : position
  );
}

/**
 * Instant hard cut for full-bleed dark B-roll overlays (matching 30.37s / 33.27s cuts).
 */
export function brollCut(tl, outTarget, inTarget, position = "+=0") {
  if (outTarget) tl.set(outTarget, { opacity: 0 }, position);
  return tl.set(inTarget, { opacity: 1 }, position);
}

/**
 * Staggered reveal for table rows, tree levels, or poll options.
 */
export function staggerCards(tl, targets, position = "+=0", stagger = 0.08) {
  return tl.fromTo(
    targets,
    { opacity: 0, y: 14, scale: 0.97 },
    { opacity: 1, y: 0, scale: 1, duration: 0.22, stagger, ease: "power3.out" },
    position
  );
}

/**
 * Animate SVG connector path drawing (B-tree / HNSW / RAG architecture edges).
 */
export function drawConnector(tl, pathSelector, position = "+=0", opts = {}) {
  const { duration = 0.40, length = 300, ease = "power2.out" } = opts;
  return tl.fromTo(
    pathSelector,
    { strokeDasharray: length, strokeDashoffset: length },
    { strokeDashoffset: 0, duration, ease },
    position
  );
}

/**
 * Highlight a tree/graph node (supports both HTML .csd-node and SVG <circle>/<rect>).
 */
export function activateNode(tl, nodeSelector, position = "+=0", opts = {}) {
  const { bg = "#2563eb", color = "#ffffff", duration = 0.22 } = opts;
  const el = typeof nodeSelector === "string" ? document.querySelector(nodeSelector) : nodeSelector;
  const isSvg = el && el.namespaceURI === "http://www.w3.org/2000/svg";
  const props = isSvg
    ? { fill: bg, stroke: "#ffffff", scale: 1.12, transformOrigin: "center center", duration, ease: "power2.out" }
    : { backgroundColor: bg, borderColor: bg, color, scale: 1.04, duration, ease: "power2.out" };
  return tl.to(nodeSelector, props, position);
}

/**
 * Animate a horizontal recall / latency / trade-off meter fill.
 */
export function fillBar(tl, barSelector, targetPct = 1, position = "+=0", opts = {}) {
  const { duration = 0.50, ease = "power3.out" } = opts;
  return tl.fromTo(
    barSelector,
    { scaleX: 0 },
    { scaleX: targetPct, duration, ease },
    position
  );
}
