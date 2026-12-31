import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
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
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0B1220]/82 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-[540px] rounded-[20px] border border-[#26354B] bg-[#101A2B] p-6 sm:p-8 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#26354B] pb-4">
          <div>
            <p className="text-[12px] font-medium text-[#75A7FF]">VAYRENIX ENTERPRISES</p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-display text-[22px] font-semibold text-[#F8FAFC]"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#26354B] text-[#A7B3C7] hover:bg-[#17243A] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-[14px] leading-[1.68] text-[#A7B3C7]">
          {isPrivacy ? (
            <>
              <p>
                Information submitted through the VAYRENIX ENTERPRISES contact form is stored
                securely in Cloud Firestore and restricted strictly to authorized review for
                responding to your business inquiry.
              </p>
              <p>
                Submitted inquiries are not publicly readable or listed. Official corporate legal
                entity details, data-protection contact information, and retention schedules should
                be added here before broad public launch.
              </p>
            </>
          ) : (
            <>
              <p>
                This website presents the services, identity, and conceptual architectures of
                VAYRENIX ENTERPRISES. Submitting an inquiry does not establish a binding commercial
                contract until scope and terms are mutually agreed in writing.
              </p>
              <p>
                Formal Terms of Service governing commercial engagements, intellectual property,
                and jurisdiction will be published here once finalized by the company.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[10px] bg-[#3478F6] px-5 py-2 text-[14px] font-medium text-white hover:bg-[#2967DB] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
