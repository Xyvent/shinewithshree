import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadPublishedContent } from "./lib/content.js";
import {
  buildArticleJsonLd,
  buildHeadMeta,
  buildJsonLdScript,
  buildPersonJsonLd,
  type PageMetaInput,
} from "./lib/seo-meta.js";
import {
  contentPostMeta,
  listingHref,
  renderContentPostBody,
  renderHomeBody,
  renderListingBody,
  renderSuccessStoryBody,
} from "./lib/prerender-body.js";
import { getSiteDomain, siteConfig } from "./lib/site-config.js";
import { loadSuccessStories } from "./lib/success-stories.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");

type PrerenderRoute = {
  routePath: string;
  meta: PageMetaInput;
  bodyHtml: string;
  jsonLd?: string[];
};

function readTemplate(): string {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found — run vite build before prerender");
  }
  return fs.readFileSync(templatePath, "utf-8");
}

function injectHtml(template: string, meta: PageMetaInput, bodyHtml: string, jsonLd: string[]): string {
  const headMeta = buildHeadMeta(meta, getSiteDomain());
  const jsonLdScripts = jsonLd.map(buildJsonLdScript).join("\n    ");
  const cssMatch = template.match(/<link rel="stylesheet"[^>]+>/);
  const scriptMatch = template.match(/<script type="module"[^>]+><\/script>/);
  const css = cssMatch?.[0] ?? "";
  const script = scriptMatch?.[0] ?? "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${headMeta}
    <meta name="theme-color" content="#0F172A" />
    <link rel="icon" type="image/png" href="/brand-profile.png" />
    <link rel="apple-touch-icon" href="/brand-profile.png" />
    ${css}
    ${jsonLdScripts}
  </head>
  <body>
    <div id="root">${bodyHtml}</div>
    ${script}
  </body>
</html>`;
}

function writeRoute(routePath: string, html: string) {
  const normalized = routePath === "/" ? distDir : path.join(distDir, routePath);
  fs.mkdirSync(normalized, { recursive: true });
  fs.writeFileSync(path.join(normalized, "index.html"), html);
}

async function main() {
  const template = readTemplate();
  const { insights, perspectives } = loadPublishedContent(root);
  const stories = await loadSuccessStories(root);
  const routes: PrerenderRoute[] = [];

  routes.push({
    routePath: "/",
    meta: {
      title: siteConfig.seo.defaultTitle,
      description: siteConfig.seo.homeOgDescription,
      path: "/",
      type: "website",
      imageAlt: `${siteConfig.name} — ${siteConfig.seo.jobTitle}`,
    },
    bodyHtml: renderHomeBody(),
    jsonLd: [buildPersonJsonLd()],
  });

  routes.push({
    routePath: "/insights",
    meta: {
      title: `${siteConfig.writing.insightsLabel} | ${siteConfig.name}`,
      description: siteConfig.writing.insightsDescription,
      path: "/insights",
    },
    bodyHtml: renderListingBody({
      title: siteConfig.writing.insightsLabel,
      description: siteConfig.writing.insightsDescription,
      items: insights.map((post) => ({
        href: listingHref("/insights", post.slug),
        title: post.title,
        description: post.description,
        date: post.date,
        tag: post.tag,
      })),
    }),
    jsonLd: [buildPersonJsonLd()],
  });

  routes.push({
    routePath: "/perspectives",
    meta: {
      title: `${siteConfig.writing.perspectivesLabel} | ${siteConfig.name}`,
      description: siteConfig.writing.perspectivesDescription,
      path: "/perspectives",
    },
    bodyHtml: renderListingBody({
      title: siteConfig.writing.perspectivesLabel,
      description: siteConfig.writing.perspectivesDescription,
      items: perspectives.map((post) => ({
        href: listingHref("/perspectives", post.slug),
        title: post.title,
        description: post.description,
        date: post.date,
        tag: post.tag,
      })),
    }),
    jsonLd: [buildPersonJsonLd()],
  });

  routes.push({
    routePath: "/success-stories",
    meta: {
      title: `${siteConfig.successStories.title} | ${siteConfig.name}`,
      description: siteConfig.successStories.description,
      path: "/success-stories",
    },
    bodyHtml: renderListingBody({
      title: siteConfig.successStories.title,
      description: siteConfig.successStories.description,
      items: stories.map((story) => ({
        href: listingHref("/success-stories", story.slug),
        title: story.title,
        description: story.subtitle,
        tag: story.tag,
      })),
    }),
    jsonLd: [buildPersonJsonLd()],
  });

  for (const post of insights) {
    const meta = contentPostMeta(post, "/insights");
    routes.push({
      routePath: `/insights/${post.slug}`,
      meta,
      bodyHtml: renderContentPostBody(post, "All insights", "/insights"),
      jsonLd: [buildArticleJsonLd(meta), buildPersonJsonLd()],
    });
  }

  for (const post of perspectives) {
    const meta = contentPostMeta(post, "/perspectives");
    routes.push({
      routePath: `/perspectives/${post.slug}`,
      meta,
      bodyHtml: renderContentPostBody(post, "All perspectives", "/perspectives"),
      jsonLd: [buildArticleJsonLd(meta), buildPersonJsonLd()],
    });
  }

  for (const story of stories) {
    const meta: PageMetaInput = {
      title: `${story.title} | ${siteConfig.name}`,
      description: story.subtitle,
      path: `/success-stories/${story.slug}`,
      type: "article",
      imageAlt: story.title,
    };

    routes.push({
      routePath: `/success-stories/${story.slug}`,
      meta,
      bodyHtml: renderSuccessStoryBody(story),
      jsonLd: [buildArticleJsonLd(meta), buildPersonJsonLd()],
    });
  }

  for (const route of routes) {
    const html = injectHtml(template, route.meta, route.bodyHtml, route.jsonLd ?? []);
    writeRoute(route.routePath, html);
  }

  console.log(`Prerendered ${routes.length} routes into dist/`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
