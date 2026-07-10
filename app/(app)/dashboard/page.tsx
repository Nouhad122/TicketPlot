import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { RealtimeDashboardStats } from "@/components/dashboard/RealtimeDashboardStats";
import { RealtimeRecentActivity } from "@/components/dashboard/RealtimeRecentActivity";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardService } from "@/services";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Dashboard — TicketPilot",
};

export default async function DashboardPage() {
  const { stats, recentTickets } = await dashboardService.getDashboardData();

  return (
    <div>
      <Navbar title="Dashboard" />

      <div className="p-6 space-y-8">
        {/* KPI Grid — live via Supabase Realtime */}
        <RealtimeDashboardStats initialStats={stats} />

        {/* Recent Activity — live via Supabase Realtime */}
        <section>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">
                Recent Tickets
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 pb-2">
              <RealtimeRecentActivity initialTickets={recentTickets} />
            </CardContent>
          </Card>
        </section>

        {/* Status Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">
                Automation Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AutomationRate stats={stats} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">
                Queue Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <QueueHealth stats={stats} />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

function AutomationRate({ stats }: { stats: { sentTickets: number; totalTickets: number } }) {
  const pct = stats.totalTickets > 0
    ? Math.round((stats.sentTickets / stats.totalTickets) * 100)
    : 0;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">AI Handled</span>
        <span className="font-semibold text-slate-900">{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-slate-400">
        {stats.sentTickets} of {stats.totalTickets} tickets handled automatically
      </p>
    </div>
  );
}

function QueueHealth({ stats }: { stats: { sentTickets: number; awaitingReview: number; failedTickets: number } }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-center">
        <p className="text-2xl font-bold text-emerald-700">{stats.sentTickets}</p>
        <p className="text-xs text-emerald-600 mt-1">Sent</p>
      </div>
      <div className="rounded-lg bg-amber-50 border border-amber-100 p-3 text-center">
        <p className="text-2xl font-bold text-amber-700">{stats.awaitingReview}</p>
        <p className="text-xs text-amber-600 mt-1">Pending</p>
      </div>
      <div className="rounded-lg bg-red-50 border border-red-100 p-3 text-center">
        <p className="text-2xl font-bold text-red-700">{stats.failedTickets}</p>
        <p className="text-xs text-red-600 mt-1">Failed</p>
      </div>
    </div>
  );
}
