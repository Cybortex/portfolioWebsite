import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Pillar } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface PillarHeroProps {
  pillar: Pillar;
}

export function PillarHero({ pillar }: PillarHeroProps) {
  // Exact Section 11 intro sentence template
  const introSentence = `${pillar.name} helps your business ${pillar.introOutcome}. Here is what it includes and what each part is worth on its own.`;

  return (
    <section className="bg-black text-white py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-5">
        <Link
          href="/blueprint"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to The Blueprint</span>
        </Link>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
          Pillar {pillar.number} of 5
          {pillar.isFree ? " · Free, Always" : ""}
        </p>

        <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
          Pillar {pillar.number}: {pillar.name}
        </h1>

        <p className="mt-5 text-lg sm:text-xl text-neutral-300 leading-relaxed max-w-3xl">
          {introSentence}
        </p>

        {pillar.clientPriceNote && (
          <p className="mt-6 border-l-4 border-gold pl-4 text-sm sm:text-base text-beige">
            {pillar.clientPriceNote}
          </p>
        )}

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
    </section>
  );
}
