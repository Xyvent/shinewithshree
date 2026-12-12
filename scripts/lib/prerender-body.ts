import type { ContentPost } from "./content.js";
import { markdownToHtml } from "./markdown.js";
import { siteConfig } from "./site-config.js";
import type { SuccessStorySeo } from "./success-stories.js";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function articleShell(params: {
  backLabel: string;
  backPath: string;
  title: string;
  description?: string;
  tag?: string;
  date?: string;
  bodyHtml: string;
}): string {
  const metaLine = [params.tag, params.date ? formatDate(params.date) : null].filter(Boolean).join(" · ");

  return `<main class="prerender-shell">
  <article>
    <header>
      <p><a href="${params.backPath}">${escapeHtml(params.backLabel)}</a></p>
      ${metaLine ? `<p>${escapeHtml(metaLine)}</p>` : ""}
      <h1>${escapeHtml(params.title)}</h1>
      ${params.description ? `<p>${escapeHtml(params.description)}</p>` : ""}
    </header>
    <div class="content-prose">${params.bodyHtml}</div>
  </article>
</main>`;
}

export function renderHomeBody(): string {
  return `<main class="prerender-shell">
  <section>
    <p>${siteConfig.tagline}</p>
    <h1>I help businesses win more customers.</h1>
    <p>Growth strategy, lead generation, marketing and personal branding for founders and leadership teams, in any industry and anywhere in the world.</p>
    <nav aria-label="Primary">
      <ul>
        <li><a href="/services">Services</a></li>
        <li><a href="/speaking">Speaking</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/insights">Insights</a></li>
        <li><a href="/contact">Book a growth call</a></li>
      </ul>
    </nav>
  </section>
</main>`;
}

/** Plain, crawlable body for a marketing page (Services, About, Speaking, Contact). */
export function renderStaticPageBody(params: { title: string; intro: string; sections?: Array<{ heading: string; items: string[] }> }): string {
  const sections = (params.sections ?? [])
    .map(
      (section) => `<section>
      <h2>${escapeHtml(section.heading)}</h2>
      <ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </section>`,
    )
    .join("\n");

  return `<main class="prerender-shell">
  <header>
    <h1>${escapeHtml(params.title)}</h1>
    <p>${escapeHtml(params.intro)}</p>
  </header>
  ${sections}
  <p><a href="/contact">Book a growth call</a></p>
</main>`;
}

export function renderListingBody(params: {
  title: string;
  description: string;
  items: Array<{ href: string; title: string; description: string; date?: string; tag?: string }>;
}): string {
  const items = params.items
    .map(
      (item) => `<li>
      <article>
        <h2><a href="${item.href}">${escapeHtml(item.title)}</a></h2>
        ${item.tag ? `<p>${escapeHtml(item.tag)}</p>` : ""}
        ${item.date ? `<p><time datetime="${item.date}">${formatDate(item.date)}</time></p>` : ""}
        <p>${escapeHtml(item.description)}</p>
      </article>
    </li>`,
    )
    .join("\n");

  return `<main class="prerender-shell">
  <header>
    <h1>${escapeHtml(params.title)}</h1>
    <p>${escapeHtml(params.description)}</p>
  </header>
  <ul>${items}</ul>
</main>`;
}

export function renderContentPostBody(post: ContentPost, backLabel: string, backPath: string): string {
  return articleShell({
    backLabel,
    backPath,
    title: post.title,
    description: post.description,
    tag: post.tag,
    date: post.date,
    bodyHtml: markdownToHtml(post.body),
  });
}

export function renderSuccessStoryBody(story: SuccessStorySeo): string {
  const sections = story.sections
    .map((section) => {
      const label = (section.kicker ?? section.title).toUpperCase();
      const paragraphs = section.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n");
      const bullets = section.bullets?.length
        ? `<ul>${section.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
        : "";
      const after = section.paragraphsAfterBullets?.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n") ?? "";

      return `<section>
        <h2>${escapeHtml(label)}</h2>
        ${paragraphs}
        ${bullets}
        ${after}
      </section>`;
    })
    .join("\n");

  return `<main class="prerender-shell">
  <article>
    <header>
      <p><a href="/success-stories">All success stories</a></p>
      <p>${escapeHtml(story.tag)}</p>
      <h1>${escapeHtml(story.title)}</h1>
      <p>${escapeHtml(story.subtitle)}</p>
    </header>
    ${sections}
  </article>
</main>`;
}

export function contentPostMeta(post: ContentPost, basePath: "/insights" | "/perspectives") {
  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    path: `${basePath}/${post.slug}`,
    image: post.heroImage,
    type: "article" as const,
    publishedTime: post.date,
    imageAlt: post.title,
  };
}

export function listingHref(basePath: string, slug: string): string {
  return `${basePath}/${slug}`;
}
