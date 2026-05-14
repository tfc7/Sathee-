import Constants from "expo-constants";

type PublicEnvKey =
  | "EXPO_PUBLIC_SUPABASE_URL"
  | "EXPO_PUBLIC_SUPABASE_ANON_KEY"
  | "EXPO_PUBLIC_GOOGLE_MAPS_API_KEY"
  | "EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY"
  | "EXPO_PUBLIC_KHALTI_PUBLIC_KEY";

// ════════════════════════════════════
// WHAT THIS DOES: Reads public environment variables that Expo bakes into the app at build time.
// FEATURE:        Supabase URL/key, maps, Stripe publishable key, Khalti public key.
// SECURITY:        Never put secret/server keys here — only EXPO_PUBLIC_* values are safe for the phone app.
// ════════════════════════════════════

const extra = Constants.expoConfig?.extra as Record<string, string> | undefined;

function readEnv(key: PublicEnvKey): string {
  const fromProcess = process.env[key];
  if (fromProcess && fromProcess.length > 0) {
    return fromProcess;
  }
  if (extra && typeof extra[key] === "string") {
    return extra[key] as string;
  }
  return "";
}

export const SUPABASE_URL = readEnv("EXPO_PUBLIC_SUPABASE_URL");
export const SUPABASE_ANON_KEY = readEnv("EXPO_PUBLIC_SUPABASE_ANON_KEY");
export const GOOGLE_MAPS_API_KEY = readEnv("EXPO_PUBLIC_GOOGLE_MAPS_API_KEY");
export const STRIPE_PUBLISHABLE_KEY = readEnv("EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY");
export const KHALTI_PUBLIC_KEY = readEnv("EXPO_PUBLIC_KHALTI_PUBLIC_KEY");

export const isSupabaseConfigured =
  SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
