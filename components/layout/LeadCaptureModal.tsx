"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { PILLARS } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";
import { captureLead } from "@/lib/leadCapture";

const SCROLL_DEPTH_THRESHOLD = 0.6;
const DISMISSED_KEY = "folugboji_lead_popup_seen";
const SUPPRESSED_PATHS = ["/contact", "/pay"];

const GOAL_OPTIONS = [
  {
    id: "assessment",
    label: "Book a free business assessment",
    hint: "Start on WhatsApp — I'll send a Zoom link once we chat",
    whatsappIntro:
      "I'd like to book my free business assessment. Happy to hop on a Zoom call when you send the link.",
    nextHref: "/contact",
    nextLabel: "View Contact Page",
  },
  {
    id: "individual-service",
    label: "Get a website or individual service built",
    hint: "Pick a standalone build from any of the 5 pillars",
    whatsappIntro:
      "I'd like to discuss an individual development service for my business or project.",
    nextHref: "/services",
    nextLabel: "Browse all 23 services",
  },
  {
    id: "blueprint",
    label: "Grow my business with The 6-Month Blueprint",
    hint: "All 5 pillars, measurable targets & 30-day guarantee",
    whatsappIntro:
      "I'm interested in The Nigerian Business Growth Blueprint and would like to talk through the details.",
    nextHref: "/blueprint",
    nextLabel: "See the full Blueprint",
  },
  {
    id: "question",
    label: "Ask a quick question",
    hint: "Tell me what you need directly on WhatsApp",
    whatsappIntro: "I visited your website and have a quick question.",
    nextHref: "/about",
    nextLabel: "More about Folugboji",
  },
] as const;

type GoalId = (typeof GOAL_OPTIONS)[number]["id"];

export function LeadCaptureModal() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [goal, setGoal] = useState<GoalId>("assessment");
  const [serviceInterest, setServiceInterest] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (SUPPRESSED_PATHS.some((prefix) => pathname.startsWith(prefix))) return;
    if (window.sessionStorage.getItem(DISMISSED_KEY) === "1") return;

    const triggerOpen = () => {
      if (window.sessionStorage.getItem(DISMISSED_KEY) === "1") return;
      setIsOpen(true);
    };

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight <= 0) return;
      const progress = (window.scrollY + window.innerHeight) / docHeight;
      if (progress >= SCROLL_DEPTH_THRESHOLD) {
        triggerOpen();
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerOpen();
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleClose() {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const selectedGoalObj = GOAL_OPTIONS.find((g) => g.id === goal);

    await captureLead({
      goal: selectedGoalObj?.label ?? goal,
      serviceInterest:
        goal === "individual-service" && serviceInterest
          ? serviceInterest
          : undefined,
      email: email.trim(),
      phone: phone.trim(),
      sourcePage: pathname,
      submittedAt: new Date().toISOString(),
    });

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  if (!isOpen) return null;

  const selectedGoalObj =
    GOAL_OPTIONS.find((g) => g.id === goal) ?? GOAL_OPTIONS[0];

  const prefilledMessage = [
    `Hello ${SITE.brandName},`,
    selectedGoalObj.whatsappIntro,
    goal === "individual-service" && serviceInterest
      ? `Service: ${serviceInterest}`
      : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    phone.trim() ? `Phone/WhatsApp: ${phone.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${SITE.contact.whatsappE164}?text=${encodeURIComponent(
    prefilledMessage
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-md bg-beige text-black shadow-2xl overflow-hidden border border-gold/40 max-h-[92vh] overflow-y-auto">
        <AsoOkeStripe />

        {/* Header */}
        <div className="bg-black text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              {SITE.brandName} · Start on WhatsApp
            </p>
            <h2
              id="lead-popup-title"
              className="mt-1 text-xl sm:text-2xl font-bold leading-snug"
            >
              What would you like to do today?
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close popup"
            className="p-1.5 rounded text-neutral-400 hover:text-gold transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submitted ? (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  Message Ready
                </p>
                <h3 className="mt-1 text-2xl font-bold text-black">
                  Thanks — let&apos;s continue on WhatsApp.
                </h3>
                <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                  Your message for{" "}
                  <strong>{selectedGoalObj.label.toLowerCase()}</strong> is
                  pre-filled and ready. I&apos;ll reply on WhatsApp (
                  {SITE.contact.whatsappLabel}) and send a Zoom call link when
                  needed.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={selectedGoalObj.nextHref}
                  onClick={handleClose}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors"
                >
                  {selectedGoalObj.nextLabel}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <fieldset className="space-y-2">
                <legend className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                  Choose what fits you best *
                </legend>
                {GOAL_OPTIONS.map((option) => {
                  const selected = goal === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex items-start gap-3 p-3 rounded-md border-2 transition-colors cursor-pointer ${
                        selected
                          ? "bg-black text-white border-gold"
                          : "bg-white text-black border-black/15 hover:border-black/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="popup-goal"
                        value={option.id}
                        checked={selected}
                        onChange={() => setGoal(option.id)}
                        className="mt-1 accent-[#D4AF37]"
                      />
                      <span>
                        <span className="block text-sm font-bold leading-snug">
                          {option.label}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            selected ? "text-neutral-300" : "text-neutral-600"
                          }`}
                        >
                          {option.hint}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              {goal === "individual-service" && (
                <div>
                  <label
                    htmlFor="popup-service"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1"
                  >
                    Specific service (optional)
                  </label>
                  <select
                    id="popup-service"
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
                    className="w-full rounded-md bg-white border border-black/25 px-3.5 py-2.5 text-sm text-black focus:border-gold-dark focus:outline-none"
                  >
                    <option value="">Any / not sure yet</option>
                    {PILLARS.map((pillar) => (
                      <optgroup
                        key={pillar.slug}
                        label={`Pillar ${pillar.number}: ${pillar.shortName}`}
                      >
                        {pillar.components.map((component) => (
                          <option key={component.slug} value={component.name}>
                            {component.name} (
                            {component.standaloneValueFormatted})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="popup-email"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1"
                  >
                    Email address *
                  </label>
                  <input
                    id="popup-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.com"
                    className="w-full rounded-md bg-white border border-black/25 px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="popup-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="popup-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="080... or +234..."
                    className="w-full rounded-md bg-white border border-black/25 px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>
                    {submitting ? "Preparing..." : "Continue to WhatsApp"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Skip &amp; open WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
