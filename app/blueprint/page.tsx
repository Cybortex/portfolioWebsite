import type { Metadata } from "next";
import { BLUEPRINT, BLUEPRINT_FAQS } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { OutcomesGrid } from "@/components/home/OutcomesGrid";
import { FreeInclusionsBand } from "@/components/home/FreeInclusionsBand";
import { ValueSummaryTable } from "@/components/blueprint/ValueSummaryTable";
import { PaymentSchedule } from "@/components/blueprint/PaymentSchedule";
import { GuaranteeSection } from "@/components/blueprint/GuaranteeSection";
import { ClientResponsibilities } from "@/components/blueprint/ClientResponsibilities";
import { ProgrammeTimeline } from "@/components/blueprint/ProgrammeTimeline";
import { BlueprintFaq } from "@/components/blueprint/BlueprintFaq";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: BLUEPRINT.name,
  description: SITE.copy.blueprintIntro,
  keywords: [
    "Nigerian business growth",
    "business growth Nigeria",
    "business website Nigeria",
    "grow my business in Nigeria",
    "Folugboji",
  ],
};

export default function BlueprintPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLUEPRINT_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      {/* Clean Black Hero */}
      <section className="bg-black text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-3">
            Full Six-Month Offer · {SITE.tagline}
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            {BLUEPRINT.name}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-semibold text-gold">
            {BLUEPRINT.subheading}
          </p>

          <p className="mt-5 text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {SITE.copy.blueprintIntro}
          </p>

          <p className="mt-3 text-base text-neutral-400 leading-relaxed max-w-3xl">
            {BLUEPRINT.coreBenefit}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink
              href={SITE.contact.bookAssessmentWhatsappHref}
              variant="primary"
              size="lg"
            >
              {SITE.copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="#value-summary" variant="outline-gold" size="lg">
              Jump to pricing &amp; value
            </ButtonLink>
          </div>
        </div>
      </section>

      <OutcomesGrid />

      <div id="value-summary">
        <ValueSummaryTable />
      </div>

      <PaymentSchedule />
      <FreeInclusionsBand />
      <GuaranteeSection />
      <ClientResponsibilities />
      <ProgrammeTimeline />
      <BlueprintFaq />

      <CtaBanner
        title="Start with Pillar 1 — free for your business"
        description="Book your free business assessment to find bottlenecks, measure your baseline, and receive your growth report and recommendations."
        showSecondary={false}
      />
    </>
  );
}
