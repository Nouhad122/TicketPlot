import type { Metadata } from "next";
import { SubmitTicketForm } from "@/components/submit/SubmitTicketForm";

export const metadata: Metadata = {
  title: "Submit a Ticket — TicketPilot",
};

export default function SubmitTicketPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">TP</span>
          </div>
          <span className="text-slate-900 font-semibold text-lg tracking-tight">
            TicketPilot
          </span>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <div className="mb-7">
            <h1 className="text-2xl font-bold text-slate-900">Get support</h1>
            <p className="text-slate-500 text-sm mt-1">
              Describe your issue and our AI will respond within minutes.
            </p>
          </div>

          <SubmitTicketForm />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Powered by TicketPilot AI · Responses delivered to your inbox
        </p>
      </div>
    </div>
  );
}
