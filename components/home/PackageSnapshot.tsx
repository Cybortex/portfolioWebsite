import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";

export function PackageSnapshot() {
  return (
    <section className="bg-black text-white py-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Explanation */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              The Package
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Straightforward pricing in naira
            </h2>
            <p className="mt-4 text-base text-neutral-300 leading-relaxed">
              Combined standalone value across the five pillars is{" "}
              <strong className="text-white tabular-nums">
                {BLUEPRINT.package.combinedStandaloneValueFormatted}
              </strong>
              . Inside the six-month programme, your fee to {SITE.brandName} is{" "}
              <strong className="text-gold tabular-nums">
                {BLUEPRINT.package.programmeFeeFormatted}
              </strong>
              .
            </p>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed border-l-2 border-gold pl-4">
              {BLUEPRINT.package.adBudgetNote}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink
                href={SITE.contact.bookAssessmentWhatsappHref}
                variant="primary"
                size="md"
              >
                {SITE.copy.primaryCta}
              </ButtonLink>
              <ButtonLink href="/blueprint" variant="outline-gold" size="md">
                {SITE.copy.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Right Clean Ledger */}
          <div className="lg:col-span-7">
            <div className="border-t-2 border-gold divide-y divide-white/15">
              <div className="py-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-base sm:text-lg font-bold text-white">
                    Programme fee (paid to {SITE.brandName})
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                    Includes all 5 pillars and your free business website
                  </p>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.programmeFeeFormatted}
                </p>
              </div>

              <div className="py-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-base sm:text-lg font-bold text-white">
                    Advertising budget (paid directly to ad platforms)
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                    Never paid to {SITE.brandName}
                  </p>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.adBudgetFormatted}
                </p>
              </div>

              <div className="py-5 flex items-baseline justify-between gap-4">
                <p className="text-lg sm:text-xl font-bold text-gold">
                  Total package
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold text-gold tabular-nums whitespace-nowrap">
                  {BLUEPRINT.package.totalPackageFormatted}
                </p>
              </div>
            </div>

            {/* Warm Beige Payment Split Bar */}
            <div className="mt-6 bg-beige text-black p-6 rounded-md border-t-4 border-gold">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-dark mb-4">
                Programme Fee Payment Split
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-black/15">
                {BLUEPRINT.paymentSchedule.map((item) => (
                  <div
                    key={item.instalment}
                    className="pt-4 sm:pt-0 sm:pl-6 first:pt-0 first:sm:pl-0"
                  >
                    <p className="text-xs font-bold uppercase text-neutral-600">
                      {item.instalment} ({item.share}) — {item.timing}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-black tabular-nums">
                      {item.amountFormatted}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ValueDisclaimer tone="dark" className="mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
