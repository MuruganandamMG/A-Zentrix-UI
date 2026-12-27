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
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EnquiryModal } from "@/components/sections/EnquiryModal";
import { IntroSplash } from "@/components/sections/IntroSplash";

interface SiteShellContextValue {
  openEnquiry: (context?: string) => void;
  replayIntro: () => void;
  scrollToId: (id: string) => void;
  isIntroOpen: boolean;
}

const SiteShellContext = createContext<SiteShellContextValue>({
  openEnquiry: () => {},
  replayIntro: () => {},
  scrollToId: () => {},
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
  const cancelProgrammaticScrollRef = useRef<(() => void) | null>(null);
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
      cancelProgrammaticScrollRef.current?.();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToHashTarget = useCallback((hash: string) => {
    if (!hash || hash === "#") return false;
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) return false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const emitArrive = () => {
      if (!hash.startsWith("#service-")) return;
      window.dispatchEvent(
        new CustomEvent("azentrix:service-arrive", {
          detail: { id: el.id || hash.slice(1) },
        }),
      );
    };

    const lenis = lenisRef.current;
    if (lenis) {
      cancelProgrammaticScrollRef.current?.();

      if (prefersReducedMotion) {
        lenis.scrollTo(el, { offset: -96, immediate: true, force: true });
        emitArrive();
        return true;
      }

      const cleanupListeners = () => {
        window.removeEventListener("wheel", onUserInterrupt);
        window.removeEventListener("touchstart", onUserInterrupt);
        window.removeEventListener("keydown", onKeyInterrupt);
        if (cancelProgrammaticScrollRef.current === cleanupListeners) {
          cancelProgrammaticScrollRef.current = null;
        }
      };

      const onUserInterrupt = () => {
        cleanupListeners();
        lenis.reset();
      };

      const onKeyInterrupt = (event: KeyboardEvent) => {
        if (
          event.key === "ArrowUp" ||
          event.key === "ArrowDown" ||
          event.key === "PageUp" ||
          event.key === "PageDown" ||
          event.key === "Home" ||
          event.key === "End" ||
          event.key === " "
        ) {
          onUserInterrupt();
        }
      };

      window.addEventListener("wheel", onUserInterrupt, {
        passive: true,
        once: true,
      });
      window.addEventListener("touchstart", onUserInterrupt, {
        passive: true,
        once: true,
      });
      window.addEventListener("keydown", onKeyInterrupt, { passive: true });
      cancelProgrammaticScrollRef.current = cleanupListeners;

      lenis.scrollTo(el, {
        offset: -96,
        duration: 0.65,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        lock: false,
        immediate: false,
        onComplete: () => {
          cleanupListeners();
          emitArrive();
        },
      });
    } else {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 96);
      window.scrollTo({
        top,
        behavior: prefersReducedMotion
          ? ("instant" as ScrollBehavior)
          : "smooth",
      });
      emitArrive();
    }
    return true;
  }, []);

  const scrollToId = useCallback(
    (id: string) => {
      const hash = id.startsWith("#") ? id : `#${id}`;
      scrollToHashTarget(hash);
    },
    [scrollToHashTarget],
  );

  // Intercept same-page anchor links (both "#id" and "/current-path#id") so Lenis scrolls smoothly with header offset
  useEffect(() => {
    const onAnchorClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref === "#") return;

      let url: URL;
      try {
        url = new URL(rawHref, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash === "#") return;

      event.preventDefault();
      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }

      if (!scrollToHashTarget(url.hash)) {
        let attempts = 0;
        const retryScroll = () => {
          if (scrollToHashTarget(url.hash)) return;
          attempts += 1;
          if (attempts < 24) {
            requestAnimationFrame(retryScroll);
          }
        };
        requestAnimationFrame(retryScroll);
      }
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, [scrollToHashTarget]);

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

  // Scroll to hash target when present, otherwise scroll cleanly to top on route navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash !== "#") {
      let cancelled = false;
      let didScroll = false;
      let attempts = 0;
      let timer = 0;
      const tryScroll = () => {
        if (cancelled || didScroll) return;
        if (scrollToHashTarget(hash)) {
          didScroll = true;
          return;
        }
        attempts += 1;
        if (attempts < 15) {
          timer = window.setTimeout(tryScroll, 50);
        }
      };
      timer = window.setTimeout(tryScroll, 40);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, scrollToHashTarget]);

  const contextValue = useMemo<SiteShellContextValue>(
    () => ({
      openEnquiry,
      replayIntro,
      scrollToId,
      isIntroOpen: introOpen,
    }),
    [openEnquiry, replayIntro, scrollToId, introOpen],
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
          <CookieBanner />
        </div>
      </SiteShellContext.Provider>
    </MotionConfig>
  );
}
