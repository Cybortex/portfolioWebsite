export interface LeadCapturePayload {
  goal: string;
  serviceInterest?: string;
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
