import { NextResponse } from 'next/server';
import { isGoogleSheetsConfigured } from '@/lib/integrations/google-sheets';
import { isTelegramConfigured } from '@/lib/integrations/telegram';
import { isResendConfigured } from '@/lib/integrations/resend';
import {
  isCalcomConfigured,
  isCalcomWebhookConfigured,
} from '@/lib/integrations/calcom';

export async function GET() {
  return NextResponse.json({
    calcomBookingUrl: process.env.CALCOM_BOOKING_URL?.trim() || null,
    integrations: {
      googleSheets: isGoogleSheetsConfigured(),
      telegram: isTelegramConfigured(),
      resend: isResendConfigured(),
      calcom: isCalcomConfigured(),
      calcomWebhook: isCalcomWebhookConfigured(),
    },
  });
}
