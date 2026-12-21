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

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-black text-white">
        <JsonLd data={organizationJsonLd} />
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
