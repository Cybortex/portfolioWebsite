export function ResultsPlaceholder() {
  return (
    <section className="bg-beige text-black py-14 border-t border-black/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-dark">
              Client Results
            </p>
            <h2 className="mt-1 text-2xl font-bold text-black">
              Real numbers only
            </h2>
          </div>
          <p className="md:col-span-8 text-base text-neutral-800 leading-relaxed">
            Client results, testimonials and case studies will be published here
            only when they are real, measured against a baseline and approved by
            the business owners.
          </p>
        </div>
      </div>
    </section>
  );
}
