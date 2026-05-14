import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SatheeButton } from "../components/shared/SatheeButton";
import { HotelTierBadge } from "../components/tiers/HotelTierBadge";
import { SatheeTierBadge } from "../components/tiers/SatheeTierBadge";
import { isSupabaseConfigured } from "../constants/config";
import { useSessionStore } from "../store/useSessionStore";

// ════════════════════════════════════
// WHAT THIS DOES: Warm welcome hub that lets someone pick which Sathee portal they want to explore first.
// FEATURE:        First screen travellers see — shows tagline, tier badge examples, and portal buttons.
// TIER LOGIC:     Demo badges show how Local vs Professional Sathees and hotel tiers will look in search.
// SECURITY:       Gently reminds you to finish Supabase keys before real login work begins.
// ════════════════════════════════════

export default function WelcomeHub() {
  const setActivePortal = useSessionStore((state) => state.setActivePortal);

  return (
    <SafeAreaView className="flex-1 bg-sathee-background px-6 py-8 dark:bg-slate-950">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text className="font-heading text-4xl text-sathee-teal">Sathee</Text>
        <Text className="mt-2 font-body text-lg text-sathee-ink dark:text-slate-100">
          Every journey needs a Sathee.
        </Text>
        <Text className="mt-4 font-body text-base leading-6 text-sathee-muted dark:text-slate-300">
          Welcome, traveller. Sathee connects you with verified local friends who know Nepal by heart — your
          Sathees.
        </Text>

        <View className="mt-8 rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-900">
          <Text className="font-headingSemi text-lg text-sathee-ink dark:text-slate-100">
            Peek at tier badges
          </Text>
          <Text className="mt-2 font-body text-sm text-sathee-muted dark:text-slate-300">
            Every Sathee card and hotel card will wear these friendly pills so you always know the level of care.
          </Text>
          <View className="mt-4 flex-row flex-wrap gap-3">
            <SatheeTierBadge tier="local" />
            <SatheeTierBadge tier="professional" />
          </View>
          <View className="mt-4 flex-row flex-wrap gap-3">
            <HotelTierBadge tier="budget" />
            <HotelTierBadge tier="vip" />
            <HotelTierBadge tier="vvip" />
            <HotelTierBadge tier="ultra_vip" />
          </View>
        </View>

        {!isSupabaseConfigured ? (
          <View className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/40 dark:bg-amber-500/10">
            <Text className="font-headingSemi text-base text-amber-900 dark:text-amber-100">
              Next gentle step
            </Text>
            <Text className="mt-2 font-body text-sm text-amber-900/80 dark:text-amber-50">
              Add your Supabase keys inside the hidden `.env` file so the app can talk to your real backend when you
              are ready.
            </Text>
          </View>
        ) : null}

        <View className="mt-10 gap-4">
          <SatheeButton
            label="Enter traveller home"
            onPress={() => {
              setActivePortal("tourist");
              router.push("/(tourist)/home");
            }}
          />
          <SatheeButton
            label="Open Sathee dashboard"
            variant="secondary"
            onPress={() => {
              setActivePortal("sathee");
              router.push("/(sathee)/dashboard");
            }}
          />
          <SatheeButton
            label="Open hotel lounge"
            onPress={() => {
              setActivePortal("hotel");
              router.push("/(hotel)/dashboard");
            }}
          />
          <SatheeButton
            label="Admin tools"
            onPress={() => {
              setActivePortal("admin");
              router.push("/(admin)");
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
