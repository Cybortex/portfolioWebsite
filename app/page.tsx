import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { PersonalIntro } from "@/components/home/PersonalIntro";
import { OutcomesGrid } from "@/components/home/OutcomesGrid";
import { FreeInclusionsBand } from "@/components/home/FreeInclusionsBand";
import { PillarsOverviewGrid } from "@/components/home/PillarsOverviewGrid";
import { IndividualServicesPreview } from "@/components/home/IndividualServicesPreview";
import { PackageSnapshot } from "@/components/home/PackageSnapshot";
import { ResultsPlaceholder } from "@/components/home/ResultsPlaceholder";
import { CtaBanner } from "@/components/home/CtaBanner";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE.brandName} — Founder, Developer & Nigerian Business Growth`,
  description: SITE.seo.homeMetaDescription,
  keywords: [...SITE.seo.primaryKeywords],
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PersonalIntro />
      <OutcomesGrid tone="white" />
      <FreeInclusionsBand />
      <PillarsOverviewGrid />
      <IndividualServicesPreview />
      <PackageSnapshot />
      <ResultsPlaceholder />
      <CtaBanner />
    </>
  );
}
