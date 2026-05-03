import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-12 md:py-16">
      <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
        <Skeleton className="h-24 md:h-32 w-3/4 mb-8" />
        <Skeleton className="h-8 w-1/2" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-card-bg rounded-[32px] overflow-hidden border border-border/40 flex flex-col h-[500px]">
              <Skeleton className="w-full h-64 rounded-none" />
              <div className="p-8 flex flex-col flex-grow">
                <Skeleton className="h-8 w-3/4 mb-4" />
                <Skeleton className="h-6 w-1/2 mb-8" />
                <div className="mt-auto pt-6 border-t border-border/20 flex justify-between items-end">
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-8 w-32" />
                  </div>
                  <Skeleton className="w-14 h-14 rounded-2xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <aside className="w-full hidden lg:block">
          <div className="bg-card-bg rounded-[32px] p-8 border border-border/40">
            <Skeleton className="h-6 w-40 mb-8" />
            <div className="flex flex-col gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <Skeleton className="w-16 h-16 rounded-2xl flex-shrink-0" />
                  <div className="flex flex-col gap-2 w-full">
                    <Skeleton className="h-3.5 w-full" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
