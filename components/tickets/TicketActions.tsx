"use client";

import { useState, useEffect } from "react";
import { UserCheck, UserMinus, CheckCircle, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useAuth } from "@/contexts/auth-context";
import {
  assignTicketAction,
  unassignTicketAction,
  closeTicketAction,
  retryTicketAction,
} from "@/app/actions/tickets";

type AssignedState = "none" | "me" | "other";

function resolveAssigned(
  assignedTo: string | null | undefined,
  currentUserId: string
): AssignedState {
  if (!assignedTo) return "none";
  if (assignedTo === currentUserId) return "me";
  return "other";
}

interface TicketActionsProps {
  ticketId: string;
  initialAssignedTo?: string | null;
  initialStatus: string;
  initialClosedAt?: string | null;
}

export function TicketActions({
  ticketId,
  initialAssignedTo,
  initialStatus,
  initialClosedAt,
}: TicketActionsProps) {
  const { currentUser, isAdmin } = useAuth();
  const userId = currentUser.id;

  const [assignedState, setAssignedState] = useState<AssignedState>(
    resolveAssigned(initialAssignedTo, userId)
  );
  const [closed, setClosed] = useState(
    !!initialClosedAt || initialStatus === "closed"
  );
  const [retried, setRetried] = useState(false);
  const [loadingAssign, setLoadingAssign] = useState(false);
  const [loadingClose, setLoadingClose] = useState(false);
  const [loadingRetry, setLoadingRetry] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  useEffect(() => {
    setAssignedState(resolveAssigned(initialAssignedTo, userId));
  }, [initialAssignedTo, userId]);

  useEffect(() => {
    setClosed(!!initialClosedAt || initialStatus === "closed");
  }, [initialClosedAt, initialStatus]);

  // Admins can act on any ticket; agents only on tickets assigned to them
  const canActOnTicket = isAdmin || assignedState === "me";

  async function handleAssign() {
    setLoadingAssign(true);
    const result = await assignTicketAction(ticketId);
    setLoadingAssign(false);

    if (result.success) {
      setAssignedState("me");
      toast.success("Ticket assigned to you.");
    } else {
      toast.error(result.error ?? "Failed to assign ticket.");
    }
  }

  async function handleUnassign() {
    setLoadingAssign(true);
    const result = await unassignTicketAction(ticketId);
    setLoadingAssign(false);

    if (result.success) {
      setAssignedState("none");
      toast.success("Ticket unassigned.");
    } else {
      toast.error(result.error ?? "Failed to unassign ticket.");
    }
  }

  async function handleRetry() {
    setLoadingRetry(true);
    const result = await retryTicketAction(ticketId);
    setLoadingRetry(false);

    if (result.success) {
      setRetried(true);
      toast.success("Retry triggered. The ticket is being reprocessed.");
    } else {
      toast.error(result.error ?? "Failed to retry ticket.");
    }
  }

  async function handleClose() {
    setShowCloseConfirm(false);
    setLoadingClose(true);
    const result = await closeTicketAction(ticketId);
    setLoadingClose(false);

    if (result.success) {
      setClosed(true);
      toast.success("Ticket closed.");
    } else {
      toast.error(result.error ?? "Failed to close ticket.");
    }
  }

  return (
    <>
      <div className="flex items-center gap-2">
        {/* Assign / Unassign */}
        {assignedState === "none" ? (
          <Button
            variant="outline"
            size="sm"
            onClick={handleAssign}
            disabled={loadingAssign || closed}
          >
            {loadingAssign ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserCheck className="w-4 h-4" />
            )}
            Assign to Me
          </Button>
        ) : assignedState === "me" ? (
          <Button
            variant="outline"
            size="sm"
            onClick={handleUnassign}
            disabled={loadingAssign || closed}
            className="text-red-600 border-red-200 bg-red-50 hover:text-red-600 hover:bg-red-100 hover:border-red-300"
          >
            {loadingAssign ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserMinus className="w-4 h-4" />
            )}
            Unassign
          </Button>
        ) : isAdmin ? (
          // Admin can force-unassign tickets assigned to other agents
          <Button
            variant="outline"
            size="sm"
            onClick={handleUnassign}
            disabled={loadingAssign || closed}
            className="text-slate-600"
          >
            {loadingAssign ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserMinus className="w-4 h-4" />
            )}
            Unassign
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled className="text-slate-500">
            <UserCheck className="w-4 h-4" />
            Assigned
          </Button>
        )}

        {/* Retry — only for failed tickets the user can act on */}
        {initialStatus === "failed" && canActOnTicket &&
          (retried ? (
            <Button
              variant="outline"
              size="sm"
              disabled
              className="text-indigo-600 border-indigo-200 bg-indigo-50"
            >
              <RefreshCw className="w-4 h-4" />
              Retrying…
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRetry}
              disabled={loadingRetry}
            >
              {loadingRetry ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Retry
            </Button>
          ))}

        {/* Close — only for tickets the user can act on */}
        {canActOnTicket && (
          closed ? (
            <Button variant="outline" size="sm" disabled className="text-slate-400">
              <CheckCircle className="w-4 h-4" />
              Ticket Closed
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCloseConfirm(true)}
              disabled={loadingClose}
              className="text-slate-700"
            >
              {loadingClose ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4" />
              )}
              Close Ticket
            </Button>
          )
        )}
      </div>

      <ConfirmDialog
        open={showCloseConfirm}
        title="Close this ticket?"
        description="This will permanently close the ticket. This action cannot be undone."
        confirmLabel="Close Ticket"
        onConfirm={handleClose}
        onCancel={() => setShowCloseConfirm(false)}
        loading={loadingClose}
      />
    </>
  );
}
