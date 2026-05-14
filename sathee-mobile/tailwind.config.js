/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        sathee: {
          teal: "#0D9488",
          amber: "#F59E0B",
          background: "#F8FAFC",
          surface: "#FFFFFF",
          ink: "#1E293B",
          muted: "#64748B",
          error: "#EF4444",
          success: "#22C55E",
          sos: "#DC2626",
        },
        hotel: {
          budget: "#22C55E",
          vip: "#0D9488",
          vvip: "#7C3AED",
          ultra: "#B45309",
        },
      },
      fontFamily: {
        heading: ["Poppins_700Bold", "System"],
        headingSemi: ["Poppins_600SemiBold", "System"],
        body: ["Inter_400Regular", "System"],
        bodyMedium: ["Inter_500Medium", "System"],
      },
    },
  },
  plugins: [],
};
