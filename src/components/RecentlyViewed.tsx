"use client";

import Link from "next/link";
import Image from "next/image";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { Skeleton } from "./ui/Skeleton";
import { formatCurrency } from "@/lib/utils";
import { Property } from "@/types";

export function RecentlyViewed({ properties }: { properties?: Property[] }) {
  const { recentProps, loading, clearHistory } = useRecentlyViewed(properties);

  return (
    <aside data-sidebar className="w-full hidden lg:block sticky top-28">
      <div className="bg-card-bg backdrop-blur-md rounded-[32px] p-6 border border-border/40 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-text-primary tracking-tight">History</h2>
          {!loading && recentProps.length > 0 && (
            <button 
              onClick={clearHistory}
              className="text-[11px] font-bold uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
            >
              Clear
            </button>
          )}
        </div>
        
        <div className="flex flex-col gap-5">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-3 items-center">
                <Skeleton className="w-16 h-16 rounded-2xl flex-shrink-0" />
                <div className="flex flex-col gap-2 w-full">
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))
          ) : recentProps.length > 0 ? (
            recentProps.map(property => (
              <Link href={`/details/${property.id}`} key={property.id} className="flex gap-4 items-center group">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm border border-border/10">
                  <Image 
                    src={property.image} 
                    alt={property.title} 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="64px"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <h4 className="text-[14px] font-bold m-0 whitespace-nowrap overflow-hidden text-ellipsis text-text-primary group-hover:text-accent transition-colors duration-200">{property.title}</h4>
                  <p className="text-[13px] font-extrabold text-accent m-0 mt-0.5">
                    {formatCurrency(property.price)}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <div className="py-10 text-center">
              <div className="w-12 h-12 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-border/20">
                <svg className="w-6 h-6 text-text-secondary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xs font-bold text-text-secondary uppercase tracking-widest px-4">No Recent Activity</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
