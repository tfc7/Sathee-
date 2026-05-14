import { Stack } from "expo-router";

// ════════════════════════════════════
// WHAT THIS DOES: Holds every traveller-facing screen (search Sathees, hotels, SOS, bookings).
// FEATURE:        Tourist portal navigation shell.
// ════════════════════════════════════

export default function TouristLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
