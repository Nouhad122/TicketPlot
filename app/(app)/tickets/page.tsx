import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { RealtimeTicketsClient } from "@/components/tickets/RealtimeTicketsClient";
import { ticketService } from "@/services";
import { createServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tickets — TicketPilot" };

export default async function TicketsPage() {
  const [tickets, supabase] = await Promise.all([
    ticketService.getTickets(),
    createServerClient(),
  ]);

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, email, role")
    .order("full_name", { ascending: true });

  return (
    <div>
      <Navbar title="Tickets" />
      <div className="p-6">
        <RealtimeTicketsClient initialTickets={tickets} profiles={profiles ?? []} />
      </div>
    </div>
  );
}
