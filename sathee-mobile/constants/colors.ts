// ════════════════════════════════════
// WHAT THIS DOES: Names the official Sathee colors so screens stay on-brand.
// FEATURE:        Shared palette for badges, buttons, and backgrounds.
// TIER LOGIC:      Matches Local / Professional Sathee and four hotel tiers.
// ════════════════════════════════════

export const colors = {
  primaryTeal: "#0D9488",
  secondaryAmber: "#F59E0B",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  textPrimary: "#1E293B",
  textSecondary: "#64748B",
  error: "#EF4444",
  success: "#22C55E",
  sosRed: "#DC2626",
  sathee: {
    localBadge: "#0D9488",
    professionalBadge: "#F59E0B",
  },
  hotel: {
    budgetBadge: "#22C55E",
    vipBadge: "#0D9488",
    vvipBadge: "#7C3AED",
    ultraVipBadge: "#B45309",
  },
} as const;
