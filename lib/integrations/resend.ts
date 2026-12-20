import { Resend } from 'resend';
import type { LeadRecord } from '@/lib/lead-types';

export function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.RESEND_FROM_EMAIL?.trim()
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendProspectAcknowledgementEmail(params: {
  lead: LeadRecord;
  bookingUrl: string | null;
}): Promise<{ emailId?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const replyTo = process.env.RESEND_REPLY_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail) {
    throw new Error('Resend API credentials (RESEND_API_KEY / RESEND_FROM_EMAIL) are not configured.');
  }

  const resend = new Resend(apiKey);
  const { lead, bookingUrl } = params;

  const bookingBlockHtml = bookingUrl
    ? `
      <div style="margin:28px 0;padding:24px;background-color:#EAF6F0;border:1px solid #33A685;border-radius:12px;text-align:center;">
        <p style="margin:0 0 8px 0;font-size:13px;font-weight:700;color:#0E4032;text-transform:uppercase;letter-spacing:0.6px;">
          Next Step: Schedule Your 30-Min Discovery Call
        </p>
        <p style="margin:0 0 18px 0;font-size:14px;color:#0E4032;line-height:1.5;">
          Pick a convenient slot on our calendar. A Google Calendar invite and Google Meet link will be generated automatically.
        </p>
        <a href="${escapeHtml(bookingUrl)}"
           style="display:inline-block;background-color:#0E4032;color:#F2E6A7;font-weight:700;font-size:14px;padding:14px 28px;border-radius:8px;text-decoration:none;">
          Book Your Discovery Call &rarr;
        </a>
      </div>
    `
    : `
      <div style="margin:24px 0;padding:18px;background-color:#EAF6F0;border:1px solid #33A685;border-radius:12px;">
        <p style="margin:0;font-size:14px;color:#0E4032;line-height:1.5;">
          A Principal Solutions Architect will reach out shortly with calendar times and a Google Meet link.
        </p>
      </div>
    `;

  const html = `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;background-color:#F2F2F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #B4D9C4;">
                <tr>
                  <td style="background-color:#0E4032;padding:28px 32px;border-bottom:4px solid #33A685;">
                    <span style="font-size:20px;font-weight:800;color:#FFFFFF;letter-spacing:-0.3px;">
                      <span style="color:#33A685;">Spot</span>X<span style="color:#33A685;">pert</span> AI
                    </span>
                    <p style="margin:6px 0 0 0;font-size:12px;color:#B4D9C4;">
                      AI-Native Product Engineering &amp; Enterprise Architecture
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px;color:#0E4032;">
                    <p style="margin:0 0 14px 0;font-size:16px;font-weight:700;">
                      Hi ${escapeHtml(lead.name)},
                    </p>
                    <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#234B3E;">
                      Thank you for reaching out to SpotXpert AI regarding <strong>${escapeHtml(
                        lead.serviceRequired
                      )}</strong> for <strong>${escapeHtml(lead.company)}</strong>. We have logged your enquiry (Reference: <strong>${escapeHtml(
                        lead.leadId
                      )}</strong>) and assigned a Principal Solutions Architect to review your requirements.
                    </p>

                    ${bookingBlockHtml}

                    <div style="margin-top:24px;padding:18px;background-color:#F8FAF9;border:1px solid #D9EBE1;border-radius:10px;">
                      <p style="margin:0 0 10px 0;font-size:12px;font-weight:700;text-transform:uppercase;color:#33A685;letter-spacing:0.6px;">
                        Submitted Enquiry Summary
                      </p>
                      <table width="100%" cellpadding="4" cellspacing="0" style="font-size:13px;color:#0E4032;">
                        <tr><td style="width:140px;color:#4F7265;"><strong>Company:</strong></td><td>${escapeHtml(lead.company)}</td></tr>
                        <tr><td style="color:#4F7265;"><strong>Website:</strong></td><td>${escapeHtml(lead.website)}</td></tr>
                        <tr><td style="color:#4F7265;"><strong>Industry:</strong></td><td>${escapeHtml(lead.industry)}</td></tr>
                        <tr><td style="color:#4F7265;"><strong>Service:</strong></td><td>${escapeHtml(lead.serviceRequired)}</td></tr>
                        <tr><td style="color:#4F7265;"><strong>Budget:</strong></td><td>${escapeHtml(lead.budget)}</td></tr>
                        <tr><td style="color:#4F7265;"><strong>Mutual NDA:</strong></td><td>${lead.needNda ? 'Requested' : 'Standard Confidentiality'}</td></tr>
                      </table>
                    </div>

                    <p style="margin:24px 0 0 0;font-size:13px;line-height:1.6;color:#4F7265;">
                      Best regards,<br />
                      <strong style="color:#0E4032;">SpotXpert AI Architecture Team</strong>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color:#0E4032;padding:16px 32px;text-align:center;font-size:11px;color:#B4D9C4;">
                    &copy; ${new Date().getUTCFullYear()} SpotXpert AI. All rights reserved.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  const text = [
    `Hi ${lead.name},`,
    ``,
    `Thank you for reaching out to SpotXpert AI regarding ${lead.serviceRequired} for ${lead.company}.`,
    `Reference ID: ${lead.leadId}`,
    ``,
    bookingUrl
      ? `Book your 30-minute discovery call (Google Meet invite generated automatically):\n${bookingUrl}`
      : `A Principal Solutions Architect will reach out shortly to schedule your discovery call.`,
    ``,
    `Enquiry Summary:`,
    `- Company: ${lead.company}`,
    `- Website: ${lead.website}`,
    `- Industry: ${lead.industry}`,
    `- Service: ${lead.serviceRequired}`,
    `- Budget: ${lead.budget}`,
    `- Mutual NDA: ${lead.needNda ? 'Requested' : 'No'}`,
    ``,
    `Best regards,`,
    `SpotXpert AI Architecture Team`,
  ].join('\n');

  const result = await resend.emails.send({
    from: fromEmail,
    to: [lead.businessEmail],
    replyTo: replyTo || undefined,
    subject: `We received your enquiry — Book your SpotXpert AI discovery call (${lead.leadId})`,
    html,
    text,
  });

  if (result.error) {
    throw new Error(`Resend API error: ${result.error.message}`);
  }

  return { emailId: result.data?.id };
}
