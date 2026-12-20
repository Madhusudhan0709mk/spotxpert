import { z } from 'zod';

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com',
  'guerrillamail.com',
  'temp-mail.org',
  '10minutemail.com',
  'throwawaymail.com',
  'yopmail.com',
  'trashmail.com',
  'getnada.com',
  'tempmail.com',
]);

export function normalizeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const leadSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  businessEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please provide a valid business email address.')
    .max(180, 'Email must be 180 characters or fewer.')
    .refine((email) => {
      const domain = email.split('@')[1]?.toLowerCase() || '';
      return !DISPOSABLE_EMAIL_DOMAINS.has(domain);
    }, 'Please use a valid business email address (disposable email domains are not accepted).'),
  company: z
    .string()
    .trim()
    .min(2, 'Please enter your company or organization name.')
    .max(150, 'Company name must be 150 characters or fewer.'),
  website: z
    .string()
    .trim()
    .max(250, 'Website URL must be 250 characters or fewer.')
    .optional()
    .default('')
    .transform((val) => (val ? normalizeWebsiteUrl(val) : '')),
  industry: z
    .string()
    .trim()
    .min(2, 'Please select your industry.')
    .max(120, 'Industry selection is too long.'),
  serviceRequired: z
    .string()
    .trim()
    .min(2, 'Please select the service required.')
    .max(150, 'Service selection is too long.'),
  budget: z
    .string()
    .trim()
    .min(2, 'Please select an estimated project budget.')
    .max(100, 'Budget selection is too long.'),
  businessRequirements: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters describing your business requirements.')
    .max(4000, 'Business requirements must be 4,000 characters or fewer.'),
  needNda: z.boolean().optional().default(true),
  source: z
    .enum(['contact-page', 'consultation-modal', 'custom-learning-platform'])
    .optional()
    .default('contact-page'),
  honeypot: z.string().optional().default(''),
  formLoadedAt: z.number().optional(),
}).superRefine((val, ctx) => {
  if (val.source !== 'custom-learning-platform' && val.website.length < 3) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['website'],
      message: 'Please enter your company website URL.',
    });
    return;
  }

  if (val.website.length > 0) {
    try {
      const parsed = new URL(val.website);
      if (
        !(parsed.protocol === 'http:' || parsed.protocol === 'https:') ||
        !parsed.hostname.includes('.') ||
        parsed.hostname.length < 4
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['website'],
          message: 'Please enter a valid company website (e.g. https://company.com).',
        });
      }
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['website'],
        message: 'Please enter a valid company website (e.g. https://company.com).',
      });
    }
  }
});

export type ValidatedLeadPayload = z.infer<typeof leadSubmissionSchema>;

export function checkSpamSignals(payload: {
  honeypot?: string;
  formLoadedAt?: number;
  businessRequirements: string;
}): { isSpam: boolean; reason?: string } {
  // 1. Honeypot trap: hidden input must remain empty
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { isSpam: true, reason: 'Honeypot field triggered' };
  }

  // 2. Minimum human fill-time check (reject submissions faster than 1.5s)
  if (typeof payload.formLoadedAt === 'number' && Number.isFinite(payload.formLoadedAt)) {
    const elapsedMs = Date.now() - payload.formLoadedAt;
    if (elapsedMs < 1500) {
      return { isSpam: true, reason: 'Submission completed too rapidly' };
    }
    if (elapsedMs < 0 || payload.formLoadedAt > Date.now() + 60_000) {
      return { isSpam: true, reason: 'Invalid form timestamp' };
    }
  }

  // 3. Excessive URL spam check inside requirements textarea (> 4 URLs)
  const urlMatches = payload.businessRequirements.match(/https?:\/\/\S+/gi) || [];
  if (urlMatches.length > 4) {
    return { isSpam: true, reason: 'Excessive links detected in requirements' };
  }

  return { isSpam: false };
}

export function generateLeadId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `SPX-${y}${m}${d}-${rand}`;
}
