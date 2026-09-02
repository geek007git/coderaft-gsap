/**
 * The site's one procedural visual: a slow contour field.
 *
 * The image is a two-dimensional noise field drawn as iso-lines — the same way a
 * topographic map or a signal plot reads. It was chosen because it says
 * "structure and flow" using only maths, which is both honest about what this
 * studio does and free of the floating-geometry vocabulary every generated site
 * reaches for.
 *
 * Cost control is in the shader, not around it: three octaves rather than five,
 * no texture reads, no loops over lights, and a single alpha-blended pass.
 */

/** A fullscreen quad. planeGeometry(2, 2) maps exactly onto clip space, so no
 *  camera or projection matrix is involved at all. */
export const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;      // normalised -1..1, already damped on the CPU
  uniform float uIntensity;  // master fade, 0..1
  uniform vec3  uInk;
  uniform vec3  uAccent;

  // -- Simplex noise (Ashima Arts / Ian McEwan, MIT) ------------------------
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                            + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                            dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Three octaves is the point at which the field stops looking like one blob
  // and starts looking like terrain. A fourth is not visible at this opacity.
  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      sum += snoise(p) * amp;
      p *= 2.02;      // non-integer, so octaves do not align into a grid
      amp *= 0.5;
    }
    return sum;
  }

  void main() {
    // Correct for aspect so the field is not stretched on wide viewports.
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);

    // The field drifts slowly and is pushed, very gently, by the pointer. The
    // mouse term is scaled right down: it should register as the field noticing
    // you, not as an object following the cursor.
    vec2 q = p * 1.9;
    q.x += uTime * 0.014;
    q.y -= uTime * 0.008;
    q += uMouse * 0.06;

    float field = fbm(q);

    // Warp the field by itself once. This is what turns concentric rings into
    // something that flows.
    field = fbm(q + vec2(field * 0.45, field * 0.30));

    // Iso-lines. Distance to the nearest contour, made resolution-independent
    // with fwidth so the lines stay one pixel wide at any density.
    float bands = field * 7.0 - uTime * 0.05;
    float d = abs(fract(bands) - 0.5);
    float w = fwidth(bands) * 1.25;
    float line = 1.0 - smoothstep(0.0, w, d);

    // Fade the field out toward the edges so it never collides with the frame.
    float vignette = smoothstep(1.15, 0.25, length(p));

    // Champagne appears only where the field is densest, so the accent reads as
    // a highlight in the material rather than a second colour.
    float heat = smoothstep(0.25, 0.85, field);
    vec3 colour = mix(uInk, uAccent, heat * 0.55);

    float alpha = line * vignette * uIntensity * 0.34;

    gl_FragColor = vec4(colour, alpha);
  }
`;
