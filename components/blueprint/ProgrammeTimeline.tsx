import { BLUEPRINT } from "@/data/blueprint";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProgrammeTimeline() {
  return (
    <section className="bg-white text-black py-20">
      <div className="max-w-5xl mx-auto px-5">
        <SectionHeader
          tone="light"
          eyebrow="Timeline"
          title="Six months, week by week"
          description="How the website, campaigns, content, retention and optimisation roll out from Day 1 to Month 6."
        />

        <ol className="mt-10 divide-y divide-black/15 border-t-2 border-black">
          {BLUEPRINT.timeline.map((phase) => (
            <li
              key={phase.period}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
            >
              <p className="md:col-span-3 text-xs font-bold uppercase tracking-widest text-gold-dark">
                {phase.period}
              </p>
              <div className="md:col-span-9">
                <h3 className="text-lg font-bold text-black">{phase.title}</h3>
                <p className="mt-1 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
