"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/lib/supabase";
import { TicketsClient } from "./TicketsClient";
import type { Profile, Ticket } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface RealtimeTicketsClientProps {
  initialTickets: Ticket[];
  profiles: Profile[];
}

export function RealtimeTicketsClient({ initialTickets, profiles }: RealtimeTicketsClientProps) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  useEffect(() => {
    const supabase = createBrowserClient();

    const channel = supabase
      .channel("tickets-list")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          if (payload.eventType === "INSERT") {
            setTickets((prev) => [payload.new as Ticket, ...prev]);
          } else if (payload.eventType === "UPDATE") {
            setTickets((prev) =>
              prev.map((t) =>
                t.id === (payload.new as Ticket).id ? (payload.new as Ticket) : t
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

  return (
    <div className="space-y-1">
      <div className="mb-6">
        <p className="text-sm text-slate-500">{tickets.length} total tickets</p>
      </div>
      <TicketsClient tickets={tickets} profiles={profiles} />
    </div>
  );
}
