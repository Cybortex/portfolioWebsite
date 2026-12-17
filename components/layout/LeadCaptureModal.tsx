"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { PILLARS } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";
import {
  CALL_CHANNELS,
  CALL_TIME_SLOTS,
  captureLead,
  getUpcomingCallDays,
} from "@/lib/leadCapture";

const DELAY_MS = 15_000;
const DISMISSED_KEY = "folugboji_lead_popup_seen";

const GOAL_OPTIONS = [
  {
    id: "schedule-call",
    label: "Schedule a free call",
    hint: "Pick a day and time to discuss your business or project",
    nextHref: "/contact?mode=call",
    nextLabel: "View call scheduling options",
  },
  {
    id: "assessment",
    label: "Book a free business assessment",
    hint: "Find bottlenecks & get a ranked growth report",
    nextHref: "/contact",
    nextLabel: "Go to full assessment form",
  },
  {
    id: "individual-service",
    label: "Get a website or individual service built",
    hint: "Pick a standalone build from any of the 5 pillars",
    nextHref: "/services",
    nextLabel: "Browse all 23 individual services",
  },
  {
    id: "blueprint",
    label: "Grow my business with The 6-Month Blueprint",
    hint: "All 5 pillars, measurable targets & 30-day guarantee",
    nextHref: "/blueprint",
    nextLabel: "See the full Blueprint",
  },
] as const;

type GoalId = (typeof GOAL_OPTIONS)[number]["id"];

export function LeadCaptureModal() {
  const pathname = usePathname();
  const upcomingDays = useMemo(() => getUpcomingCallDays(5), []);

  const [isOpen, setIsOpen] = useState(false);
  const [goal, setGoal] = useState<GoalId>("schedule-call");
  const [serviceInterest, setServiceInterest] = useState("");
  const [preferredDay, setPreferredDay] = useState(upcomingDays[0] ?? "");
  const [preferredTime, setPreferredTime] = useState<string>(CALL_TIME_SLOTS[0]);
  const [callChannel, setCallChannel] = useState<string>(CALL_CHANNELS[0]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(DISMISSED_KEY) === "1") return;

    const timer = window.setTimeout(() => {
      if (window.sessionStorage.getItem(DISMISSED_KEY) !== "1") {
        setIsOpen(true);
      }
    }, DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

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
      preferredDay: goal === "schedule-call" ? preferredDay : undefined,
      preferredTime: goal === "schedule-call" ? preferredTime : undefined,
      callChannel: goal === "schedule-call" ? callChannel : undefined,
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

  const whatsappSummary = encodeURIComponent(
    [
      `Hello ${SITE.brandName},`,
      `Goal: ${selectedGoalObj.label}`,
      goal === "schedule-call"
        ? `Preferred Call Slot: ${preferredDay} at ${preferredTime} (${callChannel})`
        : null,
      goal === "individual-service" && serviceInterest
        ? `Service: ${serviceInterest}`
        : null,
      `Email: ${email}`,
      `Phone/WhatsApp: ${phone}`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  const directWhatsAppHref = `https://wa.me/${SITE.contact.whatsappE164}?text=${encodeURIComponent(
    `Hello ${SITE.brandName}, I visited your website and would like to talk about growing my business.`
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
      <div className="relative w-full max-w-lg rounded-md bg-beige text-black shadow-2xl overflow-hidden border border-black/20 max-h-[92vh] overflow-y-auto">
        <AsoOkeStripe />

        {/* Header */}
        <div className="bg-black text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              {SITE.brandName} · Quick Check-In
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
                  {goal === "schedule-call" ? "Call Slot Requested" : "Details Saved"}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-black">
                  Thanks — we have your details.
                </h3>
                <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                  {goal === "schedule-call" ? (
                    <>
                      Your requested slot is{" "}
                      <strong>
                        {preferredDay} at {preferredTime}
                      </strong>{" "}
                      via <strong>{callChannel}</strong>. Tap below to confirm
                      instantly on WhatsApp ({SITE.contact.whatsappLabel}).
                    </>
                  ) : (
                    <>
                      We noted your interest in{" "}
                      <strong>{selectedGoalObj.label.toLowerCase()}</strong>.
                      Tap below to message {SITE.brandName} directly on WhatsApp
                      ({SITE.contact.whatsappLabel}).
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${SITE.contact.whatsappE164}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
                >
                  <span>
                    {goal === "schedule-call"
                      ? "Confirm Call on WhatsApp"
                      : "Continue on WhatsApp"}
                  </span>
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
                          ? "bg-black text-white border-black"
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

              {goal === "schedule-call" && (
                <div className="bg-white p-3.5 rounded-md border border-black/15 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="popup-day"
                        className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1"
                      >
                        Preferred day
                      </label>
                      <select
                        id="popup-day"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="w-full rounded bg-beige/60 border border-black/20 px-3 py-2 text-xs font-semibold text-black focus:border-gold-dark focus:outline-none"
                      >
                        {upcomingDays.map((day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="popup-time"
                        className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1"
                      >
                        Preferred time
                      </label>
                      <select
                        id="popup-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded bg-beige/60 border border-black/20 px-3 py-2 text-xs font-semibold text-black focus:border-gold-dark focus:outline-none"
                      >
                        {CALL_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CALL_CHANNELS.map((channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => setCallChannel(channel)}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                          callChannel === channel
                            ? "bg-black text-gold"
                            : "bg-beige text-black hover:bg-gold/30"
                        }`}
                      >
                        {channel}
                      </button>
                    ))}
                  </div>
                </div>
              )}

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
                    {submitting
                      ? "Saving..."
                      : goal === "schedule-call"
                      ? "Schedule Call"
                      : "Submit"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct WhatsApp ({SITE.contact.whatsappLabel})</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
