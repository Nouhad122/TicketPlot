"use client";

import { useActionState } from "react";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  submitTicketAction,
  type SubmitTicketState,
} from "@/app/actions/submitTicket";

const initialState: SubmitTicketState = { status: "idle", message: "" };

export function SubmitTicketForm() {
  const [state, formAction, pending] = useActionState(
    submitTicketAction,
    initialState
  );

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-emerald-500" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900">
            Ticket Submitted
          </h2>
          <p className="text-sm text-slate-500 max-w-xs">
            Your ticket has been submitted and is being processed by TicketPilot
            AI.
          </p>
        </div>
        <a
          href="/submit-ticket"
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          Submit another ticket
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="customer_name">Your name</Label>
          <Input
            id="customer_name"
            name="customer_name"
            type="text"
            placeholder="Jane Smith"
            autoComplete="name"
            required
            className="h-10"
            disabled={pending}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="customer_email">Email address</Label>
          <Input
            id="customer_email"
            name="customer_email"
            type="email"
            placeholder="jane@example.com"
            autoComplete="email"
            required
            className="h-10"
            disabled={pending}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          type="text"
          placeholder="Brief description of your issue"
          required
          className="h-10"
          disabled={pending}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          name="message"
          placeholder="Describe your issue in detail…"
          required
          rows={5}
          disabled={pending}
          className="flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </div>

      {state.status === "error" && (
        <div className="flex items-start gap-3 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <p className="text-sm text-red-700">{state.message}</p>
        </div>
      )}

      <Button type="submit" className="w-full h-10" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit ticket
          </>
        )}
      </Button>
    </form>
  );
}
