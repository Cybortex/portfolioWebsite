import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllServices } from "@/data/blueprint";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";

const FEATURED_SLUGS = [
  "professional-business-website",
  "lead-capture-system",
  "customer-database",
  "workflow-automation",
  "analytics-dashboard",
  "system-integrations",
];

export function IndividualServicesPreview() {
  const allServices = getAllServices();
  const featured = FEATURED_SLUGS.map((slug) =>
    allServices.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="bg-beige text-black py-20 border-t border-black/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b-2 border-black">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
              Individual Development Services
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-black">
              Only need one piece built?
            </h2>
            <p className="mt-3 text-base text-neutral-700 leading-relaxed">
              Every single component across the five pillars is also available
              as an individual standalone service for individuals, solo founders
              and small businesses.
            </p>
          </div>
          <ButtonLink href="/services" variant="dark" size="md">
            <span>Browse all {allServices.length} individual services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:gap-x-8 md:gap-y-0">
          {featured.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group py-6 border-b border-black/15 flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                  Pillar {service.pillarNumber} · {service.pillarShortName}
                </p>
                <h3 className="mt-1 text-lg font-bold text-black group-hover:text-gold-dark transition-colors">
                  {service.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-700 leading-relaxed">
                  {service.includes}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="font-bold text-black tabular-nums">
                  {service.standaloneValueFormatted}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-black group-hover:text-gold-dark">
                  <span>View service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <ValueDisclaimer tone="light" className="mt-6" />
      </div>
    </section>
  );
}
