export interface LeadCapturePayload {
  goal: string;
  serviceInterest?: string;
  preferredDay?: string;
  preferredTime?: string;
  callChannel?: string;
  email: string;
  phone: string;
  sourcePage: string;
  submittedAt: string;
}

export interface LeadCaptureResult {
  ok: boolean;
  providerConnected: boolean;
}

const STORAGE_KEY = "folugboji_captured_leads";

export const CALL_TIME_SLOTS = [
  "10:00 AM WAT",
  "12:00 PM WAT",
  "2:00 PM WAT",
  "4:00 PM WAT",
  "6:00 PM WAT",
] as const;

export const CALL_CHANNELS = [
  "WhatsApp Call",
  "Phone Call",
  "Google Meet",
] as const;

/**
 * Generates the next 5 upcoming weekdays (Mon–Sat) for scheduling a call.
 */
export function getUpcomingCallDays(count = 5): string[] {
  const days: string[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    // Skip Sundays (0)
    if (cursor.getDay() !== 0) {
      days.push(
        cursor.toLocaleDateString("en-NG", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })
      );
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

/**
 * Provider-ready lead capture handler.
 * Currently stores leads safely in local storage until an external
 * email/CRM provider (e.g. Resend, Brevo, Formspree, ConvertKit, or Webhook)
 * is connected via NEXT_PUBLIC_LEAD_WEBHOOK_URL.
 */
export async function captureLead(
  payload: LeadCapturePayload
): Promise<LeadCaptureResult> {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        return { ok: true, providerConnected: true };
      }
    } catch {
      // Fall through to local storage backup if provider request fails
    }
  }

  if (typeof window !== "undefined") {
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: LeadCapturePayload[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      existing.push(payload);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  return { ok: true, providerConnected: false };
}
