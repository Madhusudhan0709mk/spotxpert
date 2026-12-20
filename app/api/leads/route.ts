import { NextRequest, NextResponse } from 'next/server';
import {
  leadSubmissionSchema,
  checkSpamSignals,
  generateLeadId,
} from '@/lib/lead-validation';
import {
  checkIpRateLimit,
  checkInMemoryDuplicate,
  recordLeadSubmission,
} from '@/lib/lead-guard';
import {
  isGoogleSheetsConfigured,
  findDuplicateLeadInSheet,
  appendLeadToSheet,
} from '@/lib/integrations/google-sheets';
import {
  isTelegramConfigured,
  sendNewLeadTelegramNotification,
} from '@/lib/integrations/telegram';
import {
  isResendConfigured,
  sendProspectAcknowledgementEmail,
} from '@/lib/integrations/resend';
import {
  isCalcomConfigured,
  buildCalcomBookingUrl,
} from '@/lib/integrations/calcom';
import type {
  IntegrationStepResult,
  LeadRecord,
  LeadSubmissionResponse,
} from '@/lib/lead-types';

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting per IP
    const ip = getClientIp(req);
    const rate = checkIpRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json<LeadSubmissionResponse>(
        {
          ok: false,
          message: `Too many requests. Please wait ${rate.retryAfterSeconds ?? 60} seconds before trying again.`,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rate.retryAfterSeconds ?? 60),
          },
        }
      );
    }

    // 2. Parse JSON Body
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json<LeadSubmissionResponse>(
        { ok: false, message: 'Invalid JSON request payload.' },
        { status: 400 }
      );
    }

    // 3. Server-side Schema Validation
    const parsed = leadSubmissionSchema.safeParse(rawBody);
    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      return NextResponse.json<LeadSubmissionResponse>(
        {
          ok: false,
          message: 'Please review the highlighted form fields and try again.',
          fieldErrors: flattened.fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 4. Spam Protection Checks (honeypot, fill duration, link flood)
    const spamCheck = checkSpamSignals({
      honeypot: data.honeypot,
      formLoadedAt: data.formLoadedAt,
      businessRequirements: data.businessRequirements,
    });

    if (spamCheck.isSpam) {
      return NextResponse.json<LeadSubmissionResponse>(
        {
          ok: false,
          message: 'Submission blocked by automated spam protection.',
        },
        { status: 400 }
      );
    }

    // 5. Duplicate Lead Prevention (In-memory + Google Sheets check)
    const memDup = checkInMemoryDuplicate(data.businessEmail);
    if (memDup.isDuplicate) {
      const existingBookingUrl = buildCalcomBookingUrl({
        name: data.name,
        email: data.businessEmail,
        leadId: memDup.existingLeadId,
        company: data.company,
        serviceRequired: data.serviceRequired,
      });

      return NextResponse.json<LeadSubmissionResponse>(
        {
          ok: false,
          duplicate: true,
          leadId: memDup.existingLeadId,
          bookingUrl: existingBookingUrl,
          message:
            'We have already received an enquiry from this business email recently. You can use your booking link below to schedule a discovery call directly.',
        },
        { status: 409 }
      );
    }

    if (isGoogleSheetsConfigured()) {
      try {
        const sheetDup = await findDuplicateLeadInSheet(data.businessEmail);
        if (sheetDup.isDuplicate) {
          const existingBookingUrl = buildCalcomBookingUrl({
            name: data.name,
            email: data.businessEmail,
            leadId: sheetDup.existingLeadId,
            company: data.company,
            serviceRequired: data.serviceRequired,
          });

          if (sheetDup.existingLeadId) {
            recordLeadSubmission(
              data.businessEmail,
              sheetDup.existingLeadId,
              data.serviceRequired
            );
          }

          return NextResponse.json<LeadSubmissionResponse>(
            {
              ok: false,
              duplicate: true,
              leadId: sheetDup.existingLeadId,
              bookingUrl: existingBookingUrl,
              message:
                'An enquiry from this business email is already logged in our system. You can proceed to schedule your discovery call below.',
            },
            { status: 409 }
          );
        }
      } catch (err) {
        console.error('[Lead API] Duplicate check in Google Sheets failed:', err);
      }
    }

    // 6. Build Lead Record & Personalized Cal.com Booking Link
    const leadId = generateLeadId();
    const lead: LeadRecord = {
      leadId,
      createdAt: new Date().toISOString(),
      name: data.name,
      businessEmail: data.businessEmail,
      company: data.company,
      website: data.website || 'Not provided',
      industry: data.industry,
      serviceRequired: data.serviceRequired,
      budget: data.budget,
      businessRequirements: data.businessRequirements,
      needNda: data.needNda,
      bookingStatus: 'Pending Booking',
      source: data.source,
    };

    const bookingUrl = buildCalcomBookingUrl({
      name: lead.name,
      email: lead.businessEmail,
      leadId: lead.leadId,
      company: lead.company,
      serviceRequired: lead.serviceRequired,
    });

    const integrations: NonNullable<LeadSubmissionResponse['integrations']> = {
      googleSheets: {
        status: 'skipped',
        message: 'Google Sheets credentials not configured yet.',
      },
      telegram: {
        status: 'skipped',
        message: 'Telegram Bot credentials not configured yet.',
      },
      resendEmail: {
        status: 'skipped',
        message: 'Resend credentials not configured yet.',
      },
      calcom: isCalcomConfigured()
        ? {
            status: 'success',
            message: 'Cal.com discovery call booking link generated.',
          }
        : {
            status: 'skipped',
            message: 'CALCOM_BOOKING_URL not configured yet.',
          },
    };

    // 7. Save Lead to Google Sheets (if configured)
    if (isGoogleSheetsConfigured()) {
      try {
        await appendLeadToSheet(lead);
        integrations.googleSheets = {
          status: 'success',
          message: 'Lead saved to Google Sheets.',
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Google Sheets write failed.';
        console.error('[Lead API] Google Sheets error:', msg);
        integrations.googleSheets = { status: 'error', message: msg };
      }
    }

    // 8. Run Telegram Notification & Resend Acknowledgement Email in parallel
    const notificationPromises: Promise<void>[] = [];

    if (isTelegramConfigured()) {
      notificationPromises.push(
        sendNewLeadTelegramNotification(lead)
          .then(() => {
            integrations.telegram = {
              status: 'success',
              message: 'Telegram notification delivered.',
            };
          })
          .catch((err) => {
            const msg = err instanceof Error ? err.message : 'Telegram send failed.';
            console.error('[Lead API] Telegram error:', msg);
            integrations.telegram = { status: 'error', message: msg };
          })
      );
    }

    if (isResendConfigured()) {
      notificationPromises.push(
        sendProspectAcknowledgementEmail({ lead, bookingUrl })
          .then(() => {
            integrations.resendEmail = {
              status: 'success',
              message: `Acknowledgement email sent to ${lead.businessEmail}.`,
            };
          })
          .catch((err) => {
            const msg = err instanceof Error ? err.message : 'Resend email failed.';
            console.error('[Lead API] Resend error:', msg);
            integrations.resendEmail = { status: 'error', message: msg };
          })
      );
    }

    await Promise.all(notificationPromises);

    // Check if any configured integration actually errored out while none succeeded
    const configuredSteps: IntegrationStepResult[] = [
      integrations.googleSheets,
      integrations.telegram,
      integrations.resendEmail,
    ].filter((step) => step.status !== 'skipped');

    const allConfiguredFailed =
      configuredSteps.length > 0 &&
      configuredSteps.every((step) => step.status === 'error');

    if (allConfiguredFailed) {
      return NextResponse.json<LeadSubmissionResponse>(
        {
          ok: false,
          leadId,
          bookingUrl,
          integrations,
          message:
            'Your enquiry was validated, but configured delivery services encountered an error. Please verify your API credentials.',
        },
        { status: 502 }
      );
    }

    // Record in duplicate-prevention guard only on valid non-failed handling
    recordLeadSubmission(lead.businessEmail, lead.leadId, lead.serviceRequired);

    return NextResponse.json<LeadSubmissionResponse>(
      {
        ok: true,
        leadId,
        bookingUrl,
        integrations,
        message: 'Enquiry received successfully.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Lead API] Unexpected error:', error);
    return NextResponse.json<LeadSubmissionResponse>(
      {
        ok: false,
        message: 'An unexpected server error occurred while processing your enquiry.',
      },
      { status: 500 }
    );
  }
}
