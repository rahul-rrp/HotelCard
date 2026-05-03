import propertiesData from "@/data/properties.json";
import { PropertyCard } from "@/components/PropertyCard";
import { RecentlyViewed } from "@/components/RecentlyViewed";
import { Property } from "@/types";

export default function Home() {
  const properties = propertiesData as Property[];

  return (
    <div className="mx-auto px-6 lg:px-10 py-12 md:py-16 max-w-[1600px]">
      <div className="text-center mb-16 md:mb-24 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black text-text-primary m-0 mb-6 tracking-tight leading-[0.9] bg-clip-text text-transparent bg-gradient-to-b from-text-primary to-text-secondary/60">
          Find Your Luxury Home
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary m-0 font-medium tracking-tight">
          Curated premium properties for the discerning modern lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>

        <RecentlyViewed />
      </div>
    </div>
  );
}
