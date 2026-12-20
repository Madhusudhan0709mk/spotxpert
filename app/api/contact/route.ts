import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const BUDGET_OPTIONS = [
  '$5,000–$10,000',
  '$10,000–$25,000',
  '$25,000–$50,000',
  '$50,000–$100,000',
  '$100,000+',
  'Custom budget',
  'Not decided yet',
] as const;

const APPS_SCRIPT_EXEC_PATH_RE = /^\/(?:a\/macros\/[^/]+|macros)\/s\/[^/]+\/exec$/;
const DEDUP_WINDOW_MS = 60_000;
const UPSTREAM_TIMEOUT_MS = 15_000;

const inFlightKeys = new Set<string>();
const recentSubmissions = new Map<string, number>();

function cleanupRecentSubmissions(now: number): void {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DEDUP_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function getValidatedAppsScriptUrl(): string | null {
  const raw = (
    process.env.APPS_SCRIPT_WEB_APP_URL ||
    process.env.NEXT_PUBLIC_APPS_SCRIPT_WEB_APP_URL ||
    ''
  ).trim();

  if (!raw || raw === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_EXEC_URL') {
    return null;
  }

  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol !== 'https:' ||
      parsed.hostname !== 'script.google.com' ||
      !APPS_SCRIPT_EXEC_PATH_RE.test(parsed.pathname)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

const contactSubmissionSchema = z
  .object({
    fullName: z.string().trim().min(1, 'Full name is required.').max(150),
    workEmail: z.string().trim().email('Please enter a valid work email.').max(254),
    companyName: z.string().trim().min(1, 'Company name is required.').max(200),
    companyWebsite: z
      .string()
      .trim()
      .min(1, 'Company website is required.')
      .max(500)
      .refine(isValidHttpUrl, 'Please enter a valid company website URL (https://...).'),
    linkedinUrl: z
      .string()
      .trim()
      .max(500)
      .optional()
      .default('')
      .refine(
        (val) => val === '' || isValidHttpUrl(val),
        'Please enter a valid LinkedIn profile URL (https://...).'
      ),
    role: z.string().trim().min(1, 'Your role is required.').max(150),
    aiOpportunity: z
      .string()
      .trim()
      .min(1, 'Please tell us what you would like to improve with AI.')
      .max(4000),
    budgetRange: z.enum(BUDGET_OPTIONS, {
      error: 'Please select a valid investment range.',
    }),
    customBudget: z.string().trim().max(50).optional().default(''),
    website_confirm: z.string().optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.budgetRange === 'Custom budget') {
      const numeric = Number(data.customBudget);
      if (!data.customBudget || !Number.isFinite(numeric) || numeric <= 0) {
        ctx.addIssue({
          code: 'custom',
          path: ['customBudget'],
          message: 'Please enter a valid positive custom budget amount in USD.',
        });
      }
    }
  });

function getSafeErrorMessage(payload: Record<string, unknown>): string {
  const candidate = payload.error ?? payload.message;
  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim().slice(0, 240);
  }
  return 'We could not save your details right now. Please try again.';
}

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        success: false,
        error: firstIssue?.message || 'Please check all required fields and try again.',
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject filled honeypot without forwarding or confirming success
  if (data.website_confirm.trim().length > 0) {
    return NextResponse.json(
      { success: false, error: 'Submission could not be processed.' },
      { status: 400 }
    );
  }

  const appsScriptUrl = getValidatedAppsScriptUrl();
  if (!appsScriptUrl) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Lead submission endpoint is not configured properly. Please contact support or try again shortly.',
      },
      { status: 500 }
    );
  }

  const now = Date.now();
  cleanupRecentSubmissions(now);

  const dedupKey = `${data.workEmail.toLowerCase()}::${data.companyName.toLowerCase()}`;
  if (inFlightKeys.has(dedupKey)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Your submission is already being processed. Please wait a moment.',
      },
      { status: 429 }
    );
  }

  const lastSubmittedAt = recentSubmissions.get(dedupKey);
  if (lastSubmittedAt && now - lastSubmittedAt < DEDUP_WINDOW_MS) {
    return NextResponse.json(
      {
        success: false,
        error:
          'We already received a submission with this work email moments ago. Please wait a minute before trying again.',
      },
      { status: 429 }
    );
  }

  inFlightKeys.add(dedupKey);

  try {
    // Forward exact parameter names expected by Google Apps Script e.parameter
    const formParams = new URLSearchParams();
    formParams.set('fullName', data.fullName);
    formParams.set('workEmail', data.workEmail);
    formParams.set('companyName', data.companyName);
    formParams.set('companyWebsite', data.companyWebsite);
    formParams.set('linkedinUrl', data.linkedinUrl);
    formParams.set('role', data.role);
    formParams.set('aiOpportunity', data.aiOpportunity);
    formParams.set('budgetRange', data.budgetRange);
    formParams.set(
      'customBudget',
      data.budgetRange === 'Custom budget' ? data.customBudget : ''
    );
    formParams.set('website_confirm', '');

    const upstreamRes = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        Accept: 'application/json',
      },
      body: formParams.toString(),
      redirect: 'follow',
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    const responseText = await upstreamRes.text();

    let upstreamJson: unknown;
    try {
      upstreamJson = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error:
            'Unable to confirm your submission was saved. Please ensure the Google Apps Script returns a JSON response and try again.',
        },
        { status: 502 }
      );
    }

    if (!upstreamJson || typeof upstreamJson !== 'object' || Array.isArray(upstreamJson)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Received an unexpected response while saving your details. Please try again.',
        },
        { status: 502 }
      );
    }

    const result = upstreamJson as Record<string, unknown>;
    const normalizedStatus =
      typeof result.status === 'string' ? result.status.trim().toLowerCase() : '';
    const isExplicitSuccess =
      upstreamRes.ok &&
      result.success !== false &&
      result.ok !== false &&
      (result.success === true || result.ok === true || normalizedStatus === 'success');

    if (!isExplicitSuccess) {
      return NextResponse.json(
        {
          success: false,
          error: getSafeErrorMessage(result),
        },
        { status: upstreamRes.status >= 400 && upstreamRes.status < 500 ? 400 : 502 }
      );
    }

    recentSubmissions.set(dedupKey, Date.now());

    return NextResponse.json({
      success: true,
      leadId: typeof result.leadId === 'string' ? result.leadId : undefined,
    });
  } catch (err) {
    const isTimeout =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    return NextResponse.json(
      {
        success: false,
        error: isTimeout
          ? 'The request timed out while saving your details. Please try again.'
          : 'A network error occurred while saving your details. Please try again.',
      },
      { status: 504 }
    );
  } finally {
    inFlightKeys.delete(dedupKey);
  }
}
