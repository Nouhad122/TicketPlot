import type { Metadata } from "next";
import { Inbox, Send, XCircle, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { VolumeChart } from "@/components/analytics/VolumeChart";
import { CategoryChart } from "@/components/analytics/CategoryChart";
import { UrgencyChart } from "@/components/analytics/UrgencyChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { analyticsService } from "@/services";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Analytics — TicketPilot" };

export default async function AnalyticsPage() {
  const data = await analyticsService.getAnalyticsData();
  const { stats, dailyVolumes, categoryStats, urgencyStats } = data;

  const kpiCards = [
    {
      title: "Total Tickets",
      value: stats.totalTickets,
      icon: Inbox,
      description: "All time",
      accentClass: "text-slate-900",
      iconBgClass: "bg-slate-100 text-slate-600",
    },
    {
      title: "Sent",
      value: stats.sentTickets,
      icon: Send,
      description: "AI responses delivered",
      trend: { value: 8, positive: true },
      accentClass: "text-emerald-700",
      iconBgClass: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Failed",
      value: stats.failedTickets,
      icon: XCircle,
      description: "Delivery or AI errors",
      trend: { value: 2, positive: true },
      accentClass: "text-red-700",
      iconBgClass: "bg-red-50 text-red-600",
    },
    {
      title: "Awaiting Review",
      value: stats.awaitingReview,
      icon: Clock,
      description: "Needs human attention",
      trend: { value: 3, positive: false },
      accentClass: "text-amber-700",
      iconBgClass: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div>
      <Navbar title="Analytics" />

      <div className="p-6 space-y-6">
        {/* KPI cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpiCards.map((card) => (
            <KpiCard key={card.title} {...card} />
          ))}
        </section>

        {/* Volume Chart */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <CardTitle className="text-base font-semibold text-slate-900">
                Ticket Volume — Last 14 Days
              </CardTitle>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-0.5 rounded bg-indigo-500" />
                  Total
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-0.5 rounded bg-emerald-500" />
                  Sent
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <VolumeChart data={dailyVolumes} />
          </CardContent>
        </Card>

        {/* Category + Urgency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slate-900">
                Tickets by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <CategoryChart data={categoryStats} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slate-900">
                Tickets by Urgency
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <UrgencyChart data={urgencyStats} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
