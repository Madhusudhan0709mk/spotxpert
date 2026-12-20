interface RateLimitEntry {
  timestamps: number[];
}

interface DuplicateEntry {
  leadId: string;
  createdAtMs: number;
  serviceRequired: string;
}

const ipRateMap = new Map<string, RateLimitEntry>();
const recentLeadsByEmail = new Map<string, DuplicateEntry>();
const processedWebhookIds = new Map<string, number>();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

function getDuplicateWindowMs(): number {
  const mins = Number(process.env.LEAD_DUPLICATE_WINDOW_MINUTES || '1440');
  if (!Number.isFinite(mins) || mins <= 0) return 24 * 60 * 60 * 1000;
  return mins * 60 * 1000;
}

export function checkIpRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const key = ip || 'unknown';
  const now = Date.now();
  const entry = ipRateMap.get(key) || { timestamps: [] };
  const active = entry.timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (active.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = active[0];
    const retryAfterSeconds = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000);
    ipRateMap.set(key, { timestamps: active });
    return { allowed: false, retryAfterSeconds };
  }

  active.push(now);
  ipRateMap.set(key, { timestamps: active });
  return { allowed: true };
}

export function checkInMemoryDuplicate(email: string): {
  isDuplicate: boolean;
  existingLeadId?: string;
} {
  const normalized = email.trim().toLowerCase();
  const existing = recentLeadsByEmail.get(normalized);
  if (!existing) return { isDuplicate: false };

  const windowMs = getDuplicateWindowMs();
  if (Date.now() - existing.createdAtMs < windowMs) {
    return { isDuplicate: true, existingLeadId: existing.leadId };
  }

  recentLeadsByEmail.delete(normalized);
  return { isDuplicate: false };
}

export function recordLeadSubmission(
  email: string,
  leadId: string,
  serviceRequired: string
): void {
  const normalized = email.trim().toLowerCase();
  recentLeadsByEmail.set(normalized, {
    leadId,
    createdAtMs: Date.now(),
    serviceRequired,
  });
}

export function checkAndMarkWebhookProcessed(eventKey: string): boolean {
  const now = Date.now();
  // Clean entries older than 1 hour
  for (const [k, ts] of processedWebhookIds.entries()) {
    if (now - ts > 60 * 60 * 1000) {
      processedWebhookIds.delete(k);
    }
  }
  if (processedWebhookIds.has(eventKey)) {
    return true; // already processed
  }
  processedWebhookIds.set(eventKey, now);
  return false;
}
