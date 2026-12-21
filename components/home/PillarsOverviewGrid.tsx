import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PILLARS } from "@/data/blueprint";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";
import { AdirePattern, AsoOkeStripe } from "@/components/ui/AdirePattern";

/** Deep, grounded Nigerian textile-inspired tones per pillar */
const PILLAR_BACKGROUNDS: Record<number, string> = {
  1: "bg-[#111111]", // Deep charcoal black
  2: "bg-[#12262E]", // Adire indigo-slate
  3: "bg-[#261611]", // Deep terracotta-ebony
  4: "bg-[#0F261F]", // Palm-forest green
  5: "bg-[#1A1713]", // Warm bronze-black
};

export function PillarsOverviewGrid() {
  return (
    <section id="pillars" className="bg-white text-black py-20 border-t border-black/10">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          tone="light"
          align="center"
          eyebrow="The Five Pillars"
          title="What goes into the programme"
          description="Click any pillar to see every component inside it and what each part is worth on its own."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const bgClass = PILLAR_BACKGROUNDS[pillar.number] ?? "bg-black";
            const patternVariant = (pillar.number as 1 | 2 | 3 | 4 | 5);

            return (
              <Link
                key={pillar.slug}
                href={`/pillars/${pillar.slug}`}
                className={`group relative min-h-[19rem] rounded-lg overflow-hidden shadow-lg flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${bgClass}`}
              >
                <AsoOkeStripe className="relative z-20" />
                <AdirePattern
                  variant={patternVariant}
                  idSuffix={pillar.slug}
                />

                {/* Oversized background numeral for visual weight without stock photos */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 bottom-2 font-extrabold text-[7.5rem] leading-none text-white/[0.06] select-none tabular-nums"
                >
                  0{pillar.number}
                </span>

                <div className="relative z-10 flex-1 p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold">
                      Pillar 0{pillar.number}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase px-2.5 py-1 rounded ${
                        pillar.isFree
                          ? "bg-gold text-black"
                          : "bg-black/60 text-beige border border-gold/30 tabular-nums"
                      }`}
                    >
                      {pillar.isFree
                        ? `${pillar.totalValueFormatted} · FREE`
                        : pillar.totalValueFormatted}
                    </span>
                  </div>

                  <div className="pt-8">
                    <h3 className="text-2xl font-bold text-white uppercase leading-snug group-hover:text-gold transition-colors">
                      {pillar.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-neutral-200 leading-relaxed">
                      {pillar.purpose}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs">
                      <span className="text-neutral-400">
                        {pillar.components.length} individual services
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-gold">
                        <span>See breakdown</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* 6th Tile: Full Blueprint Summary on Warm Beige */}
          <Link
            href="/blueprint"
            className="group relative min-h-[19rem] rounded-lg overflow-hidden shadow-lg bg-beige text-black border-2 border-black flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
          >
            <AsoOkeStripe />

            <div className="flex-1 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  Full Offer
                </span>
                <span className="text-xs font-bold bg-black text-gold px-2.5 py-1 rounded tabular-nums">
                  ₦5,380,000 value
                </span>
              </div>

              <div className="pt-8">
                <h3 className="text-2xl font-bold text-black uppercase leading-snug">
                  The Nigerian Business Growth Blueprint
                </h3>
                <p className="mt-2.5 text-sm text-neutral-800 leading-relaxed">
                  All five pillars combined into one six-month plan — pricing,
                  payment split, 30-day guarantee and week-by-week timeline.
                </p>
                <div className="mt-5 pt-4 border-t border-black/15 flex items-center justify-between text-xs">
                  <span className="font-semibold text-neutral-700">
                    ₦800,000 fee + ₦500,000 ads
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-black group-hover:text-gold-dark">
                    <span>Full Blueprint</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-6 text-center">
          <ValueDisclaimer tone="light" />
        </div>
      </div>
    </section>
  );
}
