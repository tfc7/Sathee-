import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SatheeButton } from "../../components/shared/SatheeButton";

// SECURITY: Before shipping, bind every admin screen to Supabase role checks plus audit logs so helpers cannot overreach.

// ════════════════════════════════════
// WHAT THIS DOES: Gentle placeholder for the internal Sathee operations console.
// FEATURE:        Admin dashboard entry — later shows SOS alerts, KYC queues, and payout audits.
// SECURITY:        Only verified staff accounts should ever see this stack in production builds.
// ════════════════════════════════════

export default function AdminHome() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="font-heading text-3xl text-white">Care team console</Text>
      <Text className="mt-3 font-body text-base text-slate-300">
        This quiet space will soon help you keep every traveller safe, every Sathee supported, and every hotel proud.
      </Text>

      <View className="mt-10 rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <Text className="font-body text-sm text-slate-300">
          When you are ready, this panel will light up with SOS signals, KYC queues, and payout health — all behind
          careful permissions.
        </Text>
      </View>

      <View className="mt-auto pt-10">
        <SatheeButton label="Back to welcome hub" onPress={() => router.push("/")} />
      </View>
    </SafeAreaView>
  );
}
