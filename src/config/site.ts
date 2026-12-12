const DEFAULT_DOMAIN = "https://www.shinewithshree.com";

function resolveSiteDomain(): string {
  const fromEnv = import.meta.env.VITE_APP_URL as string | undefined;
  if (fromEnv?.trim()) return fromEnv.trim().replace(/\/$/, "");
  return DEFAULT_DOMAIN;
}

export const siteConfig = {
  name: "Shree Sharma",
  brandWordmark: ["SHREE", "SHARMA"] as const,
  brandName: "Shine with Shree",
  brandFull: "Shree Sharma | Shine with Shree",
  tagline: "Business Growth & Marketing Consultant",
  domain: resolveSiteDomain(),
  email: "shinewithshree@gmail.com",
  phone: "+91 98934 23395",
  logoPath: "/brand-profile.png",
  seo: {
    defaultTitle: "Shree Sharma | Business Growth & Marketing Consultant",
    defaultDescription:
      "Shree Sharma helps businesses win more customers through growth strategy, lead generation, marketing and personal branding. 15+ years in business growth, working with clients across industries worldwide.",
    homeOgDescription:
      "I help businesses win more customers. Growth strategy, lead generation, marketing and personal branding for founders and leadership teams. Book a free growth call.",
    twitterCard: "summary_large_image" as const,
    personDescription:
      "Business growth and marketing consultant and keynote speaker: growth and go-to-market strategy, lead generation, performance marketing and personal branding.",
    jobTitle: "Business Growth & Marketing Consultant",
  },
  social: {
    linkedin: "https://linkedin.com/in/shinewithshree",
    instagram: "https://www.instagram.com/shinewithshree/",
    x: "https://x.com/shinewithshree",
    youtube: "https://www.youtube.com/@shinewithshree",
  },
  footer: {
    copyright: "© 2026 Shree Sharma. All rights reserved.",
  },
  writing: {
    insightsLabel: "Insights",
    insightsDescription:
      "Practical articles on business growth, marketing, positioning and personal branding.",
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
