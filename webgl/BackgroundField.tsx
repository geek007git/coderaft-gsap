"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { canRenderWebGL } from "@/utils/device";

/**
 * Three.js and the R3F runtime are the heaviest thing on the site by a wide
 * margin, so the canvas is code-split and never enters the initial bundle.
 * `ssr: false` is legal here because this module is a Client Component.
 */
const FieldCanvas = dynamic(() => import("./FieldCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Mounts the contour field behind a section, subject to two gates.
 *
 * Capability: decided once on mount. A device that fails is never asked again
 * and never downloads the chunk.
 *
 * Visibility: the canvas keeps rendering only while its section is on screen.
 * Everything about this layer is designed to be absent without being missed —
 * the sections it sits behind are composed to read on their own.
 */
export default function BackgroundField({
  intensity = 1,
  className = "",
}: {
  intensity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  // The capability is an external browser value, not React state, so it is read
  // through useSyncExternalStore rather than assigned from an effect. The server
  // snapshot is false, which is also the correct first client paint: the canvas
  // must never appear in the server HTML.
  const enabled = useSyncExternalStore(subscribeNever, canRenderWebGL, getServerSnapshot);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      // A little margin so the field is already running by the time it is seen.
      { rootMargin: "10% 0px 10% 0px" }
    );
    observer.observe(el);

    // A backgrounded tab should not be rendering anything.
    const onVisibility = () => {
      if (document.hidden) setActive(false);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {enabled && <FieldCanvas intensity={intensity} active={active} />}
    </div>
  );
}

/** The verdict cannot change during a page load, so there is nothing to
 *  subscribe to. */
function subscribeNever() {
  return () => {};
}

/** No canvas in the server HTML, ever. */
function getServerSnapshot() {
  return false;
}
