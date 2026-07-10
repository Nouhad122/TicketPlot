import { Badge } from "@/components/ui/badge";
import { STATUS_LABELS } from "@/lib/formatters";
import type { TicketStatus } from "@/types";

const STATUS_VARIANT: Record<
  TicketStatus,
  "default" | "success" | "warning" | "destructive" | "info" | "purple" | "indigo" | "orange"
> = {
  processing: "info",
  ready_to_send: "purple",
  retrying: "orange",
  awaiting_review: "warning",
  assigned: "indigo",
  sent: "success",
  failed: "destructive",
  closed: "default",
};

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge variant={STATUS_VARIANT[status]} className={className}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}
