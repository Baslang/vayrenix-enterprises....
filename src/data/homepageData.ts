export type CapabilityIconKey =
  | 'palette'
  | 'layers'
  | 'layout'
  | 'workflow'
  | 'trending'
  | 'barChart'
  | 'penTool';

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  focusLine: string;
  icon: CapabilityIconKey;
  gridSpan: string;
}

export interface VisionStage {
  id: string;
  step: string;
  name: string;
  headline: string;
  description: string;
  humanRole: string;
  aiRole: string;
  systemOutput: string;
}

export interface SolutionDomain {
  id: string;
  title: string;
  summary: string;
  readinessLabel: string;
  schematicTitle: string;
  schematicNote: string;
  metrics: { label: string; value: string; context: string }[];
  lanes: { stage: string; detail: string; state: string }[];
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export type WorkStatus = 'Completed Work' | 'Concept' | 'Prototype';

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  status: WorkStatus;
  filterGroup: 'completed' | 'concept';
  description: string;
  outcome: string;
  imageSrc: string;
  imageAlt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_enterprise_infra_1798674636545.jpg';
export const INTRO_IMAGE = '/src/assets/images/intro_connected_systems_1798674637136.jpg';

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'graphic-visual-design',
    index: '01',
    title: 'Graphic & Visual Design',
    description:
      'High-precision visual communication systems spanning campaigns, executive presentations, digital collateral, and architectural brand assets.',
    focusLine: 'Visual Systems · Campaign Assets · Art Direction',
    icon: 'palette',
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'brand-product-design',
    index: '02',
    title: 'Brand & Product Design',
    description:
      'Cohesive positioning, visual identity, and physical-to-digital product aesthetics crafted to project authority across global markets.',
    focusLine: 'Brand Strategy · Identity · Design Language',
    icon: 'layers',
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'ui-ux-development',
    index: '03',
    title: 'UI/UX & Digital Product Development',
    description:
      'End-to-end interface architecture, interactive prototypes, and resilient web platforms built for clarity, speed, and enterprise scale.',
    focusLine: 'Product Architecture · Web Platforms · Design Systems',
    icon: 'layout',
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'ai-business-automation',
    index: '04',
    title: 'AI Business Automation',
    description:
      'Connected automation workflows and intelligent agent pipelines designed to remove repetitive operational friction.',
    focusLine: 'Workflow Design · AI Agents',
    icon: 'workflow',
    gridSpan: 'lg:col-span-3',
  },
  {
    id: 'ai-marketing-growth',
    index: '05',
    title: 'AI-Powered Marketing & Growth',
    description:
      'Structured acquisition engines, audience insight loops, and data-informed creative testing built for durable demand.',
    focusLine: 'Demand Systems · Analytics',
    icon: 'trending',
    gridSpan: 'lg:col-span-3',
  },
  {
    id: 'business-intelligence',
    index: '06',
    title: 'Business Intelligence & Digital Solutions',
    description:
      'Clear executive reporting, unified operational data views, and tailored internal tools enabling faster decisions.',
    focusLine: 'BI Dashboards · Data Clarity',
    icon: 'barChart',
    gridSpan: 'lg:col-span-3',
  },
  {
    id: 'content-writing',
    index: '07',
    title: 'Content Writing',
    description:
      'Authoritative enterprise messaging, product documentation, editorial narratives, and conversion-focused copywriting.',
    focusLine: 'Brand Voice · Editorial Copy',
    icon: 'penTool',
    gridSpan: 'lg:col-span-3',
  },
];

export const VISION_STAGES: VisionStage[] = [
  {
    id: 'strategy',
    step: '01',
    name: 'Strategy',
    headline: 'Human leadership defines direction and standards.',
    description:
      'Every intelligent system begins with clear commercial objectives, governance boundaries, and organizational priorities set by experienced leaders.',
    humanRole: 'Sets vision, risk thresholds, brand voice, and capital allocation.',
    aiRole: 'Synthesizes market research, scenario models, and baseline diagnostics.',
    systemOutput: 'Aligned roadmap and measurable operating criteria',
  },
  {
    id: 'intelligence',
    step: '02',
    name: 'Intelligence',
    headline: 'Fragmented data becomes connected institutional insight.',
    description:
      'Operational records, customer signals, and performance metrics are structured into a reliable knowledge layer both teams and agents can reference.',
    humanRole: 'Validates context, domain nuance, and critical exceptions.',
    aiRole: 'Classifies signals, identifies patterns, and surfaces concise summaries.',
    systemOutput: 'Shared operational context and decision visibility',
  },
  {
    id: 'automation',
    step: '03',
    name: 'Automation',
    headline: 'Intelligent workflows coordinate routine multi-step work.',
    description:
      'Specialized AI agents and deterministic rules route requests, prepare documents, sync tools, and maintain operational consistency around the clock.',
    humanRole: 'Approves high-impact actions and refines workflow rules.',
    aiRole: 'Handles triage, drafting, routing, verification, and cross-system updates.',
    systemOutput: 'Reliable, auditable business workflow pipelines',
  },
  {
    id: 'execution',
    step: '04',
    name: 'Execution',
    headline: 'Creative craft and digital systems ship cleanly to market.',
    description:
      'Teams deliver polished campaigns, digital products, customer journeys, and internal capabilities with far less coordination overhead.',
    humanRole: 'Leads creative judgment, client relationships, and final quality.',
    aiRole: 'Accelerates production, QA validation, localization, and documentation.',
    systemOutput: 'Consistent high-quality outputs delivered on schedule',
  },
  {
    id: 'optimization',
    step: '05',
    name: 'Optimization',
    headline: 'Measured outcomes feed continuously back into the system.',
    description:
      'Performance data from live operations reveals bottlenecks, shifting customer behavior, and high-leverage opportunities for the next cycle.',
    humanRole: 'Interprets strategic trade-offs and prioritizes next investments.',
    aiRole: 'Tracks variance, benchmarks workflows, and proposes refinements.',
    systemOutput: 'Compounding speed, clarity, and operational resilience',
  },
];

export const SOLUTIONS: SolutionDomain[] = [
  {
    id: 'ai-agent-systems',
    title: 'Intelligent AI agent systems',
    summary:
      'Multi-step digital assistants configured around internal knowledge, clear approval gates, and tool integrations.',
    readinessLabel: 'Custom Architecture Blueprint',
    schematicTitle: 'Agent Orchestration Layer',
    schematicNote: 'Conceptual blueprint · Tailored per client infrastructure',
    metrics: [
      { label: 'Approval Gate', value: 'Human-in-Loop', context: 'High-impact actions reviewed' },
      { label: 'Knowledge Scope', value: 'Scoped Index', context: 'Internal policy grounded' },
      { label: 'Audit Trail', value: 'Logged', context: 'Step-by-step traceability' },
    ],
    lanes: [
      { stage: '01 · Intake', detail: 'Classify incoming task intent and required context', state: 'Routed' },
      { stage: '02 · Reasoning', detail: 'Cross-reference internal standards and live data', state: 'Grounded' },
      { stage: '03 · Action', detail: 'Draft response, update record, or escalate to owner', state: 'Reviewed' },
    ],
  },
  {
    id: 'business-workflow-automation',
    title: 'Business workflow automation',
    summary:
      'Connected pipelines linking CRM, finance, operations, and documentation to eliminate fragile manual handoffs.',
    readinessLabel: 'Bespoke System Design',
    schematicTitle: 'Cross-Team Workflow Pipeline',
    schematicNote: 'Illustrative architecture · Built on client tools',
    metrics: [
      { label: 'Handoff Structure', value: 'Event-Driven', context: 'Consistent triggers' },
      { label: 'Exception Path', value: 'Alert Queue', context: 'Zero silent failures' },
      { label: 'Maintenance', value: 'Modular', context: 'Swappable connectors' },
    ],
    lanes: [
      { stage: '01 · Trigger', detail: 'Signed proposal or service request enters pipeline', state: 'Validated' },
      { stage: '02 · Sync', detail: 'Provision project workspace, tasks, and owner brief', state: 'Connected' },
      { stage: '03 · Confirm', detail: 'Notify stakeholders with structured status summary', state: 'Complete' },
    ],
  },
  {
    id: 'digital-operations-systems',
    title: 'Digital operations systems',
    summary:
      'Centralized internal hubs giving leadership real-time clarity across teams, delivery timelines, and capacity.',
    readinessLabel: 'Advisory & Build Concept',
    schematicTitle: 'Operations Command Workspace',
    schematicNote: 'System concept · Scoped to organizational workflows',
    metrics: [
      { label: 'Reporting View', value: 'Unified', context: 'Single source of truth' },
      { label: 'Access Control', value: 'Role-Based', context: 'Executive to operator' },
      { label: 'Data Cadence', value: 'Scheduled', context: 'Reliable daily rollup' },
    ],
    lanes: [
      { stage: '01 · Aggregate', detail: 'Consolidate delivery, cost, and utilization records', state: 'Normalized' },
      { stage: '02 · Highlight', detail: 'Surface schedule risk and resource bottlenecks early', state: 'Flagged' },
      { stage: '03 · Act', detail: 'Assign mitigation owner directly from briefing view', state: 'Assigned' },
    ],
  },
  {
    id: 'sales-growth-workflows',
    title: 'Intelligent sales and growth workflows',
    summary:
      'Structured lead qualification, personalized outreach preparation, and pipeline intelligence engineered for consistency.',
    readinessLabel: 'Custom Implementation Model',
    schematicTitle: 'Revenue & Pipeline Architecture',
    schematicNote: 'Exploratory blueprint · Adapted to CRM stack',
    metrics: [
      { label: 'Lead Enrichment', value: 'Automated', context: 'Pre-call account briefs' },
      { label: 'Follow-Up Cadence', value: 'Consistent', context: 'Zero dropped threads' },
      { label: 'Attribution', value: 'Structured', context: 'Channel-to-pipeline map' },
    ],
    lanes: [
      { stage: '01 · Qualify', detail: 'Evaluate inquiry fit against ideal client profile', state: 'Scored' },
      { stage: '02 · Brief', detail: 'Prepare concise account context for sales lead', state: 'Ready' },
      { stage: '03 · Track', detail: 'Log stage progression and feedback into growth loop', state: 'Synced' },
    ],
  },
  {
    id: 'customer-service-automation',
    title: 'Customer service automation',
    summary:
      'Responsive triage, grounded self-service drafting, and seamless escalation that protect service quality as volume grows.',
    readinessLabel: 'Prototype Pattern',
    schematicTitle: 'Service Triage & Resolution Flow',
    schematicNote: 'Prototype pattern · Supervised human handoff',
    metrics: [
      { label: 'Triage Layer', value: 'Priority-Aware', context: 'Urgent items surfaced' },
      { label: 'Tone Governance', value: 'Brand-Safe', context: 'Approved policy copy' },
      { label: 'Escalation', value: 'Seamless', context: 'Full thread preserved' },
    ],
    lanes: [
      { stage: '01 · Classify', detail: 'Detect topic, account tier, and urgency signals', state: 'Sorted' },
      { stage: '02 · Assist', detail: 'Draft verified reply using approved documentation', state: 'Drafted' },
      { stage: '03 · Escalate', detail: 'Route complex cases with summary to specialist', state: 'Transferred' },
    ],
  },
  {
    id: 'custom-digital-solutions',
    title: 'Custom digital business solutions',
    summary:
      'Purpose-built web portals, analytics interfaces, and internal software shaped around unique competitive advantages.',
    readinessLabel: 'Engaged per Discovery',
    schematicTitle: 'Tailored Enterprise Platform Layer',
    schematicNote: 'Custom engagement · Architecture defined in Phase 02',
    metrics: [
      { label: 'Design System', value: 'Tokenized', context: 'Multi-screen coherence' },
      { label: 'Extensibility', value: 'API-First', context: 'Ready for future tools' },
      { label: 'Ownership', value: 'Client-Owned', context: 'Clean documented codebase' },
    ],
    lanes: [
      { stage: '01 · Discovery', detail: 'Map domain constraints, users, and core flows', state: 'Mapped' },
      { stage: '02 · Interface', detail: 'Validate high-contrast interactive prototypes early', state: 'Approved' },
      { stage: '03 · Deploy', detail: 'Ship tested system with clear operational handoff', state: 'Delivered' },
    ],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Strategic Thinking',
    description:
      'We begin with business clarity rather than technology trends. Every creative or automated initiative ties directly to a measurable operational or commercial outcome.',
  },
  {
    index: '02',
    title: 'Intelligent Execution',
    description:
      'Ideas only matter once they work in practice. We pair modern AI capabilities with disciplined engineering and crisp design craft so systems hold up under real use.',
  },
  {
    index: '03',
    title: 'Human-Centered Innovation',
    description:
      'Technology should amplify judgment, creativity, and customer trust. We build systems that respect how real teams collaborate and how real customers make decisions.',
  },
  {
    index: '04',
    title: 'Continuous Improvement',
    description:
      'Launch is the starting line, not the finish. Clear feedback loops, thoughtful iteration, and clean documentation allow every capability we deliver to compound over time.',
  },
];

export const APPROACH_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Discover the business, its goals, challenges, and opportunities.',
    deliverable: 'Discovery brief & priorities',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Develop the strategy, creative direction, or intelligent system required.',
    deliverable: 'Architecture & visual direction',
  },
  {
    number: '03',
    title: 'Build & Execute',
    description: 'Transform the approved plan into practical solutions and working systems.',
    deliverable: 'Delivered assets & working workflows',
  },
  {
    number: '04',
    title: 'Optimize',
    description: 'Evaluate results, improve performance, and create opportunities for growth.',
    deliverable: 'Measured refinement roadmap',
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'global-identity-system',
    title: 'Executive Brand Identity & Visual Architecture',
    category: 'Brand Identity & Creative Design',
    status: 'Completed Work',
    filterGroup: 'completed',
    description:
      'Comprehensive identity guidelines, midnight navy stationery suite, typographic hierarchy, and presentation system built for an institutional technology consultancy.',
    outcome: 'Unified visual voice across web, print, and boardroom decks',
    imageSrc: '/src/assets/images/work_brand_identity_1798674637435.jpg',
    imageAlt: 'Midnight navy corporate brand identity stationery and dark slate material swatches arranged in a clean studio grid',
  },
  {
    id: 'product-interface-platform',
    title: 'Modular Digital Product Interface System',
    category: 'Digital Product Interfaces',
    status: 'Completed Work',
    filterGroup: 'completed',
    description:
      'Design system architecture, accessible dark-mode UI patterns, and interactive web platform interfaces crafted for high-clarity operational workflows.',
    outcome: 'Cohesive component tokens spanning desktop and mobile screens',
    imageSrc: '/src/assets/images/work_digital_product_1798674638828.jpg',
    imageAlt: 'Sleek dark architectural display showing abstract midnight navy and electric blue geometric interface planes',
  },
  {
    id: 'automation-routing-engine',
    title: 'Multi-Department Automation Pipeline',
    category: 'Business Automation Systems',
    status: 'Prototype',
    filterGroup: 'concept',
    description:
      'Working workflow prototype demonstrating automated request triage, structured documentation generation, and supervised approval routing across operations teams.',
    outcome: 'Interactive blueprint ready to adapt for client environments',
    imageSrc: '/src/assets/images/work_automation_system_1798674637781.jpg',
    imageAlt: 'Dark smoked glass optical prisms guiding parallel beams of electric blue light representing automated workflow channels',
  },
  {
    id: 'ai-workflow-blueprint',
    title: 'AI-Assisted Research & Briefing Workspace',
    category: 'AI Workflow Concepts',
    status: 'Concept',
    filterGroup: 'concept',
    description:
      'Conceptual operating model showing how internal knowledge repositories pair with AI agents to prepare structured executive briefs with human sign-off.',
    outcome: 'Reference architecture exploring human-AI collaboration',
    imageSrc: '/src/assets/images/ambient_infrastructure_texture_1798673759598.jpg',
    imageAlt: 'Minimalist dark midnight navy architectural glass planes with subtle cool blue ambient illumination',
  },
  {
    id: 'enterprise-bi-concept',
    title: 'Executive Operations Intelligence Dashboard',
    category: 'Enterprise Dashboards',
    status: 'Concept',
    filterGroup: 'concept',
    description:
      'Interface concept translating fragmented operational KPIs, delivery schedules, and growth pipelines into a calm, high-contrast leadership briefing view.',
    outcome: 'Design exploration focused on clarity over dashboard clutter',
    imageSrc: '/src/assets/images/surface_depth_study_1798673761022.jpg',
    imageAlt: 'Close-up architectural study of dark matte anodized slate and smoked glass planes with fine blue edge light',
  },
  {
    id: 'digital-transformation-study',
    title: 'Enterprise Transformation Framework',
    category: 'Digital Transformation Concepts',
    status: 'Completed Work',
    filterGroup: 'completed',
    description:
      'Strategic methodology and visual documentation framework guiding legacy organizations through phased brand modernization, UX upgrades, and workflow automation.',
    outcome: 'Clear four-stage execution standard aligned to leadership goals',
    imageSrc: '/src/assets/images/intro_connected_systems_1798674637136.jpg',
    imageAlt: 'Interlocking dark graphite aluminum blocks and translucent blue optical glass plates symbolizing connected systems',
  },
];

export const INQUIRY_TOPICS = [
  'General Conversation',
  'Graphic & Visual Design',
  'Brand & Product Design',
  'UI/UX & Digital Product Development',
  'AI Business Automation',
  'AI-Powered Marketing & Growth',
  'Content Writing & Communication',
  'Business Intelligence & Digital Solutions',
  'Digital Strategy & Transformation',
  'Enterprise Solution Architecture',
];
