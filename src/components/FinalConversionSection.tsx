import { ArrowRight } from 'lucide-react';

interface FinalConversionSectionProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

export function FinalConversionSection({ onOpenInquiry }: FinalConversionSectionProps) {
  return (
    <section
      aria-labelledby="conversion-heading"
      className="relative overflow-hidden bg-[#101A2B] border-t border-[#26354B] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle controlled blue gradient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 70% at 50% 100%, rgba(52, 120, 246, 0.16) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[13px] font-medium text-[#75A7FF]">Begin With Clarity</p>
        <h2
          id="conversion-heading"
          className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[44px] lg:text-[52px] vx-balance"
        >
          The Future of Your Business Starts With What You Build Next.
        </h2>
        <p className="mx-auto mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
          Whether you&apos;re building a brand, developing a digital product, improving operations,
          or exploring intelligent automation, VAYRENIX is ready to help you move forward.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenInquiry('General Conversation', 'Start a Project')}
            className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry('Enterprise Solution Architecture', 'Discuss a Solution')}
            className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220]/70 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discuss a Solution
          </button>
        </div>
      </div>
    </section>
  );
}
