// ════════════════════════════════════
// WHAT THIS DOES: Trims and shortens any text a human types before it ever touches your database.
// FEATURE:        Shared validation helpers for registration forms, bios, and chat messages.
// SECURITY:        Truncating length blocks oversized payloads — injection attacks often rely on huge strings.
//                 Always pair this with Supabase-side validation inside Edge Functions for defense in depth.
// ════════════════════════════════════

const MAX_TEXT_LENGTH = 5000;

export function sanitizeTextInput(value: string): string {
  const trimmed = value.trim();
  if (trimmed.length > MAX_TEXT_LENGTH) {
    return trimmed.slice(0, MAX_TEXT_LENGTH);
  }
  return trimmed;
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return false;
  }
  // Simple friendly check — Supabase Auth will still be the final judge.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
