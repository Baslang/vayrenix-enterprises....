import { useState } from 'react';
import { ArrowRight, Layers, ShieldCheck, Workflow, LineChart } from 'lucide-react';
import { SolutionsSection } from '../SolutionsSection';
import { EnterpriseVisionSection } from '../EnterpriseVisionSection';

interface SolutionsPageProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
  onExploreServices: () => void;
}

const SOLUTIONS_HERO_IMG = '/src/assets/images/work_automation_system_1798674637781.jpg';

const READINESS_TIERS = [
  {
    index: '01',
    title: 'Custom Architecture Blueprints',
    status: 'Scoped per organization',
    detail:
      'Every automation workflow, AI agent pipeline, and internal system is architected specifically around your tools, team permissions, and data boundaries.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Working Prototypes & Validation',
    status: 'Iterative review',
    detail:
      'High-impact flows are tested in supervised pilot configurations before broad rollout so teams confirm reliability and clarity early.',
    icon: Workflow,
  },
  {
    index: '03',
    title: 'Human Oversight & Accountability',
    status: 'Built-in governance',
    detail:
      'Clear approval gates, documented decision logic, and role-based access ensure technology supports human leadership rather than bypassing it.',
    icon: ShieldCheck,
  },
  {
    index: '04',
    title: 'Measured Performance Review',
    status: 'Continuous improvement',
    detail:
      'Once deployed, operational metrics reveal bottlenecks and guide practical refinements over time without unnecessary complexity.',
    icon: LineChart,
  },
];

export function SolutionsPage({ onOpenInquiry, onExploreServices }: SolutionsPageProps) {
  const [heroError, setHeroError] = useState(false);

  return (
    <>
      {/* Solutions Hero (#0B1220) */}
      <section
        id="solutions-top"
        aria-labelledby="solutions-hero-heading"
        className="relative overflow-hidden bg-[#0B1220] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 vx-ambient-hero" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block vx-grid-pattern opacity-55"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 75% at 52% 40%, black 22%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 52% 40%, black 22%, transparent 90%)',
          }}
        />

        <div className="relative z-10 vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.04em] text-[#75A7FF]">
                Enterprise Solutions
              </p>
              <h1
                id="solutions-hero-heading"
                className="mt-5 font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] sm:text-[48px] lg:text-[60px] vx-balance"
              >
                Intelligent Systems Designed Around Real Operations.
              </h1>
              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] sm:text-[17px]">
                We architect connected AI workflows, digital operations hubs, and custom software
                solutions tailored to how your business actually operates—clearly scoped as custom
                engagements and prototypes rather than unfinished off-the-shelf software.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#solutions" className="vx-btn-primary">
                  <span>Discover Our Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry('Custom Technology Solutions', 'Discuss Your Requirements')
                  }
                  className="vx-btn-secondary"
                >
                  Discuss a Solution
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/11] lg:aspect-[5/4]">
                {!heroError ? (
                  <>
                    <img
                      src={SOLUTIONS_HERO_IMG}
                      alt="Layered dark smoked glass prisms guiding parallel blue light beams representing intelligent workflow routing"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroError(true)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-transparent to-[#0B1220]/15"
                    />
                  </>
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 60% 35%, rgba(52,120,246,0.2), transparent 62%), linear-gradient(145deg, #0B1220, #17243A)',
                    }}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#26354B]/70 bg-[#0B1220]/72 px-5 py-3.5 backdrop-blur-sm text-[12px] text-[#7F8EA6]">
                  <span className="font-medium text-[#F8FAFC]">Tailored System Architecture</span>
                  <span>06 Solution Domains</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Connected Operating Model (#101A2B) */}
      <EnterpriseVisionSection />

      {/* Interactive 6-Domain Blueprint Explorer (#0B1220) */}
      <SolutionsSection />

      {/* Implementation Readiness & Governance (#F2F5FA Ice White Contrast) */}
      <section
        aria-labelledby="readiness-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-medium text-[#3478F6]">
              Readiness &amp; Governance
            </p>
            <h2
              id="readiness-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              Built With Transparency, Oversight, and Practical Scope.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.index}
                  className="flex flex-col justify-between rounded-[16px] border border-[#DCE3ED] bg-[#FFFFFF] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DCE3ED] bg-[#F2F5FA] text-[#3478F6]">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[12px] text-[#7F8EA6] tabular-nums">
                        {tier.index}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[19px] font-semibold leading-[1.28] text-[#101828]">
                      {tier.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#475467]">
                      {tier.detail}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-[#DCE3ED] pt-4 text-[12px] font-medium text-[#3478F6]">
                    {tier.status}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Solutions CTA (#101A2B) */}
      <section
        aria-labelledby="solutions-cta-heading"
        className="relative overflow-hidden bg-[#101A2B] border-t border-[#26354B] py-24 sm:py-28 lg:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 vx-ambient-cta" />
        <div className="relative z-10 mx-auto max-w-[880px] px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[13px] font-medium text-[#75A7FF]">Start With Discovery</p>
          <h2
            id="solutions-cta-heading"
            className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[44px] lg:text-[50px] vx-balance"
          >
            Ready to Architect a More Intelligent Operation?
          </h2>
          <p className="mx-auto mt-6 max-w-[58ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
            Share the workflow bottleneck, product goal, or operational challenge you want to solve.
            We will help define the right path forward.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                onOpenInquiry('Custom Technology Solutions', 'Start a Conversation')
              }
              className="vx-btn-primary"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={onExploreServices} className="vx-btn-secondary">
              Explore Our Services
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
