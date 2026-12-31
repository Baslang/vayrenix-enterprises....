import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SERVICES_ASSETS,
  GRAPHIC_SERVICES,
  BRAND_SERVICES,
  UIUX_SERVICES,
  AUTOMATION_SERVICES,
  AUTOMATION_NODES,
  MARKETING_SERVICES,
  GROWTH_LOOP,
  CONTENT_SERVICES,
  BI_SERVICES,
} from '../../data/servicesPageData';

interface ServiceShowcaseSectionsProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

function ServiceImageFrame({
  src,
  alt,
  captionLeft,
  captionRight,
  light = false,
}: {
  src: string;
  alt: string;
  captionLeft: string;
  captionRight: string;
  light?: boolean;
}) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`overflow-hidden rounded-[20px] border ${
        light ? 'border-[#DCE3ED] bg-[#FFFFFF]' : 'border-[#26354B] bg-[#101A2B]'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {!errored ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: light
                ? 'linear-gradient(145deg, #F2F5FA, #DCE3ED)'
                : 'radial-gradient(circle at 60% 35%, rgba(52,120,246,0.18), transparent 62%), linear-gradient(145deg, #0B1220, #17243A)',
            }}
          />
        )}
      </div>
      <div
        className={`flex items-center justify-between gap-4 border-t px-5 py-3.5 text-[12px] ${
          light
            ? 'border-[#DCE3ED] bg-[#FFFFFF] text-[#475467]'
            : 'border-[#26354B] bg-[#0B1220]/70 text-[#A7B3C7]'
        }`}
      >
        <span className={`font-medium ${light ? 'text-[#101828]' : 'text-[#F8FAFC]'}`}>
          {captionLeft}
        </span>
        <span>{captionRight}</span>
      </div>
    </div>
  );
}

export function ServiceShowcaseSections({ onOpenInquiry }: ServiceShowcaseSectionsProps) {
  const [activeNodeId, setActiveNodeId] = useState(AUTOMATION_NODES[0].id);
  const activeNode =
    AUTOMATION_NODES.find((node) => node.id === activeNodeId) ?? AUTOMATION_NODES[0];

  return (
    <>
      {/* Section 3: Graphic & Visual Design (#0B1220) */}
      <section
        id="service-graphic"
        aria-labelledby="graphic-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#75A7FF]">
                01 · Graphic &amp; Visual Design
              </p>
              <h2
                id="graphic-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Visual Communication That Makes Brands Impossible to Ignore.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#A7B3C7]">
                We create compelling visual experiences that communicate your message, strengthen
                your brand identity, and capture the attention of your audience. From marketing
                materials to digital campaigns, every design is developed with purpose, clarity, and
                visual excellence.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#26354B] pt-6 sm:grid-cols-2 text-[14px] text-[#F8FAFC]">
                {GRAPHIC_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#75A7FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#26354B] pt-5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                <span className="font-medium text-[#F8FAFC]">Deliverables:</span> Professional
                design assets, print-ready files, digital formats, and editable source files when
                agreed.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry('Graphic & Visual Design', 'Let’s Create Something Exceptional')
                  }
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
                >
                  <span>Let&apos;s Create Something Exceptional</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceImageFrame
                src={SERVICES_ASSETS.graphicMockups}
                alt="Editorial overhead portfolio mockup of matte dark navy brochures, architectural posters, and graphic spreads"
                captionLeft="Editorial Campaign & Print Suite"
                captionRight="Print · Digital · Decks"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Brand & Product Design (#101A2B) */}
      <section
        id="service-brand"
        aria-labelledby="brand-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <ServiceImageFrame
                src={SERVICES_ASSETS.brandPackaging}
                alt="Luxury midnight navy presentation box, smoked glass vessel, and embossed slate brand guideline book"
                captionLeft="Identity & Packaging Architecture"
                captionRight="Systems · Guidelines"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-[13px] font-medium text-[#75A7FF]">
                02 · Brand &amp; Product Design
              </p>
              <h2
                id="brand-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Build a Brand That Looks Distinct, Feels Credible, and Stands Apart.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#A7B3C7]">
                We help businesses transform ideas into memorable brand identities and thoughtfully
                designed products. Our approach combines strategic thinking, visual consistency, and
                purposeful design to create experiences customers recognize, trust, and connect
                with.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#26354B] pt-6 sm:grid-cols-2 text-[14px] text-[#F8FAFC]">
                {BRAND_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#75A7FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#26354B] pt-5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                <span className="font-medium text-[#F8FAFC]">Deliverables:</span> Brand identity
                assets, logo variations, brand guidelines, packaging artwork, and
                presentation-ready product visuals.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Brand & Product Design', 'Build Your Brand With Us')}
                  className="inline-flex items-center gap-2 rounded-[12px] border border-[#26354B] bg-[#17243A] px-6 py-3 text-[14px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#3478F6] cursor-pointer"
                >
                  <span>Build Your Brand With Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: UI/UX & Digital Product Development (#F2F5FA Ice White Contrast) */}
      <section
        id="service-uiux"
        aria-labelledby="uiux-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#3478F6]">
                03 · UI/UX &amp; Digital Product Development
              </p>
              <h2
                id="uiux-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Digital Experiences Designed Around People. Built for Performance.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#475467]">
                We design intuitive, visually engaging, and strategically structured digital
                experiences that help businesses connect with their users. From early product
                concepts to polished interfaces, we combine usability, modern design, and thoughtful
                interaction to create digital products that work beautifully.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#DCE3ED] pt-6 sm:grid-cols-2 text-[14px] text-[#101828]">
                {UIUX_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3478F6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#DCE3ED] pt-5 text-[14px] leading-[1.6] text-[#475467]">
                <span className="font-medium text-[#101828]">Deliverables:</span> User flows,
                wireframes, interface designs, interactive prototypes, and development-ready design
                specifications.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      'UI/UX & Digital Product Development',
                      'Let’s Design Your Digital Product'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
                >
                  <span>Let&apos;s Design Your Digital Product</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceImageFrame
                src={SERVICES_ASSETS.uiuxDevices}
                alt="Desktop monitor, tablet, and smartphone displaying coordinated dark navy and electric blue product interface grids"
                captionLeft="Responsive Product Interface System"
                captionRight="Web · Mobile · SaaS"
                light
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: AI Business Automation (#0B1220) */}
      <section
        id="service-automation"
        aria-labelledby="automation-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#75A7FF]">
                04 · AI Business Automation
              </p>
              <h2
                id="automation-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Turn Repetitive Work Into Intelligent, Connected Systems.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[16px] leading-[1.68] text-[#A7B3C7]">
              We help businesses simplify operations through intelligent automation, AI-powered
              workflows, and connected digital systems. Our goal is to reduce repetitive work,
              improve operational consistency, and give teams more time to focus on meaningful
              business activities.
            </p>
          </div>

          {/* Interactive Workflow Architecture Visualization */}
          <div className="mt-12 rounded-[20px] border border-[#26354B] bg-[#101A2B] p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="AI automation workflow layers"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0"
            >
              {AUTOMATION_NODES.map((node, index) => {
                const selected = node.id === activeNode.id;
                const isLast = index === AUTOMATION_NODES.length - 1;
                return (
                  <div key={node.id} className="flex flex-1 items-center">
                    <button
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveNodeId(node.id)}
                      className={`flex h-full w-full flex-col items-start rounded-[14px] border p-5 text-left transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#3478F6] bg-[#17243A]'
                          : 'border-[#26354B] bg-[#0B1220] hover:border-[#75A7FF]/45'
                      }`}
                    >
                      <span className="font-mono text-[12px] text-[#75A7FF] tabular-nums">
                        {node.step}
                      </span>
                      <span className="mt-2 font-display text-[17px] font-semibold text-[#F8FAFC]">
                        {node.label}
                      </span>
                      <span className="mt-1 text-[12px] text-[#A7B3C7]">{node.examples}</span>
                    </button>
                    {!isLast && (
                      <div aria-hidden="true" className="hidden lg:flex w-8 shrink-0 justify-center">
                        <ArrowRight className="h-4 w-4 text-[#75A7FF]/55" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-[#26354B] pt-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-[14px] font-medium text-[#75A7FF] shrink-0">
                {activeNode.step} · {activeNode.label}
              </p>
              <p className="max-w-[68ch] text-[15px] leading-[1.62] text-[#A7B3C7]">
                {activeNode.description}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <ul className="lg:col-span-8 grid grid-cols-1 gap-y-2.5 gap-x-6 sm:grid-cols-2 text-[14px] text-[#F8FAFC]">
              {AUTOMATION_SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#75A7FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-4 space-y-5 border-t border-[#26354B] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-[14px] leading-[1.6] text-[#A7B3C7]">
                <span className="font-medium text-[#F8FAFC]">Deliverables:</span> Workflow
                architecture, automation implementation, integrations, documentation, and testing
                based on project scope.
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry('AI Business Automation', 'Automate Your Business')}
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
              >
                <span>Automate Your Business</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: AI-Powered Marketing & Growth (#101A2B) */}
      <section
        id="service-marketing"
        aria-labelledby="marketing-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#75A7FF]">
                05 · AI-Powered Marketing &amp; Growth
              </p>
              <h2
                id="marketing-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Intelligent Marketing. Strategic Growth. Stronger Business Connections.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#A7B3C7]">
                We combine strategic marketing, intelligent research, creative production, and
                automation to help businesses reach the right audiences, communicate effectively,
                and build scalable growth systems.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#26354B] pt-6 sm:grid-cols-2 text-[14px] text-[#F8FAFC]">
                {MARKETING_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#75A7FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#26354B] pt-5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                <span className="font-medium text-[#F8FAFC]">Deliverables:</span> Campaign
                strategies, creative assets, research reports, marketing workflows, and performance
                insights depending on project requirements.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry('AI-Powered Marketing & Growth', 'Accelerate Your Growth')
                  }
                  className="inline-flex items-center gap-2 rounded-[12px] border border-[#26354B] bg-[#17243A] px-6 py-3 text-[14px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#3478F6] cursor-pointer"
                >
                  <span>Accelerate Your Growth</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Growth System Loop Visual */}
            <div className="lg:col-span-6 rounded-[20px] border border-[#26354B] bg-[#0B1220] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#26354B] pb-4">
                <h3 className="font-display text-[19px] font-semibold text-[#F8FAFC]">
                  Connected Growth System
                </h3>
                <span className="text-[12px] text-[#75A7FF]">5-Stage Cycle</span>
              </div>
              <div className="divide-y divide-[#26354B]">
                {GROWTH_LOOP.map((item) => (
                  <div
                    key={item.step}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-[12px] text-[#75A7FF] tabular-nums sm:col-span-1">
                      {item.step}
                    </span>
                    <p className="font-display text-[16px] font-semibold text-[#F8FAFC] sm:col-span-4">
                      {item.title}
                    </p>
                    <p className="text-[13px] leading-[1.55] text-[#A7B3C7] sm:col-span-7">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Content Writing & Communication (#F2F5FA Ice White Editorial) */}
      <section
        id="service-content"
        aria-labelledby="content-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Document-Inspired Editorial Specimen */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="rounded-[20px] border border-[#DCE3ED] bg-[#FFFFFF] p-7 sm:p-9">
                <div className="flex items-center justify-between border-b border-[#DCE3ED] pb-4 text-[12px] text-[#475467]">
                  <span className="font-medium text-[#101828]">Editorial Copy Architecture</span>
                  <span>Positioning Brief</span>
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <p className="text-[12px] text-[#3478F6] font-medium">Voice Standard</p>
                    <p className="mt-1.5 font-display text-[24px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#101828]">
                      Calm authority. Zero filler. Built to be understood quickly.
                    </p>
                  </div>

                  <div className="border-t border-[#DCE3ED] pt-5 space-y-3 text-[14px] leading-[1.68] text-[#475467]">
                    <p>
                      Clear messaging aligns leadership, sharpens product perception, and removes
                      hesitation across every customer touchpoint—from headline to proposal.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-3 text-[13px]">
                      <div>
                        <p className="font-semibold text-[#101828]">Structure</p>
                        <p className="mt-0.5 text-[#475467]">Scannable hierarchy</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#101828]">Relevance</p>
                        <p className="mt-0.5 text-[#475467]">Audience-first clarity</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-[13px] font-medium text-[#3478F6]">
                06 · Content Writing &amp; Communication
              </p>
              <h2
                id="content-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Words That Communicate Clearly, Connect With Audiences, and Move Ideas Forward.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#475467]">
                We develop strategic, engaging, and professionally structured content that helps
                businesses communicate their value, strengthen their brand voice, and build
                meaningful connections with customers. From website copy to marketing campaigns and
                business documents, we create content with clarity, purpose, and audience relevance.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#DCE3ED] pt-6 sm:grid-cols-2 text-[14px] text-[#101828]">
                {CONTENT_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3478F6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#DCE3ED] pt-5 text-[14px] leading-[1.6] text-[#475467]">
                <span className="font-medium text-[#101828]">Deliverables:</span> Original written
                content, structured website copy, campaign messaging, content briefs, and edited or
                refined drafts.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry('Content Writing & Communication', 'Let’s Tell Your Story')
                  }
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
                >
                  <span>Let&apos;s Tell Your Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Business Intelligence & Digital Solutions (#0B1220) */}
      <section
        id="service-bi"
        aria-labelledby="bi-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#75A7FF]">
                07 · Business Intelligence &amp; Digital Solutions
              </p>
              <h2
                id="bi-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[42px] vx-balance"
              >
                Transform Information Into Insight. Insight Into Action.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#A7B3C7]">
                We help businesses organize information, understand performance, and identify
                opportunities through intelligent digital solutions. By combining structured data,
                automation, and analytical thinking, we support better decisions and more efficient
                operations.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-2.5 gap-x-6 border-t border-[#26354B] pt-6 sm:grid-cols-2 text-[14px] text-[#F8FAFC]">
                {BI_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#75A7FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-[#26354B] pt-5 text-[14px] leading-[1.6] text-[#A7B3C7]">
                <span className="font-medium text-[#F8FAFC]">Deliverables:</span> Dashboards,
                analytical reports, data visualizations, operational systems, and tailored digital
                solutions.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      'Business Intelligence & Digital Solutions',
                      'Make Smarter Business Decisions'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
                >
                  <span>Make Smarter Business Decisions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceImageFrame
                src={SERVICES_ASSETS.biEditorial}
                alt="Translucent smoked glass data visualization layers etched with fine grid lines above matte ice-white executive sheets"
                captionLeft="Structured Intelligence & Reporting"
                captionRight="Dashboards · Operations"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
