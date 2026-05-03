import { Skeleton } from "@/components/ui/Skeleton";

export default function LoadingDetails() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 md:py-16">
      <Skeleton className="h-4 w-32 mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
        <div className="w-full">
          <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
        </div>

        <div className="flex flex-col">
          <div className="mb-3">
            <Skeleton className="h-10 w-3/4 mb-2" />
            <Skeleton className="h-8 w-1/3" />
          </div>
          
          <Skeleton className="h-6 w-1/2 mb-8" />

          <div className="flex gap-6 py-6 border-y border-border mb-8">
            <Skeleton className="h-12 w-16" />
            <Skeleton className="h-12 w-16" />
            <Skeleton className="h-12 w-16" />
          </div>

          <div className="mb-12">
            <Skeleton className="h-6 w-48 mb-4" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>

          <Skeleton className="mt-auto h-14 w-32 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
