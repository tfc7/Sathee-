import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SatheeButton } from "../../components/shared/SatheeButton";
import { SatheeTierBadge } from "../../components/tiers/SatheeTierBadge";

// ════════════════════════════════════
// WHAT THIS DOES: First traveller screen — reassures them and previews how Sathee search will feel.
// FEATURE:        Tourist portal home before real data loads from Supabase.
// TIER LOGIC:     Shows a sample Local Sathee badge so the traveller learns the visual language early.
// ════════════════════════════════════

export default function TouristHome() {
  return (
    <SafeAreaView className="flex-1 bg-sathee-background px-6 py-8 dark:bg-slate-950">
      <Text className="font-heading text-3xl text-sathee-ink dark:text-slate-50">Hello, explorer</Text>
      <Text className="mt-3 font-body text-base text-sathee-muted dark:text-slate-300">
        Your Sathee is only a few taps away. Soon you will browse warm-hearted locals, compare tiers, and book with
        confidence.
      </Text>

      <View className="mt-8 rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
        <Text className="font-headingSemi text-lg text-sathee-ink dark:text-slate-100">Sample Sathee card</Text>
        <Text className="mt-1 font-body text-sm text-sathee-muted dark:text-slate-300">
          Ama Dablam village walks · English / नेपाली
        </Text>
        <View className="mt-4 flex-row items-center justify-between">
          <SatheeTierBadge tier="local" />
          <Text className="font-bodyMedium text-base text-sathee-teal">NPR 3,500 / day</Text>
        </View>
      </View>

      <View className="mt-auto pt-10">
        <SatheeButton label="Back to welcome hub" onPress={() => router.push("/")} />
      </View>
    </SafeAreaView>
  );
}
