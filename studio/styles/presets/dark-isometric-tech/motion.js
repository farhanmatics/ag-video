/**
 * DARK ISOMETRIC TECH — MOTION & TRANSITION PRESETS (GSAP / HyperFrames)
 * Derived from style referene/new-sample-2/dark.mp4:
 * - Hybrid pacing: 5-7 hard cuts at chapter switches + smooth isometric camera glides.
 * - Median hold between micro-events: ~0.63s (longest ~2.77s).
 */

export const PACING = {
  fps: 30,
  holdMedianSec: 0.63,
  holdMaxSec: 2.77,
  hardCutCount: 6,
};

/**
 * Hard chapter cut (instant switch, zero fade overlap).
 */
export function hardCut(tl, outTarget, inTarget, atSec) {
  if (outTarget) tl.set(outTarget, { opacity: 0 }, atSec);
  return tl.set(inTarget, { opacity: 1 }, atSec);
}

/**
 * Isometric camera glide / pan across a scene container.
 */
export function cameraGlide(tl, target, { x = 0, y = 0, scale = 1.08, duration = 2.4 } = {}, position = "+=0") {
  return tl.to(
    target,
    {
      x,
      y,
      scale,
      duration,
      ease: "power1.inOut",
    },
    position
  );
}

/**
 * Signature neon-lime marker highlight wipe behind headline text.
 */
export function markerHighlight(tl, target, position = "+=0", duration = 0.28) {
  return tl.fromTo(
    target,
    { scaleX: 0, transformOrigin: "left center", opacity: 0.6 },
    { scaleX: 1, opacity: 1, duration, ease: "power3.out" },
    position
  );
}

/**
 * Isometric block / card rise-in.
 */
export function isometricPop(tl, target, position = "+=0", opts = {}) {
  const { duration = 0.32, y = 28, scale = 0.94 } = opts;
  return tl.fromTo(
    target,
    { opacity: 0, y, scale },
    { opacity: 1, y: 0, scale: 1, duration, ease: "power3.out" },
    position
  );
}

/**
 * SVG route / wireframe path draw (cyan or lime).
 */
export function wireframeDraw(tl, target, position = "+=0", opts = {}) {
  const { length = 600, duration = 0.75, ease = "power2.inOut" } = opts;
  return tl.fromTo(
    target,
    { strokeDasharray: length, strokeDashoffset: length },
    { strokeDashoffset: 0, duration, ease },
    position
  );
}
