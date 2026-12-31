import { useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Handshake,
  MessageSquare,
  Mail,
  Linkedin,
  MessageCircle,
  Calendar,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  submitInquiryToFirestore,
  INQUIRY_LIMITS,
  INQUIRY_TYPE_OPTIONS,
  PROJECT_BUDGET_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
  COMMUNICATION_OPTIONS,
} from '../../lib/firebase';
import type { LegalDocType } from '../LegalModal';

interface ContactPageProps {
  onExploreServices: () => void;
  onOpenLegal: (docType: LegalDocType) => void;
}

const CONTACT_HERO_IMAGE = '/src/assets/images/contact_hero_connection_1798676220682.jpg';

const CONTACT_AREAS = [
  {
    title: 'Business Inquiries',
    description: 'For project discussions, service requests, and business opportunities.',
    icon: Briefcase,
  },
  {
    title: 'Technology & AI Solutions',
    description:
      'For intelligent automation, AI agent systems, digital workflows, and custom technology development.',
    icon: Cpu,
  },
  {
    title: 'Partnerships & Collaboration',
    description: 'For strategic partnerships, joint projects, and innovation opportunities.',
    icon: Handshake,
  },
  {
    title: 'General Communication',
    description: 'For questions about VAYRENIX ENTERPRISES, its services, and its direction.',
    icon: MessageSquare,
  },
];

const DIRECT_CHANNELS = [
  {
    title: 'Business Email',
    description: 'Official business email address will be published here once confirmed.',
    statusLabel: 'Pending official details',
    icon: Mail,
  },
  {
    title: 'LinkedIn',
    description: 'Official company LinkedIn profile link will appear here when live.',
    statusLabel: 'Pending official profile',
    icon: Linkedin,
  },
  {
    title: 'WhatsApp',
    description: 'Direct WhatsApp business contact will be enabled if officially provided.',
    statusLabel: 'Optional · Not yet published',
    icon: MessageCircle,
  },
  {
    title: 'Meeting Booking',
    description: 'Scheduling links will be shared upon inquiry review or once published.',
    statusLabel: 'Available via inquiry form',
    icon: Calendar,
  },
];

const NEXT_STEPS = [
  {
    number: '01',
    title: 'You Reach Out',
    description: 'Tell us about your project, business needs, or collaboration idea.',
  },
  {
    number: '02',
    title: 'We Review',
    description: 'We assess your inquiry and identify the most appropriate next steps.',
  },
  {
    number: '03',
    title: 'We Connect',
    description: 'We respond to discuss requirements, clarify details, and explore the best way forward.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What services does VAYRENIX ENTERPRISES provide?',
    a: 'VAYRENIX offers creative design, brand and product design, digital product development, content writing, intelligent automation, AI-related solutions, business intelligence, and digital business services.',
  },
  {
    q: 'Can I request a custom solution?',
    a: 'Yes. We welcome inquiries about tailored digital solutions, AI systems, automation workflows, and projects that require a combination of creative, technical, and business capabilities.',
  },
  {
    q: 'Do you work with startups and established businesses?',
    a: 'We welcome project inquiries from startups, entrepreneurs, growing businesses, and established organizations, depending on project scope and requirements.',
  },
  {
    q: 'How do I get started?',
    a: 'Start by completing our contact form with a brief description of your project or inquiry. We will review the details and determine the appropriate next step.',
  },
  {
    q: 'Can I discuss a project before committing?',
    a: 'Yes. You can submit an inquiry to discuss your requirements and explore whether our capabilities align with your needs before making a project commitment.',
  },
];

interface ContactFormErrors {
  fullName?: string;
  businessEmail?: string;
  description?: string;
  websiteUrl?: string;
  privacyConsent?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ onExploreServices, onOpenLegal }: ContactPageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Form state
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] =
    useState<(typeof INQUIRY_TYPE_OPTIONS)[number]>('General Inquiry');
  const [projectBudget, setProjectBudget] =
    useState<(typeof PROJECT_BUDGET_OPTIONS)[number]>('Not yet determined');
  const [projectTimeline, setProjectTimeline] =
    useState<(typeof PROJECT_TIMELINE_OPTIONS)[number]>('Within 1–3 months');
  const [description, setDescription] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [preferredCommunication, setPreferredCommunication] =
    useState<(typeof COMMUNICATION_OPTIONS)[number]>('Email');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  // Honeypot & timing spam protection
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmitRef = useRef<number>(0);

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitErrorMessage, setSubmitErrorMessage] = useState('');

  const validate = (): ContactFormErrors => {
    const next: ContactFormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = businessEmail.trim();
    const trimmedDesc = description.trim();
    const trimmedUrl = websiteUrl.trim();

    if (trimmedName.length < INQUIRY_LIMITS.fullNameMin) {
      next.fullName = 'Please enter your full name.';
    } else if (trimmedName.length > INQUIRY_LIMITS.fullNameMax) {
      next.fullName = `Full name must be under ${INQUIRY_LIMITS.fullNameMax} characters.`;
    }

    if (!trimmedEmail) {
      next.businessEmail = 'Please enter your business email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > INQUIRY_LIMITS.emailMax) {
      next.businessEmail = 'Please enter a valid email address.';
    }

    if (trimmedDesc.length < INQUIRY_LIMITS.descriptionMin) {
      next.description = `Please share at least ${INQUIRY_LIMITS.descriptionMin} characters about your inquiry.`;
    } else if (trimmedDesc.length > INQUIRY_LIMITS.descriptionMax) {
      next.description = `Please keep your message under ${INQUIRY_LIMITS.descriptionMax} characters.`;
    }

    if (trimmedUrl.length > 0) {
      try {
        const parsed = new URL(trimmedUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          next.websiteUrl = 'Please use an http:// or https:// URL.';
        }
      } catch {
        next.websiteUrl = 'Please enter a valid URL starting with https://';
      }
    }

    if (!privacyConsent) {
      next.privacyConsent = 'Please confirm privacy consent to submit your inquiry.';
    }

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitErrorMessage('');

    // Silent drop if honeypot field was filled by a bot
    if (honeypot.trim().length > 0) {
      setSubmitState('success');
      return;
    }

    // Light client-side rate protection
    const now = Date.now();
    if (now - mountedAtRef.current < 1500) {
      setSubmitState('error');
      setSubmitErrorMessage('Please take a moment to review your inquiry before submitting.');
      return;
    }
    if (lastSubmitRef.current && now - lastSubmitRef.current < 8000) {
      setSubmitState('error');
      setSubmitErrorMessage('Please wait a few seconds before submitting another inquiry.');
      return;
    }

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setSubmitState('idle');

    try {
      await submitInquiryToFirestore({
        fullName,
        businessEmail,
        company,
        inquiryType,
        projectBudget,
        projectTimeline,
        description,
        websiteUrl,
        preferredCommunication,
        privacyConsent: true,
        source: 'contact_page',
      });
      lastSubmitRef.current = Date.now();
      setSubmitState('success');
    } catch {
      setSubmitState('error');
      setSubmitErrorMessage(
        'We could not submit your inquiry right now. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    setFullName('');
    setBusinessEmail('');
    setCompany('');
    setDescription('');
    setWebsiteUrl('');
    setPrivacyConsent(false);
    setErrors({});
    setSubmitState('idle');
    setSubmitErrorMessage('');
  };

  return (
    <>
      {/* Section 2: Contact Hero (#0B1220) */}
      <section
        id="contact-top"
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-[#0B1220] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 68% 58% at 75% 24%, rgba(52, 120, 246, 0.14) 0%, rgba(52, 120, 246, 0.04) 48%, transparent 78%)',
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
                Let&apos;s Connect
              </p>
              <h1
                id="contact-hero-heading"
                className="mt-5 font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8FAFC] sm:text-[48px] lg:text-[60px] vx-balance"
              >
                Have an Idea, Challenge, or Opportunity? Let&apos;s Talk.
              </h1>
              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#A7B3C7] sm:text-[17px]">
                Whether you&apos;re looking to build a brand, develop a digital product, automate
                business operations, or explore intelligent technology solutions, we&apos;re ready to
                hear what you&apos;re working on. Tell us about your goals, and let&apos;s explore
                how VAYRENIX ENTERPRISES can help you move forward.
              </p>
              <p className="mt-4 text-[15px] font-medium text-[#F8FAFC]/90">
                Every meaningful solution begins with a conversation.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[20px] border border-[#26354B] bg-[#101A2B] aspect-[16/11] lg:aspect-[5/4]">
                {!heroImgError ? (
                  <>
                    <img
                      src={CONTACT_HERO_IMAGE}
                      alt="Minimalist dark navy architectural forms connected by converging sapphire light pathways representing enterprise communication"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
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
                        'radial-gradient(circle at 60% 35%, rgba(52,120,246,0.2), transparent 62%), linear-gradient(145deg, #0B1220, #17243A)',
                    }}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#26354B]/70 bg-[#0B1220]/72 px-5 py-3.5 backdrop-blur-sm text-[12px] text-[#A7B3C7]">
                  <span className="font-medium text-[#F8FAFC]">Business Inquiries &amp; Dialogue</span>
                  <span>Secure Intake</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections 3 & 4: Two-Column Main Contact Section & Functional Form (#101A2B) */}
      <section
        id="contact-form"
        aria-labelledby="contact-left-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-32 scroll-mt-[68px]"
      >
        <div className="vx-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left Column: Inquiry Guidance & Areas */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#75A7FF]">Start an Inquiry</p>
              <h2
                id="contact-left-heading"
                className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[36px] lg:text-[40px] vx-balance"
              >
                Let&apos;s Build Something Meaningful.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#A7B3C7]">
                We work with businesses, founders, teams, and organizations looking to create better
                digital experiences, smarter systems, and more effective ways of operating.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#A7B3C7]">
                Share your project details, business challenge, or collaboration idea. We&apos;ll
                review your inquiry and determine the best way to move forward.
              </p>

              <div className="mt-10 divide-y divide-[#26354B] border-y border-[#26354B]">
                {CONTACT_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div key={area.title} className="flex items-start gap-4 py-5">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#26354B] bg-[#0B1220] text-[#75A7FF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[17px] font-semibold text-[#F8FAFC]">
                          {area.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-[1.6] text-[#A7B3C7]">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 text-[13px] leading-[1.6] text-[#A7B3C7]">
                Official business email, phone number, and office address are intentionally withheld
                here until provided by VAYRENIX ENTERPRISES.
              </p>
            </div>

            {/* Right Column: Functional Contact Form inside Graphite Surface */}
            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[#26354B] bg-[#17243A] p-6 sm:p-9 lg:p-10 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
                <div className="border-b border-[#26354B] pb-6">
                  <h2 className="font-display text-[24px] font-semibold tracking-[-0.015em] text-[#F8FAFC] sm:text-[28px]">
                    Tell Us What You&apos;re Looking to Build.
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#A7B3C7]">
                    Complete the form below with a few details about your inquiry. The more context
                    you provide, the better we can understand your needs.
                  </p>
                </div>

                {submitState === 'success' ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-[14px] border border-[#3478F6]/40 bg-[#3478F6]/15 text-[#75A7FF]">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 font-display text-[24px] font-semibold text-[#F8FAFC]">
                      Inquiry Submitted
                    </h3>
                    <p className="mx-auto mt-3 max-w-[48ch] text-[15px] leading-[1.7] text-[#A7B3C7]">
                      Thank you for reaching out to VAYRENIX ENTERPRISES. Your inquiry has been
                      submitted successfully. We appreciate your interest and will review your
                      message.
                    </p>
                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="mt-8 rounded-[12px] border border-[#26354B] bg-[#0B1220] px-6 py-3 text-[14px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#101A2B] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {/* Honeypot field hidden from real users */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="cf-website-confirm">Leave this field empty</label>
                      <input
                        id="cf-website-confirm"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cf-name"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Full Name <span className="text-[#75A7FF]">*</span>
                        </label>
                        <input
                          id="cf-name"
                          type="text"
                          required
                          maxLength={INQUIRY_LIMITS.fullNameMax}
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                          }}
                          placeholder="Enter your full name"
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="cf-email"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Business Email <span className="text-[#75A7FF]">*</span>
                        </label>
                        <input
                          id="cf-email"
                          type="email"
                          required
                          maxLength={INQUIRY_LIMITS.emailMax}
                          value={businessEmail}
                          onChange={(e) => {
                            setBusinessEmail(e.target.value);
                            if (errors.businessEmail)
                              setErrors((p) => ({ ...p, businessEmail: undefined }));
                          }}
                          placeholder="you@company.com"
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                        />
                        {errors.businessEmail && (
                          <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                            {errors.businessEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cf-company"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Company or Organization{' '}
                          <span className="font-normal text-[#A7B3C7]">(Optional)</span>
                        </label>
                        <input
                          id="cf-company"
                          type="text"
                          maxLength={INQUIRY_LIMITS.companyMax}
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Your company name"
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cf-type"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Inquiry Type <span className="text-[#75A7FF]">*</span>
                        </label>
                        <select
                          id="cf-type"
                          value={inquiryType}
                          onChange={(e) =>
                            setInquiryType(e.target.value as (typeof INQUIRY_TYPE_OPTIONS)[number])
                          }
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] focus:border-[#75A7FF] focus:outline-none transition-colors"
                        >
                          {INQUIRY_TYPE_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#0B1220]">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cf-budget"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Project Budget{' '}
                          <span className="font-normal text-[#A7B3C7]">(Optional)</span>
                        </label>
                        <select
                          id="cf-budget"
                          value={projectBudget}
                          onChange={(e) =>
                            setProjectBudget(
                              e.target.value as (typeof PROJECT_BUDGET_OPTIONS)[number]
                            )
                          }
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] focus:border-[#75A7FF] focus:outline-none transition-colors"
                        >
                          {PROJECT_BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#0B1220]">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="cf-timeline"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Project Timeline <span className="text-[#75A7FF]">*</span>
                        </label>
                        <select
                          id="cf-timeline"
                          value={projectTimeline}
                          onChange={(e) =>
                            setProjectTimeline(
                              e.target.value as (typeof PROJECT_TIMELINE_OPTIONS)[number]
                            )
                          }
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] focus:border-[#75A7FF] focus:outline-none transition-colors"
                        >
                          {PROJECT_TIMELINE_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#0B1220]">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cf-description"
                        className="block text-[13px] font-medium text-[#F8FAFC]"
                      >
                        Project or Inquiry Description <span className="text-[#75A7FF]">*</span>
                      </label>
                      <textarea
                        id="cf-description"
                        required
                        rows={5}
                        maxLength={INQUIRY_LIMITS.descriptionMax}
                        value={description}
                        onChange={(e) => {
                          setDescription(e.target.value);
                          if (errors.description)
                            setErrors((p) => ({ ...p, description: undefined }));
                        }}
                        placeholder="Tell us about your project, business challenge, goals, or the solution you're interested in exploring."
                        className="mt-2 w-full resize-y rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] leading-[1.65] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                      />
                      {errors.description && (
                        <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                          {errors.description}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cf-website"
                          className="block text-[13px] font-medium text-[#F8FAFC]"
                        >
                          Website or Portfolio Link{' '}
                          <span className="font-normal text-[#A7B3C7]">(Optional)</span>
                        </label>
                        <input
                          id="cf-website"
                          type="url"
                          maxLength={INQUIRY_LIMITS.urlMax}
                          value={websiteUrl}
                          onChange={(e) => {
                            setWebsiteUrl(e.target.value);
                            if (errors.websiteUrl)
                              setErrors((p) => ({ ...p, websiteUrl: undefined }));
                          }}
                          placeholder="https://yourcompany.com"
                          className="mt-2 w-full rounded-[12px] border border-[#26354B] bg-[#0B1220] px-4 py-3 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                        />
                        {errors.websiteUrl && (
                          <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                            {errors.websiteUrl}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className="block text-[13px] font-medium text-[#F8FAFC]">
                          Preferred Communication Method
                        </span>
                        <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-[12px] border border-[#26354B] bg-[#0B1220] p-1">
                          {COMMUNICATION_OPTIONS.map((option) => {
                            const active = preferredCommunication === option;
                            const shortLabel =
                              option === 'Schedule a meeting' ? 'Meeting' : option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setPreferredCommunication(option)}
                                aria-pressed={active}
                                className={`rounded-[8px] px-2 py-2 text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                  active
                                    ? 'bg-[#3478F6] text-white'
                                    : 'text-[#A7B3C7] hover:text-[#F8FAFC]'
                                }`}
                              >
                                {shortLabel}
                              </button>
                            );
                          })}
                        </div>
                        {preferredCommunication === 'WhatsApp' && (
                          <p className="mt-1.5 text-[12px] text-[#A7B3C7]">
                            Available if officially provided by VAYRENIX ENTERPRISES.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Privacy Consent */}
                    <div className="border-t border-[#26354B] pt-5">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacyConsent}
                          onChange={(e) => {
                            setPrivacyConsent(e.target.checked);
                            if (errors.privacyConsent)
                              setErrors((p) => ({ ...p, privacyConsent: undefined }));
                          }}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-[#26354B] bg-[#0B1220] accent-[#3478F6]"
                        />
                        <span className="text-[13px] leading-[1.6] text-[#A7B3C7]">
                          I agree that VAYRENIX ENTERPRISES may use the information I provide to
                          respond to my inquiry in accordance with its{' '}
                          <button
                            type="button"
                            onClick={() => onOpenLegal('privacy')}
                            className="text-[#75A7FF] underline underline-offset-2 hover:text-[#F8FAFC] cursor-pointer"
                          >
                            Privacy Policy
                          </button>
                          .
                        </span>
                      </label>
                      {errors.privacyConsent && (
                        <p className="mt-2 text-[12px] text-[#FCA5A5]" role="alert">
                          {errors.privacyConsent}
                        </p>
                      )}
                    </div>

                    {submitState === 'error' && submitErrorMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-[12px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-4 text-[13px] text-[#FCA5A5]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitErrorMessage}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-7 py-3.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#2967DB] disabled:opacity-65 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Submitting Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Your Inquiry</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Direct Contact Options (#0B1220) */}
      <section
        aria-labelledby="direct-contact-heading"
        className="w-full bg-[#0B1220] border-t border-[#26354B] py-20 sm:py-24 lg:py-28"
      >
        <div className="vx-container">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">Direct Channels</p>
            <h2
              id="direct-contact-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[42px] vx-balance"
            >
              Prefer a Direct Conversation?
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#A7B3C7]">
              Choose the communication channel that works best for you. Verified direct links will
              appear below as official company contact details are released.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.title}
                  className="flex flex-col justify-between rounded-[16px] border border-[#26354B] bg-[#101A2B] p-6"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#26354B] bg-[#0B1220] text-[#75A7FF]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-[19px] font-semibold text-[#F8FAFC]">
                      {channel.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#A7B3C7]">
                      {channel.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-[#26354B] pt-4 text-[12px] font-medium text-[#75A7FF]">
                    {channel.statusLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: What Happens Next? (#101A2B) */}
      <section
        aria-labelledby="next-steps-heading"
        className="w-full bg-[#101A2B] border-t border-[#26354B] py-20 sm:py-24 lg:py-28"
      >
        <div className="vx-container">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-medium text-[#75A7FF]">What Happens Next?</p>
            <h2
              id="next-steps-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F8FAFC] sm:text-[38px] lg:text-[42px] vx-balance"
            >
              A Simple Path From Inquiry to Opportunity.
            </h2>
          </div>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-x-0 top-[23px] h-px bg-[#26354B]"
            />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {NEXT_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative border-l border-[#26354B] pl-6 md:border-l-0 md:pl-0"
                >
                  <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220] font-mono text-[14px] font-medium text-[#75A7FF] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-semibold text-[#F8FAFC]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A7B3C7]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: FAQ Section (#F2F5FA Ice White Editorial Contrast) */}
      <section
        aria-labelledby="faq-heading"
        className="w-full bg-[#F2F5FA] text-[#101828] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#3478F6]">Frequently Asked Questions</p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#101828] sm:text-[38px] lg:text-[42px] vx-balance"
            >
              Clear Answers Before You Reach Out.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#DCE3ED] border-y border-[#DCE3ED]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-[19px] font-semibold leading-[1.3] text-[#101828] sm:text-[21px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#3478F6] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 max-w-[68ch] text-[15px] leading-[1.7] text-[#475467]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Final Call to Action (#101A2B) */}
      <section
        aria-labelledby="contact-cta-heading"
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

        <div className="relative z-10 mx-auto max-w-[880px] px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[13px] font-medium text-[#75A7FF]">Begin Today</p>
          <h2
            id="contact-cta-heading"
            className="mt-4 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F8FAFC] sm:text-[44px] lg:text-[50px] vx-balance"
          >
            Every Great Project Starts With a Conversation.
          </h2>
          <p className="mx-auto mt-6 max-w-[56ch] text-[16px] leading-[1.7] text-[#A7B3C7] lg:text-[17px]">
            Let&apos;s explore what we can create, improve, automate, or build together.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#2967DB] whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center rounded-[12px] border border-[#26354B] bg-[#0B1220]/70 px-6 py-3.5 text-[15px] font-medium text-[#F8FAFC] transition-colors hover:border-[#75A7FF]/60 hover:bg-[#17243A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
