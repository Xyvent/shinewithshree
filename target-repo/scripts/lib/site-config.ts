/** Build-time mirror of src/config/site.ts — keep SEO defaults in sync. */
export const siteConfig = {
  name: "Shree Sharma",
  brandFull: "Shree Sharma | Shine With Shree",
  tagline: "Empowerment Catalyst",
  logoPath: "/brand-profile.png",
  seo: {
    defaultTitle: "Shree Sharma | Sales Leadership, Enterprise Strategy & Growth",
    defaultDescription:
      "Shree Sharma — empowerment catalyst and sales leader. Enterprise sales strategy, team conversion, MEDDIC & value-based selling, and leadership coaching across USA, UAE, and Europe. Shine With Shree.",
    twitterCard: "summary_large_image",
    personDescription:
      "Enterprise sales strategy, MEDDIC and value-based selling, leadership coaching across India, USA, UAE, and Europe.",
    jobTitle: "Sales leader & empowerment catalyst",
    homeOgDescription:
      "Helping leaders transform revenue and teams through high-impact sales strategy, qualification frameworks, and consultative selling. Book a conversation to elevate your sales motion.",
  },
  social: {
    linkedin: "https://linkedin.com/in/shinewithshree",
    instagram: "https://www.instagram.com/shinewithshree/",
    x: "https://x.com/shinewithshree",
    youtube: "https://www.youtube.com/@shinewithshree",
  },
  writing: {
    insightsLabel: "Insights",
    insightsDescription:
      "Long-form frameworks and strategy pieces on enterprise sales, qualification, and leadership.",
    perspectivesLabel: "Perspectives",
    perspectivesDescription:
      "Shorter field notes and quick takes from the front lines of complex deals.",
  },
  successStories: {
    title: "Success Stories",
    description:
      "Real engagements where strategy, discipline, and consultative selling moved the needle—from stalled cycles to closed wins.",
  },
} as const;

export function getSiteDomain(): string {
  const fromEnv = process.env.APP_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "https://www.shinewithshree.com";
}

export function absoluteUrl(path: string, domain = getSiteDomain()): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${domain}${normalized}`;
}
