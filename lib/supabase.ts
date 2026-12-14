import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// নতুন Supabase "publishable" key অথবা পুরনো "anon" key — যেটা দেওয়া থাকবে সেটাই নেবে
const anon = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anon);

let browserClient: SupabaseClient | null = null;

/** Browser client (singleton) — auth session persists in localStorage */
export function getBrowserSupabase(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  if (!browserClient) browserClient = createClient(url!, anon!);
  return browserClient;
}

/** Server client — no session, public reads only */
export function getServerSupabase(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  return createClient(url!, anon!, { auth: { persistSession: false } });
}

export const STORAGE_BUCKET = "portfolio";
