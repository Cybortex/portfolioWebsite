import { NextResponse } from "next/server";
import { SITE } from "@/data/site";
import {
  createV4DynamicBankTransfer,
  generatePaymentReference,
  getFlutterwaveConfig,
  initiateV4OrchestratorCharge,
  type FlwPaymentMethod,
} from "@/lib/flutterwave";
import { resolvePayableItems } from "@/lib/paymentCatalog";

interface InitiatePaymentBody {
  itemIds?: string[];
  paymentMethod?: FlwPaymentMethod;
  bankCode?: string;
  customer?: {
    fullName?: string;
    email?: string;
    phone?: string;
    businessName?: string;
  };
}

const ALLOWED_METHODS: FlwPaymentMethod[] = ["bank_transfer", "opay", "ussd"];

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as InitiatePaymentBody | null;

    if (!body || !Array.isArray(body.itemIds) || body.itemIds.length === 0) {
      return NextResponse.json(
        { error: "Select at least one available resource to purchase." },
        { status: 400 }
      );
    }

    const fullName = body.customer?.fullName?.trim() || "";
    const email = body.customer?.email?.trim() || "";
    const phone = body.customer?.phone?.trim() || "";
    const businessName = body.customer?.businessName?.trim() || "";

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: "Full name, email address, and phone number are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const paymentMethod: FlwPaymentMethod = ALLOWED_METHODS.includes(
      body.paymentMethod as FlwPaymentMethod
    )
      ? (body.paymentMethod as FlwPaymentMethod)
      : "bank_transfer";

    // Always resolve exact NGN resource pricing server-side
    const resolved = resolvePayableItems(body.itemIds);
    if (resolved.items.length === 0 || resolved.totalAmount <= 0) {
      return NextResponse.json(
        {
          error:
            "Only available digital resources can be purchased through online checkout. Blueprint and individual services are contract-based and invoiced after signing a client agreement.",
        },
        { status: 400 }
      );
    }

    const config = getFlutterwaveConfig();
    if (!config.isConfigured) {
      return NextResponse.json(
        {
          code: "FLW_NOT_CONFIGURED",
          error:
            "Online payments are not active on this environment yet. Add FLW_CLIENT_ID and FLW_CLIENT_SECRET in your environment variables, or complete booking on WhatsApp.",
          amount: resolved.totalAmount,
          amountFormatted: resolved.totalFormatted,
        },
        { status: 503 }
      );
    }

    const reference = generatePaymentReference();
    const summaryTitle =
      resolved.items.length === 1
        ? resolved.items[0].title
        : `${SITE.brandName} (${resolved.items.length} resources)`;

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
      SITE.seo.siteUrl;
    const redirectUrl = `${origin}/pay/status?ref=${encodeURIComponent(reference)}`;

    if (paymentMethod === "bank_transfer") {
      const transfer = await createV4DynamicBankTransfer({
        amount: resolved.totalAmount,
        reference,
        narration: `Folugboji - ${summaryTitle}`,
        customer: { fullName, email, phone },
      });

      return NextResponse.json({
        status: "pending",
        environment: config.env,
        paymentMethod: "bank_transfer",
        reference: transfer.reference,
        chargeId: transfer.accountId,
        amount: resolved.totalAmount,
        amountFormatted: resolved.totalFormatted,
        currency: transfer.currency,
        items: resolved.items,
        bankTransfer: {
          accountNumber: transfer.accountNumber,
          bankName: transfer.bankName,
          expiryDate: transfer.expiryDate,
          note: transfer.note,
        },
      });
    }

    const charge = await initiateV4OrchestratorCharge({
      amount: resolved.totalAmount,
      reference,
      redirectUrl,
      paymentMethod,
      bankCode: body.bankCode,
      customer: { fullName, email, phone },
      meta: {
        brand: SITE.brandName,
        business_name: businessName,
        items: resolved.items.map((i) => i.id).join(","),
      },
    });

    const chargeId = charge.data?.id ?? null;
    const nextAction = charge.data?.next_action;

    return NextResponse.json({
      status: charge.data?.status || "pending",
      environment: config.env,
      paymentMethod,
      reference: charge.data?.reference || reference,
      chargeId,
      amount: resolved.totalAmount,
      amountFormatted: resolved.totalFormatted,
      currency: charge.data?.currency || "NGN",
      items: resolved.items,
      nextAction: {
        type: nextAction?.type || null,
        redirectUrl: nextAction?.redirect_url?.url || null,
        note: nextAction?.payment_instruction?.note || null,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to initiate Flutterwave v4 payment right now.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
