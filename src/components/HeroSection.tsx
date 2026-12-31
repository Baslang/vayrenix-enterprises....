import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/homepageData';

interface HeroSectionProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
  onExploreServices: () => void;
}

export function HeroSection({ onOpenInquiry, onExploreServices }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#0B1220] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle radial Electric Blue illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 58% at 72% 28%, rgba(52, 120, 246, 0.14) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
        }}
      />

      {/* Restrained architectural grid on larger screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block vx-grid-pattern opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 55% 40%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 55% 40%, black 20%, transparent 90%)',
        }}
      />

      <div className="relative z-10 vx-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.04em] text-[#75A7FF]">
              AI-Native Enterprise <span aria-hidden="true" className="mx-2 text-[#26354B]">|</span> Intelligence. Innovation. Execution.
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[38px] font-bold leading-[1.04] tracking-[-0.03em] text-[#F8FAFC] sm:text-[52px] lg:text-[64px] vx-balance"
            >
              Building the Intelligent Enterprise.
            </h1>

            <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.68] text-[#A7B3C7] sm:text-[17px] lg:text-[18px]">
              We combine artificial intelligence, creative innovation, and intelligent systems to
              help businesses build smarter, operate better, and scale beyond limitations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry('General Conversation', 'Start a Conversation')}
                className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#101A2B]/80 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Right Architectural Infrastructure Visualization */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/11] lg:aspect-[5/4] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Abstract architectural visualization of interconnected enterprise infrastructure in deep navy glass and restrained sapphire light"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(circle at 65% 35%, rgba(52,120,246,0.22), transparent 62%), linear-gradient(145deg, #0B1220 0%, #17243A 100%)',
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-transparent to-[#0B1220]/20"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#26354B]/70 bg-[#0B1220]/65 px-5 py-3.5 backdrop-blur-sm text-[12px] text-[#A7B3C7]">
                <span className="text-[#F8FAFC] font-medium">Enterprise Infrastructure Model</span>
                <span className="tabular-nums">Strategy · AI · Systems</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
