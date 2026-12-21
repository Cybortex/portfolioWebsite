import Link from "next/link";
import { Calendar, Mail, MessageCircle } from "lucide-react";
import { MAIN_NAV_LINKS, SITE } from "@/data/site";
import { PILLARS } from "@/data/blueprint";

export function Footer() {
  return (
    <footer className="bg-black text-neutral-300 border-t-2 border-gold/40">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link
              href="/"
              className="text-white text-2xl font-extrabold tracking-wide"
            >
              {SITE.brandName}
            </Link>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
              {SITE.audiencePromise}
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-gold">
              {SITE.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {MAIN_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
              Five Pillars
            </h2>
            <ul className="space-y-2 text-sm">
              {PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/pillars/${pillar.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {pillar.number}. {pillar.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
              Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 hover:text-gold transition-colors"
                >
                  {SITE.contact.whatsappLabel}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={SITE.contact.emailHref}
                  className="text-neutral-200 hover:text-gold transition-colors"
                >
                  {SITE.contact.emailLabel}
                </a>
              </li>
              <li className="pt-2 flex flex-col gap-2">
                <a
                  href={SITE.contact.bookAssessmentWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-semibold underline underline-offset-4 hover:text-white transition-colors"
                >
                  {SITE.copy.primaryCta}
                </a>
                <Link
                  href="/contact?mode=call"
                  className="inline-flex items-center gap-1.5 text-neutral-300 font-semibold underline underline-offset-4 hover:text-gold transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Schedule a call</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>{SITE.copy.footerLine}</p>
          <p>{SITE.copy.valueDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
