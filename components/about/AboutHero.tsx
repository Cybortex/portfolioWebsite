import Image from "next/image";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function AboutHero() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5">
        <h1 className="text-4xl font-bold text-center mb-14 text-black">
          About {SITE.brandName}
        </h1>

        {/* Retained original About.tsx editorial left-image / right-text layout */}
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
          <div className="shrink-0 relative w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden shadow-lg border-b-4 border-gold">
            <Image
              src="/profile.jpg"
              alt={`${SITE.brandName}, ${SITE.fullName}`}
              fill
              priority
              sizes="(max-width: 768px) 256px, 320px"
              className="object-cover"
            />
          </div>

          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark mb-2">
              {SITE.fullName} · {SITE.role}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-black leading-snug mb-4">
              {SITE.copy.aboutOpeningLine}
            </h2>
            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              {SITE.audiencePromise}
            </p>

            <div className="flex flex-wrap gap-4">
              <ButtonLink
                href={SITE.contact.bookAssessmentWhatsappHref}
                variant="primary"
                size="md"
              >
                {SITE.copy.primaryCta}
              </ButtonLink>
              <ButtonLink href="/blueprint" variant="outline-dark" size="md">
                {SITE.copy.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
