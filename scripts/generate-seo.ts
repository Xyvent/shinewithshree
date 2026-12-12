import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAllWritingPosts, loadPublishedContent } from "./lib/content.js";
import {
  buildHeadMeta,
  buildJsonLdScript,
  buildPersonJsonLd,
  toRfc822Date,
  toSitemapDate,
} from "./lib/seo-meta.js";
import { absoluteUrl, getSiteDomain, siteConfig } from "./lib/site-config.js";
import { loadSuccessStories } from "./lib/success-stories.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

type SitemapEntry = {
  loc: string;
  lastmod?: string;
};

async function main() {
  const domain = getSiteDomain();
  const { insights, perspectives } = loadPublishedContent(root);
  const writing = getAllWritingPosts(insights, perspectives);
  const stories = await loadSuccessStories(root);

  const entries: SitemapEntry[] = [
    { loc: absoluteUrl("/", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/services", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/about", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/speaking", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/contact", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/success-stories", domain), lastmod: toSitemapDate() },
    { loc: absoluteUrl("/insights", domain), lastmod: toSitemapDate(writing.find((p) => p.kind === "insight")?.date) },
    {
      loc: absoluteUrl("/perspectives", domain),
      lastmod: toSitemapDate(writing.find((p) => p.kind === "perspective")?.date),
    },
  ];

  for (const story of stories) {
    entries.push({
      loc: absoluteUrl(`/success-stories/${story.slug}`, domain),
      lastmod: toSitemapDate(),
    });
  }

  for (const post of insights) {
    entries.push({
      loc: absoluteUrl(`/insights/${post.slug}`, domain),
      lastmod: toSitemapDate(post.date),
    });
  }

  for (const post of perspectives) {
    entries.push({
      loc: absoluteUrl(`/perspectives/${post.slug}`, domain),
      lastmod: toSitemapDate(post.date),
    });
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ""}
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  const feedItems = writing
    .map((post) => {
      const basePath = post.kind === "insight" ? "/insights" : "/perspectives";
      const url = absoluteUrl(`${basePath}/${post.slug}`, domain);
      return `    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822Date(post.date)}</pubDate>
      <description><![CDATA[${post.description}]]></description>
    </item>`;
    })
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.brandFull}</title>
    <link>${absoluteUrl("/", domain)}</link>
    <description>${siteConfig.seo.defaultDescription}</description>
    <language>en-us</language>
    <lastBuildDate>${toRfc822Date(new Date().toISOString())}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml", domain)}" rel="self" type="application/rss+xml" />
${feedItems}
  </channel>
</rss>
`;

  const robots = `# ${siteConfig.brandFull}
User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml", domain)}
`;

  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(publicDir, "feed.xml"), feed);
  fs.writeFileSync(path.join(publicDir, "robots.txt"), robots);

  console.log(`Wrote public/sitemap.xml (${entries.length} URLs)`);
  console.log(`Wrote public/feed.xml (${writing.length} items)`);
  console.log("Wrote public/robots.txt");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
