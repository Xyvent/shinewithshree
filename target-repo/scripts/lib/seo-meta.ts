import { absoluteUrl, getSiteDomain, siteConfig } from "./site-config.js";

export type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  imageAlt?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildHeadMeta(input: PageMetaInput, domain = getSiteDomain()): string {
  const url = absoluteUrl(input.path, domain);
  const imagePath = input.image ?? siteConfig.logoPath;
  const imageUrl = absoluteUrl(imagePath, domain);
  const imageAlt = escapeHtml(input.imageAlt ?? `${siteConfig.name} — ${siteConfig.seo.jobTitle}`);
  const type = input.type ?? "website";

  const lines = [
    `<title>${escapeHtml(input.title)}</title>`,
    `<meta name="description" content="${escapeHtml(input.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeHtml(siteConfig.brandFull)}" href="${escapeHtml(absoluteUrl("/feed.xml", domain))}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteConfig.brandFull)}" />`,
    `<meta property="og:title" content="${escapeHtml(input.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(input.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:card" content="${siteConfig.seo.twitterCard}" />`,
    `<meta name="twitter:title" content="${escapeHtml(input.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(input.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
  ];

  if (type === "article" && input.publishedTime) {
    lines.push(`<meta property="article:published_time" content="${escapeHtml(input.publishedTime)}" />`);
    lines.push(`<meta property="article:author" content="${escapeHtml(siteConfig.name)}" />`);
  }

  return lines.join("\n    ");
}

export function buildPersonJsonLd(domain = getSiteDomain()): string {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/", domain),
      image: absoluteUrl(siteConfig.logoPath, domain),
      jobTitle: siteConfig.seo.jobTitle,
      description: siteConfig.seo.personDescription,
      sameAs: Object.values(siteConfig.social),
    },
    null,
    2,
  );
}

export function buildArticleJsonLd(input: PageMetaInput, domain = getSiteDomain()): string {
  const url = absoluteUrl(input.path, domain);
  const imagePath = input.image ?? siteConfig.logoPath;

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: input.title.replace(` | ${siteConfig.name}`, ""),
      description: input.description,
      datePublished: input.publishedTime,
      author: {
        "@type": "Person",
        name: siteConfig.name,
        url: absoluteUrl("/", domain),
        jobTitle: siteConfig.seo.jobTitle,
      },
      publisher: {
        "@type": "Person",
        name: siteConfig.name,
        url: absoluteUrl("/", domain),
      },
      image: absoluteUrl(imagePath, domain),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
    },
    null,
    2,
  );
}

export function buildJsonLdScript(json: string): string {
  return `<script type="application/ld+json">\n${json}\n    </script>`;
}

export function toW3cDate(iso: string): string {
  return new Date(iso).toUTCString();
}

export function toSitemapDate(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  return date.toISOString().slice(0, 10);
}

export function toRfc822Date(iso: string): string {
  return new Date(iso).toUTCString();
}
