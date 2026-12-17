import { BLUEPRINT } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { AdirePattern, AsoOkeStripe } from "@/components/ui/AdirePattern";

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
      </div>
    </section>
  );
}
