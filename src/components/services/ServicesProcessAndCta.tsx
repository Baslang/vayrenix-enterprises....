import { ArrowRight } from 'lucide-react';
import { SERVICES_PROCESS, WHY_CHOOSE_HIGHLIGHTS } from '../../data/servicesPageData';

interface ServicesProcessAndCtaProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

export function ServicesProcessAndCta({ onOpenInquiry }: ServicesProcessAndCtaProps) {
  return (
    <>
      {/* Section 10: Our Process */}
      <section
        id="services-process"
        aria-labelledby="services-process-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="max-w-[720px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">Our Process</p>
            <h2
              id="services-process-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              A Clear Process. Thoughtful Execution. Meaningful Results.
            </h2>
          </div>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-x-0 top-[23px] h-px bg-[#26354B]"
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
              {SERVICES_PROCESS.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col border-l border-[#26354B] pl-6 lg:border-l-0 lg:pl-0"
                >
                  <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220] font-mono text-[14px] font-medium text-[#75A7FF] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-semibold tracking-[-0.015em] text-[#F8FAFC]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A7B3C7]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Why Choose VAYRENIX */}
      <section
        aria-labelledby="why-choose-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#75A7FF]">Why Choose VAYRENIX</p>
              <h2
                id="why-choose-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[42px] vx-balance"
              >
                More Than a Service Provider. A Partner in Building What&apos;s Next.
              </h2>
              <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.7] text-[#A7B3C7]">
                VAYRENIX brings together creative thinking, technology, strategic execution, and a
                commitment to continuous improvement. We approach every project with the objective
                of creating practical value, delivering quality, and helping our clients move
                forward with confidence.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#26354B] bg-[#26354B] sm:grid-cols-2">
              {WHY_CHOOSE_HIGHLIGHTS.map((highlight) => (
                <div key={highlight.index} className="bg-[#101A2B] p-6 sm:p-7">
                  <span className="font-mono text-[12px] text-[#75A7FF] tabular-nums">
                    {highlight.index}
                  </span>
                  <h3 className="mt-3 font-display text-[18px] font-semibold leading-[1.3] text-[#F8FAFC]">
                    {highlight.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Final Call to Action */}
      <section
        aria-labelledby="services-cta-heading"
        className="relative overflow-hidden bg-[#101A2B] border-t border-[#26354B] py-24 sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 70% at 50% 100%, rgba(52, 120, 246, 0.16) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[13px] font-medium text-[#75A7FF]">Start a Conversation</p>
          <h2
            id="services-cta-heading"
            className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[44px] lg:text-[52px] vx-balance"
          >
            Have an Idea, Challenge, or Opportunity? Let&apos;s Build the Right Solution.
          </h2>
          <p className="mx-auto mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
            Tell us what you&apos;re working on, what you want to improve, or what you envision
            creating. Our team will help you explore the right capabilities and determine the next
            steps.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('General Conversation', 'Start a Project')}
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#2967DB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenInquiry('Digital Strategy & Transformation', 'Discuss Your Requirements')
              }
              className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220]/70 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discuss Your Requirements
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
