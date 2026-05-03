import propertiesData from "@/data/properties.json";
import { Property } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTracker } from "./ViewTracker";
import { Metadata } from "next";
import { formatCurrency, formatNumber } from "@/lib/utils";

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

  const formattedPrice = formatCurrency(property.price);

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 md:py-16">
      <ViewTracker id={property.id} />
      
      <Link href="/" className="inline-flex items-center gap-2 text-text-secondary font-medium mb-6 transition-colors duration-200 hover:text-accent">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 md:gap-12">
        <div className="w-full">
          <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-lg border border-border/40 group">
            <Image 
              src={property.image} 
              alt={property.title} 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="mb-4">
            <h1 className="text-3xl md:text-5xl font-extrabold text-text-primary m-0 mb-3 leading-tight tracking-tight">{property.title}</h1>
            <p className="text-2xl md:text-4xl font-black text-accent m-0">{formattedPrice}</p>
          </div>
          
          <p className="inline-flex items-center gap-2 text-text-secondary text-base md:text-lg m-0 mb-6 md:mb-8 font-medium">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            {property.location}
          </p>

          <div className="flex flex-wrap sm:flex-nowrap gap-6 md:gap-8 py-6 md:py-8 border-y border-border/50 mb-8 md:mb-10 bg-bg-secondary/30 px-5 md:px-6 rounded-2xl">
            <div className="flex flex-col flex-1 sm:flex-none">
              <span className="text-2xl md:text-3xl font-extrabold text-text-primary">{property.beds}</span>
              <span className="text-xs md:text-sm font-semibold text-text-secondary uppercase tracking-wider mt-1">Beds</span>
            </div>
            <div className="flex flex-col flex-1 sm:flex-none border-l border-border/50 pl-6 sm:border-none sm:pl-0">
              <span className="text-2xl md:text-3xl font-extrabold text-text-primary">{property.baths}</span>
              <span className="text-xs md:text-sm font-semibold text-text-secondary uppercase tracking-wider mt-1">Baths</span>
            </div>
            <div className="flex flex-col flex-1 sm:flex-none w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t border-border/50 sm:border-none">
              <span className="text-2xl md:text-3xl font-extrabold text-text-primary">{formatNumber(property.sqft)}</span>
              <span className="text-xs md:text-sm font-semibold text-text-secondary uppercase tracking-wider mt-1">Sq Ft</span>
            </div>
          </div>

          <div className="mb-10 md:mb-12">
            <h3 className="text-xl md:text-2xl font-bold text-text-primary m-0 mb-4 md:mb-5 tracking-tight">About this property</h3>
            <p className="text-[16px] md:text-[17px] leading-relaxed text-text-secondary/90 font-medium">{property.description}</p>
          </div>

          <button className="mt-auto px-8 py-4 text-[16px] md:text-[17px] font-bold text-white bg-accent border-none rounded-xl cursor-pointer transition-all duration-300 shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:opacity-95 hover:shadow-[0_8px_25px_0_rgba(0,0,0,0.15)] active:translate-y-0 ring-1 ring-black/5 w-full md:w-auto">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return (propertiesData as Property[]).map((p) => ({
    id: p.id,
  }));
}
