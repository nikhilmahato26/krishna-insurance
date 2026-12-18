export type InsuranceIconName =
  | 'HeartHandshake'
  | 'HeartPulse'
  | 'CarFront'
  | 'Bike'
  | 'Truck'
  | 'ShieldCheck'
  | 'House'
  | 'Plane'
  | 'Store'
  | 'HardHat'
  | 'Flame'
  | 'ShieldPlus';

export interface InsuranceFAQ {
  question: string;
  answer: string;
}

export interface InsuranceProduct {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  iconName: InsuranceIconName;
  shortDescription: string;
  heroTagline: string;
  overview: string;
  keyBenefits: string[];
  whoShouldConsider: string[];
  documentationExamples: string[];
  faqs: InsuranceFAQ[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

export interface StatisticItem {
  id: string;
  displayValue: string;
  label: string;
  iconName: 'UsersRound' | 'Award' | 'ShieldCheck';
  verified: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  location?: string;
  rating: number;
  review: string;
  verified: boolean;
  hasPermission: boolean;
}

export interface SocialLinkItem {
  id: 'instagram' | 'facebook';
  label: string;
  url: string;
  enabled: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ConsultationFormValues {
  fullName: string;
  mobileNumber: string;
  insuranceType: string;
  requirement: string;
}

export interface PartnershipFormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  state: string;
  currentProfession: string;
  experience:
    | 'Fresher'
    | 'Less than 1 year'
    | '1–3 years'
    | '3–5 years'
    | 'More than 5 years';
  additionalInfo?: string;
  consent: boolean;
}
