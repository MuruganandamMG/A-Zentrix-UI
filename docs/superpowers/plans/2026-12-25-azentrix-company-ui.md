# A-Zentrix Portfolio Website — Company UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the entire 7-route Next.js app in `D:\Project\UI\Portfolio\azentrix-website` using the exact visual design system, frosted-glass aesthetic, smooth scrolling, WebGL/3D scenes, and reverse-engineered animations from `D:\Project\UI\company-websitte-\frontend`, while preserving A-Zentrix's honest conceptual content and keeping `company-websitte-` untouched.

**Architecture:** Install `lenis`, `three`, and `@types/three` while reusing the installed `motion` (`motion/react` v15) package. Mount a shared `'use client'` `SiteShell` inside `src/app/layout.tsx` (exposing enquiry modal and intro replay controls via React Context, managing `Lenis`, session-gated `IntroSplash`, floating glass `SiteHeader`, `EnquiryModal`, and parallax `SiteFooter`), keeping all 7 route files as Server Components exporting `metadata`. Port Company UI's primitives (`Primitives.tsx`, `RevealText.tsx`, `TiltCard.tsx`, `MarqueeBand.tsx`) and 4 WebGL scenes (`GradientWaveShader`, `AIGlassOrb3D`, `OrbitalHub3D`, `IntroKineticScene`) with `try/catch` WebGL fallbacks, full `<Activity>` cleanup compatibility for Next.js 16 `cacheComponents: true`, and `prefers-reduced-motion` support.

**Tech Stack:** Next.js 16.5.3 (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19.3.1, TypeScript 5, Tailwind CSS v4, `motion` (`^15.0.3`), `lucide-react` (`^1.96.0`), `lenis` (`^1.3.32`), `three` (`^0.188.0`), `@types/three` (`^0.188.0`).

**Spec:** `D:\Project\UI\Portfolio\azentrix-website\docs\superpowers\specs\2026-12-25-azentrix-company-ui-design.md`

## Global Constraints

- All edits occur strictly inside `D:\Project\UI\Portfolio\azentrix-website`. Never edit or merge into `D:\Project\UI\company-websitte-`.
- Use only A-Zentrix's existing images under `public/brand/azentrix-logo.png` and `public/images/...`. Do not copy stock photos from `company-websitte-`.
- Zero fabricated clients, testimonials, pricing plans, live telemetry, or unverified metrics. Label all demonstrations `Conceptual Demonstration` or `Conceptual Preview`.
- DPDP / Privacy Technology is high-level technical support, not legal advice or certification.
- Reuse `motion/react` (`motion` `^15.0.3`). Do not install `framer-motion`.
- Respect Next.js 16 `cacheComponents: true` `<Activity>` behavior: every `useEffect` creating a WebGL renderer, rAF loop, observer, or DOM listener must clean up completely and remove `renderer.domElement`; transient menus/modals reset cleanly on route change.
- Wrap all Three.js `new THREE.WebGLRenderer(...)` calls in `try/catch` and handle `webglcontextlost` with clean pastel CSS fallback.
- Honor `prefers-reduced-motion: reduce` across CSS, `MotionConfig`, Lenis, WebGL scenes, marquees, `TiltCard`, and `RevealText`.
- Commit `docs/superpowers/plans/2026-12-25-azentrix-company-ui.md` and task commits inside `D:\Project\UI\Portfolio\azentrix-website`.

## File Structure Map

| File | Responsibility |
|------|----------------|
| `src/app/globals.css` | Exact Company UI CSS tokens, glass utilities, shimmer keyframes, marquee animations, Lenis helpers, focus ring, reduced-motion overrides |
| `src/app/layout.tsx` | Loads `Plus_Jakarta_Sans`, `Inter`, `IBM_Plex_Mono` via `next/font/google`, renders `SiteShell` around `{children}` |
| `src/components/motion/Reveal.tsx` | `MotionProvider` (`MotionConfig reducedMotion="user"`) and `Reveal` (`viewport={{ once: true, amount: "some" }}`) |
| `src/components/ui/RevealText.tsx` | Scroll-driven word color sweep (`RevealText`), `FadeInUp` |
| `src/components/ui/TiltCard.tsx` | Spring-smoothed 3D perspective tilt + specular glare mask |
| `src/components/ui/Primitives.tsx` | `AzentrixLogo`, `SplitPillButton`, `MicroBadge`, `GradientHighlight`, `IconOrbTrio`, `ContourPattern`, `FloatingInfoCard` |
| `src/components/three/GradientWaveShader.tsx` | Lime-mint-sky FBM WebGL shader (`hero` / `pro`) with pointer parallax & WebGL fallback |
| `src/components/three/AIGlassOrb3D.tsx` | Refractive pearl-glass orb with `pulseTrigger` impulse & WebGL fallback |
| `src/components/three/OrbitalHub3D.tsx` | Concentric glowing orbital hub + signal beads & WebGL fallback |
| `src/components/three/IntroKineticScene.tsx` | Kinetic `A Zentrix` prism WebGL scene for `IntroSplash` |
| `src/components/three/ClientScenes.tsx` | `next/dynamic(..., { ssr: false })` client wrappers for all 4 WebGL scenes |
| `src/data/homepage.ts` | Verified A-Zentrix data plus `HERO_MARQUEE_CARDS`, `ECOSYSTEM_NODES`, `PORTFOLIO_CATEGORIES`, `PORTFOLIO_SHOWCASE_ITEMS` |
| `src/components/sections/IntroSplash.tsx` | Fullscreen session-gated intro overlay with `ContourPattern` parallax & `Skip Intro` pill |
| `src/components/sections/EnquiryModal.tsx` | Frosted-glass enquiry modal with focus restoration, Escape close, 7 capabilities, honest preview-draft confirmation |
| `src/components/layout/SiteShell.tsx` | Global client shell (`SiteShellContext`, `Lenis`, `IntroSplash`, `SiteHeader`, `SiteFooter`, `EnquiryModal`) |
| `src/components/layout/SiteHeader.tsx` | Floating glass pill navbar, scroll progress bar, `layoutId` active route pill, animated mobile drawer |
| `src/components/layout/SiteFooter.tsx` | Rounded CTA card with `GradientWaveShader` (`pro`), 3-column parallax photo mosaic, copy-URL feedback, `Replay Intro` |
| `src/components/layout/PageHero.tsx` | Shared rounded `GradientWaveShader` (`hero`) subpage header with `ContourPattern` & `GradientHighlight` |
| `src/components/visuals/ProductMockups.tsx` | Restyled glass `AiModelWorkbenchMockup` (with clickable stages + `onSelectStage`), `CybersecurityPostureMockup`, `ConsentGovernanceMockup` |
| `src/components/visuals/EcosystemOrbitalShowcase.tsx` | Interactive `OrbitalHub3D` + 7 selectable A-Zentrix capability nodes |
| `src/components/sections/ConceptualDashboard.tsx` | Restyled glass enterprise workbench with `layoutId` tab pill & `AnimatePresence` |
| `src/components/sections/MarqueeBand.tsx` | Scroll-velocity skewed horizontal ticker |
| `src/components/sections/HeroSection.tsx` | Rounded `GradientWaveShader` hero + dual-column vertical marquee of A-Zentrix images in `TiltCard` |
| `src/components/sections/CompanyIntroduction.tsx` | `RevealText` editorial statement + `TiltCard` image + 3 `BRAND_THEMES` |
| `src/components/sections/ServicesCapabilities.tsx` | Split-card scroll-unfold choreography across 7 services + `AIGlassOrb3D` pulse integration |
| `src/components/sections/FeaturedPortfolio.tsx` | 3 rounded conceptual showcase cards (`ai-analytics`, interactive lead DPDP card, `OrbitalHub3D` + `cloud-infrastructure`) |
| `src/components/sections/TechnologyExpertise.tsx` | 3 rounded `TiltCard` domain cards |
| `src/components/sections/WhyAzentrix.tsx` | Rounded `#0C0D0E` dark glass showcase card with radial lime glow & 4 principle tiles |
| `src/components/sections/FeaturedInsights.tsx` | 3 rounded `TiltCard` insight cards with `.vc-shimmer` & `AnimatePresence` accordions |
| `src/components/sections/BusinessEnquiryCta.tsx` | Rounded split card with `GradientWaveShader` (`pro`) + honest preview-draft form |
| `src/components/sections/PortfolioShowcase.tsx` | Flagship `/portfolio` interactive filter (`layoutId` pills), conceptual cards, `ConceptualDashboard` |
| `src/app/**/page.tsx` | All 7 Server Component routes updated to match the rounded Company UI shell |

---

### Task 1: Design Tokens, Typography & Motion/UI Primitives

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/motion/Reveal.tsx`
- Create: `src/components/ui/RevealText.tsx`
- Create: `src/components/ui/TiltCard.tsx`
- Create: `src/components/ui/Primitives.tsx`

**Interfaces:**
- Produces in `src/components/motion/Reveal.tsx`: `MotionProvider({ children })`, `Reveal({ children, className?, delay? })`.
- Produces in `src/components/ui/RevealText.tsx`: `RevealText({ text, className?, as? })`, `FadeInUp({ children, delay?, duration?, distance?, className? })`.
- Produces in `src/components/ui/TiltCard.tsx`: `TiltCard({ children, className?, maxTilt?, perspective?, glare? })`.
- Produces in `src/components/ui/Primitives.tsx`: `AzentrixLogo({ className?, size? })`, `SplitPillButton({ label, variant?, accentArrow?, href?, onClick?, className?, size? })`, `MicroBadge({ children, icon?, variant?, className? })`, `GradientHighlight({ children, variant?, className?, animateSweep? })`, `IconOrbTrio({ orientation?, size?, className? })`, `ContourPattern({ className?, strokeColor?, opacity? })`, `FloatingInfoCard({ icon, title, subtitle, className? })`.

- [ ] **Step 1: Replace `src/app/globals.css`** with Company UI's complete `:root` tokens (`--vc-backdrop: #E2E3E6`, `--vc-white: #FFFFFF`, `--vc-surface: #F3F5F5`, `--vc-surface-alt: #F5F5F5`, `--vc-ink: #111111`, `--vc-ink-soft: #252525`, `--vc-muted: #7A7E82`, `--vc-subtle: #B6B6B6`, `--vc-border: #E4E4E4`, `--vc-lime: #C6FC9D`, `--vc-mint: #C5EFBD`, `--vc-sky: #C3DBEC`, glass tokens, easing tokens), Tailwind v4 `@theme inline` font/color bindings (`--font-sans: var(--font-plus-jakarta-sans), var(--font-inter), ui-sans-serif, system-ui, sans-serif`, `--font-mono: var(--font-ibm-plex-mono), ui-monospace, SFMono-Regular, monospace`), `.vc-gradient`, `.vc-gradient-h`, `.vc-gradient-highlight`, `.vc-shadow-soft`, `.vc-shadow-card`, `.vc-glass`, `.vc-glass-dark` (plus `@supports not (backdrop-filter)` fallback), `.vc-shimmer`, `.vc-shimmer-auto`, `.vc-tabular`, marquee keyframes (`.vc-marquee-up`, `.vc-marquee-down`, `.vc-marquee-left`, `.vc-marquee-pause`), Lenis classes, `:focus-visible` ink+lime ring, lime `::selection`, and `prefers-reduced-motion: reduce` overrides.
- [ ] **Step 2: Update `src/components/motion/Reveal.tsx`** to use `useReducedMotion()` and `viewport={{ once: true, amount: "some" }}` so tall sections on mobile always reveal reliably.
- [ ] **Step 3: Create `src/components/ui/RevealText.tsx`** porting `RevealText` and `FadeInUp` using `motion/react` (no `framer-motion` imports). Keep `RevealText` rendering immediate `#111111` words when `prefers-reduced-motion` is enabled.
- [ ] **Step 4: Create `src/components/ui/TiltCard.tsx`** porting spring-smoothed `rotateX`/`rotateY`/`scale` + specular radial glare mask using `motion/react`. Guard `window.matchMedia` inside `useEffect` (initialize `isTiltEnabled` to `false` on SSR to prevent hydration mismatches!).
- [ ] **Step 5: Create `src/components/ui/Primitives.tsx`** porting `AzentrixLogo` (`A Zentrix` glow wordmark), `SplitPillButton` (using `next/link` for internal `/...` hrefs, `<a>` for `#...` or external hrefs, `<button>` otherwise; magnetic pointer pull + dual-arrow slide), `MicroBadge`, `GradientHighlight` (`clipPath` sweep + speech-bubble option), `IconOrbTrio` (using `Layers`, `Cpu`, `ShieldCheck` for *Digital Architecture*, *Applied Intelligence*, *Privacy by Design*), `ContourPattern`, and `FloatingInfoCard` (text-only conceptual metadata card — no fake animated counters).
- [ ] **Step 6: Verify TypeScript check**: Run `npx tsc --noEmit` in `D:\Project\UI\Portfolio\azentrix-website` and confirm zero errors in Task 1 files.
- [ ] **Step 7: Commit**: `git add src/app/globals.css src/components/motion/Reveal.tsx src/components/ui/ && git commit -m "feat: port Company UI tokens, motion, and UI primitives"`

---

### Task 2: Three.js / WebGL Scenes & Dynamic Client Wrappers

**Files:**
- Create: `src/components/three/GradientWaveShader.tsx`
- Create: `src/components/three/AIGlassOrb3D.tsx`
- Create: `src/components/three/OrbitalHub3D.tsx`
- Create: `src/components/three/IntroKineticScene.tsx`
- Create: `src/components/three/ClientScenes.tsx`

**Interfaces:**
- Produces:
  - `GradientWaveShader({ className?: string; variant?: 'hero' | 'pro' })`
  - `AIGlassOrb3D({ className?: string; pulseTrigger?: number })`
  - `OrbitalHub3D({ className?: string })`
  - `IntroKineticScene({ className?: string; onReadyToExit?: () => void })`
  - `DynamicGradientWaveShader`, `DynamicAIGlassOrb3D`, `DynamicOrbitalHub3D`, `DynamicIntroKineticScene` exported from `ClientScenes.tsx` via `next/dynamic(..., { ssr: false })` with matching CSS pastel gradient loading placeholders (never blocking layout).

- [ ] **Step 1: Port `GradientWaveShader.tsx`** from `company-websitte-/frontend/src/components/three/GradientWaveShader.tsx` adding `'use client'`, wrapping `new THREE.WebGLRenderer(...)` in `try/catch` (returning silently to the CSS pastel background on failure), adding `webglcontextlost`/`webglcontextrestored` handlers, and ensuring full cleanup on unmount / Next.js `<Activity>` hide.
- [ ] **Step 2: Port `AIGlassOrb3D.tsx`** adding `'use client'`, `try/catch` WebGL init fallback, and clean resource disposal (`PMREMGenerator`, `envRT`, geometries, materials, renderer, DOM element). Confirm `pulseTrigger` increments trigger smooth glow/scale impulse when changed (ignoring initial mount `0`).
- [ ] **Step 3: Port `OrbitalHub3D.tsx`** adding `'use client'`, `try/catch` WebGL init fallback, `webglcontextlost` recovery, `IntersectionObserver` pause when off-screen, and full disposal.
- [ ] **Step 4: Port `IntroKineticScene.tsx`** adding `'use client'`, `try/catch` WebGL init fallback (if WebGL fails, call `onReadyToExit` cleanly after 900ms so splash never traps users!), using `"Plus Jakarta Sans"` canvas font family matching `layout.tsx`, and checking `isDisposed` in all async callbacks (`document.fonts.ready`, `rAF`).
- [ ] **Step 5: Create `src/components/three/ClientScenes.tsx`** (`'use client'`) exporting `DynamicGradientWaveShader`, `DynamicAIGlassOrb3D`, `DynamicOrbitalHub3D`, and `DynamicIntroKineticScene` via `next/dynamic(..., { ssr: false })`.
- [ ] **Step 6: Verify TypeScript check**: Run `npx tsc --noEmit` and confirm zero errors in `src/components/three/`.
- [ ] **Step 7: Commit**: `git add src/components/three/ && git commit -m "feat: port Three.js WebGL scenes with graceful fallbacks"`

---

### Task 3: Data Extensions, Global Client Shell, Header, Footer, Splash & Enquiry Modal

**Files:**
- Modify: `src/data/homepage.ts`
- Create: `src/components/sections/IntroSplash.tsx`
- Create: `src/components/sections/EnquiryModal.tsx`
- Create: `src/components/layout/SiteShell.tsx`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/components/layout/SiteFooter.tsx`
- Modify: `src/components/layout/PageHero.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces in `src/data/homepage.ts`: all existing exports preserved (`NAV_ITEMS`, `BRAND_THEMES`, `SERVICES`, `PORTFOLIO_PREVIEWS`, `EXPERTISE_DOMAINS`, `WHY_ITEMS`, `INSIGHTS`), plus:
  - `HERO_MARQUEE_CARDS: readonly HeroMarqueeCard[]` (6 items using A-Zentrix's existing images)
  - `ECOSYSTEM_NODES: readonly EcosystemNode[]` (7 items mirroring `SERVICES`)
  - `PORTFOLIO_CATEGORIES: readonly PortfolioCategory[]` (`all`, `ai-analytics`, `privacy-dpdp`, `software-cloud`, `security`)
  - `PORTFOLIO_SHOWCASE_ITEMS: readonly PortfolioShowcaseItem[]` (6 conceptual items covering every filter category cleanly)
- Produces in `src/components/layout/SiteShell.tsx`: `SiteShell({ children })`, `useSiteShell(): { openEnquiry: (context?: string) => void; replayIntro: () => void; isIntroOpen: boolean }`.

- [ ] **Step 1: Extend `src/data/homepage.ts`** with `HERO_MARQUEE_CARDS`, `ECOSYSTEM_NODES`, `PORTFOLIO_CATEGORIES`, and `PORTFOLIO_SHOWCASE_ITEMS` using only A-Zentrix's existing assets and honest conceptual copy (no invented clients/stats/pricing).
- [ ] **Step 2: Create `src/components/sections/IntroSplash.tsx`** (`'use client'`) porting Company UI's rounded card splash, `ContourPattern` pointer parallax, `DynamicIntroKineticScene`, accessible centered enter button, `Escape` handler, scroll lock, and fading `Skip Intro →` glass pill.
- [ ] **Step 3: Create `src/components/sections/EnquiryModal.tsx`** (`'use client'`) with Company UI frosted-glass dialog styling (`vc-glass`), `AnimatePresence` spring enter/exit, `Escape` & backdrop dismissal, focus capture & restoration to previous active element, preselected capability dropdown from `context`, and honest draft-preview confirmation state noting live email delivery is not wired.
- [ ] **Step 4: Create `src/components/layout/SiteShell.tsx`** (`'use client'`) providing `SiteShellContext`, `MotionConfig reducedMotion="user"`, `Lenis` smooth scroll (skipped under `prefers-reduced-motion`, stopped while `introOpen` or `enquiryContext !== null`, reset to top on `pathname` change), session-gated `IntroSplash` (initial `false` for SSR safety; opens once per session on `/` via `sessionStorage` in `try/catch` when reduced motion is off; `replayIntro()` opens from any route), `SiteHeader`, `<main>` shell, `SiteFooter`, `IntroSplash`, and `EnquiryModal`.
- [ ] **Step 5: Rewrite `src/components/layout/SiteHeader.tsx`** (`'use client'`) as Company UI's floating frosted-glass pill navbar: top hairline `.vc-gradient-h` scroll progress bar (`useScroll` + `useSpring`), left `AzentrixLogo`, center pill nav (`Home`, `About`, `Services`, `Portfolio`, `Technology`, `Insights`) with `motion` `layoutId="az-nav-active"` spring pill matched to `usePathname()`, right magnetic `SplitPillButton` (`Contact Us` → `openEnquiry('Contact Us')`), and animated mobile drawer (`Escape`, click-outside, route-change auto-close).
- [ ] **Step 6: Rewrite `src/components/layout/SiteFooter.tsx`** (`'use client'`) featuring Company UI's rounded `[32px]` final CTA card with `DynamicGradientWaveShader` (`variant="pro"`), `ContourPattern`, `SplitPillButton` (`Start a Conversation` → `openEnquiry()`), 3-column scroll-parallax photo mosaic using A-Zentrix's 6 existing images, lower structured footer with `AzentrixLogo` + `/brand/azentrix-logo.png`, route links, capability links, honest DPDP scope note, copy-URL feedback pill (`https://azentrix.app` copied + scroll to top), and `Replay Intro` button.
- [ ] **Step 7: Rewrite `src/components/layout/PageHero.tsx`** (`'use client'`) as a rounded `[28px]` `DynamicGradientWaveShader` (`variant="hero"`) card with pastel CSS fallback, `ContourPattern`, `MicroBadge` eyebrow, display `<h1>` (with optional `highlightWord` rendered via `GradientHighlight`), and `FadeInUp` description.
- [ ] **Step 8: Update `src/app/layout.tsx`** to load `Plus_Jakarta_Sans` (`300/400/500/600/700`), `Inter` (`300/400/500/600`), and `IBM_Plex_Mono` (`400/500`) via `next/font/google`, attach font CSS variables to `<html>`, set `#E2E3E6` backdrop body styling, and wrap `{children}` in `<SiteShell>`.
- [ ] **Step 9: Verify TypeScript check**: Run `npx tsc --noEmit` in `Portfolio/azentrix-website`.
- [ ] **Step 10: Commit**: `git add src/data/homepage.ts src/app/layout.tsx src/components/layout/ src/components/sections/IntroSplash.tsx src/components/sections/EnquiryModal.tsx && git commit -m "feat: add Company UI global shell, Lenis, intro splash, glass nav, modal, and mosaic footer"`

---

### Task 4: Visual Mockups, Marquee Band, Hero & Company Introduction

**Files:**
- Modify: `src/components/visuals/ProductMockups.tsx`
- Create: `src/components/visuals/EcosystemOrbitalShowcase.tsx`
- Modify: `src/components/sections/ConceptualDashboard.tsx`
- Create: `src/components/sections/MarqueeBand.tsx`
- Modify: `src/components/sections/HeroSection.tsx`
- Modify: `src/components/sections/CompanyIntroduction.tsx`

**Interfaces:**
- Produces in `ProductMockups.tsx`:
  - `AiModelWorkbenchMockup({ compact?: boolean; onSelectStage?: (index: number) => void; activeStage?: number })`
  - `CybersecurityPostureMockup()`
  - `ConsentGovernanceMockup()`
- Produces in `EcosystemOrbitalShowcase.tsx`:
  - `EcosystemOrbitalShowcase({ compact?: boolean; className?: string })`

- [ ] **Step 1: Restyle `src/components/visuals/ProductMockups.tsx`** in rounded `[22px]` frosted-white Company UI chrome (`border-[#E4E4E4]`, `.vc-shadow-soft`, ink + lime `#C6FC9D`/`#C5EFBD` accents, `Conceptual Preview` pills). Make pipeline stages inside `AiModelWorkbenchMockup` interactive buttons firing `onSelectStage?.(idx)` with crisp active state highlight. Restyle `ConsentGovernanceMockup` switches with ink/lime-gradient toggles and spring thumb motion. Keep all honest conceptual notes intact.
- [ ] **Step 2: Create `src/components/visuals/EcosystemOrbitalShowcase.tsx`** (`'use client'`) layering `DynamicOrbitalHub3D` behind a central `AzentrixLogo` orb and 7 interactive capability pills (`ECOSYSTEM_NODES`). Desktop positions nodes cleanly in an orbital ellipse; mobile shows a crisp 2-column/flex pill grid below the orb. Clicking/focusing a node updates an accessible glass detail panel (`AnimatePresence`) showing that domain's verified summary and highlights.
- [ ] **Step 3: Restyle `src/components/sections/ConceptualDashboard.tsx`** into Company UI's rounded `[26px]` frosted-white workbench shell with `layoutId="az-workbench-tab"` spring tab indicator (`System Topology`, `Governance`, `Release Gates`) and `AnimatePresence` transitions. Retain the explicit `NO LIVE TELEMETRY · CONCEPTUAL INTERFACE` footer bar.
- [ ] **Step 4: Create `src/components/sections/MarqueeBand.tsx`** (`'use client'`) porting the scroll-velocity skewed (`useVelocity` + `useSpring`) horizontal infinite ticker with edge fade masks and pause-on-hover: `DIGITAL ARCHITECTURE → INTELLIGENCE, ENGINEERED → PRIVACY BY DESIGN`.
- [ ] **Step 5: Rewrite `src/components/sections/HeroSection.tsx`** (`'use client'`) as a rounded `[28px]`–`[32px]` `DynamicGradientWaveShader` (`variant="hero"`) card with pastel gradient fallback, `ContourPattern`, `MicroBadge` tags (`AI & ML`, `Digital Ecosystems`, `Privacy Technology`), display `<h1>` (*"We don't just build platforms; we design digital ecosystems."* with `GradientHighlight` on `digital ecosystems`), `SplitPillButton` CTAs (`Explore Capabilities` → `#capabilities` / `/services`, `Discuss Project` → `openEnquiry('Hero CTA')`), `IconOrbTrio`, and the **dual-column vertical infinite marquee** (`.vc-marquee-up` / `.vc-marquee-down`, `.vc-marquee-pause`) rendering A-Zentrix's 6 existing photographs inside `TiltCard` frames with glass `Conceptual Demonstration` pills (zero fake video call or chat controls). Respect `isIntroOpen` for entrance choreography.
- [ ] **Step 6: Rewrite `src/components/sections/CompanyIntroduction.tsx`** (`'use client'`) inside a rounded `[28px]` white surface card featuring `RevealText` (*"Complexity distilled into clarity."*), subtle `ContourPattern`, `TiltCard` studio photograph (`digital-architecture.jpg`) with `.vc-shimmer` hover sheen, and the 3 `BRAND_THEMES` rows with hairline dividers and link to `/about`.
- [ ] **Step 7: Verify TypeScript check**: Run `npx tsc --noEmit` in `Portfolio/azentrix-website`.
- [ ] **Step 8: Commit**: `git add src/components/visuals/ src/components/sections/ConceptualDashboard.tsx src/components/sections/MarqueeBand.tsx src/components/sections/HeroSection.tsx src/components/sections/CompanyIntroduction.tsx && git commit -m "feat: restyle mockups, orbital showcase, hero marquee, and intro"`

---

### Task 5: Services, Portfolio, Technology, Principles, Insights, Enquiry & Flagship Portfolio Showcase

**Files:**
- Modify: `src/components/sections/ServicesCapabilities.tsx`
- Modify: `src/components/sections/FeaturedPortfolio.tsx`
- Modify: `src/components/sections/TechnologyExpertise.tsx`
- Modify: `src/components/sections/WhyAzentrix.tsx`
- Modify: `src/components/sections/FeaturedInsights.tsx`
- Modify: `src/components/sections/BusinessEnquiryCta.tsx`
- Create: `src/components/sections/PortfolioShowcase.tsx`

- [ ] **Step 1: Rewrite `src/components/sections/ServicesCapabilities.tsx`** (`'use client'`) adapting Company UI's split-card scroll-unfold choreography (`useScroll` + `useTransform` on `md+`, respecting `useReducedMotion`) across all 7 `SERVICES` inside a rounded `[28px]` section shell:
  - Row 01 (`AI & Machine Learning`): interactive `AiModelWorkbenchMockup` paired with `DynamicAIGlassOrb3D` pulsing whenever a stage is clicked (`pulseTrigger` incremented!).
  - Row 06 (`Cybersecurity Services`): restyled glass `CybersecurityPostureMockup` inside `TiltCard`.
  - Rows 02–05 & 07: A-Zentrix's existing service photography inside `TiltCard` frames with `.vc-shimmer` hover sheen.
  - Keep DPDP expanded-direction badge & disclaimer explicit.
- [ ] **Step 2: Rewrite `src/components/sections/FeaturedPortfolio.tsx`** (`'use client'`) inside a rounded `[28px]` white/offwhite card showcasing the 3 `PORTFOLIO_PREVIEWS`:
  - *Intelligence Visualized Workspace* (`TiltCard` + `ai-analytics.jpg` + `.vc-shimmer`).
  - Lead full-width *Consent & Transparency Interface* (interactive `ConsentGovernanceMockup` in ink + lime-mint glass).
  - *Digital Ecosystem Architecture* (compact `DynamicOrbitalHub3D` layered softly over `cloud-infrastructure.jpg` preview in `TiltCard`).
  - Clear `Conceptual Demonstration` badge & disclaimer retained.
- [ ] **Step 3: Rewrite `src/components/sections/TechnologyExpertise.tsx`** (`'use client'`) with 3 rounded `TiltCard` domain cards featuring `.vc-shimmer` image frames, crisp `MicroBadge` index numbers, and pill-formatted focus lists.
- [ ] **Step 4: Rewrite `src/components/sections/WhyAzentrix.tsx`** (`'use client'`) as a rounded `[28px]` dark showcase card (`#0C0D0E` with soft lime-mint radial aura & `.vc-glass-dark` inner tiles) displaying `WHY_ITEMS` with staggered `FadeInUp` motion.
- [ ] **Step 5: Rewrite `src/components/sections/FeaturedInsights.tsx`** (`'use client'`) with 3 rounded `TiltCard` editorial cards, `.vc-shimmer` hover sheen, and smooth `AnimatePresence` key-takeaway accordions.
- [ ] **Step 6: Rewrite `src/components/sections/BusinessEnquiryCta.tsx`** (`'use client'`) as a rounded `[28px]` split card pairing a `DynamicGradientWaveShader` (`variant="pro"`) visual panel + `digital-architecture.jpg` crop with the clean frosted-input enquiry form and honest preview-draft confirmation state (with Company UI dark pill submit button).
- [ ] **Step 7: Create `src/components/sections/PortfolioShowcase.tsx`** (`'use client'`) for `/portfolio`:
  - Category filter pills (`PORTFOLIO_CATEGORIES`) with `motion` `layoutId="az-portfolio-filter"` spring active pill.
  - `AnimatePresence` layout grid displaying matching `PORTFOLIO_SHOWCASE_ITEMS`: renders live `AiModelWorkbenchMockup` + `DynamicAIGlassOrb3D`, `ConsentGovernanceMockup`, `CybersecurityPostureMockup`, `EcosystemOrbitalShowcase`, and A-Zentrix image `TiltCard` items.
  - Full interactive `ConceptualDashboard` workbench panel.
  - Honest *Verified Case Studies* rounded card with `SplitPillButton` opening `EnquiryModal` and link to `/contact`.
- [ ] **Step 8: Verify TypeScript check**: Run `npx tsc --noEmit` in `Portfolio/azentrix-website`.
- [ ] **Step 9: Commit**: `git add src/components/sections/ && git commit -m "feat: upgrade all content sections and add interactive PortfolioShowcase"`

---

### Task 6: Upgrade All 7 Route Pages, Build/Lint & Browser Verification

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/portfolio/page.tsx`
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/services/page.tsx`
- Modify: `src/app/technology/page.tsx`
- Modify: `src/app/insights/page.tsx`
- Modify: `src/app/contact/page.tsx`

- [ ] **Step 1: Update all 7 route files** so each remains a Server Component exporting `metadata`, removes redundant nested `<MotionProvider>` / `<SiteHeader>` / `<SiteFooter>` (now managed by global `SiteShell` in `src/app/layout.tsx`), and renders rounded vertical section spacing (`space-y-4 sm:space-y-5 lg:space-y-6`) consistent with Company UI:
  - `/`: `HeroSection`, `CompanyIntroduction`, `ServicesCapabilities`, `MarqueeBand`, `FeaturedPortfolio`, `TechnologyExpertise`, `WhyAzentrix`, `FeaturedInsights`, `BusinessEnquiryCta`.
  - `/portfolio`: `PageHero` (with `highlightWord="conceptual"`), `PortfolioShowcase`.
  - `/about`: `PageHero` (with `highlightWord="Engineered."`), rounded studio image + brand focus card, 3 `TiltCard` brand-theme cards, honest *Company History & Leadership* callout with `SplitPillButton`.
  - `/services`: `PageHero` (with `highlightWord="privacy"`), `ServicesCapabilities`, rounded DPDP scope-note banner with `SplitPillButton`.
  - `/technology`: `PageHero` (with `highlightWord="domains."`), `EcosystemOrbitalShowcase`, `TechnologyExpertise`.
  - `/insights`: `PageHero` (with `highlightWord="perspectives"`), `FeaturedInsights`.
  - `/contact`: `PageHero` (with `highlightWord="conversation."`), `BusinessEnquiryCta`.
- [ ] **Step 2: Run lint & production build** in `D:\Project\UI\Portfolio\azentrix-website`:
  - `npm run lint`
  - `npm run build`
  - Fix any ESLint, TypeScript, Next.js 16 `cacheComponents`, or unused-import issues immediately until both exit `0`.
- [ ] **Step 3: Visually verify all routes in browser subagent**:
  - Start production server (`npx next start -p 3099`) as a daemon command inside `D:\Project\UI\Portfolio\azentrix-website`.
  - Inspect `/` (IntroSplash appearance + skip, Hero shader + dual marquee, RevealText, Services split-card + `AIGlassOrb3D` stage click pulse, Marquee, FeaturedPortfolio + DPDP toggle switch, WhyAzentrix dark card, Insights accordion, Enquiry form draft flow, Footer mosaic + Replay Intro).
  - Inspect `/portfolio` (category filter `layoutId` pills, `ConceptualDashboard` tabs, all conceptual mockups & 3D elements).
  - Inspect `/about`, `/services`, `/technology` (`OrbitalHub3D` node click), `/insights`, `/contact`.
  - Test mobile viewport (~390x844) + drawer open/close + zero console/hydration errors.
  - Stop the daemon server cleanly once verified.
- [ ] **Step 4: Confirm strict repository isolation & clean commit**:
  - Check `git -C D:\Project\UI\company-websitte- status` (expect clean / unchanged).
  - Commit Task 6 changes in `D:\Project\UI\Portfolio\azentrix-website` and confirm `git status` is clean.
