import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ResourcesCatalog } from "@/components/resources/ResourcesCatalog";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Resources & Digital Tools",
  description: `Practical guides, templates, and toolkits for Nigerian businesses by ${SITE.brandName}. Instant online checkout via Flutterwave v4.`,
  keywords: [
    "Nigerian business templates",
    "business growth Nigeria",
    "small business tools Nigeria",
    "Folugboji",
  ],
};

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-3">
            Digital Resources &amp; Templates · {SITE.tagline}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight max-w-3xl">
            Tools you can put to work today
          </h1>
          <p className="mt-5 text-lg text-neutral-300 leading-relaxed max-w-3xl">
            Practical guides, editable templates, and tracking toolkits built
            for Nigerian business owners — sold directly online with NGN
            checkout via Flutterwave v4. Done-for-you Blueprint and development
            services remain contract-based.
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

      <ResourcesCatalog />

      <CtaBanner
        title="Rather have Folugboji build the system for you?"
        description="Start with a free business assessment. Programme and individual development engagements begin with a clear written agreement before any invoice is issued."
      />
    </>
  );
}
