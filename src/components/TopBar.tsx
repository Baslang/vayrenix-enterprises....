import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActivePage = 'home' | 'services' | 'solutions' | 'about' | 'contact';

interface TopBarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenInquiry: (topic?: string, title?: string) => void;
}

const NAV_ITEMS: { label: string; page: ActivePage; sectionId: string }[] = [
  { label: 'Home', page: 'home', sectionId: 'top' },
  { label: 'Services', page: 'services', sectionId: 'services-top' },
  { label: 'Solutions', page: 'solutions', sectionId: 'solutions-top' },
  { label: 'About', page: 'about', sectionId: 'about-top' },
  { label: 'Contact', page: 'contact', sectionId: 'contact-top' },
];

export function TopBar({ activePage, onNavigate, onOpenInquiry }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#0B1220]/92 backdrop-blur-md border-[#26354B]'
          : 'bg-[#0B1220]/72 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="vx-container flex h-[68px] items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home', 'top');
          }}
          className="font-display text-[17px] font-semibold tracking-[-0.015em] text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
        >
          VAYRENIX ENTERPRISES
        </button>

        {/* Zone 2: Exact 5 Global Pages (Home · Services · Solutions · About · Contact) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page, item.sectionId)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#F8FAFC]' : 'text-[#A7B3C7] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#3478F6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('General Inquiry', 'Start a Conversation')}
            className="hidden sm:inline-flex items-center justify-center rounded-[10px] bg-[#3478F6] px-4 py-2 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Conversation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#26354B] text-[#F8FAFC] md:hidden transition-colors hover:bg-[#17243A] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#26354B] bg-[#0B1220] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate(item.page, item.sectionId);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-[10px] px-3 py-3 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#17243A] text-[#F8FAFC]'
                      : 'text-[#A7B3C7] hover:bg-[#17243A] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#26354B] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry('General Inquiry', 'Start a Conversation');
              }}
              className="vx-btn-primary w-full"
            >
              Start a Conversation
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
