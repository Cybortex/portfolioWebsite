import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export function HomeHero() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 py-20 sm:py-28 lg:min-h-[78vh] flex items-center">
        <div className="w-full flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-16">
          <div className="shrink-0">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-gold ring-1 ring-gold/30 ring-offset-8 ring-offset-black shadow-2xl">
              <Image
                src="/profile.jpg"
                alt={`${SITE.brandName}, ${SITE.fullName}`}
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 320px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="max-w-2xl text-center lg:text-left">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-gold mb-4">
              {SITE.role}
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              {SITE.brandName}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-neutral-400">
              {SITE.fullName}
            </p>

            <div
              className="mt-6 mb-6 h-1 w-14 bg-gold mx-auto lg:mx-0"
              aria-hidden="true"
            />

            <p className="text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-white">
              {SITE.copy.homeHeroHeadline}
            </p>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {SITE.copy.homeHeroSubheading}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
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

      <AsoOkeStripe />
    </section>
  );
}
