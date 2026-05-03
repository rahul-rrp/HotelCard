export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  image: string;
  description: string;
  beds: number;
  baths: number;
  sqft: number;
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  properties: Property[];
}
