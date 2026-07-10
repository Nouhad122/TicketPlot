import { Skeleton } from "@/components/ui/skeleton";
import { Navbar } from "@/components/layout/Navbar";

export default function ReviewQueueLoading() {
  return (
    <div>
      <Navbar title="Review Queue" />
      <div className="p-6 space-y-6">
        <Skeleton className="h-4 w-44" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              {/* Top row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-md" />
                </div>
                <Skeleton className="h-4 w-28" />
              </div>

              {/* Customer */}
              <div className="space-y-1">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-44" />
              </div>

              {/* Subject + excerpt */}
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full rounded-md" />

              {/* Summary box */}
              <Skeleton className="h-12 w-full rounded-lg" />

              {/* Actions */}
              <div className="flex gap-2">
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-8 w-28 rounded-lg" />
                <Skeleton className="h-8 w-16 rounded-lg ml-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
