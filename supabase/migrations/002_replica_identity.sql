-- Enable full-row replication so Supabase Realtime UPDATE events include
-- the old row values (old.status, old.closed_at, etc.) alongside the new ones.
-- Required for correct delta-based KPI updates on the dashboard.
ALTER TABLE public.tickets REPLICA IDENTITY FULL;
ALTER TABLE public.users REPLICA IDENTITY FULL;
ALTER TABLE public.ticket_events REPLICA IDENTITY FULL;
