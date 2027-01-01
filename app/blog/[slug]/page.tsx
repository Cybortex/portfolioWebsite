import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Calendar, Clock, BookOpen } from "lucide-react";
import { getAllArticles, getArticleBySlug } from "@/data/articles";
import { SITE } from "@/data/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Post Not Found" };
  }

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [article.category, "Nigerian business growth", SITE.brandName, "Cybortex Technologies"],
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: SITE.fullName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.brandName,
      url: SITE.seo.siteUrl,
    },
  };

  return (
    <div className="bg-cream text-black min-h-screen">
      <JsonLd data={articleJsonLd} />

      {/* Header / Hero */}
      <section className="py-20 border-b border-black/10 relative overflow-hidden bg-white">
        <div className="max-w-3xl mx-auto px-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-dark hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600 mb-4">
            <span className="bg-gold/15 text-gold-dark px-3 py-1 rounded font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span>{article.publishedAt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-black">
            {article.title}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-neutral-700 leading-relaxed font-medium">
            {article.excerpt}
          </p>
        </div>
        <AsoOkeStripe />
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-5 space-y-12">
          {/* Introduction */}
          <div className="text-base sm:text-lg text-neutral-800 leading-relaxed border-l-4 border-gold pl-5 py-2">
            {article.content.introduction}
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {article.content.sections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight pt-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base sm:text-lg text-neutral-800 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bulletPoints && (
                  <ul className="space-y-3 bg-white p-6 rounded-md border border-black/15 my-4 shadow-sm">
                    {section.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-800">
                        <span className="h-2 w-2 rounded-full bg-gold-dark mt-2 shrink-0" aria-hidden="true" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Conclusion */}
          <div className="bg-white p-8 rounded-lg border-2 border-gold/50 space-y-4 mt-12 shadow-sm">
            <h3 className="text-xl font-bold text-black">Summary</h3>
            <p className="text-base sm:text-lg text-neutral-800 leading-relaxed">
              {article.content.conclusion}
            </p>
          </div>

          {/* Author Card */}
          <div className="pt-8 border-t border-black/15 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white p-6 rounded-md shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                Written by {SITE.brandName}
              </p>
              <h4 className="text-lg font-bold text-black mt-1">
                {SITE.fullName} · {SITE.role}
              </h4>
              <p className="text-sm text-neutral-600 mt-1">
                {SITE.audiencePromise}
              </p>
            </div>
            <a
              href={SITE.contact.bookAssessmentWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-gold text-black font-bold text-sm hover:bg-gold-dark transition-colors whitespace-nowrap shadow-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Assessment</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Footer Band */}
      <section className="bg-black text-white py-20 border-t-2 border-gold">
        <div className="max-w-4xl mx-auto px-5 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Take the next step
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to grow your Nigerian business with technology?
          </h2>
          <p className="text-base text-neutral-300 max-w-xl mx-auto leading-relaxed">
            Let&apos;s look at your numbers. Book your free assessment call today.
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
