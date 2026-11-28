export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  date: string;
  role: string;
  type: "Strategy" | "Executed" | "Experiment";
  objective: string;
  description: string;
  businessContext: string;
  research: string;
  strategy: string;
  execution: string;
  channels: string[];
  metrics: { label: string; value: string }[];
  results: string;
  learnings: string;
  improvements: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "real-estate-lead-generation",
    title: "Real Estate Lead Generation",
    industry: "Real Estate",
    date: "June 2025",
    role: "Digital Marketing Lead",
    type: "Strategy",
    objective:
      "Generate qualified leads for property developers through targeted paid campaigns",
    description:
      "A multi-channel paid strategy for a Ranchi property developer that generated 247 qualified leads at ₹1,240 CPL across Meta and Google Search.",
    businessContext:
      "A property developer in Ranchi needed qualified leads for a new residential project. They had limited digital presence and relied primarily on traditional marketing channels.",
    research:
      "Audience analysis identifying 3 buyer segments (first-time homebuyers 25-35, upgrade buyers 35-45, investors). Competitor ad strategy analysis on Meta/Google. High-intent keyword research for search campaigns.",
    strategy:
      "Multi-channel approach combining Meta lead gen campaigns (interest-based audiences) with Google Search (high-intent keywords). Separate funnels per buyer segment with tailored messaging/creative.",
    execution:
      "Meta lead gen forms with qualifying questions. Google Search campaigns with location-specific ad groups. Landing pages with project galleries, floor plans, booking forms. CRM integration for lead routing to sales.",
    channels: [
      "Meta Ads (Lead Generation)",
      "Google Search",
      "Landing Page Optimization",
      "CRM Integration",
    ],
    metrics: [
      { label: "Leads Generated", value: "247" },
      { label: "Cost Per Lead", value: "₹1,240" },
      { label: "Lead → Site Visit", value: "18%" },
      { label: "Campaign Duration", value: "3 months" },
    ],
    results:
      "Generated 247 qualified leads over 3 months at ₹1,240 CPL. 18% converted to site visits. Sales team reported higher lead quality vs previous traditional efforts.",
    learnings:
      "Interest-based targeting on Meta worked for awareness; search captured high-intent buyers. Qualifying questions improved sales efficiency. Landing page load speed correlated with form completion.",
    improvements:
      "Server-side tracking for attribution. Video creative for Meta. Remarketing for non-converters.",
    tags: ["Real Estate", "Lead Generation", "Meta Ads", "Google Search"],
  },
  {
    slug: "social-media-lifestyle-brand",
    title: "Social Media Management for Lifestyle Brand",
    industry: "Lifestyle & Fashion",
    date: "August 2025",
    role: "Social Media Strategist",
    type: "Executed",
    objective:
      "Increase brand engagement and follower growth through consistent content strategy",
    description:
      "Grew a local lifestyle brand's Instagram from 2,300 to 4,850 followers (+111%) with engagement rate rising from 1.2% to 3.4% in 4 months.",
    businessContext:
      "Local lifestyle brand in Ranchi with 2,300 Instagram followers needed community engagement and foot traffic to physical store via social media.",
    research:
      "Content audit — inconsistent posting, 1.2% engagement, no content pillars. Competitor analysis + audience activity patterns. Top formats: Reels (3.8%), carousels (2.9%), static (1.1%).",
    strategy:
      "4 content pillars (product showcase, behind-the-scenes, customer stories, local lifestyle). Monthly calendar: 12 posts + 8 Reels. Community management: respond to all comments/DMs within 2 hours. UGC campaign with branded hashtag.",
    execution:
      "Content production/scheduling via Meta Business Suite. Daily community engagement. Monthly giveaways with local partners. Weekly performance tracking + content mix adjustments. In-store content capture coordination.",
    channels: [
      "Instagram (Feed + Reels + Stories)",
      "Facebook Page",
      "Google Business Profile",
    ],
    metrics: [
      { label: "Follower Growth", value: "2,300 → 4,850 (+111%)" },
      { label: "Engagement Rate", value: "1.2% → 3.4%" },
      { label: "Avg Reach/Post", value: "850 → 2,100" },
      { label: "UGC Submissions", value: "47" },
      { label: "Campaign Duration", value: "4 months" },
    ],
    results:
      "111% follower growth, 3.4% engagement rate, 2.1K avg reach, 47 UGC submissions. Store reported increased walk-ins mentioning Instagram.",
    learnings:
      "Consistency > perfection. Daily posting at optimal times drove algorithmic reach. Reels = primary growth driver. Community management built genuine relationships. UGC works with tangible incentives + clear guidelines.",
    improvements:
      "Professional photography for products. Instagram Ads for local targeting. Link-in-bio tool for conversion tracking.",
    tags: ["Social Media", "Instagram", "Content Strategy", "Community Management"],
  },
  {
    slug: "b2b-cold-outreach-experiment",
    title: "B2B Client Acquisition via Cold Outreach Experiment",
    industry: "Professional Services",
    date: "September 2025",
    role: "Marketing Coordinator",
    type: "Experiment",
    objective:
      "Test if personalized cold email outreach can generate qualified B2B meetings for professional services",
    description:
      "A/B tested cold outreach frameworks for B2B services — problem-first approach achieved 12% reply rate and 14 qualified meetings at ₹2,100 each.",
    businessContext:
      "Internal experiment to validate outbound lead generation as a service offering. Target: marketing agencies/consultancies in Tier-1 Indian cities, 10-50 employees.",
    research:
      "500-company prospect list via LinkedIn Sales Navigator + Apollo.io. Segmented by size, service offering, tech stack. Analyzed 50+ cold email templates. Personalization vectors: recent funding, new hires, content publications, tech stack changes.",
    strategy:
      "A/B test two approaches: (A) hyper-personalized first line + value prop, (B) problem-agitation-solution. 250 prospects/variant. 3-touch sequence over 10 days. Tracked open/reply/meeting rates.",
    execution:
      "Apollo.io for sequencing. Customized first-line personalization per prospect. A/B tested subject lines. Reply tracking + Calendly scheduling. Qualitative response documentation.",
    channels: [
      "Cold Email (Apollo.io)",
      "LinkedIn Connection Requests",
      "Calendly Scheduling",
    ],
    metrics: [
      { label: "Emails Sent", value: "500" },
      { label: "Open Rate", value: "42%" },
      { label: "Reply Rate (Variant A)", value: "8%" },
      { label: "Reply Rate (Variant B)", value: "12%" },
      { label: "Meetings Booked", value: "14" },
      { label: "Cost Per Meeting", value: "₹2,100" },
      { label: "Experiment Duration", value: "3 weeks" },
    ],
    results:
      "Variant B (problem-first) outperformed A: 12% vs 8% reply rate. 14 qualified meetings at ₹2,100/meeting. 6 progressed to discovery calls. Positive responses cited relevance + brevity.",
    learnings:
      "Problem-first framing > value-first for B2B services. Personalization at scale possible with good data. 3-touch optimal (4th touch diminishing returns). Reply quality > quantity: positive responses had specific service questions.",
    improvements:
      "Multi-channel (email + LinkedIn) sequences. Segment by company maturity. Template library for service verticals. Reply classification automation.",
    tags: ["B2B", "Cold Email", "Outbound", "Lead Generation"],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((cs) => cs.slug === slug);

export const getAllCaseStudies = () => caseStudies;