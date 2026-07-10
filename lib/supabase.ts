import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createBrowserClient as createSSRBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// For server-side services (data queries without auth context)
export function createClient() {
  return createSupabaseClient(supabaseUrl, supabaseAnonKey);
}

// Cookie-based browser client for client components — persists sessions across refreshes
let _browserClient: ReturnType<typeof createSSRBrowserClient> | null = null;

export function createBrowserClient() {
  if (!_browserClient) {
    _browserClient = createSSRBrowserClient(supabaseUrl, supabaseAnonKey);
  }
  return _browserClient;
}
