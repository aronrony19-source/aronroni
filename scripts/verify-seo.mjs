import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const APP_OUT = path.join(ROOT, ".next/server/app");

const EXPECTED_HTML_PAGES = [
  { file: "index.html", route: "/", expectH1: true },
  { file: "profile.html", route: "/profile", expectH1: true },
  { file: "skills.html", route: "/skills", expectH1: true },
  { file: "approach.html", route: "/approach", expectH1: true },
  { file: "works.html", route: "/works", expectH1: true },
  { file: "journal.html", route: "/journal", expectH1: true },
  { file: "contact.html", route: "/contact", expectH1: true },
  { file: "privacy.html", route: "/privacy", expectH1: true },
];

const VALID_STATIC_ROUTES = new Set([
  "/",
  "/profile",
  "/skills",
  "/approach",
  "/works",
  "/journal",
  "/contact",
  "/privacy",
]);

let failures = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    failures += 1;
  } else {
    console.log(`PASS: ${message}`);
  }
}

assert(
  fs.existsSync(path.join(ROOT, "public/images/aron-roni-portrait.webp")),
  "Compressed WebP portrait exists at public/images/aron-roni-portrait.webp"
);
assert(
  fs.existsSync(path.join(ROOT, "public/llms.txt")),
  "Machine-readable public/llms.txt exists"
);
assert(
  fs.existsSync(path.join(ROOT, ".env.example")),
  ".env.example exists"
);

// Verify generated sitemap.xml and robots.txt route outputs in .next/server/app
assert(
  fs.existsSync(path.join(APP_OUT, "sitemap.xml.body")),
  "Generated sitemap.xml.body artifact exists"
);
assert(
  fs.existsSync(path.join(APP_OUT, "robots.txt.body")),
  "Generated robots.txt.body artifact exists"
);

if (fs.existsSync(path.join(APP_OUT, "sitemap.xml.body"))) {
  const sitemapXml = fs.readFileSync(
    path.join(APP_OUT, "sitemap.xml.body"),
    "utf8"
  );
  assert(
    sitemapXml.includes("https://aronroni.vercel.app/"),
    "sitemap.xml references canonical https://aronroni.vercel.app/ URL"
  );
  assert(
    sitemapXml.includes("https://aronroni.vercel.app/profile") &&
      sitemapXml.includes("https://aronroni.vercel.app/works") &&
      sitemapXml.includes("https://aronroni.vercel.app/contact"),
    "sitemap.xml includes /profile, /works, and /contact"
  );
}

if (fs.existsSync(path.join(APP_OUT, "robots.txt.body"))) {
  const robotsTxt = fs.readFileSync(
    path.join(APP_OUT, "robots.txt.body"),
    "utf8"
  );
  assert(
    robotsTxt.includes("Sitemap: https://aronroni.vercel.app/sitemap.xml"),
    "robots.txt points to https://aronroni.vercel.app/sitemap.xml"
  );
}

for (const page of EXPECTED_HTML_PAGES) {
  const fullPath = path.join(APP_OUT, page.file);
  assert(fs.existsSync(fullPath), `Prerendered HTML exists for ${page.route}`);
  if (!fs.existsSync(fullPath)) continue;

  const html = fs.readFileSync(fullPath, "utf8");

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert(
    Boolean(titleMatch && titleMatch[1].trim().length > 10),
    `${page.route} has non-empty <title>`
  );

  const descMatch = html.match(
    /<meta name="description" content="([^"]+)"/
  );
  assert(
    Boolean(descMatch && descMatch[1].trim().length > 40),
    `${page.route} has descriptive meta description`
  );

  const expectedCanonical =
    page.route === "/"
      ? "https://aronroni.vercel.app"
      : `https://aronroni.vercel.app${page.route}`;
  assert(
    html.includes(`<link rel="canonical" href="${expectedCanonical}"`) ||
      html.includes(`<link rel="canonical" href="${expectedCanonical}/"`),
    `${page.route} canonical URL matches ${expectedCanonical}`
  );

  assert(
    html.includes('property="og:title"') &&
      html.includes('property="og:image"') &&
      html.includes('name="twitter:card"'),
    `${page.route} includes Open Graph and Twitter Card metadata`
  );

  const h1Matches = html.match(/<h1[\s>]/g) ?? [];
  if (page.expectH1) {
    assert(
      h1Matches.length === 1,
      `${page.route} has exactly 1 <h1> element (found ${h1Matches.length})`
    );
  }

  // Check all rendered <img> tags have non-empty alt attributes
  const imgTags = html.match(/<img\b[^>]*>/g) ?? [];
  const missingAlt = imgTags.filter((tag) => !/\balt="[^"]+"/.test(tag));
  assert(
    missingAlt.length === 0,
    `${page.route} all <img> tags have non-empty alt text (${imgTags.length} checked)`
  );

  // Validate JSON-LD structured data blocks
  const jsonLdMatches = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ];
  assert(
    jsonLdMatches.length >= 1,
    `${page.route} has at least 1 JSON-LD block`
  );
  for (const match of jsonLdMatches) {
    try {
      const parsed = JSON.parse(match[1]);
      assert(
        parsed["@context"] === "https://schema.org" &&
          JSON.stringify(parsed).includes("Aron Roni"),
        `${page.route} JSON-LD parses cleanly and references Aron Roni`
      );
    } catch (err) {
      assert(false, `${page.route} JSON-LD failed to parse: ${err.message}`);
    }
  }

  // Check internal href="/..." links point to known static routes or assets
  const hrefMatches = [...html.matchAll(/\bhref="(\/[^"#?]*)"/g)].map(
    (m) => m[1]
  );
  const brokenLinks = hrefMatches.filter(
    (href) =>
      !VALID_STATIC_ROUTES.has(href) &&
      !href.startsWith("/_next/") &&
      !href.startsWith("/images/") &&
      !href.startsWith("/icon") &&
      !href.startsWith("/apple-icon") &&
      !href.startsWith("/opengraph-image")
  );
  assert(
    brokenLinks.length === 0,
    `${page.route} has zero broken internal links`
  );
}

if (failures > 0) {
  console.error(`\nSEO verification failed with ${failures} issue(s).`);
  process.exit(1);
}

console.log("\nAll SEO, structured data, and semantic HTML checks passed.");
