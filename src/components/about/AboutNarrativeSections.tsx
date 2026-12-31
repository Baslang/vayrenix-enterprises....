import { useState } from 'react';
import { ArrowRight, Users, Compass, Target, ShieldCheck } from 'lucide-react';
import {
  ABOUT_ASSETS,
  STORY_EVOLUTION,
  PHILOSOPHY_PRINCIPLES,
  type PhilosophyPrinciple,
} from '../../data/aboutPageData';

interface AboutNarrativeSectionsProps {
  onDiscoverServices: () => void;
}

const PRINCIPLE_ICONS: Record<PhilosophyPrinciple['icon'], typeof Users> = {
  users: Users,
  compass: Compass,
  target: Target,
  shield: ShieldCheck,
};

export function AboutNarrativeSections({ onDiscoverServices }: AboutNarrativeSectionsProps) {
  const [heroError, setHeroError] = useState(false);
  const [missionError, setMissionError] = useState(false);
  const [visionError, setVisionError] = useState(false);

  return (
    <>
      {/* Section 2: About Hero */}
      <section
        id="about-top"
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-[#0B1220] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 68% 58% at 75% 22%, rgba(52, 120, 246, 0.14) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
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
                Who We Are
              </p>

              <h1
                id="about-hero-heading"
                className="mt-5 font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] sm:text-[48px] lg:text-[60px] vx-balance"
              >
                We Are Building a More Intelligent Way to Create, Operate, and Grow.
              </h1>

              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] sm:text-[17px]">
                VAYRENIX ENTERPRISES is an innovation-driven company bringing together human
                expertise, artificial intelligence, creative thinking, and intelligent systems to
                help businesses navigate the next era of digital transformation.
              </p>

              <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.68] text-[#F8FAFC]/88">
                We believe the future belongs to organizations that combine imagination with
                intelligence, strategy with execution, and technology with human purpose.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#about-vision"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Vision</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onDiscoverServices}
                  className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#101A2B]/80 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Discover What We Do
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/11] lg:aspect-[5/4]">
                {!heroError ? (
                  <>
                    <img
                      src={ABOUT_ASSETS.heroIntelligence}
                      alt="Sculptural dark midnight navy architectural form intersecting layered smoked glass planes with subtle blue reflections"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroError(true)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-[#0B1220]/25 to-[#0B1220]/15"
                    />
                  </>
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 60% 35%, rgba(52,120,246,0.22), transparent 62%), linear-gradient(145deg, #0B1220, #17243A)',
                    }}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#26354B]/70 bg-[#0B1220]/72 px-5 py-3.5 backdrop-blur-sm text-[12px] text-[#A7B3C7]">
                  <span className="font-medium text-[#F8FAFC]">Human Purpose · Digital Systems</span>
                  <span>VAYRENIX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Story (#101A2B) */}
      <section
        id="about-story"
        aria-labelledby="story-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#75A7FF]">Our Story</p>
              <h2
                id="story-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
              >
                Born From a Different Way of Thinking About Business.
              </h2>

              <div className="mt-7 space-y-5 max-w-[62ch] text-[16px] leading-[1.72] text-[#A7B3C7]">
                <p>
                  VAYRENIX ENTERPRISES was conceived around a fundamental belief: businesses can
                  become more capable, more connected, and more intelligent when creativity,
                  technology, and strategic execution work together.
                </p>
                <p>
                  As digital technologies continue to evolve, we see an opportunity to move beyond
                  disconnected services and repetitive processes toward integrated systems that help
                  organizations create value, operate efficiently, and pursue greater possibilities.
                </p>
                <p>
                  Our approach brings together creative development, digital product thinking,
                  intelligent automation, and business systems under one enterprise vision.
                </p>
                <p className="text-[#F8FAFC]">
                  We are building toward a future where human leadership and artificial intelligence
                  collaborate to transform ideas into meaningful outcomes.
                </p>
              </div>
            </div>

            {/* Conceptual Evolution Diagram (Zero invented dates or milestones) */}
            <div className="lg:col-span-6 rounded-[20px] border border-[#26354B] bg-[#0B1220] p-7 sm:p-9">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#26354B] pb-4">
                <h3 className="font-display text-[19px] font-semibold text-[#F8FAFC]">
                  Evolution of Our Model
                </h3>
                <span className="text-[12px] text-[#75A7FF]">Conceptual Progression</span>
              </div>

              <div className="relative mt-6 space-y-6">
                <div
                  aria-hidden="true"
                  className="absolute left-[17px] top-3 bottom-3 w-px bg-[#26354B]"
                />
                {STORY_EVOLUTION.map((stage) => (
                  <div key={stage.index} className="relative flex items-start gap-5">
                    <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#26354B] bg-[#101A2B] font-mono text-[12px] text-[#75A7FF] tabular-nums">
                      {stage.index}
                    </span>
                    <div className="pt-0.5">
                      <p className="font-display text-[18px] font-semibold text-[#F8FAFC]">
                        {stage.label}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Mission (#F2F5FA Ice White Contrast) */}
      <section
        id="about-mission"
        aria-labelledby="mission-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#3478F6]">Our Mission</p>
              <h2
                id="mission-heading"
                className="mt-3 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#101828] sm:text-[42px] lg:text-[48px] vx-balance"
              >
                Our Mission Is to Turn Possibility Into{' '}
                <span className="text-[#3478F6]">Practical Intelligence.</span>
              </h2>
              <div className="mt-7 max-w-[60ch] space-y-4 text-[16px] leading-[1.72] text-[#475467] lg:text-[17px]">
                <p>
                  Our mission is to help businesses and organizations unlock their potential through
                  creative innovation, intelligent technology, and purposeful execution.
                </p>
                <p>
                  We aim to develop solutions that improve how people communicate, design, build,
                  operate, and grow by combining human expertise with the power of emerging digital
                  systems.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[20px] border border-[#DCE3ED] bg-[#FFFFFF] aspect-[4/3]">
                {!missionError ? (
                  <img
                    src={ABOUT_ASSETS.missionGeometry}
                    alt="Interlocking frosted optical glass blocks and a subtle blue tinted prism resting on an ice-white studio surface"
                    referrerPolicy="no-referrer"
                    onError={() => setMissionError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#F2F5FA] to-[#DCE3ED]" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Our Vision (#0B1220) */}
      <section
        id="about-vision"
        aria-labelledby="about-vision-heading"
        className="relative w-full bg-[#0B1220] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#75A7FF]">Our Vision</p>
              <h2
                id="about-vision-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[46px] vx-balance"
              >
                A Future Where Every Business Can Operate With Greater Intelligence.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4 text-[15px] leading-[1.7] text-[#A7B3C7]">
              <p>
                Our vision is to contribute to a new generation of intelligent enterprises where
                human leadership, AI systems, connected workflows, and digital infrastructure work
                together to create more adaptive, capable, and future-ready organizations.
              </p>
              <p>
                We envision a world where technology does more than simplify individual tasks. It
                helps businesses rethink their operations, expand their capabilities, and create
                opportunities that were previously difficult to achieve.
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/9] max-h-[500px] w-full">
            {!visionError ? (
              <img
                src={ABOUT_ASSETS.visionEnvironment}
                alt="Architectural perspective of interconnected smoked glass enterprise terraces receding toward a calm blue horizon"
                referrerPolicy="no-referrer"
                onError={() => setVisionError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 60%, rgba(52,120,246,0.2), transparent 65%), #101A2B',
                }}
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 6: Our Philosophy (#101A2B) */}
      <section
        id="about-philosophy"
        aria-labelledby="philosophy-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#75A7FF]">Our Philosophy</p>
              <h2
                id="philosophy-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[42px] vx-balance"
              >
                Technology Should Amplify Human Capability.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 max-w-[62ch] text-[16px] leading-[1.7] text-[#A7B3C7]">
              <p>
                At VAYRENIX, we believe technology is most valuable when it strengthens human
                thinking, creativity, judgment, and execution.
              </p>
              <p>
                Artificial intelligence should not simply be introduced for the sake of innovation.
                It should be applied thoughtfully to solve real problems, support meaningful work,
                improve decision-making, and create measurable value.
              </p>
              <p className="text-[#F8FAFC]">
                We believe in building systems that are intelligent, useful, structured, and
                accountable.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PHILOSOPHY_PRINCIPLES.map((principle) => {
              const Icon = PRINCIPLE_ICONS[principle.icon];
              return (
                <div
                  key={principle.id}
                  className="rounded-[16px] border border-[#26354B] bg-[#0B1220] p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#26354B] bg-[#101A2B] text-[#75A7FF]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[12px] text-[#A7B3C7] tabular-nums">
                      {principle.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[21px] font-semibold tracking-[-0.01em] text-[#F8FAFC]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A7B3C7]">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
