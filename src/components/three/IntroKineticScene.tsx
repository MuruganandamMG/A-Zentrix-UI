"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface IntroKineticSceneProps {
  className?: string;
  onReadyToExit?: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smootherstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / Math.max(e1 - e0, 1e-5));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type KeyframeList = readonly (readonly [number, number])[];

function createMonotoneSpline(keys: KeyframeList): (t: number) => number {
  const n = keys.length;
  const xs = keys.map((k) => k[0]);
  const ys = keys.map((k) => k[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / Math.max(xs[i + 1] - xs[i], 1e-5));
  }
  const m = new Array<number>(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      const w1 = 2 * (xs[i + 1] - xs[i]) + (xs[i] - xs[i - 1]);
      const w2 = xs[i + 1] - xs[i] + 2 * (xs[i] - xs[i - 1]);
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const s = a * a + b * b;
      if (s > 9) {
        const k = 3 / Math.sqrt(s);
        m[i] = k * a * d[i];
        m[i + 1] = k * b * d[i];
      }
    }
  }

  return (t: number) => {
    if (t <= xs[0]) return ys[0];
    if (t >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && t > xs[i + 1]) i++;
    const h = Math.max(xs[i + 1] - xs[i], 1e-5);
    const u = (t - xs[i]) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    const h00 = 2 * u3 - 3 * u2 + 1;
    const h10 = u3 - 2 * u2 + u;
    const h01 = -2 * u3 + 3 * u2;
    const h11 = u3 - u2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const TEX_W = 2048;
const TEX_H = 384;

function makeFontSpec(px: number, weight = 500): string {
  return `${weight} ${Math.round(px)}px "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
}

function traceBubblePath(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  bw: number,
  bh: number,
) {
  const r = bh * 0.5;
  ctx.beginPath();
  ctx.moveTo(bx + r, by);
  ctx.lineTo(bx + bw - r, by);
  ctx.arcTo(bx + bw, by, bx + bw, by + bh, r);
  ctx.arcTo(bx + bw, by + bh, bx, by + bh, r);
  ctx.lineTo(bx, by + bh);
  ctx.lineTo(bx, by + r);
  ctx.arcTo(bx, by, bx + r, by, r);
  ctx.closePath();
}

function createBubbleTexture(label: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, TEX_W, TEX_H);
    const bh = TEX_H * 0.84;
    const bw = bh * 3.44;
    const bx = (TEX_W - bw) * 0.5;
    const by = (TEX_H - bh) * 0.5;

    traceBubblePath(ctx, bx, by, bw, bh);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(18, 34, 30, 0.045)";
    ctx.stroke();

    const fontPx = bh * 0.42;
    ctx.font = makeFontSpec(fontPx, 400);
    ctx.fillStyle = "#181A1B";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, TEX_W * 0.5, TEX_H * 0.5 + fontPx * 0.04);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createWordTexture(
  text: string,
  options: {
    alignX?: number;
    fontScale?: number;
    weight?: number;
    yShift?: number;
  } = {},
): THREE.CanvasTexture {
  const { alignX = 0, fontScale = 0.72, weight = 500, yShift = 0 } = options;
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, TEX_W, TEX_H);
    const fontPx = TEX_H * fontScale;
    ctx.font = makeFontSpec(fontPx, weight);
    ctx.fillStyle = "#0E100F";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      text,
      TEX_W * (0.5 + alignX),
      TEX_H * (0.5 + yShift) + fontPx * 0.03,
    );
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const TWIST_VERT = /* glsl */ `
  varying vec2 vUv;
  uniform float uBaseAngle;
  uniform float uTwist;
  uniform float uHalfWidth;
  uniform float uTiltZ;
  uniform float uWaveAmp;
  uniform float uWavePhase;
  uniform float uScaleY;
  uniform float uFlex;

  void main() {
    vUv = uv;
    float u = position.x / max(uHalfWidth, 1e-4);

    float angle = uBaseAngle - u * uTwist + uFlex * 0.15 * sin(u * 1.65);
    float ca = cos(angle);
    float sa = sin(angle);

    vec3 p = vec3(position.x, position.y * uScaleY, position.z);
    vec3 rot = vec3(
      p.x,
      p.y * ca - p.z * sa,
      p.y * sa + p.z * ca
    );

    rot.y -= (u * u - 0.33) * uFlex * 0.24;
    rot.x *= 1.0 + abs(uFlex) * 0.04;
    rot.y += sin(u * 2.2 - uWavePhase) * uWaveAmp;

    float cz = cos(uTiltZ);
    float sz = sin(uTiltZ);
    vec3 tilted = vec3(
      rot.x * cz - rot.y * sz,
      rot.x * sz + rot.y * cz,
      rot.z
    );

    gl_Position = projectionMatrix * modelViewMatrix * vec4(tilted, 1.0);
  }
`;

const TWIST_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uOpacity;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    float a = tex.a * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(tex.rgb, a);
  }
`;

function buildPrismFaceMesh(
  width: number,
  faceHeight: number,
  halfDepth: number,
  faceIndex: 0 | 1 | 2 | 3,
  texture: THREE.CanvasTexture,
  renderOrder: number,
): THREE.Mesh {
  const geom = new THREE.PlaneGeometry(width, faceHeight, 192, 16);
  geom.translate(0, 0, halfDepth);
  geom.rotateX(-faceIndex * (Math.PI * 0.5));

  const mat = new THREE.ShaderMaterial({
    vertexShader: TWIST_VERT,
    fragmentShader: TWIST_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.FrontSide,
    uniforms: {
      uMap: { value: texture },
      uBaseAngle: { value: 0 },
      uTwist: { value: 0 },
      uHalfWidth: { value: width * 0.5 },
      uTiltZ: { value: 0 },
      uWaveAmp: { value: 0 },
      uWavePhase: { value: 0 },
      uScaleY: { value: 1 },
      uFlex: { value: 0 },
      uOpacity: { value: 1 },
    },
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.renderOrder = renderOrder;
  return mesh;
}

const CARD_GRADIENT =
  "linear-gradient(125deg, #C5FB9A 0%, #C5EEBE 46%, #C3E5D5 76%, #C2DAEC 100%)";

const HALF_PI = Math.PI * 0.5;
const PI = Math.PI;
const THREE_HALF_PI = Math.PI * 1.5;

const PRISM1_ANGLE_KEYS: KeyframeList = [
  [0.0, 0],
  [0.45, 0],
  [0.82, 0],
  [1.02, HALF_PI * 0.16],
  [1.22, HALF_PI * 0.44],
  [1.42, HALF_PI * 0.76],
  [1.62, HALF_PI * 1.02],
  [1.82, HALF_PI * 1.24],
  [2.02, HALF_PI * 1.52],
  [2.22, HALF_PI * 1.82],
  [2.42, PI * 0.99],
  [2.62, PI * 1.08],
  [2.82, PI * 1.17],
  [3.02, PI * 1.26],
  [3.24, PI * 1.34],
  [3.48, PI * 1.4],
  [3.74, PI * 1.45],
  [4.0, PI * 1.485],
  [4.28, THREE_HALF_PI],
  [5.75, THREE_HALF_PI],
];

const PRISM2_ANGLE_KEYS: KeyframeList = [
  [0.0, 0],
  [0.78, 0],
  [0.98, HALF_PI * 0.14],
  [1.18, HALF_PI * 0.4],
  [1.38, HALF_PI * 0.72],
  [1.58, HALF_PI * 1.0],
  [1.78, HALF_PI * 1.26],
  [1.98, HALF_PI * 1.56],
  [2.18, HALF_PI * 1.84],
  [2.38, PI * 1.02],
  [2.6, PI * 1.16],
  [2.82, PI * 1.32],
  [3.04, PI * 1.47],
  [5.75, THREE_HALF_PI],
];

const TWIST_KEYS: KeyframeList = [
  [0.0, 0],
  [0.8, 0],
  [1.02, 0.24],
  [1.24, 0.46],
  [1.48, 0.56],
  [1.74, 0.58],
  [2.02, 0.57],
  [2.28, 0.54],
  [2.54, 0.46],
  [2.82, 0.36],
  [3.12, 0.25],
  [3.44, 0.15],
  [3.76, 0.07],
  [4.08, 0.02],
  [4.28, 0.0],
  [5.75, 0.0],
];

const TILT_KEYS: KeyframeList = [
  [0.0, 0],
  [0.8, 0],
  [1.08, 0.04],
  [1.38, 0.082],
  [1.82, 0.085],
  [2.32, 0.078],
  [2.78, 0.062],
  [3.22, 0.036],
  [3.66, 0.014],
  [4.08, 0.002],
  [4.24, 0.0],
  [5.75, 0.0],
];

const WAVE_KEYS: KeyframeList = [
  [0.0, 0],
  [0.82, 0],
  [1.14, 0.032],
  [1.48, 0.058],
  [1.92, 0.052],
  [2.36, 0.042],
  [2.82, 0.026],
  [3.28, 0.012],
  [3.74, 0.003],
  [4.06, 0.0],
  [5.75, 0.0],
];

const evalPrism1Angle = createMonotoneSpline(PRISM1_ANGLE_KEYS);
const evalPrism2Angle = createMonotoneSpline(PRISM2_ANGLE_KEYS);
const evalTwist = createMonotoneSpline(TWIST_KEYS);
const evalTilt = createMonotoneSpline(TILT_KEYS);
const evalWave = createMonotoneSpline(WAVE_KEYS);

export function IntroKineticScene({
  className = "",
  onReadyToExit,
}: IntroKineticSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const fallbackRef = useRef<HTMLDivElement | null>(null);
  const onReadyRef = useRef(onReadyToExit);

  useEffect(() => {
    onReadyRef.current = onReadyToExit;
  }, [onReadyToExit]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const fallbackTimer = window.setTimeout(() => {
        onReadyRef.current?.();
      }, 900);
      return () => window.clearTimeout(fallbackTimer);
    }

    if (fallbackRef.current) {
      fallbackRef.current.style.display = "none";
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    let isDisposed = false;
    let isContextLost = false;
    let exitFired = false;
    let reducedMotionTimer = 0;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.position = "relative";
    renderer.domElement.style.zIndex = "5";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 16 / 10, 0.1, 60);
    camera.position.set(0, 0, 11.2);

    const PRISM_W = 6.2;
    const PRISM_H = 1.02;
    const HALF_DEPTH = PRISM_H * 0.44;

    let texBubble = createBubbleTexture("A Zentrix");
    let texWord = createWordTexture("MIND", {
      alignX: -0.185,
      fontScale: 0.62,
      weight: 500,
    });
    let texWhere = createWordTexture("WHERE", {
      alignX: 0.12,
      fontScale: 0.62,
      weight: 500,
    });
    let texEchoes = createWordTexture("SHAPES", {
      alignX: 0.25,
      fontScale: 0.54,
      weight: 500,
    });
    let texConnection = createWordTexture("ECOSYSTEMS", {
      alignX: -0.02,
      fontScale: 0.62,
      weight: 500,
    });

    const prism1Group = new THREE.Group();
    const p1f0 = buildPrismFaceMesh(PRISM_W, PRISM_H, HALF_DEPTH, 0, texBubble, 2);
    const p1f1 = buildPrismFaceMesh(PRISM_W, PRISM_H, HALF_DEPTH, 1, texWord, 2);
    const p1f2 = buildPrismFaceMesh(
      PRISM_W,
      PRISM_H,
      HALF_DEPTH,
      2,
      texConnection,
      2,
    );
    const p1f3 = buildPrismFaceMesh(PRISM_W, PRISM_H, HALF_DEPTH, 3, texBubble, 3);
    prism1Group.add(p1f0, p1f1, p1f2, p1f3);
    scene.add(prism1Group);

    const prism2Group = new THREE.Group();
    prism2Group.position.set(0.18, -0.34, -0.12);
    const p2f1 = buildPrismFaceMesh(PRISM_W, PRISM_H, HALF_DEPTH, 1, texWhere, 1);
    const p2f2 = buildPrismFaceMesh(PRISM_W, PRISM_H, HALF_DEPTH, 2, texEchoes, 1);
    prism2Group.add(p2f1, p2f2);
    scene.add(prism2Group);

    const p1Meshes = [p1f0, p1f1, p1f2, p1f3];
    const p2Meshes = [p2f1, p2f2];

    const rebuildTextures = () => {
      if (isDisposed || isContextLost) return;
      const old = [texBubble, texWord, texWhere, texEchoes, texConnection];
      texBubble = createBubbleTexture("A Zentrix");
      texWord = createWordTexture("MIND", {
        alignX: -0.185,
        fontScale: 0.62,
        weight: 500,
      });
      texWhere = createWordTexture("WHERE", {
        alignX: 0.12,
        fontScale: 0.62,
        weight: 500,
      });
      texEchoes = createWordTexture("SHAPES", {
        alignX: 0.25,
        fontScale: 0.54,
        weight: 500,
      });
      texConnection = createWordTexture("ECOSYSTEMS", {
        alignX: -0.02,
        fontScale: 0.62,
        weight: 500,
      });

      (p1f0.material as THREE.ShaderMaterial).uniforms.uMap.value = texBubble;
      (p1f1.material as THREE.ShaderMaterial).uniforms.uMap.value = texWord;
      (p1f2.material as THREE.ShaderMaterial).uniforms.uMap.value = texConnection;
      (p1f3.material as THREE.ShaderMaterial).uniforms.uMap.value = texBubble;
      (p2f1.material as THREE.ShaderMaterial).uniforms.uMap.value = texWhere;
      (p2f2.material as THREE.ShaderMaterial).uniforms.uMap.value = texEchoes;

      for (const t of old) t.dispose();
    };

    const setMeshUniforms = (
      mesh: THREE.Mesh,
      baseAngle: number,
      twist: number,
      tiltZ: number,
      waveAmp: number,
      wavePhase: number,
      flex: number,
      opacity: number,
    ) => {
      const u = (mesh.material as THREE.ShaderMaterial).uniforms;
      u.uBaseAngle.value = baseAngle;
      u.uTwist.value = twist;
      u.uTiltZ.value = tiltZ;
      u.uWaveAmp.value = waveAmp;
      u.uWavePhase.value = wavePhase;
      u.uFlex.value = flex;
      u.uOpacity.value = opacity;
    };

    const makeSpring = (initial = 0) => ({ value: initial, vel: 0 });
    const stepSpring = (
      s: { value: number; vel: number },
      target: number,
      dt: number,
      omega: number,
      zeta: number,
    ) => {
      const force =
        omega * omega * (target - s.value) - 2 * zeta * omega * s.vel;
      s.vel += force * dt;
      s.value += s.vel * dt;
    };

    const sBase1 = makeSpring(0);
    const sBase2 = makeSpring(0);
    const sTwist = makeSpring(0);
    const sFlex = makeSpring(0);
    let currentElapsed = 0;

    const renderFrame = (elapsed: number, realDt = 0) => {
      if (isDisposed || isContextLost) return;
      currentElapsed = elapsed;

      const targetBase1 = evalPrism1Angle(elapsed);
      const targetBase2 = evalPrism2Angle(elapsed);
      const targetTwist = evalTwist(elapsed);
      const tiltZ = evalTilt(elapsed);
      const waveAmp = evalWave(elapsed);
      const wavePhase = (elapsed - 0.8) * 1.45;

      let flexVal = 0;
      if (realDt > 0 && !prefersReducedMotion) {
        const subDt = Math.min(realDt, 1 / 45);
        stepSpring(sBase1, targetBase1, subDt, 18.5, 0.58);
        stepSpring(sBase2, targetBase2, subDt, 16.8, 0.56);
        stepSpring(sTwist, targetTwist, subDt, 19.0, 0.62);

        const flexTarget = Math.max(-1.0, Math.min(1.0, sBase1.vel * 0.24));
        stepSpring(sFlex, flexTarget, subDt, 15.0, 0.55);
        flexVal = sFlex.value;
      } else {
        sBase1.value = targetBase1;
        sBase1.vel = 0;
        sBase2.value = targetBase2;
        sBase2.vel = 0;
        sTwist.value = targetTwist;
        sTwist.vel = 0;
        sFlex.value = 0;
        sFlex.vel = 0;
      }

      const base1 = sBase1.value;
      const base2 = sBase2.value;
      const twist = sTwist.value + Math.abs(flexVal) * 0.22;

      const introAlpha = lerp(0.32, 1.0, easeOutCubic(clamp01(elapsed / 0.52)));
      const introScale = lerp(0.955, 1.0, easeOutCubic(clamp01(elapsed / 0.58)));
      prism1Group.scale.setScalar(introScale);

      const returnFade = 1 - smootherstep(4.95, 5.52, elapsed);
      const p2EchoFade = 1 - smootherstep(2.42, 2.86, elapsed);
      const p2WordFade = 1 - smootherstep(1.86, 2.22, elapsed);
      const f0Fade = introAlpha * (1 - smootherstep(1.42, 1.74, elapsed));
      const f1Fade = 1 - smootherstep(1.86, 2.22, elapsed);
      const f2Fade = 1 - smootherstep(3.68, 4.18, elapsed);

      setMeshUniforms(p1f0, base1, twist, tiltZ, waveAmp, wavePhase, flexVal, f0Fade);
      setMeshUniforms(p1f1, base1, twist, tiltZ, waveAmp, wavePhase, flexVal, f1Fade);
      setMeshUniforms(p1f2, base1, twist, tiltZ, waveAmp, wavePhase, flexVal, f2Fade);
      setMeshUniforms(p1f3, base1, twist, tiltZ, waveAmp, wavePhase, flexVal, returnFade);

      setMeshUniforms(
        p2f1,
        base2,
        twist * 1.1,
        tiltZ,
        waveAmp * 1.2,
        wavePhase - 0.35,
        flexVal * 1.15,
        p2WordFade,
      );
      setMeshUniforms(
        p2f2,
        base2,
        twist * 1.1,
        tiltZ,
        waveAmp * 1.2,
        wavePhase - 0.35,
        flexVal * 1.15,
        p2EchoFade,
      );

      renderer.render(scene, camera);

      if (fadeRef.current) {
        const whiteFade = smootherstep(5.05, 5.58, elapsed);
        fadeRef.current.style.opacity = whiteFade.toFixed(4);
      }

      if (!exitFired && elapsed >= 5.62) {
        exitFired = true;
        onReadyRef.current?.();
      }
    };

    const updateSize = () => {
      if (isDisposed || isContextLost) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const narrowBoost =
        camera.aspect < 1.15 ? 1.15 / Math.max(camera.aspect, 0.48) : 1;
      camera.position.z = 11.2 * Math.min(narrowBoost, 2.05);
      camera.updateProjectionMatrix();
      renderFrame(prefersReducedMotion ? 4.5 : currentElapsed);
    };

    renderer.compile(scene, camera);
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isDisposed || isContextLost) return;
        rebuildTextures();
        renderFrame(prefersReducedMotion ? 4.5 : currentElapsed);
      });
    }

    let rafId = 0;
    let lastNow = performance.now();
    let animTime = 0;
    const SPEED_MULTIPLIER = 2.25;

    const animate = (now: number) => {
      if (isDisposed || isContextLost) return;
      const dt = Math.min(Math.max((now - lastNow) * 0.001, 0), 1 / 30);
      lastNow = now;
      animTime += dt * SPEED_MULTIPLIER;
      renderFrame(animTime, dt);
      if (animTime < 5.75) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      onReadyRef.current?.();
    };

    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    if (prefersReducedMotion) {
      renderFrame(4.5);
      reducedMotionTimer = window.setTimeout(() => {
        if (!isDisposed && !exitFired) {
          exitFired = true;
          onReadyRef.current?.();
        }
      }, 650);
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(reducedMotionTimer);
      rafId = 0;
      if (prefersReducedMotion) {
        renderFrame(4.5);
        reducedMotionTimer = window.setTimeout(() => {
          if (!isDisposed && !exitFired) {
            exitFired = true;
            onReadyRef.current?.();
          }
        }, 650);
      } else {
        exitFired = false;
        animTime = 0;
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(reducedMotionTimer);
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      for (const m of [...p1Meshes, ...p2Meshes]) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
      texBubble.dispose();
      texWord.dispose();
      texWhere.dispose();
      texEchoes.dispose();
      texConnection.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ background: CARD_GRADIENT }}
    >
      {/* Graceful fallback pill visible only if WebGL fails to initialize */}
      <div
        ref={fallbackRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <span className="rounded-full border border-[#12221E]/10 bg-white/95 px-8 py-3.5 text-[24px] font-normal tracking-[-0.03em] text-[#181A1B] shadow-[0_18px_40px_-20px_rgba(17,17,17,0.16)] sm:text-[30px]">
          A Zentrix
        </span>
      </div>
      <div
        ref={fadeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-white"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
