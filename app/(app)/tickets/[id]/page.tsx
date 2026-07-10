import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ticketService } from "@/services";
import { createServerClient } from "@/lib/supabase-server";
import { Navbar } from "@/components/layout/Navbar";
import { RealtimeTicketDetail } from "@/components/tickets/RealtimeTicketDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `${id} — TicketPilot` };
}

export default async function TicketDetailPage({ params }: Props) {
  const { id } = await params;
  const [ticket, supabase] = await Promise.all([
    ticketService.getTicketById(id),
    createServerClient(),
  ]);
  if (!ticket) notFound();

  const { data: agents } = await supabase
    .from("profiles")
    .select("id, full_name, email, role")
    .order("full_name", { ascending: true });

  return (
    <div>
      <Navbar title="Ticket Details" />
      <RealtimeTicketDetail initialTicket={ticket} agents={agents ?? []} />
    </div>
  );
}
