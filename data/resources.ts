export type ResourceCategory = "Guides" | "Templates" | "Toolkits" | "Courses";

export type ResourceStatus = "available" | "coming-soon";

export interface ResourceItem {
  id: string;
  slug: string;
  title: string;
  category: ResourceCategory;
  format: string;
  summary: string;
  whatsInside: string[];
  price: number;
  priceFormatted: string;
  status: ResourceStatus;
}

/**
 * Digital resources, templates, guides, and products sold directly on folugboji.com
 * via Flutterwave v4.
 *
 * Contract-based offers (The Nigerian Business Growth Blueprint and individual
 * development services) are NOT sold here — they are invoiced only after signing
 * a written client agreement.
 *
 * To make a resource live for online checkout:
 *   1. Confirm the final NGN `price` and `priceFormatted`.
 *   2. Change `status` from "coming-soon" to "available".
 *   3. Configure FLW_CLIENT_ID, FLW_CLIENT_SECRET, and FLW_WEBHOOK_SECRET_HASH.
 */
export const RESOURCES: ResourceItem[] = [
  {
    id: "resource:website-readiness-checklist",
    slug: "website-readiness-checklist",
    title: "Nigerian Business Website Readiness Checklist",
    category: "Guides",
    format: "PDF Guide",
    summary:
      "A practical pre-launch checklist covering mobile speed, WhatsApp enquiry routing, trust signals, and local search essentials before spending on a website or ads.",
    whatsInside: [
      "Mobile usability and page-speed checklist for Nigerian networks",
      "Enquiry, booking and WhatsApp click-to-chat flow verification",
      "Essential pages, metadata and trust elements to prepare first",
    ],
    price: 0,
    priceFormatted: "Price TBA",
    status: "coming-soon",
  },
  {
    id: "resource:whatsapp-sales-follow-up-templates",
    slug: "whatsapp-sales-follow-up-templates",
    title: "WhatsApp Enquiry & Follow-Up Script Pack",
    category: "Templates",
    format: "Editable Template Pack",
    summary:
      "Ready-to-adapt reply, quote follow-up, and past-customer win-back messages designed to reduce dropped enquiries and keep conversations moving.",
    whatsInside: [
      "First-response templates with clear response-time standards",
      "Structured follow-up messages for unanswered quotes",
      "Post-purchase check-in and referral request scripts",
    ],
    price: 0,
    priceFormatted: "Price TBA",
    status: "coming-soon",
  },
  {
    id: "resource:customer-tracker-sheet",
    slug: "customer-tracker-sheet",
    title: "Small Business Customer & Sales Tracker",
    category: "Toolkits",
    format: "Spreadsheet Toolkit",
    summary:
      "A clean starter database for recording every buyer, purchase date, order value, and channel so you can measure baseline revenue and repeat orders accurately.",
    whatsInside: [
      "Customer and order log structured for daily entry",
      "Channel and repeat-purchase breakdown view",
      "Five-number weekly snapshot sheet",
    ],
    price: 0,
    priceFormatted: "Price TBA",
    status: "coming-soon",
  },
  {
    id: "resource:short-form-video-planner",
    slug: "short-form-video-planner",
    title: "50-Video Content Planner for Nigerian Businesses",
    category: "Templates",
    format: "Notion & Sheet Template",
    summary:
      "A structured planning board for batching short-form business videos (20 seconds or longer) around customer questions, trust-building, and offers.",
    whatsInside: [
      "Topic bank organised by awareness, trust, and offer stages",
      "Script outline template built for concise 20s+ videos",
      "Simple publishing tracker to stay consistent week after week",
    ],
    price: 0,
    priceFormatted: "Price TBA",
    status: "coming-soon",
  },
];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  "Guides",
  "Templates",
  "Toolkits",
  "Courses",
];

export function getAvailableResources(): ResourceItem[] {
  return RESOURCES.filter(
    (resource) => resource.status === "available" && resource.price > 0
  );
}

export function getResourceBySlug(slug: string): ResourceItem | undefined {
  return RESOURCES.find((resource) => resource.slug === slug);
}
