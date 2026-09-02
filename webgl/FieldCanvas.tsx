"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader, vertexShader } from "./shaders/field";
import { renderDpr } from "@/utils/device";

/** Ink and accent, matched to the CSS tokens so the layer belongs to the page. */
const INK = new THREE.Color("#f4f5f1");
const ACCENT = new THREE.Color("#0ae448");

function FieldPlane({ intensity }: { intensity: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  // The pointer is tracked as a damped value rather than read raw, so a fast
  // mouse move eases the field instead of snapping it.
  const pointer = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: 0 },
      uInk: { value: INK },
      uAccent: { value: ACCENT },
    }),
    []
  );

  useFrame((state, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;

    // Clamp delta so a backgrounded tab does not jump the field forward when it
    // returns.
    const dt = Math.min(delta, 1 / 30);

    u.uTime.value += dt;
    u.uResolution.value.set(size.width, size.height);

    target.current.set(state.pointer.x, state.pointer.y);
    pointer.current.lerp(target.current, 1 - Math.pow(0.001, dt));
    u.uMouse.value.copy(pointer.current);

    // Ease toward the requested intensity so the layer never pops in.
    u.uIntensity.value += (intensity - u.uIntensity.value) * (1 - Math.pow(0.01, dt));
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

/**
 * The R3F canvas hosting the contour field.
 *
 * `frameloop` is handed in by the caller: when the section that owns this layer
 * scrolls out of view it switches to "never" and the GPU goes idle. A permanent
 * render loop behind a page this long is the single most expensive mistake a
 * site like this can make.
 */
export default function FieldCanvas({
  intensity = 1,
  active = true,
}: {
  intensity?: number;
  active?: boolean;
}) {
  return (
    <Canvas
      dpr={renderDpr()}
      frameloop={active ? "always" : "never"}
      gl={{
        antialias: false, // the shader anti-aliases its own lines via fwidth
        alpha: true,
        powerPreference: "low-power",
        depth: false,
        stencil: false,
      }}
      style={{ position: "absolute", inset: 0 }}
      // No camera work is needed: the quad is drawn directly in clip space.
      orthographic
    >
      <FieldPlane intensity={intensity} />
    </Canvas>
  );
}
