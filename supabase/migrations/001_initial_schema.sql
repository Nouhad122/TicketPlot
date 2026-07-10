-- ============================================================
-- TicketPilot — Initial Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

-- ---------------------------------------------------------------------------
-- TICKETS
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tickets (
  id             UUID          DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at     TIMESTAMPTZ   DEFAULT NOW() NOT NULL,

  -- Customer info (populated by n8n from incoming email)
  customer_name  TEXT          NOT NULL,
  customer_email TEXT          NOT NULL,
  subject        TEXT          NOT NULL,
  message        TEXT          NOT NULL,

  -- AI Classification (populated by n8n → Gemini)
  category       TEXT          NOT NULL DEFAULT 'other'
                   CHECK (category IN ('billing','technical','general','account','refund','other')),
  urgency        TEXT          NOT NULL DEFAULT 'medium'
                   CHECK (urgency IN ('low','medium','high')),
  sentiment      TEXT
                   CHECK (sentiment IN ('positive','neutral','negative','frustrated')),
  language       TEXT          DEFAULT 'en'
                   CHECK (language IN ('en','fr','ar','es','de')),
  summary        TEXT,
  ai_response    TEXT,

  -- Workflow state (managed by n8n)
  status         TEXT          NOT NULL DEFAULT 'processing'
                   CHECK (status IN ('processing','ready_to_send','retrying','awaiting_review','sent','failed')),
  retry_count    INTEGER       NOT NULL DEFAULT 0,
  error_message  TEXT,
  sent_at        TIMESTAMPTZ,

  -- Admin fields (managed by this dashboard)
  assigned_to    TEXT,
  closed_at      TIMESTAMPTZ
);

-- ---------------------------------------------------------------------------
-- USERS (admin portal users, separate from Supabase Auth)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  name       TEXT        NOT NULL,
  email      TEXT        NOT NULL UNIQUE,
  role       TEXT        NOT NULL DEFAULT 'agent'
               CHECK (role IN ('admin','agent','viewer'))
);

-- ---------------------------------------------------------------------------
-- TICKET EVENTS (audit trail)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ticket_events (
  id                  UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_id           UUID        NOT NULL REFERENCES public.tickets(id) ON DELETE CASCADE,
  event_type          TEXT        NOT NULL,
  event_description   TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ---------------------------------------------------------------------------
-- INDEXES
-- ---------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_tickets_status      ON public.tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at  ON public.tickets(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tickets_category    ON public.tickets(category);
CREATE INDEX IF NOT EXISTS idx_tickets_urgency     ON public.tickets(urgency);
CREATE INDEX IF NOT EXISTS idx_tickets_closed_at   ON public.tickets(closed_at);
CREATE INDEX IF NOT EXISTS idx_ticket_events_tid   ON public.ticket_events(ticket_id);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- Allows the anon key to read/write all rows.
-- Tighten these policies once Supabase Auth is integrated.
-- ---------------------------------------------------------------------------
ALTER TABLE public.tickets       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_all" ON public.tickets       FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all" ON public.users         FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "anon_all" ON public.ticket_events FOR ALL TO anon USING (true) WITH CHECK (true);
