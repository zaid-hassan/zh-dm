export type Insight = {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  description: string;
  tags: string[];
  keyPoints: string[];
  content: string;
};

export const insights: Insight[] = [
  {
    slug: "why-businesses-should-understand-marketing-before-ads",
    title: "Why Businesses Should Understand Marketing Before Spending on Ads",
    date: "October 15, 2025",
    readingTime: "6 min",
    description:
      "Most businesses jump straight to paid ads without understanding their customers, messaging, or funnel. Here is why that approach wastes budget and what to do instead.",
    tags: ["Strategy", "Paid Ads", "Marketing Fundamentals", "Small Business"],
    keyPoints: [
      "Businesses often can't answer: Who is the customer? What problem do we solve? Why choose us? What happens after the click?",
      "Running ads without answers = buying a megaphone before deciding what to say",
      "Typical pattern: Launch ads → get clicks → poor enquiries → blame platform → increase budget → same result",
      "Foundation first: customer clarity, messaging, funnel, then amplify with ads",
    ],
    content: `
## The Megaphone Problem

Most businesses approach marketing backwards. They hear "Facebook ads work" or "Google ads scale" and immediately open their wallet. But running ads without a foundation is like buying a megaphone before deciding what to say.

### The Questions You Must Answer First

Before spending a single rupee on paid media, you need clarity on four fundamentals:

**1. Who is the customer?**
Not "everyone." Not "people who need X." Be specific: demographics, psychographics, behaviors, pain points, where they spend time online.

**2. What problem do we solve?**
Not features. The actual problem. The gap between where they are and where they want to be. The emotional and functional pain.

**3. Why choose us?**
Your unique value proposition. Not "we're the best." Specific differentiation: speed, expertise, methodology, price point, specialization, guarantee.

**4. What happens after the click?**
The funnel. Landing page → form → qualification → call → proposal → close. Every step measured. Every leak identified.

### The Typical Failure Pattern

\`\`\`
Launch ads → Get clicks → Poor enquiries → Blame platform → Increase budget → Same result
\`\`\`

This cycle burns budget and morale. The platform isn't broken — the foundation is missing.

### Foundation First, Amplify Second

**Phase 1: Clarity (Week 1-2)**
- Customer interviews (5-10 minimum)
- Competitive positioning map
- Value prop statement (one sentence)
- Funnel sketch with conversion assumptions

**Phase 2: Messaging (Week 2-3)**
- Headlines for each audience segment
- Ad copy variations (problem-focused, benefit-focused, social proof)
- Landing page wireframe with clear CTA
- Lead magnet or offer definition

**Phase 3: Technical Setup (Week 3-4)**
- Pixel/tracking implementation
- CRM integration with lead routing
- UTM structure for attribution
- Conversion events defined

**Phase 4: Test & Scale (Month 2+)**
- Start with ₹500-1,000/day test budget
- One platform, one audience, one offer
- Measure: CPL, lead quality, sales velocity
- Scale winners, kill losers

### The ROI of Doing It Right

Businesses that nail foundations before ads typically see:
- 40-60% lower CPL
- 2-3x higher lead-to-close rate
- Shorter sales cycles
- Predictable, scalable acquisition

### Start Here

This week: Pick up the phone. Call 5 recent customers. Ask:
- "What almost stopped you from buying?"
- "What made you choose us over alternatives?"
- "How would you describe what we do to a peer?"

Write down their exact words. That's your messaging. That's your audience. That's your foundation.

Then — and only then — open the ads manager.
`,
  },
  {
    slug: "meta-ads-vs-google-ads-for-lead-generation",
    title: "Meta Ads vs Google Ads for Lead Generation: When to Use Each",
    date: "October 22, 2025",
    readingTime: "5 min",
    description:
      "Meta and Google serve different intent stages. Understanding the difference saves budget and improves lead quality. A practical framework for choosing.",
    tags: ["Meta Ads", "Google Ads", "Lead Generation", "Paid Media"],
    keyPoints: [
      "Google Search = High intent (actively searching: 'property developers Ranchi 2BHK')",
      "Meta = Discovery/awareness (scrolling feed, not looking but in target audience)",
      "Google wins for: High-ticket considered purchases (real estate, B2B, expensive courses), immediate need services (emergency repair), branded searches",
      "Meta wins for: New categories/unknown solutions, visual/emotional products, broad awareness, retargeting",
      "Framework: Map customer journey stage → choose platform → measure correct metrics",
    ],
    content: `
## The Intent Gap

The biggest mistake in lead generation: treating Meta and Google as interchangeable. They're not. They capture fundamentally different moments in the buyer journey.

### Google Search = High Intent

Someone types "property developers Ranchi 2BHK" — they're **actively looking**. They have a problem, they know it, they're seeking a solution *right now*.

**Google wins for:**
- High-ticket considered purchases (real estate, B2B software, expensive courses)
- Immediate need services (emergency repair, urgent legal, medical)
- Branded searches (they know you, they're verifying)
- Local service businesses (plumber near me, dentist in Koramangala)

**Metrics that matter:** Cost per lead, lead quality score, cost per acquisition, ROAS.

### Meta = Discovery & Awareness

Someone scrolls Instagram. They're not looking for a 2BHK. But they *match your ICP* — 30, married, browsing real estate pages, income signals present.

**Meta wins for:**
- New categories / unknown solutions (nobody searches for what they don't know exists)
- Visual/emotional products (fashion, home decor, travel, lifestyle)
- Broad awareness (top of funnel, brand building)
- Retargeting (people who visited but didn't convert)
- B2B: targeting by job title, company size, interests

**Metrics that matter:** CPL, hook rate, hold rate, cost per qualified lead, pipeline generated.

### The Decision Framework

| Customer Journey Stage | Platform | Why |
|---|---|---|
| Unaware (problem exists, no solution known) | Meta | Create demand, educate |
| Problem Aware (knows problem, researching) | Both | Google for searchers, Meta for content |
| Solution Aware (evaluating options) | Google | High intent comparison searches |
| Product Aware (knows you, deciding) | Both | Google for branded, Meta for retargeting |
| Most Aware (ready to buy) | Google | Direct conversion intent |

### Practical Rules of Thumb

**Start with Google Search if:**
- Average deal value > ₹50K
- Sales cycle > 2 weeks
- People actively search your category
- You have clear keyword volume

**Start with Meta if:**
- New product/category (low search volume)
- Visual/emotional purchase driver
- Deal value < ₹50K, high volume
- Need brand awareness + leads simultaneously
- B2B: targeting specific roles/industries

**Run both when:**
- Budget allows (₹1L+/month)
- Full funnel coverage needed
- Retargeting Google visitors on Meta
- Testing creative on Meta, capturing demand on Google

### Measurement Trap

Don't compare CPL across platforms directly. A ₹500 CPL from Google Search (high intent) often outperforms a ₹200 CPL from Meta (lower intent) on revenue.

Track: **Lead → Qualified → Meeting → Proposal → Close** per channel.

### My Default Recommendation

**Month 1:** Google Search only. Capture existing demand. Prove unit economics.
**Month 2:** Add Meta retargeting (Google visitors).
**Month 3:** Add Meta prospecting if economics work.

This sequence minimizes waste and maximizes learning.
`,
  },
  {
    slug: "why-leads-dont-become-customers",
    title: "Why Leads Don't Always Become Customers: The Gap Between Enquiry and Revenue",
    date: "October 29, 2025",
    readingTime: "5 min",
    description:
      "Generating leads is only half the battle. The real work starts after the form submit. Understanding the lead-to-customer gap separates marketing activity from business growth.",
    tags: ["Lead Generation", "Sales Funnel", "Conversion", "Business Growth"],
    keyPoints: [
      "Client case: 50 leads → 38 valid numbers → 31 answered → 18 site visits → 6 offers → 2 closed",
      "Leads weren't bad — funnel leaked at every post-marketing stage",
      "Stage 1 (Form→Contact): 24% loss — fake numbers, email bounces, no response after 3 attempts",
      "Stage 2 (Contact→Qualification): 18% loss — not decision maker, budget mismatch, timeline too far out",
      "Stage 3 (Qualification→Visit): 42% loss — no-shows, ghosting, lost interest",
      "Stage 4 (Visit→Offer): 67% loss — price objections, competitor comparison, internal delays",
      "Stage 5 (Offer→Close): 67% loss — negotiation stalls, approval chains, timing",
      "Marketing owns lead gen; business owns conversion. Alignment needed.",
    ],
    content: `
## The Uncomfortable Truth

You hit your lead target. CPL looks great. Volume is up. But revenue? Flat.

Sound familiar?

### A Real Client Funnel

\`\`\`
50 leads generated
    ↓
38 valid phone numbers (24% loss)
    ↓
31 answered calls (18% loss)
    ↓
18 site visits scheduled (42% loss)
    ↓
6 offers made (67% loss)
    ↓
2 deals closed (67% loss)
\`\`\`

**4% overall conversion.** Not because leads were bad. Because the post-marketing funnel leaked at every stage.

### Stage-by-Stage Breakdown

#### Stage 1: Form → Contact (24% loss)
**What happened:** Fake numbers, email bounces, no response after 3 call attempts.

**Fixes:**
- Phone validation on form (Twilio/Numverify)
- Auto-SMS with booking link immediately after submit
- Callback request option (they choose time)
- Lead routing to sales within 5 minutes (not hours)

#### Stage 2: Contact → Qualification (18% loss)
**What happened:** Not decision maker, budget mismatch, timeline too far out (6+ months).

**Fixes:**
- Qualifying questions on form (budget, timeline, role)
- Pre-call discovery questionnaire
- Sales scripts with disqualification criteria
- "Not ready" nurture sequence (don't discard — educate)

#### Stage 3: Qualification → Visit/Meeting (42% loss)
**What happened:** No-shows, ghosting, lost interest between call and meeting.

**Fixes:**
- Calendar booking *during* qualification call (Calendly/HubSpot)
- SMS + email reminders: 24hr, 2hr, 15min
- Video confirmation from assigned rep
- "No-show" automation: reschedule link + value reminder

#### Stage 4: Visit → Offer (67% loss)
**What happened:** Price objections, competitor comparison, internal delays.

**Fixes:**
- Pricing transparency earlier (website, PDF, call)
- Competitive comparison sheet (honest, not bashing)
- Decision-maker identification *before* site visit
- Proposal template ready to send within 2 hours

#### Stage 5: Offer → Close (67% loss)
**What happened:** Negotiation stalls, approval chains, timing.

**Fixes:**
- Approval process mapped during discovery
- Decision criteria documented upfront
- Expiry dates on proposals (creates urgency)
- Legal/finance pre-alignment for enterprise deals

### The Alignment Problem

**Marketing owns:** Lead generation, CPL, lead volume, lead quality score.

**Sales/Business owns:** Contact rate, qualification rate, show rate, close rate, revenue.

**The gap:** Marketing celebrates 50 leads. Sales drowns in 50 unqualified calls. Nobody owns the *transition*.

### Fix the Handoff

**1. Shared Definitions**
- What is a "qualified lead"? (MQL vs SQL criteria)
- What data must marketing capture?
- What feedback does sales give marketing?

**2. Weekly Revenue Review (not lead review)**
- Pipeline by source
- Stage conversion rates
- Time in stage
- Blockers per deal

**3. Closed-Loop Attribution**
- Every closed deal traced to source
- Revenue per channel, not leads per channel
- Marketing optimizes for revenue, not CPL

### The Metric That Matters

Stop reporting: "We generated 200 leads this month."

Start reporting: "Marketing sourced ₹12L in pipeline at ₹1,500 CPL. Sales converted 18% to revenue."

### Your Audit This Week

Map your funnel. Every stage. Every conversion rate. Every drop-off reason.

Then ask: **Which stage, if improved by 20%, impacts revenue most?**

Fix that one. Then the next.

Marketing gets them to the door. Business gets them through it. Both need to own the threshold.
`,
  },
];

export const getInsight = (slug: string) =>
  insights.find((i) => i.slug === slug);

export const getAllInsights = () => insights;
export const getInsights = () => insights;