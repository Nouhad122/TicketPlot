import type {
  TicketCategory,
  TicketLanguage,
  TicketSentiment,
  TicketStatus,
  TicketUrgency,
} from "./ticket";

// ---------------------------------------------------------------------------
// Row shapes (what Supabase returns from SELECT)
// ---------------------------------------------------------------------------

export interface DbTicketRow {
  id: string;
  created_at: string;
  customer_name: string;
  customer_email: string;
  subject: string;
  message: string;
  category: TicketCategory;
  urgency: TicketUrgency;
  sentiment: TicketSentiment | null;
  language: TicketLanguage | null;
  summary: string | null;
  ai_response: string | null;
  manual_response: string | null;
  status: TicketStatus;
  retry_count: number;
  error_message: string | null;
  sent_at: string | null;
  assigned_to: string | null;
  closed_at: string | null;
}

export interface DbUserRow {
  id: string;
  created_at: string;
  name: string;
  email: string;
  role: "admin" | "agent" | "viewer";
}

export interface DbTicketEventRow {
  id: string;
  ticket_id: string;
  event_type: string;
  event_description: string | null;
  created_at: string;
}

// ---------------------------------------------------------------------------
// Database type — shaped to match @supabase/supabase-js v2 generic contract
// ---------------------------------------------------------------------------

export interface Database {
  public: {
    Tables: {
      tickets: {
        Row: DbTicketRow;
        Insert: {
          id?: string;
          created_at?: string;
          customer_name: string;
          customer_email: string;
          subject: string;
          message: string;
          category?: TicketCategory;
          urgency?: TicketUrgency;
          sentiment?: TicketSentiment | null;
          language?: TicketLanguage | null;
          summary?: string | null;
          ai_response?: string | null;
          manual_response?: string | null;
          status?: TicketStatus;
          retry_count?: number;
          error_message?: string | null;
          sent_at?: string | null;
          assigned_to?: string | null;
          closed_at?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          customer_name?: string;
          customer_email?: string;
          subject?: string;
          message?: string;
          category?: TicketCategory;
          urgency?: TicketUrgency;
          sentiment?: TicketSentiment | null;
          language?: TicketLanguage | null;
          summary?: string | null;
          ai_response?: string | null;
          manual_response?: string | null;
          status?: TicketStatus;
          retry_count?: number;
          error_message?: string | null;
          sent_at?: string | null;
          assigned_to?: string | null;
          closed_at?: string | null;
        };
        Relationships: [];
      };
      users: {
        Row: DbUserRow;
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          email: string;
          role?: "admin" | "agent" | "viewer";
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          email?: string;
          role?: "admin" | "agent" | "viewer";
        };
        Relationships: [];
      };
      ticket_events: {
        Row: DbTicketEventRow;
        Insert: {
          id?: string;
          ticket_id: string;
          event_type: string;
          event_description?: string | null;
          created_at?: string;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}
