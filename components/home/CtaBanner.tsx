import { ArrowRight, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface CtaBannerProps {
  title?: string;
  description?: string;
  showSecondary?: boolean;
}

export function CtaBanner({
  title = "Start with your free business assessment",
  description = "We review how your business runs, check your online strength, and hand you a growth report with ranked priorities — free, whether or not you proceed.",
  showSecondary = true,
}: CtaBannerProps) {
  return (
    <section className="bg-black text-white py-20 border-t border-gold/40">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
          {SITE.tagline}
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          {title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink
            href={SITE.contact.bookAssessmentWhatsappHref}
            variant="primary"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{SITE.copy.primaryCta}</span>
          </ButtonLink>
          {showSecondary && (
            <ButtonLink href="/blueprint" variant="outline-gold" size="lg">
              <span>{SITE.copy.secondaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
