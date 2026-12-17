import { BarChart3, ShieldCheck } from "lucide-react";
import { BLUEPRINT } from "@/data/blueprint";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function GuaranteeSection() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5 space-y-12">
        <SectionHeader
          tone="light"
          eyebrow="Guarantee & Revenue Measurement"
          title={BLUEPRINT.guarantee.headline}
          description="Measured openly against your three-month pre-programme baseline, with clear terms agreed upfront."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-black/15 pt-8">
          <div>
            <h3 className="text-lg font-bold text-black mb-4 inline-flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gold-dark" aria-hidden="true" />
              <span>Guarantee terms</span>
            </h3>
            <ul className="space-y-3 list-disc list-outside pl-5 text-sm sm:text-base text-neutral-800 leading-relaxed">
              {BLUEPRINT.guarantee.terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-black inline-flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-gold-dark" aria-hidden="true" />
              <span>How revenue is measured</span>
            </h3>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
              <strong>Baseline:</strong>{" "}
              {BLUEPRINT.guarantee.measurement.baseline}
            </p>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
              <strong>Additional revenue:</strong>{" "}
              {BLUEPRINT.guarantee.measurement.additionalRevenue} Refunds and
              cancelled orders are excluded.
            </p>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed border-l-4 border-gold pl-4">
              <strong>Example:</strong>{" "}
              {BLUEPRINT.guarantee.measurement.example}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
