import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PILLARS, getPillarBySlug } from "@/data/blueprint";
import { PillarHero } from "@/components/pillars/PillarHero";
import { PillarBreakdownTable } from "@/components/pillars/PillarBreakdownTable";
import { PillarNavigation } from "@/components/pillars/PillarNavigation";
import { CtaBanner } from "@/components/home/CtaBanner";

interface PillarPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PILLARS.map((pillar) => ({
    slug: pillar.slug,
  }));
}

export async function generateMetadata({
  params,
}: PillarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);

  if (!pillar) {
    return { title: "Pillar Not Found" };
  }

  return {
    title: `Pillar ${pillar.number}: ${pillar.name}`,
    description: pillar.metaDescription,
    keywords: pillar.seoKeywords,
  };
}

export default async function PillarPage({ params }: PillarPageProps) {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);

  if (!pillar) {
    notFound();
  }

  return (
    <>
      <PillarHero pillar={pillar} />
      <PillarBreakdownTable pillar={pillar} />
      <PillarNavigation currentNumber={pillar.number} />
      <CtaBanner
        title={
          pillar.isFree
            ? "Book your free business assessment"
            : `Get Pillar ${pillar.number} as part of The Blueprint`
        }
        description={
          pillar.isFree
            ? "Your assessment, baseline review, and ranked growth report are completely free — whether or not you proceed."
            : `${pillar.name} is delivered alongside all four other pillars inside the six-month Nigerian Business Growth Blueprint. Start with a free assessment.`
        }
      />
    </>
  );
}
