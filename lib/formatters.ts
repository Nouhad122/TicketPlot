import type { TicketCategory, TicketLanguage, TicketSentiment, TicketStatus, TicketUrgency } from "@/types";

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...opts,
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export const STATUS_LABELS: Record<TicketStatus, string> = {
  processing: "Processing",
  ready_to_send: "Ready to Send",
  retrying: "Retrying",
  awaiting_review: "Awaiting Review",
  assigned: "Assigned",
  sent: "Sent",
  failed: "Failed",
  closed: "Closed",
};

export const URGENCY_LABELS: Record<TicketUrgency, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const CATEGORY_LABELS: Record<TicketCategory, string> = {
  billing: "Billing",
  technical: "Technical",
  general: "General",
  account: "Account",
  refund: "Refund",
  other: "Other",
};

export const SENTIMENT_LABELS: Record<TicketSentiment, string> = {
  positive: "Positive",
  neutral: "Neutral",
  negative: "Negative",
  frustrated: "Frustrated",
};

export const LANGUAGE_LABELS: Record<TicketLanguage, string> = {
  en: "English",
  fr: "French",
  ar: "Arabic",
  es: "Spanish",
  de: "German",
};
