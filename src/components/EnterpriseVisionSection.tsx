import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { VISION_STAGES } from '../data/homepageData';

export function EnterpriseVisionSection() {
  const [activeId, setActiveId] = useState(VISION_STAGES[0].id);
  const activeStage = VISION_STAGES.find((stage) => stage.id === activeId) ?? VISION_STAGES[0];

  return (
    <section
      id="architecture"
      aria-labelledby="vision-heading"
      className="relative w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
    >
      <div className="vx-container">
        <div className="max-w-[760px]">
          <p className="text-[13px] font-medium text-[#75A7FF]">Intelligent Enterprise Vision</p>
          <h2
            id="vision-heading"
            className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
          >
            A New Architecture for Business.
          </h2>
          <p className="mt-4 max-w-[64ch] text-[16px] leading-[1.68] text-[#A7B3C7] lg:text-[17px]">
            High-performing organizations no longer separate human judgment from digital systems.
            Our operating philosophy connects leadership strategy, institutional intelligence,
            automated workflows, and disciplined execution into a single continuous loop.
          </p>
        </div>

        {/* Interactive 5-Stage Horizontal Flow Diagram */}
        <div
          role="tablist"
          aria-label="Intelligent enterprise operating stages"
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0"
        >
          {VISION_STAGES.map((stage, idx) => {
            const active = stage.id === activeStage.id;
            const isLast = idx === VISION_STAGES.length - 1;
            return (
              <div key={stage.id} className="flex flex-1 items-center">
                <button
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(stage.id)}
                  className={`flex h-full w-full flex-col items-start rounded-[14px] border p-5 text-left transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border-[#3478F6] bg-[#17243A]'
                      : 'border-[#26354B] bg-[#0B1220]/70 hover:border-[#75A7FF]/45 hover:bg-[#17243A]/55'
                  }`}
                >
                  <span
                    className={`font-mono text-[12px] tabular-nums ${
                      active ? 'text-[#75A7FF]' : 'text-[#A7B3C7]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="mt-2 font-display text-[19px] font-semibold text-[#F8FAFC] whitespace-nowrap">
                    {stage.name}
                  </span>
                </button>
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex w-8 shrink-0 items-center justify-center text-[#26354B]"
                  >
                    <ArrowRight className="h-4 w-4 text-[#75A7FF]/55" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Stage Architecture Detail Panel */}
        <div
          role="tabpanel"
          className="mt-8 rounded-[20px] border border-[#26354B] bg-[#0B1220] p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] text-[#75A7FF] tabular-nums">
                Layer {activeStage.step} · {activeStage.name}
              </p>
              <h3 className="mt-3 font-display text-[24px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#F8FAFC] sm:text-[28px] vx-balance">
                {activeStage.headline}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#A7B3C7]">
                {activeStage.description}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6 border-t border-[#26354B] pt-8 sm:grid-cols-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="text-[12px] font-medium text-[#A7B3C7]">Human Leadership</p>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#F8FAFC]">
                  {activeStage.humanRole}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-medium text-[#75A7FF]">AI &amp; Systems Layer</p>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#F8FAFC]">
                  {activeStage.aiRole}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-medium text-[#A7B3C7]">Tangible Output</p>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#F8FAFC]">
                  {activeStage.systemOutput}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
