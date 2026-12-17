import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PILLARS } from "@/data/blueprint";

interface PillarNavigationProps {
  currentNumber: number;
}

export function PillarNavigation({ currentNumber }: PillarNavigationProps) {
  const prevPillar = PILLARS.find((p) => p.number === currentNumber - 1);
  const nextPillar = PILLARS.find((p) => p.number === currentNumber + 1);

  return (
    <section className="bg-beige text-black py-10 border-t border-black/10">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          {prevPillar ? (
            <Link
              href={`/pillars/${prevPillar.slug}`}
              className="group inline-flex items-center gap-3 hover:text-gold-dark transition-colors"
            >
              <ArrowLeft
                className="h-4 w-4 text-gold-dark shrink-0 group-hover:-translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Previous · Pillar {prevPillar.number}
                </p>
                <p className="text-base font-bold text-black group-hover:text-gold-dark">
                  {prevPillar.name}
                </p>
              </div>
            </Link>
          ) : (
            <Link
              href="/blueprint"
              className="group inline-flex items-center gap-3 hover:text-gold-dark transition-colors"
            >
              <ArrowLeft
                className="h-4 w-4 text-gold-dark shrink-0 group-hover:-translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Full Offer
                </p>
                <p className="text-base font-bold text-black group-hover:text-gold-dark">
                  The Nigerian Business Growth Blueprint
                </p>
              </div>
            </Link>
          )}

          {nextPillar ? (
            <Link
              href={`/pillars/${nextPillar.slug}`}
              className="group inline-flex items-center justify-end gap-3 text-right hover:text-gold-dark transition-colors"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Next · Pillar {nextPillar.number}
                </p>
                <p className="text-base font-bold text-black group-hover:text-gold-dark">
                  {nextPillar.name}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-gold-dark shrink-0 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <Link
              href="/blueprint"
              className="group inline-flex items-center justify-end gap-3 text-right hover:text-gold-dark transition-colors"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  Full Offer
                </p>
                <p className="text-base font-bold text-black group-hover:text-gold-dark">
                  See the full Blueprint
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-gold-dark shrink-0 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
