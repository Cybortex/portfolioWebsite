import crypto from "node:crypto";

const FLW_OAUTH_TOKEN_URL =
  "https://idp.flutterwave.com/realms/flutterwave/protocol/openid-connect/token";
const FLW_SANDBOX_BASE_URL = "https://developersandbox-api.flutterwave.com";
const FLW_PRODUCTION_BASE_URL = "https://f4bexperience.flutterwave.com";

export type FlwPaymentMethod = "bank_transfer" | "opay" | "ussd";

export interface FlwCustomerInput {
  fullName: string;
  email: string;
  phone: string;
}

interface CachedToken {
  accessToken: string;
  expiresAtMs: number;
}

let cachedToken: CachedToken | null = null;

export function getFlutterwaveConfig() {
  const env = (process.env.FLW_ENV || "sandbox").toLowerCase();
  const isProduction = env === "production" || env === "live";
  const baseUrl = (
    process.env.FLW_API_BASE_URL ||
    (isProduction ? FLW_PRODUCTION_BASE_URL : FLW_SANDBOX_BASE_URL)
  ).replace(/\/+$/, "");

  const clientId = process.env.FLW_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.FLW_CLIENT_SECRET?.trim() || "";
  const webhookSecretHash = process.env.FLW_WEBHOOK_SECRET_HASH?.trim() || "";

  return {
    env: isProduction ? "production" : "sandbox",
    baseUrl,
    clientId,
    clientSecret,
    webhookSecretHash,
    isConfigured: Boolean(clientId && clientSecret),
  };
}

export function splitFullName(fullName: string): { first: string; last: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { first: "Customer", last: "Folugboji" };
  }
  if (parts.length === 1) {
    return { first: parts[0], last: parts[0] };
  }
  return {
    first: parts[0],
    last: parts.slice(1).join(" "),
  };
}

export function normalizeNigerianPhone(phone: string): {
  country_code: string;
  number: string;
} {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("234") && digits.length > 3) {
    return { country_code: "234", number: digits.slice(3) };
  }
  if (digits.startsWith("0") && digits.length > 1) {
    return { country_code: "234", number: digits.slice(1) };
  }
  return { country_code: "234", number: digits };
}

export function generatePaymentReference(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `FLG-${timestamp}-${random}`;
}

/**
 * Fetches and caches a Flutterwave v4 OAuth 2.0 Bearer token using client_credentials.
 */
export async function getFlutterwaveAccessToken(): Promise<string> {
  const { clientId, clientSecret } = getFlutterwaveConfig();

  if (!clientId || !clientSecret) {
    throw new Error(
      "Flutterwave v4 credentials (FLW_CLIENT_ID and FLW_CLIENT_SECRET) are not configured."
    );
  }

  const now = Date.now();
  if (cachedToken && cachedToken.expiresAtMs > now + 60_000) {
    return cachedToken.accessToken;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "client_credentials",
  });

  const response = await fetch(FLW_OAUTH_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error_description?: string;
    error?: string;
  };

  if (!response.ok || !payload.access_token) {
    throw new Error(
      payload.error_description ||
        payload.error ||
        `Flutterwave v4 OAuth authentication failed (${response.status}).`
    );
  }

  const expiresInSeconds = Number(payload.expires_in) || 600;
  cachedToken = {
    accessToken: payload.access_token,
    expiresAtMs: now + expiresInSeconds * 1000,
  };

  return cachedToken.accessToken;
}

async function flwV4Fetch<T>(
  path: string,
  options: {
    method?: "GET" | "POST";
    body?: Record<string, unknown>;
    idempotencyKey?: string;
  } = {}
): Promise<T> {
  const { baseUrl } = getFlutterwaveConfig();
  const accessToken = await getFlutterwaveAccessToken();

  const headers: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    "X-Trace-Id": crypto.randomUUID(),
  };

  if (options.method === "POST") {
    headers["X-Idempotency-Key"] = options.idempotencyKey || crypto.randomUUID();
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  const data = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!response.ok) {
    const errorMessage =
      (typeof data.message === "string" && data.message) ||
      (typeof data.error === "object" &&
        data.error !== null &&
        "message" in data.error &&
        typeof (data.error as { message?: unknown }).message === "string" &&
        (data.error as { message: string }).message) ||
      `Flutterwave v4 API request failed (${response.status}).`;

    throw new Error(errorMessage);
  }

  return data as T;
}

interface FlwCustomerResponse {
  status: string;
  message?: string;
  data?: {
    id: string;
    email?: string;
  };
}

interface FlwVirtualAccountResponse {
  status: string;
  message?: string;
  data?: {
    id?: string;
    account_number?: string;
    bank_name?: string;
    account_bank_name?: string;
    amount?: number | string;
    currency?: string;
    expiry_date?: string;
    account_expiration_datetime?: string;
    reference?: string;
    note?: string;
  };
}

export interface FlwChargeResponse {
  status: string;
  message?: string;
  data?: {
    id?: string;
    reference?: string;
    status?: string;
    amount?: number;
    currency?: string;
    next_action?: {
      type?: string;
      redirect_url?: {
        url?: string;
      };
      payment_instruction?: {
        note?: string;
      };
    };
    meta?: Record<string, unknown>;
  };
}

/**
 * Creates a customer record in Flutterwave v4 (used when provisioning dynamic virtual accounts).
 */
export async function createV4Customer(
  customer: FlwCustomerInput
): Promise<string> {
  const { first, last } = splitFullName(customer.fullName);
  const phone = normalizeNigerianPhone(customer.phone);

  const response = await flwV4Fetch<FlwCustomerResponse>("/customers", {
    method: "POST",
    body: {
      email: customer.email.trim(),
      name: { first, last },
      phone,
    },
  });

  if (!response.data?.id) {
    throw new Error("Flutterwave v4 did not return a customer ID.");
  }

  return response.data.id;
}

/**
 * Creates a dynamic NGN Virtual Account via Flutterwave v4 `/virtual-accounts`
 * for frictionless Nigerian bank transfers.
 */
export async function createV4DynamicBankTransfer(params: {
  amount: number;
  reference: string;
  narration: string;
  customer: FlwCustomerInput;
}) {
  const customerId = await createV4Customer(params.customer);

  const response = await flwV4Fetch<FlwVirtualAccountResponse>(
    "/virtual-accounts",
    {
      method: "POST",
      idempotencyKey: params.reference,
      body: {
        reference: params.reference,
        customer_id: customerId,
        amount: params.amount,
        currency: "NGN",
        account_type: "dynamic",
        expiry: 3600,
        narration: params.narration.slice(0, 60),
      },
    }
  );

  return {
    customerId,
    accountId: response.data?.id ?? null,
    accountNumber: response.data?.account_number ?? null,
    bankName:
      response.data?.bank_name || response.data?.account_bank_name || null,
    amount: params.amount,
    currency: response.data?.currency || "NGN",
    expiryDate:
      response.data?.expiry_date ||
      response.data?.account_expiration_datetime ||
      null,
    note:
      response.data?.note ||
      "Transfer the exact NGN amount above from your Nigerian bank app before the account expires.",
    reference: response.data?.reference || params.reference,
  };
}

/**
 * Initiates a Flutterwave v4 Orchestrator Direct Charge (`/orchestration/direct-charges`)
 * for OPay, USSD, or Bank Transfer.
 */
export async function initiateV4OrchestratorCharge(params: {
  amount: number;
  reference: string;
  redirectUrl: string;
  paymentMethod: FlwPaymentMethod;
  bankCode?: string;
  customer: FlwCustomerInput;
  meta?: Record<string, string>;
}): Promise<FlwChargeResponse> {
  const { first, last } = splitFullName(params.customer.fullName);
  const phone = normalizeNigerianPhone(params.customer.phone);

  const paymentMethodPayload: Record<string, unknown> = {
    type: params.paymentMethod,
  };

  if (params.paymentMethod === "ussd") {
    paymentMethodPayload.ussd = {
      account_bank: params.bankCode || "058",
    };
  } else if (params.paymentMethod === "bank_transfer" && params.bankCode) {
    paymentMethodPayload.bank_transfer = {
      bank_code: params.bankCode,
    };
  }

  return flwV4Fetch<FlwChargeResponse>("/orchestration/direct-charges", {
    method: "POST",
    idempotencyKey: params.reference,
    body: {
      amount: params.amount,
      currency: "NGN",
      reference: params.reference,
      redirect_url: params.redirectUrl,
      customer: {
        email: params.customer.email.trim(),
        name: { first, last },
        phone,
      },
      payment_method: paymentMethodPayload,
      meta: params.meta,
    },
  });
}

/**
 * Retrieves and verifies a charge by ID via Flutterwave v4 `GET /charges/{id}`.
 */
export async function retrieveV4Charge(
  chargeId: string
): Promise<FlwChargeResponse> {
  const safeId = encodeURIComponent(chargeId.trim());
  return flwV4Fetch<FlwChargeResponse>(`/charges/${safeId}`, {
    method: "GET",
  });
}

/**
 * Constant-time HMAC-SHA256 Base64 signature verification for Flutterwave v4 webhooks
 * (`flutterwave-signature` header).
 */
export function verifyV4WebhookSignature(
  rawBody: Buffer,
  signatureHeader: string | null
): boolean {
  const { webhookSecretHash } = getFlutterwaveConfig();
  if (!webhookSecretHash || !signatureHeader) {
    return false;
  }

  const computedBase64 = crypto
    .createHmac("sha256", webhookSecretHash)
    .update(rawBody)
    .digest("base64");

  const providedBuffer = Buffer.from(signatureHeader.trim());
  const computedBuffer = Buffer.from(computedBase64);

  if (providedBuffer.length !== computedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(providedBuffer, computedBuffer);
}
