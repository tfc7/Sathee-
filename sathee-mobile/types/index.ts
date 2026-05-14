// ════════════════════════════════════
// WHAT THIS DOES: Central place for shared TypeScript shapes as the app grows.
// FEATURE:        Keeps Sathee tiers, hotel tiers, and booking states consistent across screens.
// ════════════════════════════════════

export type SatheeTier = "local" | "professional";
export type HotelTier = "budget" | "vip" | "vvip" | "ultra_vip";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
