import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { RealtimeReviewQueue } from "@/components/review/RealtimeReviewQueue";
import { reviewQueueService } from "@/services";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Review Queue — TicketPilot" };

export default async function ReviewQueuePage() {
  const queue = await reviewQueueService.getQueueTickets();

  return (
    <div>
      <Navbar title="Review Queue" />
      <div className="p-6 space-y-4">
        <RealtimeReviewQueue initialTickets={queue} />
      </div>
    </div>
  );
}
