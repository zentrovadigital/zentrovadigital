import type { CaseStudy, WorkCategory } from '../data/agencyData';

export interface InquiryFormData {
  name: string;
  businessName: string;
  whatsapp: string;
  service: string;
  notes?: string;
}

export interface InquiryFormErrors {
  name?: string;
  businessName?: string;
  whatsapp?: string;
  service?: string;
}

export interface SubmittedInquiry extends InquiryFormData {
  id: string;
  submittedAt: string;
}

export function filterCaseStudies(
  studies: CaseStudy[],
  category: WorkCategory
): CaseStudy[] {
  if (category === 'All') {
    return studies;
  }
  return studies.filter((study) => study.category === category);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidWhatsAppNumber(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed) return false;
  // Allow +, digits, spaces, hyphens, parentheses
  if (!/^[+\d][\d\s\-()]*$/.test(trimmed)) return false;
  const digits = normalizePhoneDigits(trimmed);
  return digits.length >= 8 && digits.length <= 15;
}

export function validateInquiryForm(data: InquiryFormData): InquiryFormErrors {
  const errors: InquiryFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business or brand name.';
  }

  if (!isValidWhatsAppNumber(data.whatsapp)) {
    errors.whatsapp = 'Enter a valid WhatsApp number (e.g. +971 50 123 4567).';
  }

  if (!data.service.trim()) {
    errors.service = 'Please select the service or package you need.';
  }

  return errors;
}

export function buildWhatsAppUrl(
  recipientNumber: string,
  inquiry?: Partial<InquiryFormData>
): string {
  const cleanRecipient = normalizePhoneDigits(recipientNumber);

  const lines = [
    'Hi Zentrova Digital, I would like to book a free growth audit.',
  ];

  if (inquiry?.name?.trim()) {
    lines.push(`Name: ${inquiry.name.trim()}`);
  }
  if (inquiry?.businessName?.trim()) {
    lines.push(`Business: ${inquiry.businessName.trim()}`);
  }
  if (inquiry?.service?.trim()) {
    lines.push(`Interested In: ${inquiry.service.trim()}`);
  }
  if (inquiry?.whatsapp?.trim()) {
    lines.push(`WhatsApp: ${inquiry.whatsapp.trim()}`);
  }
  if (inquiry?.notes?.trim()) {
    lines.push(`Goals: ${inquiry.notes.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanRecipient}?text=${encoded}`;
}

export function formatAedAmount(amount: number): string {
  return `${new Intl.NumberFormat('en-AE', {
    maximumFractionDigits: 0,
  }).format(amount)} AED`;
}
