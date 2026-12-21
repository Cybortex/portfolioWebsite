import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="bg-beige text-black py-3.5 px-4 border-b border-gold/40">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold">
        <span className="bg-gold text-black px-2 py-0.5 rounded text-[9px] sm:text-[10px] uppercase tracking-wider">
          Free
        </span>
        <span>
          <strong className="uppercase tracking-wide">{SITE.tagline}</strong>{" "}
          <span className="font-medium">
            Book your free business assessment on WhatsApp.
          </span>
        </span>
        <a
          href={SITE.contact.bookAssessmentWhatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={SITE.copy.primaryCta}
          className="inline-flex items-center text-gold-dark hover:translate-x-0.5 transition-transform"
        >
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
