import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Globe,
  Send,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { COMPANY, IMAGES } from '../data/utopiaData';
import {
  EnquiryFormData,
  EnquirySubmissionResult,
  EnquiryValidationErrors,
  SERVICE_OPTIONS,
  submitEnquiry,
  validateEnquiryForm,
} from '../services/enquiryService';

interface ContactSectionProps {
  preselectedService: string;
  focusTrigger: number;
  onStartConversation: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  focusTrigger,
  onStartConversation,
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    service: preselectedService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<EnquirySubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setSubmissionResult(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const handleFieldChange = (
    field: keyof EnquiryFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEnquiry(formData);
      setSubmissionResult(result);

      const anchor = document.createElement('a');
      anchor.href = result.whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submissionResult) return;
    try {
      await navigator.clipboard.writeText(submissionResult.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      service: preselectedService || SERVICE_OPTIONS[0],
      message: '',
    });
    setErrors({});
    setSubmissionResult(null);
    setCopied(false);
  };

  return (
    <>
      {/* Full-Width Navy CTA Banner matching hr4_5aa39127.jpg */}
      <section
        aria-labelledby="cta-banner-heading"
        className="relative bg-[#102236] text-white py-12 sm:py-14 overflow-hidden"
      >
        <img
          src={IMAGES.leadershipWorkshop}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102236]/95 via-[#102236]/85 to-[#102236]/75"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="cta-banner-heading"
              className="font-display font-extrabold tracking-tight text-white text-balance leading-[1.18] text-[clamp(1.5rem,2.8vw,2.2rem)] mb-2"
            >
              Great Organisations Don&apos;t Just Manage People. They Help
              People Become Great.
            </h2>
            <p className="text-sm sm:text-base text-[#EBF1F6]/85">
              Let&apos;s build a workplace where people and performance move
              forward together.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onStartConversation}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded bg-[#B89347] text-white font-display font-bold text-xs sm:text-sm tracking-[0.08em] uppercase hover:bg-[#9E7C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEC06B]"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#FAF8F4] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Contact Narrative & Verified Info */}
            <div className="lg:col-span-5 min-w-0">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#7D6221] mb-2.5">
                YOUR NEXT CHAPTER STARTS HERE
              </p>

              <h2
                id="contact-heading"
                className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.75rem,3.3vw,2.6rem)] mb-4"
              >
                Let&apos;s Make Meaningful Progress.
              </h2>

              <p className="text-sm sm:text-base text-[#4A5D6E] leading-relaxed mb-8">
                Tell us what you are working towards. Whether you are looking
                for talent, people and culture support, career guidance or
                professional development, we&apos;d love to hear from you.
              </p>

              <div className="divide-y divide-[#192F44]/10 border-t border-b border-[#192F44]/10">
                <a
                  href={COMPANY.telephoneHref}
                  className="py-4 flex items-center gap-4 group min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] rounded"
                >
                  <span className="w-11 h-11 rounded border border-[#92752C]/30 bg-white text-[#92752C] inline-flex items-center justify-center shrink-0 group-hover:bg-[#102236] group-hover:text-[#DEC06B] transition-colors">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[#4A5D6E]">
                      Telephone &amp; WhatsApp
                    </p>
                    <p className="font-display font-bold text-base text-[#192F44] group-hover:text-[#385E7E] transition-colors tabular-nums">
                      {COMPANY.telephoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="py-4 flex items-center gap-4 min-h-[60px]">
                  <span className="w-11 h-11 rounded border border-[#92752C]/30 bg-white text-[#92752C] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[#4A5D6E]">
                      Location
                    </p>
                    <p className="font-display font-bold text-base text-[#192F44]">
                      {COMPANY.location}
                    </p>
                  </div>
                </div>

                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center gap-4 group min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] rounded"
                >
                  <span className="w-11 h-11 rounded border border-[#92752C]/30 bg-white text-[#92752C] inline-flex items-center justify-center shrink-0 group-hover:bg-[#102236] group-hover:text-[#DEC06B] transition-colors">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[#4A5D6E]">
                      Website
                    </p>
                    <p className="font-display font-bold text-base text-[#192F44] group-hover:text-[#385E7E] transition-colors truncate">
                      {COMPANY.websiteDisplay}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Clean Bordered Enquiry Card */}
            <div className="lg:col-span-7 min-w-0">
              <div className="bg-white rounded-md p-6 sm:p-8 lg:p-10 border border-[#192F44]/10 shadow-[0_12px_36px_rgba(16,34,54,0.06)]">
                {submissionResult ? (
                  <div role="status" aria-live="polite" className="space-y-6">
                    <div className="flex items-start gap-3.5">
                      <span className="w-11 h-11 rounded bg-[#EBF1F6] text-[#385E7E] inline-flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-xl text-[#192F44]">
                          Your WhatsApp Enquiry Is Ready
                        </h3>
                        <p className="text-sm sm:text-base text-[#4A5D6E] mt-1 leading-relaxed">
                          If WhatsApp did not open automatically, use the button
                          below to send your formatted enquiry directly to{' '}
                          <span className="font-semibold text-[#192F44]">
                            {COMPANY.telephoneDisplay}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="rounded bg-[#FAF8F4] border border-[#192F44]/10 p-4">
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#4A5D6E] mb-2">
                        Message Preview
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-sm text-[#192F44] leading-relaxed">
                        {submissionResult.formattedMessage}
                      </pre>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                      <a
                        href={submissionResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[46px] px-6 py-3 rounded bg-[#102236] text-white font-display font-bold text-xs tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#385E7E] transition-colors"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ExternalLink className="w-4 h-4 text-[#DEC06B]" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="min-h-[46px] px-5 py-3 rounded border border-[#192F44]/20 bg-white text-[#192F44] font-display font-semibold text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:bg-[#EBF1F6]/60 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#385E7E]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[46px] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#4A5D6E] hover:text-[#192F44] transition-colors"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-full-name"
                          className="block font-display font-bold text-xs tracking-wider uppercase text-[#192F44] mb-2"
                        >
                          Full Name <span className="text-[#7D6221]">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="enquiry-full-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={(e) =>
                            handleFieldChange('fullName', e.target.value)
                          }
                          placeholder="e.g. Sarah Namukasa"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'error-full-name' : undefined
                          }
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded border bg-[#FAF8F4]/50 text-[#192F44] placeholder:text-[#687A8A] text-sm transition-colors focus:outline-none focus:bg-white focus:ring-2 ${
                            errors.fullName
                              ? 'border-red-600 focus:ring-red-600/30'
                              : 'border-[#192F44]/15 focus:border-[#385E7E] focus:ring-[#385E7E]/25'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-full-name"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block font-display font-bold text-xs tracking-wider uppercase text-[#192F44] mb-2"
                        >
                          Email Address <span className="text-[#7D6221]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          placeholder="e.g. sarah@company.co.ug"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'error-email' : undefined
                          }
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded border bg-[#FAF8F4]/50 text-[#192F44] placeholder:text-[#687A8A] text-sm transition-colors focus:outline-none focus:bg-white focus:ring-2 ${
                            errors.email
                              ? 'border-red-600 focus:ring-red-600/30'
                              : 'border-[#192F44]/15 focus:border-[#385E7E] focus:ring-[#385E7E]/25'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block font-display font-bold text-xs tracking-wider uppercase text-[#192F44] mb-2"
                      >
                        Service of Interest{' '}
                        <span className="text-[#7D6221]">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={formData.service}
                        onChange={(e) =>
                          handleFieldChange('service', e.target.value)
                        }
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'error-service' : undefined
                        }
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded border bg-[#FAF8F4]/50 text-[#192F44] text-sm transition-colors focus:outline-none focus:bg-white focus:ring-2 ${
                          errors.service
                            ? 'border-red-600 focus:ring-red-600/30'
                            : 'border-[#192F44]/15 focus:border-[#385E7E] focus:ring-[#385E7E]/25'
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="error-service"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block font-display font-bold text-xs tracking-wider uppercase text-[#192F44] mb-2"
                      >
                        Message <span className="text-[#7D6221]">*</span>
                      </label>
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          handleFieldChange('message', e.target.value)
                        }
                        placeholder="Share what you are working towards..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'error-message' : undefined
                        }
                        className={`w-full px-4 py-3 rounded border bg-[#FAF8F4]/50 text-[#192F44] placeholder:text-[#687A8A] text-sm transition-colors focus:outline-none focus:bg-white focus:ring-2 resize-y ${
                          errors.message
                            ? 'border-red-600 focus:ring-red-600/30'
                            : 'border-[#192F44]/15 focus:border-[#385E7E] focus:ring-[#385E7E]/25'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded bg-[#102236] text-white font-display font-bold text-xs tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2.5 whitespace-nowrap hover:bg-[#385E7E] disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E]"
                      >
                        <span>
                          {isSubmitting
                            ? 'Preparing WhatsApp...'
                            : 'Send via WhatsApp'}
                        </span>
                        <Send className="w-4 h-4 text-[#DEC06B] shrink-0" aria-hidden="true" />
                      </button>

                      <p className="text-xs text-[#4A5D6E]">
                        Direct WhatsApp:{' '}
                        <span className="font-semibold text-[#192F44] tabular-nums">
                          {COMPANY.telephoneDisplay}
                        </span>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
