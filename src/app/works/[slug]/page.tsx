import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CaseStudyView } from "@/components/works/CaseStudyView";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { portfolioConfig } from "@/config/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { buildProjectJsonLd } from "@/lib/structured-data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((item) => item.slug === slug);

  if (!project) {
    return buildPageMetadata({
      title: "Entry Not Found — Aron Roni",
      description: "The requested project entry could not be located.",
      path: `/works/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — Aron Roni Works Archive`,
    description: project.summary,
    path: `/works/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd data={buildProjectJsonLd(project)} />
      <CaseStudyView project={project} />
      <DirectoryPager
        prev={{ label: "Works Archive", href: "/works", index: "04" }}
        next={{ label: "Contact", href: "/contact", index: "05" }}
      />
    </div>
  );
}
