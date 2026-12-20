import { NextResponse } from "next/server";
import { verifyV4WebhookSignature } from "@/lib/flutterwave";

interface FlwWebhookEvent {
  type?: string;
  event?: string;
  data?: {
    id?: string;
    reference?: string;
    status?: string;
    amount?: number;
    currency?: string;
  };
}

/**
 * Flutterwave v4 Webhook endpoint.
 * Configure this URL in Flutterwave Dashboard -> Settings -> Webhooks:
 *   https://folugboji.com/api/payments/webhook
 * Verifies the Base64 HMAC-SHA256 `flutterwave-signature` header against FLW_WEBHOOK_SECRET_HASH.
 */
export async function POST(request: Request) {
  const signature = request.headers.get("flutterwave-signature");
  const rawBuffer = Buffer.from(await request.arrayBuffer());

  if (!verifyV4WebhookSignature(rawBuffer, signature)) {
    return NextResponse.json(
      { error: "Invalid or missing flutterwave-signature header." },
      { status: 401 }
    );
  }

  let event: FlwWebhookEvent;
  try {
    event = JSON.parse(rawBuffer.toString("utf8")) as FlwWebhookEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const eventType = event.type || event.event || "unknown";
  const chargeStatus = event.data?.status || "unknown";
  const reference = event.data?.reference || "unknown";

  // Extension point: persist receipt in your DB or dispatch email/WhatsApp confirmation
  console.info(
    `[Flutterwave v4 Webhook] type=${eventType} status=${chargeStatus} ref=${reference}`
  );

  return NextResponse.json({ received: true }, { status: 200 });
}
