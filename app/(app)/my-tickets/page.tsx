import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { RealtimeMyTicketsClient } from "@/components/tickets/RealtimeMyTicketsClient";
import { ticketService } from "@/services";
import { createServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My Tickets — TicketPilot" };

export default async function MyTicketsPage() {
  const [tickets, supabase] = await Promise.all([
    ticketService.getTickets(),
    createServerClient(),
  ]);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div>
      <Navbar title="My Tickets" />
      <div className="p-6">
        <RealtimeMyTicketsClient initialTickets={tickets} currentUserId={user.id} />
      </div>
    </div>
  );
}
