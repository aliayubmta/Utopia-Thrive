import { COMPANY, SERVICES } from '../data/utopiaData';

export interface EnquiryFormData {
  fullName: string;
  email: string;
  service: string;
  message: string;
}

export interface EnquiryValidationErrors {
  fullName?: string;
  email?: string;
  service?: string;
  message?: string;
}

export interface EnquirySubmissionResult {
  whatsappUrl: string;
  formattedMessage: string;
  submittedAt: string;
}

export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((s) => s.title),
  'General Enquiry',
];

export function validateEnquiryForm(
  data: EnquiryFormData,
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.';
  }

  const trimmedEmail = data.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  if (!data.service.trim()) {
    errors.service = 'Please select a service of interest.';
  }

  const trimmedMessage = data.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please share a brief message about what you are working towards.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Please provide a little more detail (at least 10 characters).';
  }

  return errors;
}

export function formatWhatsAppEnquiry(data: EnquiryFormData): string {
  const lines = [
    'Hello Utopia Thrive,',
    '',
    'I would like to make an enquiry:',
    `Name: ${data.fullName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Service of Interest: ${data.service.trim()}`,
    '',
    'Message:',
    data.message.trim(),
  ];
  return lines.join('\n');
}

export function buildWhatsAppUrl(data: EnquiryFormData): string {
  const text = encodeURIComponent(formatWhatsAppEnquiry(data));
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

/**
 * Structured submission handler ready to connect to a backend API, CRM, or email
 * service (e.g., fetch('/api/enquiries', { method: 'POST', ... })) while
 * preparing the WhatsApp handoff immediately.
 */
export async function submitEnquiry(
  data: EnquiryFormData,
): Promise<EnquirySubmissionResult> {
  const formattedMessage = formatWhatsAppEnquiry(data);
  const whatsappUrl = buildWhatsAppUrl(data);

  return {
    whatsappUrl,
    formattedMessage,
    submittedAt: new Date().toISOString(),
  };
}
