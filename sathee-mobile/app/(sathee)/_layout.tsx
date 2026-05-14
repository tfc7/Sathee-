import { Stack } from "expo-router";

// ════════════════════════════════════
// WHAT THIS DOES: Groups Sathee-only tools like bookings, earnings, and tier upgrades.
// FEATURE:        Sathee portal navigation shell.
// ════════════════════════════════════

export default function SatheeLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
