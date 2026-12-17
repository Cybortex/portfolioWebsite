"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { BLUEPRINT_FAQS } from "@/data/blueprint";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function BlueprintFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-beige text-black py-20 border-t border-black/10"
    >
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-dark mb-2">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>Frequently Asked Questions</span>
        </div>

        <SectionHeader
          tone="light"
          title="Common questions before you start"
          description="Straight answers on pricing, the free assessment, ad spend, individual services, and how the 30-day extension guarantee works."
        />

        <div className="mt-10 divide-y divide-black/15 border-t-2 border-b-2 border-black">
          {BLUEPRINT_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-bold text-black group-hover:text-gold-dark transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-gold-dark shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm sm:text-base text-neutral-800 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
