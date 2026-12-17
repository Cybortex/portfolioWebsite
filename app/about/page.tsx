import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutApproach } from "@/components/about/AboutApproach";
import { CtaBanner } from "@/components/home/CtaBanner";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `About ${SITE.brandName}`,
  description: `${SITE.copy.aboutOpeningLine} ${SITE.audiencePromise}`,
  keywords: [
    "Folugboji",
    "Folugboji web developer",
    "Cybortex Technologies",
    "Nigerian business growth",
  ],
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutApproach />
      <CtaBanner
        title="Ready to look at your business numbers?"
        description="Start with a free business assessment to find your biggest bottleneck and get ranked growth recommendations."
      />
    </>
  );
}
