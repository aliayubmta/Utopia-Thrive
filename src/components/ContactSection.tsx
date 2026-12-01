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
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  focusTrigger,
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
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#131F2C] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Full-Bleed Dark-Scrimmed Background Photo matching reference Kontakt band */}
      <img
        src={IMAGES.heroCollaboration}
        alt=""
        aria-hidden="true"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131F2C]/92 via-[#192F44]/90 to-[#131F2C]/95"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Bold Heading matching reference Kontakt */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DEC06B] mb-2.5">
            YOUR NEXT CHAPTER STARTS HERE
          </p>
          <h2
            id="contact-heading"
            className="font-display font-extrabold tracking-tight text-white text-balance leading-[1.1] text-[clamp(1.85rem,3.6vw,2.85rem)] mb-3"
          >
            Let&apos;s Make Meaningful Progress.
          </h2>
          <p className="text-sm sm:text-base text-[#EBF1F6]/85 leading-relaxed">
            Tell us what you are working towards. Whether you are looking for
            talent, people and culture support, career guidance or professional
            development, we&apos;d love to hear from you.
          </p>
        </div>

        {/* Minimalist Dark-Surface Form matching reference Kontakt inputs + gold pill CTA */}
        <div className="max-w-2xl mx-auto">
          {submissionResult ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-lg bg-[#192F44] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-full bg-[#DEC06B] text-[#192F44] inline-flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    Your WhatsApp Enquiry Is Ready
                  </h3>
                  <p className="text-sm text-[#EBF1F6]/85 mt-1 leading-relaxed">
                    If WhatsApp did not open automatically, use the button below
                    to send your formatted enquiry directly to{' '}
                    <span className="font-semibold text-[#DEC06B]">
                      {COMPANY.telephoneDisplay}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="rounded bg-[#131F2C] border border-white/10 p-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#DEC06B] mb-2">
                  Message Preview
                </p>
                <pre className="whitespace-pre-wrap font-sans text-sm text-[#EBF1F6] leading-relaxed">
                  {submissionResult.formattedMessage}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={submissionResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-6 py-3 rounded-full bg-[#DEC06B] text-[#192F44] font-display font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#e7ce84] transition-colors"
                >
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="min-h-[46px] px-5 py-3 rounded-full border border-white/25 bg-white/5 text-white font-display font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#DEC06B]" aria-hidden="true" />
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
                  className="min-h-[46px] px-4 py-3 text-sm font-semibold text-[#EBF1F6]/80 hover:text-white transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enquiry-full-name" className="sr-only">
                    Full Name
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
                    placeholder="Full Name *"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'error-full-name' : undefined
                    }
                    className={`w-full min-h-[48px] px-4 py-3 rounded border bg-[#192F44]/65 text-white placeholder:text-[#EBF1F6]/60 text-sm transition-colors focus:outline-none focus:bg-[#192F44] focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-400 focus:ring-red-400/40'
                        : 'border-white/20 focus:border-[#DEC06B] focus:ring-[#DEC06B]/30'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="sr-only">
                    Email Address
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
                    placeholder="Email Address *"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full min-h-[48px] px-4 py-3 rounded border bg-[#192F44]/65 text-white placeholder:text-[#EBF1F6]/60 text-sm transition-colors focus:outline-none focus:bg-[#192F44] focus:ring-2 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-400/40'
                        : 'border-white/20 focus:border-[#DEC06B] focus:ring-[#DEC06B]/30'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-service" className="sr-only">
                  Service of Interest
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
                  className={`w-full min-h-[48px] px-4 py-3 rounded border bg-[#192F44] text-white text-sm transition-colors focus:outline-none focus:ring-2 ${
                    errors.service
                      ? 'border-red-400 focus:ring-red-400/40'
                      : 'border-white/20 focus:border-[#DEC06B] focus:ring-[#DEC06B]/30'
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
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enquiry-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    handleFieldChange('message', e.target.value)
                  }
                  placeholder="Your Message *"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'error-message' : undefined
                  }
                  className={`w-full px-4 py-3 rounded border bg-[#192F44]/65 text-white placeholder:text-[#EBF1F6]/60 text-sm transition-colors focus:outline-none focus:bg-[#192F44] focus:ring-2 resize-y ${
                    errors.message
                      ? 'border-red-400 focus:ring-red-400/40'
                      : 'border-white/20 focus:border-[#DEC06B] focus:ring-[#DEC06B]/30'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-3 flex flex-col items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#DEC06B] text-[#192F44] font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase inline-flex items-center justify-center gap-2 whitespace-nowrap hover:bg-[#e7ce84] disabled:opacity-60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#131F2C]"
                >
                  <span>
                    {isSubmitting ? 'Preparing WhatsApp...' : 'Send via WhatsApp'}
                  </span>
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs text-[#EBF1F6]/80">
                  <a
                    href={COMPANY.telephoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#DEC06B] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
                    <span>{COMPANY.telephoneDisplay}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
                    <span>{COMPANY.location}</span>
                  </span>
                  <a
                    href={COMPANY.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#DEC06B] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
                    <span>{COMPANY.websiteDisplay}</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
