import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { BLUEPRINT } from "@/data/blueprint";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export function HomeHero() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 py-20 sm:py-28 lg:min-h-[78vh] flex items-center">
        <div className="w-full flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-16">
          {/* Retained original circular gold-bordered portrait */}
          <div className="shrink-0">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-gold shadow-xl">
              <Image
                src="/profile.jpg"
                alt="Folugboji — Nigerian business growth and web developer"
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Direct, bold hero copy */}
          <div className="max-w-2xl text-center lg:text-left">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-gold mb-4">
              {BLUEPRINT.name} · {SITE.tagline}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Make more money in{" "}
              <span className="text-gold">6 months or less.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-neutral-300 leading-relaxed">
              {SITE.copy.homeHeroSubheading}
            </p>

            <p className="mt-3 text-base text-neutral-400">
              {BLUEPRINT.promise}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <ButtonLink
                href={SITE.contact.bookAssessmentWhatsappHref}
                variant="primary"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{SITE.copy.primaryCta}</span>
              </ButtonLink>
              <ButtonLink href="/blueprint" variant="outline-gold" size="lg">
                <span>{SITE.copy.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Nigerian Aso-Oke woven trim separating Hero from Outcomes */}
      <AsoOkeStripe />
    </section>
  );
}
