import { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Sparkles,
  Award,
  ShieldCheck,
  RefreshCw,
  Compass,
} from 'lucide-react';
import {
  ABOUT_ASSETS,
  ENTERPRISE_NODES,
  CORE_VALUES,
  type CoreValueItem,
} from '../../data/aboutPageData';

interface AboutEnterpriseAndValuesProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

const VALUE_ICONS: Record<CoreValueItem['icon'], typeof Cpu> = {
  cpu: Cpu,
  sparkles: Sparkles,
  award: Award,
  checkShield: ShieldCheck,
  refresh: RefreshCw,
  compass: Compass,
};

export function AboutEnterpriseAndValues({ onOpenInquiry }: AboutEnterpriseAndValuesProps) {
  const [selectedNodeId, setSelectedNodeId] = useState(ENTERPRISE_NODES[0].id);
  const [futureImgError, setFutureImgError] = useState(false);

  const activeNode =
    ENTERPRISE_NODES.find((node) => node.id === selectedNodeId) ?? ENTERPRISE_NODES[0];

  const governanceNodes = ENTERPRISE_NODES.filter((n) => n.layer === 'governance');
  const operationsNodes = ENTERPRISE_NODES.filter((n) => n.layer === 'operations');
  const intelligenceNodes = ENTERPRISE_NODES.filter((n) => n.layer === 'intelligence');

  const renderNodeButton = (node: (typeof ENTERPRISE_NODES)[number]) => {
    const selected = node.id === activeNode.id;
    const connected = activeNode.connectsTo.includes(node.label);

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedNodeId(node.id)}
        aria-pressed={selected}
        className={`flex flex-col items-start rounded-[12px] border p-4 sm:p-5 text-left transition-colors duration-150 cursor-pointer w-full ${
          selected
            ? 'border-[#3478F6] bg-[#17243A]'
            : connected
              ? 'border-[#75A7FF]/45 bg-[#101A2B]'
              : 'border-[#26354B] bg-[#0B1220] hover:border-[#75A7FF]/40 hover:bg-[#101A2B]'
        }`}
      >
        <p
          className={`font-display text-[16px] font-semibold leading-[1.3] ${
            selected ? 'text-[#F8FAFC]' : connected ? 'text-[#F8FAFC]' : 'text-[#A7B3C7]'
          }`}
        >
          {node.label}
        </p>
        <p className="mt-1 text-[12px] text-[#75A7FF]/85">{node.shortRole}</p>
      </button>
    );
  };

  return (
    <>
      {/* Section 7: The Intelligent Enterprise (#0B1220) */}
      <section
        id="about-enterprise"
        aria-labelledby="enterprise-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#75A7FF]">The Intelligent Enterprise</p>
              <h2
                id="enterprise-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[44px] vx-balance"
              >
                We See the Enterprise as a Connected Intelligence System.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3 text-[15px] leading-[1.68] text-[#A7B3C7]">
              <p>
                Rather than viewing business operations as isolated departments, we see an
                opportunity to connect strategy, creativity, sales, operations, customer experience,
                and business intelligence through coordinated systems.
              </p>
              <p>
                Our long-term direction explores how AI agents, human teams, digital platforms, and
                automated workflows can work together within a structured enterprise environment.
              </p>
            </div>
          </div>

          {/* Interactive Enterprise Architecture Diagram (All 8 Required Components) */}
          <div className="mt-12 rounded-[20px] border border-[#26354B] bg-[#101A2B]/65 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26354B] pb-4 text-[12px] text-[#A7B3C7]">
              <span className="font-medium text-[#F8FAFC]">
                Connected Enterprise Architecture Model
              </span>
              <span>Select any layer to inspect relationships</span>
            </div>

            <div className="mt-7 space-y-6">
              {/* Layer 1: Leadership & Oversight */}
              <div>
                <p className="mb-3 text-[12px] font-medium text-[#A7B3C7]">
                  Direction &amp; Governance Layer
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {governanceNodes.map(renderNodeButton)}
                </div>
              </div>

              <div aria-hidden="true" className="h-px w-full bg-[#26354B]" />

              {/* Layer 2: Operational Functions */}
              <div>
                <p className="mb-3 text-[12px] font-medium text-[#A7B3C7]">
                  Core Enterprise Functions
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {operationsNodes.map(renderNodeButton)}
                </div>
              </div>

              <div aria-hidden="true" className="h-px w-full bg-[#26354B]" />

              {/* Layer 3: Intelligence & Automation Foundation */}
              <div>
                <p className="mb-3 text-[12px] font-medium text-[#A7B3C7]">
                  Intelligence &amp; Automation Foundation
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {intelligenceNodes.map(renderNodeButton)}
                </div>
              </div>
            </div>

            {/* Detail Inspection Footer */}
            <div className="mt-8 rounded-[14px] border border-[#26354B] bg-[#0B1220] p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-baseline">
                <div className="lg:col-span-4">
                  <p className="text-[12px] text-[#75A7FF]">{activeNode.shortRole}</p>
                  <h3 className="mt-1 font-display text-[20px] font-semibold text-[#F8FAFC]">
                    {activeNode.label}
                  </h3>
                </div>
                <p className="lg:col-span-5 text-[14px] leading-[1.65] text-[#A7B3C7]">
                  {activeNode.description}
                </p>
                <div className="lg:col-span-3">
                  <p className="text-[12px] font-medium text-[#A7B3C7]">Primary Connections</p>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#F8FAFC]">
                    {activeNode.connectsTo.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-[70ch] text-[15px] leading-[1.68] text-[#A7B3C7]">
            This philosophy informs how we approach creative work, digital solutions, business
            automation, and the development of intelligent operating systems.
          </p>
        </div>
      </section>

      {/* Section 8: Our Core Values (#F2F5FA Ice White Contrast) */}
      <section
        id="about-values"
        aria-labelledby="values-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32"
      >
        <div className="vx-container">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#3478F6]">Our Core Values</p>
            <h2
              id="values-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[38px] lg:text-[44px] vx-balance"
            >
              The Principles Behind Everything We Build.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => {
              const Icon = VALUE_ICONS[value.icon];
              return (
                <div
                  key={value.id}
                  className="rounded-[16px] border border-[#DCE3ED] bg-[#FFFFFF] p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DCE3ED] bg-[#F2F5FA] text-[#3478F6]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[22px] font-semibold tracking-[-0.015em] text-[#101828]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475467]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 9: Our Approach to the Future (#0B1220) */}
      <section
        aria-labelledby="future-heading"
        className="relative overflow-hidden bg-[#0B1220] py-24 sm:py-28 lg:py-36"
      >
        {/* Layered digital infrastructure background */}
        {!futureImgError && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.34]">
            <img
              src={ABOUT_ASSETS.futureInfrastructure}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setFutureImgError(true)}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/78 to-[#0B1220]/55" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220] via-transparent to-[#101A2B]" />
          </div>
        )}

        <div className="relative z-10 vx-container">
          <div className="max-w-[740px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">Our Approach to the Future</p>
            <h2
              id="future-heading"
              className="mt-4 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[42px] lg:text-[48px] vx-balance"
            >
              We Are Not Simply Adapting to the Future. We Are Building Toward It.
            </h2>

            <div className="mt-7 space-y-5 text-[16px] leading-[1.72] text-[#A7B3C7] lg:text-[17px]">
              <p>
                VAYRENIX is committed to exploring new possibilities at the intersection of
                artificial intelligence, creative innovation, digital products, and intelligent
                business operations.
              </p>
              <p>
                Our long-term ambition is to develop increasingly connected systems that help
                organizations move from fragmented processes toward coordinated, intelligent, and
                scalable operations.
              </p>
              <p className="text-[#F8FAFC]">
                We approach this future with curiosity, discipline, and a commitment to practical
                implementation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Closing Section (#101A2B) */}
      <section
        aria-labelledby="about-closing-heading"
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
          <p className="text-[13px] font-medium text-[#75A7FF]">Connect With Us</p>
          <h2
            id="about-closing-heading"
            className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[44px] lg:text-[50px] vx-balance"
          >
            The Next Generation of Business Will Be Built by Those Who Think Differently.
          </h2>
          <p className="mx-auto mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
            At VAYRENIX ENTERPRISES, we are bringing creativity, intelligence, technology, and
            execution together to help build what comes next. If you share our ambition to create
            better systems, stronger businesses, and more meaningful digital experiences, we would
            welcome the opportunity to connect.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                onOpenInquiry('Digital Strategy & Transformation', 'Work With VAYRENIX')
              }
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#2967DB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Work With VAYRENIX</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInquiry('General Conversation', 'Start a Conversation')}
              className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220]/70 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
