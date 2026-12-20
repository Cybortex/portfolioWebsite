import Link from "next/link";
import { ArrowRight, Code2, LineChart, Repeat } from "lucide-react";
import { SITE } from "@/data/site";

const DISCIPLINES = [
  {
    number: "01",
    icon: Code2,
    title: "Software & Web Engineering",
    description:
      "Fast, mobile-first business websites, landing pages, booking tools, and system integrations designed to load quickly and turn visitors into enquiries.",
  },
  {
    number: "02",
    icon: Repeat,
    title: "Customer & Growth Systems",
    description:
      "Lead capture flows, WhatsApp enquiry routing, customer databases, and automated follow-up sequences so businesses stop losing ready buyers.",
  },
  {
    number: "03",
    icon: LineChart,
    title: "Strategy, Content & Visibility",
    description:
      "Digital audits, brand direction, review systems, short-form video structure, and weekly tracking dashboards grounded in business numbers.",
  },
];

export function PersonalIntro() {
  return (
    <section
      id="about"
      aria-labelledby="about-intro-heading"
      className="bg-beige text-black py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Who I am */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
              Who I Am
            </p>
            <h2
              id="about-intro-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-black leading-tight"
            >
              Builder first. Focused on real business outcomes.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-neutral-800 leading-relaxed">
              {SITE.copy.aboutOpeningLine}
            </p>

            <p className="mt-4 text-base text-neutral-700 leading-relaxed">
              Most Nigerian businesses don&apos;t need another disconnected
              website or random social post — they need practical technology
              that brings enquiries in on a schedule and keeps past customers
              coming back.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark transition-colors"
              >
                <span>More about {SITE.brandName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-black transition-colors"
              >
                <span>Browse individual services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: 3 Disciplines */}
          <div className="lg:col-span-7 divide-y divide-black/15 border-t-2 border-b-2 border-black">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="py-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6"
                >
                  <div className="flex items-center gap-2.5 sm:w-20 shrink-0">
                    <span className="font-mono text-sm font-bold text-gold-dark">
                      {item.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-black/70"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
