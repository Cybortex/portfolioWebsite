import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getAllArticles } from "@/data/articles";
import { SITE } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";
import { BlogSearch } from "@/components/blog/BlogSearch";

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
  const articles = getAllArticles().map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    readTime: article.readTime,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt,
  }));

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

          <BlogSearch articles={articles} />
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
