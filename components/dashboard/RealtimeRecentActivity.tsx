"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/lib/supabase";
import { RecentActivity } from "./RecentActivity";
import type { Ticket } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface RealtimeRecentActivityProps {
  initialTickets: Ticket[];
}

export function RealtimeRecentActivity({
  initialTickets,
}: RealtimeRecentActivityProps) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  useEffect(() => {
    const supabase = createBrowserClient();

    const channel = supabase
      .channel("dashboard-recent-tickets")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          if (payload.eventType === "INSERT") {
            setTickets((prev) => [payload.new as Ticket, ...prev].slice(0, 5));
          } else if (payload.eventType === "UPDATE") {
            setTickets((prev) =>
              prev.map((t) =>
                t.id === (payload.new as Ticket).id
                  ? (payload.new as Ticket)
                  : t
              )
            );
          } else if (payload.eventType === "DELETE") {
            setTickets((prev) =>
              prev.filter((t) => t.id !== (payload.old as { id: string }).id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return <RecentActivity tickets={tickets} />;
}
