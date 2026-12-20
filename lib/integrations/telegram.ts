import type { LeadBookingStatus, LeadRecord } from '@/lib/lead-types';

export function isTelegramConfigured(): boolean {
  return Boolean(
    process.env.TELEGRAM_BOT_TOKEN?.trim() &&
      process.env.TELEGRAM_CHAT_ID?.trim()
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendTelegramHtmlMessage(htmlText: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    throw new Error('Telegram Bot credentials are not configured.');
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Telegram Bot API error (${res.status}): ${errText}`);
  }
}

export async function sendNewLeadTelegramNotification(lead: LeadRecord): Promise<void> {
  const reqPreview =
    lead.businessRequirements.length > 500
      ? `${lead.businessRequirements.slice(0, 500)}...`
      : lead.businessRequirements;

  const message = [
    `<b>New Lead Received — SpotXpert AI</b>`,
    `<b>Lead ID:</b> <code>${escapeHtml(lead.leadId)}</code>`,
    `<b>Status:</b> ${escapeHtml(lead.bookingStatus)}`,
    ``,
    `<b>Name:</b> ${escapeHtml(lead.name)}`,
    `<b>Email:</b> ${escapeHtml(lead.businessEmail)}`,
    `<b>Company:</b> ${escapeHtml(lead.company)}`,
    `<b>Website:</b> ${escapeHtml(lead.website)}`,
    `<b>Industry:</b> ${escapeHtml(lead.industry)}`,
    `<b>Service:</b> ${escapeHtml(lead.serviceRequired)}`,
    `<b>Budget:</b> ${escapeHtml(lead.budget)}`,
    `<b>Mutual NDA:</b> ${lead.needNda ? 'Requested' : 'No'}`,
    ``,
    `<b>Business Requirements:</b>`,
    `<i>${escapeHtml(reqPreview)}</i>`,
  ].join('\n');

  await sendTelegramHtmlMessage(message);
}

export async function sendBookingSyncedTelegramNotification(params: {
  bookingStatus: LeadBookingStatus;
  attendeeName: string;
  attendeeEmail: string;
  meetingDate: string;
  meetingLink: string;
  calBookingUid: string;
  leadId?: string;
  sheetSynced: boolean;
}): Promise<void> {
  const message = [
    `<b>Discovery Call ${escapeHtml(params.bookingStatus)} — SpotXpert AI</b>`,
    params.leadId ? `<b>Lead ID:</b> <code>${escapeHtml(params.leadId)}</code>` : '',
    `<b>Booking UID:</b> <code>${escapeHtml(params.calBookingUid || 'N/A')}</code>`,
    ``,
    `<b>Prospect:</b> ${escapeHtml(params.attendeeName)}`,
    `<b>Email:</b> ${escapeHtml(params.attendeeEmail || 'N/A')}`,
    `<b>Scheduled Time:</b> ${escapeHtml(params.meetingDate || 'See Calendar')}`,
    `<b>Google Meet Link:</b> ${
      params.meetingLink ? escapeHtml(params.meetingLink) : 'Pending in Cal.com / Calendar'
    }`,
    `<b>Google Sheet Sync:</b> ${params.sheetSynced ? 'Updated' : 'Skipped / Not Configured'}`,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  await sendTelegramHtmlMessage(message);
}
