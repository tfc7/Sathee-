import { createClient, SupabaseClient } from "@supabase/supabase-js";

import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  isSupabaseConfigured,
} from "../constants/config";

// ════════════════════════════════════
// WHAT THIS DOES: Opens one shared “phone line” between the app and your Supabase backend.
// FEATURE:        Login, database reads/writes, storage uploads, realtime chat later.
// SECURITY:        Uses the public anon key only — Row Level Security in Supabase must protect every table.
// ════════════════════════════════════

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured yet. Copy .env values from your Supabase dashboard into EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        // SECURITY: Short-lived access tokens limit damage if a token leaks — user must refresh periodically.
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }

  return client;
}

export function tryGetSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }
  return getSupabaseClient();
}
