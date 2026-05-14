import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SatheeButton } from "../../components/shared/SatheeButton";
import { HotelTierBadge } from "../../components/tiers/HotelTierBadge";
import { HOTEL_REGISTRATION_FEES, HOTEL_UPGRADE_FEES } from "../../constants/fees";

// ════════════════════════════════════
// WHAT THIS DOES: Gives hotel partners a calm overview of their tier and upgrade ladder straight from constants.
// FEATURE:        Hotel dashboard shell with aspirational tier badges.
// TIER LOGIC:     Shows all four hotel tiers and upgrade differences exactly as defined in constants/fees.ts.
// ════════════════════════════════════

export default function HotelDashboard() {
  return (
    <SafeAreaView className="flex-1 bg-sathee-background px-6 py-8 dark:bg-slate-950">
      <Text className="font-heading text-3xl text-sathee-ink dark:text-slate-50">Hotel lounge</Text>
      <Text className="mt-3 font-body text-base text-sathee-muted dark:text-slate-300">
        Your property deserves to feel as warm as a mountain home. These tiers help travellers understand your care
        level instantly.
      </Text>

      <View className="mt-8 gap-3 rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
        <HotelTierBadge tier="budget" />
        <Text className="font-body text-xs text-sathee-muted dark:text-slate-400">
          Registration NPR {HOTEL_REGISTRATION_FEES.budget.toLocaleString("en-NP")}
        </Text>
        <HotelTierBadge tier="vip" />
        <Text className="font-body text-xs text-sathee-muted dark:text-slate-400">
          Registration NPR {HOTEL_REGISTRATION_FEES.vip.toLocaleString("en-NP")}
        </Text>
        <HotelTierBadge tier="vvip" />
        <Text className="font-body text-xs text-sathee-muted dark:text-slate-400">
          Registration NPR {HOTEL_REGISTRATION_FEES.vvip.toLocaleString("en-NP")}
        </Text>
        <HotelTierBadge tier="ultra_vip" />
        <Text className="font-body text-xs text-sathee-muted dark:text-slate-400">
          Registration NPR {HOTEL_REGISTRATION_FEES.ultra_vip.toLocaleString("en-NP")}
        </Text>
        <Text className="mt-4 font-body text-sm text-sathee-muted dark:text-slate-300">
          Example upgrade difference Budget → VIP: NPR {HOTEL_UPGRADE_FEES.budget_to_vip.toLocaleString("en-NP")}
        </Text>
      </View>

      <View className="mt-auto pt-10">
        <SatheeButton label="Back to welcome hub" onPress={() => router.push("/")} />
      </View>
    </SafeAreaView>
  );
}
