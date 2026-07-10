import { createClient } from "@/lib/supabase";
import type {
  AnalyticsData,
  CategoryStat,
  DailyVolume,
  DashboardStats,
  StatusStat,
  TicketCategory,
  TicketStatus,
  TicketUrgency,
  UrgencyStat,
} from "@/types";
import { CATEGORY_LABELS, URGENCY_LABELS, STATUS_LABELS } from "@/lib/formatters";

function countBy<T extends string>(
  items: { [key: string]: unknown }[],
  key: string
): Record<T, number> {
  const result = {} as Record<T, number>;
  for (const item of items) {
    const val = item[key] as T;
    result[val] = ((result[val] ?? 0) as number) + 1;
  }
  return result;
}

function buildDailyVolumes(
  tickets: { created_at: string; status: string }[],
  days: number
): DailyVolume[] {
  const today = new Date();
  const volumes: DailyVolume[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayPrefix = d.toISOString().slice(0, 10); // "2026-06-18"
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    const day = tickets.filter((t) => t.created_at.startsWith(dayPrefix));
    volumes.push({
      date: label,
      tickets: day.length,
      sent: day.filter((t) => t.status === "sent").length,
      failed: day.filter((t) => t.status === "failed").length,
    });
  }

  return volumes;
}

export const analyticsService = {
  async getAnalyticsData(): Promise<AnalyticsData> {
    const supabase = createClient();

    // Lightweight fetch — only the fields needed for aggregation
    const { data: rows, error } = await supabase
      .from("tickets")
      .select("category, urgency, status, created_at");

    if (error) throw new Error(error.message);

    const tickets = (rows ?? []) as {
      category: TicketCategory;
      urgency: TicketUrgency;
      status: TicketStatus;
      created_at: string;
    }[];

    // KPI counts
    const stats: DashboardStats = {
      totalTickets: tickets.length,
      sentTickets: tickets.filter((t) => t.status === "sent").length,
      awaitingReview: tickets.filter((t) => t.status === "awaiting_review")
        .length,
      failedTickets: tickets.filter((t) => t.status === "failed").length,
    };

    // Category breakdown
    const catCounts = countBy<TicketCategory>(
      tickets as unknown as { [key: string]: unknown }[],
      "category"
    );
    const categoryStats: CategoryStat[] = (
      Object.keys(CATEGORY_LABELS) as TicketCategory[]
    )
      .map((cat) => ({
        category: cat,
        label: CATEGORY_LABELS[cat],
        count: catCounts[cat] ?? 0,
      }))
      .filter((s) => s.count > 0)
      .sort((a, b) => b.count - a.count);

    // Urgency breakdown
    const urgCounts = countBy<TicketUrgency>(
      tickets as unknown as { [key: string]: unknown }[],
      "urgency"
    );
    const urgencyStats: UrgencyStat[] = (
      ["high", "medium", "low"] as TicketUrgency[]
    ).map((u) => ({
      urgency: u,
      label: URGENCY_LABELS[u],
      count: urgCounts[u] ?? 0,
    }));

    // Status breakdown
    const stsCounts = countBy<TicketStatus>(
      tickets as unknown as { [key: string]: unknown }[],
      "status"
    );
    const statusStats: StatusStat[] = (
      Object.keys(STATUS_LABELS) as TicketStatus[]
    )
      .map((s) => ({
        status: s,
        label: STATUS_LABELS[s],
        count: stsCounts[s] ?? 0,
      }))
      .filter((s) => s.count > 0);

    // Daily volumes — last 14 days
    const dailyVolumes = buildDailyVolumes(tickets, 14);

    return { stats, dailyVolumes, categoryStats, urgencyStats, statusStats };
  },
};
