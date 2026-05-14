import { Stack } from "expo-router";

// ════════════════════════════════════
// WHAT THIS DOES: Separates trusted staff tools away from traveller, Sathee, and hotel experiences.
// FEATURE:        Admin portal navigation shell.
// SECURITY:        Future routes here must check Supabase roles before showing sensitive controls.
// ════════════════════════════════════

export default function AdminLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
