import { Briefcase, BookOpen, Code2 } from "lucide-react";
import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { AdirePattern, AsoOkeStripe } from "@/components/ui/AdirePattern";

const LIFE = [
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

const NUMBERS = [
  { value: "3+ years", label: "Experience building software" },
  { value: "5 pillars", label: "Connected into one system" },
  { value: "6 months", label: "Structured growth programme" },
  { value: "₦1,000,000", label: "Additional revenue target" },
];

export function AboutApproach() {
  return (
    <section className="bg-beige text-black py-20 border-t border-black/10">
      <div className="max-w-5xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark mb-2">
              {SITE.tagline}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">
              How {SITE.brandName} works with Nigerian businesses
            </h2>
            <p className="text-base sm:text-lg text-neutral-800 leading-relaxed mb-5">
              Instead of handing you a standalone website and walking away,{" "}
              <strong>{BLUEPRINT.name}</strong> connects your online presence,
              paid acquisition, customer retention and daily workflows into one
              six-month system.
            </p>
            <ul className="list-disc list-inside text-base text-neutral-800 space-y-2 mb-6">
              <li>
                Over 3 years of experience building practical software for real
                businesses
              </li>
              <li>
                Ongoing study of business growth and development applied
                directly to revenue targets
              </li>
              <li>
                Clear baselines, monthly review calls and measurable six-month
                outcomes
              </li>
            </ul>
            <p className="text-base text-neutral-700 leading-relaxed">
              {BLUEPRINT.coreBenefit}
            </p>
          </div>

          {/* Nigerian editorial proof block replacing irrelevant foreign stock photo */}
          <div className="md:col-span-5 relative rounded-lg overflow-hidden bg-black text-white shadow-xl">
            <AsoOkeStripe />
            <AdirePattern variant={1} idSuffix="about-approach" />
            <div className="relative z-10 p-7 sm:p-8 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Built for Nigerian Businesses
              </p>
              <dl className="divide-y divide-white/15">
                {NUMBERS.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-2xl font-extrabold text-gold tabular-nums">
                      {item.value}
                    </dt>
                    <dd className="text-sm text-neutral-300 mt-0.5">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-black/15">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
            {SITE.brandName}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-black">
            Technology, business and faith
          </h2>
          <div className="mt-8 divide-y divide-black/15 border-t-2 border-b-2 border-black">
            {LIFE.map((item) => {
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
                    <Icon className="h-4 w-4 text-black/70" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black">{item.title}</h3>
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
