export interface PillarComponentItem {
  slug: string;
  name: string;
  includes: string;
  standaloneValue: number;
  standaloneValueFormatted: string;
  whoItIsFor: string;
  deliverables: string[];
}

export interface Pillar {
  number: number;
  slug: string;
  name: string;
  shortName: string;
  /** Used in Section 11 intro sentence template: "[Pillar name] helps your business [outcome]. Here is what it includes and what each part is worth on its own." */
  introOutcome: string;
  purpose: string;
  clientPriceNote?: string;
  isFree?: boolean;
  totalValue: number;
  totalValueFormatted: string;
  seoKeywords: string[];
  metaDescription: string;
  components: PillarComponentItem[];
}

export interface IndividualService extends PillarComponentItem {
  pillarNumber: number;
  pillarSlug: string;
  pillarName: string;
  pillarShortName: string;
  isFreeInAssessment?: boolean;
  isFreeInBlueprint?: boolean;
}

export interface OutcomeItem {
  metric: string;
  label: string;
  detail: string;
}

export interface TimelinePhase {
  period: string;
  title: string;
  description: string;
}

export const BLUEPRINT = {
  name: "The Nigerian Business Growth Blueprint",
  subheading: "Make more money in 6 months or less.",
  coreBenefit:
    "You stop losing customers you already have and start getting new ones on a schedule, because the system does the work instead of you.",
  promise:
    "More sales, more customers and a stronger online presence, using technology.",
  duration: "6 months",

  package: {
    programmeFee: 800_000,
    programmeFeeFormatted: "₦800,000",
    adBudget: 500_000,
    adBudgetFormatted: "₦500,000",
    totalPackage: 1_300_000,
    totalPackageFormatted: "₦1,300,000",
    combinedStandaloneValue: 5_380_000,
    combinedStandaloneValueFormatted: "₦5,380,000",
    adBudgetNote:
      "The ad budget is never paid to Folugboji. It goes directly from the client to the advertising platforms.",
  },

  paymentSchedule: [
    {
      instalment: "Instalment 1",
      share: "70%",
      amount: 560_000,
      amountFormatted: "₦560,000",
      timing: "Day 1",
    },
    {
      instalment: "Instalment 2",
      share: "30%",
      amount: 240_000,
      amountFormatted: "₦240,000",
      timing: "Month 3",
    },
  ],

  outcomes: [
    {
      metric: "₦1,000,000",
      label: "Additional revenue",
      detail:
        "Over the six-month programme, measured against your three-month pre-programme baseline. Refunds and cancelled orders are excluded.",
    },
    {
      metric: "+5,000",
      label: "Followers",
      detail:
        "On one agreed platform. Genuine or campaign-attributed. Reported monthly, not guaranteed.",
    },
    {
      metric: "50 videos",
      label: "Short-form content",
      detail:
        "Each 20 seconds or longer, published on one agreed platform. Delivered regardless of client delay.",
    },
  ] satisfies OutcomeItem[],

  freeInclusions: [
    {
      title: "Free business assessment",
      description:
        "Free for every interested business, whether or not you proceed with the full programme.",
    },
    {
      title: "Growth report and recommendations",
      description:
        "Delivered after your assessment with ranked fixes and the top priorities for your business.",
    },
    {
      title: "Professional business website",
      description:
        "Included free within the full programme — mobile-first with enquiry, booking and WhatsApp routes.",
    },
  ],

  guarantee: {
    headline: "30-day extension at no extra professional fee",
    terms: [
      "The client attends four monthly review meetings.",
      "If additional revenue is not ₦1,000,000 within six months, the programme extends by 30 days at no extra professional fee.",
      "Followers and video count do not trigger the extension.",
      "Delays caused by the client are excluded from the revenue guarantee.",
    ],
    measurement: {
      baseline:
        "Average monthly revenue over the three months before the start, multiplied by six.",
      additionalRevenue:
        "Total actual revenue over the six months minus the six-month baseline.",
      example:
        "A business averaging ₦400,000 a month has a baseline of ₦2,400,000 and needs ₦3,400,000 in total revenue to meet the target.",
      exampleMonthlyAverage: 400_000,
      revenueTarget: 1_000_000,
    },
  },

  clientResponsibilities: [
    "Accurate business and revenue records, including the three months before the start.",
    "Product, service, pricing and visual materials, promptly.",
    "Approval of content and campaigns within the agreed timelines.",
    "Attendance at four monthly review meetings.",
    "Cooperation with agreed implementation work.",
  ],

  timeline: [
    {
      period: "Week 1",
      title: "Assessment, baseline & website launch",
      description:
        "Free assessment, records collected, baseline set, website live within the week.",
    },
    {
      period: "Week 2",
      title: "Digital foundations & growth plan",
      description:
        "Social pages, brand identity, tracking and reviews set up. Assessment report and growth plan delivered.",
    },
    {
      period: "Week 3",
      title: "Traffic & acquisition go live",
      description:
        "Posting and traffic begin. Acquisition launches: ads, lead capture, landing pages and follow-up.",
    },
    {
      period: "Weeks 3 to 26",
      title: "Content, retention & optimisation",
      description:
        "Content continues toward 50 videos. Retention and optimisation roll out alongside acquisition.",
    },
    {
      period: "End of each month",
      title: "Monthly review call",
      description: "Review call covering performance against targets. Four required.",
    },
    {
      period: "Month 6",
      title: "Revenue measured against baseline",
      description:
        "Revenue measured against the baseline. The 30-day extension applies if the target is missed.",
    },
  ] satisfies TimelinePhase[],
} as const;

export const PILLARS: Pillar[] = [
  {
    number: 1,
    slug: "business-assessment",
    name: "Business Assessment",
    shortName: "Business Assessment",
    introOutcome:
      "find the bottleneck, set the baseline, and see what to fix first",
    purpose:
      "Find the bottleneck, set the baseline, and show what to fix first.",
    clientPriceNote:
      "Price to the client: FREE — always, whether or not you proceed.",
    isFree: true,
    totalValue: 300_000,
    totalValueFormatted: "₦300,000",
    seoKeywords: [
      "Nigerian business growth",
      "free business assessment Nigeria",
      "grow my business in Nigeria",
      "Folugboji",
    ],
    metaDescription:
      "Pillar 1 of The Nigerian Business Growth Blueprint by Folugboji: a free business assessment (₦300,000 standalone value) to find bottlenecks and set your growth baseline.",
    components: [
      {
        slug: "operations-review",
        name: "Operations review",
        includes: "Map of how the business runs, with bottlenecks marked",
        standaloneValue: 75_000,
        standaloneValueFormatted: "₦75,000",
        whoItIsFor:
          "Solo founders and small business owners who want a clear diagram of daily workflows and where time or orders are slipping through the cracks.",
        deliverables: [
          "End-to-end map of how enquiries, orders and fulfilment currently run",
          "Clear callouts of operational delays and manual bottlenecks",
          "Practical recommendations on what to simplify first",
        ],
      },
      {
        slug: "digital-strength-review",
        name: "Digital strength review",
        includes: "Website, social pages, search presence and reviews scored",
        standaloneValue: 50_000,
        standaloneValueFormatted: "₦50,000",
        whoItIsFor:
          "Individuals and businesses who want an honest score of how trustworthy and discoverable they look online today.",
        deliverables: [
          "Audit of your existing website, mobile speed and enquiry flow",
          "Review of social profiles, search visibility and Google presence",
          "Scorecard highlighting quick wins that build buyer trust",
        ],
      },
      {
        slug: "customer-acquisition-and-retention-review",
        name: "Customer acquisition and retention review",
        includes: "Where enquiries and repeat customers come from",
        standaloneValue: 100_000,
        standaloneValueFormatted: "₦100,000",
        whoItIsFor:
          "Business owners who get sporadic sales and want to pinpoint where new leads drop off and why past buyers are not returning.",
        deliverables: [
          "Breakdown of current enquiry sources and conversion leaks",
          "Review of how past customers are followed up and retained",
          "Baseline metrics established for future growth tracking",
        ],
      },
      {
        slug: "growth-report-and-recommendations",
        name: "Growth report and recommendations",
        includes: "Ranked fixes with the top priorities",
        standaloneValue: 75_000,
        standaloneValueFormatted: "₦75,000",
        whoItIsFor:
          "Founders who want a plain-English action plan ordered by revenue impact rather than guesswork.",
        deliverables: [
          "Written growth report summarising every finding",
          "Ranked list of fixes from highest immediate impact downward",
          "Clear next-step roadmap you can implement yourself or with Folugboji",
        ],
      },
    ],
  },
  {
    number: 2,
    slug: "digital-presence-and-visibility",
    name: "Digital Presence and Visibility",
    shortName: "Digital Presence & Visibility",
    introOutcome:
      "build an online presence customers trust on first look and publish a steady stream of video content",
    purpose:
      "Give the business an online presence customers trust on first look, and a steady stream of video content.",
    clientPriceNote:
      "The professional business website (₦500,000 standalone value) is FREE within the full programme.",
    totalValue: 1_930_000,
    totalValueFormatted: "₦1,930,000",
    seoKeywords: [
      "business website Nigeria",
      "Google Business profile setup Nigeria",
      "short-form video content for business Nigeria",
      "Folugboji web developer",
    ],
    metaDescription:
      "Pillar 2 of The Nigerian Business Growth Blueprint by Folugboji: professional business website, 50 short-form videos, brand identity, reviews and performance tracking.",
    components: [
      {
        slug: "professional-business-website",
        name: "Professional business website",
        includes: "Mobile-first site with enquiry, booking and WhatsApp routes",
        standaloneValue: 500_000,
        standaloneValueFormatted: "₦500,000",
        whoItIsFor:
          "Individuals, consultants, creators and Nigerian businesses that need a fast, credible website built to turn mobile visitors into WhatsApp enquiries and bookings.",
        deliverables: [
          "Custom mobile-first website designed and developed to load fast on Nigerian networks",
          "Direct enquiry forms, booking flow and WhatsApp click-to-chat routes",
          "On-page SEO setup, clean navigation and domain deployment",
        ],
      },
      {
        slug: "social-media-page-setup",
        name: "Social media page setup",
        includes: "Bio, highlights and content pillars on one platform",
        standaloneValue: 50_000,
        standaloneValueFormatted: "₦50,000",
        whoItIsFor:
          "Individuals and businesses launching or cleaning up their primary social page so visitors immediately understand what they offer and how to buy.",
        deliverables: [
          "Clear bio positioning, contact buttons and link routing on one platform",
          "Structured highlights covering offers, FAQs and proof",
          "Defined content pillars so posting stays consistent and on-message",
        ],
      },
      {
        slug: "brand-identity-kit",
        name: "Brand identity kit",
        includes: "Logo direction, colours, fonts and templates",
        standaloneValue: 180_000,
        standaloneValueFormatted: "₦180,000",
        whoItIsFor:
          "Personal brands and businesses that want a cohesive visual look across their website, social media posts and client proposals.",
        deliverables: [
          "Logo direction and clean usage guidance",
          "Brand colour palette and typography pairings",
          "Reusable templates for posts, offers and announcements",
        ],
      },
      {
        slug: "50-short-form-videos",
        name: "50 short-form videos",
        includes:
          "20 seconds or longer, published on one platform (50 × ₦20,000)",
        standaloneValue: 1_000_000,
        standaloneValueFormatted: "₦1,000,000",
        whoItIsFor:
          "Individuals and brands that want a consistent, structured library of short-form video content published without scrambling for ideas every week.",
        deliverables: [
          "50 short-form videos, each 20 seconds or longer",
          "Consistent publishing schedule on one agreed platform",
          "Topics built around customer questions, offers and trust-building",
        ],
      },
      {
        slug: "reviews-and-reputation-system",
        name: "Reviews and reputation system",
        includes: "Review requests, response templates, review tracker",
        standaloneValue: 100_000,
        standaloneValueFormatted: "₦100,000",
        whoItIsFor:
          "Service providers and businesses that deliver great work but rarely collect or showcase Google and customer reviews systematically.",
        deliverables: [
          "Simple post-delivery review request messages and links",
          "Response templates for positive and critical feedback",
          "Lightweight tracker to monitor review growth over time",
        ],
      },
      {
        slug: "tracking-and-performance-dashboard",
        name: "Tracking and performance dashboard",
        includes: "Analytics, conversion tracking, live dashboard",
        standaloneValue: 100_000,
        standaloneValueFormatted: "₦100,000",
        whoItIsFor:
          "Individuals and businesses that already have a website or campaigns running but cannot see which pages or channels actually bring enquiries.",
        deliverables: [
          "Website analytics and conversion event tracking setup",
          "WhatsApp click, form submission and button tracking",
          "Live performance dashboard you can check anytime",
        ],
      },
    ],
  },
  {
    number: 3,
    slug: "customer-acquisition-and-sales",
    name: "Customer Acquisition and Sales",
    shortName: "Customer Acquisition & Sales",
    introOutcome: "bring in enquiries and turn them into paying customers",
    purpose: "Bring in enquiries and turn them into paying customers.",
    totalValue: 1_450_000,
    totalValueFormatted: "₦1,450,000",
    seoKeywords: [
      "lead capture for small business",
      "business growth Nigeria",
      "Nigerian business growth",
      "Folugboji",
    ],
    metaDescription:
      "Pillar 3 of The Nigerian Business Growth Blueprint by Folugboji: paid advertising management, lead capture system, campaign landing pages and sales follow-up pipeline.",
    components: [
      {
        slug: "paid-advertising-management",
        name: "Paid advertising management",
        includes:
          "Campaign setup and weekly reporting, 6 months (6 × ₦150,000). Ad budget paid separately.",
        standaloneValue: 900_000,
        standaloneValueFormatted: "₦900,000",
        whoItIsFor:
          "Individuals and businesses ready to run disciplined paid campaigns with clear weekly reporting while paying ad platforms directly.",
        deliverables: [
          "Campaign architecture, audience targeting and offer setup",
          "Ongoing campaign monitoring and adjustments across 6 months",
          "Weekly performance reports (ad spend paid directly to platforms)",
        ],
      },
      {
        slug: "lead-capture-system",
        name: "Lead capture system",
        includes: "Forms, WhatsApp capture, instant enquiry alerts",
        standaloneValue: 150_000,
        standaloneValueFormatted: "₦150,000",
        whoItIsFor:
          "Solo operators and small teams tired of losing potential buyers across DMs, missed calls and unmonitored website forms.",
        deliverables: [
          "High-conversion enquiry forms connected to your workflow",
          "Structured WhatsApp capture routing for fast conversations",
          "Instant enquiry alerts so no lead goes cold",
        ],
      },
      {
        slug: "landing-pages-and-offers",
        name: "Landing pages and offers",
        includes: "A dedicated page for each campaign offer",
        standaloneValue: 150_000,
        standaloneValueFormatted: "₦150,000",
        whoItIsFor:
          "Individuals launching a specific product, service, cohort or promotion who need a focused page built strictly to convert traffic.",
        deliverables: [
          "Dedicated campaign landing page engineered for speed and clarity",
          "Clear offer structure, pricing presentation and call to action",
          "Conversion tracking wired directly into your forms and WhatsApp",
        ],
      },
      {
        slug: "sales-follow-up-system",
        name: "Sales follow-up system",
        includes: "Enquiry pipeline with response-time standards",
        standaloneValue: 250_000,
        standaloneValueFormatted: "₦250,000",
        whoItIsFor:
          "Individuals and sales teams who get enquiries every week but lose deals because follow-ups are inconsistent or forgotten.",
        deliverables: [
          "Structured enquiry pipeline from first message to closed sale",
          "Clear response-time standards and follow-up scripts",
          "Status tracking so every open prospect has a next step",
        ],
      },
    ],
  },
  {
    number: 4,
    slug: "customer-retention",
    name: "Customer Retention",
    shortName: "Customer Retention",
    introOutcome: "keep past customers buying and bring in referrals",
    purpose: "Keep past customers buying and bring in referrals.",
    totalValue: 600_000,
    totalValueFormatted: "₦600,000",
    seoKeywords: [
      "customer retention system Nigeria",
      "CRM for small business Nigeria",
      "Nigerian business growth",
      "Folugboji",
    ],
    metaDescription:
      "Pillar 4 of The Nigerian Business Growth Blueprint by Folugboji: customer database, automated messages, repeat-purchase offers and tracked referral programme.",
    components: [
      {
        slug: "customer-database",
        name: "Customer database",
        includes: "Every buyer recorded with purchase date, value and channel",
        standaloneValue: 200_000,
        standaloneValueFormatted: "₦200,000",
        whoItIsFor:
          "Individuals and businesses whose customer records live scattered across chat logs, bank alerts and notebooks.",
        deliverables: [
          "Centralised, searchable customer database (CRM) built for daily use",
          "Purchase date, order value and acquisition channel logged per buyer",
          "Simple entry workflow so keeping records up to date takes seconds",
        ],
      },
      {
        slug: "automated-customer-messages",
        name: "Automated customer messages",
        includes: "Post-purchase, check-in and win-back sequences",
        standaloneValue: 150_000,
        standaloneValueFormatted: "₦150,000",
        whoItIsFor:
          "Busy founders and solo operators who want every buyer to receive timely follow-ups without remembering to message people manually.",
        deliverables: [
          "Post-purchase thank-you and onboarding message sequence",
          "Scheduled check-in messages to confirm satisfaction",
          "Win-back messages to re-engage quiet past customers",
        ],
      },
      {
        slug: "repeat-purchase-offers",
        name: "Repeat-purchase offers",
        includes: "Retention deals timed to the customer's buying cycle",
        standaloneValue: 100_000,
        standaloneValueFormatted: "₦100,000",
        whoItIsFor:
          "Businesses selling consumable, recurring or upgradeable products and services that want predictable repeat orders.",
        deliverables: [
          "Buying-cycle timing mapped for your core products or services",
          "Structured repeat-purchase offers that protect your margins",
          "Simple campaign templates ready to send on schedule",
        ],
      },
      {
        slug: "referral-and-loyalty-programme",
        name: "Referral and loyalty programme",
        includes: "Tracked referral codes and rewards",
        standaloneValue: 150_000,
        standaloneValueFormatted: "₦150,000",
        whoItIsFor:
          "Individuals and businesses that already get word-of-mouth recommendations and want to turn happy customers into a tracked referral channel.",
        deliverables: [
          "Referral reward rules designed around your unit economics",
          "Tracked referral codes and attribution log",
          "Customer-facing referral instructions and reward tracking",
        ],
      },
    ],
  },
  {
    number: 5,
    slug: "optimisation",
    name: "Optimisation",
    shortName: "Optimisation",
    introOutcome:
      "run smoothly as it grows and feed real numbers into the next cycle",
    purpose:
      "Make the business run well as it grows, and feed findings into the next cycle.",
    totalValue: 1_100_000,
    totalValueFormatted: "₦1,100,000",
    seoKeywords: [
      "business automation Nigeria",
      "business analytics dashboard Nigeria",
      "CRM for small business Nigeria",
      "Folugboji",
    ],
    metaDescription:
      "Pillar 5 of The Nigerian Business Growth Blueprint by Folugboji: business process mapping, workflow automation, software setup, analytics dashboard and system integrations.",
    components: [
      {
        slug: "business-process-mapping",
        name: "Business process mapping",
        includes: "Operations mapped, bottlenecks fixed, procedures written",
        standaloneValue: 150_000,
        standaloneValueFormatted: "₦150,000",
        whoItIsFor:
          "Founders whose business depends entirely on what is inside their head and who want repeatable procedures they or staff can follow.",
        deliverables: [
          "Visual map of core business processes from enquiry to delivery",
          "Bottlenecks identified and streamlined",
          "Clear written Standard Operating Procedures (SOPs)",
        ],
      },
      {
        slug: "workflow-automation",
        name: "Workflow automation",
        includes: "Reminders, lead alerts, follow-ups, daily sales summary",
        standaloneValue: 300_000,
        standaloneValueFormatted: "₦300,000",
        whoItIsFor:
          "Individuals and growing businesses wasting hours each week copying data, sending manual reminders or chasing daily sales figures.",
        deliverables: [
          "Automated reminders and instant lead notifications",
          "Automated follow-up triggers connected to your pipeline",
          "Automated daily sales summary delivered on schedule",
        ],
      },
      {
        slug: "tools-and-software-implementation",
        name: "Tools and software implementation",
        includes: "Booking, order or inventory system, set up and staff trained",
        standaloneValue: 250_000,
        standaloneValueFormatted: "₦250,000",
        whoItIsFor:
          "Individuals and businesses ready to replace messy spreadsheets and paper records with a properly configured booking, order or inventory tool.",
        deliverables: [
          "Tool selection and full configuration for bookings, orders or inventory",
          "Data migration and practical day-to-day setup",
          "Hands-on walkthrough and training for you or your staff",
        ],
      },
      {
        slug: "analytics-dashboard",
        name: "Analytics dashboard",
        includes: "Five headline numbers, updated weekly",
        standaloneValue: 200_000,
        standaloneValueFormatted: "₦200,000",
        whoItIsFor:
          "Business owners who want one clean screen showing weekly revenue, enquiries, conversion and repeat sales without digging through five apps.",
        deliverables: [
          "Custom dashboard centred on five headline business metrics",
          "Weekly update cadence connected to your sales and lead data",
          "Clear visual trends so decisions are based on real numbers",
        ],
      },
      {
        slug: "system-integrations",
        name: "System integrations",
        includes: "Website, CRM, WhatsApp and sales data connected",
        standaloneValue: 200_000,
        standaloneValueFormatted: "₦200,000",
        whoItIsFor:
          "Individuals and businesses using separate tools that do not talk to each other and want enquiries, CRM records, WhatsApp and sales synced automatically.",
        deliverables: [
          "Direct integration between your website, CRM, WhatsApp and sales logs",
          "Automated data syncing to eliminate duplicate manual entry",
          "Tested end-to-end reliability with documentation",
        ],
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const BLUEPRINT_FAQS: FaqItem[] = [
  {
    question:
      "Is the business assessment really free, even if I do not join the full programme?",
    answer:
      "Yes. Pillar 1 (Business Assessment) is free for every interested Nigerian business, whether or not you proceed with the six-month programme. You still receive the growth report and ranked recommendations.",
  },
  {
    question:
      "Why is the ₦500,000 advertising budget paid directly to the ad platforms instead of to Folugboji?",
    answer:
      "So you keep full ownership and visibility of your ad spend. Folugboji never handles your ad budget — you fund the advertising platforms directly, and we manage the campaigns and weekly reporting as part of the ₦800,000 programme fee.",
  },
  {
    question: "How does the 30-day revenue extension guarantee work?",
    answer:
      "Before Day 1, we set your six-month baseline using your average monthly revenue over the previous three months multiplied by six. If you attend four monthly review meetings and your additional revenue (excluding refunds, cancelled orders, and client-caused delays) does not reach ₦1,000,000 within six months, the programme extends by 30 days at no extra professional fee. Followers and video count do not trigger the extension.",
  },
  {
    question: "What if my business already has a website?",
    answer:
      "During the free assessment we score your current site. If it is slow, hard to use on mobile, or missing enquiry, booking and WhatsApp routes, we rebuild or upgrade it within Week 1 — included free inside the full programme.",
  },
  {
    question:
      "Can I order just one service instead of committing to the full six-month Blueprint?",
    answer:
      "Yes. Every single one of the 23 components across the five pillars is available as an individual standalone service on the Services page. If you need three or more components, the full Blueprint (₦800,000 programme fee vs ₦5,380,000 combined standalone value) usually gives far better value.",
  },
  {
    question: "How is the ₦800,000 programme fee paid?",
    answer:
      "After signing your written client agreement, it is invoiced in two instalments paid directly to Folugboji: ₦560,000 (70%) on Day 1 to launch your baseline, website, and digital setup, and ₦240,000 (30%) at Month 3.",
  },
  {
    question:
      "What happens if I am busy and delay sending materials or approvals?",
    answer:
      "The 50 short-form videos are delivered on schedule regardless of client delay. However, delays caused by the client in providing records, product materials, or campaign approvals are excluded from the six-month revenue guarantee.",
  },
];

export function getPillarBySlug(slug: string): Pillar | undefined {
  return PILLARS.find((pillar) => pillar.slug === slug);
}

export function getAllServices(): IndividualService[] {
  return PILLARS.flatMap((pillar) =>
    pillar.components.map((component) => ({
      ...component,
      pillarNumber: pillar.number,
      pillarSlug: pillar.slug,
      pillarName: pillar.name,
      pillarShortName: pillar.shortName,
      isFreeInAssessment: pillar.isFree,
      isFreeInBlueprint: component.slug === "professional-business-website",
    }))
  );
}

export function getServiceBySlug(slug: string): IndividualService | undefined {
  return getAllServices().find((service) => service.slug === slug);
}

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}
