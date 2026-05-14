import { ReactNode } from "react";
import { Pressable, Text } from "react-native";

// ════════════════════════════════════
// WHAT THIS DOES: A friendly primary button with large tap targets for travellers of all ages.
// FEATURE:        Shared call-to-action styling across portals.
// ════════════════════════════════════

type Variant = "primary" | "secondary" | "danger";

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: ReactNode;
};

export function SatheeButton({
  label,
  onPress,
  variant = "primary",
  icon,
}: Props) {
  const palette =
    variant === "primary"
      ? "bg-[#0D9488] active:bg-teal-700"
      : variant === "secondary"
        ? "bg-[#F59E0B] active:bg-amber-600"
        : "bg-[#DC2626] active:bg-red-700";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className={`min-h-[48px] w-full flex-row items-center justify-center gap-2 rounded-2xl px-4 ${palette}`}
    >
      {icon ? icon : null}
      <Text className="font-headingSemi text-base text-white">{label}</Text>
    </Pressable>
  );
}
