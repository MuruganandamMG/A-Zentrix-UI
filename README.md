# A-Zentrix UI — Company & Portfolio Website

[![Live Demo](https://img.shields.io/badge/Live_Demo-a--zentrix--ui.vercel.app-111111?style=for-the-badge&logo=vercel&logoColor=C6FC9D)](https://a-zentrix-ui.vercel.app) · **[Open Live Site →](https://a-zentrix-ui.vercel.app)**

A multi-page Next.js company and conceptual portfolio website for **A-Zentrix**, featuring a frosted-glass design system, smooth Lenis scrolling, interactive Three.js / WebGL scenes, and a focused interactive Tech Stack showcase.

> **Content Note:** Every interface mockup and architectural preview in this repository is explicitly labeled as a **Conceptual Demonstration** — no fabricated clients, testimonials, pricing, or unverified metrics. Privacy Technology & DPDP Support is framed strictly as high-level technical support, not legal advice or certification.

---

## UI Preview

### Desktop Hero & Floating Glass Navigation
![A-Zentrix Desktop Hero](./docs/previews/01-hero-desktop.png)

### Services — Interactive AI Pipeline & 3D Glass Orb
Click any pipeline stage to highlight it and pulse the refractive Three.js `AIGlassOrb3D`.
![Services AI Pipeline and 3D Glass Orb](./docs/previews/02-services-ai-orb.png)

### Interactive Tech Stack Modal (`#tech-stack`)
Click any marquee category (`AI & GENAI`, `LANGUAGES`, `FRAMEWORKS & WEB`, `DATABASE & INFRASTRUCTURE`) to open a focused frosted-glass tree modal showing only that category's tools.
![Interactive Tech Stack Modal](./docs/previews/03-tech-stack-modal.png)

### `/technology` — 3D Orbital Tech Stack Hub
Four orbiting tech-stack category nodes around the glowing A-Zentrix badge inside concentric Three.js rings. Hover to preview tools; click any node (or **View Stack**) to open the popup modal.
![Technology Orbital Hub](./docs/previews/04-technology-orbital-hub.png)

### `/portfolio` — Filterable Conceptual Showcase & DPDP Controls
![Portfolio Showcase and Filters](./docs/previews/05-portfolio-showcase.png)

### Featured Portfolio — Balanced Conceptual Grid
![Featured Portfolio Grid](./docs/previews/06-featured-portfolio-grid.png)

### Enquiry Modal & Mobile Responsive View
<table>
  <tr>
    <td width="66%" valign="top">
      <img src="./docs/previews/07-enquiry-modal.png" alt="Frosted-Glass Enquiry Modal" />
      <p align="center"><sub>Frosted-glass enquiry dialog with focus trapping and preview-draft confirmation</sub></p>
    </td>
    <td width="34%" valign="top">
      <img src="./docs/previews/08-mobile-responsive.png" alt="Mobile Responsive Hero Marquee" />
      <p align="center"><sub>Mobile (390×844) alpha-masked dual marquee</sub></p>
    </td>
  </tr>
</table>

---

## Key Features

- **Design System**: `#E2E3E6` outer canvas, `#C6FC9D → #C5EFBD → #C3DBEC` pastel gradient accents, `#111111` crisp ink, frosted-glass surfaces (`.vc-glass`, `.vc-glass-dark`), `Plus Jakarta Sans` + `Inter` + `IBM Plex Mono`.
- **Three.js / WebGL Scenes (Client-Only with Fallbacks)**:
  - `IntroKineticScene` — session-gated kinetic prism splash on `/` with **Skip Intro** & footer **Replay Intro**.
  - `GradientWaveShader` — domain-warped lime-mint-sky shader with pointer parallax across hero, page heroes, enquiry card, and footer CTA.
  - `AIGlassOrb3D` — refractive pearl-glass sphere pulsing on AI pipeline stage clicks.
  - `OrbitalHub3D` — glowing concentric rings and drifting signal beads behind the 4-node tech-stack map.
- **Interactive Tech Stack (36 Tools)**:
  - **AI & GenAI (14):** Generative AI, LLMs, AI Agents, Multi-Agent Systems, RAG, Prompt Engineering, LangChain, LangGraph, Hugging Face, TensorFlow, PyTorch, OpenCV, DeepFace, Scikit-Learn
  - **Languages (7):** Python, SQL, C++, Java, JavaScript, HTML5, CSS3
  - **Frameworks & Web (5):** FastAPI, Flask, Streamlit, Tailwind CSS, REST APIs
  - **Database & Infrastructure (10):** MySQL, PostgreSQL, Docker, Git, GitHub, Linux, Ubuntu Server, Nginx, Proxmox, Self Hosting
- **Motion & Accessibility**: `Lenis` smooth scrolling, `motion` (`motion/react`) scroll-linked `RevealText`, `TiltCard` 3D tilt & glare, `SplitPillButton` magnetic cursor pull, `GradientHighlight` sweep, full `prefers-reduced-motion` compliance, keyboard focus traps, and `Escape` dismissal.

---

## Routes

| Route | Description |
|-------|-------------|
| `/` | Full showcase landing page (Hero, Intro, Services + 3D Orb, Tech Stack Marquee, Portfolio, Technology, Why A-Zentrix, Insights, Enquiry, Parallax Mosaic Footer) |
| `/portfolio` | Interactive category-filtered conceptual demos + `AZENTRIX WORKBENCH` tabbed control plane |
| `/about` | Brand focus, 3 brand themes, and pending leadership/history notice |
| `/services` | 6 core capabilities + expanded Privacy Technology & DPDP Support direction |
| `/technology` | Interactive 3D orbital tech-stack hub + structured capability domains |
| `/insights` | Expandable technical perspectives & key takeaways |
| `/contact` | Split-card business enquiry preview form |

---

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Styling:** React 19.3.1, TypeScript 5, Tailwind CSS v4, `lucide-react`
- **Motion & 3D:** `motion` (`motion/react` v15), `lenis` (`^1.3.32`), `three` (`^0.188.0`)

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```
