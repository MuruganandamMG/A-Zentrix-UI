"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EnquiryModal } from "@/components/sections/EnquiryModal";
import { IntroSplash } from "@/components/sections/IntroSplash";

interface SiteShellContextValue {
  openEnquiry: (context?: string) => void;
  replayIntro: () => void;
  isIntroOpen: boolean;
}

const SiteShellContext = createContext<SiteShellContextValue>({
  openEnquiry: () => {},
  replayIntro: () => {},
  isIntroOpen: false,
});

export function useSiteShell(): SiteShellContextValue {
  return useContext(SiteShellContext);
}

const INTRO_SESSION_KEY = "azentrix_intro_seen";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [introOpen, setIntroOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const checkedIntroRef = useRef(false);

  const openEnquiry = useCallback((context?: string) => {
    setEnquiryContext(context ?? "Contact Us");
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiryContext(null);
  }, []);

  const finishIntro = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const replayIntro = useCallback(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setIntroOpen(true);
  }, []);

  // Session-gated IntroSplash on "/" only — keeps SSR output crisp and hydration-clean
  useEffect(() => {
    if (checkedIntroRef.current) return;
    checkedIntroRef.current = true;
    if (pathname !== "/") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      if (!seen) {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      }
    } catch {
      seen = false;
    }

    if (!seen) {
      const rafId = window.requestAnimationFrame(() => {
        setIntroOpen(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, [pathname]);

  // Lenis smooth scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Intercept same-page anchor links so Lenis scrolls smoothly with header offset
  useEffect(() => {
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (!el) return;
      event.preventDefault();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, { offset: -96 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  // Pause Lenis while splash or enquiry modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (introOpen || enquiryContext !== null) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [introOpen, enquiryContext]);

  // Scroll cleanly to top on route navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  const contextValue = useMemo<SiteShellContextValue>(
    () => ({
      openEnquiry,
      replayIntro,
      isIntroOpen: introOpen,
    }),
    [openEnquiry, replayIntro, introOpen],
  );

  return (
    <MotionConfig reducedMotion="user">
      <SiteShellContext.Provider value={contextValue}>
        <div className="min-h-screen overflow-x-clip bg-[#E2E3E6] text-[#111111]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-[12.5px] focus:font-medium focus:text-white focus:shadow-lg"
          >
            Skip to content
          </a>
          <IntroSplash isOpen={introOpen} onFinish={finishIntro} />
          <SiteHeader />
          <main
            id="main-content"
            className="mx-auto w-full max-w-[1440px] px-2.5 pt-[76px] pb-4 sm:px-4 sm:pt-[84px] lg:px-5"
          >
            {children}
          </main>
          <SiteFooter />
          <EnquiryModal
            isOpen={enquiryContext !== null}
            context={enquiryContext ?? ""}
            onClose={closeEnquiry}
          />
        </div>
      </SiteShellContext.Provider>
    </MotionConfig>
  );
}
