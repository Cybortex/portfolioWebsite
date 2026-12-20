import Link from "next/link";
import { ArrowRight, Calendar, Wallet } from "lucide-react";
import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function PaymentSchedule() {
  return (
    <section className="bg-beige text-black py-16 sm:py-20 border-t border-black/10">
      <div className="max-w-5xl mx-auto px-5">
        <SectionHeader
          tone="light"
          eyebrow="Payment Schedule"
          title="Programme fee split into two instalments"
          description={`Paid directly to ${SITE.brandName}. Your ${BLUEPRINT.package.adBudgetFormatted} advertising budget goes straight from you to the advertising platforms.`}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/15 pt-8">
          {BLUEPRINT.paymentSchedule.map((item, idx) => (
            <div
              key={item.instalment}
              className="border-l-4 border-gold pl-6"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-600 inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span>
                  {item.instalment} ({item.share}) · {item.timing}
                </span>
              </p>
              <p className="mt-2 text-4xl font-extrabold text-black tabular-nums">
                {item.amountFormatted}
              </p>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                {item.timing === "Day 1"
                  ? "Paid on Day 1 to kick off your assessment, baseline, and website launch."
                  : "Paid at Month 3 as acquisition, retention, and optimisation continue scaling."}
              </p>
              <Link
                href={`/pay?item=blueprint-instalment-${idx + 1}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark transition-colors"
              >
                <span>Pay {item.instalment} online</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-8 pt-6 border-t border-black/15 text-sm text-neutral-800 flex items-start gap-2.5">
          <Wallet className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>
              Advertising budget ({BLUEPRINT.package.adBudgetFormatted}):
            </strong>{" "}
            {BLUEPRINT.package.adBudgetNote}
          </span>
        </p>
      </div>
    </section>
  );
}
