import { Skeleton } from "@/components/ui/skeleton";
import { Navbar } from "@/components/layout/Navbar";

export default function DashboardLoading() {
  return (
    <div>
      <Navbar title="Dashboard" />
      <div className="p-6 space-y-8">
        {/* KPI cards skeleton */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-12" />
                </div>
                <Skeleton className="h-9 w-9 rounded-lg" />
              </div>
              <Skeleton className="h-3 w-28 mt-4" />
            </div>
          ))}
        </section>

        {/* Recent tickets skeleton */}
        <section>
          <div className="rounded-xl border border-slate-200 bg-white">
            <div className="px-6 py-4 border-b border-slate-100">
              <Skeleton className="h-5 w-32" />
            </div>
            <div className="p-2 space-y-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 gap-4">
                  <div className="space-y-1.5 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom cards skeleton */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-24 w-full rounded-lg" />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
