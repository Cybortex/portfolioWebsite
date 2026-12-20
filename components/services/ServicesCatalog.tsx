"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Plus,
  Search,
  X,
} from "lucide-react";
import {
  BLUEPRINT,
  PILLARS,
  formatNaira,
  type IndividualService,
} from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ValueDisclaimer } from "@/components/ui/ValueDisclaimer";
import { ServiceFinder } from "./ServiceFinder";

type SortMode = "pillar" | "price-asc" | "price-desc";

interface ServicesCatalogProps {
  services: IndividualService[];
}

export function ServicesCatalog({ services }: ServicesCatalogProps) {
  const [selectedPillar, setSelectedPillar] = useState<number | "all">("all");
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("pillar");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  function toggleSelect(slug: string) {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = services.filter((service) => {
      if (selectedPillar !== "all" && service.pillarNumber !== selectedPillar) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = `${service.name} ${service.includes} ${service.pillarName} ${service.whoItIsFor} ${service.deliverables.join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    if (sortMode === "price-asc") {
      return [...matches].sort((a, b) => a.standaloneValue - b.standaloneValue);
    }
    if (sortMode === "price-desc") {
      return [...matches].sort((a, b) => b.standaloneValue - a.standaloneValue);
    }
    return matches;
  }, [services, selectedPillar, query, sortMode]);

  const selectedServices = useMemo(
    () => services.filter((s) => selectedSlugs.includes(s.slug)),
    [services, selectedSlugs]
  );

  const selectedTotal = useMemo(
    () =>
      selectedServices.reduce(
        (sum, s) => sum + (s.isFreeInAssessment ? 0 : s.standaloneValue),
        0
      ),
    [selectedServices]
  );

  const selectedStandaloneValue = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.standaloneValue, 0),
    [selectedServices]
  );

  const showBlueprintNudge =
    selectedTotal >= 700_000 || selectedServices.length >= 4;

  const whatsappBasketUrl = useMemo(() => {
    const lines = [
      `Hello ${SITE.brandName},`,
      "I built a custom scope on your website and would like to discuss these services:",
      ...selectedServices.map(
        (s) =>
          `- ${s.name} (${
            s.isFreeInAssessment ? "Free in Assessment" : s.standaloneValueFormatted
          })`
      ),
      `Estimated standalone total: ${formatNaira(selectedStandaloneValue)}`,
    ];
    return `https://wa.me/${SITE.contact.whatsappE164}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [selectedServices, selectedStandaloneValue]);

  return (
    <>
      <ServiceFinder
        services={services}
        selectedSlugs={selectedSlugs}
        onToggleSelect={toggleSelect}
      />

      <section className="bg-white text-black py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5">
          {/* Search + Sort Bar */}
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between mb-6">
            <div className="relative flex-1 max-w-lg">
              <Search
                className="h-4 w-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services (e.g. website, WhatsApp, CRM, video, ads, automation)..."
                aria-label="Search individual services"
                className="w-full rounded-md bg-white border border-black/25 pl-10 pr-9 py-2.5 text-sm text-black placeholder:text-neutral-500 focus:border-gold-dark focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-500 hover:text-black cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="services-sort"
                className="text-xs font-bold uppercase tracking-wider text-neutral-600 whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="services-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-md bg-white border border-black/25 px-3 py-2 text-sm text-black font-semibold focus:border-gold-dark focus:outline-none"
              >
                <option value="pillar">Pillar order</option>
                <option value="price-asc">Value: Low to High</option>
                <option value="price-desc">Value: High to Low</option>
              </select>
            </div>
          </div>

          {/* Pillar Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter individual services by pillar"
            className="flex flex-wrap gap-2 pb-6 border-b-2 border-black"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedPillar === "all"}
              onClick={() => setSelectedPillar("all")}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                selectedPillar === "all"
                  ? "bg-black text-gold"
                  : "bg-beige text-black hover:bg-gold/30"
              }`}
            >
              All Services ({services.length})
            </button>

            {PILLARS.map((pillar) => (
              <button
                key={pillar.number}
                type="button"
                role="tab"
                aria-selected={selectedPillar === pillar.number}
                onClick={() => setSelectedPillar(pillar.number)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  selectedPillar === pillar.number
                    ? "bg-black text-gold"
                    : "bg-beige text-black hover:bg-gold/30"
                }`}
              >
                Pillar {pillar.number}: {pillar.shortName}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs text-neutral-600">
            Showing <strong>{filtered.length}</strong> of {services.length}{" "}
            services. Tick <strong>+ Add to scope</strong> on multiple services
            to build a custom list and compare against The Blueprint.
          </p>

          {/* Editorial Ruled Directory with Inline Deliverables & Scope Selection */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-lg font-bold text-black">
                No matching services found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedPillar("all");
                }}
                className="px-5 py-2.5 rounded-md bg-black text-gold text-xs font-bold uppercase tracking-wide cursor-pointer"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-black/15 mt-2">
              {filtered.map((service) => {
                const isSelected = selectedSlugs.includes(service.slug);
                const isExpanded = expandedSlug === service.slug;

                return (
                  <article
                    key={service.slug}
                    className={`py-6 px-3 -mx-3 transition-colors ${
                      isSelected ? "bg-beige/70" : "hover:bg-cream/60"
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <Link
                            href={`/pillars/${service.pillarSlug}`}
                            className="text-xs font-bold uppercase tracking-wider text-gold-dark hover:underline"
                          >
                            Pillar {service.pillarNumber} ·{" "}
                            {service.pillarShortName}
                          </Link>
                          {service.isFreeInAssessment && (
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-gold text-black">
                              Free in Assessment
                            </span>
                          )}
                          {service.isFreeInBlueprint && (
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black text-gold">
                              Free in Full Blueprint
                            </span>
                          )}
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold text-black">
                          <Link
                            href={`/services/${service.slug}`}
                            className="hover:text-gold-dark transition-colors"
                          >
                            {service.name}
                          </Link>
                        </h2>

                        <p className="mt-1.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
                          {service.includes}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? null : service.slug)
                          }
                          aria-expanded={isExpanded}
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-black cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? "Hide deliverables"
                              : "Preview deliverables"}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-end xl:items-center justify-between lg:justify-end gap-4 pt-1">
                        <div className="sm:text-left lg:text-right">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                            Standalone value
                          </p>
                          <p className="text-xl font-extrabold text-black tabular-nums">
                            {service.standaloneValueFormatted}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleSelect(service.slug)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-black text-gold"
                                : "border border-black text-black hover:bg-black hover:text-white"
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Add to scope</span>
                              </>
                            )}
                          </button>

                          <Link
                            href={`/contact?service=${service.slug}`}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-gold text-black text-xs font-bold uppercase tracking-wide hover:bg-gold-dark transition-colors"
                          >
                            <span>Request</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Inline Preview */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-black/10 grid grid-cols-1 md:grid-cols-12 gap-6 text-sm">
                        <div className="md:col-span-5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                            Who this is for
                          </p>
                          <p className="mt-1 text-neutral-700 leading-relaxed">
                            {service.whoItIsFor}
                          </p>
                        </div>
                        <div className="md:col-span-7">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                            What gets delivered
                          </p>
                          <ul className="mt-1.5 space-y-1.5 list-disc list-outside pl-5 text-neutral-800">
                            {service.deliverables.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <Link
                            href={`/services/${service.slug}`}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
                          >
                            <span>Open full service page</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-black/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <ValueDisclaimer tone="light" />
            <p className="text-sm text-neutral-700">
              Need multiple services?{" "}
              <Link
                href="/blueprint"
                className="font-bold text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
              >
                Get all 23 inside The Blueprint for{" "}
                {BLUEPRINT.package.programmeFeeFormatted}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Interactive Scope Basket Bar (padded cleanly so floating WhatsApp button never overlaps) */}
      {selectedServices.length > 0 && (
        <div
          aria-live="polite"
          className="sticky bottom-0 z-40 bg-black text-white border-t-2 border-gold shadow-2xl"
        >
          <div className="max-w-6xl mx-auto px-5 pt-4 pb-16 sm:pb-4 lg:pr-36 space-y-3">
            {showBlueprintNudge && (
              <div className="bg-beige text-black px-4 py-2.5 rounded text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  <strong>Smart comparison:</strong> Your selected services
                  total{" "}
                  <strong className="tabular-nums">
                    {formatNaira(selectedStandaloneValue)}
                  </strong>{" "}
                  — for{" "}
                  <strong>{BLUEPRINT.package.programmeFeeFormatted}</strong>{" "}
                  (programme fee), The Blueprint includes all 23 services + a
                  free website + 30-day revenue guarantee.
                </span>
                <Link
                  href="/blueprint"
                  className="inline-flex items-center gap-1 font-bold underline decoration-gold decoration-2 underline-offset-4 whitespace-nowrap hover:text-gold-dark"
                >
                  <span>Compare Blueprint</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  Your Custom Scope · {selectedServices.length}{" "}
                  {selectedServices.length === 1 ? "service" : "services"}{" "}
                  selected
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-white tabular-nums">
                  Estimated standalone total:{" "}
                  <span className="text-gold">
                    {formatNaira(selectedStandaloneValue)}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappBasketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-gold text-black text-xs sm:text-sm font-bold hover:bg-gold-dark transition-colors"
                >
                  <span>Send list on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {selectedTotal > 0 && (
                  <Link
                    href={`/pay?services=${encodeURIComponent(
                      selectedServices
                        .filter((s) => !s.isFreeInAssessment)
                        .map((s) => s.slug)
                        .join(",")
                    )}`}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-gold text-gold text-xs sm:text-sm font-bold hover:bg-gold hover:text-black transition-colors"
                  >
                    Pay online
                  </Link>
                )}
                <Link
                  href={`/contact?services=${encodeURIComponent(
                    selectedSlugs.join(",")
                  )}`}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-white/30 text-white text-xs sm:text-sm font-semibold hover:border-gold hover:text-gold transition-colors"
                >
                  Contact Form
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="px-3 py-2.5 text-xs font-semibold text-neutral-400 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
