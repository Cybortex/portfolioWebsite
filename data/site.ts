export const SITE = {
  brandName: "Folugboji",
  fullName: "Folorunsho Obafemi Olugboji",
  role: "Founder, Cybortex Technologies",
  companyName: "Cybortex Technologies",
  experience:
    "over 3 years of experience building software, and ongoing study of business growth and development.",
  audiencePromise:
    "I help Nigerian businesses use technology to get found, get enquiries and make more money.",
  tagline: "Build it. Grow it. Scale it.",

  // Section 11 chosen copy options (identical across the entire site)
  copy: {
    homeHeroHeadline: "Make more money in 6 months or less.",
    homeHeroSubheading:
      "You stop losing customers you already have and start getting new ones on a schedule. The system does the work.",
    primaryCta: "Book your free business assessment",
    secondaryCta: "See the full Blueprint",
    aboutOpeningLine:
      "I'm Folugboji, a founder and developer with over 3 years of experience building software, and ongoing study of business growth and development.",
    blueprintIntro:
      "The Nigerian Business Growth Blueprint is a six-month programme that combines your website, customer acquisition, retention and systems into one plan, with measurable targets.",
    contactHeadline: "Let's look at your numbers.",
    footerLine: "© Folugboji. Technology for Nigerian businesses.",
    valueDisclaimer: "Estimated market value. Excludes advertising spend.",
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://folugboji.com",
    domain: "folugboji.com",
    homeMetaDescription:
      "Folugboji helps Nigerian businesses get found, get enquiries and make more money with technology. Start with a free business assessment.",
    primaryKeywords: [
      "Nigerian business growth",
      "business growth Nigeria",
      "business website Nigeria",
      "grow my business in Nigeria",
      "Folugboji",
      "Folugboji web developer",
      "Cybortex Technologies",
    ],
  },

  // Confirmed business contact details
  contact: {
    whatsappLabel: "0916 672 4366",
    whatsappE164: "2349166724366",
    whatsappHref: "https://wa.me/2349166724366",
    bookAssessmentWhatsappHref:
      "https://wa.me/2349166724366?text=Hello%20Folugboji%2C%20I%27d%20like%20to%20book%20my%20free%20business%20assessment%20call.",
    phoneLabel: "0916 672 4366",
    phoneHref: "tel:+2349166724366",
    emailLabel: "folugboji@cybortex.tech",
    emailHref: "mailto:folugboji@cybortex.tech",
    domainLabel: "folugboji.com",
  },
} as const;

export interface NavLinkItem {
  label: string;
  href: string;
}

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "The Blueprint", href: "/blueprint" },
  { label: "Services", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
