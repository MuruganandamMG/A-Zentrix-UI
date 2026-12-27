"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface AIGlassOrb3DProps {
  className?: string;
  pulseTrigger?: number;
}

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  uniform float uTime;
  uniform float uPulse;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float ndv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndv, 0.0001), 2.3);

    float t = uTime * 0.45;
    float swirl = sin(vLocalPos.x * 2.6 + t) * cos(vLocalPos.y * 2.2 - t * 0.7) * 0.5 + 0.5;
    float caustic = sin(vLocalPos.z * 3.1 - t * 0.85) * cos(vLocalPos.x * 2.4 + t * 0.55) * 0.5 + 0.5;
    float diag = clamp(vLocalPos.x * 0.55 - vLocalPos.y * 0.55 + 0.5 + sin(t * 0.6) * 0.12, 0.0, 1.0);

    vec3 pearl     = vec3(0.975, 0.985, 0.992);
    vec3 silver    = vec3(0.845, 0.875, 0.905);
    vec3 limeTint  = vec3(0.865, 0.975, 0.810);
    vec3 mintTint  = vec3(0.835, 0.955, 0.865);
    vec3 skyTint   = vec3(0.830, 0.910, 0.960);
    vec3 slateRim  = vec3(0.690, 0.735, 0.780);

    vec3 coreColor = mix(pearl, silver, (1.0 - ndv) * 0.55);
    vec3 auraMix = mix(limeTint, mix(mintTint, skyTint, diag), 0.5 + 0.5 * sin(t * 0.4));
    coreColor = mix(coreColor, auraMix, 0.36 + uPulse * 0.16);
    coreColor = mix(coreColor, vec3(1.0), swirl * 0.14 + caustic * 0.08 + uPulse * 0.1);

    float lowerShade = 1.0 - smoothstep(-0.88, 0.35, normal.y);
    coreColor = mix(coreColor, slateRim, lowerShade * 0.28);

    // Optical specular highlight + chromatic Fresnel edge
    vec3 keyDir = normalize(vec3(-0.55, 0.72, 0.68));
    vec3 halfVec = normalize(keyDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0);
    coreColor += vec3(0.98, 1.0, 1.0) * spec * (0.28 + uPulse * 0.18);

    coreColor = mix(coreColor, slateRim, fresnel * 0.34);
    coreColor = mix(coreColor, mix(limeTint, vec3(1.0), 0.65), fresnel * uPulse * 0.28);

    float band = sin((vLocalPos.x * 2.1 + vLocalPos.y * 1.7) * 3.1 - t * 0.9);
    float ribbon = smoothstep(0.64, 0.96, band) * (0.58 + uPulse * 0.24);
    float secondaryBand = sin((vLocalPos.x * 2.4 + vLocalPos.y * 1.9) * 3.4 - t * 0.9 + 1.15);
    float fineRibbon = smoothstep(0.82, 0.985, secondaryBand) * (0.22 + uPulse * 0.16);
    coreColor = mix(coreColor, vec3(1.0), clamp(ribbon + fineRibbon, 0.0, 0.88));

    float alpha = clamp(0.58 + fresnel * 0.38 + uPulse * 0.06, 0.0, 0.96);
    gl_FragColor = vec4(coreColor, alpha);
  }
`;

const RIM_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const RIM_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vNormal;
  varying vec3 vViewPos;

  uniform float uPulse;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float ndv = clamp(dot(normal, viewDir), 0.0, 1.0);

    float aaEdge = smoothstep(0.0, 0.11, ndv);
    float edgeBand = (1.0 - smoothstep(0.1, 0.58, ndv)) * aaEdge;
    float fresnelSheen = pow(max(1.0 - ndv, 0.0001), 2.8) * aaEdge;

    vec3 lime = vec3(0.722, 0.973, 0.557);
    vec3 sky  = vec3(0.624, 0.816, 0.922);
    vec3 slate = vec3(0.49, 0.58, 0.68);
    vec3 pearlSpec = vec3(0.96, 0.985, 1.0);

    float side = clamp(normal.x * 0.5 + 0.5, 0.0, 1.0);
    vec3 tint = mix(lime, sky, side);
    vec3 color = mix(tint, slate, 0.5);

    float rimLight = clamp(dot(normal.xy, normalize(vec2(-0.65, 0.76))), 0.0, 1.0);
    color = mix(color, pearlSpec, rimLight * 0.34 + uPulse * 0.22);

    float alpha = clamp(edgeBand * 0.36 + fresnelSheen * 0.14 + uPulse * edgeBand * 0.18, 0.0, 0.72);
    gl_FragColor = vec4(color, alpha);
  }
`;

const SHADOW_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHADOW_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    centered.y *= 1.85;
    float r = length(centered);
    float falloff = smoothstep(1.0, 0.0, r);
    falloff = falloff * falloff;

    vec3 shadowColor = vec3(0.42, 0.50, 0.59);
    gl_FragColor = vec4(shadowColor, falloff * 0.22);
  }
`;

function buildStudioEnvironment(
  renderer: THREE.WebGLRenderer,
): THREE.WebGLRenderTarget {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#d2dce6");

  const panelGeometries: THREE.BufferGeometry[] = [];
  const panelMaterials: THREE.Material[] = [];

  const addSoftbox = (
    color: string,
    intensity: number,
    width: number,
    height: number,
    position: [number, number, number],
    rotation: [number, number, number],
  ) => {
    const geom = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
    envScene.add(mesh);
    panelGeometries.push(geom);
    panelMaterials.push(mat);
  };

  addSoftbox("#ffffff", 3.2, 2.0, 11.5, [-3.6, 3.8, 4.2], [0.25, 0.65, -0.78]);
  addSoftbox("#ffffff", 2.7, 0.62, 11.0, [-2.1, 2.1, 4.8], [0.2, 0.55, -0.78]);
  addSoftbox("#f6faff", 2.35, 1.35, 9.5, [4.2, -2.8, 3.6], [-0.35, -0.65, -0.72]);
  addSoftbox("#e8f7e4", 1.25, 7.2, 5.8, [-6.0, -2.5, 1.5], [0.2, 1.15, 0.35]);
  addSoftbox("#e4f0f9", 1.35, 7.6, 6.2, [6.0, 2.8, 1.2], [-0.25, -1.1, -0.3]);
  addSoftbox("#f0f3f7", 1.15, 5.5, 4.5, [0.5, 5.8, -3.5], [1.1, 0.0, 0.45]);
  addSoftbox("#8e9fb2", 0.85, 7.5, 2.8, [0.0, -4.4, 3.8], [-0.75, 0.0, -0.65]);
  addSoftbox("#9aaab9", 0.78, 6.0, 2.2, [-4.8, 0.5, -2.0], [0.0, 1.1, -0.45]);

  const envRT = pmremGenerator.fromScene(envScene, 0.035);

  for (const geom of panelGeometries) geom.dispose();
  for (const mat of panelMaterials) mat.dispose();
  envScene.clear();
  pmremGenerator.dispose();

  return envRT;
}

export function AIGlassOrb3D({
  className = "",
  pulseTrigger,
}: AIGlassOrb3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerPulseRef = useRef<(() => void) | null>(null);
  const prevPulseTriggerRef = useRef<number | undefined>(pulseTrigger);

  useEffect(() => {
    if (
      pulseTrigger !== undefined &&
      pulseTrigger !== prevPulseTriggerRef.current
    ) {
      prevPulseTriggerRef.current = pulseTrigger;
      triggerPulseRef.current?.();
      return;
    }
    prevPulseTriggerRef.current = pulseTrigger;
  }, [pulseTrigger]);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = buildStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 4.15);

    const hemiLight = new THREE.HemisphereLight("#ffffff", "#b8cddc", 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.85);
    keyLight.position.set(-3, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#b8f88e", 1.05);
    rimLight.position.set(4, -2, 2.5);
    scene.add(rimLight);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    const shadowGeometry = new THREE.PlaneGeometry(2.3, 1.1);
    const shadowMaterial = new THREE.ShaderMaterial({
      vertexShader: SHADOW_VERTEX_SHADER,
      fragmentShader: SHADOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadowMesh.position.set(0, -1.18, -0.4);
    shadowMesh.renderOrder = 0;
    scene.add(shadowMesh);

    const coreUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
    };
    const coreGeometry = new THREE.SphereGeometry(0.79, 72, 72);
    const coreMaterial = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreMesh.renderOrder = 1;
    orbGroup.add(coreMesh);

    const shellGeometry = new THREE.SphereGeometry(1.0, 96, 96);
    const shellMaterial = new THREE.MeshPhysicalMaterial({
      color: "#edf4f8",
      metalness: 0.14,
      roughness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
      sheen: 0.55,
      sheenColor: new THREE.Color("#cbe4f5"),
      sheenRoughness: 0.22,
      transparent: true,
      opacity: 0.94,
      envMapIntensity: 1.45,
    });
    const shellMesh = new THREE.Mesh(shellGeometry, shellMaterial);
    shellMesh.renderOrder = 2;
    orbGroup.add(shellMesh);

    const rimUniforms = {
      uPulse: { value: 0 },
    };
    const rimGeometry = new THREE.SphereGeometry(1.012, 96, 96);
    const rimMaterial = new THREE.ShaderMaterial({
      vertexShader: RIM_VERTEX_SHADER,
      fragmentShader: RIM_FRAGMENT_SHADER,
      uniforms: rimUniforms,
      transparent: true,
      depthWrite: false,
    });
    const rimMesh = new THREE.Mesh(rimGeometry, rimMaterial);
    rimMesh.renderOrder = 3;
    orbGroup.add(rimMesh);

    const haloGeometry = new THREE.TorusGeometry(1.14, 0.0085, 20, 128);
    const haloMaterial = new THREE.MeshStandardMaterial({
      color: "#dbe7f2",
      metalness: 0.25,
      roughness: 0.14,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeometry, haloMaterial);
    haloMesh.rotation.set(1.18, 0.35, -0.58);
    haloMesh.renderOrder = 3;
    orbGroup.add(haloMesh);

    const innerRingGeometry = new THREE.TorusGeometry(0.92, 0.0055, 16, 112);
    const innerRingMaterial = new THREE.MeshStandardMaterial({
      color: "#d6ecfc",
      metalness: 0.22,
      roughness: 0.16,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const innerRingMesh = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
    innerRingMesh.rotation.set(-0.92, 0.48, 0.62);
    innerRingMesh.renderOrder = 2;
    orbGroup.add(innerRingMesh);

    const orbitNodeGeometry = new THREE.SphereGeometry(0.032, 20, 20);
    const orbitNodeMaterial = new THREE.MeshBasicMaterial({
      color: "#c6fc9d",
      transparent: true,
      opacity: 0.92,
    });
    const orbitNodeMesh = new THREE.Mesh(orbitNodeGeometry, orbitNodeMaterial);
    orbitNodeMesh.renderOrder = 4;
    haloMesh.add(orbitNodeMesh);

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    let isInView = typeof IntersectionObserver === "undefined";
    let rafId = 0;
    let startMs = performance.now();
    let prevFrameMs = startMs;
    let pulseTarget = 0;
    let pulseLevel = 0;
    let pulseAngleOffset = 0;

    const shouldRun = () =>
      !isDisposed &&
      !isContextLost &&
      isInView &&
      !prefersReducedMotion &&
      !document.hidden;

    const renderFrame = (elapsed: number, pulse = 0) => {
      if (isDisposed || isContextLost) return;
      coreUniforms.uTime.value = elapsed;
      coreUniforms.uPulse.value = pulse;
      rimUniforms.uPulse.value = pulse;

      const breath = 1.0 + Math.sin(elapsed * 1.15) * 0.022;
      orbGroup.scale.setScalar(breath + pulse * 0.052);
      shadowMesh.scale.setScalar(1.0 + pulse * 0.07);

      shellMaterial.envMapIntensity = 1.45 + pulse * 0.55;
      shellMaterial.sheen = 0.55 + pulse * 0.25;
      rimLight.intensity = 1.05 + pulse * 0.65;
      keyLight.intensity = 1.85 + pulse * 0.35;

      orbGroup.rotation.y =
        elapsed * 0.22 + pointerCurrent.x * 0.55 + pulseAngleOffset;
      orbGroup.rotation.x =
        Math.sin(elapsed * 0.4) * 0.08 - pointerCurrent.y * 0.38;

      haloMesh.scale.setScalar(1.0 + pulse * 0.06);
      haloMesh.rotation.z = -0.58 + elapsed * 0.14 + pulseAngleOffset * 0.6;
      innerRingMesh.rotation.z = 0.62 - elapsed * 0.18 - pulseAngleOffset * 0.45;

      const nodeAngle = elapsed * 0.68 + pulseAngleOffset * 1.4;
      orbitNodeMesh.position.set(
        Math.cos(nodeAngle) * 1.14,
        Math.sin(nodeAngle) * 1.14,
        0,
      );
      orbitNodeMesh.scale.setScalar(1.0 + pulse * 0.55);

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
      if (prefersReducedMotion || !isInView) {
        renderFrame(0.8, 0);
      }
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

    triggerPulseRef.current = () => {
      if (isDisposed || prefersReducedMotion) return;
      pulseTarget = 1.0;
    };

    const animate = () => {
      if (!shouldRun()) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const nowMs = performance.now();
      const dt = Math.min(Math.max((nowMs - prevFrameMs) * 0.001, 0), 0.05);
      prevFrameMs = nowMs;

      const elapsed = (nowMs - startMs) * 0.001;
      pointerCurrent.lerp(pointerTarget, 0.055);

      if (pulseTarget > 0.0005 || pulseLevel > 0.0005) {
        pulseTarget *= Math.exp(-3.2 * dt);
        pulseLevel += (pulseTarget - pulseLevel) * (1.0 - Math.exp(-10.0 * dt));
        if (pulseTarget < 0.0005 && pulseLevel < 0.0005) {
          pulseTarget = 0;
          pulseLevel = 0;
        }
      }
      const pulse = Math.min(pulseLevel * 1.75, 1.0);
      if (pulse > 0) {
        pulseAngleOffset += dt * pulse * 0.45;
      }

      renderFrame(elapsed, pulse);
    };

    const syncLoop = () => {
      if (shouldRun()) {
        if (!rafId) {
          prevFrameMs = performance.now();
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
              if (isInView && prefersReducedMotion) renderFrame(0.8, 0);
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
        pulseTarget = 0;
        pulseLevel = 0;
        syncLoop();
        renderFrame(0.8, 0);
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
      renderFrame(0.8, 0);
    } else {
      syncLoop();
    }

    return () => {
      isDisposed = true;
      triggerPulseRef.current = null;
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
      shadowGeometry.dispose();
      shadowMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      shellGeometry.dispose();
      shellMaterial.dispose();
      rimGeometry.dispose();
      rimMaterial.dispose();
      haloGeometry.dispose();
      haloMaterial.dispose();
      innerRingGeometry.dispose();
      innerRingMaterial.dispose();
      orbitNodeGeometry.dispose();
      orbitNodeMaterial.dispose();
      scene.environment = null;
      scene.clear();
      envRT.dispose();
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
      {/* Subtle CSS pearl-glass fallback orb when WebGL is unavailable or loading */}
      <div className="pointer-events-none absolute inset-[16%] -z-10 rounded-full border border-white/75 bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#E8F7E4_42%,#C3DBEC_78%,rgba(195,219,236,0)_100%)] opacity-85 shadow-[inset_0_8px_24px_rgba(255,255,255,0.9),0_18px_36px_-18px_rgba(17,17,17,0.18)]" />
    </div>
  );
}
