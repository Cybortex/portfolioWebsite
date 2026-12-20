import Link from "next/link";
import { ArrowRight, Briefcase, BookOpen, Code2 } from "lucide-react";
import { SITE } from "@/data/site";

const PILLARS_OF_LIFE = [
  {
    number: "01",
    icon: Code2,
    title: "Technology",
    description:
      "Software, websites and digital systems built to solve real problems.",
  },
  {
    number: "02",
    icon: Briefcase,
    title: "Business",
    description:
      "Building and growing sustainable businesses through strategy and execution.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Faith",
    description: "Grounded in purpose, integrity and service.",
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

          {/* Right: Technology, Business, Faith */}
          <div className="lg:col-span-7 divide-y divide-black/15 border-t-2 border-b-2 border-black">
            {PILLARS_OF_LIFE.map((item) => {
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
