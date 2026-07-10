"use client";

import { useState, useEffect } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { sendReplyAction } from "@/app/actions/tickets";

interface ReplyBoxProps {
  ticketId: string;
  assignedTo: string | null;
  currentUserId: string | null;
}

export function ReplyBox({ ticketId, assignedTo, currentUserId }: ReplyBoxProps) {
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const canReply = !!assignedTo && assignedTo === currentUserId;

  const disabledMessage =
    !assignedTo
      ? "This ticket must be assigned to you before you can reply."
      : "This ticket is currently assigned to another agent.";

  // Clear auth error when assignment state changes via Realtime
  useEffect(() => {
    setAuthError(null);
  }, [assignedTo, currentUserId]);

  const isFormDisabled = loading || !canReply || !!authError;

  async function handleSend() {
    const trimmed = reply.trim();
    if (!trimmed || isFormDisabled) return;
    setLoading(true);
    setAuthError(null);
    const result = await sendReplyAction(ticketId, trimmed);
    setLoading(false);

    if (result.success) {
      setSent(true);
      setReply("");
      toast.success("Reply sent successfully.");
    } else {
      const msg = result.error ?? "Failed to send reply.";
      setAuthError(msg);
      toast.error(msg);
    }
  }

  if (sent) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3">
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
        <p className="text-sm text-emerald-700 font-medium">
          Reply sent — the customer will receive it shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Textarea
        placeholder="Type your reply to the customer…"
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        rows={5}
        disabled={isFormDisabled}
        className={!canReply ? "opacity-60 cursor-not-allowed" : ""}
      />

      {!canReply && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2.5">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-700">{disabledMessage}</p>
        </div>
      )}

      {authError && (
        <div className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2.5">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{authError}</p>
        </div>
      )}

      <Button
        onClick={handleSend}
        disabled={isFormDisabled || !reply.trim()}
        className="gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Reply
          </>
        )}
      </Button>
    </div>
  );
}
