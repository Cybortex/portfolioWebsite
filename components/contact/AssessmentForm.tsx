"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, ClipboardCheck, Layers } from "lucide-react";
import {
  PILLARS,
  formatNaira,
  getServiceBySlug,
  type IndividualService,
} from "@/data/blueprint";
import { SITE } from "@/data/site";
import {
  CALL_CHANNELS,
  CALL_TIME_SLOTS,
  captureLead,
  getUpcomingCallDays,
} from "@/lib/leadCapture";

type EnquiryType = "assessment" | "call" | "service";

interface FormState {
  name: string;
  businessName: string;
  whatsapp: string;
  email: string;
  monthlyRevenue: string;
  bottleneck: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  businessName: "",
  whatsapp: "",
  email: "",
  monthlyRevenue: "",
  bottleneck: "",
};

const REVENUE_BANDS = [
  "Under ₦250,000 / month",
  "₦250,000 – ₦500,000 / month",
  "₦500,000 – ₦1,500,000 / month",
  "₦1,500,000 – ₦5,000,000 / month",
  "Above ₦5,000,000 / month",
];

export function AssessmentForm() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode");
  const initialSingleSlug = searchParams.get("service") ?? "";
  const initialMultiParam = searchParams.get("services") ?? "";

  const upcomingDays = useMemo(() => getUpcomingCallDays(6), []);

  const initialMultiServices = initialMultiParam
    .split(",")
    .map((s) => s.trim())
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is IndividualService => Boolean(s));

  const validInitialSingle = getServiceBySlug(initialSingleSlug);
  const initialSelectedServices: IndividualService[] =
    initialMultiServices.length > 0
      ? initialMultiServices
      : validInitialSingle
      ? [validInitialSingle]
      : [];

  const resolvedInitialType: EnquiryType =
    initialSelectedServices.length > 0
      ? "service"
      : initialMode === "call"
      ? "call"
      : "assessment";

  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>(resolvedInitialType);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>(
    initialSelectedServices.length === 1 ? initialSelectedServices[0].slug : ""
  );
  const [bundleServices, setBundleServices] = useState<IndividualService[]>(
    initialSelectedServices.length > 1 ? initialSelectedServices : []
  );
  const [preferredDay, setPreferredDay] = useState<string>(
    upcomingDays[0] ?? ""
  );
  const [preferredTime, setPreferredTime] = useState<string>(
    CALL_TIME_SLOTS[0]
  );
  const [callChannel, setCallChannel] = useState<string>(CALL_CHANNELS[0]);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const activeService = getServiceBySlug(selectedServiceSlug);
  const effectiveServices: IndividualService[] =
    bundleServices.length > 0
      ? bundleServices
      : activeService
      ? [activeService]
      : [];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await captureLead({
      goal:
        enquiryType === "call"
          ? "Schedule a Call"
          : enquiryType === "service"
          ? "Individual Development Service"
          : "Free Business Assessment",
      serviceInterest:
        enquiryType === "service" && effectiveServices.length > 0
          ? effectiveServices.map((s) => s.name).join(", ")
          : undefined,
      preferredDay: enquiryType === "call" ? preferredDay : undefined,
      preferredTime: enquiryType === "call" ? preferredTime : undefined,
      callChannel: enquiryType === "call" ? callChannel : undefined,
      email: form.email.trim(),
      phone: form.whatsapp.trim(),
      sourcePage: "/contact",
      submittedAt: new Date().toISOString(),
    });

    setSubmitted(true);
  }

  if (submitted) {
    const bundleTotal = effectiveServices.reduce(
      (sum, item) => sum + item.standaloneValue,
      0
    );

    const subject =
      enquiryType === "call"
        ? `Call Scheduled: ${preferredDay} at ${preferredTime} — ${form.name}`
        : enquiryType === "service" && effectiveServices.length > 0
        ? effectiveServices.length === 1
          ? `Individual Service Request: ${effectiveServices[0].name}`
          : `Custom Scope Request (${effectiveServices.length} Services)`
        : `Free Business Assessment Request — ${form.businessName || form.name}`;

    const messageLines = [
      `Hello ${SITE.brandName},`,
      "",
      enquiryType === "call"
        ? `Call Request: ${preferredDay} at ${preferredTime} via ${callChannel}`
        : enquiryType === "service" && effectiveServices.length > 0
        ? effectiveServices.length === 1
          ? `Service Requested: ${effectiveServices[0].name} (${effectiveServices[0].standaloneValueFormatted})`
          : `Services Requested (${effectiveServices.length}, est. ${formatNaira(bundleTotal)}):\n${effectiveServices
              .map((s) => `- ${s.name} (${s.standaloneValueFormatted})`)
              .join("\n")}`
        : "Enquiry: Free Business Assessment (The Nigerian Business Growth Blueprint)",
      `Name: ${form.name}`,
      form.businessName ? `Business: ${form.businessName}` : null,
      `WhatsApp: ${form.whatsapp}`,
      `Email: ${form.email}`,
      enquiryType === "assessment" && form.monthlyRevenue
        ? `Monthly Revenue: ${form.monthlyRevenue}`
        : null,
      `Details: ${form.bottleneck}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${SITE.contact.whatsappE164}?text=${encodeURIComponent(
      messageLines
    )}`;
    const mailtoUrl = `mailto:${SITE.contact.emailLabel}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(messageLines)}`;

    return (
      <div className="bg-beige text-black p-8 rounded-md border-l-4 border-gold space-y-5">
        <h2 className="text-2xl font-bold text-black">
          {enquiryType === "call"
            ? "Your call slot request is ready"
            : enquiryType === "service"
            ? "Your individual service message is ready"
            : "Your free assessment details are ready"}
        </h2>
        <p className="text-base text-neutral-800 leading-relaxed">
          Thank you, <strong>{form.name}</strong>.{" "}
          {enquiryType === "call" ? (
            <>
              We noted your preferred slot of{" "}
              <strong>
                {preferredDay} at {preferredTime} ({callChannel})
              </strong>
              . Confirm it directly with {SITE.brandName} on WhatsApp or email
              below:
            </>
          ) : (
            <>
              Send your pre-filled{" "}
              {enquiryType === "service" && effectiveServices.length > 0 ? (
                effectiveServices.length === 1 ? (
                  <>
                    request for <strong>{effectiveServices[0].name}</strong>
                  </>
                ) : (
                  <>
                    custom scope of{" "}
                    <strong>{effectiveServices.length} services</strong>
                  </>
                )
              ) : (
                <>assessment request</>
              )}{" "}
              directly to {SITE.brandName} via WhatsApp or email below:
            </>
          )}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-gold text-black text-sm font-bold hover:bg-gold-dark transition-colors"
          >
            {enquiryType === "call"
              ? `Confirm Call on WhatsApp (${SITE.contact.whatsappLabel})`
              : `Send on WhatsApp (${SITE.contact.whatsappLabel})`}
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-black text-white text-sm font-bold hover:bg-neutral-800 transition-colors"
          >
            Send via Email ({SITE.contact.emailLabel})
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmitted(false);
          }}
          className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 hover:text-black cursor-pointer"
        >
          Start a new enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* 3-Mode Switch: Assessment / Schedule a Call / Individual Service */}
      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
          What would you like to do?
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setEnquiryType("assessment")}
            className={`px-3.5 py-3 rounded-md text-left border-2 transition-colors cursor-pointer ${
              enquiryType === "assessment"
                ? "bg-black text-white border-black"
                : "bg-white text-black border-black/20 hover:border-black"
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-gold inline-flex items-center gap-1.5">
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Blueprint</span>
            </p>
            <p className="text-sm font-bold mt-0.5">Free Assessment</p>
          </button>

          <button
            type="button"
            onClick={() => setEnquiryType("call")}
            className={`px-3.5 py-3 rounded-md text-left border-2 transition-colors cursor-pointer ${
              enquiryType === "call"
                ? "bg-black text-white border-black"
                : "bg-white text-black border-black/20 hover:border-black"
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-gold inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>15-Min Intro</span>
            </p>
            <p className="text-sm font-bold mt-0.5">Schedule a Call</p>
          </button>

          <button
            type="button"
            onClick={() => setEnquiryType("service")}
            className={`px-3.5 py-3 rounded-md text-left border-2 transition-colors cursor-pointer ${
              enquiryType === "service"
                ? "bg-black text-white border-black"
                : "bg-white text-black border-black/20 hover:border-black"
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-gold inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>For Individuals</span>
            </p>
            <p className="text-sm font-bold mt-0.5">Individual Service</p>
          </button>
        </div>
      </div>

      {/* Schedule a Call Picker */}
      {enquiryType === "call" && (
        <div
          id="schedule-call"
          className="bg-beige text-black p-5 rounded-md border border-black/15 space-y-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-2">
              1. Pick a day
            </p>
            <div className="flex flex-wrap gap-2">
              {upcomingDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setPreferredDay(day)}
                  className={`px-3 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                    preferredDay === day
                      ? "bg-black text-gold"
                      : "bg-white text-black border border-black/20 hover:border-black"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-2">
              2. Pick a time (West Africa Time)
            </p>
            <div className="flex flex-wrap gap-2">
              {CALL_TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setPreferredTime(slot)}
                  className={`px-3 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                    preferredTime === slot
                      ? "bg-black text-gold"
                      : "bg-white text-black border border-black/20 hover:border-black"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-2">
              3. Call channel
            </p>
            <div className="flex flex-wrap gap-2">
              {CALL_CHANNELS.map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setCallChannel(channel)}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                    callChannel === channel
                      ? "bg-black text-gold"
                      : "bg-white text-black border border-black/20 hover:border-black"
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Individual Service Selector */}
      {enquiryType === "service" && (
        <div>
          {bundleServices.length > 0 ? (
            <div className="bg-beige text-black p-4 rounded-md border border-black/15 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  Selected Custom Scope ({bundleServices.length} services)
                </p>
                <button
                  type="button"
                  onClick={() => setBundleServices([])}
                  className="text-xs font-semibold text-neutral-700 underline hover:text-black cursor-pointer"
                >
                  Switch to single service
                </button>
              </div>
              <ul className="space-y-1 text-sm text-black">
                {bundleServices.map((item) => (
                  <li
                    key={item.slug}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold">{item.name}</span>
                    <span className="tabular-nums text-neutral-700">
                      {item.standaloneValueFormatted}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 border-t border-black/15 text-xs font-bold flex items-center justify-between">
                <span>Estimated standalone total</span>
                <span className="tabular-nums">
                  {formatNaira(
                    bundleServices.reduce(
                      (sum, item) => sum + item.standaloneValue,
                      0
                    )
                  )}
                </span>
              </p>
            </div>
          ) : (
            <>
              <label
                htmlFor="contact-service"
                className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
              >
                Select individual service *
              </label>
              <select
                id="contact-service"
                name="service"
                required
                value={selectedServiceSlug}
                onChange={(e) => setSelectedServiceSlug(e.target.value)}
                className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black focus:border-gold-dark focus:outline-none"
              >
                <option value="">Choose a service from any pillar...</option>
                {PILLARS.map((pillar) => (
                  <optgroup
                    key={pillar.slug}
                    label={`Pillar ${pillar.number}: ${pillar.name}`}
                  >
                    {pillar.components.map((component) => (
                      <option key={component.slug} value={component.slug}>
                        {component.name} ({component.standaloneValueFormatted})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {activeService && (
                <p className="mt-1.5 text-xs text-neutral-600">
                  Includes: {activeService.includes} — Estimated standalone
                  value:{" "}
                  <strong>{activeService.standaloneValueFormatted}</strong>
                </p>
              )}
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
          >
            Your name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
          >
            {enquiryType === "assessment"
              ? "Business name *"
              : "Business or brand name (optional)"}
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            required={enquiryType === "assessment"}
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder={
              enquiryType === "assessment"
                ? "Your business name"
                : "Personal project or business name"
            }
            className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-whatsapp"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
          >
            WhatsApp / Phone number *
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            required
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="080... or +234..."
            className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
          >
            Email address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@business.com"
            className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none"
          />
        </div>
      </div>

      {enquiryType === "assessment" && (
        <div>
          <label
            htmlFor="contact-revenue"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
          >
            Approximate monthly revenue
          </label>
          <select
            id="contact-revenue"
            name="monthlyRevenue"
            value={form.monthlyRevenue}
            onChange={(e) =>
              setForm({ ...form, monthlyRevenue: e.target.value })
            }
            className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black focus:border-gold-dark focus:outline-none"
          >
            <option value="">Select a range (optional)</option>
            {REVENUE_BANDS.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-bottleneck"
          className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
        >
          {enquiryType === "call"
            ? "What would you like to discuss on the call? *"
            : enquiryType === "service"
            ? "Tell us what you want built *"
            : "What is the biggest bottleneck in your business right now? *"}
        </label>
        <textarea
          id="contact-bottleneck"
          name="bottleneck"
          rows={4}
          required
          value={form.bottleneck}
          onChange={(e) => setForm({ ...form, bottleneck: e.target.value })}
          placeholder={
            enquiryType === "call"
              ? "Share a quick summary of your business or project so we come prepared."
              : enquiryType === "service"
              ? "Briefly describe your goals, timeline, and any tools or pages you already have."
              : "Tell us what you sell, how customers currently find you, and where enquiries or repeat orders drop off."
          }
          className="w-full rounded-md bg-white border border-black/25 px-4 py-3 text-sm text-black placeholder:text-neutral-400 focus:border-gold-dark focus:outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-gold text-black font-bold text-sm sm:text-base hover:bg-gold-dark transition-colors cursor-pointer"
      >
        {enquiryType === "call"
          ? `Schedule Call (${preferredDay}, ${preferredTime})`
          : enquiryType === "service"
          ? "Request individual service"
          : SITE.copy.primaryCta}
      </button>

      <p className="text-xs text-neutral-600">
        {enquiryType === "call"
          ? `Calls are free with no obligation. You can also send a direct WhatsApp message to ${SITE.contact.whatsappLabel} anytime.`
          : enquiryType === "service"
          ? "Estimated standalone values exclude advertising spend. Final scope is confirmed after a brief chat."
          : "Free for every interested Nigerian business, whether or not you proceed with the full programme."}
      </p>
    </form>
  );
}
