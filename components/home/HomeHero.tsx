import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, LineChart, Layers, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export function HomeHero() {
  return (
    <section className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 py-20 sm:py-28 lg:min-h-[78vh] flex items-center">
        <div className="w-full flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-16">
          {/* Circular gold-bordered portrait */}
          <div className="shrink-0">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-gold shadow-xl">
              <Image
                src="/profile.jpg"
                alt="Folugboji — Founder, Cybortex Technologies and web developer"
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 320px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Personal portfolio hero copy */}
          <div className="max-w-2xl text-center lg:text-left">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-gold mb-4">
              {SITE.role} · {SITE.tagline}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              I&apos;m <span className="text-gold">{SITE.brandName}.</span>{" "}
              I build technology that helps Nigerian businesses grow.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-neutral-300 leading-relaxed">
              Developer and founder with over 3 years of experience building
              software — helping businesses get found, get enquiries and make
              more money.
            </p>

            <ul className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-neutral-400">
              <li className="inline-flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Software &amp; Websites</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Growth Systems</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <LineChart className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Business Strategy</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <ButtonLink
                href={SITE.contact.bookAssessmentWhatsappHref}
                variant="primary"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{SITE.copy.primaryCta}</span>
              </ButtonLink>
              <ButtonLink href="/about" variant="outline-gold" size="lg">
                <span>About {SITE.brandName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 justify-center lg:justify-start text-xs font-semibold uppercase tracking-wider text-neutral-400">
              <Link
                href="/blueprint"
                className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/50"
              >
                {SITE.copy.secondaryCta}
              </Link>
              <Link
                href="/services"
                className="hover:text-gold transition-colors underline underline-offset-4 decoration-white/25"
              >
                Individual services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Nigerian Aso-Oke woven trim */}
      <AsoOkeStripe />
    </section>
  );
}
