"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import {
  BLUEPRINT,
  type IndividualService,
} from "@/data/blueprint";
import { SITE } from "@/data/site";

type GoalKey =
  | "visibility"
  | "leads"
  | "retention"
  | "automation"
  | "assessment"
  | "full-growth";

type BudgetKey = "any" | "free" | "under-200k" | "200k-500k" | "blueprint";

const GOALS: { key: GoalKey; title: string; subtitle: string; slugs: string[] }[] = [
  {
    key: "visibility",
    title: "Look credible & get found online",
    subtitle: "Website, branding, social setup, videos & reviews",
    slugs: [
      "professional-business-website",
      "brand-identity-kit",
      "social-media-page-setup",
      "reviews-and-reputation-system",
      "50-short-form-videos",
    ],
  },
  {
    key: "leads",
    title: "Get more enquiries & close sales",
    subtitle: "Ads management, lead capture, landing pages & follow-up",
    slugs: [
      "lead-capture-system",
      "landing-pages-and-offers",
      "sales-follow-up-system",
      "paid-advertising-management",
    ],
  },
  {
    key: "retention",
    title: "Keep past customers buying again",
    subtitle: "Customer database, automated messages & referrals",
    slugs: [
      "customer-database",
      "automated-customer-messages",
      "repeat-purchase-offers",
      "referral-and-loyalty-programme",
    ],
  },
  {
    key: "automation",
    title: "Automate daily work & track numbers",
    subtitle: "Workflows, software setup, integrations & dashboard",
    slugs: [
      "workflow-automation",
      "tools-and-software-implementation",
      "analytics-dashboard",
      "system-integrations",
      "business-process-mapping",
    ],
  },
  {
    key: "assessment",
    title: "Find out what is holding me back (Free)",
    subtitle: "Operations, digital strength & customer review",
    slugs: [
      "operations-review",
      "digital-strength-review",
      "customer-acquisition-and-retention-review",
      "growth-report-and-recommendations",
    ],
  },
  {
    key: "full-growth",
    title: "Grow my whole business in 6 months",
    subtitle: "All 5 pillars together with measurable targets",
    slugs: [],
  },
];

const BUDGETS: { key: BudgetKey; label: string }[] = [
  { key: "any", label: "Any budget" },
  { key: "free", label: "Free assessment" },
  { key: "under-200k", label: "Under ₦200,000" },
  { key: "200k-500k", label: "₦200,000 – ₦500,000" },
  { key: "blueprint", label: "Full Blueprint (₦800,000 fee)" },
];

interface ServiceFinderProps {
  services: IndividualService[];
  selectedSlugs: string[];
  onToggleSelect: (slug: string) => void;
}

export function ServiceFinder({
  services,
  selectedSlugs,
  onToggleSelect,
}: ServiceFinderProps) {
  const [goal, setGoal] = useState<GoalKey>("visibility");
  const [budget, setBudget] = useState<BudgetKey>("any");

  const activeGoal = GOALS.find((g) => g.key === goal) ?? GOALS[0];
  const showBlueprintRecommendation =
    goal === "full-growth" || budget === "blueprint";

  const matchedServices = showBlueprintRecommendation
    ? []
    : services
        .filter((service) => {
          if (budget === "free") {
            return Boolean(service.isFreeInAssessment);
          }
          if (!activeGoal.slugs.includes(service.slug)) return false;
          if (budget === "under-200k") return service.standaloneValue <= 200_000;
          if (budget === "200k-500k") {
            return (
              service.standaloneValue >= 200_000 &&
              service.standaloneValue <= 500_000
            );
          }
          return true;
        })
        .slice(0, 4);

  return (
    <section
      id="service-finder"
      className="bg-beige text-black py-14 sm:py-16 border-b border-black/15"
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
            Interactive Service Finder
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-black">
            Not sure which service you need? Pick your goal below.
          </h2>
        </div>

        {/* Step 1: Goal Picker */}
        <div className="mt-7">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-3">
            1. What do you want to achieve right now?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GOALS.map((item) => {
              const active = goal === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setGoal(item.key);
                    if (item.key === "assessment") setBudget("free");
                    else if (item.key === "full-growth") setBudget("blueprint");
                    else if (budget === "free" || budget === "blueprint")
                      setBudget("any");
                  }}
                  className={`text-left p-4 rounded-md border-2 transition-colors cursor-pointer ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-black/15 hover:border-black"
                  }`}
                >
                  <p
                    className={`text-sm font-bold ${
                      active ? "text-gold" : "text-black"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-1 text-xs leading-snug ${
                      active ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Budget Filter */}
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
            2. Filter by budget range
          </p>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((item) => {
              const active = budget === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setBudget(item.key)}
                  className={`px-3.5 py-2 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-black text-gold"
                      : "bg-white text-black border border-black/20 hover:border-black"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Recommendation Output */}
        <div className="mt-8 pt-6 border-t border-black/15">
          {showBlueprintRecommendation ? (
            <div className="bg-black text-white p-6 sm:p-8 rounded-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  Recommended For Full Growth
                </p>
                <h3 className="mt-1.5 text-2xl font-bold">
                  {BLUEPRINT.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                  Includes all 23 components across all 5 pillars (
                  {BLUEPRINT.package.combinedStandaloneValueFormatted} combined
                  standalone value), a free website, 50 short-form videos, and a
                  30-day revenue extension guarantee —{" "}
                  <strong className="text-gold">
                    {BLUEPRINT.package.programmeFeeFormatted} programme fee
                  </strong>{" "}
                  + {BLUEPRINT.package.adBudgetFormatted} direct ad budget.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={SITE.contact.bookAssessmentWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
                >
                  <span>{SITE.copy.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/blueprint"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-gold text-gold text-sm font-bold hover:bg-gold hover:text-black transition-colors"
                >
                  {SITE.copy.secondaryCta}
                </Link>
              </div>
            </div>
          ) : matchedServices.length > 0 ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-dark mb-4">
                Best Matches ({matchedServices.length})
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedServices.map((service) => {
                  const isSelected = selectedSlugs.includes(service.slug);
                  return (
                    <div
                      key={service.slug}
                      className="bg-white text-black p-5 rounded-md border border-black/15 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                            Pillar {service.pillarNumber} ·{" "}
                            {service.pillarShortName}
                          </span>
                          <span className="font-bold text-sm text-black tabular-nums">
                            {service.isFreeInAssessment
                              ? `${service.standaloneValueFormatted} (FREE)`
                              : service.standaloneValueFormatted}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-lg font-bold text-black">
                          <Link
                            href={`/services/${service.slug}`}
                            className="hover:text-gold-dark transition-colors"
                          >
                            {service.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm text-neutral-700 leading-relaxed">
                          {service.includes}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-black/10">
                        <button
                          type="button"
                          onClick={() => onToggleSelect(service.slug)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-black text-gold"
                              : "bg-beige text-black hover:bg-gold"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>In my scope</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Add to scope</span>
                            </>
                          )}
                        </button>
                        <Link
                          href={`/services/${service.slug}`}
                          className="px-3.5 py-2 rounded border border-black/25 text-xs font-bold uppercase tracking-wide text-black hover:border-black transition-colors"
                        >
                          Details
                        </Link>
                        <Link
                          href={`/contact?service=${service.slug}`}
                          className="ml-auto inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gold-dark hover:underline"
                        >
                          <span>Request</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white p-5 rounded-md border border-black/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-neutral-700">
                No services in this goal fall inside that exact budget filter.
                Try switching the budget to <strong>Any budget</strong> or start
                with a free business assessment.
              </p>
              <button
                type="button"
                onClick={() => setBudget("any")}
                className="px-4 py-2 rounded-md bg-black text-gold text-xs font-bold uppercase tracking-wide shrink-0 cursor-pointer"
              >
                Show all budgets
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
