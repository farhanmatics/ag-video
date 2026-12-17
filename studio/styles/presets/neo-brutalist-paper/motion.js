/**
 * AG-VIDEO MOTION & TRANSITION PRESETS (GSAP / HyperFrames)
 * Derived from style referene/ measurements:
 * - Zero hard camera cuts; scenes transition via slide/scale/fade.
 * - Median hold between micro-events: ~0.43s (longest ~0.93s).
 */

export const PACING = {
  fps: 30,
  holdMedianSec: 0.43,
  holdMaxSec: 0.93,
  microEventIntervalSec: 0.45,
  sceneTransitionSec: 0.35,
};

/**
 * Snappy Neo-Brutalist card or badge entrance.
 */
export function popIn(tl, target, position = "+=0", opts = {}) {
  const { duration = 0.28, y = 24, scale = 0.92, ease = "back.out(1.6)" } = opts;
  return tl.from(
    target,
    {
      opacity: 0,
      y,
      scale,
      duration,
      ease,
    },
    position
  );
}

/**
 * Stamp slam for rotated callout tags (e.g. BARBAAD!, ZERO SE START!).
 */
export function stampSlam(tl, target, position = "+=0", opts = {}) {
  const { duration = 0.2, rotation = -4, startScale = 1.45 } = opts;
  return tl.fromTo(
    target,
    { opacity: 0, scale: startScale, rotation: rotation - 6 },
    {
      opacity: 1,
      scale: 1,
      rotation,
      duration,
      ease: "power3.out",
    },
    position
  );
}

/**
 * Continuous scene transition (no hard cuts): recedes outgoing scene, slides in incoming.
 */
export function sceneTransition(tl, outTarget, inTarget, position = "+=0") {
  if (outTarget) {
    tl.to(
      outTarget,
      {
        opacity: 0,
        scale: 0.92,
        y: -28,
        duration: 0.26,
        ease: "power2.in",
      },
      position
    );
  }
  return tl.fromTo(
    inTarget,
    {
      opacity: 0,
      y: 36,
      scale: 0.96,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.32,
      ease: "power3.out",
    },
    outTarget ? ">-0.12" : position
  );
}

/**
 * Staggered reveal for lists, role cards, or skill pills.
 */
export function staggerCards(tl, targets, position = "+=0", stagger = 0.08) {
  return tl.from(
    targets,
    {
      opacity: 0,
      y: 18,
      scale: 0.95,
      duration: 0.22,
      stagger,
      ease: "back.out(1.4)",
    },
    position
  );
}

/**
 * Smooth progress bar fill (used for top bar and card progress meters).
 */
export function fillBar(tl, target, toPercent = "100%", duration = 0.8, position = "+=0") {
  return tl.to(
    target,
    {
      width: toPercent,
      duration,
      ease: "power2.inOut",
    },
    position
  );
}
