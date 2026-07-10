"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, UserCheck, CheckCircle, Loader2, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UrgencyBadge } from "@/components/tickets/UrgencyBadge";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS, formatDateTime } from "@/lib/formatters";
import type { Ticket } from "@/types";
import {
  assignTicketAction,
  closeTicketAction,
} from "@/app/actions/tickets";

interface ReviewCardProps {
  ticket: Ticket;
  onClose: (id: string) => void;
}

export function ReviewCard({ ticket, onClose }: ReviewCardProps) {
  const [isAssigned, setIsAssigned] = useState(!!ticket.assigned_to);
  const [loadingAssign, setLoadingAssign] = useState(false);
  const [loadingClose, setLoadingClose] = useState(false);

  async function handleAssign() {
    setLoadingAssign(true);
    const result = await assignTicketAction(ticket.id);
    setLoadingAssign(false);

    if (result.success) {
      setIsAssigned(true);
      toast.success("Ticket assigned to you.");
    } else {
      toast.error(result.error ?? "Failed to assign ticket.");
    }
  }

  async function handleClose() {
    setLoadingClose(true);
    const result = await closeTicketAction(ticket.id);
    setLoadingClose(false);

    if (result.success) {
      toast.success("Ticket closed.");
      onClose(ticket.id);
    } else {
      toast.error(result.error ?? "Failed to close ticket.");
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-5">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-semibold text-indigo-600">
              {ticket.id}
            </span>
            <UrgencyBadge urgency={ticket.urgency} />
            <Badge variant="default" className="text-xs">
              {CATEGORY_LABELS[ticket.category]}
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {formatDateTime(ticket.created_at)}
          </div>
        </div>

        {/* Customer */}
        <div className="mb-2">
          <p className="text-sm font-semibold text-slate-900">{ticket.customer_name}</p>
          <p className="text-xs text-slate-400">{ticket.customer_email}</p>
        </div>

        {/* Subject */}
        <p className="text-sm font-medium text-slate-800 mb-2">{ticket.subject}</p>

        {/* Message excerpt */}
        <p className="text-sm text-slate-500 line-clamp-2 mb-4">{ticket.message}</p>

        {/* AI Summary */}
        <div className="mb-4 rounded-lg bg-indigo-50 border border-indigo-100 px-3 py-2">
          <p className="text-xs font-medium text-indigo-700 mb-0.5">AI Summary</p>
          <p className="text-xs text-indigo-600 line-clamp-2">
            {ticket.summary ?? "AI analysis pending…"}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button asChild variant="default" size="sm">
            <Link href={`/tickets/${ticket.id}`}>
              <ExternalLink className="w-3.5 h-3.5" />
              View Details
            </Link>
          </Button>

          {!isAssigned ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleAssign}
              disabled={loadingAssign}
            >
              {loadingAssign ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <UserCheck className="w-3.5 h-3.5" />
              )}
              Assign to Me
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled
              className="text-emerald-600 border-emerald-200 bg-emerald-50"
            >
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              Assigned
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            disabled={loadingClose}
            className="text-slate-500 hover:text-slate-700 ml-auto"
          >
            {loadingClose ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle className="w-3.5 h-3.5" />
            )}
            Close
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
