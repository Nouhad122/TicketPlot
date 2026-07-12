"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { createBrowserClient } from "@/lib/supabase";
import { StatusBadge } from "@/components/tickets/StatusBadge";
import { UrgencyBadge } from "@/components/tickets/UrgencyBadge";
import { TicketActions } from "@/components/tickets/TicketActions";
import { AdminAssignSection } from "@/components/tickets/AdminAssignSection";
import { ReplyBox } from "@/components/tickets/ReplyBox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORY_LABELS,
  LANGUAGE_LABELS,
  SENTIMENT_LABELS,
  URGENCY_LABELS,
  formatDateTime,
} from "@/lib/formatters";
import type { Ticket, TicketCategory, TicketLanguage, TicketSentiment, TicketUrgency, Profile } from "@/types";
import type { DbTicketRow } from "@/types/database";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

function label<K extends string>(map: Record<K, string>, value: K | null | undefined): string {
  if (value == null) return "Pending";
  const v = value as string;
  // Try exact match first, then lowercase (n8n may store "Refund" instead of "refund")
  return map[v as K] ?? map[v.toLowerCase() as K] ?? v;
}

interface RealtimeTicketDetailProps {
  initialTicket: Ticket;
  agents: Profile[];
}

export function RealtimeTicketDetail({ initialTicket, agents }: RealtimeTicketDetailProps) {
  const { currentUser, currentProfile } = useAuth();
  const currentUserId = currentUser.id;
  const currentUserEmail = currentProfile.email;
  const [ticket, setTicket] = useState<Ticket>(initialTicket);
  const isManualResponse = ticket.ai_response == null && ticket.manual_response != null;
  const response = ticket.ai_response ?? ticket.manual_response;

  useEffect(() => {
    const supabase = createBrowserClient();
    const ticketId = initialTicket.id;

    const channel = supabase
      .channel(`ticket-detail-${ticketId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload: RealtimePostgresChangesPayload<DbTicketRow>) => {
          if (
            payload.eventType === "UPDATE" &&
            (payload.new as unknown as Ticket).id === ticketId
          ) {
            setTicket(payload.new as unknown as Ticket);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [initialTicket.id]);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/tickets"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tickets
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-semibold text-indigo-600">
                {ticket.id}
              </span>
              <StatusBadge status={ticket.status} />
              {ticket.urgency && <UrgencyBadge urgency={ticket.urgency} />}
            </div>
            <h1 className="text-xl font-semibold text-slate-900 leading-snug">
              {ticket.subject}
            </h1>
            <p className="text-sm text-slate-500">
              Received {formatDateTime(ticket.created_at)}
            </p>
          </div>

          <TicketActions
            ticketId={ticket.id}
            initialAssignedTo={ticket.assigned_to}
            initialStatus={ticket.status}
            initialClosedAt={ticket.closed_at}
          />
        </div>
      </div>

      {/* Error banner */}
      {ticket.status === "failed" && ticket.error_message && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-800">Delivery Failed</p>
            <p className="text-sm text-red-600 mt-0.5">{ticket.error_message}</p>
          </div>
        </div>
      )}

      {/* Admin: Assign to Agent */}
      <AdminAssignSection
        ticketId={ticket.id}
        agents={agents}
        currentAssignedTo={ticket.assigned_to}
      />

      {/* Customer + Ticket Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Field label="Name" value={ticket.customer_name} />
            <Field
              label="Email"
              value={
                <a
                  href={`mailto:${ticket.customer_email}`}
                  className="text-indigo-600 hover:underline"
                >
                  {ticket.customer_email}
                </a>
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Ticket Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Field label="Subject" value={ticket.subject} />
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">Message</p>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-6">
                {ticket.message}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Analysis */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">AI Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <AnalysisChip
              label="Category"
              value={label(CATEGORY_LABELS, ticket.category as TicketCategory | null)}
              variant="indigo"
            />
            <AnalysisChip
              label="Urgency"
              value={label(URGENCY_LABELS, ticket.urgency as TicketUrgency | null)}
              variant={
                ticket.urgency?.toLowerCase() === "high"
                  ? "destructive"
                  : ticket.urgency?.toLowerCase() === "medium"
                  ? "warning"
                  : "default"
              }
            />
            <AnalysisChip
              label="Sentiment"
              value={label(SENTIMENT_LABELS, ticket.sentiment as TicketSentiment | null)}
              variant={
                ticket.sentiment?.toLowerCase() === "frustrated" ||
                ticket.sentiment?.toLowerCase() === "negative"
                  ? "destructive"
                  : ticket.sentiment?.toLowerCase() === "positive"
                  ? "success"
                  : "default"
              }
            />
            <AnalysisChip
              label="Language"
              value={label(LANGUAGE_LABELS, ticket.language as TicketLanguage | null)}
              variant="default"
            />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Summary</p>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-3 border border-slate-100">
              {ticket.summary ?? "AI analysis pending…"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* AI Response */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Response</CardTitle>
            {isManualResponse ? (
              <Badge variant="success" className="text-xs">
                Manual Response
              </Badge>
            ) : ticket.status === "awaiting_review" ? (
              <Badge variant="warning" className="text-xs">
                Human Review
              </Badge>
            ) : (
              <Badge variant="indigo" className="text-xs">
                AI Generated
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {isManualResponse ? (
            <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {response}
              </p>
            </div>
          ) : ticket.status === "awaiting_review" ? (
            <div className="rounded-lg border border-amber-100 bg-amber-50/40 p-4">
              <p className="text-sm text-amber-700 leading-relaxed">
                This ticket has been escalated for human review. A team member will respond directly — no AI response will be generated.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {response ?? "AI response not yet generated."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Manual Reply — shown when a human agent needs to respond */}
      {(ticket.status === "awaiting_review" || ticket.status === "assigned") && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Manual Reply</CardTitle>
          </CardHeader>
          <CardContent>
            <ReplyBox
              ticketId={ticket.id}
              assignedTo={ticket.assigned_to ?? null}
              currentUserId={currentUserId}
            />
          </CardContent>
        </Card>
      )}

      {/* Metadata */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Metadata</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">Status</p>
              <StatusBadge status={ticket.status} />
            </div>
            <Field label="Retry Count" value={String(ticket.retry_count)} />
            <Field
              label="Sent At"
              value={ticket.sent_at ? formatDateTime(ticket.sent_at) : "—"}
            />
            <Field
              label="Assigned To"
              value={
                !ticket.assigned_to
                  ? "Unassigned"
                  : ticket.assigned_to === currentUserId
                  ? (currentUserEmail ?? ticket.assigned_to)
                  : "Another agent"
              }
            />
          </div>
        </CardContent>
      </Card>

    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500 mb-0.5">{label}</p>
      <p className="text-sm text-slate-900">{value}</p>
    </div>
  );
}

function AnalysisChip({
  label,
  value,
  variant,
}: {
  label: string;
  value: string;
  variant: "default" | "success" | "warning" | "destructive" | "info" | "indigo";
}) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5 text-center">
      <p className="text-xs font-medium text-slate-400 mb-1">{label}</p>
      <Badge variant={variant} className="text-xs">
        {value}
      </Badge>
    </div>
  );
}
