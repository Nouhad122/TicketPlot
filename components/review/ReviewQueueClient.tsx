"use client";

import { useState, useCallback } from "react";
import { ClipboardCheck } from "lucide-react";
import { ReviewCard } from "./ReviewCard";
import { EmptyState } from "@/components/ui/empty-state";
import type { Ticket } from "@/types";

interface ReviewQueueClientProps {
  tickets: Ticket[];
}

export function ReviewQueueClient({ tickets }: ReviewQueueClientProps) {
  const [closedIds, setClosedIds] = useState<Set<string>>(new Set());

  const handleClose = useCallback((id: string) => {
    setClosedIds((prev) => new Set([...prev, id]));
  }, []);

  const visible = tickets.filter((t) => !closedIds.has(t.id));

  if (visible.length === 0) {
    return (
      <EmptyState
        icon={ClipboardCheck}
        title="Queue is clear"
        description="All tickets requiring review have been handled. New tickets needing attention will appear here automatically."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {visible.map((ticket) => (
        <ReviewCard key={ticket.id} ticket={ticket} onClose={handleClose} />
      ))}
    </div>
  );
}
