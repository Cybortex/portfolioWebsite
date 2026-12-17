import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Pillar } from "@/data/blueprint";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";

interface PillarBreakdownTableProps {
  pillar: Pillar;
}

export function PillarBreakdownTable({ pillar }: PillarBreakdownTableProps) {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
              Components &amp; Standalone Values
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-black">
              What is included in Pillar {pillar.number}
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Every component below is included in the full Blueprint and can
              also be ordered as an individual service.
            </p>
          </div>
          <p className="text-sm text-neutral-700 shrink-0">
            Pillar total:{" "}
            <strong className="text-black tabular-nums">
              {pillar.totalValueFormatted}
            </strong>
          </p>
        </div>

        <div className="overflow-x-auto border-t-2 border-black">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/15">
                <th className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Component / Individual Service
                </th>
                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  What it includes
                </th>
                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-neutral-500 text-right">
                  Standalone value
                </th>
                <th className="py-4 pl-4 text-xs font-bold uppercase tracking-wider text-neutral-500 text-right">
                  Individual order
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {pillar.components.map((component) => (
                <tr
                  key={component.slug}
                  className="hover:bg-cream transition-colors"
                >
                  <td className="py-5 pr-6 font-bold text-black align-top whitespace-nowrap">
                    <Link
                      href={`/services/${component.slug}`}
                      className="hover:text-gold-dark underline decoration-black/25 hover:decoration-gold underline-offset-4 transition-colors"
                    >
                      {component.name}
                    </Link>
                  </td>
                  <td className="py-5 px-4 text-sm sm:text-base text-neutral-700 leading-relaxed align-top">
                    {component.includes}
                  </td>
                  <td className="py-5 px-4 text-right font-semibold text-black tabular-nums align-top whitespace-nowrap">
                    {component.standaloneValueFormatted}
                  </td>
                  <td className="py-5 pl-4 text-right align-top whitespace-nowrap">
                    <Link
                      href={`/contact?service=${component.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-black hover:text-gold-dark transition-colors"
                    >
                      <span>Request</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}

              <tr className="bg-beige border-t-2 border-b-2 border-black">
                <td
                  colSpan={2}
                  className="py-5 px-4 font-bold text-black text-base"
                >
                  Pillar {pillar.number} total
                  {pillar.isFree && (
                    <span className="ml-3 text-xs font-bold uppercase bg-gold text-black px-2 py-0.5 rounded">
                      Price to client: FREE
                    </span>
                  )}
                </td>
                <td className="py-5 px-4 text-right text-xl font-extrabold text-black tabular-nums whitespace-nowrap">
                  {pillar.totalValueFormatted}
                </td>
                <td className="py-5 px-4 text-right whitespace-nowrap">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold-dark hover:underline"
                  >
                    <span>All services</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <ValueDisclaimer tone="light" />
          <p className="text-xs text-neutral-600">
            All five pillars are included in the ₦800,000 programme fee (+
            ₦500,000 direct ad budget).
          </p>
        </div>
      </div>
    </section>
  );
}
