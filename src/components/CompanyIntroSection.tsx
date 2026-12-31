import { useState } from 'react';
import { INTRO_IMAGE } from '../data/homepageData';

export function CompanyIntroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-labelledby="intro-heading"
      className="relative w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-28"
    >
      <div className="vx-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Narrative Column */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#75A7FF]">Who We Are</p>
            <h2
              id="intro-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              Beyond Traditional Business. Into Intelligent Systems.
            </h2>
            <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
              VAYRENIX ENTERPRISES brings together creative expertise, intelligent automation,
              digital innovation, and strategic execution to help businesses evolve into more
              capable, connected, and future-ready organizations.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#26354B] pt-8 sm:grid-cols-2">
              <div>
                <p className="font-display text-[17px] font-semibold text-[#F8FAFC]">
                  Human Expertise
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                  Strategic judgment, brand intuition, and executive accountability leading every
                  engagement.
                </p>
              </div>
              <div>
                <p className="font-display text-[17px] font-semibold text-[#F8FAFC]">
                  Intelligent Infrastructure
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                  Practical automation and connected systems designed to scale operations calmly.
                </p>
              </div>
            </div>
          </div>

          {/* Connected Systems Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#0B1220] aspect-[4/3]">
              {!imageError ? (
                <img
                  src={INTRO_IMAGE}
                  alt="Interlocking dark anodized aluminum blocks and blue optical glass representing connected enterprise systems"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 50%, rgba(117,167,255,0.16), transparent 65%), linear-gradient(135deg, #101A2B, #17243A)',
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B1220]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
