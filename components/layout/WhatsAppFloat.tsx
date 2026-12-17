import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

export function WhatsAppFloat() {
  const href = `${SITE.contact.whatsappHref}?text=${encodeURIComponent(
    `Hello ${SITE.brandName}, I'd like to talk about growing my business.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Send a direct WhatsApp message to ${SITE.brandName} at ${SITE.contact.whatsappLabel}`}
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-md bg-black text-white border-2 border-gold px-4 py-2.5 text-xs sm:text-sm font-bold shadow-xl hover:bg-gold hover:text-black transition-colors"
    >
      <MessageCircle className="h-4 w-4 text-gold shrink-0 group-hover:text-black" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
