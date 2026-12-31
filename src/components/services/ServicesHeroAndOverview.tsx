import { useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { SERVICES_ASSETS, SERVICES_OVERVIEW } from '../../data/servicesPageData';

interface ServicesHeroAndOverviewProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

export function ServicesHeroAndOverview({ onOpenInquiry }: ServicesHeroAndOverviewProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <>
      {/* Section 1: Services Hero */}
      <section
        id="services-top"
        aria-labelledby="services-hero-heading"
        className="relative overflow-hidden bg-[#0B1220] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 68% 58% at 75% 24%, rgba(52, 120, 246, 0.14) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
          }}
        />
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
                Our Services &amp; Capabilities
              </p>

              <h1
                id="services-hero-heading"
                className="mt-5 font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] sm:text-[48px] lg:text-[60px] vx-balance"
              >
                We Build the Ideas, Designs, and Intelligent Systems That Move Businesses Forward.
              </h1>

              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] sm:text-[17px]">
                At VAYRENIX ENTERPRISES, we combine creative excellence, digital innovation, and
                intelligent technology to help businesses transform ideas into meaningful outcomes.
                From compelling brand experiences to AI-powered operations, we deliver solutions
                designed to create value, improve performance, and unlock new opportunities.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#services-overview"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('General Conversation', 'Start a Project')}
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#101A2B]/80 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start a Project
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/11] lg:aspect-[5/4]">
                {!heroImgError ? (
                  <img
                    src={SERVICES_ASSETS.heroConstellation}
                    alt="Eight interconnected smoked glass enterprise modules linked by fine sapphire optical channels"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 60% 35%, rgba(52,120,246,0.22), transparent 62%), linear-gradient(145deg, #0B1220, #17243A)',
                    }}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#26354B]/70 bg-[#0B1220]/70 px-5 py-3.5 backdrop-blur-sm text-[12px] text-[#A7B3C7]">
                  <span className="font-medium text-[#F8FAFC]">Connected Capability Model</span>
                  <span className="tabular-nums">08 Core Disciplines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Services Overview (8 Connected Core Services, 4×2 Balanced Grid) */}
      <section
        id="services-overview"
        aria-labelledby="services-overview-heading"
        className="relative w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-28 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[700px]">
              <p className="text-[13px] font-medium text-[#75A7FF]">Services Overview</p>
              <h2
                id="services-overview-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
              >
                One Enterprise. Multiple Capabilities. Connected by Innovation.
              </h2>
            </div>
            <p className="max-w-[46ch] text-[15px] leading-[1.68] text-[#A7B3C7]">
              Modern businesses need more than isolated services. They need the right combination
              of creativity, technology, strategy, and execution. VAYRENIX brings these capabilities
              together to help organizations build stronger brands, better digital experiences,
              smarter workflows, and sustainable growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_OVERVIEW.map((item) => (
              <a
                key={item.id}
                href={item.targetHref}
                className="group flex flex-col justify-between rounded-[16px] border border-[#26354B] bg-[#0B1220]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#75A7FF]/55 hover:bg-[#17243A]/75"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] text-[#75A7FF] tabular-nums">
                      {item.index}
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 text-[#A7B3C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#75A7FF]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.28] text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                    {item.summary}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
