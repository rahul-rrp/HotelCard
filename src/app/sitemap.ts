import type { MetadataRoute } from "next";
import propertiesData from "@/data/properties.json";
import { SITE_URL } from "@/lib/site";
import type { Property } from "@/types";

const lastModified = new Date("2026-05-03");

export default function sitemap(): MetadataRoute.Sitemap {
  const propertyRoutes = (propertiesData as Property[]).map((property) => ({
    url: `${SITE_URL}/details/${property.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [`${SITE_URL}${property.image}`],
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...propertyRoutes,
  ];
}
