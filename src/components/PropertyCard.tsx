import Link from "next/link";
import Image from "next/image";
import { Property } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formattedPrice = formatCurrency(property.price);

  return (
    <div className="bg-card-bg backdrop-blur-sm rounded-[32px] overflow-hidden border border-border/40 transition-all duration-500 flex flex-col hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5 group">
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image 
          src={property.image} 
          alt={property.title} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1440px) 33vw, 25vw"
          priority
        />
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-white text-xs font-bold tracking-wider uppercase">
          Premium
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4 gap-4">
          <h3 className="text-2xl font-black text-text-primary m-0 leading-tight tracking-tighter group-hover:text-accent transition-colors duration-300">
            {property.title}
          </h3>
        </div>
        
        <p className="flex items-center gap-2 text-text-secondary text-sm m-0 mb-6 font-medium">
          <svg className="w-5 h-5 text-accent/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {property.location}
        </p>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/20">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">Starting from</span>
            <span className="text-2xl font-black text-text-primary">{formattedPrice}</span>
          </div>
          <div className="text-xs font-bold text-text-secondary">
            {formatNumber(property.sqft)} sqft
          </div>
          
          <Link 
            href={`/details/${property.id}`} 
            className="flex items-center justify-center w-14 h-14 bg-accent text-white rounded-2xl transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-accent/20"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
