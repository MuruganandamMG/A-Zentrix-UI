"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Home, Menu, X } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { AzentrixLogo, SplitPillButton } from "@/components/ui/Primitives";
import { NAV_ITEMS } from "@/data/homepage";

const NAV_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

const MOBILE_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.032, delayChildren: 0.03 },
  },
  exit: {
    transition: { staggerChildren: 0.018, staggerDirection: -1 },
  },
};

const MOBILE_ITEM_VARIANTS = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] as const },
  },
  exit: {
    opacity: 0,
    x: -6,
    transition: { duration: 0.14, ease: [0.4, 0, 1, 1] as const },
  },
};

export function SiteHeader() {
  const pathname = usePathname();
  const { openEnquiry, isIntroOpen } = useSiteShell();
  const prefersReducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isIslandHovered, setIsIslandHovered] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null,
  );
  const mobileOpen = mobileOpenForPath === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileOpenForPath(open ? pathname : null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  // Continuous scroll-scrubbed dock factor (0 = full header at top, 1 = docked Dynamic Island)
  const rawDock = useTransform(scrollY, [0, 140], [0, 1]);
  const dock = useSpring(rawDock, {
    stiffness: 240,
    damping: 30,
    mass: 0.55,
  });

  // Continuous GPU-friendly motion values driven directly by scroll
  const islandY = useTransform(dock, [0, 1], [0, 5]);
  const islandScaleX = useTransform(dock, [0, 1], [1, 0.992]);
  const logoScale = useTransform(dock, [0, 1], [1, 0.9]);
  const letsTalkOpacity = useTransform(dock, [0, 0.5], [1, 0]);
  const letsTalkX = useTransform(dock, [0, 0.6], [0, -10]);
  const letsTalkScale = useTransform(dock, [0, 0.6], [1, 0.88]);
  const topGlowOpacity = useTransform(dock, [0.35, 1], [0, 0.95]);
  const sheenX = useTransform(scrollY, [0, 140], ["-60%", "140%"]);
  const sheenOpacity = useTransform(dock, [0.1, 0.55, 0.95], [0, 0.65, 0]);

  // Hysteresis prevents rapid toggling when hovering near the threshold
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 48 : y > 84));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset transient mobile menu when Next.js <Activity> hides this layout
  useLayoutEffect(() => {
    return () => setMobileOpenForPath(null);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpenForPath(null);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpenForPath(null);
        toggleButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (drawerRef.current?.contains(target)) return;
      if (toggleButtonRef.current?.contains(target)) return;
      setMobileOpenForPath(null);
    };

    desktopQuery.addEventListener("change", onResize);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      desktopQuery.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[39] bg-[#111111]/16 backdrop-blur-[3px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={!isIntroOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
          mass: 0.7,
        }}
        className="fixed inset-x-0 top-0 z-40 px-2.5 pt-3 sm:px-4 lg:px-5"
      >
        <motion.div
          onPointerEnter={() => setIsIslandHovered(true)}
          onPointerLeave={() => setIsIslandHovered(false)}
          style={
            prefersReducedMotion
              ? undefined
              : { y: islandY, scaleX: islandScaleX }
          }
          animate={
            isScrolled && isIslandHovered && !prefersReducedMotion
              ? { y: 3, scale: 1.012 }
              : { scale: 1 }
          }
          transition={{
            type: "spring",
            stiffness: 360,
            damping: 26,
            mass: 0.5,
          }}
          className={`relative mx-auto grid grid-cols-[1fr_auto] items-center gap-2 overflow-hidden rounded-full border transition-[max-width,padding,background-color,border-color,box-shadow] duration-[580ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:grid-cols-[1fr_auto_1fr] lg:gap-3 ${
            isScrolled
              ? "max-w-[348px] border-white/95 bg-white/95 px-3 py-1.5 text-[#111111] ring-1 ring-[#111111]/[0.08] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,1),0_22px_54px_-16px_rgba(17,17,17,0.18),0_0_28px_-8px_rgba(198,252,157,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_26px_60px_-16px_rgba(17,17,17,0.22),0_0_36px_-6px_rgba(198,252,157,0.6)] sm:max-w-[420px] lg:max-w-[776px] lg:px-3.5 lg:py-1.5"
              : "max-w-[1440px] border-white/85 bg-white/82 px-4 py-2.5 text-[#111111] ring-1 ring-[#111111]/[0.05] backdrop-blur-md shadow-[0_14px_38px_-18px_rgba(17,17,17,0.12)] sm:px-6"
          }`}
        >
          {/* Specular glass light sweep synced directly to scroll docking */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ x: sheenX, opacity: sheenOpacity }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[44%] -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          )}

          {/* Subtle top lime/mint hairline glow tied continuously to dock progress */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? { opacity: isScrolled ? 0.9 : 0 } : { opacity: topGlowOpacity }}
            className="pointer-events-none absolute inset-x-10 top-0 h-px vc-gradient-h"
          />

          {/* Scroll progress hairline — inset cleanly away from rounded corners */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollProgress, transformOrigin: "0% 50%" }}
            className="pointer-events-none absolute inset-x-7 bottom-0 h-[2px] rounded-full vc-gradient-h opacity-85"
          />

          {/* Left: Persistent brand logo (smooth GPU scale, zero size pop) + continuous Let's Talk fade */}
          <div className="relative z-10 flex min-w-0 shrink-0 items-center gap-2.5 lg:justify-self-start">
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: logoScale, transformOrigin: "left center" }}
            >
              <Link
                href="/"
                aria-label="A Zentrix Home"
                className="inline-flex shrink-0 items-center rounded-full px-1 py-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              >
                <AzentrixLogo size="md" />
              </Link>
            </motion.div>

            <motion.button
              type="button"
              onClick={() => openEnquiry("General Enquiry")}
              tabIndex={isScrolled ? -1 : 0}
              aria-hidden={isScrolled}
              style={
                prefersReducedMotion
                  ? { opacity: isScrolled ? 0 : 1 }
                  : {
                      opacity: letsTalkOpacity,
                      x: letsTalkX,
                      scale: letsTalkScale,
                    }
              }
              className={`hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-[#111111]/[0.07] bg-[#F3F5F5]/95 px-3 py-1 text-[11.5px] font-normal tracking-[-0.01em] text-[#252525] transition-colors duration-200 hover:border-[#C5EFBD] hover:bg-white sm:inline-flex ${
                isScrolled ? "pointer-events-none" : "cursor-pointer"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <span
                className="relative inline-flex h-2 w-2 items-center justify-center"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#9CF56A] opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7DE848]" />
              </span>
            </motion.button>
          </div>

          {/* Center: Frosted glass capsule navigation (dead-centered) with spring active pill */}
          <nav
            aria-label="Primary navigation"
            className="relative z-10 hidden items-center gap-0.5 rounded-full border border-[#111111]/[0.06] bg-[#F3F5F5]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors duration-500 lg:flex lg:justify-self-center"
          >
            <Link
              href="/"
              aria-label="Home"
              aria-current={isActive("/") ? "page" : undefined}
              className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                isActive("/")
                  ? "text-[#111111]"
                  : "text-[#5E6266] hover:text-[#111111]"
              }`}
            >
              {isActive("/") && (
                <motion.span
                  layoutId="az-nav-active"
                  aria-hidden="true"
                  transition={NAV_PILL_SPRING}
                  className={`absolute inset-0 rounded-full transition-[box-shadow] duration-500 ${
                    isScrolled
                      ? "vc-gradient-highlight shadow-[0_2px_12px_-2px_rgba(165,232,126,0.5)]"
                      : "bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                  }`}
                />
              )}
              <Home className="relative z-10 h-3.5 w-3.5 stroke-[1.75]" />
            </Link>

            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-full py-1 text-[12.5px] tracking-[-0.01em] transition-[padding,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isScrolled ? "px-2.5" : "px-3.5"
                  } ${
                    active
                      ? "font-medium text-[#111111]"
                      : "font-normal text-[#5E6266] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="az-nav-active"
                      aria-hidden="true"
                      transition={NAV_PILL_SPRING}
                      className={`absolute inset-0 rounded-full transition-[box-shadow] duration-500 ${
                        isScrolled
                          ? "vc-gradient-highlight shadow-[0_2px_12px_-2px_rgba(165,232,126,0.5)]"
                          : "bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Persistent morphing CTA pill (no mount/unmount flash) + mobile trigger */}
          <div className="relative z-10 flex items-center justify-end gap-2 lg:justify-self-end">
            <motion.button
              type="button"
              onClick={() => openEnquiry("Contact Us")}
              whileTap={{ scale: 0.96 }}
              className={`hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#111111] text-[12px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_-8px_rgba(17,17,17,0.38)] transition-[padding,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#252525] sm:inline-flex ${
                isScrolled ? "px-3.5 py-1.5" : "px-4 py-2"
              }`}
            >
              <span
                className="relative inline-flex h-2 w-2 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#C6FC9D] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C6FC9D]" />
              </span>
              <span>{isScrolled ? "Contact" : "Contact Us"}</span>
            </motion.button>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() =>
                setMobileOpenForPath((curr) =>
                  curr === pathname ? null : pathname,
                )
              }
              aria-expanded={mobileOpen}
              aria-controls="az-mobile-nav"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-white/90 text-[#111111] transition-colors hover:border-[#C5EFBD] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 stroke-[1.75]" />
              ) : (
                <Menu className="h-4 w-4 stroke-[1.75]" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Animated frosted-glass mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              ref={drawerRef}
              id="az-mobile-nav"
              data-lenis-prevent
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="mx-auto mt-2 max-h-[calc(100dvh-92px)] max-w-[1440px] overflow-y-auto rounded-[24px] border border-white/85 bg-white/95 p-4 ring-1 ring-[#111111]/[0.06] shadow-[0_24px_60px_-20px_rgba(17,17,17,0.22)] backdrop-blur-xl lg:hidden"
            >
              <motion.nav
                aria-label="Mobile navigation"
                variants={MOBILE_LIST_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-1"
              >
                {[{ label: "Home", href: "/" }, ...NAV_ITEMS].map((item) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div key={item.href} variants={MOBILE_ITEM_VARIANTS}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-[14px] transition-colors ${
                          active
                            ? "vc-gradient-highlight font-medium text-[#111111]"
                            : "text-[#252525] hover:bg-[#F3F5F5]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#111111]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  variants={MOBILE_ITEM_VARIANTS}
                  className="mt-3 flex flex-wrap gap-2 border-t border-[#E4E4E4] pt-3"
                >
                  <SplitPillButton
                    label="Contact Us"
                    variant="dark"
                    size="sm"
                    onClick={() => {
                      setMobileOpen(false);
                      openEnquiry("Contact Us");
                    }}
                  />
                  <SplitPillButton
                    label="Full Contact Page"
                    variant="light"
                    size="sm"
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                  />
                </motion.div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
