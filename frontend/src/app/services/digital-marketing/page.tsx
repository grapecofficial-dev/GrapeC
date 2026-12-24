import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/ServicePageView";
import { getServiceBySlug } from "@/lib/data/services";
import { SITE } from "@/lib/site";

const service = getServiceBySlug("digital-marketing")!;

export const metadata: Metadata = {
  title: service.seoTitle,
  description: service.seoDescription,
  alternates: { canonical: `${SITE.url}/services/${service.slug}` },
  openGraph: {
    title: service.seoTitle,
    description: service.seoDescription,
    url: `${SITE.url}/services/${service.slug}`,
    images: [{ url: service.image, width: 1200, height: 800, alt: service.imageAlt }],
  },
};

export default function DigitalMarketingPage() {
  if (!service) notFound();
  return <ServicePageView service={service} />;
}
