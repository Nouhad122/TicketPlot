import { createClient } from "@/lib/supabase";
import type { Ticket } from "@/types";

export const reviewQueueService = {
  async getQueueTickets(): Promise<Ticket[]> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("tickets")
      .select("*")
      .eq("status", "awaiting_review")
      .is("closed_at", null) // only tickets admin has not yet closed
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []) as Ticket[];
  },
};
