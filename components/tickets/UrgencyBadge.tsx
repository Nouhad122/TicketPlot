import { Badge } from "@/components/ui/badge";
import { URGENCY_LABELS } from "@/lib/formatters";
import type { TicketUrgency } from "@/types";

const URGENCY_VARIANT: Record<
  TicketUrgency,
  "default" | "warning" | "destructive"
> = {
  low: "default",
  medium: "warning",
  high: "destructive",
};

interface UrgencyBadgeProps {
  urgency: TicketUrgency;
  className?: string;
}

export function UrgencyBadge({ urgency, className }: UrgencyBadgeProps) {
  const key = urgency?.toLowerCase() as TicketUrgency;
  return (
    <Badge variant={URGENCY_VARIANT[key] ?? "default"} className={className}>
      {URGENCY_LABELS[key] ?? urgency}
    </Badge>
  );
}
