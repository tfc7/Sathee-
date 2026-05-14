import { create } from "zustand";

// ════════════════════════════════════
// WHAT THIS DOES: Remembers lightweight UI state for the whole app (which portal you picked last time).
// FEATURE:        Portal selection, future auth session flags.
// SECURITY:        Do not store passwords here — Supabase handles secrets safely.
// ════════════════════════════════════

export type Portal = "tourist" | "sathee" | "hotel" | "admin" | null;

type SessionState = {
  activePortal: Portal;
  setActivePortal: (portal: Portal) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  activePortal: null,
  setActivePortal: (portal) => set({ activePortal: portal }),
}));
