
"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/lib/supabase";
import { MyTicketsClient } from "./MyTicketsClient";
import type { Ticket } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface RealtimeMyTicketsClientProps {
  initialTickets: Ticket[];
  currentUserId: string;
}

export function RealtimeMyTicketsClient({
  initialTickets,
  currentUserId,
}: RealtimeMyTicketsClientProps) {
  const [tickets, setTickets] = useState<Ticket[]>(
    initialTickets.filter((t) => t.assigned_to === currentUserId)
  );

  useEffect(() => {
    const supabase = createBrowserClient();

    const channel = supabase
      .channel("my-tickets-list")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          if (payload.eventType === "INSERT") {
            const inserted = payload.new as unknown as Ticket;
            if (inserted.assigned_to === currentUserId) {
              setTickets((prev) => [inserted, ...prev]);
            }
          } else if (payload.eventType === "UPDATE") {
            const updated = payload.new as unknown as Ticket;
            if (updated.assigned_to === currentUserId) {
              setTickets((prev) => {
                const exists = prev.some((t) => t.id === updated.id);
                if (exists) return prev.map((t) => (t.id === updated.id ? updated : t));
                return [updated, ...prev];
              });
            } else {
              setTickets((prev) => prev.filter((t) => t.id !== updated.id));
            }
          } else if (payload.eventType === "DELETE") {
            setTickets((prev) =>
              prev.filter((t) => t.id !== (payload.old as unknown as { id: string }).id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {tickets.length} ticket{tickets.length !== 1 ? "s" : ""} assigned to you
        </p>
      </div>
      <MyTicketsClient tickets={tickets} />
    </div>
  );
}
