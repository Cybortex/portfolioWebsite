import { BLUEPRINT } from "@/data/blueprint";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ClientResponsibilities() {
  return (
    <section className="bg-black text-white py-20 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-5">
        <SectionHeader
          tone="dark"
          eyebrow="Client Responsibilities"
          title="What the client provides"
          description="To keep the six-month schedule moving on time, here is what your business provides."
        />

        <ol className="mt-10 divide-y divide-white/15 border-t border-b border-white/15">
          {BLUEPRINT.clientResponsibilities.map((item, idx) => (
            <li
              key={item}
              className="py-5 flex items-baseline gap-5 text-base text-neutral-200 leading-relaxed"
            >
              <span className="font-mono text-sm font-bold text-gold shrink-0">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
