import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SOLUTIONS } from '../data/homepageData';

export function SolutionsSection() {
  const [selectedId, setSelectedId] = useState(SOLUTIONS[0].id);
  const activeSolution = SOLUTIONS.find((item) => item.id === selectedId) ?? SOLUTIONS[0];

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
    >
      <div className="vx-container">
        <div className="max-w-[720px]">
          <p className="text-[13px] font-medium text-[#75A7FF]">Solutions &amp; Innovation</p>
          <h2
            id="solutions-heading"
            className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
          >
            Designed to Solve. Built to Scale.
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-[#A7B3C7]">
            Explore the custom system architectures and future-facing workflows we design around
            each client&apos;s real operating requirements—scoped and built bespoke rather than sold
            as unfinished off-the-shelf software.
          </p>
        </div>

        {/* Split-Screen Interactive Blueprint Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Solution Selector */}
          <div
            role="tablist"
            aria-label="Intelligent solution domains"
            className="lg:col-span-5 flex flex-col divide-y divide-[#26354B] border-y border-[#26354B]"
          >
            {SOLUTIONS.map((solution) => {
              const selected = solution.id === activeSolution.id;
              return (
                <button
                  key={solution.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setSelectedId(solution.id)}
                  className={`group flex w-full items-center justify-between gap-4 py-4 px-4 text-left transition-colors duration-150 cursor-pointer ${
                    selected ? 'bg-[#17243A]' : 'hover:bg-[#101A2B]'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`font-display text-[17px] font-semibold transition-colors ${
                        selected ? 'text-[#F8FAFC]' : 'text-[#A7B3C7] group-hover:text-[#F8FAFC]'
                      }`}
                    >
                      {solution.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#75A7FF]/85">
                      {solution.readinessLabel}
                    </p>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                      selected
                        ? 'translate-x-0.5 text-[#75A7FF]'
                        : 'text-[#26354B] group-hover:text-[#A7B3C7]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Dashboard-Inspired Architecture Schematic */}
          <div
            role="tabpanel"
            className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B]"
          >
            <div className="border-b border-[#26354B] px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 bg-[#17243A]/50">
              <div>
                <h3 className="font-display text-[20px] font-semibold text-[#F8FAFC]">
                  {activeSolution.schematicTitle}
                </h3>
                <p className="mt-1 text-[12px] text-[#A7B3C7]">
                  {activeSolution.schematicNote}
                </p>
              </div>
              <span className="text-[12px] font-medium text-[#75A7FF]">
                {activeSolution.readinessLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 gap-8">
              <p className="text-[15px] leading-[1.68] text-[#A7B3C7]">
                {activeSolution.summary}
              </p>

              {/* Key Architectural Attributes */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {activeSolution.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[12px] border border-[#26354B] bg-[#0B1220] p-4"
                  >
                    <p className="text-[12px] text-[#A7B3C7]">{metric.label}</p>
                    <p className="mt-1.5 font-display text-[18px] font-semibold text-[#F8FAFC] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[12px] text-[#A7B3C7]">{metric.context}</p>
                  </div>
                ))}
              </div>

              {/* Execution Sequence Lanes */}
              <div className="divide-y divide-[#26354B] border-y border-[#26354B]">
                {activeSolution.lanes.map((lane) => (
                  <div
                    key={lane.stage}
                    className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[12px] text-[#75A7FF] tabular-nums">
                        {lane.stage}
                      </span>
                      <p className="mt-0.5 text-[14px] text-[#F8FAFC]">{lane.detail}</p>
                    </div>
                    <span className="text-[12px] font-medium text-[#A7B3C7] shrink-0">
                      {lane.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
