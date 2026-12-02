import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageView } from "@/components/services/ServiceDetailViews";
import {
  ALL_SERVICE_SLUGS,
  getServiceBySlug,
} from "@/lib/services-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPageView service={service} />;
}
