import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { journalArticles } from "@/config/journal";
import { portfolioConfig } from "@/config/portfolio";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleTracker } from "@/components/journal/ArticleTracker";
import { buildPageMetadata } from "@/lib/seo";
import { buildArticleJsonLd } from "@/lib/structured-data";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);

  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found — Aron Roni",
      description: "The requested journal entry could not be found.",
      path: `/journal/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${article.title} — Aron Roni Journal`,
    description: article.description,
    path: `/journal/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
  });
}

export default async function JournalArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = journalArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd data={buildArticleJsonLd(article)} />
      <ArticleTracker slug={article.slug} category={article.category} />

      <article aria-labelledby="article-title">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grid px-5 sm:px-8 lg:px-12 py-4 font-mono-tech text-xs text-[var(--ink-secondary)]">
          <TransitionLink
            href="/journal"
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            ← Back to Journal Index
          </TransitionLink>
          <span>
            {article.publishedAt} · {article.readingTime}
          </span>
        </div>

        <header className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-grid max-w-4xl space-y-5">
          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
            {article.category}
          </span>
          <h1
            id="article-title"
            className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.02em] text-[var(--ink-primary)]"
          >
            {article.title}
          </h1>
          <p className="font-sans-editorial text-base sm:text-lg leading-[1.65] text-[var(--ink-secondary)]">
            {article.description}
          </p>
          <p className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-75">
            By {portfolioConfig.identity.name}
          </p>
        </header>

        <div className="px-5 sm:px-8 lg:px-12 py-10 sm:py-14 max-w-3xl space-y-10">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="font-sans-editorial text-base leading-[1.75] text-[var(--ink-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>

      <DirectoryPager
        prev={{ label: "Journal", href: "/journal", index: "Index" }}
        next={{ label: "Contact", href: "/contact", index: "05" }}
      />
    </div>
  );
}
