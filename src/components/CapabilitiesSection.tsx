import {
  Palette,
  Layers,
  Layout,
  Workflow,
  TrendingUp,
  BarChart3,
  PenTool,
  ArrowUpRight,
} from 'lucide-react';
import { CAPABILITIES, type CapabilityIconKey } from '../data/homepageData';

interface CapabilitiesSectionProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

const ICON_MAP: Record<CapabilityIconKey, typeof Palette> = {
  palette: Palette,
  layers: Layers,
  layout: Layout,
  workflow: Workflow,
  trending: TrendingUp,
  barChart: BarChart3,
  penTool: PenTool,
};

export function CapabilitiesSection({ onOpenInquiry }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
    >
      <div className="vx-container">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">What We Do</p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              Intelligence Meets Execution.
            </h2>
          </div>
          <p className="max-w-[44ch] text-[16px] leading-[1.65] text-[#A7B3C7]">
            From creative development to intelligent business systems, we turn ideas, challenges,
            and opportunities into practical solutions.
          </p>
        </div>

        {/* Balanced 7-Card Desktop Grid: Row 1 (3 × col-span-4), Row 2 (4 × col-span-3) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {CAPABILITIES.map((capability) => {
            const Icon = ICON_MAP[capability.icon];
            return (
              <button
                key={capability.id}
                type="button"
                onClick={() => onOpenInquiry(capability.title, `Discuss ${capability.title}`)}
                className={`group flex flex-col justify-between rounded-[16px] border border-[#26354B] bg-[#17243A]/75 p-6 sm:p-7 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#75A7FF]/55 hover:bg-[#17243A] cursor-pointer ${capability.gridSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#26354B] bg-[#101A2B] text-[#75A7FF] transition-colors group-hover:border-[#3478F6]/60 group-hover:text-white group-hover:bg-[#3478F6]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A7B3C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#75A7FF]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-5 font-mono text-[12px] text-[#A7B3C7] tabular-nums">
                    {capability.index}
                  </p>
                  <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#F8FAFC]">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.62] text-[#A7B3C7]">
                    {capability.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#26354B] pt-4 text-[12px] text-[#A7B3C7]">
                  {capability.focusLine}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
