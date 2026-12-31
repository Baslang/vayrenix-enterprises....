import type { ActivePage } from './TopBar';
import type { LegalDocType } from './LegalModal';
import { CAPABILITIES, SOLUTIONS } from '../data/homepageData';
import { SITE_DOMAIN, SITE_URL } from '../config/site';

interface FooterSectionProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenInquiry: (topic?: string, title?: string) => void;
  onOpenLegal: (docType: LegalDocType) => void;
}

const FOOTER_NAV: { label: string; page: ActivePage; sectionId: string }[] = [
  { label: 'Home', page: 'home', sectionId: 'top' },
  { label: 'Services', page: 'services', sectionId: 'services-top' },
  { label: 'Solutions', page: 'solutions', sectionId: 'solutions-top' },
  { label: 'About', page: 'about', sectionId: 'about-top' },
  { label: 'Contact', page: 'contact', sectionId: 'contact-top' },
];

export function FooterSection({ onNavigate, onOpenInquiry, onOpenLegal }: FooterSectionProps) {
  return (
    <footer className="w-full bg-[#0B1220] border-t border-[#26354B] text-[#A7B3C7]">
      <div className="vx-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="font-display text-[18px] font-semibold tracking-[-0.015em] text-[#F8FAFC] whitespace-nowrap cursor-pointer"
            >
              VAYRENIX ENTERPRISES
            </button>
            <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.68] text-[#A7B3C7]">
              VAYRENIX ENTERPRISES combines creative innovation, intelligent systems, and advanced
              digital solutions to help businesses build, operate, and grow more intelligently.
            </p>
          </div>

          {/* Main Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#F8FAFC]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_NAV.map((item) => (
                <li key={item.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page, item.sectionId)}
                    className="text-left transition-colors hover:text-[#F8FAFC] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#F8FAFC]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {CAPABILITIES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(service.title, `Discuss ${service.title}`)}
                    className="text-left transition-colors hover:text-[#F8FAFC] cursor-pointer leading-[1.45]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#F8FAFC]">Solutions</h3>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {SOLUTIONS.slice(0, 5).map((solution) => (
                <li key={solution.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('solutions', 'solutions')}
                    className="text-left transition-colors hover:text-[#F8FAFC] cursor-pointer leading-[1.45]"
                  >
                    {solution.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders (no fabricated details) */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#F8FAFC]">Contact</h3>
            <div className="mt-4 space-y-2.5 text-[14px]">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form')}
                className="block text-left text-[#75A7FF] transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                Get in Touch
              </button>
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[13px] text-[#A7B3C7] transition-colors hover:text-[#F8FAFC] break-all"
              >
                {SITE_DOMAIN}
              </a>
              <p className="text-[12px] leading-[1.55] text-[#7F8EA6]">
                Official business email &amp; social profiles will appear here once published.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#26354B] pt-7 text-[13px] text-[#7F8EA6] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VAYRENIX ENTERPRISES. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#F8FAFC] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#F8FAFC] cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
