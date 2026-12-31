import { APPROACH_STEPS } from '../data/homepageData';

export function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
    >
      <div className="vx-container">
        <div className="max-w-[700px]">
          <p className="text-[13px] font-medium text-[#75A7FF]">Our Approach</p>
          <h2
            id="approach-heading"
            className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
          >
            Four deliberate phases from discovery to compounding performance.
          </h2>
        </div>

        {/* Horizontal process on desktop, vertical rail on mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 top-[23px] h-px bg-[#26354B]"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col border-l border-[#26354B] pl-6 lg:border-l-0 lg:pl-0"
              >
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220] font-mono text-[14px] font-medium text-[#75A7FF] tabular-nums">
                  {step.number}
                </div>

                <h3 className="mt-6 font-display text-[22px] font-semibold tracking-[-0.015em] text-[#F8FAFC]">
                  {step.number} — {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#A7B3C7]">
                  {step.description}
                </p>
                <p className="mt-5 pt-4 border-t border-[#26354B]/70 text-[13px] text-[#75A7FF]">
                  {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
