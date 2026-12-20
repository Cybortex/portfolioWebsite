"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  FileSignature,
  Hash,
  Lock,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { formatNaira } from "@/data/blueprint";
import { SITE } from "@/data/site";
import {
  NIGERIAN_USSD_BANKS,
  getPayableResources,
  resolvePayableItems,
  type PayableLineItem,
} from "@/lib/paymentCatalog";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

type PaymentMethod = "bank_transfer" | "opay" | "ussd";

interface InitiatedPaymentState {
  paymentMethod: PaymentMethod;
  environment: string;
  reference: string;
  chargeId: string | null;
  amount: number;
  amountFormatted: string;
  currency: string;
  items: PayableLineItem[];
  bankTransfer?: {
    accountNumber: string | null;
    bankName: string | null;
    expiryDate: string | null;
    note: string;
  };
  nextAction?: {
    type: string | null;
    redirectUrl: string | null;
    note: string | null;
  };
}

export function CheckoutExperience() {
  const searchParams = useSearchParams();
  const payableResources = useMemo(() => getPayableResources(), []);

  const initialItemIds = useMemo(() => {
    const resourceParam = searchParams.get("resource");
    const resourcesParam = searchParams.get("resources");
    const itemParam = searchParams.get("item");

    const ids: string[] = [];
    if (resourceParam) ids.push(`resource:${resourceParam}`);
    if (itemParam) ids.push(itemParam);
    if (resourcesParam) {
      for (const s of resourcesParam.split(",")) {
        if (s.trim()) ids.push(`resource:${s.trim()}`);
      }
    }

    const resolved = resolvePayableItems(ids);
    if (resolved.items.length > 0) {
      return resolved.items.map((i) => i.id);
    }
    return payableResources.length > 0 ? [payableResources[0].id] : [];
  }, [searchParams, payableResources]);

  const [selectedItemIds, setSelectedItemIds] =
    useState<string[]>(initialItemIds);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("bank_transfer");
  const [bankCode, setBankCode] = useState<string>(NIGERIAN_USSD_BANKS[0].code);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentState, setPaymentState] =
    useState<InitiatedPaymentState | null>(null);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null);

  const resolvedOrder = useMemo(
    () => resolvePayableItems(selectedItemIds),
    [selectedItemIds]
  );

  function toggleResource(resourceId: string) {
    setSelectedItemIds((prev) =>
      prev.includes(resourceId)
        ? prev.filter((id) => id !== resourceId)
        : [...prev, resourceId]
    );
    setPaymentState(null);
    setError(null);
  }

  async function handleInitiate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setVerifyMessage(null);

    try {
      const response = await fetch("/api/payments/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemIds: selectedItemIds,
          paymentMethod,
          bankCode: paymentMethod === "ussd" ? bankCode : undefined,
          customer: {
            fullName,
            email,
            phone,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to start payment right now.");
        setLoading(false);
        return;
      }

      setPaymentState(data as InitiatedPaymentState);
    } catch {
      setError("Network error while connecting to payment server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckStatus() {
    if (!paymentState?.chargeId) return;
    setVerifying(true);
    setVerifyMessage(null);

    try {
      const res = await fetch(
        `/api/payments/verify?id=${encodeURIComponent(paymentState.chargeId)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setVerifyMessage(data.error || "Could not verify status yet.");
      } else if (data.verified) {
        setVerifyMessage(
          `Payment confirmed (${formatNaira(Number(data.amount) || paymentState.amount)}). Tap WhatsApp below if you need delivery assistance.`
        );
      } else {
        setVerifyMessage(
          `Current status: ${data.status || "pending"}. If you just transferred, wait 15–30 seconds and check again.`
        );
      }
    } catch {
      setVerifyMessage("Unable to check payment status right now.");
    } finally {
      setVerifying(false);
    }
  }

  async function handleCopyAccount(accountNumber: string) {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  const whatsappPaymentHref = useMemo(() => {
    const lines = [
      `Hello ${SITE.brandName},`,
      paymentState
        ? `I just initiated a resource payment (Ref: ${paymentState.reference}) for:`
        : "I'd like to ask about purchasing resources on folugboji.com:",
      ...resolvedOrder.items.map((i) => `- ${i.title} (${i.amountFormatted})`),
      resolvedOrder.totalAmount > 0
        ? `Total: ${resolvedOrder.totalFormatted}`
        : null,
      fullName ? `Name: ${fullName}` : null,
      email ? `Email: ${email}` : null,
    ].filter(Boolean);

    return `${SITE.contact.whatsappHref}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [paymentState, resolvedOrder, fullName, email]);

  if (payableResources.length === 0) {
    return (
      <div className="max-w-3xl mx-auto bg-beige text-black rounded-md overflow-hidden border border-black/15">
        <AsoOkeStripe />
        <div className="p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
              Flutterwave v4 Resource Checkout
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-black">
              New digital resources are being prepared
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              Online checkout via Flutterwave v4 is ready and reserved
              exclusively for digital guides, templates, and toolkits sold on{" "}
              <strong>{SITE.seo.domain}</strong>. No items are live for purchase
              yet — browse upcoming releases on the Resources page or request
              early access on WhatsApp.
            </p>
          </div>

          <div className="bg-white rounded-md border border-black/15 p-5 flex items-start gap-3">
            <FileSignature
              className="h-5 w-5 text-gold-dark shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm text-neutral-800 leading-relaxed">
              <strong>Contract-based services:</strong> The Nigerian Business
              Growth Blueprint and individual development services are not paid
              through open checkout. Start with a free assessment — invoices are
              issued only after a written client agreement is signed.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors"
            >
              <span>Browse Upcoming Resources</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE.contact.bookAssessmentWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{SITE.copy.primaryCta}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Column: Selection & Payment Form OR Live Transfer Instructions */}
      <div className="lg:col-span-7 space-y-8">
        {paymentState ? (
          <div className="bg-beige text-black rounded-md overflow-hidden border border-black/20">
            <AsoOkeStripe />
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  Flutterwave v4 · Reference {paymentState.reference}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-black">
                  {paymentState.paymentMethod === "bank_transfer"
                    ? "Complete your NGN bank transfer"
                    : "Complete your payment authorization"}
                </h2>
              </div>

              {paymentState.bankTransfer && (
                <div className="bg-white rounded-md border border-black/15 p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/10">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Account Number
                      </p>
                      <p className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-black tracking-wider tabular-nums">
                        {paymentState.bankTransfer.accountNumber || "Generated"}
                      </p>
                    </div>
                    {paymentState.bankTransfer.accountNumber && (
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyAccount(
                            paymentState.bankTransfer!.accountNumber!
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-black text-gold text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer self-start sm:self-auto"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Number</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs font-bold uppercase text-neutral-500">
                        Bank Name
                      </p>
                      <p className="mt-0.5 font-bold text-black">
                        {paymentState.bankTransfer.bankName ||
                          "Flutterwave Virtual Account"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-neutral-500">
                        Exact Amount
                      </p>
                      <p className="mt-0.5 font-extrabold text-black text-lg tabular-nums">
                        {paymentState.amountFormatted}
                      </p>
                    </div>
                  </div>

                  {paymentState.bankTransfer.expiryDate && (
                    <p className="text-xs text-neutral-600">
                      Valid until:{" "}
                      <strong>{paymentState.bankTransfer.expiryDate}</strong>
                    </p>
                  )}

                  <p className="text-xs text-neutral-700 leading-relaxed pt-2 border-t border-black/10">
                    {paymentState.bankTransfer.note}
                  </p>
                </div>
              )}

              {paymentState.nextAction && (
                <div className="bg-white rounded-md border border-black/15 p-5 space-y-4">
                  {paymentState.nextAction.note && (
                    <p className="text-sm text-neutral-800 leading-relaxed font-medium">
                      {paymentState.nextAction.note}
                    </p>
                  )}
                  {paymentState.nextAction.redirectUrl && (
                    <a
                      href={paymentState.nextAction.redirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
                    >
                      <span>Authorize Payment on Flutterwave</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              {verifyMessage && (
                <p className="bg-black text-beige text-sm px-4 py-3 rounded-md">
                  {verifyMessage}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                {paymentState.chargeId && (
                  <button
                    type="button"
                    onClick={handleCheckStatus}
                    disabled={verifying}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${verifying ? "animate-spin" : ""}`}
                      aria-hidden="true"
                    />
                    <span>
                      {verifying ? "Checking..." : "Check Payment Status"}
                    </span>
                  </button>
                )}

                <a
                  href={whatsappPaymentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm on WhatsApp ({SITE.contact.whatsappLabel})</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPaymentState(null);
                  setVerifyMessage(null);
                }}
                className="text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 hover:text-black cursor-pointer"
              >
                Change payment method or resource
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleInitiate} className="space-y-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
                1. Select digital resources
              </p>

              <div className="space-y-2.5">
                {payableResources.map((option) => {
                  const active = selectedItemIds.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleResource(option.id)}
                      className={`w-full text-left p-4 rounded-md border-2 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? "bg-black text-white border-black"
                          : "bg-white text-black border-black/15 hover:border-black"
                      }`}
                    >
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            active ? "text-gold" : "text-black"
                          }`}
                        >
                          {option.title}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            active ? "text-neutral-300" : "text-neutral-600"
                          }`}
                        >
                          {option.subtitle}
                        </p>
                      </div>
                      <span
                        className={`font-extrabold text-base tabular-nums whitespace-nowrap ${
                          active ? "text-white" : "text-black"
                        }`}
                      >
                        {option.amountFormatted}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
                2. Choose payment method (NGN via Flutterwave v4)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank_transfer")}
                  className={`p-3.5 rounded-md border-2 text-left transition-colors cursor-pointer ${
                    paymentMethod === "bank_transfer"
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-black/15 hover:border-black"
                  }`}
                >
                  <Building2
                    className={`h-4 w-4 mb-1.5 ${
                      paymentMethod === "bank_transfer"
                        ? "text-gold"
                        : "text-gold-dark"
                    }`}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-bold">Bank Transfer</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      paymentMethod === "bank_transfer"
                        ? "text-neutral-300"
                        : "text-neutral-600"
                    }`}
                  >
                    Instant NGN account
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("opay")}
                  className={`p-3.5 rounded-md border-2 text-left transition-colors cursor-pointer ${
                    paymentMethod === "opay"
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-black/15 hover:border-black"
                  }`}
                >
                  <Smartphone
                    className={`h-4 w-4 mb-1.5 ${
                      paymentMethod === "opay" ? "text-gold" : "text-gold-dark"
                    }`}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-bold">OPay</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      paymentMethod === "opay"
                        ? "text-neutral-300"
                        : "text-neutral-600"
                    }`}
                  >
                    Wallet authorization
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("ussd")}
                  className={`p-3.5 rounded-md border-2 text-left transition-colors cursor-pointer ${
                    paymentMethod === "ussd"
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-black/15 hover:border-black"
                  }`}
                >
                  <Hash
                    className={`h-4 w-4 mb-1.5 ${
                      paymentMethod === "ussd" ? "text-gold" : "text-gold-dark"
                    }`}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-bold">USSD</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      paymentMethod === "ussd"
                        ? "text-neutral-300"
                        : "text-neutral-600"
                    }`}
                  >
                    Dial from your bank
                  </p>
                </button>
              </div>

              {paymentMethod === "ussd" && (
                <div className="mt-3">
                  <label
                    htmlFor="pay-ussd-bank"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1"
                  >
                    Select your bank for USSD
                  </label>
                  <select
                    id="pay-ussd-bank"
                    value={bankCode}
                    onChange={(e) => setBankCode(e.target.value)}
                    className="w-full max-w-xs rounded-md bg-white border border-black/25 px-3.5 py-2.5 text-sm text-black focus:border-gold-dark focus:outline-none"
                  >
                    {NIGERIAN_USSD_BANKS.map((bank) => (
                      <option key={bank.code} value={bank.code}>
                        {bank.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                3. Your details for receipt &amp; delivery
              </p>

              <div>
                <label
                  htmlFor="pay-name"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Full name *
                </label>
                <input
                  id="pay-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="First and last name"
                  className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pay-email"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    Email address *
                  </label>
                  <input
                    id="pay-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.com"
                    className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pay-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    WhatsApp / Phone *
                  </label>
                  <input
                    id="pay-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="080... or +234..."
                    className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-beige border-l-4 border-brand-red p-4 rounded-md text-sm text-black space-y-2.5">
                <p className="font-semibold">{error}</p>
                <a
                  href={whatsappPaymentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Complete via WhatsApp ({SITE.contact.whatsappLabel})</span>
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || resolvedOrder.totalAmount <= 0}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-gold text-black font-bold text-base hover:bg-gold-dark transition-colors cursor-pointer disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>
                {loading
                  ? "Connecting to Flutterwave v4..."
                  : `Pay ${resolvedOrder.totalFormatted}`}
              </span>
            </button>
          </form>
        )}
      </div>

      {/* Right Column: Order Summary */}
      <aside className="lg:col-span-5 bg-beige text-black rounded-md overflow-hidden border border-black/15">
        <AsoOkeStripe />
        <div className="p-6 sm:p-8 space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Order Summary
          </p>

          <ul className="divide-y divide-black/15 border-t border-b border-black/15">
            {resolvedOrder.items.map((item) => (
              <li
                key={item.id}
                className="py-3.5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-bold text-black">{item.title}</p>
                  <p className="text-xs text-neutral-700 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
                <span className="font-bold text-sm text-black tabular-nums whitespace-nowrap">
                  {item.amountFormatted}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between gap-4">
            <span className="text-base font-bold text-black">Total due now</span>
            <span className="text-2xl font-extrabold text-black tabular-nums">
              {resolvedOrder.totalFormatted}
            </span>
          </div>

          <div className="bg-white/80 p-4 rounded border border-black/10 space-y-2 text-xs text-neutral-700 leading-relaxed">
            <p className="flex items-start gap-2">
              <ShieldCheck
                className="h-4 w-4 text-gold-dark shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Processed securely via <strong>Flutterwave v4 API</strong> with
                server-verified NGN pricing and HMAC webhook verification.
              </span>
            </p>
            <p>
              <strong>Note:</strong> The Blueprint and individual development
              services are contract-based and invoiced only after signing a
              written client agreement.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
