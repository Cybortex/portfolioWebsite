import { BLUEPRINT } from "@/data/blueprint";

interface OutcomesGridProps {
  tone?: "beige" | "white";
}

export function OutcomesGrid({ tone = "beige" }: OutcomesGridProps) {
  const bgClass = tone === "white" ? "bg-white" : "bg-beige";

  return (
    <section
      aria-labelledby="outcomes-heading"
      className={`${bgClass} text-black py-16 sm:py-20`}
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-black/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
              {tone === "white"
                ? `Flagship Programme · ${BLUEPRINT.name}`
                : "Six-Month Measurable Outcomes"}
            </p>
            <h2
              id="outcomes-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-black"
            >
              {tone === "white"
                ? BLUEPRINT.subheading
                : "Clear targets from Day 1"}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-700 max-w-md">
            Every part of {BLUEPRINT.name} works toward three numbers tracked
            across six months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/15">
          {BLUEPRINT.outcomes.map((outcome) => (
            <div
              key={outcome.label}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black tabular-nums">
                {outcome.metric}
              </p>
              <div className="w-10 h-1 bg-gold mt-3 mb-4" aria-hidden="true" />
              <h3 className="text-lg font-bold text-black">{outcome.label}</h3>
              <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
                {outcome.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
