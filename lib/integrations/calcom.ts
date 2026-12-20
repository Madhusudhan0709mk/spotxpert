import crypto from 'node:crypto';
import type { LeadBookingStatus } from '@/lib/lead-types';

export function isCalcomConfigured(): boolean {
  return Boolean(process.env.CALCOM_BOOKING_URL?.trim());
}

export function isCalcomWebhookConfigured(): boolean {
  return Boolean(process.env.CALCOM_WEBHOOK_SECRET?.trim());
}

/**
 * Builds a personalized Cal.com booking link pre-filled with the prospect's
 * name, email, and Lead ID metadata so Cal.com passes leadId back in webhooks.
 */
export function buildCalcomBookingUrl(params: {
  name?: string;
  email?: string;
  leadId?: string;
  company?: string;
  serviceRequired?: string;
}): string | null {
  const baseUrl = process.env.CALCOM_BOOKING_URL?.trim();
  if (!baseUrl) return null;

  try {
    const url = new URL(baseUrl);
    if (params.name) url.searchParams.set('name', params.name);
    if (params.email) url.searchParams.set('email', params.email);
    if (params.leadId) {
      url.searchParams.set('metadata[leadId]', params.leadId);
    }
    if (params.company || params.serviceRequired) {
      const noteParts = [
        params.leadId ? `Lead ID: ${params.leadId}` : '',
        params.company ? `Company: ${params.company}` : '',
        params.serviceRequired ? `Service: ${params.serviceRequired}` : '',
      ].filter(Boolean);
      if (noteParts.length > 0) {
        url.searchParams.set('notes', noteParts.join(' | '));
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Verifies Cal.com x-cal-signature-256 HMAC-SHA256 webhook signature.
 */
export function verifyCalcomSignature(
  rawBody: string,
  signatureHeader: string | null
): { valid: boolean; reason?: string } {
  const secret = process.env.CALCOM_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return { valid: false, reason: 'CALCOM_WEBHOOK_SECRET is not configured.' };
  }
  if (!signatureHeader) {
    return { valid: false, reason: 'Missing x-cal-signature-256 header.' };
  }

  const normalizedSig = signatureHeader.replace(/^sha256=/i, '').trim();
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody, 'utf8')
    .digest('hex');

  const a = Buffer.from(normalizedSig, 'hex');
  const b = Buffer.from(expected, 'hex');

  if (a.length === 0 || a.length !== b.length) {
    return { valid: false, reason: 'Invalid webhook signature length.' };
  }

  const matches = crypto.timingSafeEqual(a, b);
  return matches
    ? { valid: true }
    : { valid: false, reason: 'Webhook signature mismatch.' };
}

export interface ParsedCalcomWebhook {
  triggerEvent: string;
  bookingStatus: LeadBookingStatus;
  calBookingUid: string;
  leadId?: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeeTimeZone: string;
  startTimeIso: string;
  formattedDate: string;
  meetingLink: string;
  eventTitle: string;
}

function extractFirstUrl(obj: unknown): string {
  if (!obj) return '';
  if (typeof obj === 'string') {
    const match = obj.match(/https?:\/\/[^\s"'<>]+/i);
    return match ? match[0] : '';
  }
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const found = extractFirstUrl(item);
      if (found) return found;
    }
  } else if (typeof obj === 'object') {
    for (const val of Object.values(obj as Record<string, unknown>)) {
      const found = extractFirstUrl(val);
      if (found) return found;
    }
  }
  return '';
}

export function parseCalcomWebhookPayload(body: Record<string, unknown>): ParsedCalcomWebhook {
  const triggerEvent = String(body.triggerEvent || 'BOOKING_CREATED').toUpperCase();
  const payload = (body.payload as Record<string, unknown>) || body;

  const calBookingUid = String(
    payload.uid || payload.bookingId || payload.iCalUID || ''
  );

  const attendees = Array.isArray(payload.attendees)
    ? (payload.attendees as Array<Record<string, unknown>>)
    : [];
  const primaryAttendee = attendees[0] || {};
  const responses = (payload.responses as Record<string, Record<string, unknown>>) || {};

  const attendeeName = String(
    primaryAttendee.name ||
      responses.name?.value ||
      payload.name ||
      'Prospect'
  );
  const attendeeEmail = String(
    primaryAttendee.email ||
      responses.email?.value ||
      payload.email ||
      ''
  )
    .trim()
    .toLowerCase();

  const attendeeTimeZone = String(
    primaryAttendee.timeZone || payload.timeZone || 'UTC'
  );

  const metadata = (payload.metadata as Record<string, unknown>) || {};
  const leadId =
    (metadata.leadId ? String(metadata.leadId) : undefined) ||
    (responses.leadId?.value ? String(responses.leadId.value) : undefined);

  const startTimeIso = String(payload.startTime || '');
  let formattedDate = startTimeIso;
  if (startTimeIso) {
    try {
      const dt = new Date(startTimeIso);
      formattedDate = dt.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: attendeeTimeZone || 'UTC',
      }) + ` (${attendeeTimeZone || 'UTC'})`;
    } catch {
      formattedDate = startTimeIso;
    }
  }

  // Extract Google Meet / Video Call URL from all standard Cal.com v1 & v2 fields
  const videoCallData = (payload.videoCallData as Record<string, unknown>) || {};
  const conferenceData = (payload.conferenceData as Record<string, unknown>) || {};

  const meetingLink =
    String(metadata.videoCallUrl || '') ||
    String(videoCallData.url || '') ||
    String(payload.meetingUrl || '') ||
    String(responses.location?.optionValue || '') ||
    extractFirstUrl(conferenceData) ||
    extractFirstUrl(payload.location) ||
    '';

  let bookingStatus: LeadBookingStatus = 'Booked';
  if (triggerEvent.includes('RESCHEDULED')) {
    bookingStatus = 'Rescheduled';
  } else if (triggerEvent.includes('CANCELLED') || triggerEvent.includes('REJECTED')) {
    bookingStatus = 'Cancelled';
  }

  const eventTitle = String(payload.title || payload.eventType || 'SpotXpert Discovery Call');

  return {
    triggerEvent,
    bookingStatus,
    calBookingUid,
    leadId,
    attendeeName,
    attendeeEmail,
    attendeeTimeZone,
    startTimeIso,
    formattedDate,
    meetingLink,
    eventTitle,
  };
}
