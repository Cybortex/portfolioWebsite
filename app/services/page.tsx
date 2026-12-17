import type { Metadata } from "next";
import { getAllServices, BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Individual Services",
  description: `Commission any component from ${BLUEPRINT.name} as a standalone development or growth service for individuals and Nigerian businesses — built by ${SITE.brandName}.`,
  keywords: [
    "Folugboji web developer",
    "business website Nigeria",
    "business automation Nigeria",
    "CRM for small business Nigeria",
    "lead capture for small business",
    "business analytics dashboard Nigeria",
  ],
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <section className="bg-black text-white py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-3">
            Standalone Development &amp; Growth Services · {SITE.tagline}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight max-w-3xl">
            Every pillar component, available individually
          </h1>
          <p className="mt-5 text-lg text-neutral-300 leading-relaxed max-w-3xl">
            You do not have to commit to the full six-month Blueprint if you
            only need one piece built. Individuals, solo founders and business
            owners can commission any of the {services.length} components across
            all five pillars on its own.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink
              href={SITE.contact.bookAssessmentWhatsappHref}
              variant="primary"
              size="lg"
            >
              {SITE.copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="/blueprint" variant="outline-gold" size="lg">
              {SITE.copy.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </section>

      <ServicesCatalog services={services} />

      <CtaBanner
        title="Not sure which service to start with?"
        description="Book a free business assessment and we will identify your top bottleneck and tell you whether a single standalone build or the full Blueprint makes more sense."
      />
    </>
  );
}
