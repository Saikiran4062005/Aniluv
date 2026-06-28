import { Skeleton } from "@/components/ui/skeleton";

export function AnimeCardSkeleton() {
  return (
    <div className="anime-card">
      {/* Image Skeleton */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <Skeleton className="w-full h-full" />
        {/* Rating Badge Skeleton */}
        <div className="absolute top-3 right-3">
          <Skeleton className="h-6 w-12 rounded-md" />
        </div>
        {/* Status Badge Skeleton */}
        <div className="absolute top-3 left-3">
          <Skeleton className="h-6 w-16 rounded-md" />
        </div>
      </div>

      {/* Info Skeleton */}
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-4/5" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-4 w-14" />
        </div>
      </div>
    </div>
  );
}

export function AnimeGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <AnimeCardSkeleton key={i} />
      ))}
    </div>
  );
}
