"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";

export interface SearchableArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedAt: string;
}

export function BlogSearch({ articles }: { articles: SearchableArticle[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;

    return articles.filter((article) => {
      const haystack = `${article.title} ${article.category} ${article.excerpt}`.toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [articles, query]);

  return (
    <div className="space-y-8">
      {/* Search Input */}
      <div className="relative max-w-xl mx-auto">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics — e.g. customers, ads, scaling…"
          aria-label="Search blog posts"
          className="w-full rounded-md border border-black/20 bg-white pl-12 pr-12 py-3.5 text-sm sm:text-base text-black placeholder:text-neutral-500 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold/30 shadow-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded text-neutral-500 hover:text-black transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Results count */}
      {query.trim() && (
        <p className="text-center text-sm text-neutral-600" role="status">
          {filtered.length} {filtered.length === 1 ? "post" : "posts"} found
          {query.trim() ? ` for “${query.trim()}”` : ""}
        </p>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="max-w-xl mx-auto bg-white border border-black/15 rounded-md p-8 text-center shadow-sm">
          <p className="text-lg font-bold text-black">No posts found</p>
          <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
            Nothing matches “{query.trim()}” yet. Try a different term like{" "}
            <button
              type="button"
              onClick={() => setQuery("customers")}
              className="font-semibold text-gold-dark underline underline-offset-2 cursor-pointer"
            >
              customers
            </button>{" "}
            or{" "}
            <button
              type="button"
              onClick={() => setQuery("ads")}
              className="font-semibold text-gold-dark underline underline-offset-2 cursor-pointer"
            >
              ads
            </button>
            .
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {filtered.map((article) => (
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
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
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
      )}
    </div>
  );
}
