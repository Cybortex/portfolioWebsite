import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getAllArticles } from "@/data/articles";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export const metadata: Metadata = {
  title: `Business Growth & Technology Blog | ${SITE.brandName}`,
  description: "Practical guides and tech strategies for Nigerian businesses making ₦500k+ per month to make more money, get customers, and scale with systems.",
  keywords: [
    "how to make more money for my business Nigeria",
    "how to scale my business with technology Nigeria",
    "grow my business Nigeria",
    "Nigerian business growth blog",
    SITE.brandName,
  ],
};

export default function BlogIndexPage() {
  const articles = getAllArticles();

  return (
    <div className="bg-cream text-black min-h-screen">
      {/* Hero */}
      <section className="py-20 sm:py-28 border-b border-black/10 relative overflow-hidden bg-white">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark mb-3">
            {SITE.brandName} · Growth Blog
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight text-black">
            Guides for Nigerian businesses ready to scale.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            Practical strategies on how to make more money, acquire customers on a schedule, and use technology to run your business without burning out.
          </p>
        </div>
        <AsoOkeStripe />
      </section>

      {/* Blog List */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 space-y-10">
          <SectionHeader
            tone="light"
            eyebrow="Latest Posts"
            title="Written for Nigerian business owners."
            description="Answering the exact questions you face when growing from ₦500k/month to millions."
          />

          <div className="grid grid-cols-1 gap-8">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-black/15 rounded-md p-6 sm:p-8 hover:border-gold-dark transition-colors group flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs text-neutral-600 mb-3">
                    <span className="text-gold-dark font-bold uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black group-hover:text-gold-dark transition-colors leading-snug">
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-neutral-700 text-sm sm:text-base leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs text-neutral-500">
                    Published {article.publishedAt}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:translate-x-1 transition-transform"
                  >
                    <span>Read post</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-black text-white py-20 border-t-2 border-gold">
        <div className="max-w-4xl mx-auto px-5 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Ready for your custom plan?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Stop reading about growth. Let&apos;s build your system.
          </h2>
          <p className="text-base text-neutral-300 max-w-xl mx-auto leading-relaxed">
            Book your free business assessment. We&apos;ll look at your numbers, find your bottleneck, and map out your path to scaling.
          </p>
          <div className="pt-2">
            <a
              href={SITE.contact.bookAssessmentWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-gold text-black font-bold text-base hover:bg-gold-dark transition-colors shadow-lg"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>{SITE.copy.primaryCta}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
