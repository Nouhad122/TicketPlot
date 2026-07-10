import { createClient } from "@/lib/supabase";
import type { DashboardStats, Ticket } from "@/types";

export interface DashboardData {
  stats: DashboardStats;
  recentTickets: Ticket[];
}

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    const supabase = createClient();

    const [totalRes, sentRes, awaitingRes, failedRes, recentRes] =
      await Promise.all([
        supabase
          .from("tickets")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("tickets")
          .select("*", { count: "exact", head: true })
          .eq("status", "sent"),
        supabase
          .from("tickets")
          .select("*", { count: "exact", head: true })
          .eq("status", "awaiting_review"),
        supabase
          .from("tickets")
          .select("*", { count: "exact", head: true })
          .eq("status", "failed"),
        supabase
          .from("tickets")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

    if (totalRes.error) throw new Error(totalRes.error.message);
    if (recentRes.error) throw new Error(recentRes.error.message);

    return {
      stats: {
        totalTickets: totalRes.count ?? 0,
        sentTickets: sentRes.count ?? 0,
        awaitingReview: awaitingRes.count ?? 0,
        failedTickets: failedRes.count ?? 0,
      },
      recentTickets: (recentRes.data ?? []) as Ticket[],
    };
  },
};
