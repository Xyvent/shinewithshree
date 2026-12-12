/** Build-time mirror of src/config/site.ts — keep SEO defaults in sync. */
export const siteConfig = {
  name: "Shree Sharma",
  brandName: "Shine with Shree",
  brandFull: "Shree Sharma | Shine with Shree",
  tagline: "Business Growth & Marketing Consultant",
  logoPath: "/brand-profile.png",
  seo: {
    defaultTitle: "Shree Sharma | Business Growth & Marketing Consultant",
    defaultDescription:
      "Shree Sharma helps businesses win more customers through growth strategy, lead generation, marketing and personal branding. 15+ years in business growth, working with clients across industries worldwide.",
    twitterCard: "summary_large_image",
    personDescription:
      "Business growth and marketing consultant and keynote speaker: growth and go-to-market strategy, lead generation, performance marketing and personal branding.",
    jobTitle: "Business Growth & Marketing Consultant",
    homeOgDescription:
      "I help businesses win more customers. Growth strategy, lead generation, marketing and personal branding for founders and leadership teams. Book a free growth call.",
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

export function getSiteDomain(): string {
  const fromEnv = process.env.APP_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "https://www.shinewithshree.com";
}

export function absoluteUrl(path: string, domain = getSiteDomain()): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${domain}${normalized}`;
}
