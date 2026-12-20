import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { PaymentStatusVerifier } from "@/components/payments/PaymentStatusVerifier";

export const metadata: Metadata = {
  title: "Payment Status",
  description: `Verify your Flutterwave v4 payment status with ${SITE.brandName}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaymentStatusPage() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5">
        <Suspense
          fallback={
            <div className="text-sm text-neutral-600 text-center py-8">
              Checking payment status...
            </div>
          }
        >
          <PaymentStatusVerifier />
        </Suspense>
      </div>
    </section>
  );
}
