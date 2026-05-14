import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SatheeButton } from "../../components/shared/SatheeButton";
import { SatheeTierBadge } from "../../components/tiers/SatheeTierBadge";
import { SATHEE_REGISTRATION_FEES, SATHEE_UPGRADE_FEES } from "../../constants/fees";

// SECURITY: Real upgrade charges must recompute fees on the server (Supabase Edge Function) before Khalti runs — phones can lie.

// ════════════════════════════════════
// WHAT THIS DOES: Shows Sathees their home base with upgrade hints pulled from the shared fees file.
// FEATURE:        Sathee dashboard shell — registration + upgrade amounts always come from constants/fees.ts.
// TIER LOGIC:     Highlights Local vs Professional pricing using imported constants (no hard-coded NPR values).
// SECURITY:       Reminds future-you that upgrades must be verified server-side before money moves.
// ════════════════════════════════════

export default function SatheeDashboard() {
  return (
    <SafeAreaView className="flex-1 bg-sathee-background px-6 py-8 dark:bg-slate-950">
      <Text className="font-heading text-3xl text-sathee-ink dark:text-slate-50">Sathee dashboard</Text>
      <Text className="mt-3 font-body text-base text-sathee-muted dark:text-slate-300">
        Want to reach more tourists? Upgrade your tier when you feel ready — we will celebrate with you.
      </Text>

      <View className="mt-8 gap-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
        <Text className="font-headingSemi text-lg text-sathee-ink dark:text-slate-100">Your tier story</Text>
        <SatheeTierBadge tier="local" size="large" />
        <Text className="font-body text-sm text-sathee-muted dark:text-slate-300">
          Local Sathee registration: NPR {SATHEE_REGISTRATION_FEES.local.toLocaleString("en-NP")}
        </Text>
        <SatheeTierBadge tier="professional" size="large" />
        <Text className="font-body text-sm text-sathee-muted dark:text-slate-300">
          Professional Sathee registration: NPR {SATHEE_REGISTRATION_FEES.professional.toLocaleString("en-NP")}
        </Text>
        <Text className="font-body text-sm text-sathee-muted dark:text-slate-300">
          Upgrade from Local to Professional (difference only): NPR{" "}
          {SATHEE_UPGRADE_FEES.local_to_professional.toLocaleString("en-NP")}
        </Text>
      </View>

      <View className="mt-auto pt-10">
        <SatheeButton label="Back to welcome hub" onPress={() => router.push("/")} />
      </View>
    </SafeAreaView>
  );
}
