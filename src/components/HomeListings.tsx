import { HomeListingsClient } from "@/components/HomeListingsClient";
import { PropertyCard } from "@/components/PropertyCard";
import { DEFAULT_SITE_CONTENT } from "@/lib/content";
import { formatCurrency, formatNumber } from "@/lib/utils";

export function HomeListings() {
  const content = DEFAULT_SITE_CONTENT;
  const prices = content.properties.map((property) => property.price);
  const sqftValues = content.properties.map((property) => property.sqft);
  const priceHint = prices.length
    ? `${formatCurrency(Math.min(...prices))} - ${formatCurrency(Math.max(...prices))}`
    : "No prices";
  const sqftHint = sqftValues.length
    ? `${formatNumber(Math.min(...sqftValues))} - ${formatNumber(Math.max(...sqftValues))} sqft`
    : "No sizes";

  return (
    <>
      <noscript>
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-black text-text-primary m-0 mb-6 tracking-tight leading-[0.95] bg-clip-text text-transparent bg-gradient-to-b from-text-primary to-text-secondary/60">
            {content.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary m-0 font-medium tracking-tight">
            {content.heroSubtitle}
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
            <div className="text-sm text-text-secondary">Filters are available when JavaScript is enabled.</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {content.properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>

          <aside className="w-full hidden lg:block">
            <div className="bg-card-bg backdrop-blur-md rounded-[32px] p-6 border border-border/40 shadow-sm transition-all duration-300">
              <h2 className="text-lg font-bold text-text-primary tracking-tight mb-6">History</h2>
              <div className="py-10 text-center">
                <div className="w-12 h-12 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-border/20">
                  <svg className="w-6 h-6 text-text-secondary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest px-4">Recently viewed is available when JavaScript is enabled.</p>
              </div>
            </div>
          </aside>
        </div>
      </noscript>

      <HomeListingsClient defaultContent={content} />
    </>
  );
}
