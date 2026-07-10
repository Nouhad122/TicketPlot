import Link from "next/link";
import { StatusBadge } from "@/components/tickets/StatusBadge";
import type { Ticket } from "@/types";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

interface RecentActivityProps {
  tickets: Ticket[];
}

export function RecentActivity({ tickets }: RecentActivityProps) {
  return (
    <div className="space-y-1">
      {tickets.map((ticket) => (
        <Link
          key={ticket.id}
          href={`/tickets/${ticket.id}`}
          className="flex items-center gap-4 rounded-lg px-4 py-3 hover:bg-slate-50 transition-colors"
        >
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 truncate">
              {ticket.subject}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {ticket.customer_name} · {ticket.id}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <StatusBadge status={ticket.status} />
            <span className="text-xs text-slate-400">
              {formatTime(ticket.created_at)}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
