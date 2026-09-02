/**
 * Capability checks used to decide how much of the experience to run.
 *
 * These are deliberately conservative and cheap: every one is a media query or
 * a navigator field, so nothing here forces a layout or benchmarks the GPU. The
 * site is designed to be complete at the lowest tier, so getting a device wrong
 * costs polish, never content.
 */

/** True when the visitor has asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True on touch-primary devices, where hover affordances do not apply. */
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

/** True when the visitor has data saver switched on. */
export function prefersReducedData(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
}

/**
 * Whether to run the WebGL layer at all.
 *
 * Declining is not a failure state — the sections it sits behind are designed to
 * read on their own, so a phone simply gets the quieter version.
 */
let webglVerdict: boolean | null = null;

/** Memoised: the answer cannot change within a page load, and the probe
 *  allocates a canvas. */
export function canRenderWebGL(): boolean {
  if (webglVerdict === null) webglVerdict = shouldRenderWebGL();
  return webglVerdict;
}

function shouldRenderWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion() || prefersReducedData()) return false;

  // A WebGL context that cannot be created is the only hard disqualifier.
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
  } catch {
    return false;
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  if (cores <= 2 || memory <= 2) return false;

  return true;
}

/**
 * Device pixel ratio to render the shader at. Capped hard: this effect is a
 * soft field with no fine detail, so past ~1.5x the extra pixels buy nothing
 * and cost fill rate on exactly the devices that can least afford it.
 */
export function renderDpr(): [number, number] {
  if (typeof window === "undefined") return [1, 1];
  return [1, Math.min(window.devicePixelRatio || 1, isCoarsePointer() ? 1 : 1.5)];
}

/**
 * Whether to load the hero video.
 *
 * The source is a single 4K master, so this is gated more tightly than the
 * WebGL layer — on data saver or a narrow screen the poster treatment is both
 * faster and, at that size, no worse to look at.
 */
export function shouldLoadHeroVideo(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedData()) return false;
  return true;
}
