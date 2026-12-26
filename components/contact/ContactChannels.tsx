import { ArrowRight, Check, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

const ASSESSMENT_POINTS = [
  "Operations review with bottlenecks marked",
  "Digital strength review (website, social pages, search, reviews)",
  "Customer acquisition and retention review",
  "Growth report and ranked recommendations — free, whether or not you proceed",
];

export function ContactChannels() {
  return (
    <div className="space-y-8">
      <div className="bg-beige text-black p-6 sm:p-8 rounded-md border border-black/15 space-y-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
          Fastest Way to Book
        </p>

        {/* Direct WhatsApp Booking CTA */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
            WhatsApp &amp; Call
          </h2>
          <p className="mt-1 text-xl font-extrabold text-black tabular-nums">
            {SITE.contact.whatsappLabel}
          </p>
          <p className="mt-1 text-xs text-neutral-700">
            Message me directly on WhatsApp — once we chat briefly, I&apos;ll
            send a Zoom call link for your free assessment.
          </p>
          <a
            href={SITE.contact.bookAssessmentWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-black text-gold text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book on WhatsApp</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="border-t border-black/15 pt-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-600 inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            <span>Email</span>
          </h2>
          <div>
            <a
              href={SITE.contact.emailHref}
              className="mt-1 inline-block text-base font-bold text-black underline decoration-gold decoration-2 underline-offset-4"
            >
              {SITE.contact.emailLabel}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t-2 border-black pt-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
          Included Free (₦300,000 Value)
        </p>
        <h2 className="mt-2 text-xl font-bold text-black">
          What your free business assessment covers
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
          {ASSESSMENT_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-gold-dark shrink-0 mt-1" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
