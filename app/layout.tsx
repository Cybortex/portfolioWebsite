import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LeadCaptureModal } from "@/components/layout/LeadCaptureModal";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/data/site";
import { BLUEPRINT } from "@/data/blueprint";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.seo.siteUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${SITE.brandName} | ${BLUEPRINT.name}`,
    template: `%s | ${SITE.brandName}`,
  },
  description: SITE.seo.homeMetaDescription,
  keywords: [...SITE.seo.primaryKeywords],
  authors: [{ name: SITE.brandName }],
  creator: SITE.brandName,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: SITE.brandName,
    title: `${SITE.brandName} | ${BLUEPRINT.name}`,
    description: SITE.seo.homeMetaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brandName} | ${BLUEPRINT.name}`,
    description: SITE.seo.homeMetaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.brandName,
    description: SITE.seo.homeMetaDescription,
    url: SITE.seo.siteUrl,
    email: SITE.contact.emailLabel,
    telephone: `+${SITE.contact.whatsappE164}`,
    founder: {
      "@type": "Person",
      name: SITE.fullName,
      alternateName: SITE.brandName,
      jobTitle: SITE.role,
    },
    areaServed: "NG",
    sameAs: [`https://www.google.com/search?q=${SITE.brandName}`],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: BLUEPRINT.name,
      itemListElement: [
        {
          "@type": "Offer",
          name: BLUEPRINT.name,
          description: SITE.copy.blueprintIntro,
          priceCurrency: "NGN",
          price: String(BLUEPRINT.package.programmeFee),
        },
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.brandName,
    alternateName: SITE.companyName,
    url: SITE.seo.siteUrl,
    inLanguage: "en-NG",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.seo.siteUrl}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I get more customers for my business in Nigeria?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Combine a fast website built for mobile, a WhatsApp-first enquiry funnel, and targeted local ads. Folugboji's six-month Blueprint builds these into one measurable system, tested with real campaigns like a ₦10,000 ad spend returning ₦60,000 in sales.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a business website cost in Nigeria?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A professional growth website in Nigeria typically ranges from ₦150,000 to ₦800,000 depending on features. Folugboji includes a free business website inside the six-month Nigerian Business Growth Blueprint programme.",
        },
      },
      {
        "@type": "Question",
        name: "How can I scale my business with technology?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Automate operations, route customer enquiries into one system, and measure revenue against a monthly baseline. Start with a free business assessment to identify the single biggest bottleneck costing you money.",
        },
      },
    ],
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-black text-white">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={faqJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-gold focus:text-black focus:font-bold"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <LeadCaptureModal />
      </body>
    </html>
  );
}
