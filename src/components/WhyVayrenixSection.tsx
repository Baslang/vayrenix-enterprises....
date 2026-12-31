import { PRINCIPLES } from '../data/homepageData';

export function WhyVayrenixSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32"
    >
      <div className="vx-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#3478F6]">Why VAYRENIX</p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              We Don&apos;t Just Create Solutions. We Build Capability.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.7] text-[#475467]">
              Long-term enterprise value comes from systems your teams understand, trust, and can
              extend. Every engagement is structured to strengthen how your organization thinks,
              builds, and operates.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DCE3ED] border-y border-[#DCE3ED]">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-[13px] font-medium text-[#3478F6] tabular-nums sm:col-span-2">
                  {principle.index}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-[#101828]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.68] text-[#475467]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
