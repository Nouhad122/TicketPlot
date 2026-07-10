import type { TicketCategory, TicketUrgency, TicketStatus, DashboardStats } from "./ticket";

export interface DailyVolume {
  date: string;
  tickets: number;
  sent: number;
  failed: number;
}

export interface CategoryStat {
  category: TicketCategory;
  label: string;
  count: number;
}

export interface UrgencyStat {
  urgency: TicketUrgency;
  label: string;
  count: number;
}

export interface StatusStat {
  status: TicketStatus;
  label: string;
  count: number;
}

export interface AnalyticsData {
  stats: DashboardStats;
  dailyVolumes: DailyVolume[];
  categoryStats: CategoryStat[];
  urgencyStats: UrgencyStat[];
  statusStats: StatusStat[];
}
