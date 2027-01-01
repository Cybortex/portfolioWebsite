import { Smartphone, CreditCard, ShieldCheck, MapPin } from "lucide-react";
import { SITE } from "@/data/site";

export function ResultsPlaceholder() {
  return (
    <section className="bg-beige text-black py-20 border-t border-black/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">
            Real Proven Results
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-black tracking-tight leading-tight">
            Tested on real Nigerian campaigns. 6x return on ad spend.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-800 leading-relaxed">
            We don&apos;t just preach theory. When testing our acquisition system for a coding bootcamp in Nigeria, a strict <strong className="text-black">₦10,000 ad spend generated ₦60,000 in direct sales</strong> (a 6x ROAS) using our WhatsApp-first conversion funnel.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-md border border-black/15 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded bg-gold/15 flex items-center justify-center font-extrabold text-gold-dark tabular-nums text-lg">
              6x
            </div>
            <h3 className="text-lg font-bold text-black">Verified Return on Ad Spend</h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              ₦10,000 spent on targeted ads successfully converted into ₦60,000 in bootcamp sales through our automated qualification and WhatsApp closing flow.
            </p>
          </div>

          <div className="bg-white p-6 rounded-md border border-black/15 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded bg-gold/15 flex items-center justify-center text-gold-dark font-extrabold text-lg">
              ₦
            </div>
            <h3 className="text-lg font-bold text-black">Low-Friction Acquisition</h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Proving that you don&apos;t need an millions in ad budget to get started—you need tight targeting, clear messaging, and a frictionless path to payment.
            </p>
          </div>

          <div className="bg-white p-6 rounded-md border border-black/15 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded bg-gold/15 flex items-center justify-center text-gold-dark font-extrabold text-lg">
              ✓
            </div>
            <h3 className="text-lg font-bold text-black">Replicable Blueprint</h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              This exact acquisition framework is codified into Pillar 3 of The Nigerian Business Growth Blueprint to scale your own product or service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
