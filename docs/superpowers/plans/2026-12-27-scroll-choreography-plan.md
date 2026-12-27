# A-Zentrix Scroll Choreography & Page Transition Plan

**Date:** 2026-12-27  
**Goal:** Give every page and major section of A-Zentrix a **distinct, purposeful, GPU-composited scroll or transition animation** (no repeated generic fade-and-rise everywhere), honoring `impeccable/reference/animate.md` and `ui-ux-pro-max` accessibility guidelines.

## Motion Thesis

- **Focal moment:** Continuous scroll-linked spatial transitions — every section enters using a *different* physical material (aperture `clip-path`, depth parallax, hairline rule draw, scroll-scrubbed scale contraction, opposite-edge lateral interlock, cinema end-card zoom) tailored to its content.
- **Continuity:** Shared-element `layoutId` indicators + a new Next.js `src/app/template.tsx` route transition so navigating between `/`, `/about`, `/services`, `/technology`, `/portfolio`, `/insights`, and `/contact` feels like gliding across one unified system.
- **Feedback:** Crisp `150–260ms` exponential ease-out (`[0.16, 1, 0.3, 1]` / `[0.22, 1, 0.36, 1]`) on interactive tabs, drawers, cards, and buttons.
- **Budget & Safety:** Transform, opacity, and bounded `clip-path` only; zero layout thrash (`width`/`height`/`top`/`left`); content remains visible if scripts fail; full `useReducedMotion()` support preserving state/opacity feedback while stripping spatial movement; keep existing Three.js DPR caps and `MeshStandardMaterial` optimizations untouched.

## Separate Plans by Track (Parallel Execution)

### Track 1 — Route Transitions & Motion Primitive Kit (`tokens-chrome`)
- Create `src/app/template.tsx` for silky cross-route entrance transitions (subtle opacity + Y settle + gentle blur clear).
- Expand `src/components/motion/Reveal.tsx` (keeping `MotionProvider` and `Reveal` backwards-compatible) with 5 distinct primitives:
  - `ClipCurtain` (scroll-driven `clip-path: inset(...)` aperture wipe)
  - `ScrollScaleFrame` (scroll-linked `scale: 0.94 -> 1` cinema frame settle)
  - `ParallaxBand` (smooth `useScroll` + `useTransform` vertical depth shift)
  - `HairlineRule` (scroll-triggered `scaleX: 0 -> 1` architectural rule draw)
  - `EdgeSlide` (lateral `left`/`right` interlocked entrance)
- Upgrade `PageHero.tsx` with crisp headline line-mask arrival + hairline draw, and `SiteFooter.tsx` with calm scroll-linked lift reveal.

### Track 2 — Hero, Company Intro & Marquee (`hero-intro`)
- `HeroSection.tsx`: scroll-out contraction (`useScroll` + `useTransform` slightly receding hero canvas/copy as you scroll into the page) + crisp staggered above-the-fold entrance.
- `CompanyIntroduction.tsx`: vertical `clip-path` aperture wipe on the editorial image + scroll-scrubbed hairline rule draw across the spec bar.
- `MarqueeBand.tsx`: keep velocity-reactive `skewX` (`useVelocity`) and add subtle scroll-linked horizontal drift.

### Track 3 — Services, Technology & Editorial Spec Sheet (`services-tech`)
- `ServicesCapabilities.tsx`: scroll-linked depth settle (`scale: 0.96 -> 1`) with inner image parallax on each card + smooth `layoutId` filter pill.
- `TechnologyExpertise.tsx`: opposite-edge lateral interlock (`x: -24 -> 0` left, `x: 24 -> 0` right) + crisp active state transitions.
- `EcosystemOrbitalShowcase.tsx`: hairline rule draw (`scaleX: 0 -> 1`) along the spec sheet dividers + crisp staggered row cascade on tab switch (`layoutId` underline preserved).

### Track 4 — Portfolio, Why A-Zentrix, Insights & Closing CTA (`portfolio-cta`)
- `FeaturedPortfolio.tsx` & `PortfolioShowcase.tsx`: scroll-linked aperture `clip-path` reveal on preview media + subtle inner depth shift.
- `WhyAzentrix.tsx`: staggered elevation wave across the asymmetric dark bento grid with scroll-linked gradient drift.
- `FeaturedInsights.tsx`: calm baseline rise + animated top hairline draw (`scaleX: 0 -> 1`) per insight column.
- `BusinessEnquiryCta.tsx`: cinema end-card scroll zoom (`scale: 0.93 -> 1` settling cleanly as it enters the viewport).

### Track 5 — All 6 Subpages (`subpages-data`)
Give each secondary route its own distinct scroll rhythm (zero duplicate fade-ups):
- `/about`: opposite-edge editorial split reveal + hairline draw on delivery pillars.
- `/services`: staggered capability directory rule sweep + scroll-scaled cadence panel.
- `/technology`: scroll-scrubbed hairline draw along the `Architecture principles & delivery matrix` rows.
- `/portfolio`: aperture-settled showcase intro + lateral bridge links.
- `/insights`: rhythmic staggered dark architectural briefing cards with top rule draw.
- `/contact`: calm dock-in scale settle on `ContactEnquirySection.tsx`.

### Verification (`verifier`)
- Run `npx tsc --noEmit` and `npm run lint` across the entire repo.
- Report exact file/line/error to the owning worker if anything fails.
- Confirm zero unused imports, zero ESLint warnings, and clean `prefers-reduced-motion` safety.
