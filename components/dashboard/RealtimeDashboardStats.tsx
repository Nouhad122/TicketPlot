"use client";

import { useEffect, useState } from "react";
import { Inbox, Send, Clock, XCircle } from "lucide-react";
import { createBrowserClient } from "@/lib/supabase";
import { KpiCard } from "./KpiCard";
import type { DashboardStats } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface RealtimeDashboardStatsProps {
  initialStats: DashboardStats;
}

export function RealtimeDashboardStats({ initialStats }: RealtimeDashboardStatsProps) {
  const [stats, setStats] = useState<DashboardStats>(initialStats);

  useEffect(() => {
    const supabase = createBrowserClient();

    const channel = supabase
      .channel("dashboard-stats")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          setStats((prev) => {
            const next = { ...prev };

            if (payload.eventType === "INSERT") {
              next.totalTickets++;
              const s = payload.new.status as string;
              if (s === "sent") next.sentTickets++;
              if (s === "awaiting_review") next.awaitingReview++;
              if (s === "failed") next.failedTickets++;
            } else if (payload.eventType === "UPDATE") {
              // payload.old is fully populated after running 002_replica_identity.sql
              const oldStatus = payload.old.status as string | undefined;
              const newStatus = payload.new.status as string;
              if (oldStatus && oldStatus !== newStatus) {
                if (oldStatus === "sent") next.sentTickets--;
                if (oldStatus === "awaiting_review") next.awaitingReview--;
                if (oldStatus === "failed") next.failedTickets--;
                if (newStatus === "sent") next.sentTickets++;
                if (newStatus === "awaiting_review") next.awaitingReview++;
                if (newStatus === "failed") next.failedTickets++;
              }
            } else if (payload.eventType === "DELETE") {
              next.totalTickets = Math.max(0, next.totalTickets - 1);
              const s = payload.old.status as string | undefined;
              if (s === "sent") next.sentTickets = Math.max(0, next.sentTickets - 1);
              if (s === "awaiting_review") next.awaitingReview = Math.max(0, next.awaitingReview - 1);
              if (s === "failed") next.failedTickets = Math.max(0, next.failedTickets - 1);
            }

            return next;
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const kpiCards = [
    {
      title: "Total Tickets",
      value: stats.totalTickets,
      icon: Inbox,
      description: "All time",
      trend: { value: 12, positive: true },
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
      title: "Awaiting Review",
      value: stats.awaitingReview,
      icon: Clock,
      description: "Needs human attention",
      trend: { value: 3, positive: false },
      accentClass: "text-amber-700",
      iconBgClass: "bg-amber-50 text-amber-600",
    },
    {
      title: "Failed",
      value: stats.failedTickets,
      icon: XCircle,
      description: "Delivery or AI errors",
      trend: { value: 1, positive: true },
      accentClass: "text-red-700",
      iconBgClass: "bg-red-50 text-red-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpiCards.map((card) => (
        <KpiCard key={card.title} {...card} />
      ))}
    </section>
  );
}
