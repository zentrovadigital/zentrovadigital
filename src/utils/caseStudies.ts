import { isValidWhatsAppNumber } from './agency';

export type AppRoute =
  | 'zentrova'
  | 'aurelia-residences'
  | 'lumiere-dental';

export function parseRouteFromHash(hash: string): AppRoute {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (normalized === 'case-study/aurelia-residences') {
    return 'aurelia-residences';
  }
  if (normalized === 'case-study/lumiere-dental') {
    return 'lumiere-dental';
  }
  return 'zentrova';
}

export function routeToHash(route: AppRoute): string {
  if (route === 'aurelia-residences') {
    return '#/case-study/aurelia-residences';
  }
  if (route === 'lumiere-dental') {
    return '#/case-study/lumiere-dental';
  }
  return '#/';
}

export const AURELIA_PRICE_MIN = 1_800_000;
export const AURELIA_PRICE_MAX = 5_000_000;

export interface AureliaRoiBreakdown {
  propertyPrice: number;
  downPayment: number;
  monthlyInstallment: number;
  annualRentalIncome: number;
  monthlyRentalIncome: number;
  handoverBalance: number;
  monthsDuringConstruction: number;
  constructionPaymentsTotal: number;
  budgetTier: string;
}

export function getBudgetTierForPrice(price: number): string {
  if (price < 2_500_000) return '1.85M – 2.5M AED';
  if (price < 3_500_000) return '2.5M – 3.5M AED';
  return '3.5M – 5M+ AED';
}

export function calculateAureliaRoi(rawPrice: number): AureliaRoiBreakdown {
  const propertyPrice = Math.min(
    AURELIA_PRICE_MAX,
    Math.max(AURELIA_PRICE_MIN, Math.round(rawPrice / 50_000) * 50_000)
  );
  const downPayment = Math.round(propertyPrice * 0.2);
  const monthlyInstallment = Math.round(propertyPrice * 0.01);
  const monthsDuringConstruction = 36;
  const constructionPaymentsTotal = monthlyInstallment * monthsDuringConstruction;
  const handoverBalance = Math.max(
    0,
    propertyPrice - downPayment - constructionPaymentsTotal
  );
  const annualRentalIncome = Math.round(propertyPrice * 0.085);
  const monthlyRentalIncome = Math.round(annualRentalIncome / 12);

  return {
    propertyPrice,
    downPayment,
    monthlyInstallment,
    annualRentalIncome,
    monthlyRentalIncome,
    handoverBalance,
    monthsDuringConstruction,
    constructionPaymentsTotal,
    budgetTier: getBudgetTierForPrice(propertyPrice),
  };
}

export interface AureliaLeadInput {
  name: string;
  whatsapp: string;
  budget: string;
}

export interface AureliaLeadErrors {
  name?: string;
  whatsapp?: string;
  budget?: string;
}

export function validateAureliaLead(input: AureliaLeadInput): AureliaLeadErrors {
  const errors: AureliaLeadErrors = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const phoneWithCode = input.whatsapp.trim().startsWith('+')
    ? input.whatsapp.trim()
    : `+971 ${input.whatsapp.trim()}`;
  if (!input.whatsapp.trim() || !isValidWhatsAppNumber(phoneWithCode)) {
    errors.whatsapp = 'Enter a valid UAE or international WhatsApp number.';
  }
  if (!input.budget.trim()) {
    errors.budget = 'Please choose your investment budget.';
  }
  return errors;
}

export interface LumiereBookingInput {
  name: string;
  phone: string;
  treatment: string;
}

export interface LumiereBookingErrors {
  name?: string;
  phone?: string;
  treatment?: string;
}

export function validateLumiereBooking(
  input: LumiereBookingInput
): LumiereBookingErrors {
  const errors: LumiereBookingErrors = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidWhatsAppNumber(input.phone)) {
    errors.phone = 'Enter a valid UAE phone or WhatsApp number.';
  }
  if (!input.treatment.trim()) {
    errors.treatment = 'Please select your preferred treatment.';
  }
  return errors;
}

export function formatAedNumber(amount: number): string {
  return new Intl.NumberFormat('en-AE', {
    maximumFractionDigits: 0,
  }).format(amount);
}
