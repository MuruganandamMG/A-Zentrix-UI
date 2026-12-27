"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface OrbitalHub3DProps {
  className?: string;
}

const GLOW_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);

    float pulse = 1.0 + sin(uTime * 1.1) * 0.04;
    float core = smoothstep(0.65 * pulse, 0.0, r);
    float halo = smoothstep(1.0, 0.18, r);

    vec3 white = vec3(1.0, 1.0, 1.0);
    vec3 lime  = vec3(0.776, 0.988, 0.616);
    vec3 mint  = vec3(0.773, 0.937, 0.741);
    vec3 sky   = vec3(0.765, 0.859, 0.925);

    float angle = atan(centered.y, centered.x);
    float shimmer = 0.5 + 0.5 * sin(angle * 2.0 + uTime * 0.45);
    vec3 band = mix(lime, mint, shimmer);
    vec3 tint = mix(band, sky, smoothstep(0.28, 0.94, r));
    vec3 color = mix(tint, white, smoothstep(0.14, 0.82, core));
    float alpha = halo * 0.38 + core * 0.30;

    gl_FragColor = vec4(color, alpha * smoothstep(1.0, 0.84, r));
  }
`;

interface OrbitalRingEntry {
  pivot: THREE.Group;
  radius: number;
  baseTiltX: number;
  baseTiltY: number;
  baseTiltZ: number;
  spinSpeed: number;
  precessSpeed: number;
}

interface SignalBeadEntry {
  mesh: THREE.Mesh;
  halo: THREE.Mesh;
  radius: number;
  angle: number;
  angularSpeed: number;
  inwardSpeed: number;
  radialProgress: number;
  isConverging: boolean;
}

export function OrbitalHub3D({ className = "" }: OrbitalHub3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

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
      return;
    }

    let isDisposed = false;
    let isContextLost = false;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    scene.add(new THREE.HemisphereLight("#ffffff", "#d8e3ec", 1.35));
    const dirLight = new THREE.DirectionalLight("#ffffff", 1.1);
    dirLight.position.set(3, 4, 6);
    scene.add(dirLight);

    const hubGroup = new THREE.Group();
    scene.add(hubGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    const glowUniforms = { uTime: { value: 0 } };
    const glowGeometry = new THREE.CircleGeometry(1.38, 64);
    const glowMaterial = new THREE.ShaderMaterial({
      vertexShader: GLOW_VERTEX_SHADER,
      fragmentShader: GLOW_FRAGMENT_SHADER,
      uniforms: glowUniforms,
      transparent: true,
      depthWrite: false,
    });
    const glowDisk = new THREE.Mesh(glowGeometry, glowMaterial);
    glowDisk.position.z = -0.15;
    hubGroup.add(glowDisk);
    disposables.push(glowGeometry, glowMaterial);

    const ringSpecs = [
      { radius: 1.18, tube: 0.0085, opacity: 0.62, tiltX: 0.18, tiltY: -0.12, tiltZ: 0.0, spinSpeed: 0.22, precessSpeed: 0.35 },
      { radius: 1.72, tube: 0.0078, opacity: 0.52, tiltX: -0.22, tiltY: 0.16, tiltZ: 0.2, spinSpeed: -0.16, precessSpeed: 0.26 },
      { radius: 2.28, tube: 0.0072, opacity: 0.42, tiltX: 0.28, tiltY: 0.2, tiltZ: -0.15, spinSpeed: 0.11, precessSpeed: 0.19 },
      { radius: 2.84, tube: 0.0066, opacity: 0.34, tiltX: -0.15, tiltY: -0.24, tiltZ: 0.12, spinSpeed: -0.08, precessSpeed: 0.15 },
    ];

    const rings: OrbitalRingEntry[] = ringSpecs.map((spec) => {
      const pivot = new THREE.Group();
      pivot.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      hubGroup.add(pivot);

      const geom = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 144);
      const mat = new THREE.MeshStandardMaterial({
        color: "#cfd7df",
        metalness: 0.34,
        roughness: 0.24,
        transparent: true,
        opacity: spec.opacity,
      });
      const mesh = new THREE.Mesh(geom, mat);
      pivot.add(mesh);
      disposables.push(geom, mat);

      return {
        pivot,
        radius: spec.radius,
        baseTiltX: spec.tiltX,
        baseTiltY: spec.tiltY,
        baseTiltZ: spec.tiltZ,
        spinSpeed: spec.spinSpeed,
        precessSpeed: spec.precessSpeed,
      };
    });

    const beadGeom = new THREE.SphereGeometry(0.044, 20, 20);
    const haloGeom = new THREE.CircleGeometry(0.14, 24);
    const limeBeadMat = new THREE.MeshBasicMaterial({ color: "#a8f078", transparent: true, opacity: 0.96 });
    const skyBeadMat = new THREE.MeshBasicMaterial({ color: "#95c9f0", transparent: true, opacity: 0.96 });
    const limeHaloMat = new THREE.MeshBasicMaterial({ color: "#c6fc9d", transparent: true, opacity: 0.36, depthWrite: false, blending: THREE.AdditiveBlending });
    const skyHaloMat = new THREE.MeshBasicMaterial({ color: "#c3dbec", transparent: true, opacity: 0.38, depthWrite: false, blending: THREE.AdditiveBlending });
    disposables.push(beadGeom, haloGeom, limeBeadMat, skyBeadMat, limeHaloMat, skyHaloMat);

    const beadConfigs = [
      { ringIndex: 0, angle: 0.4, angularSpeed: 0.55, inwardSpeed: 0, isLime: true, isConverging: false, scale: 1.0 },
      { ringIndex: 0, angle: 3.55, angularSpeed: 0.55, inwardSpeed: 0, isLime: false, isConverging: false, scale: 0.85 },
      { ringIndex: 1, angle: 1.2, angularSpeed: -0.38, inwardSpeed: 0, isLime: false, isConverging: false, scale: 1.05 },
      { ringIndex: 1, angle: 4.3, angularSpeed: -0.38, inwardSpeed: 0, isLime: true, isConverging: false, scale: 0.9 },
      { ringIndex: 2, angle: 0.9, angularSpeed: 0.28, inwardSpeed: 0, isLime: true, isConverging: false, scale: 1.1 },
      { ringIndex: 2, angle: 2.8, angularSpeed: 0.28, inwardSpeed: 0, isLime: false, isConverging: false, scale: 0.92 },
      { ringIndex: 3, angle: 2.1, angularSpeed: -0.21, inwardSpeed: 0, isLime: false, isConverging: false, scale: 1.05 },
      { ringIndex: 3, angle: 5.0, angularSpeed: -0.21, inwardSpeed: 0, isLime: true, isConverging: false, scale: 0.88 },
      { ringIndex: 2, angle: 0.65, angularSpeed: 0.12, inwardSpeed: 0.22, isLime: true, isConverging: true, scale: 0.78 },
      { ringIndex: 3, angle: 3.9, angularSpeed: -0.1, inwardSpeed: 0.18, isLime: false, isConverging: true, scale: 0.78 },
    ];

    const beads: SignalBeadEntry[] = beadConfigs.map((cfg, idx) => {
      const ring = rings[cfg.ringIndex];
      const mesh = new THREE.Mesh(beadGeom, cfg.isLime ? limeBeadMat : skyBeadMat);
      mesh.scale.setScalar(cfg.scale);
      const halo = new THREE.Mesh(haloGeom, cfg.isLime ? limeHaloMat : skyHaloMat);
      halo.scale.setScalar(cfg.scale);
      ring.pivot.add(mesh);
      ring.pivot.add(halo);
      return {
        mesh,
        halo,
        radius: ring.radius,
        angle: cfg.angle,
        angularSpeed: cfg.angularSpeed,
        inwardSpeed: cfg.inwardSpeed,
        radialProgress: (idx * 0.37) % 1,
        isConverging: cfg.isConverging,
      };
    });

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    let isInView = typeof IntersectionObserver === "undefined";
    let rafId = 0;
    let startMs = performance.now();
    let lastMs = startMs;

    const shouldRun = () =>
      !isDisposed &&
      !isContextLost &&
      isInView &&
      !prefersReducedMotion &&
      !document.hidden;

    const renderFrame = (elapsed: number, delta: number) => {
      if (isDisposed || isContextLost) return;
      glowUniforms.uTime.value = elapsed;

      for (const ring of rings) {
        ring.pivot.rotation.x =
          ring.baseTiltX + Math.sin(elapsed * ring.precessSpeed) * 0.06;
        ring.pivot.rotation.y =
          ring.baseTiltY + Math.cos(elapsed * ring.precessSpeed * 0.85) * 0.06;
        ring.pivot.rotation.z = ring.baseTiltZ + elapsed * ring.spinSpeed * 0.35;
      }

      for (const bead of beads) {
        bead.angle += bead.angularSpeed * delta;
        let currentRadius = bead.radius;
        if (bead.isConverging) {
          bead.radialProgress =
            (bead.radialProgress + bead.inwardSpeed * delta) % 1;
          currentRadius = THREE.MathUtils.lerp(
            bead.radius,
            0.38,
            bead.radialProgress,
          );
          const fade = Math.sin(bead.radialProgress * Math.PI);
          bead.mesh.scale.setScalar(0.55 + fade * 0.5);
          bead.halo.scale.setScalar(0.6 + fade * 0.8);
        }
        const x = Math.cos(bead.angle) * currentRadius;
        const y = Math.sin(bead.angle) * currentRadius;
        bead.mesh.position.set(x, y, 0);
        bead.halo.position.set(x, y, 0);
      }

      hubGroup.rotation.y = pointerCurrent.x * 0.28;
      hubGroup.rotation.x = -pointerCurrent.y * 0.24;
      renderer.render(scene, camera);
    };

    const updateSize = () => {
      if (isDisposed || isContextLost) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    );
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (prefersReducedMotion || !isInView) renderFrame(0.6, 0);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const onPointerMove = (event: PointerEvent) => {
      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);
      const nx = (event.clientX / width) * 2 - 1;
      const ny = -((event.clientY / height) * 2 - 1);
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

    const animate = () => {
      if (!shouldRun()) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const now = performance.now();
      const elapsed = (now - startMs) * 0.001;
      const delta = Math.min((now - lastMs) * 0.001, 0.05);
      lastMs = now;
      pointerCurrent.lerp(pointerTarget, 0.05);
      renderFrame(elapsed, delta);
    };

    const syncLoop = () => {
      if (shouldRun()) {
        if (!rafId) {
          lastMs = performance.now();
          animate();
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = Boolean(entry?.isIntersecting);
              if (isInView && prefersReducedMotion) renderFrame(0.6, 0);
              syncLoop();
            },
            { threshold: 0 },
          )
        : null;
    intersectionObserver?.observe(container);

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

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        pointerCurrent.set(0, 0);
        syncLoop();
        renderFrame(0.6, 0);
      } else {
        startMs = performance.now();
        syncLoop();
      }
    };

    const onVisibilityChange = () => {
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    motionQuery.addEventListener("change", onMotionChange);

    if (prefersReducedMotion) {
      renderFrame(0.6, 0);
    } else {
      syncLoop();
    }

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        onContextRestored,
      );
      for (const item of disposables) item.dispose();
      scene.clear();
      renderer.renderLists.dispose();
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
      className={`${positionClass ? `${positionClass} ` : ""}overflow-hidden${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-[20%] -z-10 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,rgba(198,252,157,0.34)_48%,rgba(195,219,236,0.20)_74%,transparent_100%)] opacity-85" />
    </div>
  );
}
