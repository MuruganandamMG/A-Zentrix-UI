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
  useScroll,
  useSpring,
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null,
  );
  const mobileOpen = mobileOpenForPath === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileOpenForPath(open ? pathname : null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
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
        initial={{ opacity: 0, y: -10 }}
        animate={!isIntroOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.44, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isScrolled ? "px-2.5 pt-2.5 sm:px-5" : "px-2.5 pt-3 sm:px-4 lg:px-5"
        }`}
      >
        <div
          className={`relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 overflow-hidden rounded-full px-4 transition-all duration-300 sm:px-6 ${
            isScrolled
              ? "vc-glass py-2 ring-1 ring-[#111111]/[0.06] shadow-[0_14px_38px_-14px_rgba(17,17,17,0.16)]"
              : "border border-white/80 bg-white/74 py-2.5 ring-1 ring-[#111111]/[0.04] backdrop-blur-md"
          }`}
        >
          {/* Scroll progress hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollProgress, transformOrigin: "0% 50%" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] vc-gradient-h opacity-90"
          />

          {/* Left: Brand logo + quick enquiry indicator */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/"
              aria-label="A Zentrix Home"
              className="inline-flex items-center rounded-lg px-1 py-0.5"
            >
              <AzentrixLogo size="md" />
            </Link>
            <button
              type="button"
              onClick={() => openEnquiry("General Enquiry")}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-[#111111]/[0.06] bg-[#F3F5F5]/95 px-3 py-1 text-[11.5px] font-normal tracking-[-0.01em] text-[#252525] transition-all duration-200 hover:border-[#C5EFBD] hover:bg-white sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <span className="relative inline-flex h-2 w-2 items-center justify-center" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#9CF56A] opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7DE848]" />
              </span>
            </button>
          </div>

          {/* Center: Frosted glass capsule navigation with spring active pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-white/80 bg-[#F3F5F5]/88 p-1 backdrop-blur-md lg:flex"
          >
            <Link
              href="/"
              aria-label="Home"
              aria-current={isActive("/") ? "page" : undefined}
              className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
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
                  className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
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
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-normal tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[#111111]"
                      : "text-[#5E6266] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="az-nav-active"
                      aria-hidden="true"
                      transition={NAV_PILL_SPRING}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Magnetic SplitPillButton + mobile menu trigger */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <SplitPillButton
                label="Contact Us"
                size="sm"
                variant="dark"
                onClick={() => openEnquiry("Contact Us")}
              />
            </div>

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
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-white/90 text-[#111111] transition-colors hover:border-[#C5EFBD] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 stroke-[1.75]" />
              ) : (
                <Menu className="h-4 w-4 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>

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
