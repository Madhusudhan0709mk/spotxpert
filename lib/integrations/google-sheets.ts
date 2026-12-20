import crypto from 'node:crypto';
import type { LeadBookingStatus, LeadRecord } from '@/lib/lead-types';

const SHEET_HEADERS = [
  'Lead ID',
  'Created At (UTC)',
  'Name',
  'Business Email',
  'Company',
  'Website',
  'Industry',
  'Service Required',
  'Budget',
  'Business Requirements',
  'NDA Requested',
  'Booking Status',
  'Meeting Date',
  'Meeting Link',
  'Cal Booking UID',
  'Last Updated (UTC)',
];

let cachedAccessToken: { token: string; expiresAtMs: number } | null = null;

export function isGoogleSheetsConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
      process.env.GOOGLE_PRIVATE_KEY?.trim()
  );
}

function getSheetTabName(): string {
  return process.env.GOOGLE_SHEETS_TAB_NAME?.trim() || 'Leads';
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

async function getGoogleAccessToken(): Promise<string> {
  if (cachedAccessToken && Date.now() < cachedAccessToken.expiresAtMs - 60_000) {
    return cachedAccessToken.token;
  }

  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();

  if (!clientEmail || !rawPrivateKey) {
    throw new Error('Google Sheets service account credentials are not configured.');
  }

  const privateKey = rawPrivateKey.replace(/\\n/g, '\n');
  const nowSec = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      iat: nowSec,
      exp: nowSec + 3600,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google OAuth token exchange failed (${tokenRes.status}): ${errText}`);
  }

  const tokenJson = (await tokenRes.json()) as {
    access_token: string;
    expires_in: number;
  };

  cachedAccessToken = {
    token: tokenJson.access_token,
    expiresAtMs: Date.now() + (tokenJson.expires_in || 3600) * 1000,
  };

  return cachedAccessToken.token;
}

async function sheetsApiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  if (!spreadsheetId) {
    throw new Error('GOOGLE_SHEETS_SPREADSHEET_ID is not configured.');
  }

  const token = await getGoogleAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    spreadsheetId
  )}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Google Sheets API error (${res.status}): ${text}`);
  }

  return (await res.json()) as T;
}

async function getSheetRows(): Promise<string[][]> {
  const tab = getSheetTabName();
  const range = encodeURIComponent(`${tab}!A:P`);
  const data = await sheetsApiRequest<{ values?: string[][] }>(
    `/values/${range}`
  );
  return data.values || [];
}

async function ensureHeadersExist(existingRows: string[][]): Promise<void> {
  if (existingRows.length > 0 && existingRows[0]?.[0] === 'Lead ID') {
    return;
  }

  const tab = getSheetTabName();
  const range = encodeURIComponent(`${tab}!A1:P1`);
  await sheetsApiRequest(
    `/values/${range}?valueInputOption=RAW`,
    {
      method: 'PUT',
      body: JSON.stringify({
        range: `${tab}!A1:P1`,
        majorDimension: 'ROWS',
        values: [SHEET_HEADERS],
      }),
    }
  );
}

/**
 * Checks Google Sheets for a duplicate submission with the same business email
 * within the configured duplicate window.
 */
export async function findDuplicateLeadInSheet(
  businessEmail: string
): Promise<{ isDuplicate: boolean; existingLeadId?: string }> {
  if (!isGoogleSheetsConfigured()) {
    return { isDuplicate: false };
  }

  const rows = await getSheetRows();
  const windowMinutes = Number(process.env.LEAD_DUPLICATE_WINDOW_MINUTES || '1440');
  const windowMs = (Number.isFinite(windowMinutes) && windowMinutes > 0 ? windowMinutes : 1440) * 60 * 1000;
  const normalizedTarget = businessEmail.trim().toLowerCase();
  const now = Date.now();

  // Scan from newest row to oldest (skip header row 0)
  for (let i = rows.length - 1; i >= 1; i--) {
    const row = rows[i];
    const rowEmail = (row[3] || '').trim().toLowerCase();
    if (rowEmail === normalizedTarget) {
      const createdAtMs = Date.parse(row[1] || '');
      if (!Number.isNaN(createdAtMs) && now - createdAtMs < windowMs) {
        return {
          isDuplicate: true,
          existingLeadId: row[0] || undefined,
        };
      }
    }
  }

  return { isDuplicate: false };
}

export async function appendLeadToSheet(lead: LeadRecord): Promise<void> {
  const existingRows = await getSheetRows();
  await ensureHeadersExist(existingRows);

  const tab = getSheetTabName();
  const range = encodeURIComponent(`${tab}!A:P`);
  const nowIso = new Date().toISOString();

  const rowValues = [
    lead.leadId,
    lead.createdAt,
    lead.name,
    lead.businessEmail,
    lead.company,
    lead.website,
    lead.industry,
    lead.serviceRequired,
    lead.budget,
    lead.businessRequirements,
    lead.needNda ? 'Yes' : 'No',
    lead.bookingStatus,
    lead.meetingDate || '',
    lead.meetingLink || '',
    lead.calBookingUid || '',
    nowIso,
  ];

  await sheetsApiRequest(
    `/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      body: JSON.stringify({
        range: `${tab}!A:P`,
        majorDimension: 'ROWS',
        values: [rowValues],
      }),
    }
  );
}

export async function updateLeadBookingInSheet(params: {
  leadId?: string;
  email?: string;
  attendeeName?: string;
  bookingStatus: LeadBookingStatus;
  meetingDate: string;
  meetingLink: string;
  calBookingUid: string;
}): Promise<{ synced: boolean; matchedRowNumber?: number; action: 'updated' | 'appended' }> {
  const existingRows = await getSheetRows();
  await ensureHeadersExist(existingRows);

  const tab = getSheetTabName();
  const nowIso = new Date().toISOString();

  let matchedRowIndex = -1;

  // 1. Match by Lead ID (Column A)
  if (params.leadId) {
    for (let i = existingRows.length - 1; i >= 1; i--) {
      if ((existingRows[i]?.[0] || '').trim() === params.leadId.trim()) {
        matchedRowIndex = i;
        break;
      }
    }
  }

  // 2. Fallback: match by Cal Booking UID (Column O)
  if (matchedRowIndex === -1 && params.calBookingUid) {
    for (let i = existingRows.length - 1; i >= 1; i--) {
      if ((existingRows[i]?.[14] || '').trim() === params.calBookingUid.trim()) {
        matchedRowIndex = i;
        break;
      }
    }
  }

  // 3. Fallback: match latest row by Business Email (Column D)
  if (matchedRowIndex === -1 && params.email) {
    const targetEmail = params.email.trim().toLowerCase();
    for (let i = existingRows.length - 1; i >= 1; i--) {
      if ((existingRows[i]?.[3] || '').trim().toLowerCase() === targetEmail) {
        matchedRowIndex = i;
        break;
      }
    }
  }

  if (matchedRowIndex !== -1) {
    const rowNumber = matchedRowIndex + 1;
    const range = encodeURIComponent(`${tab}!L${rowNumber}:P${rowNumber}`);
    await sheetsApiRequest(`/values/${range}?valueInputOption=USER_ENTERED`, {
      method: 'PUT',
      body: JSON.stringify({
        range: `${tab}!L${rowNumber}:P${rowNumber}`,
        majorDimension: 'ROWS',
        values: [
          [
            params.bookingStatus,
            params.meetingDate,
            params.meetingLink,
            params.calBookingUid,
            nowIso,
          ],
        ],
      }),
    });
    return { synced: true, matchedRowNumber: rowNumber, action: 'updated' };
  }

  // If no prior contact-form lead row existed (e.g., direct Cal.com booking), append a new row
  const range = encodeURIComponent(`${tab}!A:P`);
  await sheetsApiRequest(
    `/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      body: JSON.stringify({
        range: `${tab}!A:P`,
        majorDimension: 'ROWS',
        values: [
          [
            params.leadId || `CAL-${params.calBookingUid.slice(0, 8).toUpperCase() || Date.now()}`,
            nowIso,
            params.attendeeName || 'Cal.com Booking',
            params.email || '',
            '',
            '',
            '',
            'Discovery Call (Direct Cal.com)',
            '',
            'Booked directly via Cal.com',
            'No',
            params.bookingStatus,
            params.meetingDate,
            params.meetingLink,
            params.calBookingUid,
            nowIso,
          ],
        ],
      }),
    }
  );

  return { synced: true, action: 'appended' };
}
