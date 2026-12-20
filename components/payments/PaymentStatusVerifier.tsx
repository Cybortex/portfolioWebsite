"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, MessageCircle, RefreshCw } from "lucide-react";
import { formatNaira } from "@/data/blueprint";
import { SITE } from "@/data/site";

interface VerificationResult {
  verified: boolean;
  status: string;
  id: string;
  reference: string | null;
  amount: number | null;
  currency: string;
}

export function PaymentStatusVerifier() {
  const searchParams = useSearchParams();
  const chargeId = searchParams.get("id") || searchParams.get("charge_id") || "";
  const refParam = searchParams.get("ref") || "";

  const [loading, setLoading] = useState(Boolean(chargeId));
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function verifyNow(id: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/payments/verify?id=${encodeURIComponent(id)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to verify payment status.");
      } else {
        setResult(data as VerificationResult);
      }
    } catch {
      setError("Network error while verifying payment.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!chargeId) return;

    let active = true;

    fetch(`/api/payments/verify?id=${encodeURIComponent(chargeId)}`)
      .then(async (res) => ({ ok: res.ok, data: await res.json() }))
      .then(({ ok, data }) => {
        if (!active) return;
        if (!ok) {
          setError(data.error || "Unable to verify payment status.");
        } else {
          setResult(data as VerificationResult);
        }
      })
      .catch(() => {
        if (active) setError("Network error while verifying payment.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [chargeId]);

  const reference = result?.reference || refParam || chargeId || "N/A";
  const whatsappConfirmHref = `${SITE.contact.whatsappHref}?text=${encodeURIComponent(
    `Hello ${SITE.brandName}, I completed my payment (Reference: ${reference}) and I'm ready for onboarding.`
  )}`;

  return (
    <div className="max-w-xl mx-auto bg-beige text-black p-8 rounded-md border border-black/15 space-y-5">
      {loading ? (
        <div className="flex items-center gap-3 text-base font-bold">
          <RefreshCw className="h-5 w-5 animate-spin text-gold-dark" aria-hidden="true" />
          <span>Verifying your payment with Flutterwave v4...</span>
        </div>
      ) : result?.verified ? (
        <>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-dark">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Payment Verified</span>
          </div>
          <h2 className="text-2xl font-bold text-black">
            Thank you — your payment is confirmed.
          </h2>
          <dl className="divide-y divide-black/15 border-t border-b border-black/15 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-neutral-600">Reference</dt>
              <dd className="font-mono font-bold text-black">{reference}</dd>
            </div>
            {result.amount !== null && (
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-neutral-600">Amount paid</dt>
                <dd className="font-bold text-black tabular-nums">
                  {formatNaira(result.amount)}
                </dd>
              </div>
            )}
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-neutral-600">Status</dt>
              <dd className="font-bold uppercase text-black">{result.status}</dd>
            </div>
          </dl>
        </>
      ) : (
        <>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-dark">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>Payment Status</span>
          </div>
          <h2 className="text-2xl font-bold text-black">
            {error
              ? "We could not confirm this payment yet"
              : `Status: ${result?.status || "pending"}`}
          </h2>
          <p className="text-sm text-neutral-700 leading-relaxed">
            {error ||
              "If you just completed a bank transfer or authorization, confirmation can take a few seconds. You can re-check below or message Folugboji directly on WhatsApp with your reference."}
          </p>
          {reference !== "N/A" && (
            <p className="text-xs font-mono text-neutral-700">
              Reference: <strong>{reference}</strong>
            </p>
          )}
        </>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        {chargeId && !result?.verified && (
          <button
            type="button"
            onClick={() => void verifyNow(chargeId)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Re-check Status</span>
          </button>
        )}

        <a
          href={whatsappConfirmHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Continue on WhatsApp ({SITE.contact.whatsappLabel})</span>
        </a>

        <Link
          href="/"
          className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-black text-black text-sm font-bold hover:bg-black hover:text-white transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
