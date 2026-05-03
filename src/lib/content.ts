import propertiesData from "@/data/properties.json";
import { Property, SiteContent } from "@/types";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroTitle: "Find Your Luxury Home",
  heroSubtitle: "Curated premium properties for the discerning modern lifestyle.",
  properties: propertiesData as Property[],
};

export function normalizeSiteContent(value: unknown): SiteContent {
  if (!value || typeof value !== "object") {
    return DEFAULT_SITE_CONTENT;
  }

  const content = value as Partial<SiteContent>;

  return {
    heroTitle: typeof content.heroTitle === "string" && content.heroTitle.trim()
      ? content.heroTitle
      : DEFAULT_SITE_CONTENT.heroTitle,
    heroSubtitle: typeof content.heroSubtitle === "string" && content.heroSubtitle.trim()
      ? content.heroSubtitle
      : DEFAULT_SITE_CONTENT.heroSubtitle,
    properties: Array.isArray(content.properties) && content.properties.length > 0
      ? content.properties.map(normalizeProperty)
      : DEFAULT_SITE_CONTENT.properties,
  };
}

function normalizeProperty(property: Partial<Property>, index: number): Property {
  const fallback = DEFAULT_SITE_CONTENT.properties[index] ?? DEFAULT_SITE_CONTENT.properties[0];

  return {
    id: stringValue(property.id, fallback.id),
    title: stringValue(property.title, fallback.title),
    location: stringValue(property.location, fallback.location),
    price: numberValue(property.price, fallback.price),
    image: stringValue(property.image, fallback.image),
    description: stringValue(property.description, fallback.description),
    beds: numberValue(property.beds, fallback.beds),
    baths: numberValue(property.baths, fallback.baths),
    sqft: numberValue(property.sqft, fallback.sqft),
  };
}

function stringValue(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function numberValue(value: unknown, fallback: number) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : fallback;
}
