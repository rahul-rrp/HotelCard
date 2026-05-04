"use client";

import { useMemo, useState } from "react";
import { PropertyCard } from "@/components/PropertyCard";
import { RecentlyViewed } from "@/components/RecentlyViewed";
import { useSiteContent } from "@/hooks/useSiteContent";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Property, SiteContent } from "@/types";

type FilterState = {
  minPrice: string;
  maxPrice: string;
  minSqft: string;
  maxSqft: string;
};

const emptyFilters: FilterState = {
  minPrice: "",
  maxPrice: "",
  minSqft: "",
  maxSqft: "",
};

interface HomeListingsClientProps {
  defaultContent: SiteContent;
}

export function HomeListingsClient({ defaultContent }: HomeListingsClientProps) {
  const { content, mounted } = useSiteContent();
  const siteContent = mounted ? content : defaultContent;
  const [filters, setFilters] = useState<FilterState>(emptyFilters);

  const prices = siteContent.properties.map((property) => property.price);
  const sqftValues = siteContent.properties.map((property) => property.sqft);
  const priceHint = prices.length
    ? `${formatCurrency(Math.min(...prices))} - ${formatCurrency(Math.max(...prices))}`
    : "No prices";
  const sqftHint = sqftValues.length
    ? `${formatNumber(Math.min(...sqftValues))} - ${formatNumber(Math.max(...sqftValues))} sqft`
    : "No sizes";

  const filteredProperties = useMemo(() => {
    const minPrice = parseFilter(filters.minPrice);
    const maxPrice = parseFilter(filters.maxPrice);
    const minSqft = parseFilter(filters.minSqft);
    const maxSqft = parseFilter(filters.maxSqft);

    return siteContent.properties.filter((property) => {
      if (minPrice !== null && property.price < minPrice) return false;
      if (maxPrice !== null && property.price > maxPrice) return false;
      if (minSqft !== null && property.sqft < minSqft) return false;
      if (maxSqft !== null && property.sqft > maxSqft) return false;
      return true;
    });
  }, [filters, siteContent.properties]);

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <>
      <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black text-text-primary m-0 mb-6 tracking-tight leading-[0.95] bg-clip-text text-transparent bg-gradient-to-b from-text-primary to-text-secondary/60">
          {siteContent.heroTitle}
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary m-0 font-medium tracking-tight">
          {siteContent.heroSubtitle}
        </p>
      </div>

      <div className="mb-10 bg-card-bg backdrop-blur-sm border border-border/40 rounded-3xl p-5 md:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end gap-5">
          <div className="flex-1">
            <h2 className="text-lg font-black text-text-primary m-0 mb-1 tracking-tight">Filters</h2>
            <p className="text-sm text-text-secondary m-0">
              Money range: {priceHint}. Area range: {sqftHint}.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full lg:w-auto">
            <FilterInput label="Min money" value={filters.minPrice} onChange={(value) => updateFilter("minPrice", value)} />
            <FilterInput label="Max money" value={filters.maxPrice} onChange={(value) => updateFilter("maxPrice", value)} />
            <FilterInput label="Min sq. ft" value={filters.minSqft} onChange={(value) => updateFilter("minSqft", value)} />
            <FilterInput label="Max sq. ft" value={filters.maxSqft} onChange={(value) => updateFilter("maxSqft", value)} />
          </div>

          <button
            type="button"
            onClick={() => setFilters(emptyFilters)}
            className="h-12 px-5 rounded-xl bg-bg-secondary border border-border text-sm font-bold text-text-primary transition-colors hover:border-accent"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
        <div className="w-full">
          {filteredProperties.length === 0 ? (
            <div className="rounded-3xl border border-border/40 bg-card-bg p-10 text-center">
              <h2 className="text-2xl font-black text-text-primary m-0 mb-2">No matching properties</h2>
              <p className="text-text-secondary m-0">Try widening the money or sq. ft range.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>

        <RecentlyViewed properties={siteContent.properties} />
      </div>
    </>
  );
}

function FilterInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2">{label}</span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full h-12 rounded-xl border border-border bg-bg-primary px-3 text-sm font-bold text-text-primary outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}

function parseFilter(value: string) {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}
