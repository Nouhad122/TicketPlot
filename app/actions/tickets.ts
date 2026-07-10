"use server";

import { createServerClient } from "@/lib/supabase-server";

export interface ActionResult {
  success: boolean;
  error?: string;
}

async function callTicketWebhook(body: Record<string, unknown>): Promise<ActionResult> {
  const webhookUrl = process.env.NEXT_PUBLIC_N8N_TICKET_ACTION_WEBHOOK_URL;
  if (!webhookUrl) {
    return { success: false, error: "Ticket action service is not configured." };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    // Always try to parse JSON — n8n returns { success, error, message } even on HTTP 200
    let data: Record<string, unknown> = {};
    try {
      data = await res.json();
    } catch {
      // Non-JSON response (unexpected)
    }

    if (!res.ok || data.success === false) {
      const msg =
        (data.message as string) ??
        (data.error as string) ??
        `Request failed (${res.status}).`;
      console.error("[ticketWebhook] error:", data.error ?? res.status, msg);
      return { success: false, error: msg };
    }

    return { success: true };
  } catch (err) {
    console.error("[ticketWebhook] fetch failed:", err);
    return { success: false, error: "Network error. Please check your connection." };
  }
}

export async function assignTicketAction(ticketId: string): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Not authenticated." };

  return callTicketWebhook({ ticketId, action: "assign", assignedTo: user.id });
}

export async function unassignTicketAction(ticketId: string): Promise<ActionResult> {
  return callTicketWebhook({ ticketId, action: "unassign" });
}

export async function closeTicketAction(ticketId: string): Promise<ActionResult> {
  return callTicketWebhook({ ticketId, action: "close" });
}

export async function retryTicketAction(ticketId: string): Promise<ActionResult> {
  return callTicketWebhook({ ticketId, action: "retry" });
}

export async function sendReplyAction(
  ticketId: string,
  reply: string
): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Not authenticated." };

  return callTicketWebhook({
    ticketId,
    action: "manual_reply",
    reply,
    currentUserId: user.id,
  });
}
