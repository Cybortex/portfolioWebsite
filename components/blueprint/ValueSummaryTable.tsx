import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLUEPRINT, PILLARS } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";

export function ValueSummaryTable() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5">
        <SectionHeader
          tone="light"
          eyebrow="Standalone Value Summary"
          title="All five pillars in one plan"
          description="Click any pillar to inspect its individual deliverables and standalone market values."
        />

        <div className="mt-10 overflow-x-auto border-t-2 border-black">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/15">
                <th className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Pillar
                </th>
                <th className="py-4 pl-6 text-xs font-bold uppercase tracking-wider text-neutral-500 text-right">
                  Standalone value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {PILLARS.map((pillar) => (
                <tr
                  key={pillar.slug}
                  className="hover:bg-cream transition-colors"
                >
                  <td className="py-4 pr-6">
                    <Link
                      href={`/pillars/${pillar.slug}`}
                      className="group inline-flex items-center gap-2 font-bold text-black hover:text-gold-dark transition-colors"
                    >
                      <span>
                        {pillar.number}. {pillar.name}
                        {pillar.isFree ? " (free)" : ""}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <p className="mt-0.5 text-sm text-neutral-600">
                      {pillar.purpose}
                    </p>
                  </td>
                  <td className="py-4 pl-6 text-right font-semibold text-black tabular-nums whitespace-nowrap">
                    {pillar.totalValueFormatted}
                  </td>
                </tr>
              ))}

              <tr className="border-t-2 border-black bg-cream">
                <td className="py-4 pr-6 font-bold text-black">
                  Combined standalone value
                </td>
                <td className="py-4 pl-6 text-right text-lg font-extrabold text-black tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.combinedStandaloneValueFormatted}
                </td>
              </tr>

              <tr className="bg-black text-white">
                <td className="py-5 px-4">
                  <p className="font-bold text-gold text-base">
                    Programme fee (paid to {SITE.brandName})
                  </p>
                  <p className="text-xs text-neutral-300 mt-0.5">
                    Includes free business assessment and free business website
                  </p>
                </td>
                <td className="py-5 px-4 text-right text-2xl font-extrabold text-gold tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.programmeFeeFormatted}
                </td>
              </tr>

              <tr className="bg-beige">
                <td className="py-4 px-4">
                  <p className="font-bold text-black">
                    Advertising budget (client pays platforms directly)
                  </p>
                  <p className="text-xs text-neutral-700 mt-0.5">
                    {BLUEPRINT.package.adBudgetNote}
                  </p>
                </td>
                <td className="py-4 px-4 text-right font-bold text-black tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.adBudgetFormatted}
                </td>
              </tr>

              <tr className="border-b-2 border-black">
                <td className="py-4 pr-6 font-bold text-black">
                  Total package
                </td>
                <td className="py-4 pl-6 text-right text-lg font-extrabold text-black tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.totalPackageFormatted}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <ValueDisclaimer tone="light" className="mt-4" />
      </div>
    </section>
  );
}
