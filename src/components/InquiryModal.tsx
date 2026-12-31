import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  submitInquiryToFirestore,
  INQUIRY_LIMITS,
  INQUIRY_TYPE_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
} from '../lib/firebase';
import type { LegalDocType } from './LegalModal';

interface InquiryModalProps {
  isOpen: boolean;
  defaultTopic: string;
  title: string;
  onClose: () => void;
  onOpenLegal: (docType: LegalDocType) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
  consent?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function matchInquiryOption(raw: string): (typeof INQUIRY_TYPE_OPTIONS)[number] {
  const found = INQUIRY_TYPE_OPTIONS.find(
    (option) => option.toLowerCase() === raw.toLowerCase()
  );
  if (found) return found;
  if (raw.toLowerCase().includes('content')) return 'Content Writing & Copywriting';
  if (raw.toLowerCase().includes('solution') || raw.toLowerCase().includes('strategy')) {
    return 'Custom Technology Solutions';
  }
  return 'General Inquiry';
}

export function InquiryModal({
  isOpen,
  defaultTopic,
  title,
  onClose,
  onOpenLegal,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState<(typeof INQUIRY_TYPE_OPTIONS)[number]>(
    matchInquiryOption(defaultTopic)
  );
  const [timeline, setTimeline] =
    useState<(typeof PROJECT_TIMELINE_OPTIONS)[number]>('Within 1–3 months');
  const [brief, setBrief] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const openedAtRef = useRef<number>(Date.now());

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = Date.now();
      setTopic(matchInquiryOption(defaultTopic));
      setErrors({});
      setSubmitted(false);
      setSubmitError('');
    }
  }, [isOpen, defaultTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < INQUIRY_LIMITS.fullNameMin) {
      next.name = 'Please enter your full name.';
    }
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please provide a valid business email address.';
    }
    if (brief.trim().length < INQUIRY_LIMITS.descriptionMin) {
      next.brief = `Please share a brief overview (at least ${INQUIRY_LIMITS.descriptionMin} characters).`;
    }
    if (!consent) {
      next.consent = 'Please confirm privacy consent before submitting.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    if (Date.now() - openedAtRef.current < 1200) {
      setSubmitError('Please review your details briefly before submitting.');
      return;
    }

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      await submitInquiryToFirestore({
        fullName: name,
        businessEmail: email,
        company,
        inquiryType: topic,
        projectTimeline: timeline,
        description: brief,
        preferredCommunication: 'Email',
        privacyConsent: true,
        source: 'inquiry_modal',
      });
      setSubmitted(true);
    } catch {
      setSubmitError('Unable to submit your inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setConsent(false);
    setErrors({});
    setSubmitted(false);
    setSubmitError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0B1220]/82 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[20px] border border-[#26354B] bg-[#101A2B] p-6 sm:p-8 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#26354B] pb-5">
          <div>
            <p className="text-[12px] font-medium text-[#75A7FF]">VAYRENIX ENTERPRISES</p>
            <h2
              id="inquiry-modal-title"
              className="mt-1.5 font-display text-[24px] font-semibold tracking-[-0.015em] text-[#F8FAFC]"
            >
              {submitted ? 'Inquiry Submitted' : title || 'Start a Conversation'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#26354B] text-[#A7B3C7] transition-colors hover:bg-[#17243A] hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#3478F6]/40 bg-[#3478F6]/15 text-[#75A7FF]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-[22px] font-semibold text-[#F8FAFC]">
              Thank you for reaching out.
            </h3>
            <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#A7B3C7]">
              Thank you for reaching out to VAYRENIX ENTERPRISES. Your inquiry regarding{' '}
              <span className="text-[#F8FAFC]">{topic}</span> has been submitted successfully. We
              appreciate your interest and will review your message.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-[12px] bg-[#3478F6] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="inq-hp">Leave empty</label>
              <input
                id="inq-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-name" className="block text-[13px] font-medium text-[#F8FAFC]">
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  maxLength={INQUIRY_LIMITS.fullNameMax}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                />
                {errors.name && (
                  <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="inq-email" className="block text-[13px] font-medium text-[#F8FAFC]">
                  Business Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  maxLength={INQUIRY_LIMITS.emailMax}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-company" className="block text-[13px] font-medium text-[#F8FAFC]">
                  Organization <span className="text-[#A7B3C7] font-normal">(Optional)</span>
                </label>
                <input
                  id="inq-company"
                  type="text"
                  maxLength={INQUIRY_LIMITS.companyMax}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your company name"
                  className="mt-2 w-full rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inq-topic" className="block text-[13px] font-medium text-[#F8FAFC]">
                  Inquiry Type
                </label>
                <select
                  id="inq-topic"
                  value={topic}
                  onChange={(e) =>
                    setTopic(e.target.value as (typeof INQUIRY_TYPE_OPTIONS)[number])
                  }
                  className="mt-2 w-full rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] focus:border-[#75A7FF] focus:outline-none transition-colors"
                >
                  {INQUIRY_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0B1220]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="inq-timeline" className="block text-[13px] font-medium text-[#F8FAFC]">
                Project Timeline
              </label>
              <select
                id="inq-timeline"
                value={timeline}
                onChange={(e) =>
                  setTimeline(e.target.value as (typeof PROJECT_TIMELINE_OPTIONS)[number])
                }
                className="mt-2 w-full rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] focus:border-[#75A7FF] focus:outline-none transition-colors"
              >
                {PROJECT_TIMELINE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#0B1220]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="inq-brief" className="block text-[13px] font-medium text-[#F8FAFC]">
                Project or Inquiry Description
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                maxLength={INQUIRY_LIMITS.descriptionMax}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                }}
                placeholder="Share your goals, challenge, or the solution you would like to explore..."
                className="mt-2 w-full resize-none rounded-[10px] border border-[#26354B] bg-[#0B1220] px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#F8FAFC] placeholder:text-[#A7B3C7]/55 focus:border-[#75A7FF] focus:outline-none transition-colors"
              />
              {errors.brief && (
                <p className="mt-1.5 text-[12px] text-[#FCA5A5]" role="alert">
                  {errors.brief}
                </p>
              )}
            </div>

            <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                }}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#3478F6]"
              />
              <span className="text-[12px] leading-[1.55] text-[#A7B3C7]">
                I agree that VAYRENIX ENTERPRISES may use this information to respond in accordance
                with its{' '}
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
            {errors.consent && (
              <p className="text-[12px] text-[#FCA5A5]" role="alert">
                {errors.consent}
              </p>
            )}

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[10px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-[12px] text-[#FCA5A5]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-[12px] border border-[#26354B] px-5 py-2.5 text-[14px] font-medium text-[#A7B3C7] transition-colors hover:bg-[#17243A] hover:text-[#F8FAFC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#3478F6] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2967DB] disabled:opacity-65 cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Submitting...' : 'Send Your Inquiry'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
