import { HomeListingsClient } from "@/components/HomeListingsClient";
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
    <div className="mx-auto px-6 lg:px-10 py-12 md:py-16 max-w-[1600px]">
      <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black text-text-primary m-0 mb-6 tracking-tight leading-[0.95] bg-clip-text text-transparent bg-gradient-to-b from-text-primary to-text-secondary/60">
          {content.heroTitle}
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary m-0 font-medium tracking-tight">
          {content.heroSubtitle}
        </p>
      </div>

      <HomeListingsClient properties={content.properties} priceHint={priceHint} sqftHint={sqftHint} />
    </div>
  );
}
