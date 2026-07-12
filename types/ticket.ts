export type TicketStatus =
  | "processing"
  | "ready_to_send"
  | "retrying"
  | "awaiting_review"
  | "assigned"
  | "sent"
  | "failed"
  | "closed";

export type TicketUrgency = "low" | "medium" | "high";

export type TicketCategory =
  | "billing"
  | "technical"
  | "general"
  | "account"
  | "refund"
  | "other";

export type TicketSentiment = "positive" | "neutral" | "negative" | "frustrated";

export type TicketLanguage = "en" | "fr" | "ar" | "es" | "de";

export interface Ticket {
  id: string;
  customer_name: string;
  customer_email: string;
  subject: string;
  message: string;
  category: TicketCategory;
  urgency: TicketUrgency;
  // Nullable: may be absent while the n8n/Gemini workflow is still processing
  sentiment: TicketSentiment | null;
  language: TicketLanguage | null;
  summary: string | null;
  ai_response: string | null;
  manual_response?: string | null;
  status: TicketStatus;
  retry_count: number;
  error_message?: string | null;
  created_at: string;
  sent_at?: string | null;
  assigned_to?: string | null;
  handled_by?: string | null;
  closed_at?: string | null;
}

export interface DashboardStats {
  totalTickets: number;
  sentTickets: number;
  awaitingReview: number;
  failedTickets: number;
}
