import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePath } from "@/components/home/HomePath";
import { OutcomesGrid } from "@/components/home/OutcomesGrid";
import { ResultsPlaceholder } from "@/components/home/ResultsPlaceholder";
import { PillarsOverviewGrid } from "@/components/home/PillarsOverviewGrid";
import { PackageSnapshot } from "@/components/home/PackageSnapshot";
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
      <HomePath />
      <OutcomesGrid tone="white" />
      <ResultsPlaceholder />
      <PillarsOverviewGrid />
      <PackageSnapshot />
      <CtaBanner />
    </>
  );
}
