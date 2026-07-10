"use server";

import { createServerClient } from "@/lib/supabase-server";
import type { ActionResult } from "./tickets";

export async function adminAssignTicketAction(
  ticketId: string,
  agentId: string
): Promise<ActionResult> {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Not authenticated." };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    return { success: false, error: "Only admins can assign tickets to agents." };
  }

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_TICKET_ACTION_WEBHOOK_URL;
  if (!webhookUrl) {
    return { success: false, error: "Ticket action service is not configured." };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ticketId,
        action: "assign_to_agent",
        agentId,
        currentUserId: user.id,
        currentUserRole: profile.role,
      }),
    });

    let data: Record<string, unknown> = {};
    try {
      data = await res.json();
    } catch {
      // non-JSON response
    }

    if (!res.ok || data.success === false) {
      const msg =
        (data.message as string) ??
        (data.error as string) ??
        `Request failed (${res.status}).`;
      console.error("[adminAssign] webhook error:", data.error ?? res.status, msg);
      return { success: false, error: msg };
    }

    return { success: true };
  } catch (err) {
    console.error("[adminAssign] fetch failed:", err);
    return { success: false, error: "Network error. Please check your connection." };
  }
}
