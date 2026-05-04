import propertiesData from "@/data/properties.json";
import { Property } from "@/types";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PropertyDetailsContent } from "@/components/PropertyDetailsContent";

export const dynamic = "force-static";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const property = (propertiesData as Property[]).find(p => p.id === resolvedParams.id);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: `${property.title} - Next Estates`,
    description: property.description,
    openGraph: {
      title: `${property.title} - Next Estates`,
      description: property.description,
      images: [property.image],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.title} - Next Estates`,
      description: property.description,
      images: [property.image],
    },
  };
}

export default async function PropertyDetails({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const property = (propertiesData as Property[]).find(p => p.id === resolvedParams.id);

  if (!property) {
    notFound();
  }

  return <PropertyDetailsContent property={property} />;
}

export function generateStaticParams() {
  return (propertiesData as Property[]).map((p) => ({
    id: p.id,
  }));
}
