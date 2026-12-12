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
  renderStaticPageBody,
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
    <meta name="theme-color" content="#FAF8F3" />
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

  const staticPages = [
    {
      routePath: "/services",
      title: "Services",
      description:
        "Growth and go-to-market strategy, lead generation and marketing, personal and founder branding, keynotes and workshops.",
      intro: "Strategy, marketing and branding that bring in customers.",
      sections: [
        {
          heading: "Services",
          items: [
            "Growth & go-to-market strategy",
            "Lead generation & marketing",
            "Personal & founder branding",
            "Keynotes & workshops",
          ],
        },
        { heading: "Ways to work together", items: ["Growth audit", "Project", "Ongoing advisory"] },
      ],
    },
    {
      routePath: "/about",
      title: "About Shree Sharma",
      description:
        "Shree Sharma has spent 15+ years helping companies win business. Today she helps founders and leadership teams grow, independently.",
      intro: "I've spent 15 years helping companies win business.",
      sections: [],
    },
    {
      routePath: "/speaking",
      title: "Speaking & workshops",
      description:
        "Keynotes and workshops on business growth, personal branding and leadership communication for conferences, leadership teams and sales teams.",
      intro: "Practical talks on growth, branding and leadership communication.",
      sections: [
        {
          heading: "Signature topics",
          items: [
            "Why the best business doesn't always win",
            "Personal branding for leaders",
            "Leadership communication & executive presence",
            "Being found in the age of AI search",
          ],
        },
      ],
    },
    {
      routePath: "/contact",
      title: "Contact",
      description:
        "Book a free 30-minute growth call with Shree Sharma, or send an enquiry about consulting, keynotes and workshops.",
      intro: "Let's talk about growing your business.",
      sections: [],
    },
  ];

  for (const page of staticPages) {
    routes.push({
      routePath: page.routePath,
      meta: {
        title: `${page.title} | ${siteConfig.name}`,
        description: page.description,
        path: page.routePath,
        type: "website",
      },
      bodyHtml: renderStaticPageBody({ title: page.title, intro: page.intro, sections: page.sections }),
      jsonLd: [buildPersonJsonLd()],
    });
  }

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
