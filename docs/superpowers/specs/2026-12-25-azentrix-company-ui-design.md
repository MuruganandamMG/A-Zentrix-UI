# A-Zentrix Portfolio Website — Company UI Redesign Spec

**Date:** 2026-12-25
**Target Repository:** `D:\Project\UI\Portfolio\azentrix-website` (Next.js 16.5.3, React 19.3.1, Tailwind CSS v4, `motion` v15, `lucide-react`)
**Reference Source (Read-Only):** `D:\Project\UI\company-websitte-\frontend`
**Hard Constraint:** Do **not** modify, merge into, or copy stock photography from `D:\Project\UI\company-websitte-\`. All edits occur strictly inside `D:\Project\UI\Portfolio\azentrix-website`.

## 1. Goals & Constraints

1. Transform the entire 7-route `azentrix-website` application (`/`, `/about`, `/services`, `/portfolio`, `/technology`, `/insights`, `/contact`) to adopt the exact visual design system, typography, frosted-glass styling, rounded card architecture, smooth scrolling, WebGL/3D scenes, and reverse-engineered micro-interactions from `company-websitte-`.
2. Preserve A-Zentrix's honest company and conceptual portfolio content:
   - Six verified core service areas (`AI & Machine Learning`, `Custom Software Development`, `AI-Powered Automation`, `AI-Powered Analytics`, `Cloud Solutions`, `Cybersecurity Services`) plus expanded direction (`Privacy Technology & DPDP Support` — clearly framed as technical support, not legal advice or certification).
   - Three brand themes (`Digital Architecture`, `The Soul of Identity`, `Intelligence Visualized`).
   - All visual work explicitly labeled **Conceptual Demonstration** — zero fabricated clients, testimonials, pricing plans, live telemetry, or unverified metrics.
   - Use only A-Zentrix's existing visual assets under `public/brand/azentrix-logo.png` and `public/images/...`.
3. Reuse the already-installed `motion` package (`motion/react` `^15.0.3`) instead of adding duplicate `framer-motion`. Add only `lenis`, `three`, and `@types/three`.
4. Respect Next.js 16.5.3 `cacheComponents: true` and `partialPrefetching: true` conventions by reviewing `node_modules/next/dist/docs/` right after `npm install`.

## 2. Visual Design System & Dependencies

### 2.1 Packages Added to `package.json`
- `lenis` (`^1.3.32`)
- `three` (`^0.188.0`)
- `@types/three` (`^0.188.0`)

### 2.2 Typography (`src/app/layout.tsx`)
- Primary sans: `Plus_Jakarta_Sans` (`300`, `400`, `500`, `600`, `700`) mapped to `--font-plus-jakarta-sans`.
- Secondary sans fallback: `Inter` (`300`, `400`, `500`, `600`) mapped to `--font-inter`.
- Technical mono accent: `IBM_Plex_Mono` (`400`, `500`) mapped to `--font-ibm-plex-mono` for conceptual spec labels (`SYS-SPEC`, `01 /`).

### 2.3 CSS Tokens & Utility Classes (`src/app/globals.css`)
- Root tokens matching Company UI:
  - `--vc-backdrop: #E2E3E6`
  - `--vc-white: #FFFFFF`
  - `--vc-surface: #F3F5F5`
  - `--vc-surface-alt: #F5F5F5`
  - `--vc-ink: #111111`
  - `--vc-ink-soft: #252525`
  - `--vc-muted: #7A7E82`
  - `--vc-subtle: #B6B6B6`
  - `--vc-border: #E4E4E4`
  - `--vc-lime: #C6FC9D`
  - `--vc-mint: #C5EFBD`
  - `--vc-sky: #C3DBEC`
  - Glass tokens (`--vc-glass-bg`, `--vc-glass-border`, `--vc-glass-highlight`, `--vc-glass-dark-bg`, `--vc-glass-dark-border`, `--vc-glass-dark-highlight`)
  - Easing tokens (`--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-spring-soft`)
- Utility classes:
  - `.vc-gradient`, `.vc-gradient-h`, `.vc-gradient-highlight`
  - `.vc-shadow-soft`, `.vc-shadow-card`
  - `.vc-glass`, `.vc-glass-dark` (with `@supports not (backdrop-filter)` solid fallback)
  - `.vc-shimmer`, `.vc-shimmer-auto`, `.vc-tabular`
  - Infinite marquee animations (`.vc-marquee-up`, `.vc-marquee-down`, `.vc-marquee-left`, `.vc-marquee-pause`)
  - Lenis scroll helpers (`html.lenis`, `.lenis.lenis-smooth`, `.lenis.lenis-stopped`, etc.)
  - Accessible ink + lime `:focus-visible` ring and `#C6FC9D` `::selection`
  - Complete `@media (prefers-reduced-motion: reduce)` overrides
- Migrate all components directly to Company UI tokens so no stale institutional blue/navy (`#142d4e`, `#245b96`) classes remain.

## 3. Global Client Shell & Shared Layout

### 3.1 `src/components/layout/SiteShell.tsx`
Mounted inside `src/app/layout.tsx` around `{children}`, keeping route files as Server Components with their own `metadata` exports.

- Exposes `SiteShellContext` with `{ openEnquiry(context?: string): void, replayIntro(): void, isIntroOpen: boolean }`.
- Wraps children in `<MotionConfig reducedMotion="user">`.
- **Lenis smooth scroll:** Initialized in `useEffect` unless `prefers-reduced-motion: reduce`. Uses `duration: 1.15`, exponential ease-out, `smoothWheel: true`, `touchMultiplier: 1.4`. Pauses whenever `introOpen` or `enquiryContext !== null`. Resets scroll to `0` on route change (`usePathname()`).
- **IntroSplash gating:** Initializes `introOpen` to `false` for clean SSR and hydration. On client mount, when `pathname === "/"`, checks `sessionStorage.getItem("azentrix_intro_seen")` (wrapped in `try/catch`); if unset and reduced motion is not enabled, marks it `"1"` and opens `IntroSplash`. `replayIntro()` scrolls to top immediately and opens `IntroSplash` from any route.
- Outer layout frame: `min-h-screen bg-[#E2E3E6] text-[#111111] p-2.5 sm:p-4 lg:p-5`, rendering `SiteHeader`, rounded `<main>` container, `SiteFooter`, `IntroSplash`, and `EnquiryModal`.

### 3.2 `src/components/sections/IntroSplash.tsx`
- Ported from Company UI with `A Zentrix` branding, pastel fallback gradient, concentric `ContourPattern` parallax layers, lazy client-side `IntroKineticScene`, centered accessible skip hit-target, `Escape` key handler, scroll lock, and fading `Skip Intro →` glass pill.

### 3.3 `src/components/layout/SiteHeader.tsx`
- Floating sticky frosted-glass navbar transitioning cleanly on scroll (`vc-glass` pill surface).
- Top hairline scroll progress indicator driven by `useScroll` + `useSpring` with `.vc-gradient-h`.
- Left: `AzentrixLogo` (lime-glow `A Zentrix` wordmark) linking to `/`.
- Center: Desktop route nav (`Home`, `About`, `Services`, `Portfolio`, `Technology`, `Insights`) with `motion` `layoutId="active-nav-pill"` spring active indicator matched against `usePathname()`.
- Right: Magnetic `SplitPillButton` (`Contact Us` / `Discuss Project`) opening `EnquiryModal`.
- Mobile: Animated `AnimatePresence` frosted-glass drawer with staggered item reveals, `Escape` handler, and click-outside / route-change dismissal.

### 3.4 `src/components/sections/EnquiryModal.tsx`
- Adapted from Company UI's `TryOutModal` glass dialog aesthetic (`vc-glass` card, backdrop blur, `AnimatePresence` spring enter/exit, `Escape` and backdrop close, focus restoration to trigger).
- Displays optional pre-selected capability context passed to `openEnquiry(context)`.
- Uses A-Zentrix's 7 capability areas and honest draft-preview confirmation state stating live backend email delivery is not yet wired. No fake live chat or pricing checkout flows.

### 3.5 `src/components/layout/SiteFooter.tsx`
- Rounded `[28px]` white surface card anchored by Company UI's signature CTA + parallax photo mosaic layout:
  - Upper CTA panel with `GradientWaveShader` (`variant="pro"`), `ContourPattern`, headline, `SplitPillButton` (`Start a Conversation` → `openEnquiry()`), and link to `/contact`.
  - 3-column scroll-parallax photo mosaic (`useScroll` + `useSpring` + `useTransform`) using only A-Zentrix's 6 existing images in `public/images/...`.
  - Lower structural footer band with `AzentrixLogo` paired with `/brand/azentrix-logo.png`, route links, capability links, honest DPDP scope note, official-email-pending note, copy-site-URL feedback pill (`https://azentrix.app` copied or scrolled to top), and `Replay Intro` button (`RotateCcw` icon).

### 3.6 `src/components/layout/PageHero.tsx`
- Shared rounded `[28px]` hero card for `/about`, `/services`, `/portfolio`, `/technology`, `/insights`, and `/contact`.
- Renders `GradientWaveShader` (`variant="hero"`) with instant pastel CSS gradient fallback, `ContourPattern`, `MicroBadge` eyebrow, display heading with optional `GradientHighlight`, and `FadeInUp` intro copy.

## 4. Ported Motion, UI Primitives & 3D WebGL Scenes

### 4.1 `src/components/ui/Primitives.tsx`
- `AzentrixLogo`: lime-mint radial glow orb + `A Zentrix` wordmark (`sm` | `md` | `lg`).
- `SplitPillButton`: dark/light pill with magnetic pointer offset (`useMotionValue` + `useSpring`) and dual-arrow diagonal hover slide. Supports `href` (Next `Link` or anchor) and `onClick`.
- `MicroBadge`: neutral frosted pill or `.vc-gradient-highlight` pill.
- `GradientHighlight`: scroll-triggered `clipPath` sweep pill or speech-bubble highlight.
- `IconOrbTrio`: 3 gradient circular orbs with accessible hover/focus tooltips mapped to A-Zentrix's pillars (`Digital Architecture`, `Applied Intelligence`, `Privacy by Design`).
- `ContourPattern`: elliptical concentric SVG wave pattern.
- `FloatingInfoCard`: frosted-glass overlay card for conceptual metadata (labels only, no fabricated numbers).

### 4.2 `src/components/ui/RevealText.tsx` & `src/components/motion/Reveal.tsx`
- `RevealText`: scroll-linked word-by-word color sweep (`#B6B6B6 → #111111`) using `useScroll` + `useTransform`.
- `FadeInUp`: spring/cubic entrance with `viewport={{ once: true, amount: "some" }}`.
- `Reveal`: updated in place to respect `useReducedMotion` and use `amount: "some"`.

### 4.3 `src/components/ui/TiltCard.tsx`
- Spring-smoothed 3D perspective tilt + specular radial glare mask. Automatically disabled on `(hover: none), (pointer: coarse)` and `prefers-reduced-motion: reduce`.

### 4.4 `src/components/sections/MarqueeBand.tsx`
- Horizontal infinite ticker with scroll-velocity skew (`useVelocity` + `useSpring`), edge fade masks, pause-on-hover, displaying: `DIGITAL ARCHITECTURE → INTELLIGENCE, ENGINEERED → PRIVACY BY DESIGN`.

### 4.5 `src/components/three/` (Client-Only WebGL Modules)
Each component is loaded via `next/dynamic(..., { ssr: false })` from client wrapper sections or guarded cleanly inside `useEffect`, wraps `new THREE.WebGLRenderer(...)` in `try/catch`, listens for `webglcontextlost`, honors `prefers-reduced-motion: reduce` (single static frame), and falls back silently to CSS pastel gradients if WebGL is unavailable.

1. `IntroKineticScene.tsx`: Ported kinetic prism scene displaying `A Zentrix`.
2. `GradientWaveShader.tsx`: Domain-warped FBM shader (`hero` and `pro` variants) with pointer parallax.
3. `AIGlassOrb3D.tsx`: Refractive pearl-glass sphere pulsing smoothly whenever `pulseTrigger` increments.
4. `OrbitalHub3D.tsx`: Glowing concentric orbital hub + drifting signal beads used inside the interactive ecosystem node map.

## 5. Data & Section Mapping

### 5.1 `src/data/homepage.ts`
- Keep all existing verified exports (`NAV_ITEMS`, `BRAND_THEMES`, `SERVICES`, `PORTFOLIO_PREVIEWS`, `EXPERTISE_DOMAINS`, `WHY_ITEMS`, `INSIGHTS`).
- Add `PORTFOLIO_CATEGORIES` (`all`, `ai-analytics`, `privacy-dpdp`, `software-cloud`, `security`) and `PORTFOLIO_SHOWCASE_ITEMS` referencing only conceptual mockups and A-Zentrix's existing images so `/portfolio` filtering renders real items for every category without fabricating client projects.
- Add `ECOSYSTEM_NODES` (7 nodes matching `SERVICES` titles/summaries) for the interactive `EcosystemOrbitalShowcase`.
- Add `HERO_MARQUEE_CARDS` mapping A-Zentrix's 6 existing photographs (`digital-architecture.jpg`, `ai-analytics.jpg`, `ai-automation.jpg`, `cloud-infrastructure.jpg`, `privacy-governance.jpg`, `software-development.jpg`) with concise conceptual labels.

### 5.2 Homepage (`/`) Sections
1. **`HeroSection.tsx`**: Rounded `[28px]` `GradientWaveShader` (`hero`) card with `ContourPattern`, `MicroBadge` tags (`AI & ML`, `Digital Ecosystems`, `Privacy Technology`), display `<h1>` (*"We don't just build platforms; we design digital ecosystems."* with `GradientHighlight`), `SplitPillButton` CTAs (`Explore Capabilities`, `View Portfolio`), `IconOrbTrio`, and a **dual-column vertical infinite marquee** of `HERO_MARQUEE_CARDS` inside `TiltCard` frames with frosted-glass `Conceptual Demonstration` pills.
2. **`CompanyIntroduction.tsx`**: Rounded white `[28px]` card featuring `RevealText` (*"Complexity distilled into clarity."*), `ContourPattern`, `TiltCard` studio photo (`digital-architecture.jpg`), and the 3 `BRAND_THEMES` rows with hairline dividers and link to `/about`.
3. **`ServicesCapabilities.tsx`**: Adapts Company UI's split-card scroll-unfold choreography (`useScroll` + `useTransform` on desktop, respecting reduced motion) across all 7 `SERVICES`:
   - Row 01 (`AI & Machine Learning`): interactive `AiModelWorkbenchMockup` where clicking any workflow stage pulses `AIGlassOrb3D`.
   - Row 06 (`Cybersecurity Services`): restyled glass `CybersecurityPostureMockup`.
   - Rows 02–05 & 07: A-Zentrix photography in `TiltCard` frames with `.vc-shimmer` hover sheen.
4. **`MarqueeBand.tsx`**: Velocity-skewed horizontal strip between Services and Portfolio.
5. **`FeaturedPortfolio.tsx`**: Rounded `[28px]` showcase card presenting the 3 `PORTFOLIO_PREVIEWS`:
   - *Intelligence Visualized Workspace* (`TiltCard` + `ai-analytics.jpg`).
   - Lead full-width *Consent & Transparency Interface* (interactive DPDP `ConsentGovernanceMockup` in ink + lime-mint switches).
   - *Digital Ecosystem Architecture* (compact `OrbitalHub3D` visual + `cloud-infrastructure.jpg` preview).
   - Explicit `Conceptual Demonstration` disclaimer retained.
6. **`TechnologyExpertise.tsx`**: 3 rounded `TiltCard` domain cards (`AI, Automation & Analytics`, `Software & Cloud Systems`, `Security & Privacy Direction`) with glass focus pills.
7. **`WhyAzentrix.tsx`**: Rounded `[28px]` dark showcase card (`#0C0D0E` / `.vc-glass-dark` aesthetic) with soft radial lime-mint glow and 4 staggered `FadeInUp` principle tiles.
8. **`FeaturedInsights.tsx`**: 3 rounded `TiltCard` editorial cards with `.vc-shimmer` hover sheen and `AnimatePresence` key-takeaway accordions.
9. **`BusinessEnquiryCta.tsx`**: Rounded `[28px]` split card pairing a `GradientWaveShader` (`pro`) visual side + studio image with the clean glass-styled enquiry form and honest preview-draft state.

### 5.3 Interactive Visual Mockups (`src/components/visuals/`)
- `ProductMockups.tsx`: Restyle `AiModelWorkbenchMockup` (adds optional `onSelectStage` prop + active stage state to pulse `AIGlassOrb3D`), `CybersecurityPostureMockup`, and `ConsentGovernanceMockup` (ink + lime-mint toggle switches, frosted header chrome, rounded `[22px]` glass shell). Keep explicit conceptual labels.
- `ConceptualDashboard.tsx` (moved or kept in `src/components/sections/`): Restyled to Company UI rounded glass shell with `layoutId="workbench-tab"` spring indicator on `System Topology` / `Governance` / `Release Gates` tabs and `AnimatePresence` transitions.
- `EcosystemOrbitalShowcase.tsx` (new): Pairs `OrbitalHub3D` with 7 interactive capability pills positioned around the orbital hub on desktop (clean scrollable grid on mobile), updating a glass detail panel on click/focus.

### 5.4 Subpages
- **`/portfolio` (`src/components/sections/PortfolioShowcase.tsx` + `src/app/portfolio/page.tsx`)**:
  - Rounded `GradientWaveShader` `PageHero` with `GradientHighlight`.
  - Interactive category filter pills (`All Concepts`, `AI & Analytics`, `Privacy & DPDP`, `Software & Cloud`, `Security`) using `layoutId="portfolio-filter-pill"`.
  - Animated `AnimatePresence` grid rendering the matching `PORTFOLIO_SHOWCASE_ITEMS` (`AiModelWorkbenchMockup` + `AIGlassOrb3D`, `ConsentGovernanceMockup`, `CybersecurityPostureMockup`, `EcosystemOrbitalShowcase` with `OrbitalHub3D`, and A-Zentrix conceptual image cards).
  - Full interactive `ConceptualDashboard` workbench panel.
  - Honest *Verified Case Studies* rounded card with `SplitPillButton` opening `EnquiryModal` and link to `/contact`.
- **`/about`**: `PageHero`, `TiltCard` studio image + `RevealText` overview, 3 `TiltCard` brand themes, and *Company History & Leadership* callout with `SplitPillButton`.
- **`/services`**: `PageHero`, `ServicesCapabilities` (with `AIGlassOrb3D` + unfold choreography), and DPDP scope-note glass banner with `SplitPillButton`.
- **`/technology`**: `PageHero`, full-width `EcosystemOrbitalShowcase` (`OrbitalHub3D`), and `TechnologyExpertise`.
- **`/insights`**: `PageHero` + `FeaturedInsights`.
- **`/contact`**: `PageHero` + `BusinessEnquiryCta`.

## 6. Verification Plan

1. Install `lenis`, `three`, and `@types/three` in `Portfolio/azentrix-website`, then read relevant Next.js 16 docs inside `node_modules/next/dist/docs/`.
2. After implementation, run `npm run lint` and `npm run build` in `Portfolio/azentrix-website` and resolve any TypeScript, ESLint, or Next.js prerender issues.
3. Run the production or dev server locally and inspect in the browser subagent:
   - `/` (IntroSplash once per session + skip + replay from footer, Hero shader & dual marquee, RevealText, Services split-card + `AIGlassOrb3D` pulse, Marquee skew, FeaturedPortfolio + DPDP switches, `WhyAzentrix` dark card, Insights accordion, Enquiry form draft flow, parallax Footer mosaic).
   - `/portfolio` (category filter `layoutId` pills, `ConceptualDashboard` tabs, all conceptual mockups & 3D elements).
   - `/about`, `/services`, `/technology` (interactive `OrbitalHub3D` node selection), `/insights`, `/contact`.
   - Mobile responsive layout, keyboard focus rings, modal Escape/focus return, and zero console or hydration errors.
4. Confirm `D:\Project\UI\company-websitte-\` has zero modified files (`git -C D:\Project\UI\company-websitte- status`).
