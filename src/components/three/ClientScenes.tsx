"use client";

import dynamic from "next/dynamic";
import type { AIGlassOrb3DProps } from "./AIGlassOrb3D";
import type { GradientWaveShaderProps } from "./GradientWaveShader";
import type { IntroKineticSceneProps } from "./IntroKineticScene";
import type { OrbitalHub3DProps } from "./OrbitalHub3D";

export const DynamicGradientWaveShader = dynamic<GradientWaveShaderProps>(
  () => import("./GradientWaveShader").then((mod) => mod.GradientWaveShader),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 22%, rgba(255,255,255,0.48) 0%, transparent 46%), radial-gradient(circle at 82% 76%, rgba(195,219,236,0.55) 0%, transparent 52%), linear-gradient(125deg, #C6FC9D 0%, #C5EFBD 48%, #C3DBEC 100%)",
        }}
      />
    ),
  },
);

export const DynamicAIGlassOrb3D = dynamic<AIGlassOrb3DProps>(
  () => import("./AIGlassOrb3D").then((mod) => mod.AIGlassOrb3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="relative h-full w-full overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#E8F7E4_42%,#C3DBEC_78%,rgba(195,219,236,0)_100%)] opacity-80" />
      </div>
    ),
  },
);

export const DynamicOrbitalHub3D = dynamic<OrbitalHub3DProps>(
  () => import("./OrbitalHub3D").then((mod) => mod.OrbitalHub3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-full w-full overflow-hidden"
      >
        <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,rgba(198,252,157,0.34)_48%,rgba(195,219,236,0.18)_74%,transparent_100%)]" />
      </div>
    ),
  },
);

export const DynamicIntroKineticScene = dynamic<IntroKineticSceneProps>(
  () => import("./IntroKineticScene").then((mod) => mod.IntroKineticScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(125deg, #C5FB9A 0%, #C5EEBE 46%, #C3E5D5 76%, #C2DAEC 100%)",
        }}
      />
    ),
  },
);
