import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function FreeInclusionsBand() {
  return (
    <section className="bg-black text-white py-20 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Free Inclusions
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Start free before paying anything
            </h2>
            <p className="mt-4 text-base text-neutral-300 leading-relaxed">
              Every interested Nigerian business begins with a free assessment
              and growth report — whether or not you decide to proceed with the
              full programme.
            </p>
            <div className="mt-8">
              <ButtonLink
                href={SITE.contact.bookAssessmentWhatsappHref}
                variant="primary"
                size="md"
              >
                {SITE.copy.primaryCta}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {BLUEPRINT.freeInclusions.map((item, idx) => (
              <div
                key={item.title}
                className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
              >
                <span className="font-mono text-sm font-bold text-gold shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
