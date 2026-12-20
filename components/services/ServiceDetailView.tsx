import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLUEPRINT, type IndividualService } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";

interface ServiceDetailViewProps {
  service: IndividualService;
  relatedServices: IndividualService[];
}

export function ServiceDetailView({
  service,
  relatedServices,
}: ServiceDetailViewProps) {
  return (
    <>
      {/* Black Hero */}
      <section className="bg-black text-white py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-neutral-400 mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Individual Services</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/pillars/${service.pillarSlug}`}
              className="hover:text-gold transition-colors"
            >
              Pillar {service.pillarNumber}: {service.pillarName}
            </Link>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Individual Service · Pillar {service.pillarNumber}
          </p>

          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            {service.name}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-neutral-300 leading-relaxed max-w-3xl">
            {service.includes}.
          </p>

          <div className="mt-6 flex flex-wrap items-baseline gap-4">
            <p className="text-3xl sm:text-4xl font-extrabold text-gold tabular-nums">
              {service.standaloneValueFormatted}
            </p>
            <span className="text-sm text-neutral-400">
              standalone estimated value
            </span>
          </div>

          {service.isFreeInAssessment && (
            <p className="mt-4 border-l-4 border-gold pl-4 text-sm text-beige">
              Part of Pillar 1 (Business Assessment) — provided FREE for every
              interested business, whether or not you proceed.
            </p>
          )}

          {service.isFreeInBlueprint && (
            <p className="mt-4 border-l-4 border-gold pl-4 text-sm text-beige">
              Available standalone for individuals, or included FREE within{" "}
              {BLUEPRINT.name}.
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink
              href={`/contact?service=${service.slug}`}
              variant="primary"
              size="lg"
            >
              <span>Request this service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            {!service.isFreeInAssessment && (
              <ButtonLink
                href={`/pay?service=${service.slug}`}
                variant="outline-gold"
                size="lg"
              >
                <span>Pay online ({service.standaloneValueFormatted})</span>
              </ButtonLink>
            )}
            <ButtonLink href="/blueprint" variant="outline-light" size="lg">
              {SITE.copy.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* White Editorial Detail Body */}
      <section className="bg-white text-black py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
                  For Individuals &amp; Solo Operators
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-black">
                  Who this standalone service is for
                </h2>
                <p className="mt-3 text-base sm:text-lg text-neutral-700 leading-relaxed">
                  {service.whoItIsFor}
                </p>
              </div>

              <div className="border-t border-black/15 pt-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
                  Deliverables
                </p>
                <h2 className="mt-2 text-2xl font-bold text-black">
                  What {SITE.brandName} builds and delivers
                </h2>
                <ul className="mt-4 space-y-3 list-disc list-outside pl-5 text-base text-neutral-800 leading-relaxed">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <ValueDisclaimer tone="light" />
            </div>

            {/* Sidebar Comparison on Warm Beige */}
            <aside className="lg:col-span-5 bg-beige text-black p-6 sm:p-8 rounded-md border border-black/15 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                Standalone vs. Full Programme
              </p>
              <h3 className="text-xl font-bold text-black">
                Order this on its own, or get all 5 pillars together
              </h3>

              <div className="divide-y divide-black/15 border-t border-b border-black/15">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-neutral-700">
                    This service standalone
                  </span>
                  <span className="text-lg font-extrabold text-black tabular-nums">
                    {service.standaloneValueFormatted}
                  </span>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-neutral-700">
                    All 23 services in The Blueprint
                  </span>
                  <span className="text-lg font-extrabold text-black tabular-nums">
                    {BLUEPRINT.package.programmeFeeFormatted}
                  </span>
                </div>
              </div>

              <p className="text-xs text-neutral-700 leading-relaxed">
                {BLUEPRINT.name} bundles all five pillars (
                {BLUEPRINT.package.combinedStandaloneValueFormatted} combined
                standalone value) into a six-month programme with a{" "}
                {BLUEPRINT.package.programmeFeeFormatted} programme fee (+{" "}
                {BLUEPRINT.package.adBudgetFormatted} direct ad budget).
              </p>

              <div className="flex flex-col gap-3 pt-1">
                <ButtonLink
                  href={`/contact?service=${service.slug}`}
                  variant="dark"
                  size="md"
                  className="w-full"
                >
                  Request {service.name}
                </ButtonLink>
                {!service.isFreeInAssessment && (
                  <ButtonLink
                    href={`/pay?service=${service.slug}`}
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Pay {service.standaloneValueFormatted} online
                  </ButtonLink>
                )}
                <ButtonLink
                  href="/blueprint"
                  variant="outline-dark"
                  size="md"
                  className="w-full"
                >
                  Compare with The Blueprint
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services in Same Pillar */}
      {relatedServices.length > 0 && (
        <section className="bg-beige text-black py-14 border-t border-black/10">
          <div className="max-w-5xl mx-auto px-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  More from Pillar {service.pillarNumber}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-black">
                  Other services in {service.pillarName}
                </h2>
              </div>
              <Link
                href={`/pillars/${service.pillarSlug}`}
                className="text-sm font-bold text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
              >
                View full Pillar {service.pillarNumber} breakdown
              </Link>
            </div>

            <div className="divide-y divide-black/15 border-t border-black/15">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
                >
                  <div>
                    <p className="font-bold text-black group-hover:text-gold-dark transition-colors">
                      {rel.name}
                    </p>
                    <p className="text-sm text-neutral-700">{rel.includes}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-bold text-black tabular-nums whitespace-nowrap">
                    <span>{rel.standaloneValueFormatted}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
