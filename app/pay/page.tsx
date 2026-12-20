import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { CheckoutExperience } from "@/components/payments/CheckoutExperience";

export const metadata: Metadata = {
  title: "Resource Checkout — Flutterwave v4",
  description: `Buy digital guides, templates, and toolkits securely in NGN via Flutterwave v4 — ${SITE.brandName}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function PayPage() {
  return (
    <>
      <section className="bg-black text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Secure NGN Checkout · {SITE.brandName}
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Resource checkout
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Purchase digital resources, templates, and toolkits in Nigerian
            Naira via instant bank transfer, OPay, or USSD — powered by the
            Flutterwave v4 API. Blueprint and individual services are
            contract-based and invoiced separately.
          </p>
        </div>
      </section>

      <section className="bg-white text-black py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <Suspense
            fallback={
              <div className="text-sm text-neutral-600 py-8">
                Loading checkout...
              </div>
            }
          >
            <CheckoutExperience />
          </Suspense>
        </div>
      </section>
    </>
  );
}
