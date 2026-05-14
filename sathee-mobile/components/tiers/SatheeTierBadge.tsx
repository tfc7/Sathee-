import { Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

// ════════════════════════════════════
// WHAT THIS DOES: Draws the Local vs Professional Sathee tier pill with icon + label.
// FEATURE:        Sathee cards, profile header, search filters.
// TIER LOGIC:      Local = teal mountain, Professional = amber star.
// ════════════════════════════════════

type Tier = "local" | "professional";

type Props = {
  tier: Tier;
  size?: "default" | "large";
};

function MountainIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 20h18L12 4 3 20Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 14 12 8l5 8"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function StarIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3.5 14.2 9l6.1.5-4.6 4 1.4 6-5.1-3-5.1 3 1.4-6-4.6-4 6.1-.5L12 3.5Z"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SatheeTierBadge({ tier, size = "default" }: Props) {
  const isLarge = size === "large";
  const palette =
    tier === "local"
      ? {
          bg: "bg-[#0D9488]",
          border: "border-[#0D9488]",
          label: "Local Sathee",
          icon: <MountainIcon color="#FFFFFF" />,
        }
      : {
          bg: "bg-[#F59E0B]",
          border: "border-[#F59E0B]",
          label: "Professional Sathee",
          icon: <StarIcon color="#FFFFFF" />,
        };

  return (
    <View
      accessibilityLabel={palette.label}
      accessibilityHint="Shows the Sathee tier for this profile"
      className={`flex-row items-center rounded-full border px-3 py-1 ${palette.bg} ${palette.border} ${
        isLarge ? "px-4 py-2" : ""
      }`}
    >
      <View className="mr-2">{palette.icon}</View>
      <Text
        className={`font-bodyMedium text-white ${
          isLarge ? "text-base" : "text-sm"
        }`}
      >
        {palette.label}
      </Text>
    </View>
  );
}
