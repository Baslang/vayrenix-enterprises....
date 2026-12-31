import type { ActivePage } from '../components/TopBar';

export const DEFAULT_SITE_URL = 'https://vayrenixenterprises.online';
export const SITE_NAME = 'VAYRENIX ENTERPRISES';

function normalizeBaseUrl(raw?: string): string {
  const candidate = (raw ?? '').trim();
  if (!candidate) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(candidate.startsWith('http') ? candidate : `https://${candidate}`);
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeBaseUrl(import.meta.env.VITE_SITE_URL);

export const SITE_DOMAIN = (() => {
  try {
    return new URL(SITE_URL).hostname;
  } catch {
    return 'vayrenixenterprises.online';
  }
})();

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  defaultAnchor?: string;
}

export const PAGE_SEO: Record<ActivePage, PageSeoMeta> = {
  home: {
    title: 'VAYRENIX ENTERPRISES — Building the Intelligent Enterprise',
    description:
      'VAYRENIX ENTERPRISES combines AI automation, digital product design, and intelligent systems to help businesses operate smarter and scale.',
    path: '/',
  },
  services: {
    title: 'Services & Capabilities — VAYRENIX ENTERPRISES',
    description:
      'Explore AI automation, graphic and brand design, UI/UX product design, web development, content writing, and business intelligence services.',
    path: '/services',
  },
  solutions: {
    title: 'Enterprise Solutions — VAYRENIX ENTERPRISES',
    description:
      'Discover connected AI workflows, digital operations hubs, and custom architecture blueprints built for real-world business operations.',
    path: '/solutions',
  },
  about: {
    title: 'About — VAYRENIX ENTERPRISES',
    description:
      'Learn about VAYRENIX ENTERPRISES, our mission, vision, core values, and philosophy for designing intelligent, human-centered businesses.',
    path: '/about',
  },
  contact: {
    title: 'Contact — VAYRENIX ENTERPRISES',
    description:
      'Start a conversation with VAYRENIX ENTERPRISES regarding AI automation, digital products, partnerships, or custom enterprise solutions.',
    path: '/contact',
  },
};

export function getCanonicalUrl(page: ActivePage): string {
  const path = PAGE_SEO[page].path;
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}
