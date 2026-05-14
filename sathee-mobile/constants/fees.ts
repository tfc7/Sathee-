// ════════════════════════════════════
// WHAT THIS DOES: Central list of every registration fee, upgrade fee, and platform royalty percentage.
// FEATURE:        Sathee tier pricing, hotel tier pricing, upgrade math, royalty calculations.
// SECURITY:       These are business rules — the app reads them to show prices; the server must re-check amounts.
// ════════════════════════════════════

export const SATHEE_REGISTRATION_FEES = {
  local: 1000,
  professional: 4000,
} as const;

export const SATHEE_UPGRADE_FEES = {
  local_to_professional: 3000,
} as const;

export const HOTEL_REGISTRATION_FEES = {
  budget: 2000,
  vip: 5000,
  vvip: 10000,
  ultra_vip: 25000,
} as const;

export const HOTEL_UPGRADE_FEES = {
  budget_to_vip: 3000,
  budget_to_vvip: 8000,
  budget_to_ultra_vip: 23000,
  vip_to_vvip: 5000,
  vip_to_ultra_vip: 20000,
  vvip_to_ultra_vip: 15000,
} as const;

export const PLATFORM_ROYALTY = {
  sathee_booking: 0.13,
  hotel_booking: 0.11,
} as const;

export type SatheeTierKey = keyof typeof SATHEE_REGISTRATION_FEES;
export type HotelTierKey = keyof typeof HOTEL_REGISTRATION_FEES;
