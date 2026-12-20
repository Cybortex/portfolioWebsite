import { NextResponse } from "next/server";
import { getFlutterwaveConfig, retrieveV4Charge } from "@/lib/flutterwave";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const chargeId = searchParams.get("id")?.trim() || "";

  if (!chargeId) {
    return NextResponse.json(
      { error: "Missing charge ID (?id=...)." },
      { status: 400 }
    );
  }

  const config = getFlutterwaveConfig();
  if (!config.isConfigured) {
    return NextResponse.json(
      {
        code: "FLW_NOT_CONFIGURED",
        error: "Flutterwave v4 API credentials are not configured.",
      },
      { status: 503 }
    );
  }

  try {
    const result = await retrieveV4Charge(chargeId);
    const chargeStatus = (result.data?.status || "unknown").toLowerCase();

    return NextResponse.json({
      verified: chargeStatus === "succeeded" || chargeStatus === "successful",
      status: chargeStatus,
      id: result.data?.id || chargeId,
      reference: result.data?.reference || null,
      amount: result.data?.amount ?? null,
      currency: result.data?.currency || "NGN",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to verify payment status with Flutterwave v4.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
