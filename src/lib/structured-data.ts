import { portfolioConfig, type ProjectCaseStudy } from "@/config/portfolio";
import type { JournalArticle } from "@/config/journal";
import { absoluteUrl, siteConfig } from "@/config/site";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const PERSON_ID = `${siteConfig.siteUrl}/#person`;
const WEBSITE_ID = `${siteConfig.siteUrl}/#website`;
const PORTRAIT_ID = `${siteConfig.siteUrl}/#portrait`;

function getVerifiedSameAs(): string[] {
  return portfolioConfig.socials
    .filter((s) => s.external && s.href.startsWith("https://"))
    .map((s) => s.href);
}

export function buildBaseGraphNodes() {
  const portraitUrl = portfolioConfig.identity.portraitUrl
    ? absoluteUrl(portfolioConfig.identity.portraitUrl)
    : undefined;

  const portraitNode = portraitUrl
    ? {
        "@type": "ImageObject",
        "@id": PORTRAIT_ID,
        url: portraitUrl,
        contentUrl: portraitUrl,
        width: portfolioConfig.identity.portraitWidth,
        height: portfolioConfig.identity.portraitHeight,
        caption:
          portfolioConfig.identity.portraitCaption ??
          `Portrait of ${portfolioConfig.identity.name}`,
      }
    : null;

  const personNode = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: portfolioConfig.identity.name,
    alternateName: ["Aron Roni Portfolio"],
    url: `${siteConfig.siteUrl}/`,
    ...(portraitNode ? { image: { "@id": PORTRAIT_ID } } : {}),
    description: portfolioConfig.profile.body,
    email: `mailto:${portfolioConfig.identity.email}`,
    sameAs: getVerifiedSameAs(),
    knowsAbout: portfolioConfig.identity.knowsAbout,
    mainEntityOfPage: { "@id": `${siteConfig.siteUrl}/#profilepage` },
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.siteName,
    url: `${siteConfig.siteUrl}/`,
    description: siteConfig.defaultDescription,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };

  return {
    portraitNode,
    personNode,
    websiteNode,
  };
}

export function buildBreadcrumbNode(items: BreadcrumbItem[], pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildHomeJsonLd() {
  const homeUrl = `${siteConfig.siteUrl}/`;
  const { portraitNode, personNode, websiteNode } = buildBaseGraphNodes();

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode,
      ...(portraitNode ? [portraitNode] : []),
      personNode,
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.siteUrl}/#profilepage`,
        url: homeUrl,
        name: siteConfig.defaultTitle,
        description: siteConfig.defaultDescription,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildPageJsonLd({
  path,
  title,
  description,
  pageType = "WebPage",
  breadcrumbs,
}: {
  path: string;
  title: string;
  description: string;
  pageType?: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  breadcrumbs: BreadcrumbItem[];
}) {
  const pageUrl = absoluteUrl(path);
  const { portraitNode, personNode, websiteNode } = buildBaseGraphNodes();

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode,
      ...(portraitNode ? [portraitNode] : []),
      personNode,
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      buildBreadcrumbNode(breadcrumbs, pageUrl),
    ],
  };
}

export function buildProjectJsonLd(project: ProjectCaseStudy) {
  const pageUrl = absoluteUrl(`/works/${project.slug}`);
  const { portraitNode, personNode, websiteNode } = buildBaseGraphNodes();

  const workSchemaType = project.repositoryUrl
    ? "SoftwareSourceCode"
    : "CreativeWork";

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode,
      ...(portraitNode ? [portraitNode] : []),
      personNode,
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${project.title} — Works Archive — Aron Roni`,
        description: project.summary,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${pageUrl}#work` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": workSchemaType,
        "@id": `${pageUrl}#work`,
        name: project.title,
        description: project.summary,
        url: pageUrl,
        dateCreated: project.year,
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        keywords: project.technologies.join(", "),
        ...(project.repositoryUrl
          ? { codeRepository: project.repositoryUrl }
          : {}),
        ...(project.previewImage
          ? { image: absoluteUrl(project.previewImage) }
          : {}),
      },
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Works", path: "/works" },
          { name: project.title, path: `/works/${project.slug}` },
        ],
        pageUrl
      ),
    ],
  };
}

export function buildArticleJsonLd(article: JournalArticle) {
  const pageUrl = absoluteUrl(`/journal/${article.slug}`);
  const { portraitNode, personNode, websiteNode } = buildBaseGraphNodes();

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode,
      ...(portraitNode ? [portraitNode] : []),
      personNode,
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: article.title,
        description: article.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        keywords: article.tags.join(", "),
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: article.title, path: `/journal/${article.slug}` },
        ],
        pageUrl
      ),
    ],
  };
}
