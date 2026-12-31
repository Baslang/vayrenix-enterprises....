export interface StoryStage {
  index: string;
  label: string;
  detail: string;
}

export interface PhilosophyPrinciple {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: 'users' | 'compass' | 'target' | 'shield';
}

export interface EnterpriseNode {
  id: string;
  layer: 'governance' | 'operations' | 'intelligence';
  label: string;
  shortRole: string;
  description: string;
  connectsTo: string[];
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  icon: 'cpu' | 'sparkles' | 'award' | 'checkShield' | 'refresh' | 'compass';
}

export const ABOUT_ASSETS = {
  heroIntelligence: '/src/assets/images/about_hero_intelligence_1798675713558.jpg',
  visionEnvironment: '/src/assets/images/about_vision_environment_1798675713598.jpg',
  missionGeometry: '/src/assets/images/about_mission_geometry_1798675714581.jpg',
  futureInfrastructure: '/src/assets/images/about_future_infrastructure_1798675714444.jpg',
};

export const STORY_EVOLUTION: StoryStage[] = [
  {
    index: '01',
    label: 'Disconnected Services',
    detail: 'Creative, technology, and operations handled separately with slow handoffs.',
  },
  {
    index: '02',
    label: 'Integrated Capabilities',
    detail: 'Strategy, brand design, digital products, and content unified under one vision.',
  },
  {
    index: '03',
    label: 'Connected Workflows',
    detail: 'Repeatable processes supported by structured data and intelligent automation.',
  },
  {
    index: '04',
    label: 'Intelligent Systems',
    detail: 'Human leadership collaborating with AI to build adaptive, capable enterprises.',
  },
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    id: 'human-ai',
    index: '01',
    title: 'Human Intelligence + Artificial Intelligence',
    description:
      'We combine human judgment, creativity, and leadership with the speed and capabilities of intelligent systems.',
    icon: 'users',
  },
  {
    id: 'strategy-first',
    index: '02',
    title: 'Strategy Before Technology',
    description:
      'We begin with the problem, business objective, and desired outcome before selecting the tools or systems required.',
    icon: 'compass',
  },
  {
    id: 'purposeful-innovation',
    index: '03',
    title: 'Innovation With Purpose',
    description:
      'We pursue technology and creative solutions that serve real needs and create practical value.',
    icon: 'target',
  },
  {
    id: 'accountable-execution',
    index: '04',
    title: 'Execution With Accountability',
    description:
      'We believe solutions should be tested, monitored, improved, and designed with clear responsibilities and appropriate oversight.',
    icon: 'shield',
  },
];

export const ENTERPRISE_NODES: EnterpriseNode[] = [
  {
    id: 'human-leadership',
    layer: 'governance',
    label: 'Human leadership',
    shortRole: 'Direction & judgment',
    description:
      'Sets enterprise priorities, brand principles, ethical boundaries, and commercial objectives guiding every connected team and digital system.',
    connectsTo: ['Strategic intelligence', 'Central coordination and oversight'],
  },
  {
    id: 'central-oversight',
    layer: 'governance',
    label: 'Central coordination and oversight',
    shortRole: 'Alignment & governance',
    description:
      'Connects cross-functional execution, maintains approval gates on high-impact decisions, and ensures every workflow operates with clear accountability.',
    connectsTo: ['Human leadership', 'AI agents and automation', 'Business intelligence'],
  },
  {
    id: 'strategic-intelligence',
    layer: 'operations',
    label: 'Strategic intelligence',
    shortRole: 'Research & planning',
    description:
      'Transforms market context, customer insight, and organizational knowledge into focused direction before creative or technical execution begins.',
    connectsTo: ['Creative and product development', 'Growth and sales'],
  },
  {
    id: 'creative-product',
    layer: 'operations',
    label: 'Creative and product development',
    shortRole: 'Design & digital craft',
    description:
      'Unites graphic design, brand identity, content writing, and UI/UX engineering to turn strategy into clear, memorable customer experiences.',
    connectsTo: ['Growth and sales', 'Operations and customer services'],
  },
  {
    id: 'growth-sales',
    layer: 'operations',
    label: 'Growth and sales',
    shortRole: 'Demand & relationships',
    description:
      'Coordinates research-informed campaigns, messaging, lead workflows, and outreach systems that build durable commercial momentum.',
    connectsTo: ['Operations and customer services', 'Business intelligence'],
  },
  {
    id: 'operations-service',
    layer: 'operations',
    label: 'Operations and customer services',
    shortRole: 'Delivery & support',
    description:
      'Executes day-to-day commitments, customer triage, documentation, and internal handoffs consistently with reduced manual friction.',
    connectsTo: ['AI agents and automation', 'Business intelligence'],
  },
  {
    id: 'business-intelligence',
    layer: 'intelligence',
    label: 'Business intelligence',
    shortRole: 'Clarity & feedback loops',
    description:
      'Organizes operational and commercial performance into structured visibility so leaders spot constraints early and refine decisions with confidence.',
    connectsTo: ['Human leadership', 'Strategic intelligence'],
  },
  {
    id: 'ai-agents-automation',
    layer: 'intelligence',
    label: 'AI agents and automation',
    shortRole: 'Connected workflow engine',
    description:
      'Assists across research, drafting, extraction, routing, and reporting—amplifying human teams within transparent, supervised workflows.',
    connectsTo: ['Central coordination and oversight', 'Operations and customer services'],
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'intelligence',
    title: 'Intelligence',
    description:
      'We value thoughtful problem-solving, informed decisions, and continuous learning.',
    icon: 'cpu',
  },
  {
    id: 'creativity',
    title: 'Creativity',
    description:
      'We believe imagination and original thinking are essential to meaningful innovation.',
    icon: 'sparkles',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      'We pursue quality, precision, and attention to detail in our work.',
    icon: 'award',
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'We value transparency, responsible execution, and trust.',
    icon: 'checkShield',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description:
      'We embrace continuous improvement and evolving technologies.',
    icon: 'refresh',
  },
  {
    id: 'purpose',
    title: 'Purpose',
    description:
      'We focus on solutions that create meaningful value for businesses and people.',
    icon: 'compass',
  },
];
