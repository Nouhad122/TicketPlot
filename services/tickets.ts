import { createClient } from "@/lib/supabase";
import type { Ticket } from "@/types";

export const ticketService = {
  async getTickets(): Promise<Ticket[]> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []) as Ticket[];
  },

  async getTicketById(id: string): Promise<Ticket | null> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("tickets")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      // PGRST116 = row not found
      if (error.code === "PGRST116") return null;
      throw new Error(error.message);
    }
    return data as Ticket;
  },
};
