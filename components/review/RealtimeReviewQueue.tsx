"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@/lib/supabase";
import { ReviewQueueClient } from "./ReviewQueueClient";
import type { Ticket } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface RealtimeReviewQueueProps {
  initialTickets: Ticket[];
}

function isInQueue(ticket: { status: string; closed_at?: string | null }) {
  return ticket.status === "awaiting_review" && !ticket.closed_at;
}

export function RealtimeReviewQueue({ initialTickets }: RealtimeReviewQueueProps) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  useEffect(() => {
    const supabase = createBrowserClient();

    const channel = supabase
      .channel("review-queue-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          if (payload.eventType === "INSERT") {
            if (isInQueue(payload.new as Ticket)) {
              setTickets((prev) => [payload.new as Ticket, ...prev]);
            }
          } else if (payload.eventType === "UPDATE") {
            if (isInQueue(payload.new as Ticket)) {
              setTickets((prev) => {
                const exists = prev.some((t) => t.id === (payload.new as Ticket).id);
                if (exists) {
                  return prev.map((t) =>
                    t.id === (payload.new as Ticket).id ? (payload.new as Ticket) : t
                  );
                }
                return [payload.new as Ticket, ...prev];
              });
            } else {
              setTickets((prev) =>
                prev.filter((t) => t.id !== (payload.new as Ticket).id)
              );
            }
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
    <>
      <p className="text-sm text-slate-500">
        {tickets.length} ticket{tickets.length !== 1 ? "s" : ""} awaiting human review
      </p>
      <ReviewQueueClient tickets={tickets} />
    </>
  );
}
