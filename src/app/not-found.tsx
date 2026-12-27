import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { SITE_INFO } from "@/data/homepage";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center rounded-[28px] border border-white/80 bg-white px-6 py-16 text-center vc-shadow-soft sm:rounded-[32px]">
      <MicroBadge variant="gradient">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
          Error 404
        </span>
      </MicroBadge>
      <h1 className="mt-5 text-[34px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] sm:text-[48px]">
        Page not found.
      </h1>
      <p className="mt-3 max-w-md text-[15px] font-light leading-relaxed text-[#5E6266]">
        The page you are looking for may have been moved or does not exist on{" "}
        {SITE_INFO.domainLabel}.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <SplitPillButton label="Back to Home" href="/" variant="dark" />
        <SplitPillButton
          label="Start a Project"
          href="/contact"
          variant="light"
          accentArrow
        />
      </div>
    </section>
  );
}
