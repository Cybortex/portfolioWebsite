import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllServices, getServiceBySlug } from "@/data/blueprint";
import { SITE } from "@/data/site";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import { CtaBanner } from "@/components/home/CtaBanner";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.name} — Individual Service`,
    description: `${service.name} by ${SITE.brandName}: ${service.includes}. Standalone estimated value: ${service.standaloneValueFormatted}.`,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getAllServices().filter(
    (item) =>
      item.pillarNumber === service.pillarNumber && item.slug !== service.slug
  );

  return (
    <>
      <ServiceDetailView service={service} relatedServices={relatedServices} />
      <CtaBanner
        title={`Ready to build your ${service.name.toLowerCase()}?`}
        description="Send your project details or start with a free business assessment so we can confirm scope and timeline."
      />
    </>
  );
}
