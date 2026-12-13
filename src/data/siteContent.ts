/** Copy for the marketing pages (Home, Services, About, Speaking, Contact). */

export const stats = [
  { value: "15+", label: "years in business growth" },
  { value: "9", label: "countries of client work" },
  { value: "60+", label: "workshops delivered" },
  { value: "200+", label: "professionals coached" },
];

export const services = [
  {
    slug: "strategy",
    title: "Growth & go-to-market strategy",
    summary:
      "A clear plan for which markets to chase, how to position your offer and where your next customers come from.",
    audience: "For businesses with a good offer and an unclear plan to sell it.",
    items: [
      { title: "Positioning", text: "Who you serve, what you solve and why you win, in words buyers understand." },
      { title: "Go-to-market plan", text: "Target markets, channels, pricing story and a 90-day launch plan." },
      { title: "Sales story", text: "Pitch decks, proposals and messaging your team can use from day one." },
      { title: "Growth advisory", text: "A monthly advisor for founders and leadership teams." },
    ],
  },
  {
    slug: "marketing",
    title: "Lead generation & marketing",
    summary:
      "Performance marketing, SEO and AI-search visibility that bring a steady flow of the right buyers.",
    audience: "For businesses that need a steady flow of the right enquiries.",
    items: [
      { title: "Performance marketing", text: "Google, Meta and LinkedIn campaigns built around cost per lead, not clicks." },
      { title: "SEO & AI search", text: "Be found on Google and recommended by AI assistants." },
      { title: "Lead funnels", text: "Landing pages, lead magnets and follow-up that turn visits into calls." },
      { title: "Marketing audits", text: "Where your budget is leaking, and what to fix first." },
    ],
  },
  {
    slug: "branding",
    title: "Personal & founder branding",
    summary: "A profile, voice and content rhythm that make leaders visible and trusted in their market.",
    audience: "For leaders whose name should open doors for the business.",
    items: [
      { title: "LinkedIn profile rebuild", text: "Headline, About, experience and visuals aligned to one clear position." },
      { title: "Content strategy", text: "Pillars, a posting rhythm and post templates in your own voice." },
      { title: "Visual identity", text: "A simple personal brand system for posts, slides and your website." },
      { title: "Leadership communication", text: "Coaching for pitches, panels and executive presence." },
    ],
  },
] as const;

export const steps = [
  {
    label: "Step 1",
    title: "Position",
    text: "Clarify who you serve, what problem you solve and why you are the better choice. Everything else builds on this.",
  },
  {
    label: "Step 2",
    title: "Get visible",
    text: "Put that message in front of the right buyers through marketing, lead generation and the founder's own voice.",
  },
  {
    label: "Step 3",
    title: "Convert",
    text: "Turn interest into revenue with sharper pitches, proposals and a go-to-market plan your team can run.",
  },
];

export const industries = [
  "IT & software",
  "Manufacturing",
  "Product brands",
  "Professional services",
  "Healthcare",
  "Insurance & financial services",
  "Real estate",
];

export const engagements = [
  {
    title: "Growth audit",
    text: "A focused review of your positioning, marketing and pipeline, with a prioritised action plan.",
    duration: "2 to 3 weeks",
  },
  {
    title: "Project",
    text: "A defined piece of work: a go-to-market plan, a lead generation program or a founder brand rebuild.",
    duration: "6 to 12 weeks",
  },
  {
    title: "Ongoing advisory",
    text: "A monthly partnership with founders and leadership teams to keep growth on track.",
    duration: "Monthly",
  },
];

export const speakingTopics = [
  {
    format: "Keynote · 45 min",
    title: "Why the best business doesn't always win",
    text: "What 15 years of enterprise deals reveal about positioning, and how any business can use it to compete on value, not price.",
  },
  {
    format: "Workshop · half day",
    title: "Personal branding for leaders",
    text: "Build a clear professional story and a LinkedIn presence that attracts clients, partners and talent.",
  },
  {
    format: "Workshop · half or full day",
    title: "Leadership communication & executive presence",
    text: "Speak with clarity in boardrooms, pitches and town halls. Structure, storytelling and stakeholder management.",
  },
  {
    format: "Talk · 30 min",
    title: "Being found in the age of AI search",
    text: "How buyers now discover vendors through AI assistants, and what businesses should change in their marketing.",
  },
];

export const speakingFormats = ["Keynotes", "Panels & fireside chats", "In-house workshops", "Virtual sessions"];
export const speakingAudiences = [
  "Founders & business owners",
  "Leadership teams",
  "Sales & presales teams",
  "Industry associations",
];

export const career = [
  {
    years: "2026 – now",
    role: "Business Growth & Marketing Consultant",
    text: "Independent. Growth strategy, lead generation, marketing and personal branding for businesses worldwide.",
    current: true,
  },
  {
    years: "2021 – 2026",
    role: "Proposal & bid leadership",
    text: "Led large enterprise pursuits and shaped the story behind winning proposals.",
  },
  {
    years: "2013 – 2021",
    role: "Presales & solution consulting",
    text: "Turned client problems into clear offers for buyers in the USA, UAE, GCC, UK, Europe and India.",
  },
  {
    years: "2012 – 2013",
    role: "Business development",
    text: "Prospecting, outreach and first conversations with new clients.",
  },
];

export const values = [
  { title: "Plain language", text: "No jargon, no hype. If a buyer can't repeat your message, it isn't working." },
  { title: "Revenue first", text: "Likes and reach are a means. The goal is qualified conversations and closed business." },
  { title: "Your team, stronger", text: "I leave behind plans, templates and skills your people can keep using." },
];

export const contactInterests = [
  "Growth & go-to-market strategy",
  "Lead generation & marketing",
  "Personal & founder branding",
  "A keynote or workshop",
  "Not sure yet",
];
