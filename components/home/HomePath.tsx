import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";

const STEPS = [
  {
    number: "01",
    title: "Look at the numbers",
    description:
      "A free business assessment. We find the bottleneck, set a revenue baseline, and rank what to fix first. You can stop after the report.",
  },
  {
    number: "02",
    title: "Build one system",
    description:
      "The Blueprint joins your website, new-customer acquisition, past-customer retention, and the tools that run the daily work.",
  },
  {
    number: "03",
    title: "Review it for six months",
    description:
      "A call at the end of each month. Additional revenue is measured against the three months before you started.",
  },
];

export function HomePath() {
  return (
    <section
      aria-labelledby="path-heading"
      className="bg-beige text-black py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
            How we work
          </p>
          <h2
            id="path-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-black leading-tight"
          >
            One path, from the first call to month six.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-800 leading-relaxed">
            I&apos;m {SITE.brandName}. {SITE.audiencePromise}
          </p>
        </div>

        <ol className="mt-12 divide-y divide-black/15 border-t-2 border-gold border-b-2 border-b-black">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8"
            >
              <p className="sm:col-span-2 font-mono text-sm font-bold text-gold-dark">
                {step.number}
              </p>
              <div className="sm:col-span-10">
                <h3 className="text-xl font-bold text-black">{step.title}</h3>
                <p className="mt-2 text-base text-neutral-700 leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-sm font-bold">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-black underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark transition-colors"
          >
            <span>About {SITE.brandName}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
