import type { ExpoConfig, ConfigContext } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => {
  // ════════════════════════════════════
  // WHAT THIS DOES: Tells Expo how your app is named, which plugins run, and which native settings apply.
  // FEATURE:        Global app configuration (maps keys, Stripe publishable key wiring, deep links).
  // SECURITY:        Only EXPO_PUBLIC_* values belong in client-accessible env — they ship inside the app.
  // ════════════════════════════════════

  return {
    ...config,
    name: "Sathee",
    slug: "sathee",
    scheme: "sathee",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    plugins: [
      "expo-router",
      "expo-notifications",
      [
        "@stripe/stripe-react-native",
        {
          merchantIdentifier: "merchant.com.sathee.app",
          enableGooglePay: true,
        },
      ],
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.sathee.app",
      infoPlist: {
        UIBackgroundModes: ["remote-notification"],
        NSLocationWhenInUseUsageDescription:
          "Sathee uses your location when you tap SOS so trusted helpers can reach you quickly.",
        NSLocationAlwaysAndWhenInUseUsageDescription:
          "Sathee only keeps location access active during an active SOS alert after you consent.",
      },
      config: {
        googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
      },
    },
    android: {
      package: "com.sathee.app",
      permissions: [
        "android.permission.ACCESS_COARSE_LOCATION",
        "android.permission.ACCESS_FINE_LOCATION",
        "android.permission.POST_NOTIFICATIONS",
      ],
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
        },
      },
    },
    extra: {
      eas: {
        projectId: "00000000-0000-0000-0000-000000000000",
      },
    },
  };
};
