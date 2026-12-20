"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, FileText, Lock, MessageCircle } from "lucide-react";
import {
  RESOURCES,
  RESOURCE_CATEGORIES,
  type ResourceCategory,
} from "@/data/resources";
import { SITE } from "@/data/site";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export function ResourcesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    ResourceCategory | "All"
  >("All");

  const filtered =
    selectedCategory === "All"
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === selectedCategory);

  return (
    <section className="bg-white text-black py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter resources by category"
          className="flex flex-wrap gap-2 pb-6 border-b-2 border-black"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-black text-gold"
                : "bg-beige text-black hover:bg-gold/30"
            }`}
          >
            All Resources ({RESOURCES.length})
          </button>

          {RESOURCE_CATEGORIES.map((category) => {
            const count = RESOURCES.filter(
              (item) => item.category === category
            ).length;
            if (count === 0) return null;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "bg-black text-gold"
                    : "bg-beige text-black hover:bg-gold/30"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Resource Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((resource) => {
            const isAvailable =
              resource.status === "available" && resource.price > 0;
            const notifyHref = `${SITE.contact.whatsappHref}?text=${encodeURIComponent(
              `Hello ${SITE.brandName}, please notify me when "${resource.title}" is available on folugboji.com.`
            )}`;

            return (
              <article
                key={resource.id}
                className="flex flex-col justify-between rounded-md bg-beige text-black border border-black/15 overflow-hidden"
              >
                <AsoOkeStripe />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dark">
                        {resource.category === "Guides" ? (
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {resource.category} · {resource.format}
                        </span>
                      </span>

                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                          isAvailable
                            ? "bg-gold text-black"
                            : "bg-black text-beige"
                        }`}
                      >
                        {isAvailable ? "Available Now" : "Coming Soon"}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-black leading-snug">
                      {resource.title}
                    </h2>

                    <p className="mt-2.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {resource.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-neutral-800">
                      {resource.whatsInside.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-gold-dark shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-black/15 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                        Price
                      </p>
                      <p className="text-xl font-extrabold text-black tabular-nums">
                        {resource.priceFormatted}
                      </p>
                    </div>

                    {isAvailable ? (
                      <Link
                        href={`/pay?resource=${resource.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-black text-xs sm:text-sm font-bold hover:bg-gold-dark transition-colors"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Buy Now</span>
                      </Link>
                    ) : (
                      <a
                        href={notifyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-black text-gold text-xs sm:text-sm font-bold hover:bg-neutral-800 transition-colors"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Get Early Access</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clear Separation: Contract-Based Services vs Online Resource Purchases */}
        <div className="mt-14 pt-8 border-t-2 border-black grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
              Looking for done-for-you implementation?
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-black">
              Blueprint &amp; development services are contract-based
            </h3>
            <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed">
              Online checkout via Flutterwave v4 is strictly for instant digital
              resources, templates, and guides on this page. Programme and
              individual service engagements start with a free assessment or
              conversation and are invoiced only after signing a written client
              agreement.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-3">
            <Link
              href="/blueprint"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors"
            >
              <span>See The Blueprint</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
