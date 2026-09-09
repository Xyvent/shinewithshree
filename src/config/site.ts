const DEFAULT_DOMAIN = "https://www.shinewithshree.com";

function resolveSiteDomain(): string {
  const fromEnv = import.meta.env.VITE_APP_URL as string | undefined;
  if (fromEnv?.trim()) return fromEnv.trim().replace(/\/$/, "");
  return DEFAULT_DOMAIN;
}

export const siteConfig = {
  name: "Shree Sharma",
  brandWordmark: ["SHREE", "SHARMA"] as const,
  brandFull: "Shree Sharma | Shine With Shree",
  tagline: "Empowerment Catalyst",
  domain: resolveSiteDomain(),
  email: "shinewithshree@gmail.com",
  phone: "+91 98934 23395",
  logoPath: "/brand-profile.png",
  seo: {
    defaultTitle: "Shree Sharma | Sales Leadership, Enterprise Strategy & Growth",
    defaultDescription:
      "Shree Sharma — empowerment catalyst and sales leader. Enterprise sales strategy, team conversion, MEDDIC & value-based selling, and leadership coaching across USA, UAE, and Europe. Shine With Shree.",
    homeOgDescription:
      "Helping leaders transform revenue and teams through high-impact sales strategy, qualification frameworks, and consultative selling. Book a conversation to elevate your sales motion.",
    twitterCard: "summary_large_image" as const,
    personDescription:
      "Enterprise sales strategy, MEDDIC and value-based selling, leadership coaching across India, USA, UAE, and Europe.",
    jobTitle: "Sales leader & empowerment catalyst",
  },
  social: {
    linkedin: "https://linkedin.com/in/shinewithshree",
    instagram: "https://www.instagram.com/shinewithshree/",
    x: "https://x.com/shinewithshree",
    youtube: "https://www.youtube.com/@shinewithshree",
  },
  footer: {
    copyright: "© 2026 SHREE SHARMA. DESIGNED FOR EMPOWERMENT.",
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

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.domain}${normalized}`;
}
