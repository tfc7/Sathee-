import type { HotelTier } from "../../types";
import { Text, View } from "react-native";
import Svg, { Path, Polygon } from "react-native-svg";

// ════════════════════════════════════
// WHAT THIS DOES: Draws the four hotel tier pills with color, icon, and label.
// FEATURE:        Hotel cards, map pins, booking summaries.
// TIER LOGIC:      Budget, VIP, VVIP, Ultra VIP — each has its own color and icon treatment.
// ════════════════════════════════════

type Props = {
  tier: HotelTier;
  size?: "default" | "large";
};

function HouseIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function DiamondIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3 4 9l8 12 8-12-8-6Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CrownIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 9l3 10h10l3-10-4 2-3-5-3 5-4-2Z"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SparkleIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <Polygon points="12,8 13.2,12 17,12 14,14.4 15.2,18 12,15.6 8.8,18 10,14.4 7,12 10.8,12" fill={color} />
    </Svg>
  );
}

export function HotelTierBadge({ tier, size = "default" }: Props) {
  const isLarge = size === "large";
  const palette =
    tier === "budget"
      ? {
          bg: "bg-[#22C55E]",
          border: "border-[#22C55E]",
          label: "Budget Stay",
          icon: <HouseIcon color="#FFFFFF" />,
        }
      : tier === "vip"
        ? {
            bg: "bg-[#0D9488]",
            border: "border-[#0D9488]",
            label: "VIP Stay",
            icon: <DiamondIcon color="#FFFFFF" />,
          }
        : tier === "vvip"
          ? {
              bg: "bg-[#7C3AED]",
              border: "border-[#7C3AED]",
              label: "VVIP Stay",
              icon: <CrownIcon color="#FFFFFF" />,
            }
          : {
              bg: "bg-[#B45309]",
              border: "border-[#B45309]",
              label: "Ultra VIP Stay",
              icon: <SparkleIcon color="#FFFFFF" />,
            };

  return (
    <View
      accessibilityLabel={palette.label}
      accessibilityHint="Shows the hotel tier for this listing"
      className={`flex-row items-center rounded-full border px-3 py-1 ${palette.bg} ${palette.border} ${
        isLarge ? "px-4 py-2" : ""
      }`}
    >
      <View className="mr-2">{palette.icon}</View>
      <Text
        className={`font-body text-sm font-semibold text-white ${
          isLarge ? "text-base" : ""
        }`}
      >
        {palette.label}
      </Text>
    </View>
  );
}
