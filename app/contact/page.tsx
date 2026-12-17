import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { AssessmentForm } from "@/components/contact/AssessmentForm";

export const metadata: Metadata = {
  title: "Contact & Free Business Assessment",
  description: `Book your free business assessment on WhatsApp or request an individual development service from ${SITE.brandName}.`,
  keywords: [
    "free business assessment Nigeria",
    "grow my business in Nigeria",
    "Folugboji web developer",
    "Folugboji",
  ],
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-black text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Contact {SITE.brandName}
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
            {SITE.copy.contactHeadline}
          </h1>
          <p className="mt-4 text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Message me directly on WhatsApp ({SITE.contact.whatsappLabel}) to
            book your free business assessment call with zero friction, or use
            the form below to schedule a slot or request an individual service.
          </p>
          <div className="mt-7">
            <ButtonLink
              href={SITE.contact.bookAssessmentWhatsappHref}
              variant="primary"
              size="lg"
            >
              Book your free assessment on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-white text-black py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="text-sm text-neutral-600 py-8">
                    Loading enquiry form...
                  </div>
                }
              >
                <AssessmentForm />
              </Suspense>
            </div>
            <div className="lg:col-span-5">
              <ContactChannels />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
