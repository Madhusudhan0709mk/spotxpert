export const LEAD_INDUSTRIES = [
  'Real Estate & Property Management',
  'Financial Services & Fintech',
  'Healthcare & Life Sciences',
  'Logistics & Supply Chain',
  'E-commerce & Retail',
  'Manufacturing & Industrial Operations',
  'Legal & Law Firms',
  'Insurance & Claims',
  'Accounting & Bookkeeping',
  'Construction & Engineering',
  'Education & EdTech',
  'Hospitality & Travel',
  'Recruiting & HR Tech',
  'Enterprise SaaS & Technology',
  'Other',
] as const;

export const LEAD_SERVICES = [
  'AI & Generative AI Solutions',
  'Enterprise AI Adoption & ATOM Framework',
  'AI Agent & Workflow Automation',
  'Digital Product Engineering',
  'Custom Web App Solutions',
  'Cloud & DevOps Architecture',
  'Data Engineering & Analytics',
  'Legacy Modernization & Microservices',
  'Dedicated Agile Engineering Pod',
] as const;

export const LEAD_BUDGETS = [
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $150,000',
  '$150,000 – $500,000',
  '$500,000+ (Multi-Pod Enterprise)',
] as const;

export type LeadBookingStatus =
  | 'Pending Booking'
  | 'Booked'
  | 'Rescheduled'
  | 'Cancelled';

export interface LeadSubmissionInput {
  name: string;
  businessEmail: string;
  company: string;
  website: string;
  industry: string;
  serviceRequired: string;
  budget: string;
  businessRequirements: string;
  needNda?: boolean;
  source?: 'contact-page' | 'consultation-modal' | 'custom-learning-platform';
  honeypot?: string;
  formLoadedAt?: number;
}

export interface LeadRecord {
  leadId: string;
  createdAt: string;
  name: string;
  businessEmail: string;
  company: string;
  website: string;
  industry: string;
  serviceRequired: string;
  budget: string;
  businessRequirements: string;
  needNda: boolean;
  bookingStatus: LeadBookingStatus;
  meetingDate?: string;
  meetingLink?: string;
  calBookingUid?: string;
  source: 'contact-page' | 'consultation-modal' | 'custom-learning-platform';
}

export interface IntegrationStepResult {
  status: 'success' | 'skipped' | 'error';
  message: string;
}

export interface LeadSubmissionResponse {
  ok: boolean;
  leadId?: string;
  bookingUrl?: string | null;
  duplicate?: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
  integrations?: {
    googleSheets: IntegrationStepResult;
    telegram: IntegrationStepResult;
    resendEmail: IntegrationStepResult;
    calcom: IntegrationStepResult;
  };
}
