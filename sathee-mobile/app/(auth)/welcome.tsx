import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ════════════════════════════════════
// WHAT THIS DOES: Friendly placeholder for the future splash + onboarding story sequence.
// FEATURE:        Auth stack entry — will later animate mountains, handshake art, and warm copy.
// ════════════════════════════════════

export default function AuthWelcome() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-sathee-background px-6 dark:bg-slate-950">
      <Text className="text-center font-heading text-3xl text-sathee-teal">Sathee</Text>
      <Text className="mt-3 text-center font-body text-lg text-sathee-ink dark:text-slate-100">
        Every journey needs a Sathee.
      </Text>
      <Text className="mt-6 text-center font-body text-base text-sathee-muted dark:text-slate-300">
        Soon this space will walk new friends through photos, safety promises, and how Sathees are verified.
      </Text>
      <Pressable accessibilityRole="button" onPress={() => router.push("/")} className="mt-10">
        <Text className="text-center font-bodyMedium text-base text-sathee-teal">Back to portal chooser</Text>
      </Pressable>
    </SafeAreaView>
  );
}
