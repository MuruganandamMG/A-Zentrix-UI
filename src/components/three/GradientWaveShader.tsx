"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface GradientWaveShaderProps {
  className?: string;
  variant?: "hero" | "pro";
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uVariant;

  vec2 hash22(vec2 p) {
    p = vec2(
      dot(p, vec2(127.1, 311.7)),
      dot(p, vec2(269.5, 183.3))
    );
    return fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = dot(hash22(i + vec2(0.0, 0.0)) - 0.5, f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)) - 0.5, f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)) - 0.5, f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)) - 0.5, f - vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) + 0.5;
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      value += amp * noise(p);
      p = rot * p * 1.9 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = uTime * 0.14;
    vec2 pointerShift = uPointer * 0.095;

    float n1 = fbm(p * 1.65 + vec2(t, -t * 0.6) + pointerShift);
    float n2 = fbm(p * 1.35 + vec2(-t * 0.7, t * 0.85) + n1 * 0.8 - pointerShift * 0.5);
    float warp = mix(n1, n2, 0.5);

    vec3 limeHero = vec3(0.776, 0.988, 0.616); // #C6FC9D
    vec3 limePro  = vec3(0.784, 0.992, 0.627); // #C8FDA0
    vec3 mint     = vec3(0.773, 0.937, 0.741); // #C5EFBD
    vec3 sky      = vec3(0.765, 0.859, 0.925); // #C3DBEC
    vec3 pearl    = vec3(0.958, 0.988, 0.964);

    vec3 lime = mix(limeHero, limePro, uVariant);

    float diagSweep = uv.x * 0.78 + (1.0 - uv.y) * 0.22;
    float vertSweep = (1.0 - uv.y) * 0.92 + uv.x * 0.08;
    float sweep = mix(diagSweep, vertSweep, uVariant);
    sweep += (warp - 0.5) * 0.24;
    sweep += sin(t * 1.1 + uv.x * 2.0) * 0.035;
    sweep -= pointerShift.x * 0.28;
    sweep = clamp(sweep, 0.0, 1.0);

    vec3 color = mix(lime, mint, smoothstep(0.06, 0.54, sweep));
    color = mix(color, sky, smoothstep(0.46, 0.96, sweep));

    vec2 cornerVec = vec2(uv.x, 1.0 - uv.y);
    float cornerGlow = smoothstep(0.95, 0.0, length(cornerVec - vec2(0.02, 0.05) - pointerShift * 0.4));
    color = mix(color, limePro + vec3(0.03, 0.01, 0.0), cornerGlow * (0.16 + 0.18 * uVariant));

    // Ambient luminous breath + subtle interactive pointer caustic
    float breath = smoothstep(0.85, 0.0, length(p - vec2(sin(t * 0.9) * 0.18, cos(t * 0.7) * 0.12) + pointerShift * 0.7));
    color = mix(color, pearl, breath * 0.22);

    vec2 pointerPos = vec2(uPointer.x * 0.5 * aspect, uPointer.y * 0.5);
    float pointerGlow = smoothstep(0.72, 0.0, length(p - pointerPos)) * smoothstep(0.0, 0.25, length(uPointer));
    color = mix(color, pearl, pointerGlow * 0.16);

    vec2 waveCenter = vec2(-0.32 * aspect, 0.18) + pointerShift * 0.65;
    float d1 = length(p - waveCenter) + (n1 - 0.5) * 0.09;
    float rings1 = abs(fract(d1 * 9.5 - uTime * 0.045) - 0.5);
    float line1 = 1.0 - smoothstep(0.0, 0.026, rings1);
    float mask1 = smoothstep(1.9, 0.15, d1);

    vec2 waveCenter2 = vec2(0.44 * aspect, -0.24) - pointerShift * 0.5;
    float d2 = length(p - waveCenter2) + (n2 - 0.5) * 0.08;
    float rings2 = abs(fract(d2 * 8.0 + uTime * 0.035) - 0.5);
    float line2 = 1.0 - smoothstep(0.0, 0.024, rings2);
    float mask2 = smoothstep(1.7, 0.2, d2);

    float contours = (line1 * mask1 * 0.20) + (line2 * mask2 * 0.15);
    color = mix(color, vec3(1.0), clamp(contours, 0.0, 0.28));

    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    color += dither;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function GradientWaveShader({
  className = "",
  variant = "hero",
}: GradientWaveShaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const variantRef = useRef<number>(variant === "pro" ? 1.0 : 0.0);

  useEffect(() => {
    variantRef.current = variant === "pro" ? 1.0 : 0.0;
  }, [variant]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    let isDisposed = false;
    let isContextLost = false;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 360ms ease-out";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uVariant: { value: variantRef.current },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    let isInView = typeof IntersectionObserver === "undefined";
    let isPageVisible = !document.hidden;

    const shouldRun = () =>
      !isDisposed &&
      !isContextLost &&
      isInView &&
      isPageVisible &&
      !prefersReducedMotion;

    let hasRenderedFirstFrame = false;

    const renderFrame = () => {
      if (isDisposed || isContextLost) return;
      uniforms.uVariant.value +=
        (variantRef.current - uniforms.uVariant.value) * 0.08;
      renderer.render(scene, camera);
      if (!hasRenderedFirstFrame) {
        hasRenderedFirstFrame = true;
        renderer.domElement.style.opacity = "1";
      }
    };

    const updateSize = () => {
      if (isDisposed || isContextLost) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      if (prefersReducedMotion || !isInView || !isPageVisible) {
        renderFrame();
      }
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const onPointerMove = (event: PointerEvent) => {
      if (!shouldRun()) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.set(
        THREE.MathUtils.clamp(nx, -1, 1),
        THREE.MathUtils.clamp(ny, -1, 1),
      );
    };

    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    let elapsedSeconds = 0;
    let lastFrameMs = performance.now();

    const animate = () => {
      if (!shouldRun()) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min(Math.max((now - lastFrameMs) * 0.001, 0), 0.1);
      lastFrameMs = now;
      elapsedSeconds += dt;
      uniforms.uTime.value = elapsedSeconds;

      pointerCurrent.lerp(pointerTarget, 0.045);
      uniforms.uPointer.value.copy(pointerCurrent);

      renderFrame();
    };

    const syncLoop = () => {
      if (shouldRun()) {
        if (!rafId) {
          lastFrameMs = performance.now();
          animate();
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onContextRestored = () => {
      isContextLost = false;
      updateSize();
      syncLoop();
    };

    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      onContextRestored,
    );

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = Boolean(entry?.isIntersecting);
              if (isInView && prefersReducedMotion) {
                renderFrame();
              }
              syncLoop();
            },
            { threshold: 0 },
          )
        : null;

    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        pointerTarget.set(0, 0);
        pointerCurrent.set(0, 0);
        uniforms.uPointer.value.set(0, 0);
        syncLoop();
        renderFrame();
      } else {
        syncLoop();
      }
    };

    motionQuery.addEventListener("change", onMotionChange);

    if (prefersReducedMotion || !isInView) {
      renderFrame();
    }
    syncLoop();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        onContextRestored,
      );
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const hasPosition = /\b(absolute|fixed|sticky|relative)\b/.test(className);
  const positionClass = hasPosition ? "" : "relative";

  return (
    <div
      ref={containerRef}
      style={{
        background:
          variant === "pro"
            ? "radial-gradient(circle at 20% 15%, rgba(255,255,255,0.45) 0%, transparent 48%), linear-gradient(180deg, #C8FDA0 0%, #C5EFBD 48%, #C3DBEC 100%)"
            : "radial-gradient(circle at 18% 22%, rgba(255,255,255,0.48) 0%, transparent 46%), radial-gradient(circle at 82% 76%, rgba(195,219,236,0.55) 0%, transparent 52%), linear-gradient(125deg, #C6FC9D 0%, #C5EFBD 48%, #C3DBEC 100%)",
      }}
      className={`${positionClass ? `${positionClass} ` : ""}overflow-hidden${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
}
