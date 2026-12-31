/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { TopBar, type ActivePage } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { CompanyIntroSection } from './components/CompanyIntroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EnterpriseVisionSection } from './components/EnterpriseVisionSection';
import { SolutionsSection } from './components/SolutionsSection';
import { WhyVayrenixSection } from './components/WhyVayrenixSection';
import { ApproachSection } from './components/ApproachSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { FinalConversionSection } from './components/FinalConversionSection';
import { FooterSection } from './components/FooterSection';
import { InquiryModal } from './components/InquiryModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { ServicesPage } from './components/services/ServicesPage';
import { SolutionsPage } from './components/solutions/SolutionsPage';
import { AboutPage } from './components/about/AboutPage';
import { ContactPage } from './components/contact/ContactPage';
import { PAGE_SEO, getCanonicalUrl } from './config/site';

interface InquiryState {
  isOpen: boolean;
  topic: string;
  title: string;
}

function resolvePageFromHash(hash: string): ActivePage | null {
  const clean = hash.toLowerCase();
  if (clean.startsWith('#contact')) return 'contact';
  if (clean.startsWith('#about')) return 'about';
  if (clean.startsWith('#solutions')) return 'solutions';
  if (clean.startsWith('#service')) return 'services';
  if (
    clean === '#home' ||
    clean === '#top' ||
    clean === '#architecture' ||
    clean === '#approach' ||
    clean === '#work'
  ) {
    return 'home';
  }
  return null;
}

function resolvePageFromPath(pathname: string): ActivePage | null {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/contact') return 'contact';
  if (clean === '/about') return 'about';
  if (clean === '/solutions') return 'solutions';
  if (clean === '/services') return 'services';
  if (clean === '/' || clean === '/home') return 'home';
  return null;
}

function resolvePageFromLocation(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  return (
    resolvePageFromHash(window.location.hash) ??
    resolvePageFromPath(window.location.pathname) ??
    'home'
  );
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

const TOP_ANCHORS = new Set([
  'top',
  'services-top',
  'solutions-top',
  'about-top',
  'contact-top',
]);

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() => resolvePageFromLocation());
  const [inquiry, setInquiry] = useState<InquiryState>({
    isOpen: false,
    topic: 'General Inquiry',
    title: 'Start a Conversation',
  });
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(resolvePageFromLocation());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_SEO[activePage];
    const canonical = getCanonicalUrl(activePage);
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertCanonical(canonical);
  }, [activePage]);

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    const isSwitching = page !== activePage;
    setActivePage(page);

    const basePath = PAGE_SEO[page].path;
    const includeHash = sectionId && !TOP_ANCHORS.has(sectionId);
    const targetUrl = includeHash ? `${basePath}#${sectionId}` : basePath;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    const scrollToTarget = () => {
      if (includeHash && sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (isSwitching) {
      window.setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  const handleOpenInquiry = (topic = 'General Inquiry', title = 'Start a Conversation') => {
    setInquiry({ isOpen: true, topic, title });
  };

  const handleCloseInquiry = () => {
    setInquiry((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen w-full bg-[#0B1220] text-[#F8FAFC] overflow-x-clip">
      <TopBar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
      />

      <main>
        <div key={activePage} className="vx-page-enter">
          {activePage === 'contact' ? (
            <ContactPage
              onExploreServices={() => handleNavigate('services', 'services-top')}
              onOpenLegal={setLegalDoc}
            />
          ) : activePage === 'about' ? (
            <AboutPage
              onDiscoverServices={() => handleNavigate('services', 'services-top')}
              onOpenInquiry={handleOpenInquiry}
            />
          ) : activePage === 'solutions' ? (
            <SolutionsPage
              onOpenInquiry={handleOpenInquiry}
              onExploreServices={() => handleNavigate('services', 'services-top')}
            />
          ) : activePage === 'services' ? (
            <ServicesPage onOpenInquiry={handleOpenInquiry} />
          ) : (
            <>
              <HeroSection
                onOpenInquiry={handleOpenInquiry}
                onExploreServices={() => handleNavigate('services', 'services-top')}
              />
              <CompanyIntroSection />
              <CapabilitiesSection onOpenInquiry={handleOpenInquiry} />
              <EnterpriseVisionSection />
              <SolutionsSection />
              <WhyVayrenixSection />
              <ApproachSection />
              <FeaturedWorkSection />
              <FinalConversionSection onOpenInquiry={handleOpenInquiry} />
            </>
          )}
        </div>
      </main>

      <FooterSection
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
        onOpenLegal={setLegalDoc}
      />

      <InquiryModal
        isOpen={inquiry.isOpen}
        defaultTopic={inquiry.topic}
        title={inquiry.title}
        onClose={handleCloseInquiry}
        onOpenLegal={setLegalDoc}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
