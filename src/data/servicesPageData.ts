export interface OverviewServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  targetHref: string;
  isAnchorOnly?: boolean;
}

export interface AutomationNode {
  id: string;
  step: string;
  label: string;
  examples: string;
  description: string;
}

export interface GrowthLoopItem {
  step: string;
  title: string;
  detail: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export const SERVICES_ASSETS = {
  heroConstellation: '/src/assets/images/services_hero_constellation_1798675131831.jpg',
  graphicMockups: '/src/assets/images/service_graphic_mockups_1798675131763.jpg',
  brandPackaging: '/src/assets/images/service_brand_packaging_1798675133181.jpg',
  uiuxDevices: '/src/assets/images/service_uiux_devices_1798675131512.jpg',
  biEditorial: '/src/assets/images/service_bi_editorial_1798675133504.jpg',
};

export const SERVICES_OVERVIEW: OverviewServiceItem[] = [
  {
    id: 'overview-graphic',
    index: '01',
    title: 'Graphic & Visual Design',
    summary: 'Marketing graphics, pitch decks, brochures, and campaign assets engineered with visual clarity.',
    targetHref: '#service-graphic',
  },
  {
    id: 'overview-brand',
    index: '02',
    title: 'Brand & Product Design',
    summary: 'Distinct identity systems, logo suites, guidelines, packaging, and product presentations.',
    targetHref: '#service-brand',
  },
  {
    id: 'overview-uiux',
    index: '03',
    title: 'UI/UX & Digital Product Development',
    summary: 'Websites, mobile interfaces, SaaS dashboards, interactive prototypes, and component systems.',
    targetHref: '#service-uiux',
  },
  {
    id: 'overview-automation',
    index: '04',
    title: 'AI Business Automation',
    summary: 'AI agent workflows, process automation, support triage, and document processing systems.',
    targetHref: '#service-automation',
  },
  {
    id: 'overview-marketing',
    index: '05',
    title: 'AI-Powered Marketing & Growth',
    summary: 'Campaign strategy, AI-assisted research, lead generation workflows, and growth analytics.',
    targetHref: '#service-marketing',
  },
  {
    id: 'overview-content',
    index: '06',
    title: 'Content Writing & Communication',
    summary: 'Website copy, brand messaging, thought leadership, outreach sequences, and business proposals.',
    targetHref: '#service-content',
  },
  {
    id: 'overview-bi',
    index: '07',
    title: 'Business Intelligence & Digital Solutions',
    summary: 'Executive dashboards, structured reporting systems, data visualization, and custom internal tools.',
    targetHref: '#service-bi',
  },
  {
    id: 'overview-transformation',
    index: '08',
    title: 'Digital Strategy & Transformation',
    summary: 'Cross-functional advisory uniting creative direction, intelligent systems, and execution roadmaps.',
    targetHref: '#services-process',
    isAnchorOnly: true,
  },
];

export const GRAPHIC_SERVICES = [
  'Marketing and promotional graphics',
  'Flyers, posters, and advertising creatives',
  'Social media designs and campaign assets',
  'Presentation and pitch deck design',
  'Corporate brochures and business materials',
  'Infographics and visual communication',
  'Digital and print design production',
];

export const BRAND_SERVICES = [
  'Brand identity development',
  'Logo design and visual identity systems',
  'Brand guidelines and design systems',
  'Product packaging and label design',
  'Product presentation and mockup development',
  'Creative direction and brand communication',
];

export const UIUX_SERVICES = [
  'Website UI/UX design',
  'Mobile application interface design',
  'SaaS and dashboard design',
  'User research and journey mapping',
  'Wireframing and interactive prototyping',
  'Design systems and component libraries',
  'Digital product strategy and interface development',
];

export const AUTOMATION_SERVICES = [
  'AI agent workflow design',
  'Business process automation',
  'Automated task coordination',
  'Lead and prospect research workflows',
  'Customer support automation',
  'Document processing and information extraction',
  'AI-powered reporting and internal operations',
];

export const AUTOMATION_NODES: AutomationNode[] = [
  {
    id: 'apps',
    step: '01',
    label: 'Business Applications',
    examples: 'CRM · Email · Docs · Operations',
    description:
      'Existing client software, forms, shared repositories, and databases trigger structured events without requiring rip-and-replace overhauls.',
  },
  {
    id: 'agents',
    step: '02',
    label: 'AI Agents',
    examples: 'Research · Extraction · Triage',
    description:
      'Task-focused AI agents interpret incoming requests, extract structured data from documents, draft grounded responses, and apply business rules.',
  },
  {
    id: 'processes',
    step: '03',
    label: 'Connected Processes',
    examples: 'Routing · Approval · Sync',
    description:
      'Deterministic workflow logic connects departments, inserts human approval gates where judgment matters, and maintains complete traceability.',
  },
  {
    id: 'execution',
    step: '04',
    label: 'Automated Execution',
    examples: 'Reports · Updates · Handoffs',
    description:
      'Approved outputs update records, notify stakeholders, compile recurring executive summaries, and free teams for higher-value work.',
  },
];

export const MARKETING_SERVICES = [
  'Marketing strategy and campaign planning',
  'AI-assisted audience and market research',
  'Lead generation workflow development',
  'Marketing content and creative production',
  'Campaign asset development',
  'Outreach workflow automation',
  'Marketing performance analysis',
];

export const GROWTH_LOOP: GrowthLoopItem[] = [
  { step: '01', title: 'Audience Research', detail: 'AI-assisted market signals and buyer insight synthesis' },
  { step: '02', title: 'Campaign Strategy', detail: 'Channel positioning, messaging angles, and offer structure' },
  { step: '03', title: 'Creative Production', detail: 'High-craft visual and written campaign assets built to convert' },
  { step: '04', title: 'Outreach Workflows', detail: 'Consistent, structured lead capture and follow-up systems' },
  { step: '05', title: 'Performance Analysis', detail: 'Measured reporting feeding practical optimizations back into strategy' },
];

export const CONTENT_SERVICES = [
  'Website content writing and page copy',
  'Business profiles and company descriptions',
  'Brand messaging and positioning statements',
  'Marketing and advertising copy',
  'Social media captions and campaign content',
  'Blog articles and thought leadership',
  'SEO-informed website content',
  'Email marketing and outreach copy',
  'Product descriptions and service explanations',
  'Business proposals and presentation content',
];

export const BI_SERVICES = [
  'Business intelligence dashboards',
  'Operational reporting systems',
  'Data organization and analysis',
  'Performance tracking and visualization',
  'Digital business workflow solutions',
  'Custom internal tools and reporting concepts',
];

export const SERVICES_PROCESS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your goals, challenges, audience, and project requirements.',
  },
  {
    number: '02',
    title: 'Strategize & Design',
    description: 'We develop the right direction, structure, creative approach, or technical solution.',
  },
  {
    number: '03',
    title: 'Build & Deliver',
    description: 'We execute the project, refine the details, and prepare the agreed deliverables.',
  },
  {
    number: '04',
    title: 'Review & Optimize',
    description: 'We validate the outcome, incorporate feedback, and improve the solution where required.',
  },
];

export const WHY_CHOOSE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Integrated creative and technology capabilities',
    detail: 'Design, content, product engineering, and AI automation coordinated under one enterprise standard.',
  },
  {
    index: '02',
    title: 'Strategic and business-focused thinking',
    detail: 'Every deliverable ties back to clarity, brand credibility, efficiency, or commercial growth.',
  },
  {
    index: '03',
    title: 'Professional execution and attention to detail',
    detail: 'Structured reviews, clean typographic craft, and reliable handover across every milestone.',
  },
  {
    index: '04',
    title: 'Solutions designed around real requirements',
    detail: 'Practical scope tailored to your workflows, team capacity, and current maturity stage.',
  },
  {
    index: '05',
    title: 'Flexible collaboration and project-based delivery',
    detail: 'Engage us for a focused single capability or connect multiple disciplines into one program.',
  },
  {
    index: '06',
    title: 'Innovation grounded in practical business value',
    detail: 'Modern AI capabilities applied where they genuinely save time, elevate quality, or sharpen insight.',
  },
];
