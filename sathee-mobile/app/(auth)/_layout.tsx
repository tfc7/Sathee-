import { Stack } from "expo-router";

// ════════════════════════════════════
// WHAT THIS DOES: Groups every future login, onboarding, and KYC screen in one neat stack.
// FEATURE:        Auth journey for tourists, Sathees, and hotels before they reach their portal.
// ════════════════════════════════════

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
