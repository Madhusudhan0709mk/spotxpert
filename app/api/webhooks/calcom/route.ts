import { NextRequest, NextResponse } from 'next/server';
import {
  isCalcomWebhookConfigured,
  verifyCalcomSignature,
  parseCalcomWebhookPayload,
} from '@/lib/integrations/calcom';
import {
  isGoogleSheetsConfigured,
  updateLeadBookingInSheet,
} from '@/lib/integrations/google-sheets';
import {
  isTelegramConfigured,
  sendBookingSyncedTelegramNotification,
} from '@/lib/integrations/telegram';
import { checkAndMarkWebhookProcessed } from '@/lib/lead-guard';

export async function POST(req: NextRequest) {
  try {
    // 1. Require Webhook Secret Configuration
    if (!isCalcomWebhookConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          message: 'CALCOM_WEBHOOK_SECRET is not configured on the server.',
        },
        { status: 503 }
      );
    }

    // 2. Read raw body for HMAC-SHA256 verification
    const rawBody = await req.text();
    const signatureHeader = req.headers.get('x-cal-signature-256');
    const verification = verifyCalcomSignature(rawBody, signatureHeader);

    if (!verification.valid) {
      return NextResponse.json(
        { ok: false, message: verification.reason || 'Unauthorized webhook signature.' },
        { status: 401 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    const triggerEvent = String(body.triggerEvent || '').toUpperCase();

    // 3. Handle Cal.com Webhook Test Ping
    if (triggerEvent === 'PING') {
      return NextResponse.json({
        ok: true,
        message: 'Cal.com webhook ping verified successfully.',
      });
    }

    // 4. Parse Booking Event (BOOKING_CREATED / BOOKING_RESCHEDULED / BOOKING_CANCELLED)
    const parsed = parseCalcomWebhookPayload(body);

    const supportedEvents = [
      'BOOKING_CREATED',
      'BOOKING_RESCHEDULED',
      'BOOKING_CANCELLED',
      'BOOKING_REJECTED',
    ];
    if (triggerEvent && !supportedEvents.includes(triggerEvent)) {
      return NextResponse.json({
        ok: true,
        ignored: true,
        message: `Event ${triggerEvent} acknowledged without action.`,
      });
    }

    // 5. Idempotency Guard against duplicate Cal.com webhook retries
    const idempotencyKey = `${parsed.triggerEvent}:${parsed.calBookingUid}:${parsed.startTimeIso}`;
    if (parsed.calBookingUid && checkAndMarkWebhookProcessed(idempotencyKey)) {
      return NextResponse.json({
        ok: true,
        duplicate: true,
        message: 'Webhook event already processed.',
      });
    }

    // 6. Synchronize Booking Status, Date & Google Meet Link with Google Sheets
    let sheetSynced = false;
    let sheetError: string | undefined;

    if (isGoogleSheetsConfigured()) {
      try {
        const result = await updateLeadBookingInSheet({
          leadId: parsed.leadId,
          email: parsed.attendeeEmail,
          attendeeName: parsed.attendeeName,
          bookingStatus: parsed.bookingStatus,
          meetingDate: parsed.formattedDate,
          meetingLink: parsed.meetingLink,
          calBookingUid: parsed.calBookingUid,
        });
        sheetSynced = result.synced;
      } catch (err) {
        sheetError = err instanceof Error ? err.message : 'Google Sheets sync failed.';
        console.error('[Cal.com Webhook] Google Sheets sync error:', sheetError);
      }
    }

    // 7. Notify via Telegram Bot API
    let telegramSent = false;
    let telegramError: string | undefined;

    if (isTelegramConfigured()) {
      try {
        await sendBookingSyncedTelegramNotification({
          bookingStatus: parsed.bookingStatus,
          attendeeName: parsed.attendeeName,
          attendeeEmail: parsed.attendeeEmail,
          meetingDate: parsed.formattedDate,
          meetingLink: parsed.meetingLink,
          calBookingUid: parsed.calBookingUid,
          leadId: parsed.leadId,
          sheetSynced,
        });
        telegramSent = true;
      } catch (err) {
        telegramError = err instanceof Error ? err.message : 'Telegram send failed.';
        console.error('[Cal.com Webhook] Telegram error:', telegramError);
      }
    }

    return NextResponse.json({
      ok: true,
      event: parsed.triggerEvent,
      bookingStatus: parsed.bookingStatus,
      calBookingUid: parsed.calBookingUid,
      meetingLink: parsed.meetingLink || null,
      sheetSynced,
      sheetError,
      telegramSent,
      telegramError,
    });
  } catch (error) {
    console.error('[Cal.com Webhook] Unexpected error:', error);
    return NextResponse.json(
      { ok: false, message: 'Internal error processing Cal.com webhook.' },
      { status: 500 }
    );
  }
}
