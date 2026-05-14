import "../global.css";

import {
  Inter_400Regular,
  Inter_500Medium,
  useFonts as useInterFonts,
} from "@expo-google-fonts/inter";
import {
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts as usePoppinsFonts,
} from "@expo-google-fonts/poppins";
import { StripeProvider } from "@stripe/stripe-react-native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform, useColorScheme, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { STRIPE_PUBLISHABLE_KEY } from "../constants/config";

// ════════════════════════════════════
// WHAT THIS DOES: Wraps every screen with fonts, navigation, optional Stripe wiring, and dark mode.
// FEATURE:        Global layout for all three portals plus future auth screens.
// SECURITY:        Stripe publishable keys are safe on-device; never add secret keys here.
// ════════════════════════════════════

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [interLoaded] = useInterFonts({
    Inter_400Regular,
    Inter_500Medium,
  });
  const [poppinsLoaded] = usePoppinsFonts({
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const fontsReady = interLoaded && poppinsLoaded;

  useEffect(() => {
    if (fontsReady) {
      SplashScreen.hideAsync();
    }
  }, [fontsReady]);

  if (!fontsReady) {
    return null;
  }

  const navigationTree = (
    <View
      className={`flex-1 bg-sathee-background dark:bg-slate-950 ${
        colorScheme === "dark" ? "dark" : ""
      }`}
    >
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );

  const stripeReady =
    Platform.OS !== "web" &&
    (STRIPE_PUBLISHABLE_KEY.startsWith("pk_live_") ||
      STRIPE_PUBLISHABLE_KEY.startsWith("pk_test_"));

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {stripeReady ? (
        <StripeProvider
          publishableKey={STRIPE_PUBLISHABLE_KEY}
          merchantIdentifier="merchant.com.sathee.app"
          urlScheme="sathee"
        >
          {navigationTree}
        </StripeProvider>
      ) : (
        navigationTree
      )}
    </GestureHandlerRootView>
  );
}
